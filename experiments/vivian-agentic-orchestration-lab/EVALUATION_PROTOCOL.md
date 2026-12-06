# Evaluation protocol

The predeclared machine-readable protocol is `data/protocol.v1.json`. AI-authored reference proposals contain 32 questions in 16 paired families: 24 development and eight held-out. Alex explicitly approved them before paid execution; drafts remain preserved. Categories cover factual lookup, paraphrase, identifiers, comparison, synthesis, discovery through a project pointer, arithmetic, ambiguity, missing evidence and synthetic project-policy conflict.

Whole question families stay together. Some source articles appear in both splits; the FAIR questions use a distinct article, but this is not a fully document-disjoint test. Pairs are correlated, a five-paper corpus is selected, and eight held-out questions are weak evidence for generalisation. Article publication dates and licences are retained; the corpus is not current comprehensive scientific consensus.

## Fair comparisons and repeatability

Run all four strategies on identical questions, permitted collections, BM25 retrieval, pinned answer model and output schema. Use one primary observation per question/arm and rotate arm order by question index, with serial model calls. Independent local tools can execute concurrently. No application result cache or hidden batching is used; BM25 index construction can be warm after the first call. API/network/provider caching is outside experimental control. Input/output tokens and first-use latency remain visible.

Run exactly one additional development repetition for `rag-1`, `project-followup-1` and `unknown-2` across all four arms. These repetitions estimate within-question variability, not new independent quality samples. Do not repeat held-out outputs to select a winner. Inspect disagreements as repeatability evidence, not confidence intervals.

Primary semantic verification is off in all arms. On four predeclared development IDs, reuse each selected actual RAG answer and one finding audit to compare `flag` and `abstain` without generating replacement prose. If a selected answer abstains/no findings, record that the audit was inapplicable; do not substitute a more favourable case. Project 2 removal is contextual evidence only; it has different answers and cannot establish a causal policy comparison here.

## Quality measurements and denominators

| Metric | Computation / interpretation |
|---|---|
| Task success | Reference status accepted; all approved requirements judged met with literal answer/evidence quotes; every required evidence group retrieved; valid citations; all included findings judged supported. For empty-requirement negatives, status is deterministic, and any included findings still require support. This is a **fallible reference-rubric model score**, not independently human-adjudicated output accuracy. |
| Retrieval recall | Fraction of selected relevant passage IDs retrieved. Alternative positive passages remain in the denominator; this is not exhaustive corpus relevance recall. Calculator evidence is excluded from this passage-ID denominator. |
| Evidence coverage | Fraction of required evidence groups with at least one retrieved member. All groups are required; members within a group are alternatives. Calculator groups require actual calculator evidence. It checks availability, not whether the model used the fact. |
| Citation validity | Exact nonempty excerpt belongs to the cited retrieved record. Report citation count; no-citation cases are null rather than fabricated 100% scores. It does not prove entailment. |
| Finding support | Fraction of actual findings classified supported by the separate judge against their assigned citations. Findings may remain compound and omissions may evade extraction; this is not exhaustive atomic claim accuracy. |
| Completeness | Approved requirements passing the judge and literal quote checks / number of requirements. An answerable abstention with no findings is zero. Invalid/failed judgements are explicitly missing, not silently correct; report that count. |
| Correct abstention / clarification | Reference-appropriate abstain or clarify among unanswerable/ambiguous questions only; report each status and denominator. Conflicts are separate. |
| False abstention | Abstain/clarify among reference-answerable questions; conflict cases excluded. |
| Conflict handling | Expected conflict status plus complete conflict criteria among the two synthetic policy questions; cite both same-scope policies. Do not infer scientific consensus or a precedence rule. |

The scorer receives only question, approved requirements, final answer and retrieved evidence; it does not receive arm identity, tool count or latency. It must account for each requirement and finding exactly once. Unknown/missing criterion IDs, invalid excerpts and unsupported finding assignments are visible failures. Quote checks cannot establish the judge's semantic correctness; same-family generator/judge bias remains. Concrete source-based error analysis supplements aggregate scores and does not alter approved labels to match predictions.

## Efficiency and reliability

Report per-arm independent questions and observation counts, nearest-rank p50/p95 end-to-end engine latency, research model requests, executed research tools, attempted/duplicate/denied/invalid calls, rounds, actual tokens and estimated inference USD. Scoring runs **after** the engine: its cost/tokens/latency are accounted separately from user-facing engine performance. The full ledger includes scoring, selected repeats, failed calls and the optional policy ablation. Local CPU/setup/download costs are excluded.

Count timeouts, tool errors, recovery with surviving sibling results, fallback/stop reasons, retries, unhandled errors and actual budget violations separately. A stopped budget is not a budget violation. A tool returning no new selected reference evidence is a labelled novelty proxy, not proof the call was unnecessary. Additional research must earn its cost through completed criteria, not by making more calls or longer answers.

Offline tests use explicit scripted model fixtures and synthetic failure injection. They establish mechanics, not semantic model quality, production reliability rates or an observed speedup from real service concurrency. Four real development retrieval probes separately establish scientific/studio/project retrieval works. Held-out questions are not run in offline fixtures.

## Review, freeze and spending safeguards

Alex approved the source-only 32-question packet and separately authorized Project 3 OpenAI calls up to US$4. Preserve both exact decisions, draft hashes and approved content hashes. Development may expose code/prompt issues; preserve any original development run before a changed-version run. Freeze exact data, code, prompts, model, index, consumer configuration and budgets before the first held-out call. Never tune from held-out outcomes.

The provider reserves conservative UTF-8 byte-based input plus maximum output costs before calls and keeps failed/unknown reservations. Per-run reservations, model/tool limits and deadlines are enforced independently of the global US$4 ceiling. The serial runner cannot increase/reset the cap. Reaching it stops the study with partial results; no additional consent is inferred. Expected labels go only to the explicit scoring operation. No artwork, private source fixtures or credentials enter model input.

The final recommendation must distinguish actual model measurements, deterministic checks, synthetic controls and estimates. No statistical significance, enterprise-scale validation or automatic production promotion follows from this study.
