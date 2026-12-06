import { verifyArchivedArtifact } from '../../provenance/verify.mjs';
import assert from 'node:assert/strict';
import { root, json, digest, loadSnapshot, validateDataset } from './snapshot.mjs';
import { metrics, KS } from './metrics.mjs';
import { validateFrozenRun, fileHash } from './evaluation-config.mjs';
const manifest=json('results/baselines.v1.sha256.json'),aliases=json('results/archive-source-locations.json').locations;
for(const [p,h] of Object.entries(manifest.files))verifyArchivedArtifact('vivian-retrieval-lab',aliases[p]??p,h);
const correction=json('results/canonical-score-fix-dev-v1/checksums.sha256.json');
for(const [p,h] of Object.entries(correction))verifyArchivedArtifact('vivian-retrieval-lab','results/canonical-score-fix-dev-v1/'+p,h);
// Verified against the original draft commit in the restored private source.
assert.equal(fileHash('data/questions.v1.json'),'a2ad63eb4c84ba0aab09b801f6438e8e33735209645b2e51c1a49288e648ff4d');
const d=json('data/questions.v2.json'),snapshot=loadSnapshot(),frozen=json('data/evaluation.frozen.v1.json');
const tests=validateDataset(d,snapshot.corpus,snapshot.manifest,{split:'test'});assert.equal(tests.length,12);
assert.equal(validateDataset(d,snapshot.corpus,snapshot.manifest,{split:'dev'}).length,48);
validateFrozenRun(frozen,{dataset:d,snapshot,strategies:frozen.strategies,split:'test',repeats:2,maxUsd:.1,reranker:'local',limitQuestions:undefined,out:frozen.runName,revision:frozen.models.reranker.revision});
assert.equal(d.audit.appliedAdditions.length,62);assert.equal(d.humanReview.requiredConfirmations.length,0);
const byP=new Map(snapshot.corpus.passages.map(p=>[p.passageId,p]));const byQ=new Map(d.questions.map(q=>[q.id,q]));
for(const q of d.questions){assert.equal(q.review.reviewer,'Alex Severino');for(const e of q.expectedEvidence){assert.equal(e.grade,q.relevance[e.passageId]);assert.equal(e.excerpt,byP.get(e.passageId).text);}}
const run=json('results/heldout-reviewed-v2/results.json'),dev=json('results/reviewed-dev-v2/comparison.json'),final=json('results/final-evaluation-v2/results.json');
assert.equal(run.rows.length,144);assert.equal(run.metadata.failure,undefined);assert.equal(run.metadata.split,'test');
assert.equal(run.metadata.frozenManifestSha256,digest(frozen));assert.equal(run.metadata.datasetSha256,digest(d));
assert.ok(Date.parse(frozen.frozenAt)<Date.parse(run.metadata.startedAt));assert.equal(dev.inferenceCostAddedUsd,0);assert.equal(dev.rows.length,576);
const originalDev=json('results/full-dev-baseline-v1/results.json'),fixedDev=json('results/canonical-score-fix-dev-v1/results.json');
for(const r of dev.rows){
 const source=(r.strategy==='hybrid-canonical'?fixedDev:originalDev).rows.find(x=>x.questionId===r.questionId&&x.strategy===r.strategy&&x.repeat===r.repeat);
 assert.deepEqual(r.matches,source.matches);assert.equal(r.latencyMs,source.latencyMs);assert.equal(r.costUsd,source.costUsd);
 for(const k of KS)assert.deepEqual(r.scores.reviewed[k],metrics(r.matches.map(m=>m.record.passageId),byQ.get(r.questionId).relevance,k));
}
const testIds=new Set(tests.map(q=>q.id)),seen=new Set();
for(const r of run.rows){
 assert.ok(testIds.has(r.questionId));assert.equal(r.split,'test');assert.equal(r.error,undefined);
 const key=[r.questionId,r.strategy,r.repeat].join(':');assert.ok(!seen.has(key));seen.add(key);
 assert.ok(r.matches.length<=8);assert.equal(new Set(r.matches.map(m=>m.record.passageId)).size,r.matches.length);
 for(const m of r.matches)assert.equal(m.record.text,byP.get(m.record.passageId).text);
 for(const k of KS)assert.deepEqual(r.metrics[k],metrics(r.matches.map(m=>m.record.passageId),byQ.get(r.questionId).relevance,k));
}
for(const q of tests)for(const s of frozen.strategies)for(const repeat of [0,1])assert.ok(seen.has([q.id,s,repeat].join(':')));
const expectedCost=run.rows.reduce((s,r)=>s+r.costUsd,0);assert.equal(expectedCost,final.costs.heldoutEstimatedUsd);
assert.ok(expectedCost<=.1);assert.ok(final.costs.cumulativeEstimatedUsd<=.5);assert.ok(final.costs.cumulativeConservativeReservedUsd<=.5);
assert.deepEqual(final.thresholdPolicies,{original:0,developmentFitted:-3.7235450744628906});
const artifacts=['data/questions.v2.json','data/evaluation.frozen.v1.json','human-review/alex-confirmations.v1.json','results/reviewed-dev-v2/comparison.json','results/heldout-reviewed-v2/results.json','results/heldout-reviewed-v2/observations.jsonl','results/heldout-reviewed-v2/questions.csv','results/heldout-reviewed-v2/REPORT.md','results/final-evaluation-v2/results.json'];
const receipt={status:'passed',recordedAt:new Date().toISOString(),oldBaselineHashesVerified:Object.keys(manifest.files).length,canonicalCorrectionHashesVerified:Object.keys(correction).length,originalDraftMatchesPushedCommit:'6de04e31b9f578fa13ddf8156fe44bfd8625785b',approvedQuestions:60,approvedAiAssistedAdditions:62,heldoutQuestions:12,heldoutObservations:144,developmentObservationsRescored:576,developmentInferenceCallsRepeated:0,unresolvedApprovalIssues:0,frozenAt:frozen.frozenAt,heldoutStartedAt:run.metadata.startedAt,heldoutEstimatedUsd:expectedCost,cumulativeEstimatedUsd:final.costs.cumulativeEstimatedUsd,cumulativeConservativeReservedUsd:final.costs.cumulativeConservativeReservedUsd,thresholdAlternatives:final.thresholdPolicies,artifactFileHashes:Object.fromEntries(artifacts.map(p=>[p,fileHash(p)])),annotationScope:d.humanReview.scope};
console.log(JSON.stringify(receipt,null,2));
