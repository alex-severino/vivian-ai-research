import {mkdirSync,appendFileSync,readFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {root,json,hash,fileHash,write,loadCorpus,validateApproved,STRATEGIES,LIMITS} from './core.mjs';
import {createRegistry} from './registry.mjs';
import {createProvider} from './provider.mjs';
import {runResearch,timed} from './engine.mjs';
import {judgeInput,score,summarize} from './scoring.mjs';
const {values}=parseArgs({options:{split:{type:'string',default:'dev'},out:{type:'string'},dataset:{type:'string',default:'data/benchmark.v2.json'},repeat:{type:'boolean',default:false},ids:{type:'string'}}});
if(!['dev','test'].includes(values.split)||!values.out||!/^[a-z0-9-]+$/.test(values.out))throw Error('Use --split dev|test --out unique-run-name');
const auth=json('review/api-authorization.v1.json');if(auth.project!==3||auth.status!=='approved'||!auth.explicitUserApproval)throw Error('New Project 3 authorization required before any paid call');
const data=json(values.dataset);let questions=validateApproved(data,values.split);
if(values.split==='test'){
 if(values.repeat)throw Error('Only predeclared development questions have extra repetitions');
 const f=json('data/evaluation.frozen.v1.json');if(f.datasetSha256!==hash(data)||f.corpusSha256!==hash(loadCorpus()))throw Error('Frozen data changed');
 for(const [p,h]of Object.entries(f.sourceHashes))if(fileHash(p)!==h)throw Error('Frozen code changed: '+p);
 if(fileHash('../../src/features/studio/hybrid-search.ts')!==f.sharedLexicalSourceSha256)throw Error('Shared index code changed');
 if(hash(auth)!==f.authorizationSha256)throw Error('Authorization changed after freeze');
}
const protocol=json('data/protocol.v1.json');if(values.repeat)questions=questions.filter(q=>protocol.extraRepeatDevelopmentIds.includes(q.id));
if(values.ids){if(values.split==='test'||values.repeat)throw Error('Targeted diagnostics are development only');const ids=values.ids.split(',');questions=questions.filter(q=>ids.includes(q.id));if(questions.length!==ids.length)throw Error('Unknown development diagnostic ID');}
const folder=new URL('results/'+values.out+'/',root);mkdirSync(folder);
const sourceFiles=['core.mjs','registry.mjs','engine.mjs','schema.mjs','provider.mjs','prompts.mjs','scoring.mjs','run.mjs'];
mkdirSync(new URL('source/',folder));for(const p of sourceFiles)appendFileSync(new URL('source/'+p+'.txt',folder),readFileSync(new URL(p,root)));
const metadata={startedAt:new Date().toISOString(),split:values.split,datasetSha256:hash(data),corpusSha256:hash(loadCorpus()),strategies:STRATEGIES,questions:questions.map(q=>q.id),repetition:values.repeat?2:1,limits:LIMITS,sourceHashes:Object.fromEntries(sourceFiles.map(p=>[p,fileHash(p)])),scoring:'Separate strategy-blind, fallible reference-rubric LLM score plus deterministic provenance/status/coverage checks',paidInference:true};
write(`results/${values.out}/metadata.json`,metadata);
const registry=createRegistry(loadCorpus()),provider=createProvider(),rows=[];
for(const [index,q]of questions.entries()){
 const order=STRATEGIES.slice(index%4).concat(STRATEGIES.slice(0,index%4));
 for(const strategy of order){
  const result=await runResearch({question:q.question,strategy,registry,provider,consumer:q.consumer});let judgement=null,judgeMeta=null,judgeError=null;
  if(['global_money_budget','global_request_budget'].includes(result.state.terminationReason))throw Error('Global cap reached; preserved partial results, no spending-cap increase inferred');
  if(result.state.answer.findings.length){
   try{
    const input=judgeInput(q,result);judgeMeta=await timed(s=>provider.complete('judge',input,{signal:s}),new AbortController().signal,30000);judgement=judgeMeta.output;
    // Shape and evidence checks occur in score(); invalid judgments remain visible, never retried into success.
   }catch(e){judgeError=e.reason??'judge_error';}
  }
  const row={questionId:q.id,split:q.split,category:q.category,strategy,repetition:metadata.repetition,result,judgement,judgeMeta,judgeError,metrics:score(q,result,judgement)};
  rows.push(row);appendFileSync(new URL('observations.jsonl',folder),JSON.stringify(row)+'\n');console.log(q.id,strategy,result.state.terminationReason);
  if(judgeError==='global_money_budget')throw Error('Global cap reached after preserved observation');
 }
}
write(`results/${values.out}/results.json`,{metadata:{...metadata,finishedAt:new Date().toISOString()},summary:summarize(rows),rows});
console.log('Saved actual model predictions and complete traces; no automatic promotion.');
