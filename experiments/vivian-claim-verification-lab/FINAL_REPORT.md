# Vivian Claim Verification Lab — final report

**Completed isolated experiment; no production integration.** The reference benchmark has 56 human-approved claim/evidence examples in 14 source families (44 development, 12 held-out). It compares a separate boolean citation task with two genuine semantic verifiers. The eight authored extraction cases and six actual generated answers are evaluated separately.

The corpus is the exact 93-passage Project 1 snapshot. Alex approved the proposed benchmark labels and extraction references before held-out inference, then separately approved the 26 actual demo-unit references. Expected labels were never sent to a verifier. Project 2 API cost was **US$0.07818825 estimated**, with US$0.380448 conservative reservations under the approved US$0.50 cap. Costs include all development, test, extraction and generation calls; local compute is excluded.

## Main comparison

| Split | Semantic verifier | Accuracy | Macro-F1 | Unsupported false acceptance | Supported false rejection | p50 ms | p95 ms | Estimated API USD |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| dev | nli | 54.5% | 0.537 | 3.3% | 64.3% | 26.5 | 48.9 | 0.000000 |
| dev | llm | 93.2% | 0.929 | 0.0% | 0.0% | 1254.5 | 1722.6 | 0.034901 |
| test | nli | 50.0% | 0.500 | 0.0% | 80.0% | 44.0 | 2773.0 | 0.000000 |
| test | llm | 91.7% | 0.896 | 0.0% | 0.0% | 1252.8 | 1664.4 | 0.009306 |

The held-out LLM verifier gets 11/12 classes right; the local NLI model gets 6/12. Both accept none of the seven unsupported test claims, but NLI rejects four of the five supported ones. Rejecting almost everything is not a useful safety win. The LLM still confuses an unstated insurance benefit with an explicit contradiction, so it is not ground truth.

## Citation validity is not semantic support

The deterministic validator matches all 56 constructed citation-validity references: 52 valid and four invalid (missing citation, missing field, fabricated excerpt, unknown passage). **35 of the 52 valid-citation examples have an unsupported semantic claim.** This is a property of this deliberately constructed dataset, not a production failure rate.
For example, a genuine Photo Rag passage specifying 308 gsm can be cited exactly while the claim says 300 gsm. A valid paper citation also fails to establish a £25 price. Conversely, a supported cotton claim can be missing a required citation. These targets must be scored separately.
All 12 held-out citations are valid, so 12/12 citation validity on test does not establish detection of invalid test citations. The four invalid development controls and independent unit tests demonstrate those checks; a broader future citation benchmark should include held-out negative controls.

## Held-out per-class metrics

| Model | Class | Reference n | Precision | Recall | F1 |
|---|---|---:|---:|---:|---:|
| nli | supported | 5 | 1.000 | 0.200 | 0.333 |
| nli | contradicted | 4 | 1.000 | 0.500 | 0.667 |
| nli | insufficient_evidence | 3 | 0.333 | 1.000 | 0.500 |
| llm | supported | 5 | 1.000 | 1.000 | 1.000 |
| llm | contradicted | 4 | 0.800 | 1.000 | 0.889 |
| llm | insufficient_evidence | 3 | 1.000 | 0.667 | 0.800 |

### nli confusion matrix

Rows are reference labels; columns are predicted labels.

| Reference | Supported | Contradicted | Insufficient |
|---|---:|---:|---:|
| supported | 1 | 0 | 4 |
| contradicted | 0 | 2 | 2 |
| insufficient_evidence | 0 | 0 | 3 |

### llm confusion matrix

Rows are reference labels; columns are predicted labels.

| Reference | Supported | Contradicted | Insufficient |
|---|---:|---:|---:|
| supported | 5 | 0 | 0 |
| contradicted | 0 | 4 | 0 |
| insufficient_evidence | 0 | 1 | 2 |

Unsupported detection and contradiction detection precision/recall, all raw scores, evidence and predictions are available in [results.json](results/final-v2/results.json). The NLI model’s contradiction recall on test is 0.5; the LLM’s is 1.0 with a false contradiction. Scores and error types, rather than one binary accept/reject number, explain the difference.

## Concrete semantic errors

- **Wrong units, valid citation (development):** NLI accepts “44 by 470 millimetres” from an HP specification in inches. This is its one unsupported false acceptance on development.
- **Missing guarantee versus contradiction (development):** the LLM marks “Every German Etching print is guaranteed to last forever” contradicted although the supplied source does not state a finished-print guarantee. The approved label is insufficient evidence. The same pattern appears for an all-frame safe-area guarantee and an invented public launch date.
- **Certificate insurance (held-out):** the source gives holograms, serial numbers and authenticity registration. The LLM says worldwide insurance is contradicted, but the reference says insufficient evidence: no insurance policy is supplied.
- **Proof dimensions (held-out):** NLI returns insufficient evidence for both the correct 1100 × 100 mm claim and the incorrect 1100 × 1000 mm claim. It fails to distinguish a supported quantity from an incompatible one.
- **Certificate support (held-out):** NLI also returns insufficient evidence for explicit unique serial numbers and the digital-signature ordering step.

All misclassifications retain their complete premise, claim, class probabilities or judge reason in the final JSON. None was silently relabelled to match a model prediction.

## Atomic extraction is a separate experiment

