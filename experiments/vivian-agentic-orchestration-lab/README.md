# Vivian Agentic Research Lab

Isolated Project 3 on `experiment/vivian-agentic-orchestration-lab`, based on the completed claim-verification commit `69291aa461f94582e33a5945fe1b22ced6430576`. It asks when iterative research earns its added quality, latency, cost and complexity. Production, main and both earlier experiment branches are preserved. No merge/deployment is performed; automatic Vercel deployments are disabled only for this new experiment branch.

Start with [ARCHITECTURE.md](ARCHITECTURE.md), [EVALUATION_PROTOCOL.md](EVALUATION_PROTOCOL.md), [HUMAN_REVIEW.md](HUMAN_REVIEW.md), [FINAL_REPORT.md](FINAL_REPORT.md) and [PRODUCTION_MIGRATION.md](PRODUCTION_MIGRATION.md). The interview and portfolio documents distinguish measured results from proposals.

**Completed:** 152 preserved engine observations and 358 accounted API requests, estimated US$0.72279525. No inference remains. The held-out strict scores are 5/8 per arm, with material evaluator artifacts; the report does not claim equal true quality. Use the free checks and saved artifacts when inspecting/resuming. Do not rerun completed inference. `report.mjs` derives the final JSON/CSV/chart data and actual traces into an exclusive new folder; it refuses to overwrite the delivered analysis.

## Setup and sources

Use the repository's existing Node 24+ environment and installed dependencies. No new application dependency, Python environment, model weights, UI or service is required. Python 3's standard library is used only for the scientific XML extractor.

The engine reads the unchanged 93-passage Project 1 Studio snapshot, 90 scientific passages from five CC-BY papers and four explicitly synthetic public project passages. Frozen corpora are committed; runtime retrieval is entirely local BM25. Scientific article IDs, authors, dates, URLs, licences and paragraph provenance are in `data/science-corpus.v1.json`. The corpus is methodological literature about reproducible computation, not clinical advice, proprietary Elsevier content or an exhaustive scientific review.

For a deliberately new scientific snapshot only, `python3 .../ingest-science.py --download` retrieves selected articles using Europe PMC's permitted REST API, checks embedded CC-BY terms and excerpts prose. It refuses to overwrite the frozen corpus. The raw XML cache is ignored; article XML hashes record the input. Current XML may differ from the snapshot, so a new ingestion requires new versioned data and review rather than silently replacing the original.

## Free checks and offline demonstrations

```sh
node --test experiments/vivian-agentic-orchestration-lab/engine.test.mjs
node experiments/vivian-agentic-orchestration-lab/verify.mjs
npm run lint
./node_modules/.bin/tsc --noEmit
```

The complete validation ran all 100 tests across `scripts/test-*.mjs` and all three experiment labs, plus lint, TypeScript and seven offline integrity groups. Evidence is in `results/final-v1/tests.log`, `validation.json` and `verification.json`. The integrity check verifies raw preservation, review/freeze order, all 358 request matches and recomputed comparisons without inference.

`results/offline-framework-v1/` contains four real development retrieval probes, three explicitly scripted simple/iterative/unanswerable traces, four error/control traces and two downstream adapters. Scripted model responses are not real agent quality evidence. `offline.mjs` creates that exclusive directory once; use a new versioned output if intentionally repeating it. No held-out question is executed by these fixtures.

## Human approval and paid execution

Alex explicitly approved the source-only [review packet](REVIEW.md) and separately authorized Project 3 OpenAI calls up to US$4.00. Draft references remain `data/benchmark.v1.json`; reviewed content and exact approval receipts are v2 and `review/`. Earlier spending approvals are not reused. [API_PLAN.md](API_PLAN.md) records the proposal and data transfer. Keys remain in the ignored root `.env.local`.

The four arms share BM25, generation model/output schema, allowed sources, hard ceilings and literal citation validation. `rag` has one retrieval then generation; `workflow` uses application routing/subqueries/calculation; `agent` uses model research decisions; `hybrid` adds explicit gap/stop logic. Consumer permissions are independent of model output. Default main verification is off; optional flag/abstain audits are separate.

```sh
# Intentional new development run only; never overwrite saved observations:
node --env-file=.env.local experiments/vivian-agentic-orchestration-lab/run.mjs \
  --split dev --out a-new-approved-development-run

# Freeze once after development and reference approval, BEFORE any held-out call:
node experiments/vivian-agentic-orchestration-lab/freeze.mjs

# The completed study uses one predeclared held-out run:
node --env-file=.env.local experiments/vivian-agentic-orchestration-lab/run.mjs \
  --split test --out heldout-reviewed-v2
```

The runner refuses held-out execution without approved content hashes and exact frozen sources. Run directories archive executed code as `.txt` and retain incremental JSONL, including failures. `--repeat` is limited to the three predeclared development IDs; `--ids` enables labelled development diagnostics only. Do not reset the ledger, repeat held-out predictions to select a better answer, or infer authorization for unrelated data.

Every model call reserves a conservative UTF-8-byte input estimate plus maximum output charge. Failed/incomplete/unknown requests retain reservations. The provider stops at US$4 or 634 requests; per-run limits and timeouts apply separately. If the cap prevents completion, preserve partial data rather than spend more. Engine latency/cost excludes the separate quality scorer; full experiment cost includes it. Usage estimates are not invoices and exclude local compute/setup.

## Interpretation

Reference approval is distinct from judging actual answers. The separate strategy-blind scorer is a fallible same-family LLM, with literal quote/criterion checks and explicit missing judgement counts. Deterministic selected-evidence recall/coverage and citation validity are separate from semantic correctness and completeness. Small paired families and overlapping sources prevent significance or enterprise-scale claims. Read the final report's failures and denominators before using any headline number.

The first development run is preserved even where output truncation or inconsistent model decisions caused failure. Development corrections, diagnostic runs and the final held-out source freeze are separately versioned; no prior result is overwritten or tuned from test outcomes.

The [publication audit](../../PUBLICATION.md) records the private-history checks and standalone adaptations. Historical approvals document the original runs. Obtain fresh authorization before any new paid run.
