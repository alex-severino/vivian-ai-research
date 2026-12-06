import test from 'node:test';
import assert from 'node:assert/strict';
import {runResearch} from './engine.mjs';
import {createRegistry,validateCitations,signature} from './registry.mjs';
import {fixturePassage as p,scriptedProvider,decision,call,findingAnswer} from './fixtures.mjs';
import {score,percentile} from './scoring.mjs';
import {validateApproved} from './core.mjs';
const registry=()=>createRegistry([p]);
const run=(options={})=>runResearch({question:'Photo Rag',strategy:'hybrid',registry:registry(),provider:scriptedProvider(),...options});
test('all four strategies run through the common engine and retain valid provenance',async()=>{
 for(const strategy of ['rag','workflow','agent','hybrid']){const r=await run({strategy});assert.equal(r.state.answer.status,'answer');assert.equal(validateCitations(r.state.answer,r.state.evidence).valid,true);assert.ok(r.state.modelRequests<=5);assert.ok(r.state.toolCalls<=6);}
});
test('empty retrieval has an explicit bounded abstention',async()=>{const r=await run({strategy:'rag',registry:createRegistry([])});assert.equal(r.state.terminationReason,'empty_evidence');assert.equal(r.state.modelRequests,0);});
test('malformed model output never reaches a tool',async()=>{const r=await run({provider:scriptedProvider({plan:{action:'research'}})});assert.equal(r.state.terminationReason,'malformed_model');assert.equal(r.state.toolCalls,0);});
test('duplicates are normalized and prevented inside a concurrent batch and across rounds',async()=>{
 const r=await run({provider:scriptedProvider({plan:[decision('research',[call('search_all','Photo Rag'),call('search_all','  PHOTO   RAG ')]),decision('research',[call('search_all','Photo Rag')]),decision('answer')]})});
 assert.equal(r.state.toolCalls,1);assert.equal(r.state.toolsCalled.filter(x=>x.status==='duplicate_call').length,2);assert.equal(signature(call('search_all','A  B')),signature(call('search_all',' a b ')));
});
test('invalid arguments, disallowed access and unknown tools are rejected without execution',async()=>{
 const r=await run({consumer:'studio',provider:scriptedProvider({plan:[decision('research',[call('search_studio',''),call('search_science','x'),call('exfiltrate','x')]),decision('abstain')]})});
 assert.deepEqual(r.state.toolsCalled.map(x=>x.status),['invalid_arguments','disallowed_tool','unknown_tool']);assert.equal(r.state.toolCalls,0);
});
test('calculator refuses model-invented dimensions and accepts explicit dimensions only',async()=>{
 const args={widthPx:6000,heightPx:4000,ppi:300};const fake=scriptedProvider({plan:[decision('research',[{tool:'calculate',arguments:args}]),decision('answer')]});
 const rejected=await run({provider:fake});assert.equal(rejected.state.toolsCalled[0].status,'invalid_arguments');
 const accepted=await run({strategy:'workflow',question:'6000 × 4000 pixels at 300 PPI'});const calc=accepted.state.evidence.find(x=>x.collection==='calculation');assert.equal(calc.values.widthMm,508);assert.ok(Math.abs(calc.values.heightMm-338.6666666666667)<1e-8);
});
test('independent tools start concurrently and results merge in request order',async()=>{
 let active=0,peak=0;const reg=registry();for(const name of ['search_all','search_studio'])reg.get(name).execute=async()=>{active++;peak=Math.max(peak,active);await new Promise(r=>setTimeout(r,name==='search_all'?15:2));active--;return {passages:[{...p,passageId:name}],totalMatches:1};};
 const r=await run({registry:reg,provider:scriptedProvider({plan:[decision('research',[call('search_all','one'),call('search_studio','two')]),decision('answer')]})});assert.equal(peak,2);assert.deepEqual(r.state.evidence.map(x=>x.passageId),['search_all','search_studio']);
});
test('one timed-out tool does not discard successful independent results',async()=>{
 const reg=registry();reg.get('search_all').execute=async()=>{await new Promise(r=>setTimeout(r,30));return {passages:[p],totalMatches:1};};
 const r=await run({registry:reg,limits:{toolTimeoutMs:5},provider:scriptedProvider({plan:[decision('research',[call('search_all','one'),call('search_studio','Photo Rag')]),decision('answer')]})});assert.equal(r.state.toolsCalled[0].status,'tool_timeout');assert.equal(r.state.evidence.length,1);assert.equal(r.state.answer.status,'answer');
});
test('global deadline stops a stalled model and preserves the trace',async()=>{const r=await run({limits:{maxElapsedMs:5},provider:scriptedProvider({plan:async()=>{await new Promise(r=>setTimeout(r,25));return decision('answer');}})});assert.equal(r.state.terminationReason,'timeout');assert.equal(r.trace.at(-1).type,'termination');});
test('tool, iteration and model ceilings are checked before execution',async()=>{
 const t=await run({strategy:'rag',limits:{maxToolCalls:0}});assert.equal(t.state.terminationReason,'tool_budget');assert.equal(t.state.toolCalls,0);
 const i=await run({strategy:'rag',limits:{maxIterations:0}});assert.equal(i.state.terminationReason,'iteration_budget');
 const m=await run({limits:{maxModelRequests:0}});assert.equal(m.state.terminationReason,'model_budget');assert.equal(m.state.modelRequests,0);
});
test('monetary and token reservations prevent an over-budget model request',async()=>{
 const provider={quote:()=>({maximumUsd:.1,maximumTokens:10}),complete:()=>assert.fail('Must not call')};
 assert.equal((await run({provider})).state.terminationReason,'money_budget');
 assert.equal((await run({provider,limits:{maxReservedUsd:1,maxTokens:1}})).state.terminationReason,'token_budget');
});
test('one transient retry remains inside the model request ceiling',async()=>{
 let n=0;const provider=scriptedProvider();const original=provider.complete;provider.complete=async(...args)=>{if(n++===0)throw Object.assign(Error('transient'),{transient:true});return original(...args);};
 const r=await run({provider});assert.equal(r.state.retries,1);assert.ok(r.state.modelRequests<=5);assert.equal(r.state.answer.status,'answer');
});
test('invalid citation falls back without generating replacement facts',async()=>{
 const a=findingAnswer();a.findings[0].citations[0].excerpt='fabricated';const r=await run({strategy:'rag',provider:scriptedProvider({answer:a})});assert.equal(r.state.terminationReason,'invalid_citation');assert.deepEqual(r.state.answer.findings,[]);
});
test('conflicting evidence can be retained with both references',async()=>{
 const second={...p,passageId:'fixture#two',text:'Photo Rag is 300 gsm.'};const answer={status:'conflict',summary:'These authored fixtures conflict.',findings:[{text:'The supplied weights conflict.',citations:[{passageId:p.passageId,excerpt:p.text},{passageId:second.passageId,excerpt:second.text}]}],limitations:['No precedence supplied.']};
 const r=await run({strategy:'rag',registry:createRegistry([p,second]),provider:scriptedProvider({answer})});assert.equal(r.state.terminationReason,'conflicting_evidence');assert.equal(r.state.answer.findings[0].citations.length,2);
});
test('flagging preserves the original answer; abstention is explicit; neither removes sentences',async()=>{
 const verify={units:[{findingIndex:0,claim:'A price claim.',passageIds:[p.passageId],label:'insufficient_evidence',reason:'No price.'}]};
 const flag=await run({strategy:'rag',verification:'flag',provider:scriptedProvider({verify})});assert.equal(flag.state.answer.findings[0].text,p.text);assert.ok(flag.state.answer.limitations.some(x=>x.includes('flagged')));
 const abstain=await run({strategy:'rag',verification:'abstain',provider:scriptedProvider({verify})});assert.equal(abstain.state.terminationReason,'verification_abstention');
});
test('hybrid distinguishes unspecified referents and application evidence-gap checks',async()=>{
 assert.equal((await run({question:'Is it available?'})).state.terminationReason,'clarification');
 const r=await run({question:'Photo Rag and Bamboo',provider:scriptedProvider({plan:[decision('research',[call('search_all','Photo Rag')]),decision('answer')]})});assert.equal(r.state.terminationReason,'evidence_gap');
});
test('metric denominators and literal judge checks are independently calculable',async()=>{
 const r=await run({strategy:'rag'});const q={expected:{answerability:'answerable',acceptableStatuses:['answer']},requirements:[{id:'r1',evidenceAnyOf:[p.passageId],evidenceGroups:[[p.passageId]]},{id:'r2',evidenceAnyOf:['missing'],evidenceGroups:[['missing']]}],relevantPassageIds:[p.passageId,'missing']};
 const j={criteria:[{criterionId:'r1',met:true,answerQuote:p.text,evidenceQuotes:[{passageId:p.passageId,excerpt:p.text}]},{criterionId:'r2',met:false,answerQuote:'',evidenceQuotes:[]}],findingSupport:[{findingIndex:0,label:'supported',reason:'Fixture'}],summary:'Fixture'};
 const m=score(q,r,j);assert.equal(m.retrievalRecall,.5);assert.equal(m.evidenceCoverage,.5);assert.equal(m.answerCompleteness,.5);assert.equal(m.taskSuccess,false);assert.equal(m.citationValidity,1);assert.equal(m.modelJudgedFindingSupport,1);assert.equal(percentile([1,2,3,4],.95),4);
 j.criteria[0].answerQuote='absent';assert.equal(score(q,r,j).criteriaMet,0);
});
test('held-out gate blocks provisional references and family leakage',()=>{
 assert.throws(()=>validateApproved({questions:[{split:'test',family:'a'}]},'test'),/approval/);
 assert.throws(()=>validateApproved({questions:[{split:'test',family:'a'},{split:'dev',family:'a'}]},'dev'),/leakage/);
});
test('a stop decision with requested calls executes those calls before answering',async()=>{
 const r=await run({provider:scriptedProvider({plan:[decision('answer',[call('search_all','Photo Rag')]),decision('answer')]})});assert.equal(r.state.toolCalls,1);assert.equal(r.state.answer.status,'answer');assert.ok(r.trace.some(e=>e.type==='decision_consistency'));
});
test('failed model completions retain their observed usage and consumed reservation',async()=>{
 const provider={quote:()=>({maximumUsd:.01,maximumTokens:100}),complete:async()=>{throw Object.assign(Error('truncated'),{reason:'incomplete_model',meta:{usage:{input_tokens:10,output_tokens:20},costUsd:.002}});}};
 const r=await run({provider});assert.equal(r.state.terminationReason,'incomplete_model');assert.equal(r.state.tokens,30);assert.equal(r.state.estimatedUsd,.002);assert.equal(r.state.reservedUsd,.01);
});
test('a tool cannot return another consumers forbidden source collection',async()=>{
 const reg=registry();reg.get('search_all').execute=async()=>({passages:[{...p,collection:'science'}],totalMatches:1});
 const r=await run({consumer:'studio',strategy:'rag',registry:reg});assert.equal(r.state.toolsCalled[0].status,'invalid_tool_output');assert.equal(r.state.evidence.length,0);
});
test('valid citation syntax can coexist with an unsupported price; configurable audit flags it',async()=>{
 const answer=findingAnswer();answer.findings[0].text='Photo Rag costs £25.';answer.summary='Photo Rag costs £25.';
 const verify={units:[{findingIndex:0,claim:'Photo Rag costs £25.',passageIds:[p.passageId],label:'insufficient_evidence',reason:'No price in source.'}]};
 const r=await run({strategy:'rag',verification:'flag',provider:scriptedProvider({answer,verify})});assert.equal(validateCitations(r.state.answer,r.state.evidence).valid,true);assert.equal(r.trace.find(e=>e.type==='semantic_audit').flagged,true);assert.equal(r.state.answer.findings[0].text,'Photo Rag costs £25.');
});
