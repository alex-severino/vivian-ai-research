# Project 3 handoff — evaluation complete

Branch: `experiment/vivian-agentic-orchestration-lab`, based on completed Project 2 commit `69291aa461f94582e33a5945fe1b22ced6430576`. Checkpoint commit `83a6314` preserves all original inference/data/receipts before final offline reporting. Use `git log` for the final report commit; no inference remains.

## Completed evaluations — never restart

- `results/dev-reviewed-v2/`: 96 original development observations (24 questions × four arms), with exact original source snapshots and failures preserved.
- `results/diagnostic-dev-v3/`: 12 targeted development observations after documented pre-held-out corrections. Not a full replacement development run.
- `results/heldout-reviewed-v2/`: the sole 32-observation held-out run (eight questions × four arms), completed after human approval and exact freeze. No held-out repeats or tuning.
- `results/repeat-dev-frozen-v1/`: 12 predeclared development repeats, completed before the earlier interruption. They were found complete on resume and not rerun.
- `results/verification-policy-v1/`: the only outstanding work on resume, now complete: three clear actual audits / six extracted units; one no-findings case inapplicable. No replacement generation. Flag and abstain do not differ on these clear audits.
- `results/offline-framework-v1/`: real frozen retrieval with explicitly scripted decisions, separate from actual model quality results.

Process inspection on resume found no old evaluation process running. All existing results/JSONL/traces were preserved. Do not use a missing old exec session as a reason to rerun inference.

## Approval and final spending

Alex explicitly approved all 32 proposed reference records and Project 3 OpenAI calls up to US$4.00 / at most 634 requests. Exact receipts are in `review/`; expected labels went only to the separate scorer, not planning/generation. No credentials, artwork or private fixtures were sent.

Final ledger: **358 reservations and 358 completions; US$0.72279525 estimated charges; US$2.84099025 conservative reservations.** Eight completions have incomplete status and their usage/reservations remain included. No unknown or unpriced completion remains. Do not reset the ledger, retry completed calls or spend the unused authorization on unrelated work. No additional API calls are necessary.

## Frozen state and preservation

`data/evaluation.frozen.v1.json` fixes source/data/model/prompt/limits before held-out. Its hashes still match; **do not modify frozen files to fix observed test failures**. Preserve the 400-token original development implementation alongside the final 650-token planner version. `analysis.mjs` supplies a new consolidated accounting view for 12 old development rows that omitted known failed-completion charges; no raw state is rewritten. Every request matches a saved model/scorer/audit input hash.

The corpus is 93 unchanged Studio passages, 90 attributed CC-BY scientific excerpts from five articles, and four clearly synthetic public project records. Selected passages are not a systematic review or exhaustive relevance annotation. Synthetic policy conflicts are not scientific disagreement.

## Findings and evidence

All four arms recorded 5/8 strict held-out successes, with material evaluator artifacts: near-identical correct Epson summaries graded inconsistently, omitted criterion/finding indexes and nonliteral scorer quotes. Do not interpret this as equal true quality. RAG median is 1.58s versus agent 3.53s; agent uses three model requests and about 2.32× engine inference cost. Hybrid falsely abstains/clarifies on 2/7 answerable test questions. Its FAIR failure combines a missed required paragraph with an identifier heuristic that ignores stable passage IDs; this is documented, not patched after test.

A Cedar discovery benefit in one diagnostic agent run did not repeat. Only eight repeat pairs have qualified unchanged-prompt paths; four other planner pairs are version-confounded. Held-out has no iterative, ambiguous or conflict category, and the same-family judge is fallible. Recommendation: preserve production/simple lookup, investigate deterministic routing/arithmetic and evaluator validation before promoting agentic discovery. No enterprise-scale, clinical, customer-impact or production-readiness claim.

Deliverables are complete: README, architecture, evaluation protocol, learning guide, human provenance, FINAL_REPORT, production migration proposal, interview narrative and portfolio evidence. `results/final-v1/` contains consolidated JSON/CSV, visualization-ready data, six actual human-readable/JSON representative traces, reconciliation, test evidence and artifact hashes. `report.mjs` is offline and writes exclusively; do not rerun into the completed folder. `verify.mjs` is free/read-only unless recording its one-time receipt.

## Validation and release boundary

All **100 repository and experiment tests passed**, plus lint, typecheck and seven integrity groups. The verifier checks reference hashes, approved/frozen chronology, corpus licences/provenance, exact raw/source archives, metrics, all spending, no budget violations, prior-experiment/production preservation and branch-only Vercel disablement. Test/validation logs and hash receipt are in final results. Credentials and local XML cache are ignored and secret-scanned.

Production source/dependencies, main and prior experimental branches remain unchanged. Only the Project 3 branch is committed/pushed. Root `vercel.json` adds only this branch's no-deployment rule; existing branch/main behaviour is preserved. **Do not merge or deploy.** Check remote branch SHA and clean tree with `git status`/`git ls-remote` if resuming administrative verification. Final completion message carries the exact pushed commit.

If interrupted during final Git steps, run the offline verifier, inspect `git status` and `git log`, stage only intended lab files plus the already authorized Vercel branch rule, commit remaining reporting changes and push only `experiment/vivian-agentic-orchestration-lab`. Never repeat completed inference. No subagents are permitted by the active instructions.
