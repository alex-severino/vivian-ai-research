// Final aggregation only: no search, rewriting, model inference or parameter selection.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { root, json, digest } from './snapshot.mjs';
import { aggregate, KS, mean } from './metrics.mjs';
import { decisions } from './analyze-abstention.mjs';
const d=json('data/questions.v2.json'),frozen=json('data/evaluation.frozen.v1.json');
const dev=json('results/reviewed-dev-v2/comparison.json'),test=json('results/heldout-reviewed-v2/results.json');
assert.equal(test.metadata.frozenManifestSha256,digest(frozen));
assert.equal(test.metadata.datasetSha256,digest(d));assert.equal(test.rows.length,144);assert.equal(test.metadata.failure,undefined);
assert.ok(Date.parse(frozen.frozenAt)<Date.parse(test.metadata.startedAt));
const byQ=new Map(d.questions.map(q=>[q.id,q]));
const devRows=dev.rows.map(r=>({...r,metrics:r.scores.reviewed}));
const thresholdPolicies={original:0,developmentFitted:frozen.abstention.rerankerAlternatives[1]};
const abstention={};
for(const split of ['development','heldout']){
 const rows=split==='development'?devRows:test.rows;
 abstention[split]=Object.fromEntries(frozen.strategies.map(s=>[s,s.includes('rerank')?Object.fromEntries(Object.entries(thresholdPolicies).map(([name,t])=>[name,decisions(rows.filter(r=>r.strategy===s),t)])):{original:decisions(rows.filter(r=>r.strategy===s),s==='lexical'?1:.3)}]));
}
const reviewDelta=Object.fromEntries(frozen.strategies.map(s=>[s,Object.fromEntries(KS.map(k=>[k,{originalDraft:dev.summaries[s].draft.metrics[k],primaryHuman:dev.summaries[s].humanPrimary.metrics[k],reviewed:dev.summaries[s].reviewed.metrics[k]}]))]));
const failures=test.rows.filter(r=>r.repeat===0).map(r=>{
 const q=byQ.get(r.questionId),retrieved=r.matches.map(m=>m.record.passageId);
 const fitted=r.strategy.includes('rerank')?(!r.matches.length||r.matches[0].rerankScore<thresholdPolicies.developmentFitted):r.abstained;
 return {questionId:r.questionId,question:q.question,strategy:r.strategy,answerable:q.answerable,metrics:r.metrics,
  originalAbstained:r.abstained,developmentFittedAbstained:fitted,
  missedRelevantAt5:q.relevantPassageIds.filter(id=>!retrieved.slice(0,5).includes(id)),
  missedRelevantAt8:q.relevantPassageIds.filter(id=>!retrieved.slice(0,8).includes(id)),
  expected:q.expectedEvidence,ranked:r.matches.map((m,i)=>({rank:i+1,passageId:m.record.passageId,title:m.record.title,text:m.record.text,grade:q.relevance[m.record.passageId]??0,score:m.score,lexicalScore:m.lexicalScore??null,rerankScore:m.rerankScore??null}))};
}).filter(r=>r.missedRelevantAt5.length||r.answerable&&(r.originalAbstained||r.developmentFittedAbstained)||!r.answerable&&!r.originalAbstained);
const extraCost=test.rows.reduce((s,r)=>s+(r.costUsd??0),0),prior=json('results/verification.json');
const rewrites={development:{observations:96,effectiveChanges:0},heldout:{observations:test.rows.filter(r=>r.rewrite).length,effectiveChanges:test.rows.filter(r=>r.rewrite&&r.query!==r.originalQuery).length,fallbacks:test.rows.filter(r=>r.rewrite?.fallback).length}};
const result={schemaVersion:2,method:'Frozen held-out execution compared with offline-rescored reviewed development data; no selection or fitting from test outcomes',reviewedDatasetSha256:digest(d),frozenManifestSha256:digest(frozen),thresholdPolicies,reviewDelta,
 development:Object.fromEntries(frozen.strategies.map(s=>[s,dev.summaries[s].reviewed])),heldout:test.summaries,categories:{development:dev.categories,heldout:test.categories},abstention,failures,rewrites,
 costs:{heldoutEstimatedUsd:extraCost,cumulativeEstimatedUsd:prior.estimatedUsd+extraCost,heldoutConservativeReservedUsd:test.metadata.reservedUsd,cumulativeConservativeReservedUsd:prior.conservativeReservedUsd+test.metadata.reservedUsd,additionalApprovedMaximumUsd:.1,cumulativeApprovedMaximumUsd:.5},sourceRuns:{development:'reviewed-dev-v2',heldout:'heldout-reviewed-v2'},limitations:['12 held-out questions: only 10 answerable and two unanswerable; two repetitions are not independent relevance samples.','Shared templates/entities and one studio corpus limit independence and generalisation.','Human primary grades plus accepted AI-assisted additions are not exhaustive independent human annotation.','Generated answers, production safety and enterprise-scale behaviour are not evaluated.']};
