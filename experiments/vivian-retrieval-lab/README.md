# Vivian Retrieval Benchmark Lab

Start with [the final report](FINAL_REPORT.md), [human review provenance](HUMAN_REVIEW.md), [the reviewed dataset](REVIEWED_DATASET.md), [the architecture audit](ARCHITECTURE.md) and [the learning guide](LEARNINGS.md). The original draft/result artifacts are retained as historical evidence; the final agreed label set is data/questions.v2.json. This lab evaluates retrieval on **93 frozen studio passages**, not Academy/gallery routing or generated answers. Production code is imported unchanged. Node 24 is required (native TypeScript stripping).

## Run

From the repository root, run a free, offline development baseline:

```sh
node --test experiments/vivian-retrieval-lab/lab.test.mjs
node experiments/vivian-retrieval-lab/run.mjs --strategies lexical --allow-draft
```

All arms are individually selectable: `lexical`, `semantic`, `hybrid`, `rerank`, `rewrite-rerank`. The extra `hybrid-canonical` arm documents a canonical-RRF alternative. `--strategies` accepts a comma-separated list; defaults to lexical. All use final cutoffs 1, 3, 5, 8, derived from the same returned top 8. Default is two repetitions, serial requests, rotating arm order, no query cache, no warm-up. At most 23 candidates are reranked. Semantic-only uses the original query; studio hybrid uses the production brand stripping. This is a documented difference between the architectures.

The local reranker requires a one-time model/dependency download. It has no API charge; CPU time and disk space still cost resources. Install outside production dependencies:

```sh
python3 -m venv experiments/vivian-retrieval-lab/.venv
experiments/vivian-retrieval-lab/.venv/bin/pip install -r experiments/vivian-retrieval-lab/requirements.lock.txt
```

The full run requires the existing OpenAI key for query embeddings and LLM rewrites. No credentials are written into results. `--paid` explicitly enables API usage and `--max-usd` defaults to a conservative $0.25 reservation cap, maximum $5. The demonstrated full two-repeat run used a $0.50 cap because conservative reservations can exceed the $0.25 default even when observed cost is much lower. Limits apply per process; account for prior runs within the user’s approved cumulative budget. Reservations use character counts as conservative token bounds plus output allowance; failed requests retain their reservation. This is an estimated standard-price cap, not a billing guarantee. Unmeasured provider charges remain null. Cached rewrite tokens are conservatively charged at the ordinary input estimate.

```sh
HF_HOME="$PWD/experiments/vivian-retrieval-lab/.cache/huggingface" \
LAB_RERANK_REVISION=233902d25c440f23af6f7d6e94d2946bac0bee0a \
TOKENIZERS_PARALLELISM=false OMP_NUM_THREADS=2 \
node --env-file=.env.local experiments/vivian-retrieval-lab/run.mjs \
  --strategies lexical,semantic,hybrid,hybrid-canonical,rerank,rewrite-rerank \
  --reranker local --python experiments/vivian-retrieval-lab/.venv/bin/python \
  --paid --allow-draft --repeats 2 --max-usd .50
```

Each run writes an exclusive timestamped directory under `results/`: metadata.json, observations.jsonl (incremental), results.json, questions.csv, REPORT.md. Use a unique `--out name` to name it. A provider error stops execution, preserves partial observations, sets nonzero exit status and labels the report incomplete. It never substitutes synthetic retrieval. `--limit-questions 1 --repeats 1` is a paid integration smoke check, not a benchmark. Snapshot/index corruption fails before querying.

Optional Cohere support: select `--reranker cohere`, provide `COHERE_API_KEY` and `LAB_COHERE_USD_PER_CALL` from your actual plan. It uses genuine `rerank-v3.5` and records billed units. Its price field is a configured estimate per call, not measured billing. No Cohere requests are needed for the local benchmark.

## Reviewed dataset and held-out policy

The evaluation cycle is complete. See [FINAL_REPORT.md](FINAL_REPORT.md), [HUMAN_REVIEW.md](HUMAN_REVIEW.md), [the final readable dataset](REVIEWED_DATASET.md) and [the frozen manifest](data/evaluation.frozen.v1.json). The original `data/questions.v1.json` is preserved unchanged; the authoritative agreed label revision is `data/questions.v2.json`. It records exact human primary judgments, the two subsequent grade restorations, confirmed answerability and 62 explicitly accepted AI-assisted additions. Controls and other negative judgments are not described as individually human-annotated.

