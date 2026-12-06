import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { CONFIG, STRATEGIES } from './strategies.mjs';
import { rewriteInstruction } from './providers.mjs';
import { root, json, digest, loadSnapshot, validateDataset } from './snapshot.mjs';
export const SOURCE_FILES=['run.mjs','strategies.mjs','providers.mjs','metrics.mjs','report.mjs','snapshot.mjs','review.mjs','evaluation-config.mjs','reranker.py','requirements.lock.txt','../../src/features/studio/hybrid-search.ts','../../src/features/academy/embedding.server.ts'];
export const fileHash=path=>createHash('sha256').update(readFileSync(new URL(path,root))).digest('hex');
export function validateFrozenRun(frozen,{dataset,snapshot,strategies,split,repeats,maxUsd,reranker,limitQuestions,out,revision}){
 assert.equal(frozen.status,'frozen-before-heldout');assert.ok(frozen.frozenAt);
 assert.equal(split,'test');assert.equal(reranker,'local');assert.equal(limitQuestions,undefined);
 assert.equal(out,frozen.runName);assert.equal(repeats,frozen.repeats);
 assert.deepEqual(strategies,frozen.strategies);assert.deepEqual(CONFIG,frozen.retrieval);
 assert.equal(digest(dataset),frozen.dataset.sha256);assert.equal(snapshot.manifest.corpusSha256,frozen.corpus.sha256);
 assert.equal(snapshot.manifest.indexSha256,frozen.corpus.indexSha256);
 assert.equal(revision,frozen.models.reranker.revision);
 assert.ok(maxUsd>0&&maxUsd<=frozen.authorization.additionalMaximumUsd);
 assert.ok(frozen.authorization.priorConservativeReservedUsd+maxUsd<=frozen.authorization.cumulativeMaximumUsd);
 assert.equal(fileHash('human-review/alex-confirmations.v1.json'),frozen.authorization.confirmationFileSha256);
 assert.equal(rewriteInstruction,frozen.models.rewrite.instructions);
 assert.deepEqual(frozen.abstention.rerankerAlternatives,[0,-3.7235450744628906]);
 assert.deepEqual(Object.keys(frozen.sourceFileHashes),SOURCE_FILES);
 assert.deepEqual(dataset.questions.filter(q=>q.split==='test').map(q=>q.id),frozen.questionIds);
 for(const [path,sha] of Object.entries(frozen.sourceFileHashes))assert.equal(fileHash(path),sha,`Frozen source changed: ${path}`);
 validateDataset(dataset,snapshot.corpus,snapshot.manifest,{split:'test'});
 return true;
}
export function freezeEvaluation(){
 const snapshot=loadSnapshot(),dataset=json('data/questions.v2.json');
 validateDataset(dataset,snapshot.corpus,snapshot.manifest,{split:'dev'});validateDataset(dataset,snapshot.corpus,snapshot.manifest,{split:'test'});
 const confirmations=json('human-review/alex-confirmations.v1.json');const auth=confirmations.decisions.find(d=>d.issue==='held-out payload and cost');
 assert.equal(auth.answer,'Authorize the held-out calls and spending');
 const prior=json('results/verification.json');
 const fitted=json('results/abstention-dev-analysis-v2/analysis.json').strategies.rerank.bestFitted.threshold;
 assert.equal(fitted,-3.7235450744628906);
 const frozen={version:1,status:'frozen-before-heldout',frozenAt:new Date().toISOString(),gitCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),runName:'heldout-reviewed-v2',questionIds:dataset.questions.filter(q=>q.split==='test').map(q=>q.id),strategies:STRATEGIES,repeats:2,finalKs:[1,3,5,8],
  dataset:{path:'data/questions.v2.json',sha256:digest(dataset),fileSha256:fileHash('data/questions.v2.json'),reviewer:'Alex Severino',scope:dataset.humanReview.scope},
  corpus:{sha256:snapshot.manifest.corpusSha256,indexSha256:snapshot.manifest.indexSha256,passages:93},retrieval:CONFIG,
  models:{embedding:{model:'text-embedding-3-small',dimensions:256,format:'float',note:'Provider model alias; corpus vectors frozen, query provider weights not independently version-pinnable.'},rewrite:{model:CONFIG.rewriteModel,instructions:rewriteInstruction,reasoningEffort:'none',maxOutputTokens:512,guard:'Current versioned guardedRewrite; no prompt tuning after held-out execution'},reranker:{model:'cross-encoder/ms-marco-MiniLM-L6-v2',revision:'233902d25c440f23af6f7d6e94d2946bac0bee0a',device:'cpu',batchSize:16,maxLength:512,environmentLockSha256:fileHash('requirements.lock.txt')}},
  abstention:{lexicalTopBm25:1,semanticAndHybridMaximumReturnedCosine:.3,rerankerAlternatives:[0,fitted],selectionPolicy:'Both alternatives predeclared and reported; no threshold selected or adjusted from held-out outcomes.',fittedThresholdSource:{path:'results/abstention-dev-analysis-v2/analysis.json',sha256:fileHash('results/abstention-dev-analysis-v2/analysis.json'),fitOn:'Original draft-label development questions only; value retained without refitting after human review.'}},
  authorization:{reviewer:'Alex Severino',confirmationFile:'human-review/alex-confirmations.v1.json',confirmationFileSha256:fileHash('human-review/alex-confirmations.v1.json'),additionalMaximumUsd:auth.additionalMaximumUsd,cumulativeMaximumUsd:auth.cumulativeMaximumUsd,priorEstimatedUsd:prior.estimatedUsd,priorConservativeReservedUsd:prior.conservativeReservedUsd,allowedPurpose:['held-out query embedding','held-out query rewriting'],destinations:['https://api.openai.com/v1/embeddings','https://api.openai.com/v1/responses']},
  sourceFileHashes:Object.fromEntries(SOURCE_FILES.map(p=>[p,fileHash(p)])),conditions:{order:'Serial questions with cyclically rotated strategies, two timing repetitions; no outcome-based retries',applicationCache:'none',modelCache:'Pre-downloaded local model, HF_HUB_OFFLINE=1',warmup:'none; first model load included',threads:2,answerGeneration:'none',heldoutSelection:'Fixed 12 existing test questions; no tuning from their outcomes'}};
 writeFileSync(new URL('data/evaluation.frozen.v1.json',root),JSON.stringify(frozen,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({frozenAt:frozen.frozenAt,datasetSha256:frozen.dataset.sha256,manifestSha256:digest(frozen),questions:frozen.questionIds?.length??dataset.questions.filter(q=>q.split==='test').length,thresholds:frozen.abstention.rerankerAlternatives},null,2));
}
if(process.argv[1]===new URL(import.meta.url).pathname){if(process.argv[2]!=='freeze')throw Error('Use evaluation-config.mjs freeze');freezeEvaluation();}
