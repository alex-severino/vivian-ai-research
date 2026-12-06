# Vivian Agentic Research Lab — final report

**Completed isolated evaluation; production unchanged.** The primary question was whether iterative research earns enough quality to justify extra latency, spend and orchestration complexity. The evidence does not justify replacing the simpler path. The evaluation itself also exposed substantial scorer weaknesses, so equal strict scores must not be called equivalent true answer quality.

The study preserves 96 original development observations, 12 development diagnostics, 32 held-out observations and 12 selected repeats: **152 engine executions** over 32 reviewed questions. Three optional verification audits completed; one predeclared no-findings case was inapplicable. Total estimated API cost is **US$0.72279525**, with **US$2.84099025** conservative reservations under the US$4 cap. All 358 reservations have a completion; eight completions are marked incomplete and their usage is included. No completed inference was restarted after resumption.

## Held-out comparison

Eight questions per arm, in four paired families; seven answerable and one negative. The held-out set has no iterative-discovery, ambiguity or conflict category: those were development cases. This limits the central research conclusion.

| Arm | Strict rubric successes | Selected-passage recall | Evidence coverage | False abstention | p50 / p95 ms | Mean model / tool calls | Mean engine USD |
|---|---:|---:|---:|---:|---:|---:|---:|
| rag | 5/8 | 100.0% | 100.0% | 0/7 | 1576 / 2683 | 1.00 / 1.00 | 0.002039 |
| workflow | 5/8 | 100.0% | 100.0% | 1/7 | 1663 / 1903 | 1.00 / 2.38 | 0.002071 |
| agent | 5/8 | 100.0% | 100.0% | 0/7 | 3529 / 5262 | 3.00 / 1.63 | 0.004730 |
| hybrid | 5/8 | 71.4% | 71.4% | 2/7 | 2849 / 4336 | 2.50 / 1.50 | 0.003574 |

The model-driven agent used three model requests per answer on average, versus one for standard RAG. Its median was about 3.53 seconds versus 1.58 seconds; mean engine cost was about 2.32 times RAG. Hybrid reduced average requests to 2.5 but falsely abstained/clarified on two of seven answerable questions. No observed strict-score improvement justifies that overhead here. This is insufficient evidence of a benefit, not proof that iterative research cannot help harder tasks.

All arms returned the correct abstention status on the one negative test question. Strict success still failed for three arms because the scorer mishandled finding indexes, so **correct status 1/1 is distinct from strict task success**. No confidence or safety claim follows from one negative. Conflict handling has no held-out denominator.

Citation validity among retained cited answers is 100%; this excludes no-citation abstentions and must not hide workflow’s one invalid-citation fallback. Selected-reference recall and coverage average answerable evidence groups, not exhaustive corpus relevance. Full completeness, support, usage, denominators and missing-assessment counts are in [results JSON](results/final-v1/results.json) and [CSV](results/final-v1/comparison.csv). With eight observations, p95 is the maximum; provider/network timing is unstable.

## Evaluation failures constrain interpretation

- **Epson identification:** all arms give the same correct summary naming Epson SureColor P700 and UltraChrome PRO10. The judge marks the agent requirement met and the other three unmet while also calling RAG findings supported. The frozen source title identifies the model. This is an apparent judge inconsistency, not evidence of an agent quality win.
- **FAIR scope:** the agent explicitly says FAIR includes algorithms, tools and workflows. The judge says the requirement is met, but returns an answer quote with changed punctuation/wording. The exact-quote guard rejects it. Keep the recorded failure; it is a scoring-artifact example, not established answer incorrectness.
- **Automation comparison:** the RAG scorer omits one required criterion, making its assessment invalid; the agent scorer supplies a nonliteral/capitalized quote for the second criterion. Both answers discuss the requested build-tool idea. Missing or inaccurate scorer quotes cannot certify incompleteness.
- **Negative ordering case:** the scorer includes an extra finding index or omits actual findings for abstaining answers, invalidating three assessments even though their status is appropriate.

There are 4 invalid judge assessments among the held-out answers with findings. Generator/planner/judge share a model family. Scores were not repaired, rejudged or tuned after seeing test outcomes. These limitations preclude rank/equivalence claims and motivate a separately reviewed evaluator-validation study.

## Real orchestration and retrieval failures

- **Hybrid FAIR retrieval/gap failure:** its query misses the required definition paragraph, then the entity heuristic declares PMC4792175 missing even though four returned passage IDs belong to that article. The check inspects titles/text but ignores the stable ID field. Preserve this frozen behaviour: both retrieval coverage and metadata-aware sufficiency need future development tests, not a post-test fix.
- **Hybrid automation clarification:** it requests a specific source/context for an already answerable multi-source question. Controlled termination is useful mechanically but can be the wrong user outcome.
- **Project Cedar follow-up:** one diagnostic agent run fills all three selected evidence groups and passes the strict criteria while one-shot retrieval covers two. On the selected repeat the agent falls back to two groups and fails. This demonstrates a possible discovery benefit and poor repeatability, not a robust quality improvement. The original and repeat hybrid traces also show science follow-up can succeed at coverage but still fail the final criterion guard.
- **Arithmetic:** the deterministic workflow invokes the calculator; model-driven runs can choose to answer with no tool/evidence and are safely stopped. The baseline has no separate calculator step by design, so this development slice is a capability/policy contrast rather than pure planning isolation.

