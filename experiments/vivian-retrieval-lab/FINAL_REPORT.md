# Vivian Retrieval Lab — final evaluation

**The reviewed evaluation cycle is complete. Production Vivian remains unchanged.** Alex Severino resolved all label decisions, explicitly accepted 62 AI-assisted additions and authorized the held-out API calls. The fixed 12-question held-out set ran once as a predeclared evaluation with two timing repetitions across six arms (144 observations). No configuration was adjusted from its outcomes.

Held-out API cost: **US$0.00276200 estimated**; cumulative experiment API cost: **US$0.01402882**, within the US$0.10 additional / US$0.50 cumulative approval. Held-out run wall time: 67.4 seconds, excluding setup and analysis. Usage-based price estimates are not a billing invoice; local CPU cost is excluded.

## Human validation and provenance

The original draft dataset, original results, canonical correction and pending human-review revision are preserved. The final [reviewed v2 dataset](data/questions.v2.json) carries exact primary passage judgments, reviewer identity, supplied-review provenance, subsequent confirmation history, expected source extracts and approval hashes. The earlier zero grades for ambiguous-07/08 were explicitly restored to 2 by Alex. The exact-price question was confirmed unanswerable after a full-corpus price audit.

The source-only audit considered all 93 passages against all 60 questions (5,580 pairs), independently of retrieval rankings. Alex approved 62 direct additions, including FineArt Pearl, the other sample packs and the sustainability introduction. Six optional shared-property additions were not approved and were not applied. Primary judgments are human-reviewed; accepted additions are AI-assisted proposals accepted by Alex. Irrelevant controls and remaining negatives were not individually human-annotated. No exhaustive human annotation claim is made.

See [HUMAN_REVIEW.md](HUMAN_REVIEW.md), the [readable final dataset](REVIEWED_DATASET.md), and the [reviewed label CSV](human-review/reviewed-labels.v2.csv). All required label/authorization decisions are resolved; residual uncertainty concerns annotation completeness and generalisation, not pending approvals.

## Development versus held-out at k=5

Retrieval quality is measured **before abstention**, using 40 answerable development questions and 10 answerable held-out questions. Each has two observations; these do not double the independent sample. The eight development and two held-out negatives are scored separately for abstention.

| Strategy | Dev Recall@5 | Test Recall@5 | Dev MRR@5 | Test MRR@5 | Dev nDCG@5 | Test nDCG@5 | Test p50 ms | Test p95 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| lexical | 0.7267 | 0.6917 | 0.7958 | 0.7700 | 0.7143 | 0.7271 | 0.13 | 0.36 |
| semantic | 0.7637 | 0.8250 | 0.8675 | 0.9000 | 0.7734 | 0.8743 | 182.77 | 330.08 |
| hybrid | 0.7767 | 0.7833 | 0.8583 | 0.9250 | 0.7877 | 0.8677 | 174.81 | 360.36 |
| hybrid-canonical | 0.7817 | 0.7833 | 0.8508 | 0.9250 | 0.7761 | 0.8677 | 177.04 | 281.87 |
| rerank | 0.7919 | 0.8417 | 0.8738 | 0.9250 | 0.7833 | 0.8813 | 335.76 | 550.97 |
| rewrite-rerank | 0.7919 | 0.8417 | 0.8738 | 0.9250 | 0.7833 | 0.8813 | 1524.27 | 2800.37 |

Semantic retrieval has higher held-out Recall@5 than production-style hybrid (0.825 versus 0.7833), while hybrid finds the first relevant passage earlier (MRR@5 0.925 versus 0.900). Reranking raises Recall@5 to 0.8417 and nDCG@5 to 0.8813, compared with hybrid 0.8677, but roughly doubles median latency. Canonical RRF matches production hybrid at k=5 here; its k=8 recall is 0.900 versus 0.875 for hybrid. The small set cannot establish that these gaps generalise.

## Full held-out retrieval metrics

