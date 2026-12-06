# Agentic research, explained through Vivian

**RAG retrieves before answering.** A Photo Rag weight question may need one search and one answer. More planning is useful only if it earns a measurable improvement. The baseline here uses local BM25; it is a controlled lexical setting, not all of production Vivian's hybrid search.

**A workflow is a sequence the application defines.** Splitting a comparison into named subjects, selecting permitted collections and doing explicit pixel/PPI arithmetic can be predictable without asking a model to plan. This keeps behaviour inspectable but can miss an unanticipated evidence pointer.

**An agent makes research decisions at inference time.** It can read Project Cedar's pointer to PMC6657818, search that article and decide whether notebook evidence closes the question. No agent is trained in this experiment; pretrained models are orchestrated by code. An extra persona would add coordination cost without a demonstrated need.

**Hybrid orchestration divides judgment from control.** A model proposes tools/subqueries; the application validates contracts, entitlements, duplicates and budgets. The application can reject a premature stop when explicit evidence gaps remain. The hybrid's entity-mention check is only a heuristic: seeing “Bamboo” does not prove the paragraph establishes the requested environmental quantity.

**A tool contract is a stable boundary.** Inputs have types, required fields and runtime validation; outputs preserve IDs, text and provenance. Studio, literature, project context and calculator adapters can use the same engine. Tools do not get permission from the model: the consumer's allowed collections and application identity controls decide access.

**Research state makes a run inspectable.** It records the original question, subgoals, calls, evidence, gaps, findings, budget and stop reason. Concise decision summaries are sufficient for observability. We do not request or expose private chain-of-thought. Optional project context is a small authored memo collection; it does not require a full persistent knowledge-management product.

**Iteration can recover a retrieval failure.** A broad search may return a relevant topic but miss the paragraph on exact dependency files. A specific follow-up can help. It can also repeat the same query, collect irrelevant evidence or spend more without improving the answer. Compare completed reference criteria and information coverage, not tool-call counts.

**Parallelism applies to independent work.** Two independent source searches can run together. A search whose identifier is learned from the first result must wait. Reserving call slots before concurrent execution prevents overspending a shared ceiling; merging in request order preserves stable provenance. A failed sibling should not erase successful results. Real service latency gains need measurement; a synthetic concurrency test proves mechanics only.

**Stopping is a product decision with failure modes.** Enough evidence for a simple weight query is different from an unspecified “Is it available?”, a missing universal reproducibility percentage or two conflicting release policies. Answer, clarify, abstain and conflict are different useful outcomes. Hard deadlines and call/money ceilings still stop a run even when the model wants more research.

**Relevance is weaker than sufficiency.** A passage about cotton paper is relevant but establishes no price. A notebook article may support dependency recording without establishing a universal percentage improvement. Selected-passage recall measures whether reference evidence arrived; evidence coverage checks requested groups; neither proves that the final text used the evidence correctly.

**Citation validity is weaker than support and completeness.** A real exact excerpt can accompany a wrong number. Every included finding can be supported while a requested comparison is omitted. Project 2's verification removed unsupported estimates but also useful facts. This experiment keeps semantic verification configurable, comparing reviewable flags and abstention rather than automatically deleting sentences.

**A judge is not truth.** The reference-rubric model scorer can miss negation, over-credit a partial answer or confuse missing evidence with contradiction. It shares a family with the generator. Human-approved criteria, literal quote checks, distinct deterministic metrics and concrete source-based failure analysis help expose errors; they do not remove evaluation uncertainty.

**Licensing and provenance shape the engine.** Free-to-read does not imply reusable. Europe PMC allows API retrieval of its open-access subset, but each article's licence still matters. This corpus accepts explicit CC-BY prose, retains authors/source/licence and marks excerpting. Abstracts are distinguished from full-text passages; five selected papers are not a systematic review. No Elsevier proprietary corpus or clinical recommendation is involved.

**Latency, tokens and money are different measures.** A local search can be quick while extra planning adds network/model latency. Actual token usage supports an estimated bill; a conservative reservation prevents exceeding the approved ceiling. Failed/unknown calls retain reservations. The offline quality scorer is part of experiment cost but not the engine's user-facing response latency. Averages and p95 need denominators; eight held-out questions and a few repeats cannot establish a stable service SLA.

**Migration is more than shipping a prototype.** A shared engine needs versioned interfaces/indexes/prompts, entitlement enforcement, independent evaluations, shadow traffic, canaries, rollback ownership and monitoring across consumers. The PM owns user-value trade-offs and decision gates with engineering/evaluation/scientific teams; a lab score cannot grant production readiness.

## What the actual evaluation taught us

On the eight held-out questions, each arm recorded five strict rubric successes. The judge nevertheless graded near-identical correct Epson summaries inconsistently, and exact quote/index checks rejected other apparently correct assessments. Equal recorded scores therefore do not establish equal actual answer quality. Evaluator validation is part of the product work, not a clerical detail.

Latency and spend were less ambiguous: RAG's median was about 1.58 seconds versus 3.53 seconds for the agent, which used three model requests and about 2.32 times the engine cost. The hybrid falsely abstained/clarified on two of seven answerable test questions. Extra controls can constrain execution while still making the user outcome worse.

A development Cedar follow-up achieved complete selected evidence coverage in one diagnostic agent run but failed to repeat that coverage later. This is a useful example of possible iterative value with uncertain reliability. The held-out set did not contain iterative-discovery, ambiguity or conflict cases, so the experiment cannot settle the hardest research question from the headline score.

The three applicable verification audits all passed. Their flag/abstain policies consequently produced no different result; testing a mechanism does not prove it improves quality. Negative/false-positive behaviour was exercised only in synthetic controls. The final report preserves this lack of evidence alongside the earlier removal experiment's documented risks.
