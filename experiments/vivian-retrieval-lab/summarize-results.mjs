import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { root, json } from './snapshot.mjs';
const baseline=json('results/full-dev-baseline-v1/results.json');
const correction=json('results/canonical-score-fix-dev-v1/results.json');
const analysis=json('results/abstention-dev-analysis-v2/analysis.json');
const receipt=json('results/verification.json');
const strategies=baseline.metadata.strategies;
const choose=s=>s==='hybrid-canonical'?correction:baseline;
const summaries=Object.fromEntries(strategies.map(s=>[s,{source:s==='hybrid-canonical'?'canonical-score-fix-dev-v1':'full-dev-baseline-v1',summary:choose(s).summaries[s],categories:choose(s).categories[s]}]));
const combinedRows=strategies.flatMap(s=>choose(s).rows.filter(r=>r.strategy===s));
const inputHashes=Object.fromEntries(['full-dev-baseline-v1','canonical-score-fix-dev-v1'].map(run=>[run,createHash('sha256').update(readFileSync(new URL(`results/${run}/results.json`,root))).digest('hex')]));
writeFileSync(new URL('results/comparison.v1.json',root),JSON.stringify({status:'provisional; draft labels',scope:'development only',inputResultHashes:inputHashes,receipt,strategies:summaries},null,2)+'\n');
const esc=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const fields=['questionId','strategy','sourceRun','repeat','category','answerable','k','precision','recall','hitRate','mrr','ndcg','latencyMs','costUsd','abstained','originalQuery','query','passageIds'];
const records=combinedRows.flatMap(r=>[1,3,5,8].map(k=>[r.questionId,r.strategy,summaries[r.strategy].source,r.repeat,r.category,r.answerable,k,...['precision','recall','hitRate','mrr','ndcg'].map(m=>r.metrics[k][m]),r.latencyMs,r.costUsd,r.abstained,r.originalQuery,r.query,r.matches.map(m=>m.record.passageId).join('|')].map(esc).join(',')));
writeFileSync(new URL('results/comparison-questions.csv',root),[fields.join(','),...records].join('\n')+'\n');
const f=(x,places=3)=>Number(x).toFixed(places);const percent=x=>f(x*100,1)+'%';
const lines=['# Vivian development benchmark results','',
 '**Provisional findings: all relevance labels still require human review. The 12 held-out questions remain unexecuted.**','',
 `Completed the five requested strategies plus canonical RRF on 48 development questions, twice per arm: **576 baseline observations**, plus **96 separately saved canonical correction observations**. No provider failures. The baseline run took ${f(receipt.baselineWallMs/1000,1)} seconds; the correction run took ${f(receipt.correctionWallMs/1000,1)} seconds. These are run wall times, excluding setup and analysis.`, '',
 `Total estimated OpenAI charge: **US$${f(receipt.estimatedUsd,8)}**, below the approved US$0.50. There were ${receipt.usageByKind.embedding.calls} embedding calls and ${receipt.usageByKind.rewrite.calls} rewrite calls; ${receipt.usageByKind.rerank.calls} reranking requests ran locally on CPU. The cap's conservative reservations totalled US$${f(receipt.conservativeReservedUsd,6)}; that is an allowance, not actual expenditure. Estimates use observed tokens and documented standard prices, not a billing invoice.`, '',
 '## Retrieval quality and latency', '',
 'These metrics score retrieved candidates **before** the abstention decision. Positive-query metrics use 40 distinct answerable questions with two observations each; negative questions are evaluated separately. Repetitions measure timing variation, not twice as many independent questions.', '',
 '| Strategy | Precision@5 | Recall@5 | MRR@5 | nDCG@5 | p50 ms | p95 ms | Estimated USD/query |', '|---|---:|---:|---:|---:|---:|---:|---:|'];
for(const s of strategies) {
 const a=summaries[s].summary;const m=a.metrics[5];
 lines.push(`| ${s} | ${f(m.precision)} | ${f(m.recall)} | ${f(m.mrr)} | ${f(m.ndcg)} | ${f(a.latencyMs.p50,2)} | ${f(a.latencyMs.p95,2)} | ${f(a.estimatedUsd.totalKnown/a.observations,8)} |`);
}
lines.push('', 'Semantic has the highest Recall@5 here; production-style hybrid has the highest MRR@5 and nDCG@5. This is a trade-off rather than a universal winner. At k=8, hybrid recall is higher than semantic recall; all k values and category breakdowns are in the machine-readable comparison and source reports. No significance or generalisation claim is justified by this small draft dataset.', '',
 'The local cross-encoder did not improve ranking quality in this run and added CPU latency. The LLM proposed a changed query only once in 96 requests, and the preservation guard fell back for that proposal. **Zero effective queries changed**, so rewriting reproduced the reranking results while adding roughly 1.1 seconds to median latency and most of the API expenditure. This does not establish that a different rewriting prompt/model would be ineffective.', '',
 '## Abstention findings', '',
 '| Strategy | Unanswerable observations rejected | Answerable observations wrongly rejected |', '|---|---:|---:|');
