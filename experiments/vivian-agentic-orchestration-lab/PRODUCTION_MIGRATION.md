# Hypothetical migration to a shared enterprise research engine

This is a proposed roadmap. No deployment or production integration is authorized or performed. A successful demo is insufficient to release a shared engine.

## 1. Establish the production baseline

The product owner defines the user jobs and acceptable answer/clarify/abstain behaviour with research users. Evaluation owners create a larger independently authored, entitlement-aware reference set, including negative and conflicting-evidence cases. Engineering measures the existing engine's quality, latency, spend and errors on the same frozen traffic sample. Separate scientific correctness, evidence support, completeness and user usefulness. Re-run this lab's checks as smoke coverage, not release certification.

Gate: reference protocol and acceptance thresholds agreed before treatment evaluation. The PM owns the user-value trade-off; scientific/editorial reviewers own evidence appropriateness; evaluation engineering owns reproducibility. This lab's eight held-out examples do not set enterprise thresholds.

## 2. Stabilize shared interfaces and entitlements

Engineering publishes versioned tool contracts for search, document lookup, calculator and verification, with structured errors, provenance, idempotency and cancellation. Source/index/model/prompt versions accompany every result. A downstream compatibility suite checks current consumers before schema changes; adapters hide additive internals, and breaking changes require a new major interface version and migration period.

Identity and entitlement services enforce collection/document access **before retrieval and on every follow-up call**, independently of model plans. A tool registry is not an authorization system. Access revocation invalidates caches and persisted project references. Project memory has tenant ownership, retention, deletion, redaction and audit policies; secrets and copyrighted sources follow their specific contractual rights. Source ingestion teams own licence/contract changes, index freshness, retractions and corrections. Security/privacy teams approve logging scope.

Gate: negative authorization tests, cross-tenant isolation, source licensing and incident access reviews pass. No retrieval content becomes entitled simply because an LLM requested it.

## 3. Offline regression and capacity checks

For every prompt/model/index/tool revision, run immutable paired evaluations on a reference set separated by source family and document where practical. Include irrelevant topical retrieval, wrong identifiers, missing qualifiers, prompt injection, synthetic and actual source conflicts, malformed outputs, retry storms, budget/deadline exhaustion, stale indexes and denied tools. Review disagreements against evidence; do not use a judge's own outputs as truth.

Engineering acceptance criteria include no unauthorized executions, no hard monetary/request/deadline violations, bounded retries and cancellation, deterministic merge/provenance behaviour, safe termination under partial tool failure and compatible downstream outputs. Capacity tests with realistic services measure peak concurrency, queueing, p95/p99, resource consumption and provider rate limits. Synthetic 10ms tools are not a service-performance benchmark.

Gate: required quality slices and user-value criteria meet pre-agreed thresholds with appropriate sample sizes; unacceptable regressions and missing denominators block promotion. Evaluation and scientific reviewers sign off evidence; SRE signs off capacity/observability.

## 4. Shadow the existing engine

Run the candidate on a permission-preserving sampled stream while the baseline continues serving users. Use a separate spend/traffic budget and record that shadow execution doubles some work. Compare outcomes blindly and inspect false abstentions, missing source coverage and cost/latency by task complexity. Shadow answers must not mutate project state or send external messages.

Gate: stable source entitlements, compatible results, acceptable user-value delta, no safety/access incidents and acceptable incremental cost. PM, engine lead and evaluation owner jointly decide whether evidence supports a canary; security can veto access/privacy failures.

## 5. Canary with immediate rollback

Use feature flags per consumer, tenant and task category. Start with a small opt-in population; retain the baseline path and a kill switch. Route simple lookup to baseline/deterministic workflow unless evidence establishes iterative value for that slice. Introduce semantic verification first as reviewable flags; destructive removal needs separate evidence of completeness/usefulness, given Project 2's losses.

Rollback criteria are defined before launch: any entitlement leak or hard-budget violation triggers immediate disablement; substantial quality/false-refusal regressions, elevated timeout/error rates or breach of agreed p95/cost envelopes trigger pause/rollback according to the pre-agreed observation window. Use current baseline/control measurements rather than inventing universal numerical thresholds from this lab. SRE/incident commander can roll back without waiting for a PM; the engine lead owns technical rollback, PM owns product rollout pacing.

## 6. Operate across consumers and teams

Monitor source-specific recall/coverage, user task completion, citation/claim-support audits, abstention/conflict handling, latency distributions, tokens/spend, retries, invalid/denied tools, source freshness and failed termination. Sample both successful and failed traces for human review. Protect raw question/content logs by tenant, retention and access policies. Alert on leading indicators such as extra rounds without new evidence, not just aggregate success.

Dependencies: ingestion/licensing and index teams; identity/entitlements; model platform and rate-limit management; scientific/editorial evaluation; SRE; downstream product teams; privacy/security; and finance for spend envelopes. Publish versioned changes, deprecation dates, incident responsibilities and rollback playbooks. The shared-engine owner maintains interfaces, evaluation and execution controls; downstream products own their workflows and UX, and knowledge-management teams own persistent project experiences.

Gate: explicit ownership and on-call readiness, consumer compatibility tests, monitoring and rollback drills precede broader rollout. Re-evaluate after model/source/index changes; retained performance on an old corpus is not ongoing scientific validity.
