import {mkdirSync,writeFileSync,appendFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {performance} from 'node:perf_hooks';
import {cpus,platform} from 'node:os';
import {root,json,write,hash,fileHash,validateData,NLI,LLM_MODEL} from './core.mjs';
import {validateCitations} from './citations.mjs';
import {createNli} from './local-nli.mjs';
import {createLlm} from './llm.mjs';
import {classification,citationMetrics} from './metrics.mjs';
const {values:v}=parseArgs({options:{split:{type:'string',default:'dev'},dataset:{type:'string',default:'data/benchmark.v1.json'},strategies:{type:'string',default:'citation,nli'},'allow-draft':{type:'boolean'},out:{type:'string'},freeze:{type:'string'}}});
const strategies=v.strategies.split(',');if(!strategies.every(x=>['citation','nli','llm'].includes(x))||!['dev','test'].includes(v.split))throw Error('Unknown strategy/split');
const dataset=json(v.dataset),examples=validateData(dataset,{split:v.split,draft:v['allow-draft']});
if(v.split==='test'){
 if(!v.freeze)throw Error('Held-out requires frozen configuration');
 const f=json(v.freeze);if(f.datasetSha256!==hash(dataset)||JSON.stringify(f.strategies)!==JSON.stringify(strategies)||f.status!=='frozen-before-heldout')throw Error('Frozen input mismatch');
 for(const [p,h] of Object.entries(f.sourceHashes))if(fileHash(p)!==h)throw Error('Frozen source changed: '+p);
}
const name=v.out??`${v.split}-${Date.now()}`;const folder=new URL(`results/${name}/`,root);mkdirSync(folder);
const meta={startedAt:new Date().toISOString(),split:v.split,datasetPath:v.dataset,datasetSha256:hash(dataset),datasetStatus:dataset.status,examples:examples.map(x=>x.id),strategies,NLI,LLM_MODEL,node:process.version,machine:{platform:platform(),cpu:cpus()[0]?.model},conditions:{serial:true,cache:'no application cache; local model cache warm on disk; first worker load included',repetitions:1,expectedLabelsSentToModels:false},sourceHashes:Object.fromEntries(['run.mjs','core.mjs','citations.mjs','local-nli.mjs','nli.py','llm.mjs','prompts.mjs','metrics.mjs'].map(p=>[p,fileHash(p)])),frozenManifestSha256:v.freeze?hash(json(v.freeze)):null};
writeFileSync(new URL('metadata.json',folder),JSON.stringify(meta,null,2)+'\n');
const nli=createNli(),llm=createLlm(),rows=[];const began=performance.now();
try{
 for(const example of examples)for(const strategy of strategies){
  const t=performance.now();let result;
  try{result=strategy==='citation'?{...validateCitations(example),latencyMs:performance.now()-t,costUsd:0}:strategy==='nli'?await nli.verify(example):await llm.verify(example);}
  catch(e){result={error:e.message,label:'error',latencyMs:performance.now()-t,costUsd:null};}
  const row={id:example.id,family:example.family,split:example.split,category:example.category,strategy,claim:example.claim,evidence:example.evidence,citations:example.citations,expected:strategy==='citation'?example.citationValid:example.expected,predicted:strategy==='citation'?result.valid:result.label,...result};
  rows.push(row);appendFileSync(new URL('observations.jsonl',folder),JSON.stringify(row)+'\n');console.log(`${strategy} ${example.id}: ${row.predicted} ${row.error??''}`);
  if(row.error)throw Error('Stopped on provider failure; raw partial observations preserved');
 }
}catch(e){meta.failure=e.message;process.exitCode=1;}finally{nli.close();}
meta.finishedAt=new Date().toISOString();meta.wallMs=performance.now()-began;
const summary=Object.fromEntries(strategies.map(s=>[s,s==='citation'?citationMetrics(rows.filter(r=>r.strategy===s)):classification(rows.filter(r=>r.strategy===s))]));
writeFileSync(new URL('results.json',folder),JSON.stringify({metadata:meta,summary,rows},null,2)+'\n');writeFileSync(new URL('metadata.json',folder),JSON.stringify(meta,null,2)+'\n');
const fields=['id','family','split','category','strategy','expected','predicted','latencyMs','costUsd','quoteValid','error'];const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
writeFileSync(new URL('predictions.csv',folder),[fields.join(','),...rows.map(r=>fields.map(k=>csv(r[k])).join(','))].join('\n')+'\n');
console.log(folder.pathname);