## Development versions, controls and repeatability

Original development strict scores were RAG 9/24, workflow 14/24, agent 11/24 and hybrid 7/24. Preserve these as the original implementation, not the final frozen version. It had 12 provider-error terminations and shorter 400-token plans. Pre-test corrections made plans concise with 650-token allowance, executed requested calls before accepting inconsistent stop decisions, preserved public returned text for diagnostics and improved failure accounting. Three targeted development questions were checked; this is not a rerun of all development data. No held-out prompt/model/configuration changed.

There are eight qualified repeat pairs with unchanged answer prompts or matched final planner prompt: six RAG/workflow pairs across three questions, plus two agent/hybrid Cedar pairs. All eight retain the same answer status; two strict scores change, and none is byte-identical. Four other planner pairs are version-confounded and excluded from within-version claims. Variation includes generation, retrieval decisions and judge behaviour; these are not independent new questions.

Twenty-two engine/metric/control tests exercise empty retrieval, timeouts, malformed output, duplicate/denied/invalid tools, conflicts, unsupported claims, retries, money/token/request/iteration ceilings, source entitlements and concurrent merge order. These are synthetic controls. Actual runs recorded no hard count/reservation violations, tool timeouts or unhandled runner errors; that does not estimate production reliability. Concurrency mechanics pass, but live external-service speedup was not benchmarked.

## Optional verification policy comparison

Three actual RAG answers yield six extracted verification units; all three audits are clear. The fourth predeclared answer has no findings and is inapplicable. Flagging and abstention therefore make no different output on this sample. Do not claim either policy improves measured quality here. Negative/false-positive behaviours are tested in offline fixtures only; extraction/assignment coverage is checked but not certified exhaustive. Project 2’s destructive removal losses concern different answers and are contextual evidence, not a matched causal comparison. No replacement facts or new answer generation is used in this ablation.

## Scientific prototype and architecture

The engine searches 187 records: the unchanged 93 Studio passages, 90 attributed prose excerpts from five CC-BY computational-reproducibility papers, and four clearly synthetic public project records. Real scientific retrieval is demonstrated, including identifiers and cross-paper automation/version/dependency questions. Preserve authors, dates, licence statements/links, section/paragraph location, XML hashes and abstract/full-text scope. Two older licences have no version URL; none is invented. This is not Elsevier proprietary data, clinical advice or a systematic review. Scientific contradiction handling is not independently evaluated; the explicit 48/72-hour conflict is a synthetic project-policy fixture in development.

The shared engine separates tools, consumers, model decisions, state, budgets, provenance and optional verification. Studio and literature adapters expose different source access/output detail without a production UI. Academy was audited but intentionally not ingested. Persistent context is a tiny frozen public memo collection, not an enterprise memory product. See [architecture](ARCHITECTURE.md), [learning guide](LEARNINGS.md) and the staged [migration proposal](PRODUCTION_MIGRATION.md).

## Accounting and preservation

All 358 requests are reconciled to saved model-start/scorer/policy input hashes. The full ledger includes plan, generation, judging, diagnostics, repeats, incomplete responses and verification. Consolidation corrects 12 original development rows that omitted known billed failed-completion usage; raw state/results remain unchanged. Engine tables exclude the separate scorer; total experiment spending includes it. No unknown or unpriced completion remains. Standard uncached rates produce estimates, not an invoice; local CPU/setup/download cost is excluded.

Original development failures did not archive returned output text, so incomplete status/usage can be inspected but every generic provider error cannot be retrospectively attributed. Corrected runs retain public output text and full structured traces. Private reasoning and credentials are excluded.

## Product decision

**Keep production unchanged.** Retain the simple RAG path for straightforward lookup. Investigate deterministic workflows for explicit arithmetic and stable source routing. Keep model-driven/hybrid research as an experiment for genuinely unresolved evidence discovery, with an explicit incremental value/latency/cost gate. Reject unrestricted orchestration, blind destructive verification and automatic production promotion from this small study.

Before considering integration, validate the evaluator against independently adjudicated actual answers, add unseen multi-hop/ambiguous/conflict families, improve evidence assignment and stop heuristics, and run larger paired evaluations with source entitlements. Proposed migration uses stable contracts, version management, offline regression, shadow evaluation, canary flags, rollback ownership and monitoring; none is deployed.

The study has one reviewer accepting AI-proposed labels, correlated paired questions, overlapping source documents, selected reference passages, an imperfect same-family scorer, version-qualified repeats and only eight held-out questions. No statistical significance, enterprise-scale validation, production accuracy, clinical validity or universal agent superiority is claimed.

## Evidence

- [Human approval](HUMAN_REVIEW.md), [approved dataset](data/benchmark.v2.json), [frozen manifest](data/evaluation.frozen.v1.json)
- [Machine-readable comparisons](results/final-v1/results.json), [comparison CSV](results/final-v1/comparison.csv), [chart data](results/final-v1/portfolio-data.json)
- [Actual representative traces](results/final-v1/TRACES.md), [all original run folders](results/)
- [Interview narrative](INTERVIEW_CASE_STUDY.md), [portfolio evidence](PORTFOLIO_EVIDENCE.md), [resume handoff](HANDOFF.md)

Production source, prior experiments and main remain unchanged. Only the experiment branch is committed/pushed; no merge/deployment is performed.