| Strategy | k | Precision | Recall | MRR | nDCG |
|---|---:|---:|---:|---:|---:|
| lexical | 1 | 0.7000 | 0.3917 | 0.7000 | 0.7000 |
| lexical | 3 | 0.4667 | 0.6167 | 0.7500 | 0.7050 |
| lexical | 5 | 0.3400 | 0.6917 | 0.7700 | 0.7271 |
| lexical | 8 | 0.2250 | 0.7083 | 0.7700 | 0.7322 |
| semantic | 1 | 0.8000 | 0.4417 | 0.8000 | 0.8000 |
| semantic | 3 | 0.6000 | 0.7583 | 0.9000 | 0.8445 |
| semantic | 5 | 0.4200 | 0.8250 | 0.9000 | 0.8743 |
| semantic | 8 | 0.2750 | 0.8750 | 0.9000 | 0.8801 |
| hybrid | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 |
| hybrid | 3 | 0.5667 | 0.7500 | 0.9000 | 0.8552 |
| hybrid | 5 | 0.3800 | 0.7833 | 0.9250 | 0.8677 |
| hybrid | 8 | 0.2750 | 0.8750 | 0.9250 | 0.8965 |
| hybrid-canonical | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 |
| hybrid-canonical | 3 | 0.5667 | 0.7500 | 0.9000 | 0.8552 |
| hybrid-canonical | 5 | 0.3800 | 0.7833 | 0.9250 | 0.8677 |
| hybrid-canonical | 8 | 0.2875 | 0.9000 | 0.9250 | 0.9038 |
| rerank | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 |
| rerank | 3 | 0.5667 | 0.7667 | 0.9000 | 0.8492 |
| rerank | 5 | 0.4000 | 0.8417 | 0.9250 | 0.8813 |
| rerank | 8 | 0.3000 | 0.9167 | 0.9250 | 0.9129 |
| rewrite-rerank | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 |
| rewrite-rerank | 3 | 0.5667 | 0.7667 | 0.9000 | 0.8492 |
| rewrite-rerank | 5 | 0.4000 | 0.8417 | 0.9250 | 0.8813 |
| rewrite-rerank | 8 | 0.3000 | 0.9167 | 0.9250 | 0.9129 |

All development metrics, category breakdowns and held-out values are also in [final results JSON](results/final-evaluation-v2/results.json) and [metrics.csv](results/final-evaluation-v2/metrics.csv). The [held-out source report](results/heldout-reviewed-v2/REPORT.md) includes full retrieved text and source scores.

## Effects of the human labels

Development rankings were not rerun. The [offline re-score report](results/reviewed-dev-v2/REPORT.md) compares three stages on the same 576 observations: original draft; human primary grade corrections; then the 62 accepted additions. Primary grade corrections change graded nDCG while leaving binary relevance/answerability unchanged. Additions change positive target sets and can improve precision/first-hit rank while reducing recall through a larger denominator. These are label effects, not changed retriever behaviour.

| Strategy | Draft nDCG@5 | Primary-human nDCG@5 | Reviewed nDCG@5 |
|---|---:|---:|---:|
| lexical | 0.7110 | 0.7033 | 0.7143 |
| semantic | 0.7911 | 0.7688 | 0.7734 |
| hybrid | 0.7986 | 0.7878 | 0.7877 |
| hybrid-canonical | 0.7854 | 0.7746 | 0.7761 |
| rerank | 0.7752 | 0.7615 | 0.7833 |
| rewrite-rerank | 0.7752 | 0.7615 | 0.7833 |

The reviewed development comparison now gives reranking higher Recall@5/MRR@5 than the draft-label evaluation suggested. This is why independent source-based human validation and missing-evidence checks were necessary before a final interpretation.

## Abstention — both predeclared policies

The [frozen manifest](data/evaluation.frozen.v1.json) was written before the first held-out request. It fixes corpus/dataset hashes, code hashes, all six architectures, model revision, rewrite prompt/guard, candidate pools, final k values and thresholds. Reranker alternatives are **0** and **-3.7235450744628906**, the latter fitted on the original development data and retained without refitting. Both are reported; neither is selected or adjusted using held-out outcomes.

| Split | Strategy | Policy | Correct negative abstention | False abstention on answerable |
|---|---|---|---:|---:|
| development | lexical | original | 0.0% | 0.0% |
| development | semantic | original | 62.5% | 2.5% |
| development | hybrid | original | 62.5% | 2.5% |
| development | hybrid-canonical | original | 62.5% | 2.5% |
| development | rerank | original | 100.0% | 35.0% |
| development | rerank | developmentFitted | 100.0% | 12.5% |
| development | rewrite-rerank | original | 100.0% | 35.0% |
| development | rewrite-rerank | developmentFitted | 100.0% | 12.5% |
| heldout | lexical | original | 50.0% | 10.0% |
| heldout | semantic | original | 100.0% | 0.0% |
| heldout | hybrid | original | 100.0% | 0.0% |
| heldout | hybrid-canonical | original | 100.0% | 0.0% |
| heldout | rerank | original | 100.0% | 30.0% |
| heldout | rerank | developmentFitted | 100.0% | 10.0% |
| heldout | rewrite-rerank | original | 100.0% | 30.0% |
| heldout | rewrite-rerank | developmentFitted | 100.0% | 10.0% |