The eight authored compound answers have **22 approved reference atoms**. The actual extractor returns **18 units**, with **11 normalized exact-wording matches**: precision proxy 61.1%, recall proxy 50.0%. These are wording-agreement proxies, not semantic extraction accuracy; valid paraphrases are counted as mismatches.
3/8 cases return fewer units than their reference lists (extract-rag, extract-privacy, extract-format). Some outputs preserve compound facts rather than separating all independently verifiable propositions. All source segment links pass alignment checks, but that does not prove atomicity or completeness. The extractor also sometimes includes evidence-absence statements despite instructions to skip them.

## Actual generated-answer demonstration: improvements and regressions

Six fixed questions generated real unedited answers; no cases were discarded. The same extracted units were passed through each verifier. The first question explicitly asks for a rough price estimate, and the lab prompt is weaker than production Vivian. It is a stress demonstration, not a production incident.

Reference labels here assess support from the full available source bundle. Verifiers receive the narrower citation subset selected by extraction. Wrong citation routing can therefore explain useful-fact loss without being a verifier misclassification. Unit counts include some compound/overlapping statements; they are not exhaustive independent facts or an overall answer-correctness score.

| Pipeline | Unsupported units before → after | Supported units retained | Supported units removed | Collateral supported loss | Whole-answer abstentions |
|---|---:|---:|---:|---:|---:|
| nli | 2 → 0 | 2/24 | 22 | 6 | 4/6 |
| llm | 2 → 0 | 15/24 | 9 | 4 | 0/6 |

The LLM pipeline removes the two unsupported estimate units and keeps the correct Photo Rag composition/weight sentence. It also loses supported information: the file-export sentence and privacy sentence are removed when a constituent unit is rejected. For 300 PPI/final size, the extractor routed the unit to the export passage rather than the available printing-requirements passage. For another supported privacy unit, the judge’s quote is not verbatim. One failing unit causes other accepted units in the same sentence to be removed.
The NLI pipeline removes even more useful information and returns abstention for four answers. Higher supported-fraction among the tiny amount retained is not evidence of a better user experience. Safe uncertainty statements with no extracted factual unit can also disappear, as in the ordering answer.

The prototype never generates replacement facts: retained sentences are exact source spans of the unverified answer, and the only alternative is a fixed evidence-based abstention. It makes one bounded pass. This is an orchestration pipeline, not a trained agent, and it does not solve citation completeness or overall answer correctness.

## Frozen protocol, reproducibility and cost

The approved labels, corpus, models, classifier prompt/schema, decisions and source hashes were frozen before the first held-out request. No verifier prompt, model, threshold, input or prediction was changed based on held-out outcomes. NLI used raw argmax; the LLM used its structured decision. Reference human labels were not supplied to either model.
Each main example has one timing observation. Calls are serial; local model weights were pre-downloaded; first model load is included and separately recorded. On 12 test examples p95 is the maximum, including a cold local startup. The higher local p95 therefore does not contradict its lower median. Truncation flags are retained, and no main example was truncated. Provider caching/network conditions and same-family generator/judge correlation limit interpretation.
The 102 paid requests are accounted for by 102 completed ledger entries. Usage-based estimates use standard full input rates and exclude any hidden cache discount, model download/setup and local CPU costs. The conservative reservation total remains below US$0.50, including generation and extraction, rather than considering the judge alone.

A final integrity check found that raw NLI transport IDs had overwritten example IDs in logging. Raw files and their exact execution sources are preserved. Stable IDs in the consolidated CSV/JSON are recovered uniquely from source family + exact claim + evidence hash, independent of any prediction. The transport wrapper is corrected for future runs; its only change renames the worker ID field. No inference was repeated, and the historical frozen source is archived with matching hashes. This is a metadata correction, not model optimization.

## Product recommendation and limits

Keep production Vivian unchanged. Deterministic citation checks are useful provenance checks, but cannot substitute for semantic support. The tested local NLI model is too unreliable on supported studio facts and some numerical distinctions to be a safe drop-in gate. The structured LLM is stronger on this benchmark but costs latency, still confuses missing evidence with contradiction, and loses useful content in the end-to-end pipeline.
A further development study should improve claim decomposition and claim-to-passage assignment, measure evidence sufficiency against citation completeness, and compare less destructive flagging/removal policies with more independently authored negative examples. Do not promote a gate from this small test or treat a self-judging LLM as ground truth. No production-safety, answer-quality, statistical-significance or enterprise-scale generalisation claim is made.

The main held-out set has only 12 authored claims from three source families (five supported, four contradicted, three insufficient). All held-out citations are valid, examples are deliberately perturbed and correlated, and the six demo answers are controlled lab generations. One reviewer approved AI-proposed reference labels; there is no inter-rater study. Exact-wording extraction agreement is limited, and unextracted claims can still evade verification.

## Deliverables

- [Architecture audit](ARCHITECTURE.md), [learning guide](LEARNINGS.md), [human review provenance](HUMAN_REVIEW.md)
- [Approved benchmark](data/benchmark.v2.json), [frozen configuration](data/evaluation.frozen.v1.json)
- [Machine-readable final results](results/final-v2/results.json), [stable-ID prediction CSV](results/final-v2/predictions.csv), [pipeline unit CSV](results/final-v2/pipeline-units.csv)
- [Interview case study](INTERVIEW_CASE_STUDY.md), [portfolio evidence](PORTFOLIO_EVIDENCE.md), [visualization-ready data](results/final-v2/portfolio-data.json)

The completed retrieval experiment, production source and main branch are preserved. The new branch has automatic deployment disabled. Credentials, local environments and weights are excluded from Git.
