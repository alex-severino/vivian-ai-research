import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { root } from './snapshot.mjs';
const runs=['lexical-dev-v1','full-dev-baseline-v1'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const files={};
for(const run of runs) {
 const folder=new URL(`results/${run}/`,root);
 const result=JSON.parse(readFileSync(new URL('results.json',folder),'utf8'));
 if(result.metadata.failure) throw Error(`Cannot mark failed run complete: ${run}`);
 if(result.metadata.split!=='dev'||result.rows.some(row=>row.split!=='dev'))throw Error('Unexpected held-out observations');
 for(const file of ['metadata.json','results.json','observations.jsonl','questions.csv','REPORT.md']) {
  const path=`results/${run}/${file}`; files[path]=sha(readFileSync(new URL(path,root)));
 }
}
const archive=new URL('results/full-dev-baseline-v1/source/',root);
mkdirSync(archive);
const sources=['run.mjs','strategies.mjs','providers.mjs','metrics.mjs','snapshot.mjs','report.mjs','reranker.py','requirements.lock.txt','../../src/features/studio/hybrid-search.ts','../../src/features/academy/embedding.server.ts'];
for(const [i,path] of sources.entries()) {
 const bytes=readFileSync(new URL(path,root));
 const dest=`${String(i+1).padStart(2,'0')}-${path.split('/').at(-1)}${path.endsWith('.ts')?'.txt':''}`;
 writeFileSync(new URL(dest,archive),bytes,{flag:'wx'});
 files[`results/full-dev-baseline-v1/source/${dest}`]=sha(bytes);
}
const destination=new URL('results/baselines.v1.sha256.json',root);
if(existsSync(destination)) throw Error('Original baseline checksum manifest already exists; never overwrite it');
writeFileSync(destination,JSON.stringify({version:1,createdAt:new Date().toISOString(),algorithm:'SHA-256 of exact file bytes',purpose:'Original results and execution source preserved before any abstention improvement or tuning; verify before replay',sources,files},null,2)+'\n',{flag:'wx'});
console.log(`Preserved ${Object.keys(files).length} result/source hashes; both original runs unchanged.`);
