# Vivian Claim Verification Lab

An isolated extension of the completed retrieval experiment, based on commit `64e41d29151aff1e9fecb5621a3ae1395ca9e4d0`. It compares deterministic citation checks, real local NLI and a pinned structured LLM verifier on a human-reviewed constructed benchmark. It is not production integration or a trained agent.

Start with [ARCHITECTURE.md](ARCHITECTURE.md), [HUMAN_REVIEW.md](HUMAN_REVIEW.md), [FINAL_REPORT.md](FINAL_REPORT.md) and [LEARNINGS.md](LEARNINGS.md). [PORTFOLIO_EVIDENCE.md](PORTFOLIO_EVIDENCE.md) records which numerical statements the saved evidence can substantiate.

## Inputs and scope

- Frozen 93-passage studio corpus copied byte-for-byte from Project 1; source IDs and parent commit are recorded.
- 56 authored atomic claim/evidence examples: 44 development, 12 held-out. Four related claims stay in each source-fact family, with no passage shared across the split. The test has three source families, not twelve independent domains.
- Semantic support and boolean citation validity have separate reference labels. A real exact citation can accompany an incorrect claim; a supported claim can have a missing/bad citation.
- Eight separate authored compound-answer extraction cases, with 22 reference atoms. Six unedited, actually generated lab answers provide the product demonstration. Authored fixtures are not represented as actual generated answers.

`data/benchmark.v1.json` and `data/extraction.v1.json` preserve AI-proposed references. The v2 revisions record Alex’s explicit approval. Their human-review packets do not show model predictions. Actual demo references have a separate review record; their available-evidence support is distinct from the narrower passages that the extractor routes to each unit.

## Environment

Node 24 and Python 3.14 were used on macOS ARM64. The isolated lock reuses the known-working Project 1 inference packages; production dependencies are unchanged. First-time setup:

```sh
python3 -m venv experiments/vivian-claim-verification-lab/.venv
experiments/vivian-claim-verification-lab/.venv/bin/pip install -r experiments/vivian-claim-verification-lab/requirements.lock.txt
```

The local model is `cross-encoder/nli-MiniLM2-L6-H768`, revision `b95119ce93d3e065de6214e38cd4a97b0f2f2c6d`. It has about 82.1M parameters and a genuine three-way NLI head. The first local run without `HF_HUB_OFFLINE=1` downloads its public weights into the ignored cache. Runtime verifies contradiction/entailment/neutral class order against the pinned config. Use offline cache mode after downloading:

```sh
HF_HOME="$PWD/experiments/vivian-claim-verification-lab/.cache/huggingface" \
HF_HUB_OFFLINE=1 OMP_NUM_THREADS=2 TOKENIZERS_PARALLELISM=false \
node experiments/vivian-claim-verification-lab/run.mjs \
  --dataset data/benchmark.v2.json --strategies citation,nli --out a-new-development-run
```

Use `--strategies citation`, `nli` or `llm` independently. Runs are serial and have one timing observation per example, no hidden batching/application cache and an included first model load. NLI preserves the hypothesis when truncating to 512 tokens and records the truncation flag, logits, probabilities, model revision and timing.

## Paid inference and preservation

Alex explicitly authorized the public evidence/claims, extraction fixtures and real generated demo answers for OpenAI verification/extraction/generation, capped at US$0.50 for Project 2. The local key stays in the ignored root environment file. Expected labels and annotations are never included in model input. The provider uses `store:false`.

`results/api-ledger.jsonl` records an upper reservation before each call and observed token usage/cost afterward. The conservative sum of reservations cannot exceed the authorization. Failed or incomplete requests retain reservations. Prices estimate standard uncached input/output rates; no billing invoice or local hardware-cost claim is made. Do not delete/reset the ledger to bypass the budget or reuse the authorization for unrelated data.

```sh
# For an intentional new, authorized development run only:
node --env-file=.env.local experiments/vivian-claim-verification-lab/run.mjs \
  --dataset data/benchmark.v2.json --strategies llm --out a-new-approved-development-run
```

The held-out run used `--split test --strategies citation,nli,llm --freeze data/evaluation.frozen.v1.json --out heldout-reviewed-v2`. The approved dataset and frozen code hashes are checked before inference. The recorded directory is exclusive; do not overwrite or cherry-pick repeated test runs. A new study needs a new predeclared protocol and appropriate authorization, not tuning against these observed outcomes.

