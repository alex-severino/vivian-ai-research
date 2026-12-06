import { verifyArchivedArtifact } from '../../provenance/verify.mjs';
import assert from 'node:assert/strict';
import { loadSnapshot, json, digest } from './snapshot.mjs';
const originals=json('results/baselines.v1.sha256.json');
const archiveLocations=json('results/archive-source-locations.json').locations;
for(const [path,sha] of Object.entries(originals.files))verifyArchivedArtifact('vivian-retrieval-lab',archiveLocations[path]??path,sha);
const correctedHashes=json('results/canonical-score-fix-dev-v1/checksums.sha256.json');
for(const [path,sha] of Object.entries(correctedHashes))verifyArchivedArtifact('vivian-retrieval-lab','results/canonical-score-fix-dev-v1/'+path,sha);
const snapshot=loadSnapshot();const dataset=json('data/questions.v1.json');
const dev=dataset.questions.filter(q=>q.split==='dev');const testIds=new Set(dataset.questions.filter(q=>q.split==='test').map(q=>q.id));
const corpusIds=new Set(snapshot.corpus.passages.map(p=>p.passageId));
const baseline=json('results/full-dev-baseline-v1/results.json');
const corrected=json('results/canonical-score-fix-dev-v1/results.json');
for(const run of [baseline,corrected]) {
 assert.equal(run.metadata.failure,undefined);assert.equal(run.metadata.split,'dev');
 assert.equal(run.metadata.datasetSha256,digest(dataset));assert.equal(run.metadata.snapshot.corpusSha256,snapshot.manifest.corpusSha256);
 assert.equal(run.rows.length,dev.length*run.metadata.strategies.length*2);
 const keys=new Set();
 for(const row of run.rows) {
  assert.equal(row.error,undefined);assert.equal(row.split,'dev');assert.ok(!testIds.has(row.questionId));assert.ok(Number.isFinite(row.costUsd));
  const key=`${row.strategy}:${row.questionId}:${row.repeat}`;assert.ok(!keys.has(key));keys.add(key);
  assert.ok(row.matches.length<=8);assert.equal(new Set(row.matches.map(m=>m.record.passageId)).size,row.matches.length);
  for(const match of row.matches)assert.ok(corpusIds.has(match.record.passageId));
 }
}
const rankingDifferences=[];
for(const fixed of corrected.rows) {
 const original=baseline.rows.find(r=>r.strategy===fixed.strategy&&r.questionId===fixed.questionId&&r.repeat===fixed.repeat);
 if(JSON.stringify(fixed.matches.map(m=>m.record.passageId))!==JSON.stringify(original.matches.map(m=>m.record.passageId)))rankingDifferences.push(`${fixed.questionId}:${fixed.repeat}`);
 assert.ok(fixed.matches.every(m=>m.score>=-1&&m.score<=1));
}
const usage=Object.values({baseline,corrected}).flatMap(r=>r.rows.flatMap(row=>row.usage));
const usageByKind={};for(const u of usage){usageByKind[u.kind]??={calls:0,estimatedUsd:0};usageByKind[u.kind].calls++;usageByKind[u.kind].estimatedUsd+=u.costUsd??0;}
const estimatedUsd=baseline.rows.reduce((s,r)=>s+r.costUsd,0)+corrected.rows.reduce((s,r)=>s+r.costUsd,0);
const conservativeReservedUsd=baseline.metadata.reservedUsd+corrected.metadata.reservedUsd;
assert.ok(estimatedUsd<=.50);assert.ok(conservativeReservedUsd<=.50);
const receipt={verification:'passed',approvedMaximumUsd:.50,estimatedUsd,conservativeReservedUsd,usageByKind,originalHashesVerified:Object.keys(originals.files).length,correctedHashesVerified:Object.keys(correctedHashes).length,
 baselineObservations:baseline.rows.length,correctionObservations:corrected.rows.length,heldOutExecutions:0,draftQuestions:dataset.questions.length,reviewedQuestions:dataset.questions.filter(q=>q.review.status==='approved').length,
 baselineWallMs:baseline.metadata.wallMs,correctionWallMs:corrected.metadata.wallMs,canonicalRankingDifferences:rankingDifferences,
 notes:['Cost is an estimate from observed API usage and recorded prices, not an invoice.','Canonical baseline abstention defect is corrected only in the separately named correction run.','Original source files and results remain preserved; scores and labels are not silently rewritten.','Local execution: HF_HUB_OFFLINE=1, OMP_NUM_THREADS=2, TOKENIZERS_PARALLELISM=false; pretrained files already downloaded.']};
console.log(JSON.stringify(receipt,null,2));
