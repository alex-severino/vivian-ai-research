# Vivian development benchmark results

**Provisional findings: all relevance labels still require human review. The 12 held-out questions remain unexecuted.**

Completed the five requested strategies plus canonical RRF on 48 development questions, twice per arm: **576 baseline observations**, plus **96 separately saved canonical correction observations**. No provider failures. The baseline run took 226.7 seconds; the correction run took 17.5 seconds. These are run wall times, excluding setup and analysis.

Total estimated OpenAI charge: **US$0.01126682**, below the approved US$0.50. There were 576 embedding calls and 96 rewrite calls; 192 reranking requests ran locally on CPU. The cap's conservative reservations totalled US$0.259415; that is an allowance, not actual expenditure. Estimates use observed tokens and documented standard prices, not a billing invoice.

## Retrieval quality and latency

These metrics score retrieved candidates **before** the abstention decision. Positive-query metrics use 40 distinct answerable questions with two observations each; negative questions are evaluated separately. Repetitions measure timing variation, not twice as many independent questions.

| Strategy | Precision@5 | Recall@5 | MRR@5 | nDCG@5 | p50 ms | p95 ms | Estimated USD/query |
|---|---:|---:|---:|---:|---:|---:|---:|
| lexical | 0.225 | 0.769 | 0.733 | 0.711 | 0.14 | 0.31 | 0.00000000 |
| semantic | 0.250 | 0.842 | 0.811 | 0.791 | 170.17 | 248.20 | 0.00000020 |
| hybrid | 0.240 | 0.823 | 0.833 | 0.799 | 174.60 | 214.73 | 0.00000020 |
| hybrid-canonical | 0.240 | 0.823 | 0.821 | 0.785 | 172.85 | 223.71 | 0.00000020 |
| rerank | 0.240 | 0.817 | 0.811 | 0.775 | 317.33 | 441.11 | 0.00000020 |
| rewrite-rerank | 0.240 | 0.817 | 0.811 | 0.775 | 1428.12 | 1729.13 | 0.00011637 |

Semantic has the highest Recall@5 here; production-style hybrid has the highest MRR@5 and nDCG@5. This is a trade-off rather than a universal winner. At k=8, hybrid recall is higher than semantic recall; all k values and category breakdowns are in the machine-readable comparison and source reports. No significance or generalisation claim is justified by this small draft dataset.

The local cross-encoder did not improve ranking quality in this run and added CPU latency. The LLM proposed a changed query only once in 96 requests, and the preservation guard fell back for that proposal. **Zero effective queries changed**, so rewriting reproduced the reranking results while adding roughly 1.1 seconds to median latency and most of the API expenditure. This does not establish that a different rewriting prompt/model would be ineffective.

## Abstention findings

| Strategy | Unanswerable observations rejected | Answerable observations wrongly rejected |
|---|---:|---:|
| lexical | 0.0% | 0.0% |
| semantic | 62.5% | 2.5% |
| hybrid | 62.5% | 2.5% |
| hybrid-canonical | 62.5% | 2.5% |
| rerank | 100.0% | 35.0% |
| rewrite-rerank | 100.0% | 35.0% |

BM25 returned and accepted irrelevant evidence for every unanswerable development question. Semantic and both hybrid variants rejected five of eight negative intents, while accepting questions about an unpublished price, an invented paper and a delivery charge. Similarity to a paper or packaging page does not establish price or availability.
Reranking rejected all eight negative intents at the original logit threshold of 0, but also refused 14 of the 40 answerable questions. An offline threshold of approximately -3.724 rejected all eight negative intents while refusing five of the 40 answerable questions on these same data. **That is an optimistic development fit, not an independently validated improvement.** The replay is saved separately, changes no original decisions, and makes no new API calls.

## Canonical-RRF correction and preservation

The investigation found a lab defect: lexical-only union candidates in the original canonical arm carried BM25 in the field used as cosine for abstention. The baseline is preserved exactly, including that defect and its original source. The lab correction keeps real cosine and BM25 in separate fields. All 96 corrected canonical observations returned the same passage order as their original counterparts. Only the corrected canonical run is used in the comparison table and the current abstention analysis. Its latency comes from the later correction run and is labelled by source, rather than presented as simultaneous with the other arms.

Original result and archived-source hashes are in [baselines.v1.sha256.json](results/baselines.v1.sha256.json). The original [ERRATA.md](results/full-dev-baseline-v1/ERRATA.md) explains the invalid canonical abstention figures. [verification.json](results/verification.json) checks completeness, costs, duplicate observations, snapshot consistency, untouched baselines and no held-out execution.

## Recommendation

Keep production Vivian unchanged. Review the relevance labels before drawing a product conclusion. Production-style hybrid remains a sensible baseline to retain: it has the strongest first-useful-result metric here at about the same median network latency as semantic search. Semantic is a useful recall-focused comparison; the added reranker and rewrite stages have not demonstrated a ranking benefit in this run.
Treat evidence sufficiency as distinct from topical relevance: a fact-specific question needs a passage that establishes that fact. Review calibration on the development set before selecting an abstention threshold, and consider a separately measured evidence-sufficiency verifier or clarification policy. Do not tune those choices using held-out outcomes. After human review and a frozen configuration, the held-out set can be evaluated with explicit approval.

## Review and inspect

- [Human review packet: all 60 questions, proposed scores and full expected passages](REVIEW.md)
- [Spreadsheet-friendly review CSV](review.csv)
- [All 93 frozen passages](CORPUS_REVIEW.md)
- [Consolidated comparison JSON, with run provenance](results/comparison.v1.json)
- [Consolidated per-question/strategy/repeat/k CSV](results/comparison-questions.csv)
- [Original complete baseline report, with preserved canonical defect](results/full-dev-baseline-v1/REPORT.md)
- [Corrected canonical report](results/canonical-score-fix-dev-v1/REPORT.md)
- [Abstention investigation, actual failure passages and threshold replay](results/abstention-dev-analysis-v2/REPORT.md)
- [Architecture audit](ARCHITECTURE.md) and [learning guide](LEARNINGS.md)

Production source, runtime behaviour and production dependencies are unchanged. No push or deployment was performed. Dataset labels remain draft; displaying held-out questions for review does not execute them.