All required decisions are resolved. Approval hashes were issued using the existing mechanism only after Alex explicitly confirmed the outstanding cases and additions. The original interactive review date was not supplied; record dates and source provenance are explicit. Pending-review and initial proposal artifacts remain for audit. Do not edit either immutable evaluated dataset in place; use a new revision for later corrections.

The 12 held-out questions ran once as the frozen six-arm evaluation, with two repetitions for timing (144 observations), after separate authorization for up to US$0.10 additional embedding/rewriting charges. The run is `results/heldout-reviewed-v2/`; it cost an estimated US$0.002762. Total paid experimentation is approximately US$0.01402882. Both reranker thresholds (0 and -3.7235450744628906) were predeclared before the first held-out request; neither was chosen or adjusted from test outcomes.

`run.mjs --split test` requires `--dataset data/questions.v2.json --freeze data/evaluation.frozen.v1.json`. It verifies label approvals, dataset/corpus hashes, source hashes, prompt, model revision, exact strategy list, question IDs, repetitions, output name and spending cap before inference. The already-used output directory is exclusive and prevents accidental overwrite/re-execution. A future evaluation needs a separately defined study/configuration and authorization; do not tune on these held-out outcomes.

Development metrics were re-scored offline from the preserved rankings; no development inference was repeated. `results/reviewed-dev-v2/REPORT.md` separates original draft scores, primary human grade changes and accepted additions.

## Methodology

Precision@k divides by k even if fewer results are returned. Recall@k divides by every positively labelled passage. Hit@k asks whether at least one positive occurs. MRR@k is reciprocal rank of the first positive or zero. nDCG uses gains `2^grade - 1` and discount `log2(rank+1)`, normalised by the ideal labelled top k. A partial grade (1) counts as binary relevant, but has less gain than grade 2. No-relevant-passage queries have undefined recall, hit, MRR and nDCG and are excluded from ordinary positive-query means. Their evidence retrieval and correct abstention are reported separately. Precision is also averaged only over answerable questions for a consistent population.

For grades `{a:2,b:1,c:2}` and ranking `[wrong,b,a]` at 3: precision=2/3, recall=2/3, hit=1, MRR=1/2. DCG=`1/log2(3)+3/log2(4)`; ideal DCG=`3+3/log2(3)+1/log2(4)`; nDCG is their ratio. Tests also cover perfect/missed/short/empty rankings, duplicates, zero positives and hand-computable quantiles.

Latency is end-to-end retrieval, with rewrite/embedding/retrieval/rerank durations separately recorded. p50/p95 use nearest rank. First local loading remains included and is separately visible. Installation/download happens before benchmarks. Repeats are timing observations, not independent relevance samples. Aggregates weight every repeated observation equally and include positive and negative queries in latency. Source hashes are stored because the experiment has not necessarily been committed when run. Store the run source with its results; hashes identify it but cannot reconstruct lost source.

Abstention thresholds are predeclared, **uncalibrated**: BM25 top score >=1; semantic/hybrid maximum returned cosine >=0.3; local reranker top logit >=0; Cohere top score >=0.5. Fusion scores are never interpreted as probabilities. Both irrelevant retrieval and final abstention are recorded; a pipeline can retrieve candidates and still reject evidence. Positive false abstention is reported too. Metrics rank raw retrieved candidates even when the abstention policy would reject them.

LLM rewrite uses a pinned snapshot, a versioned prompt captured in source hashes, and a mechanical identifier/number check with original-query fallback. Capitalised tokens are guarded conservatively. Negation and meaning still require inspection: mechanical checks do not prove preservation. Both proposed and actually used queries are stored. Rewriting latency and API usage are separate from retrieval. Embedding and reranking repeat independently per arm; no hidden cross-arm cache advantages.

## Sources and practical limits