const folder=new URL('results/final-evaluation-v2/',root);mkdirSync(folder);
writeFileSync(new URL('results.json',folder),JSON.stringify(result,null,2)+'\n');
const columns=['split','strategy','k','precision','recall','hitRate','mrr','ndcg','p50_ms','p95_ms','estimated_usd'];
const csv=[columns.join(',')];
for(const [split,groups] of Object.entries({development:result.development,heldout:result.heldout}))for(const [s,a] of Object.entries(groups))for(const k of KS)csv.push([split,s,k,...['precision','recall','hitRate','mrr','ndcg'].map(m=>a.metrics[k][m]),a.latencyMs.p50,a.latencyMs.p95,a.estimatedUsd.totalKnown].join(','));
writeFileSync(new URL('metrics.csv',folder),csv.join('\n')+'\n');
const fmt=(n,p=4)=>n===null?'n/a':Number(n).toFixed(p),pct=n=>fmt(n*100,1)+'%';
const text=['# Vivian Retrieval Lab — final evaluation','',
 '**The reviewed evaluation cycle is complete. Production Vivian remains unchanged.** Alex Severino resolved all label decisions, explicitly accepted 62 AI-assisted additions and authorized the held-out API calls. The fixed 12-question held-out set ran once as a predeclared evaluation with two timing repetitions across six arms (144 observations). No configuration was adjusted from its outcomes.','',
 `Held-out API cost: **US$${fmt(extraCost,8)} estimated**; cumulative experiment API cost: **US$${fmt(result.costs.cumulativeEstimatedUsd,8)}**, within the US$0.10 additional / US$0.50 cumulative approval. Held-out run wall time: ${fmt(test.metadata.wallMs/1000,1)} seconds, excluding setup and analysis. Usage-based price estimates are not a billing invoice; local CPU cost is excluded.`, '',
 '## Human validation and provenance', '',
 'The original draft dataset, original results, canonical correction and pending human-review revision are preserved. The final [reviewed v2 dataset](data/questions.v2.json) carries exact primary passage judgments, reviewer identity, supplied-review provenance, subsequent confirmation history, expected source extracts and approval hashes. The earlier zero grades for ambiguous-07/08 were explicitly restored to 2 by Alex. The exact-price question was confirmed unanswerable after a full-corpus price audit.', '',
 'The source-only audit considered all 93 passages against all 60 questions (5,580 pairs), independently of retrieval rankings. Alex approved 62 direct additions, including FineArt Pearl, the other sample packs and the sustainability introduction. Six optional shared-property additions were not approved and were not applied. Primary judgments are human-reviewed; accepted additions are AI-assisted proposals accepted by Alex. Irrelevant controls and remaining negatives were not individually human-annotated. No exhaustive human annotation claim is made.', '',
 'See [HUMAN_REVIEW.md](HUMAN_REVIEW.md), the [readable final dataset](REVIEWED_DATASET.md), and the [reviewed label CSV](human-review/reviewed-labels.v2.csv). All required label/authorization decisions are resolved; residual uncertainty concerns annotation completeness and generalisation, not pending approvals.', '',
 '## Development versus held-out at k=5', '',
 'Retrieval quality is measured **before abstention**, using 40 answerable development questions and 10 answerable held-out questions. Each has two observations; these do not double the independent sample. The eight development and two held-out negatives are scored separately for abstention.', '',
 '| Strategy | Dev Recall@5 | Test Recall@5 | Dev MRR@5 | Test MRR@5 | Dev nDCG@5 | Test nDCG@5 | Test p50 ms | Test p95 ms |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
for(const s of frozen.strategies){const a=result.development[s],b=result.heldout[s];text.push(`| ${s} | ${fmt(a.metrics[5].recall)} | ${fmt(b.metrics[5].recall)} | ${fmt(a.metrics[5].mrr)} | ${fmt(b.metrics[5].mrr)} | ${fmt(a.metrics[5].ndcg)} | ${fmt(b.metrics[5].ndcg)} | ${fmt(b.latencyMs.p50,2)} | ${fmt(b.latencyMs.p95,2)} |`);}
text.push('', 'Semantic retrieval has higher held-out Recall@5 than production-style hybrid (0.825 versus 0.7833), while hybrid finds the first relevant passage earlier (MRR@5 0.925 versus 0.900). Reranking raises Recall@5 to 0.8417 and nDCG@5 to 0.8813, compared with hybrid 0.8677, but roughly doubles median latency. Canonical RRF matches production hybrid at k=5 here; its k=8 recall is 0.900 versus 0.875 for hybrid. The small set cannot establish that these gaps generalise.', '',
 '## Full held-out retrieval metrics', '', '| Strategy | k | Precision | Recall | MRR | nDCG |', '|---|---:|---:|---:|---:|---:|');
for(const s of frozen.strategies)for(const k of KS){const a=result.heldout[s].metrics[k];text.push(`| ${s} | ${k} | ${fmt(a.precision)} | ${fmt(a.recall)} | ${fmt(a.mrr)} | ${fmt(a.ndcg)} |`);}
text.push('', 'All development metrics, category breakdowns and held-out values are also in [final results JSON](results/final-evaluation-v2/results.json) and [metrics.csv](results/final-evaluation-v2/metrics.csv). The [held-out source report](results/heldout-reviewed-v2/REPORT.md) includes full retrieved text and source scores.', '',
 '## Effects of the human labels', '',
 'Development rankings were not rerun. The [offline re-score report](results/reviewed-dev-v2/REPORT.md) compares three stages on the same 576 observations: original draft; human primary grade corrections; then the 62 accepted additions. Primary grade corrections change graded nDCG while leaving binary relevance/answerability unchanged. Additions change positive target sets and can improve precision/first-hit rank while reducing recall through a larger denominator. These are label effects, not changed retriever behaviour.', '',
 '| Strategy | Draft nDCG@5 | Primary-human nDCG@5 | Reviewed nDCG@5 |', '|---|---:|---:|---:|');
for(const s of frozen.strategies){const x=reviewDelta[s][5];text.push(`| ${s} | ${fmt(x.originalDraft.ndcg)} | ${fmt(x.primaryHuman.ndcg)} | ${fmt(x.reviewed.ndcg)} |`);}
text.push('', 'The reviewed development comparison now gives reranking higher Recall@5/MRR@5 than the draft-label evaluation suggested. This is why independent source-based human validation and missing-evidence checks were necessary before a final interpretation.', '',
 '## Abstention — both predeclared policies', '',
 'The [frozen manifest](data/evaluation.frozen.v1.json) was written before the first held-out request. It fixes corpus/dataset hashes, code hashes, all six architectures, model revision, rewrite prompt/guard, candidate pools, final k values and thresholds. Reranker alternatives are **0** and **-3.7235450744628906**, the latter fitted on the original development data and retained without refitting. Both are reported; neither is selected or adjusted using held-out outcomes.', '',
 '| Split | Strategy | Policy | Correct negative abstention | False abstention on answerable |', '|---|---|---|---:|---:|');
for(const [split,groups] of Object.entries(abstention))for(const [s,policies] of Object.entries(groups))for(const [policy,a] of Object.entries(policies))text.push(`| ${split} | ${s} | ${policy} | ${pct(a.negativeRejection)} | ${pct(a.falseAbstentionRate)} |`);
text.push('', 'On held-out data the original reranker threshold rejects three of ten answerable questions; the fixed development-fitted alternative rejects one of ten. Both reject the two negative questions. Semantic and hybrid reject both negatives without rejecting an answerable question on this small test. The weather negative retrieves no candidates at all; only the Bitcoin question supplies a retrieved negative candidate for the reranker, so “100% negative rejection” is especially weak evidence for cross-encoder calibration.', '',
 '## Actual held-out failure cases', '',
 'The following examples use the actual first repetition. Full per-question metrics, expected passages, misses at k=5/8 and all retrieved text are preserved in the final JSON. No answer generator is evaluated.', '',
 '- **paraphrase-09 — ordering without a basket:** the reranker places the correct enquiry/no-checkout passage first, but its logit is about -3.558. Threshold 0 rejects that answerable question; the predeclared fitted alternative accepts it.',
 '- **paraphrase-10 — renewable electricity:** BM25 retrieves nothing. Reranking retrieves the correct solar-energy passage but assigns about -6.671, so both thresholds reject it. This is a real false refusal even with relevant evidence present.',
 '- **ambiguous-09 — choosing the size:** the reranker’s top logit is around -0.00845, so threshold 0 rejects while the fitted alternative accepts. Expected size/resolution evidence appears lower in the list; placement information can distract from the intended size question.',
 '- **unanswerable-10 — Bitcoin at checkout:** BM25 accepts nearby order/contact text despite no support for Bitcoin payment. The cosine gate and reranker reject it. A related passage is not evidence of a specific payment option.',
 '- **Multi-passage questions:** a first relevant hit is not complete coverage. The per-question miss lists show which accepted alternative passages remain absent at k=5 even where MRR is perfect.', '',
 '## Rewriting, latency and cost', '',
 `The rewrite stage changed **${rewrites.heldout.effectiveChanges}/${rewrites.heldout.observations} effective held-out queries**, matching the zero-change development behaviour. It reproduced reranking quality while raising held-out median latency from ${fmt(result.heldout.rerank.latencyMs.p50,1)}ms to ${fmt(result.heldout['rewrite-rerank'].latencyMs.p50,1)}ms. This evaluates this prompt/model/guard configuration, not every possible rewriting method.`, '',
 'Calls are serial, strategy order rotates by question/repetition, there is no application embedding cache, and the local model is pre-downloaded and used offline on CPU with two threads. No warm-up is excluded: the first local load remains in query latency; its startup exceeds 4 seconds. With just 24 observations per arm, p95 is unstable and does not include the single largest sample. Provider/network variability and hidden caching can affect timings. Repetitions are useful for timing, not independent relevance samples.', '',
 '## Product recommendation and limits', '',
 'Keep production Vivian’s existing hybrid retrieval unchanged. The reviewed experiment shows a modest ranking benefit from the local reranker, but its extra latency and false-refusal trade-off do not justify an automatic production change. Keep the two predeclared threshold results as observations rather than choosing a production threshold from this held-out set. Any promotion needs a separately approved development/calibration study with more independent negative intents and explicit evidence-sufficiency evaluation.',
 'Do not add this rewriting stage to production on the strength of this run: it changed no effective query and added cost/latency. Topic similarity alone remains insufficient for price, delivery and payment questions. Preserve the distinction between retrieval relevance and evidence that establishes the requested fact.',
 'The held-out sample has only 12 questions (10 answerable, two negative), partly correlated with development templates/entities and drawn from a 93-passage public studio corpus. Annotation combines human primary judgments with accepted AI-assisted additions and an AI negative audit. There are no confidence intervals or statistical-significance claims, no enterprise-scale generalisation claim and no generated-answer, user-satisfaction or production-safety evaluation. Remote embedding aliases may drift even though corpus vectors and the local model revision are frozen.', '',
 '## Reproduce and inspect', '',
 '- [Human review record](HUMAN_REVIEW.md) and [versioned final dataset](data/questions.v2.json)',
 '- [Frozen configuration manifest](data/evaluation.frozen.v1.json)',
 '- [Offline development comparison](results/reviewed-dev-v2/REPORT.md)',
 '- [Held-out benchmark report](results/heldout-reviewed-v2/REPORT.md)',
 '- [Final machine-readable results](results/final-evaluation-v2/results.json)',
 '- [Interview case study](INTERVIEW_CASE_STUDY.md)', '',
 'All original datasets/results remain preserved. The experiment stays on experiment/vivian-retrieval-lab; main and production Vivian are unchanged, and no deployment is performed.');
writeFileSync(new URL('FINAL_REPORT.md',root),text.join('\n')+'\n');
const study=['# Vivian Retrieval Lab — interview case study','',
 '## Problem and responsibility', '',
 'Vivian is a fine-art-printing assistant. I built an isolated retrieval lab to test whether more complex search stages improved evidence quality enough to justify their latency and cost. Production was left unchanged; the work lived on an experiment branch with deployment disabled.', '',
 '## Approach', '',
 'I first audited the real implementation: BM25, 256-dimensional text-embedding-3-small vectors, exact cosine search and production’s non-canonical RRF admission rules. I froze 93 studio passages and compared lexical, semantic, production hybrid, canonical RRF, hybrid plus a pinned local cross-encoder, and guarded LLM rewriting plus reranking. The benchmark had 60 source-grounded questions, six categories and a 48/12 development/test split.', '',
 'I unit-tested precision, recall, MRR, nDCG and negative-query handling. I preserved raw rankings, full passages, per-stage timings, model usage and source hashes. An early canonical score-unit bug was corrected in a separate run after preserving the original evidence.', '',
 '## Human validation and independence', '',
 'Alex Severino reviewed primary source evidence independently of retrieval rankings. I recorded his exact grades and history, audited all 93 passages for missing evidence, and applied only his explicitly accepted 62 additions. Two grade-zero/answerability inconsistencies were resolved with Alex, not silently overridden. Controls and remaining negatives were clearly described as AI-assessed rather than exhaustive human annotations.', '',
 'I re-scored existing development observations without new inference, isolating primary human grade effects from the effect of added relevant passages. Before seeing held-out retrieval, I froze code/data/model/prompt hashes and both reranker cutoffs: 0 and the previously development-fitted -3.723545. The 12 held-out questions then ran across all six arms with two timing repetitions; no configuration was tuned from those outcomes.', '',
 '## Results and decision', '',
 'On reviewed held-out labels, hybrid MRR@5 was 0.925 versus semantic 0.900. Semantic had higher Recall@5 than hybrid (0.825 versus 0.783), while reranking raised recall to 0.842 and nDCG@5 to 0.881 versus hybrid 0.868. Reranking roughly doubled median latency (336ms versus 175ms). Its original cutoff refused 30% of answerable questions; the predeclared fitted alternative refused 10%. Both rejected the two negative test questions, but one negative had no candidates and the sample was too small for a calibration claim.', '',
 `Rewriting changed no effective query and increased median latency to about 1.52 seconds. The held-out API cost was about US$${fmt(extraCost,5)}; total paid experimentation was about US$${fmt(result.costs.cumulativeEstimatedUsd,5)}, excluding local compute. I recommended keeping production hybrid, avoiding this rewriting stage, and treating reranking/calibration as a separate development decision rather than promoting it automatically.`, '',
 '## What I would say about limitations', '',
 'The test has only 12 partly correlated questions, two negative intents and one small studio corpus. Repeats measure timing variation, not independent relevance samples. Labels mix direct human primary judgments with accepted AI-assisted additions. The work does not establish statistical significance, enterprise-scale performance or generated-answer correctness. The main lesson is to validate evidence labels, preserve failure history and measure false refusal as well as ranking quality before making a product decision.'];
writeFileSync(new URL('INTERVIEW_CASE_STUDY.md',root),study.join('\n')+'\n');
console.log(JSON.stringify({heldoutObservations:test.rows.length,costs:result.costs,rewrites,thresholds:thresholdPolicies},null,2));