The local development run originally used provisional v1 labels; Alex subsequently accepted them unchanged. Final evaluation checks equality of every claim/evidence/expected label before scoring against the approved v2 references. The LLM development run used v2. Exact recorded development source files are archived as `.txt` snapshots; the later generator-format addition changed neither the verification prompt nor its classification rule.

## Verification and extraction

Strategy A checks required citation fields, known source IDs, membership in the supplied evidence and exact excerpt agreement. It reports no semantic decision. Strategy B uses local NLI argmax. Strategy C requests a supported/contradicted/insufficient_evidence label, short reason and exact source quotes; quote validity is recorded separately. The judge remains fallible.

The extraction benchmark measures normalized exact-wording agreement separately from semantic verification. That proxy penalizes valid paraphrases, so it is not semantic extraction accuracy. Source alignment and counts expose omitted/unsplit units but cannot certify completeness.

The product prototype uses actual generated answers and one removal pass, separately with each semantic verifier. It validates citations, checks extracted units and retains only exact original sentence spans whose units all pass and whose numbers are covered. It never writes replacement facts. Whole-sentence deletion can remove supported information as collateral damage, and unextracted nonnumeric facts can still escape. No promise of overall answer correctness follows from retained-claim support.

## Results and artifacts

- `results/local-dev-provisional-v1/`: real local NLI and deterministic development results; draft labels later accepted unchanged.
- `results/llm-dev-v2/`: real structured LLM development predictions.
- `data/evaluation.frozen.v1.json`: corpus/data/code/model/prompt/decision/budget freeze before held-out inference.
- `results/heldout-reviewed-v2/`: real same-example citation/NLI/LLM test observations, JSON/JSONL and CSV.
- `results/answer-demo-v1/`: unedited generated answers, raw extraction, both bounded pipeline traces and separate extraction measurements.
- `results/final-v2/`: approved-reference comparisons, confusion matrices, concrete failures, costs, CSVs and portfolio-ready data.
- `FINAL_REPORT.md`, `INTERVIEW_CASE_STUDY.md`, `PORTFOLIO_EVIDENCE.md`: actual results, limitations and product interpretation.

The source-only corpus and Project 1 remain unchanged. Local environments, credentials, caches and model weights are ignored. Vercel automatic deployments are disabled only for the two experiment branches; main’s setting is preserved. No merge or deployment is performed.

## Free checks

The completed validation passed 23 combined lab/production-answer tests, Expo lint and TypeScript checking. The offline verifier recomputes metrics, checks approval/freeze provenance and archived source hashes, accounts for every API request, and replays the removal policies using recorded predictions. It makes no paid calls. `results/final-v2/verification.json` pins the delivered artifacts; `--record` creates that receipt once.

```sh
node --test experiments/vivian-claim-verification-lab/lab.test.mjs
node experiments/vivian-claim-verification-lab/verify.mjs
npm run lint
./node_modules/.bin/tsc --noEmit
```

Metric definitions: three-class accuracy, fixed-class macro-F1 and per-class precision/recall/F1; confusion rows are references and columns are predictions. Precision/recall use zero when a class denominator is empty; binary rates with no eligible references are null. Unsupported means contradicted or insufficient evidence. False acceptance is supported prediction among unsupported references; false rejection is any non-supported decision among supported references. Provider failures are recorded separately as errors and count as incorrect, not neutral. Latency quantiles use nearest rank. Citation metrics are a separate boolean task. The 12 held-out citations are all valid, so invalid-citation detection is not estimated from held-out negatives.

## Recorded NLI ID correction

A raw logging collision let the NLI worker’s numeric request ID replace the example ID. The original observations and CSVs are preserved, along with exact source snapshots. `normalize.mjs` produces stable benchmark IDs by unique source family + exact claim + evidence hash, independently of predictions; consolidated `results/final-v2/predictions.csv` is the preferred analysis table.

The current wrapper renames that transport field to `workerRequestId`. Only logging changes: model, premise, hypothesis, decision and measured results are unchanged, and no inference was repeated. The historical frozen source is in `results/heldout-reviewed-v2/source/` with matching hashes. Its old manifest intentionally rejects current code with the transport correction; a new experiment needs a new manifest. The verifier checks this documented source difference separately from historical result integrity.

The [publication audit](../../PUBLICATION.md) records the private-history checks and standalone adaptations. Historical approvals document the original runs. Obtain fresh authorization before any new paid run.
