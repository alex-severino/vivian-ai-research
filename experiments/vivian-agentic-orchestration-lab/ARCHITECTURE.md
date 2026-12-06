# Vivian Agentic Research Lab — architecture and audit

Base: `69291aa461f94582e33a5945fe1b22ced6430576`. The completed retrieval and claim-verification reports, architecture documents, configurations and interview narratives were read before implementation. This directory is new experimental functionality. Production sources and earlier experiments are reused read-only.

## What production already does

| Capability | Verified source | Boundary |
|---|---|---|
| Tool-driven orchestration | `answer.server.ts`, `composeVivianAnswer`, model loop around lines 348–535 | LLM selects Studio/Academy/Gallery searches and optional print calculator, sees results, and can search again. This is already bounded model-driven behaviour, not a new Project 3 invention. |
| Tool contracts | Same file, `searchParameters`, `calculatorParameters`, `readArguments` | Strict provider function schemas plus application parsing. Tool availability comes from injected retrievers/calculator. |
| Execution bounds | `vivianLimits` around line 30; model loop around 493 | Four research tool calls, four model requests, 15-second server deadline; client waits 18 seconds and function limit is 25. One structural repair, within the ceiling. |
| Duplicate prevention | `runTools` around 443 | Normalized search/calculation signatures are reserved before parallel execution. Duplicate/invalid/unknown/budget-exhausted requests receive structured failures. |
| Parallelism | `runTools`, `Promise.all`, presentation around 400 | Independent searches execute together, then refs and traces merge in request order. A rejected retrieval can reject the whole production batch; the lab separately captures each task failure. |
| Provenance | `parseAnswer`, `present`, `refFor` | Stable records become per-turn P1/P2 handles with sentence references. Checks establish known refs, sentence indexes and output shape, not universal semantic entailment. |
| State and traces | `VivianRagEvent`, per-call maps, usage, seen signatures, input history | Request-local state, not persistent research memory. Traces cover models, retrieval text/scores, calculations, grounding, repair and termination. No private reasoning is required. |
| Retrieval | [hybrid-search.ts](../../src/features/studio/hybrid-search.ts), [embedding.server.ts](../../src/features/academy/embedding.server.ts) | Studio production combines BM25 and precomputed semantic retrieval; Academy and Gallery are separate capabilities. |
| Fallback | `evidence.ts`, provider/timeout errors in server | Existing evidence-based presentation/fallback and bounded failure responses must be preserved; they do not prove every claim's support. |

Project 1 showed that query rewriting added latency without changing effective queries in that test, and that reranker cutoffs could reject answerable queries. Project 2 found 11/12 versus 6/12 held-out LLM/NLI classifications, plus supported-information loss from destructive removal. Those are historical results, not Project 3 measurements. They motivate measuring sufficiency, stopping, usefulness and cost separately.

## New shared engine

`engine.mjs` is UI-independent. It accepts a tool registry, provider, consumer permissions, budgets and verification policy. `contracts.ts` specifies inputs/outputs; `schema.mjs` validates provider structures, and `registry.mjs` validates tool arguments and returned passage fields. There are no extra agent personas, framework dependencies or production endpoints.

| Arm | Who controls research? | Common answer/provenance stage |
|---|---|---|
| `rag` | One `search_all` operation over that consumer's permitted collections | Same pinned answer model and literal citation validation |
| `workflow` | Application routing, conjunction-based subqueries (up to three), explicit-dimension calculator; independent calls concurrent | Same stage; no LLM planning |
| `agent` | Model selects tools/subqueries and stop/clarify/abstain within three research rounds | Same stage; common schema/permission/duplicate/budget controls remain mandatory |
| `hybrid` | Same model planning plus deterministic unspecified-referent handling and explicit gap checks before accepting model stop | Same stage, configurable verification; no destructive sentence removal |

Every arm uses the **same production BM25 function**, top four per search, maximum 12 retained evidence records and first 1,000 text characters per record shown to planning/generation. Full frozen records remain in traces and scoring. No embeddings are purchased: this isolates orchestration within a small lexical-retrieval setting, not against production's semantic hybrid. Extra subqueries/tools are part of the strategy difference. Baseline lacks a separate calculation operation by definition; that capability difference is reported rather than called a pure planning effect.

