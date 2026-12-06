import {mkdirSync,writeFileSync} from 'node:fs';
import {root,write,json,hash,loadCorpus} from './core.mjs';
import {createRegistry} from './registry.mjs';
import {runResearch} from './engine.mjs';
import {scriptedProvider,decision,call,findingAnswer} from './fixtures.mjs';
import {studioResponse,literatureBrief} from './adapters.mjs';
const folder=new URL('results/offline-framework-v1/',root);mkdirSync(folder);
const corpus=loadCorpus(),registry=createRegistry(corpus),benchmark=json('data/benchmark.v1.json');
const retrieval=[];
// Real retrieval on four DEVELOPMENT probes. No held-out question is executed here.
for(const [query,collection]of [['Photo Rag weight cotton','studio'],['Project Cedar reading pointer','project'],['Jupyter notebooks hidden state','science'],['PMC3812051 programs versions parameters inputs','science']]){
 const start=performance.now();const result=await registry.get('search_'+collection).execute({query},{collections:[collection],signal:new AbortController().signal});
 retrieval.push({query,collection,latencyMs:performance.now()-start,result});
}
const traces=[];
for(const [id,kind]of [['rag-1','simple'],['project-followup-1','iterative'],['unknown-2','unanswerable']]){
 const q=benchmark.questions.find(x=>x.id===id);if(q.split!=='dev')throw Error('Offline examples must be development');
 const provider=scriptedProvider({
  plan:input=>{
   if(!input.toolsCalled.length)return decision('research',[call(kind==='iterative'?'search_project':'search_all',input.question)]);
   if(kind==='unanswerable')return decision('abstain',[],['No exact universal improvement percentage is supplied.']);
   if(kind==='iterative'&&!input.evidence.some(e=>e.collection==='science')){
    const pointer=input.evidence.map(e=>e.text).join(' ').match(/PMC\d+/)?.[0];
    return decision('research',[call('search_science',(pointer??'')+' notebooks hidden state dependencies')]);
   }
   return decision('answer');
  },
  answer:input=>{const p=input.evidence.find(e=>e.collection===(kind==='iterative'?'science':'studio'))??input.evidence[0];return findingAnswer(p);},
 });
 const result=await runResearch({question:q.question,strategy:kind==='simple'?'rag':'hybrid',registry,provider,consumer:q.consumer});
 traces.push({questionId:id,kind,mode:'Real frozen-corpus retrieval; SCRIPTED provider, not an LLM comparison or quality result',result});
}
const errors=[];
for(const [name,options]of [
 ['malformed-model',{provider:scriptedProvider({plan:{action:'research'}})}],
 ['empty-retrieval',{strategy:'rag',registry:createRegistry([])}],
 ['exhausted-budget',{limits:{maxModelRequests:0}}],
 ['repeated-call',{provider:scriptedProvider({plan:[decision('research',[call('search_all','Photo Rag'),call('search_all',' PHOTO RAG ')]),decision('answer')]})}],
])errors.push({name,result:await runResearch({question:'Photo Rag',strategy:'hybrid',registry,provider:scriptedProvider(),...options})});
write('results/offline-framework-v1/results.json',{status:'Offline framework validation only. Real retrieval, synthetic decisions. No paid Project 3 inference or held-out execution.',createdAt:new Date().toISOString(),corpusSha256:hash(corpus),retrieval,traces,errors,adapters:{studio:studioResponse(traces[0].result),literature:literatureBrief(traces[1].result)}});
const lines=['# Offline execution traces','', '**Real retrieved passages; scripted planning/generation. These are framework traces, not actual LLM research results.** Held-out and paid model comparisons remain pending.', ''];
for(const x of [...traces,...errors]){
 lines.push('## '+(x.kind??x.name),'',x.result.state.question,'',`Stop: ${x.result.state.terminationReason}. Models: ${x.result.state.modelRequests} **scripted**, tools: ${x.result.state.toolCalls}.`, '');
 for(const e of x.result.trace){if(e.type==='model_decision')lines.push(`- Decision: ${e.action}; ${e.summary}`);if(e.type==='tool_result')lines.push(`- ${e.tool} ${JSON.stringify(e.arguments)} → ${e.status}; ${(e.evidenceIds??[]).join(', ')||'no evidence'}`);if(e.type==='error')lines.push('- Failure: '+e.reason);}
 lines.push('', 'Final scripted output: '+x.result.state.answer.summary, '');
}
writeFileSync(new URL('TRACES.md',folder),lines.join('\n')+'\n');console.log('Saved four real retrieval probes, three explicitly scripted traces and four failure/control traces.');
