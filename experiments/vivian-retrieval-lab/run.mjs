import { mkdirSync, writeFileSync, appendFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { hostname, cpus, platform, release } from 'node:os';
import { performance } from 'node:perf_hooks';
import { parseArgs } from 'node:util';
import { loadSnapshot, validateDataset, json, root, digest } from './snapshot.mjs';
import { createProviders } from './providers.mjs';
import { createStrategies, STRATEGIES, CONFIG } from './strategies.mjs';
import { metrics, aggregate, KS } from './metrics.mjs';
import { report } from './report.mjs';
import { validateFrozenRun } from './evaluation-config.mjs';
const {values:v}=parseArgs({options:{dataset:{type:'string',default:'data/questions.v1.json'},freeze:{type:'string'},strategies:{type:'string',default:'lexical'},split:{type:'string',default:'dev'},repeats:{type:'string',default:'2'},'allow-draft':{type:'boolean'},paid:{type:'boolean'},reranker:{type:'string',default:'local'},python:{type:'string'},out:{type:'string'},'max-usd':{type:'string',default:'.25'},'limit-questions':{type:'string'}}});
const strategies=v.strategies.split(','); const repeats=Number(v.repeats); const maxUsd=Number(v['max-usd']);
if (!strategies.length || new Set(strategies).size!==strategies.length || !strategies.every(s=>STRATEGIES.includes(s)) || !Number.isInteger(repeats) || repeats<1 || repeats>10 || !(maxUsd>0 && maxUsd<=5) || !['local','cohere'].includes(v.reranker)) throw Error('Invalid run configuration');
const snapshot=loadSnapshot(); const dataset=json(v.dataset);
let questions=validateDataset(dataset,snapshot.corpus,snapshot.manifest,{allowDraft:v['allow-draft'],split:v.split});
if(v['limit-questions']) { const limit=Number(v['limit-questions']);if(!Number.isInteger(limit)||limit<1)throw Error('Invalid question limit');questions=questions.slice(0,limit); }
if (!questions.length) throw Error('No questions selected');
if(v.split==='test'){
 if(!v.freeze)throw Error('Held-out evaluation requires a frozen manifest');
 validateFrozenRun(json(v.freeze),{dataset,snapshot,strategies,split:v.split,repeats,maxUsd,reranker:v.reranker,limitQuestions:v['limit-questions'],out:v.out,revision:process.env.LAB_RERANK_REVISION});
}
const providers=createProviders({paid:v.paid,reranker:v.reranker,python:v.python,maxUsd});
if (strategies.some(s=>s!=='lexical') && (!v.paid || !process.env.OPENAI_API_KEY)) throw Error('Non-lexical arms require --paid and OPENAI_API_KEY');
if(strategies.some(s=>s.includes('rerank')) && v.reranker==='local' && (!v.python || !/^[a-f0-9]{40}$/.test(process.env.LAB_RERANK_REVISION??''))) throw Error('Set --python and immutable LAB_RERANK_REVISION');
if(strategies.some(s=>s.includes('rerank')) && v.reranker==='cohere' && (!process.env.COHERE_API_KEY || !(Number(process.env.LAB_COHERE_USD_PER_CALL)>0))) throw Error('Cohere credentials and per-call price required');
const directory=new URL(`results/${v.out??new Date().toISOString().replace(/[:.]/g,'-')}/`,root);
// Exclusive directory: an experiment never silently overwrites prior observations.
mkdirSync(directory);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const start=performance.now();
const metadata={schemaVersion:1,startedAt:new Date().toISOString(),command:process.argv.slice(2),node:process.version,
  machine:{hostname:hostname(),platform:platform(),os:release(),cpu:cpus()[0]?.model,logicalCpus:cpus().length},
  gitCommit:git('rev-parse','HEAD'),branch:git('branch','--show-current'),workingTree:git('status','--porcelain'),
  snapshot:snapshot.manifest,datasetPath:v.dataset,frozenManifestSha256:v.freeze?digest(json(v.freeze)):null,reviewScope:dataset.humanReview?.scope??null,datasetSha256:digest(dataset),datasetStatus:dataset.status,split:v.split,questionIds:questions.map(q=>q.id),repeats,strategies,config:CONFIG,providers:providers.metadata,
  sourceHashes:Object.fromEntries(['strategies.mjs','providers.mjs','metrics.mjs','run.mjs','reranker.py','../../src/features/studio/hybrid-search.ts','../../src/features/academy/embedding.server.ts'].map(path=>[path,digest(readFileSync(new URL(path,root),'utf8'))])),
  conditions:{applicationCache:'none; query embeddings requested separately for each strategy/repeat',batching:'one query per request; reranking up to 23 documents in batches of 16 locally',concurrency:1,warmup:'none; first local model load included in first rerank latency',network:'live OpenAI HTTPS; no retries; network and rate limits affect timings',ordering:'question/repeat order with strategies cyclically rotated',pricing:'estimated provider charges; excludes machine time and network; rewrite cached tokens conservatively priced as uncached'},
  abstentionPolicy:{lexical:'top BM25 >= 1',semanticAndHybrid:'maximum returned cosine >= 0.3',rerank:v.reranker==='local'?'top cross-encoder logit >= 0':'top Cohere relevance >= 0.5',status:'predeclared experimental thresholds; uncalibrated; no tuning on test'}};
// Synchronous reads ensure provenance is captured before any query executes.
writeFileSync(new URL('metadata.json',directory),JSON.stringify(metadata,null,2)+'\n');
const retrieve=createStrategies({...snapshot,providers}); const rows=[];
try {
  for(let repeat=0;repeat<repeats;repeat++) for(const [qi,q] of questions.entries()) {
    const rotation=(repeat+qi)%strategies.length;
    const order=[...strategies.slice(rotation),...strategies.slice(0,rotation)];
    for(const strategy of order) {
      const t=performance.now(); let row;
      try {
        const result=await retrieve(strategy,q.question);
        row={questionId:q.id,question:q.question,category:q.category,answerable:q.answerable,split:q.split,strategy,repeat,...result,
          metrics:Object.fromEntries(KS.map(k=>[k,metrics(result.matches.map(m=>m.record.passageId),q.relevance,k)]))};
      } catch(error) {
        row={questionId:q.id,question:q.question,category:q.category,answerable:q.answerable,strategy,repeat,error:error.message,latencyMs:performance.now()-t,costUsd:null,matches:[],metrics:null};
      }
      rows.push(row); appendFileSync(new URL('observations.jsonl',directory),JSON.stringify(row)+'\n');
      console.log(`${strategy} ${q.id} repeat=${repeat+1} ${row.error??`${row.latencyMs.toFixed(1)}ms`}`);
      if(row.error) throw Error(`Stopped after provider failure; partial observations preserved: ${row.error}`);
    }
  }
} catch(error) { metadata.failure=error.message; process.exitCode=1; }
finally { providers.close(); }
metadata.finishedAt=new Date().toISOString();metadata.wallMs=performance.now()-start;metadata.reservedUsd=providers.reservedUsd;
const summaries=Object.fromEntries(strategies.map(s=>[s,aggregate(rows.filter(r=>r.strategy===s))]));
const categories=Object.fromEntries(strategies.map(s=>[s,Object.fromEntries([...new Set(questions.map(q=>q.category))].map(c=>[c,aggregate(rows.filter(r=>r.strategy===s && r.category===c))]))]));
const result={metadata,summaries,categories,rows};
writeFileSync(new URL('metadata.json',directory),JSON.stringify(metadata,null,2)+'\n');
writeFileSync(new URL('results.json',directory),JSON.stringify(result,null,2)+'\n');
const cells=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const columns=['questionId','strategy','repeat','category','answerable','k','precision','recall','hitRate','mrr','ndcg','latencyMs','rewriteMs','rerankMs','costUsd','abstained','originalQuery','rewrittenQuery','passageIds','error'];
const csv=rows.flatMap(r=>KS.map(k=>[r.questionId,r.strategy,r.repeat,r.category,r.answerable,k,...['precision','recall','hitRate','mrr','ndcg'].map(m=>r.metrics?.[k]?.[m]),r.latencyMs,r.stages?.rewriteMs,r.stages?.rerankMs,r.costUsd,r.abstained,r.originalQuery,r.query,r.matches.map(m=>m.record.passageId).join('|'),r.error].map(cells).join(',')));
writeFileSync(new URL('questions.csv',directory),[columns.join(','),...csv].join('\n')+'\n');
writeFileSync(new URL('REPORT.md',directory),report(result));
console.log(`Results: ${directory.pathname}`);