On held-out data the original reranker threshold rejects three of ten answerable questions; the fixed development-fitted alternative rejects one of ten. Both reject the two negative questions. Semantic and hybrid reject both negatives without rejecting an answerable question on this small test. The weather negative retrieves no candidates at all; only the Bitcoin question supplies a retrieved negative candidate for the reranker, so “100% negative rejection” is especially weak evidence for cross-encoder calibration.

## Actual held-out failure cases

The following examples use the actual first repetition. Full per-question metrics, expected passages, misses at k=5/8 and all retrieved text are preserved in the final JSON. No answer generator is evaluated.

- **paraphrase-09 — ordering without a basket:** the reranker places the correct enquiry/no-checkout passage first, but its logit is about -3.558. Threshold 0 rejects that answerable question; the predeclared fitted alternative accepts it.
- **paraphrase-10 — renewable electricity:** BM25 retrieves nothing. Reranking retrieves the correct solar-energy passage but assigns about -6.671, so both thresholds reject it. This is a real false refusal even with relevant evidence present.
- **ambiguous-09 — choosing the size:** the reranker’s top logit is around -0.00845, so threshold 0 rejects while the fitted alternative accepts. Expected size/resolution evidence appears lower in the list; placement information can distract from the intended size question.
- **unanswerable-10 — Bitcoin at checkout:** BM25 accepts nearby order/contact text despite no support for Bitcoin payment. The cosine gate and reranker reject it. A related passage is not evidence of a specific payment option.
- **Multi-passage questions:** a first relevant hit is not complete coverage. The per-question miss lists show which accepted alternative passages remain absent at k=5 even where MRR is perfect.

## Rewriting, latency and cost

The rewrite stage changed **0/24 effective held-out queries**, matching the zero-change development behaviour. It reproduced reranking quality while raising held-out median latency from 335.8ms to 1524.3ms. This evaluates this prompt/model/guard configuration, not every possible rewriting method.

Calls are serial, strategy order rotates by question/repetition, there is no application embedding cache, and the local model is pre-downloaded and used offline on CPU with two threads. No warm-up is excluded: the first local load remains in query latency; its startup exceeds 4 seconds. With just 24 observations per arm, p95 is unstable and does not include the single largest sample. Provider/network variability and hidden caching can affect timings. Repetitions are useful for timing, not independent relevance samples.

## Product recommendation and limits

Keep production Vivian’s existing hybrid retrieval unchanged. The reviewed experiment shows a modest ranking benefit from the local reranker, but its extra latency and false-refusal trade-off do not justify an automatic production change. Keep the two predeclared threshold results as observations rather than choosing a production threshold from this held-out set. Any promotion needs a separately approved development/calibration study with more independent negative intents and explicit evidence-sufficiency evaluation.
Do not add this rewriting stage to production on the strength of this run: it changed no effective query and added cost/latency. Topic similarity alone remains insufficient for price, delivery and payment questions. Preserve the distinction between retrieval relevance and evidence that establishes the requested fact.
The held-out sample has only 12 questions (10 answerable, two negative), partly correlated with development templates/entities and drawn from a 93-passage public studio corpus. Annotation combines human primary judgments with accepted AI-assisted additions and an AI negative audit. There are no confidence intervals or statistical-significance claims, no enterprise-scale generalisation claim and no generated-answer, user-satisfaction or production-safety evaluation. Remote embedding aliases may drift even though corpus vectors and the local model revision are frozen.

## Reproduce and inspect

- [Human review record](HUMAN_REVIEW.md) and [versioned final dataset](data/questions.v2.json)
- [Frozen configuration manifest](data/evaluation.frozen.v1.json)
- [Offline development comparison](results/reviewed-dev-v2/REPORT.md)
- [Held-out benchmark report](results/heldout-reviewed-v2/REPORT.md)
- [Final machine-readable results](results/final-evaluation-v2/results.json)
- [Interview case study](INTERVIEW_CASE_STUDY.md)

All original datasets/results remain preserved. The experiment stays on experiment/vivian-retrieval-lab; main and production Vivian are unchanged, and no deployment is performed.
