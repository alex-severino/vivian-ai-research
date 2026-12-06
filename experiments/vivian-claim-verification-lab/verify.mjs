// Free, offline integrity checks. This script never runs inference or reads credentials.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {verifyArchivedArtifacts} from '../../provenance/verify.mjs';
import {root,json,hash,fileHash,corpus,validateData,NLI,LLM_MODEL,CLASSES} from './core.mjs';
import {canonicalRows} from './normalize.mjs';
import {classification,citationMetrics} from './metrics.mjs';
import {verifyAnswer,extractionAgreement,segments} from './atomic.mjs';

const checked=[];
const check=(name,fn)=>{fn();checked.push(name);};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
const data=json('data/benchmark.v2.json'),freeze=json('data/evaluation.frozen.v1.json');
const approved=json('review/human-approval.v1.json');
const extraction=json('data/extraction.v2.json'),demoRefs=json('data/demo-reference.v2.json');
const demo=json('results/answer-demo-v1/results.json'),final=json('results/final-v2/results.json');
const runs=['local-dev-provisional-v1','llm-dev-v2','heldout-reviewed-v2'].map(name=>({name,...json(`results/${name}/results.json`)}));
const rows=runs.flatMap(r=>canonicalRows(r.rows,data));
const ledger=readFileSync(new URL('results/api-ledger.jsonl',root),'utf8').trim().split('\n').map(JSON.parse);
const reservations=ledger.filter(x=>x.event==='reservation'),completions=ledger.filter(x=>x.event==='completion');
const reservationMap=new Map(reservations.map(x=>[x.requestId,x]));
const usedRequests=new Set();
function apiInput(result,kind,input){
 const r=reservationMap.get(result.requestId);assert.ok(r);assert.equal(r.kind,kind);
 assert.equal(r.inputSha256,hash(input));assert.equal(result.model,LLM_MODEL);
 assert.equal(result.status,'completed');assert.ok(!usedRequests.has(result.requestId));usedRequests.add(result.requestId);
 const c=completions.find(x=>x.requestId===r.requestId);assert.ok(c);assert.equal(c.responseId,result.responseId);
 near(c.costUsd,result.costUsd);
}
check('Frozen corpus, reviewed content hashes, family and source separation',()=>{
 assert.equal(corpus.passages.length,93);
 assert.equal(fileHash('data/corpus.v1.json'),fileHash('../vivian-retrieval-lab/data/corpus.v1.json'));
 assert.equal(data.examples.length,56);
 assert.equal(validateData(data,{split:'dev'}).length,44);assert.equal(validateData(data,{split:'test'}).length,12);
 assert.equal(new Set(data.examples.map(x=>x.family)).size,14);
 assert.equal(data.parentSha256,hash(json('data/benchmark.v1.json')));
 assert.equal(data.parentSha256,approved.draftDatasetSha256);
 assert.equal(data.reviewProvenance.sourceSha256,hash(approved));
 assert.equal(fileHash('REVIEW.md'),approved.packetFileSha256);
 const draft=json('data/benchmark.v1.json');
 assert.equal(json('data/manifest.v1.json').benchmarkSha256,hash({examples:draft.examples}));
 for(const x of data.examples){const original=draft.examples.find(y=>y.id===x.id);for(const k of ['claim','evidence','citations','expected','citationValid'])assert.deepEqual(x[k],original[k]);}
 assert.equal(extraction.examples.length,8);
 assert.equal(extraction.parentSha256,approved.draftExtractionSha256);
 assert.equal(extraction.examples.reduce((s,x)=>s+x.goldAtoms.length,0),22);
 const testPassages=new Set(data.examples.filter(x=>x.split==='test').flatMap(x=>x.evidence.map(e=>e.passageId)));
 for(const x of extraction.examples){assert.equal(x.review.status,'approved');assert.equal(x.review.hash,hash({answer:x.answer,goldAtoms:x.goldAtoms,evidence:x.evidence}));for(const e of x.evidence)assert.ok(!testPassages.has(e.passageId));}
 for(const d of demo.demos)for(const e of d.evidence)assert.ok(!testPassages.has(e.passageId));
});
check('Human approval and exact configuration freeze precede the held-out run',()=>{
 const test=runs[2];assert.ok(Date.parse(approved.approvedAt)<Date.parse(freeze.createdAt));
 assert.ok(Date.parse(freeze.createdAt)<Date.parse(test.metadata.startedAt));
 assert.equal(freeze.datasetSha256,hash(data));assert.equal(test.metadata.datasetSha256,hash(data));
 assert.equal(test.metadata.frozenManifestSha256,hash(freeze));
 assert.deepEqual(test.metadata.examples,freeze.heldoutIds);assert.deepEqual(test.metadata.strategies,freeze.strategies);
 assert.equal(final.reviewedDatasetSha256,hash(data));assert.equal(final.frozenManifestSha256,hash(freeze));
 const fix=json('results/nli-transport-fix.v1.json');
 assert.equal(fix.newInferenceCalls,0);assert.equal(fix.before,freeze.sourceHashes[fix.path]);assert.equal(fix.after,fileHash(fix.path));
 for(const [p,digest] of Object.entries(freeze.sourceHashes)){
  assert.equal(fileHash(`results/heldout-reviewed-v2/source/${p}.txt`),digest);
  if(p!==fix.path)assert.equal(fileHash(p),digest);
 }
 for(const run of runs)for(const [p,digest] of Object.entries(run.metadata.sourceHashes))assert.equal(fileHash(`results/${run.name}/source/${p}.txt`),digest);
});
check('Identical semantic examples, genuine recorded models, stable IDs and recomputed metrics',()=>{
 assert.equal(rows.length,168);assert.equal(final.rows.length,168);
 assert.equal(new Set(rows.map(r=>`${r.split}:${r.strategy}:${r.id}`)).size,168);
 for(const split of ['dev','test'])for(const strategy of ['citation','nli','llm']){
  const selected=rows.filter(r=>r.split===split&&r.strategy===strategy);
  assert.equal(selected.length,split==='dev'?44:12);
  assert.deepEqual(selected.map(r=>r.id).sort(),data.examples.filter(x=>x.split===split).map(x=>x.id).sort());
  assert.deepEqual(strategy==='citation'?citationMetrics(selected):classification(selected),final.summary[split][strategy]);
 }
 for(const r of rows){
  assert.notEqual(r.predicted,'error');assert.equal(r.evidence.length>0,true);
  const output=final.rows.find(x=>x.id===r.id&&x.strategy===r.strategy);assert.ok(output);assert.equal(output.predicted,r.predicted);
  if(r.strategy==='nli'){
   assert.equal(r.model,NLI.model);assert.equal(r.revision,NLI.revision);assert.equal(r.truncated,false);
   assert.deepEqual(r.labelMapping,{'0':'contradiction','1':'entailment','2':'neutral'});
   assert.ok(Math.abs(Object.values(r.probabilities).reduce((s,v)=>s+v,0)-1)<1e-5);
   assert.equal(CLASSES.reduce((a,b)=>r.logits[a]>r.logits[b]?a:b),r.predicted);
  }
  if(r.strategy==='llm')apiInput(r,'verification',{claim:r.claim,evidence:r.evidence});
 }
});
check('Demo references approve exactly the actual extracted units and preserve original results',()=>{
 const receipt=json('review/demo-approval.v1.json');assert.equal(receipt.packetSha256,fileHash('DEMO_REVIEW.md'));
 assert.equal(demoRefs.sourceResultSha256,hash(demo));assert.equal(demoRefs.examples.length,26);
 assert.equal(demoRefs.examples.filter(x=>x.expected==='supported').length,24);
 assert.deepEqual(demoRefs.examples.filter(x=>x.expected!=='supported').map(x=>x.id),['demo-rag-estimate-a3','demo-rag-estimate-a4']);
 for(const x of demoRefs.examples){assert.equal(x.review.status,'approved');assert.equal(x.review.hash,hash({id:x.id,claim:x.claim,expected:x.expected}));
  const d=demo.demos.find(d=>d.id===x.parentId);assert.equal(d.extraction.atoms.find(a=>a.id===x.id).claim,x.claim);
 }
 for(const x of demo.extraction){
  assert.deepEqual(extractionAgreement(x.referenceAtoms,x.atoms),x.agreement);
  const source=extraction.examples.find(e=>e.id===x.id);assert.ok(source);
  apiInput(x,'extraction',{answer:source.answer,segments:segments(source.answer),citations:source.citations.map(c=>({passageId:c.passageId}))});
 }
});
// Re-run only the pure removal policy with recorded predictions; no model or API call.
for(const d of demo.demos){
 apiInput(d.generation,'generation',{question:d.question,evidence:d.evidence});
 apiInput(d.extraction,'extraction',{answer:d.answer,segments:segments(d.answer),citations:d.citations.map(c=>({passageId:c.passageId}))});
 for(const model of ['nli','llm']){
  const recorded=d.pipelines[model];let i=0;
  const replay=await verifyAnswer(d,d.extraction.atoms,async input=>{
   const decision=recorded.decisions[i++];assert.equal(decision.atom.claim,input.claim);
   if(model==='llm')apiInput(decision.verification,'verification',{claim:input.claim,evidence:input.evidence});
   return decision.verification;
  });
  assert.deepEqual(replay,recorded);assert.equal(recorded.attempts,1);assert.equal(recorded.outputUsesOriginalSegmentsOnly,true);
 }
}
checked.push('Both bounded removal policies replay exactly from saved predictions, without inference');
check('All observed API usage accounted for under the explicitly approved budget',()=>{
 const auth=json('review/api-authorization.v1.json');assert.equal(auth.explicitUserApproval,true);assert.equal(auth.maximumUsd,.5);
 assert.equal(fileHash('review/api-authorization.v1.json'),freeze.budget.authorizationFileSha256);
 assert.equal(reservations.length,102);assert.equal(completions.length,102);assert.equal(reservationMap.size,102);
 assert.equal(new Set(completions.map(x=>x.requestId)).size,102);
 for(const r of reservations){assert.ok(Date.parse(auth.approvedAt)<=Date.parse(r.at));const c=completions.find(x=>x.requestId===r.requestId);assert.equal(c.status,'completed');assert.ok(c.costUsd<=r.maximumUsd);near(c.costUsd,(c.usage.input_tokens*.75+c.usage.output_tokens*4.5)/1e6);}
 assert.equal(usedRequests.size,102); // 56 verification + 6 generation + 14 extraction + 26 demo verification.
 const cost=completions.reduce((s,x)=>s+x.costUsd,0),upper=reservations.reduce((s,x)=>s+x.maximumUsd,0);
 near(cost,final.costs.estimatedUsd);near(upper,final.costs.conservativeUpperReservationsUsd);assert.ok(upper<=.5);
 for(const x of demo.extraction){const r=reservationMap.get(x.requestId);assert.equal(r.kind,'extraction');assert.equal(x.status,'completed');}
});


// Pin the reviewable deliverables, raw observations and archived sources, excluding local caches.
function files(dir=''){
 return readdirSync(new URL(dir||'.',root),{withFileTypes:true}).flatMap(e=>{
  if(e.name.startsWith('.')||e.name==='__pycache__')return [];
  const p=dir+e.name;if(p==='results/final-v2/verification.json')return [];
  return e.isDirectory()?files(p+'/'):[p];
 });
}
const artifactHashes=Object.fromEntries(files().sort().map(p=>[p,fileHash(p)]));
const receiptPath='results/final-v2/verification.json';
verifyArchivedArtifacts('vivian-claim-verification-lab', artifactHashes, json('results/final-v2/verification.json').artifactHashes);
console.log(JSON.stringify({passed:checked.length,checks:checked,artifacts:Object.keys(artifactHashes).length,estimatedApiUsd:final.costs.estimatedUsd},null,2));
