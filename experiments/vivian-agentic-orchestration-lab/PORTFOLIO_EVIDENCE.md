# Portfolio evidence — Vivian Agentic Research Lab

Use these statements only with their qualifications. This is an isolated AI-assisted experiment, not a production release, a trained agent, enterprise validation or measured customer impact.

| Supported statement | Saved evidence | Required qualification |
|---|---|---|
| Implemented four orchestration approaches over one shared tool/state/budget boundary. | engine.mjs; registry.mjs; ARCHITECTURE.md | Prototype; shared BM25 setting, not all production semantic retrieval. |
| Used 187 records: 93 Studio, 90 scientific, four public synthetic project passages. | Frozen corpus hash; science-corpus.v1.json; project-corpus.v1.json | Five selected CC-BY methodological papers; not a systematic review or proprietary Elsevier corpus. |
| Reviewed 32 reference questions, with 24 development and eight held-out. | benchmark.v2.json; approval receipt | AI-proposed labels accepted by one human; paired families and source overlap. |
| Preserved 152 actual engine observations: 96 original development, 12 diagnostics, 32 test, 12 repeats. | results/final-v1/results.json | Versioned cohorts are separate; repeats are not independent new questions. |
| All four arms scored 5/8 on the frozen strict held-out rubric. | final results → runs / denominators | Fallible same-family model scorer had clear artifacts; **do not call this equal true quality or 62.5% production accuracy**. |
| Held-out median was 1.58s RAG, 1.66s workflow, 3.53s agent, 2.85s hybrid. | held-out summary latencyMs | Eight observations each; p95 is the maximum; local corpus/API/network conditions. |
| Agent used 3 model requests versus RAG's 1, at about 2.32× engine inference cost. | held-out modelRequests and estimatedUsd | Engine only; separate scorer excluded, full experiment ledger includes it. |
| Hybrid falsely abstained/clarified on 2/7 answerable test questions. | held-out denominators and traces | Heuristic/planner failure; no broad production refusal-rate claim. |
| Three optional verification audits were clear; one selected case was inapplicable. | verification-policy-v1/results.json | No flagged actual case, so no empirical benefit of flag versus abstain was established. |
| Total API usage was estimated US$0.72279525 across 358 requests, below US$4 cap. | api-ledger.jsonl; final costs | 358 completions include eight incomplete statuses; usage estimates, not an invoice; local compute excluded. |
| Production and prior experiments were preserved; no merge/deployment. | branch diff from 69291aa; Vercel branch rule | Shared-engine migration is a proposal only. |

## Architecture evidence

```mermaid
flowchart LR
  C[Consumer permissions and output adapter] --> E[Shared bounded research engine]
  E --> R[Typed registry and validation]
  R --> S[Studio / scientific / project retrieval]
  R --> A[Deterministic calculator]
  S --> P[Run state and passage provenance]
  A --> P
  P --> D[Model decision or application workflow]
  D --> E
  P --> F[Referenced answer and citation validation]
  F --> V[Optional reviewable verification]
  E --> T[Structured timing / cost / errors / stopping trace]
  F --> Q[Separate fallible reference-rubric evaluation]
```

The feedback loop is bounded orchestration over pretrained models, not a newly trained agent. Tool permissions and budgets are enforced by the application, independently of model plans.

## Visualization-ready data and reproducibility

`results/final-v1/portfolio-data.json` contains per-arm held-out metrics with denominators, original development metrics, reliability, qualified repeat comparisons, verification-policy results and complete spending. `comparison.csv` contains 152 observations and separates engine from scorer cost. `representative-traces.json` and `TRACES.md` show actual simple lookup, iterative success/non-repeat, unanswerable, false-refusal and synthetic conflict examples. The original JSONL retains all unsuccessful cases.

Do not claim a statistically significant improvement, universal agent superiority, hallucination elimination, production accuracy, scientific/clinical validation, customer savings, access to Elsevier proprietary data, or an enterprise SLA. The most defensible product narrative is that the experiment exposed orchestration overhead **and evaluator limitations**, supporting a restrained migration decision.