- [Cross-encoder model card](https://huggingface.co/cross-encoder/ms-marco-MiniLM-L6-v2): English MS MARCO passage ranking, not trained specifically for Vivian. Model pinned to an immutable revision; CPU, batch 16, input truncation at 512 tokens. Very long query/passage pairs can lose evidence.
- [Cohere rerank API](https://docs.cohere.com/v2/reference/rerank): optional API route and score schema.
- [OpenAI embedding model](https://developers.openai.com/api/docs/models/text-embedding-3-small) and [rewrite model](https://developers.openai.com/api/docs/models/gpt-5.4-mini): estimated token prices checked 2026-12-05; also recorded in metadata.

Frozen corpus content can become outdated. Draft judgments, a small single-studio corpus, related dev/test templates, broad ambiguity, model nondeterminism, API drift and local CPU/network variability limit conclusions. Local package lock is platform-specific (the recorded run uses macOS ARM64/Python 3.14); use the lightweight requirement on incompatible platforms and record its new complete environment. Do not interpret historical answer benchmarks as causal evidence for these retrieval arms.

## Completed evidence and reproduction

The original all-arm baseline is `results/full-dev-baseline-v1/`; its files and original execution source remain preserved with `results/baselines.v1.sha256.json`. The canonical arm had a lab score-unit bug, documented in its ERRATA.md; its separately executed correction is `results/canonical-score-fix-dev-v1/`. The current comparison uses only corrected canonical observations and the original observations for the other five arms. All 96 canonical passage orders were unchanged. Source copies and checksums identify the code behind both versions.

`results/comparison.v1.json` and `results/comparison-questions.csv` combine the valid measurements with explicit source-run provenance. `RESULTS.md` explains the quality/cost/latency trade-offs. `results/verification.json` records the cumulative estimated API cost (US$0.01126682), approved cap, run completeness and zero held-out executions.

The new abstention thresholds are offline replay candidates, not changes to production or the default runner. Read `results/abstention-dev-analysis-v2/REPORT.md`; its CSV has the full development threshold sweep. The v1 diagnostic is retained with an erratum because its canonical scores inherited the original defect.

```sh
# Free checks: no API calls, no held-out retrieval.
node experiments/vivian-retrieval-lab/verify-results.mjs
node --test experiments/vivian-retrieval-lab/lab.test.mjs experiments/vivian-retrieval-lab/abstention.test.mjs
# Regenerate the human-readable review copies from current labels; approves nothing.
node experiments/vivian-retrieval-lab/export-review.mjs
# Replay thresholds into a NEW directory; originals are verified before analysis.
node experiments/vivian-retrieval-lab/analyze-abstention.mjs --canonical-run canonical-score-fix-dev-v1 --out abstention-dev-replay-new
```

REVIEW.md displays every question with its proposed 0/1/2 labels and full expected passage text. `review.csv` supports spreadsheet review; `CORPUS_REVIEW.md` contains all passages for checking missing positives. These exports are read-only review copies: send corrections by question ID or apply them to the JSON, then explicitly record human approval. Those v1 exports are historical. Human review and the explicitly authorized held-out evaluation are now complete; see the v2 dataset, HUMAN_REVIEW.md and FINAL_REPORT.md.

## GitHub experiment branch

This work is versioned on `experiment/vivian-retrieval-lab`, separately from `main`. The branch-specific `git.deploymentEnabled` entry in the root Vercel configuration prevents its pushes from triggering preview deployments; other branches retain their existing deployment settings. Do not merge or deploy this experiment without a separate request.

The committed dataset contains public studio passage embeddings, not model weights. Local API credentials, Python environments, downloaded model weights and caches are ignored. The generated benchmark results and archived execution source are intentionally included for review and reproducibility.

## Final deliverables and free verification

- `HUMAN_REVIEW.md`: exact primary corrections, subsequent confirmations, provenance, limitations and approval scope.
- `data/questions.v2.json`: versioned agreed labels; `questions.v1.json` and `questions.v2.pending.json` are preserved.
- `results/reviewed-dev-v2/`: offline original/human/addition label comparison, with JSON and per-question CSV.
- `data/evaluation.frozen.v1.json`: exact pre-test configuration, data/code/model/prompt hashes, thresholds and authorization.
- `results/heldout-reviewed-v2/`: 144 real held-out observations, JSON/JSONL, CSV, timings, costs and source report.
- `results/final-evaluation-v2/`: development/test comparison, both abstention alternatives, failures, metrics CSV and verification.
- `FINAL_REPORT.md` and `INTERVIEW_CASE_STUDY.md`: interpretation and product recommendation.

```sh
# No API calls and no retrieval:
node experiments/vivian-retrieval-lab/verify-final.mjs
node --test experiments/vivian-retrieval-lab/lab.test.mjs experiments/vivian-retrieval-lab/abstention.test.mjs experiments/vivian-retrieval-lab/human-review.test.mjs
```

`verify-results.mjs` and its original receipt cover the historical development runs only. `verify-final.mjs` checks the completed evaluation, including unchanged originals, reviewed approval hashes, pre-test freeze timing, real held-out coverage and cumulative spending. Scripts that create versioned review/freeze/run directories refuse to overwrite existing evidence. No further inference is needed to inspect the completed cycle.

See the [publication audit](../../PUBLICATION.md) for the standalone verifier and migration hashes.