The registry supplies Studio, scientific, synthetic project and all-permitted-collection retrieval, plus a deterministic calculator. Calculation accepts only dimensions/PPI explicitly parsed from the original question. Academy was audited but not copied: it is unnecessary breadth for this small experiment, and a new source deserves its own provenance/reuse audit. Citation validation and optional verification are application-owned postprocessor capabilities with explicit contracts; they cannot be selected by a planner to bypass permissions or replace facts.

`CONSUMERS` defines Studio-only, literature-only and combined research access. The benchmark uses identical hard limits across arms for a given consumer. `adapters.mjs` demonstrates a concise Studio response and a literature evidence brief retaining URL, licence, section and abstract/full-text type. A future product may give consumers different budgets; such differences are not mixed into this arm comparison.

## State, stopping and concurrency

State records original question, plan/subgoals, attempted and executed calls, signatures, evidence, gaps, findings, remaining reservations, model/tool counts, research rounds, retry count, stop reason and final referenced answer. Sources are deduplicated by stable passage ID. Independent calls are reserved/validated in request order, executed concurrently, then merged in that same order. One timeout does not discard a successful sibling result. The timeout wrapper returns even if a tool ignores its abort signal, although an uncooperative dependency can continue background work; production adapters must honour cancellation.

All arms enforce six research executions, three research rounds, five model requests, 30 seconds, 1.5-second per-tool timeout, one transient provider retry, 100,000 conservatively reserved tokens and US$0.08 per-run reservations. Invalid/duplicate/denied attempts are logged but do not consume an executed-tool count. Retries consume model and financial budgets. Generation and optional verification consume model requests; deterministic citation validation is a constant postprocessing operation, not a research search. Iteration exhaustion is explicitly traced, and a final answer from accumulated evidence is still allowed within the model/deadline ceilings.

Hybrid sufficiency uses explicit entity mentions plus model-reported gaps; it is a transparent heuristic, **not semantic proof**. It can miss a substantive gap or block a useful partial answer. Empty evidence, malformed model output, exhausted budgets, invalid citations and provider failures produce explicit bounded abstentions. No fallback invents replacement facts.

## Verification and scientific boundaries

Optional verification receives findings and their assigned passages, attempts decomposition, records unit-to-finding/source assignment, and flags unsupported/contradicted/insufficient units. Missing assignments or unrepresented findings are failures; even represented findings do not establish exhaustive atomic extraction. `flag` preserves wording and adds a warning; `abstain` returns a bounded uncertainty response. The default main comparison has verification off in every arm. The development policy ablation reuses one actual answer/audit for both policies. Previous destructive-removal results remain historical context, not a matched Project 3 treatment.

The scientific collection comprises selected prose from five CC-BY methodological articles obtained through Europe PMC's permitted REST API. It retains IDs, authors, dates, section/paragraph location, URL, licence text/link and extraction changes. Two older articles state CC-BY without an explicit version link; none is invented. Some records are abstracts, most are full-text excerpts. Images/tables are excluded. The four project passages are clearly authored synthetic fixtures, including the same-scope 48/72-hour release-policy conflict. That conflict is not misrepresented as scientific disagreement. No proprietary Elsevier content, clinical recommendation or validated research-product claim is made.

Persistent project context is an optional frozen public memo collection supplied through `search_project`, not automatic storage of private conversation history. It illustrates a follow-up evidence pointer and shared-engine extensibility without building a knowledge-management product.

## Versioning and inference

Reviewed datasets preserve drafts and content hashes. Run folders are exclusive and archive exact source snapshots; old results are never overwritten. A manifest freezes corpus/data, prompts/schemas/code, model snapshot, consumer permissions, retrieval and limits before held-out execution. Plans/generation never receive reference labels; a separate strategy-blind scorer receives the approved rubric. The scorer shares a model family and remains fallible. Costs are usage estimates plus conservative pre-request reservations, not a billing invoice. See EVALUATION_PROTOCOL.md and PRODUCTION_MIGRATION.md.
