# Portfolio evidence for the Digitangels case study

These statements are supported by saved experimental artifacts. They describe an isolated lab, not production adoption, customer impact, business ROI, a trained agent or enterprise-scale validation. Do not convert constructed-example rates into a claim about real Vivian traffic.

| Permitted numerical statement | Evidence | Necessary qualification |
|---|---|---|
| Evaluated 56 atomic claim/evidence examples: 44 development, 12 held-out, 14 source families, using a frozen 93-passage corpus. | data/benchmark.v2.json; data/manifest.v1.json | Authored perturbations, reviewed by one human; only three families in test. |
| 35 of 52 valid-citation examples were unsupported semantically. | results/final-v2/results.json → validityGap | Deliberately constructed benchmark composition, not a production failure rate. |
| Held-out LLM accuracy was 11/12 (91.7%), macro-F1 0.896; local NLI accuracy was 6/12 (50%), macro-F1 0.500. | results/final-v2/results.json → summary.test | Tiny, correlated set; neither significance nor generalisation established. |
| Both semantic verifiers accepted 0/7 unsupported test claims; NLI rejected 4/5 supported claims and the LLM 0/5. | summary.test perClass / confusion / falseAcceptanceOfUnsupported | High rejection can hide usefulness loss; seven negatives are insufficient for a safety claim. |
| Held-out median local NLI latency was about 44ms, versus about 1,253ms for the LLM. | summary.test latencyMs | Single sample per example; local cold startup included in tail; CPU and API/network workloads differ. |
| The real generated-answer LLM pipeline removed two unsupported units but also lost nine of 24 supported extracted units. | results/final-v2/results.json → pipeline.llm; pipeline-units.csv | Six lab-generated stress answers; unit-level available-evidence references; routing/extraction/sentence deletion also affect loss. |
| Eight separate extraction fixtures had 22 reference atoms, 18 extracted units and 11 exact-wording matches. | results/final-v2/results.json → extraction | Wording agreement is not semantic extraction accuracy or complete claim coverage. |
| Project 2 API cost was an estimated US$0.07818825 across 102 completed calls. | results/api-ledger.jsonl; final costs | Standard full-input estimates, not an invoice; includes extraction/generation, excludes local hardware. |
| No production implementation, merge or deployment was performed. | branch diff from 64e41d2; vercel.json branch deployment rule | Experimental workflow only; existing main deployment behaviour preserved. |

Do not claim “hallucinations eliminated,” “production accuracy 92%,” “100% safe,” “trained a verification agent,” a statistically proven improvement, customer savings, or enterprise-scale performance. The experiment measured evidence support and trade-offs in a small controlled dataset.

## Architecture

```mermaid
flowchart LR
  A[Actual lab answer and evidence] --> B[Extract factual units]
  B --> C[Validate citation provenance]
  C --> D[Local NLI or structured LLM]
  D --> E[Accept or flag each unit]
  E --> F[Keep original sentence spans or abstain]
  G[Human-approved references] --> H[Separate offline evaluation]
  D --> H
  F --> H
```

Source: ARCHITECTURE.md and the preserved implementation. The flow is an inference orchestration pipeline; pretrained model weights are not trained here.

## Visualization-ready artifacts

`results/final-v2/portfolio-data.json` contains:

- `classification`: split/model accuracy, macro-F1, false acceptance/rejection and p50/p95.
- `confusions`: reference/prediction/count rows suitable for heatmaps.
- `validityGap`: citation-validity by semantic-reference counts.
- `pipeline`: supported/unsupported units retained and lost, including collateral loss and abstention.
- `extraction`: counts and exact-wording agreement proxies with per-case values.
- `costs`: paid request counts and estimated cost by verification/extraction/generation.

The stable-ID prediction CSV and pipeline-unit CSV allow filtering and independent checks. Read HUMAN_REVIEW.md for provenance and FINAL_REPORT.md for limitations before publishing any numerical claim.
