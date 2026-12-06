import assert from 'node:assert/strict';
import { test } from 'node:test';
import { approveQuestion } from './review.mjs';
import { digest, json, loadSnapshot, validateDataset } from './snapshot.mjs';
import { validateFrozenRun, SOURCE_FILES, fileHash } from './evaluation-config.mjs';
import { CONFIG, STRATEGIES } from './strategies.mjs';
import { rewriteInstruction } from './providers.mjs';
test('pending human grades cannot pass approval or held-out validation',()=>{
 const pending=json('data/questions.v2.pending.json');const snapshot=loadSnapshot();
 assert.throws(()=>approveQuestion(pending,'ambiguous-07','Alex Severino'),/unresolved/);
 assert.throws(()=>validateDataset(pending,snapshot.corpus,snapshot.manifest,{split:'test'}));
});
test('resolved revision preserves human corrections, subsequent restorations and exact approved-addition scope',()=>{
 const d=json('data/questions.v2.json');const q=id=>d.questions.find(q=>q.id===id);
 assert.equal(q('paraphrase-04').relevance['gc-sample-packs#intro'],1);
 assert.equal(q('ambiguous-07').relevance['gc-ai-preflight-documentation#useful-questions-grounded-answers'],2);
 assert.equal(q('ambiguous-08').relevance['gc-ai-preflight-documentation#your-report'],2);
 assert.equal(q('unanswerable-01').answerable,false);
 assert.equal(d.audit.appliedAdditions.length,62);
 assert.ok(d.audit.appliedAdditions.every(x=>!['A05','C07','C08'].includes(x.group)));
 assert.ok(q('ambiguous-07').humanJudgmentHistory.some(j=>j.grade===0));
 assert.equal(q('ambiguous-06').relevance['gc-fine-art-papers#fineart-pearl'],1);
 assert.equal(q('keyword-02').relevance['gc-fine-art-papers#our-fineart-papers'],undefined);
 assert.equal(q('keyword-02').labelProvenance['gc-sustainability#transportation'].individuallyHumanReviewed,false);
 const snapshot=loadSnapshot();assert.equal(validateDataset(d,snapshot.corpus,snapshot.manifest,{split:'test'}).length,12);
});
test('frozen evaluation rejects changed labels, source, thresholds, strategy selection and unauthorised budgets',()=>{
 const dataset=json('data/questions.v2.json'),snapshot=loadSnapshot();
 const revision='233902d25c440f23af6f7d6e94d2946bac0bee0a';
 const frozen={status:'frozen-before-heldout',frozenAt:'2026-12-05T00:00:00Z',runName:'heldout-reviewed-v2',repeats:2,strategies:STRATEGIES,retrieval:CONFIG,
 dataset:{sha256:digest(dataset)},corpus:{sha256:snapshot.manifest.corpusSha256,indexSha256:snapshot.manifest.indexSha256},models:{reranker:{revision},rewrite:{instructions:rewriteInstruction}},abstention:{rerankerAlternatives:[0,-3.7235450744628906]},
 authorization:{additionalMaximumUsd:.1,priorConservativeReservedUsd:.25941536,cumulativeMaximumUsd:.5,confirmationFileSha256:fileHash('human-review/alex-confirmations.v1.json')},questionIds:dataset.questions.filter(q=>q.split==='test').map(q=>q.id),sourceFileHashes:Object.fromEntries(SOURCE_FILES.map(p=>[p,fileHash(p)]))};
 const args={dataset,snapshot,strategies:STRATEGIES,split:'test',repeats:2,maxUsd:.1,reranker:'local',limitQuestions:undefined,out:'heldout-reviewed-v2',revision};
 assert.equal(validateFrozenRun(frozen,args),true);
 assert.throws(()=>validateFrozenRun(frozen,{...args,maxUsd:.11}));
 assert.throws(()=>validateFrozenRun(frozen,{...args,strategies:['semantic']}));
 const changed=structuredClone(dataset);changed.questions[0].relevance['gc-fine-art-papers#photo-rag']=0;
 assert.throws(()=>validateFrozenRun(frozen,{...args,dataset:changed}));
 const threshold=structuredClone(frozen);threshold.abstention.rerankerAlternatives[1]=-2;
 assert.throws(()=>validateFrozenRun(threshold,args));
 const source=structuredClone(frozen);source.sourceFileHashes['strategies.mjs']='invalid';
 assert.throws(()=>validateFrozenRun(source,args),/Frozen source changed/);
});
