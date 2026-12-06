// Read-only offline verification, except an explicitly requested one-time artifact receipt.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {verifyArchivedArtifacts} from '../../provenance/verify.mjs';
import {root,json,hash,fileHash,loadCorpus,referenceContent,validateApproved,STRATEGIES} from './core.mjs';
import {score,summarize} from './scoring.mjs';
import {analyze,RUNS} from './analysis.mjs';
const checks=[],check=(name,fn)=>{fn();checks.push(name);};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
const data=json('data/benchmark.v2.json'),freeze=json('data/evaluation.frozen.v1.json'),auth=json('review/api-authorization.v1.json'),approval=json('review/human-approval.v1.json');
const a=analyze(),final=json('results/final-v1/results.json');
check('Original and approved reference content, review packet and family gates',()=>{
 assert.equal(data.questions.length,32);assert.equal(validateApproved(data,'dev').length,24);assert.equal(validateApproved(data,'test').length,8);
 const draft=json('data/benchmark.v1.json');assert.equal(data.parentSha256,hash(draft));assert.equal(approval.draftDatasetSha256,hash(draft));assert.equal(approval.packetSha256,fileHash('REVIEW.md'));
 assert.equal(approval.referenceApproval,true);assert.equal(approval.apiApproval,true);assert.equal(auth.project,3);assert.equal(auth.maximumUsd,4);
 for(const q of data.questions){assert.deepEqual(referenceContent(q),referenceContent(draft.questions.find(x=>x.id===q.id)));assert.equal(q.review.status,'approved');assert.equal(q.review.hash,hash(referenceContent(q)));}
});
check('Frozen corpus, source licences and scientific passage provenance',()=>{
 const corpus=loadCorpus();assert.equal(corpus.length,187);assert.equal(hash(corpus),data.corpusSha256);assert.equal(hash(corpus),freeze.corpusSha256);
 const science=json('data/science-corpus.v1.json');assert.equal(science.articles.length,5);assert.equal(science.passages.length,90);
 for(const article of science.articles){assert.ok(article.licenseText.includes('Creative Commons Attribution'));assert.ok(article.authors.length);assert.ok(article.publicationDates.length);assert.match(article.retrievalUrl,/europepmc\/webservices\/rest\/PMC\d+\/fullTextXML$/);}
 for(const p of science.passages){assert.ok(science.articles.some(a=>a.pmcid===p.documentId));assert.ok(p.section&&p.sourceLocation&&p.authors.length);assert.ok(['abstract','full_text'].includes(p.evidenceType));assert.ok(p.extraction.originalParagraphSha256);assert.match(p.sourceUrl,/pmc.ncbi.nlm.nih.gov/);}
 assert.equal(json('data/project-corpus.v1.json').passages.length,4);
});
check('Approval and exact configuration/source freeze precede the sole held-out execution',()=>{
 const held=a.runs.find(r=>r.name==='heldout-reviewed-v2');assert.ok(Date.parse(auth.approvedAt)<Date.parse(freeze.createdAt));assert.ok(Date.parse(freeze.createdAt)<Date.parse(held.metadata.startedAt));
 assert.equal(freeze.datasetSha256,hash(data));assert.equal(freeze.authorizationSha256,hash(auth));assert.equal(freeze.sharedLexicalSourceSha256,fileHash('../../src/features/studio/hybrid-search.ts'));
 assert.deepEqual(freeze.configuration,json('data/protocol.v2.json'));
 for(const [p,h]of Object.entries(freeze.sourceHashes)){assert.equal(fileHash(p),h);assert.equal(fileHash(`results/heldout-reviewed-v2/source/${p}.txt`),h);}
 const testRuns=RUNS.filter(n=>json(`results/${n}/results.json`).metadata.split==='test');assert.deepEqual(testRuns,['heldout-reviewed-v2']);
 assert.deepEqual(held.metadata.questions,freeze.heldoutIds);assert.deepEqual(held.metadata.sourceHashes,freeze.sourceHashes);
});
check('All raw JSONL, source snapshots, observation counts and recomputed frozen metrics',()=>{
 const expected=[96,12,32,12];
 for(const [i,name]of RUNS.entries()){
  const r=json(`results/${name}/results.json`);assert.equal(r.rows.length,expected[i]);
  const lines=readFileSync(new URL(`results/${name}/observations.jsonl`,root),'utf8').trim().split('\n').map(JSON.parse);assert.deepEqual(lines,r.rows);
  for(const [p,h]of Object.entries(r.metadata.sourceHashes))assert.equal(fileHash(`results/${name}/source/${p}.txt`),h);
  const keys=r.rows.map(x=>x.questionId+':'+x.strategy);assert.equal(new Set(keys).size,expected[i]);
  for(const qid of r.metadata.questions)assert.deepEqual(r.rows.filter(x=>x.questionId===qid).map(x=>x.strategy).sort(),[...STRATEGIES].sort());
  for(const row of r.rows){const q=data.questions.find(x=>x.id===row.questionId);assert.equal(q.split,r.metadata.split);assert.deepEqual(score(q,row.result,row.judgement),row.metrics);}
  assert.deepEqual(summarize(r.rows),r.summary);
 }
 assert.equal(a.runs.reduce((s,r)=>s+r.rows.length,0),152);
});
check('Every API request reconciled, incomplete usage preserved and caps respected',()=>{
 const ledger=readFileSync(new URL('results/api-ledger.jsonl',root),'utf8').trim().split('\n').map(JSON.parse),reservations=ledger.filter(x=>x.event==='reservation'),completions=ledger.filter(x=>x.event==='completion');
 assert.equal(reservations.length,358);assert.equal(completions.length,358);assert.equal(a.accountedRequests.length,358);assert.equal(new Set(a.accountedRequests).size,358);
 assert.ok(reservations.length<=634);assert.ok(a.costs.conservativeReservedUsd<=4);assert.equal(a.costs.unknownCompletions,0);assert.equal(a.costs.unpricedCompletions,0);
 near(a.costs.estimatedUsd,.72279525);near(a.costs.conservativeReservedUsd,2.84099025);
 for(const r of reservations){const c=completions.find(x=>x.requestId===r.requestId);assert.ok(c);assert.ok(Date.parse(auth.approvedAt)<=Date.parse(r.at));assert.equal(r.model,freeze.model);near(c.costUsd,(c.usage.input_tokens*.75+c.usage.output_tokens*4.5)/1e6);assert.ok(c.costUsd<=r.maximumUsd);}
 assert.equal(a.costs.statuses.incomplete,8);assert.equal(a.accountingCorrections.length,12);
});
check('Consolidated comparisons, denominators, policy audits and actual traces derive from preserved data',()=>{
 assert.deepEqual(final.costs,a.costs);assert.deepEqual(final.reliability,a.reliability);assert.deepEqual(final.repeats,a.repeats);assert.deepEqual(final.accountingCorrections,a.accountingCorrections);
 assert.equal(final.observations.length,152);assert.equal(final.datasetSha256,hash(data));assert.equal(final.frozenManifestSha256,hash(freeze));
 for(const run of a.runs){assert.deepEqual(final.runs.find(x=>x.name===run.name).summary,run.summary);for(const row of run.rows){const f=final.observations.find(x=>x.run===run.name&&x.questionId===row.questionId&&x.strategy===row.strategy);assert.equal(f.taskSuccess,row.metrics.taskSuccess);near(f.engineEstimatedUsd,row.accounting.observedKnownUsd);}}
 assert.equal(a.policySummary.audited,3);assert.equal(a.policySummary.inapplicable,1);assert.equal(a.policySummary.flagged,0);
 for(const r of a.policy.rows){const original=a.runs[0].rows.find(x=>x.questionId===r.questionId&&x.strategy==='rag').result.state.answer;assert.deepEqual(r.originalAnswer,original);if(r.audit){assert.equal(r.originalAnswerSha256,hash(original));assert.deepEqual(r.policies.flag,r.policies.abstain);}}
 for(const t of json('results/final-v1/representative-traces.json').traces){const source=a.runs.find(r=>r.name===t.run).rows.find(r=>r.questionId===t.questionId&&r.strategy===t.strategy);assert.deepEqual(t.result,source.result);}
 for(const stats of Object.values(a.reliability))assert.equal(stats.budgetViolations,0);
 assert.equal(readFileSync(new URL('results/final-v1/comparison.csv',root),'utf8').trim().split('\n').length,153);
});

function files(dir=''){return readdirSync(new URL(dir||'.',root),{withFileTypes:true}).flatMap(e=>{if(e.name.startsWith('.')||e.name==='__pycache__')return [];const p=dir+e.name;if(p==='results/final-v1/verification.json')return [];return e.isDirectory()?files(p+'/'):[p];});}
const artifactHashes=Object.fromEntries(files().sort().map(p=>[p,fileHash(p)]));
verifyArchivedArtifacts('vivian-agentic-orchestration-lab', artifactHashes, json('results/final-v1/verification.json').artifactHashes);
console.log(JSON.stringify({passed:checks.length,checks,artifacts:Object.keys(artifactHashes).length,observations:152,requests:a.costs.requests,estimatedUsd:a.costs.estimatedUsd},null,2));