for(const s of strategies){const a=summaries[s].summary;lines.push(`| ${s} | ${percent(a.negatives.correctAbstentionRate)} | ${percent(a.answerableFalseAbstentionRate)} |`);}
lines.push('',
 'BM25 returned and accepted irrelevant evidence for every unanswerable development question. Semantic and both hybrid variants rejected five of eight negative intents, while accepting questions about an unpublished price, an invented paper and a delivery charge. Similarity to a paper or packaging page does not establish price or availability.',
 'Reranking rejected all eight negative intents at the original logit threshold of 0, but also refused 14 of the 40 answerable questions. An offline threshold of approximately -3.724 rejected all eight negative intents while refusing five of the 40 answerable questions on these same data. **That is an optimistic development fit, not an independently validated improvement.** The replay is saved separately, changes no original decisions, and makes no new API calls.', '',
 '## Canonical-RRF correction and preservation', '',
 'The investigation found a lab defect: lexical-only union candidates in the original canonical arm carried BM25 in the field used as cosine for abstention. The baseline is preserved exactly, including that defect and its original source. The lab correction keeps real cosine and BM25 in separate fields. All 96 corrected canonical observations returned the same passage order as their original counterparts. Only the corrected canonical run is used in the comparison table and the current abstention analysis. Its latency comes from the later correction run and is labelled by source, rather than presented as simultaneous with the other arms.', '',
 'Original result and archived-source hashes are in [baselines.v1.sha256.json](results/baselines.v1.sha256.json). The original [ERRATA.md](results/full-dev-baseline-v1/ERRATA.md) explains the invalid canonical abstention figures. [verification.json](results/verification.json) checks completeness, costs, duplicate observations, snapshot consistency, untouched baselines and no held-out execution.', '',
 '## Recommendation', '',
 'Keep production Vivian unchanged. Review the relevance labels before drawing a product conclusion. Production-style hybrid remains a sensible baseline to retain: it has the strongest first-useful-result metric here at about the same median network latency as semantic search. Semantic is a useful recall-focused comparison; the added reranker and rewrite stages have not demonstrated a ranking benefit in this run.',
 'Treat evidence sufficiency as distinct from topical relevance: a fact-specific question needs a passage that establishes that fact. Review calibration on the development set before selecting an abstention threshold, and consider a separately measured evidence-sufficiency verifier or clarification policy. Do not tune those choices using held-out outcomes. After human review and a frozen configuration, the held-out set can be evaluated with explicit approval.', '',
 '## Review and inspect', '',
 '- [Human review packet: all 60 questions, proposed scores and full expected passages](REVIEW.md)',
 '- [Spreadsheet-friendly review CSV](review.csv)',
 '- [All 93 frozen passages](CORPUS_REVIEW.md)',
 '- [Consolidated comparison JSON, with run provenance](results/comparison.v1.json)',
 '- [Consolidated per-question/strategy/repeat/k CSV](results/comparison-questions.csv)',
 '- [Original complete baseline report, with preserved canonical defect](results/full-dev-baseline-v1/REPORT.md)',
 '- [Corrected canonical report](results/canonical-score-fix-dev-v1/REPORT.md)',
 '- [Abstention investigation, actual failure passages and threshold replay](results/abstention-dev-analysis-v2/REPORT.md)',
 '- [Architecture audit](ARCHITECTURE.md) and [learning guide](LEARNINGS.md)', '',
 'Production source, runtime behaviour and production dependencies are unchanged. No push or deployment was performed. Dataset labels remain draft; displaying held-out questions for review does not execute them.');
writeFileSync(new URL('RESULTS.md',root),lines.join('\n')+'\n');
const correctionFolder=new URL('results/canonical-score-fix-dev-v1/',root);mkdirSync(new URL('source/',correctionFolder));
writeFileSync(new URL('source/strategies.mjs',correctionFolder),readFileSync(new URL('strategies.mjs',root)),{flag:'wx'});
const correctionFiles={};for(const p of ['results.json','observations.jsonl','questions.csv','REPORT.md','source/strategies.mjs'])correctionFiles[p]=createHash('sha256').update(readFileSync(new URL(p,correctionFolder))).digest('hex');
writeFileSync(new URL('checksums.sha256.json',correctionFolder),JSON.stringify(correctionFiles,null,2)+'\n',{flag:'wx'});
console.log('Wrote RESULTS.md, consolidated JSON/CSV and correction source/checksums.');
