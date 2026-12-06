# Vivian AI Research

Three completed experiments on retrieval, claim verification and bounded orchestration for an evidence-grounded assistant. Each lab includes its benchmark, review records, frozen results, archived execution source and limitations.

| Experiment | Research question | Evidence and reproduction |
| --- | --- | --- |
| Retrieval Lab | Which search and reranking strategies find the required evidence, and what do they cost in latency and false abstentions? | [Method and reproduction](experiments/vivian-retrieval-lab/README.md) · [Architecture](experiments/vivian-retrieval-lab/ARCHITECTURE.md) · [Final report](experiments/vivian-retrieval-lab/FINAL_REPORT.md) |
| Claim Verification Lab | Can citation checks, local natural language inference and model-based verification identify unsupported claims? What useful information can filtering remove? | [Method and reproduction](experiments/vivian-claim-verification-lab/README.md) · [Architecture](experiments/vivian-claim-verification-lab/ARCHITECTURE.md) · [Final report](experiments/vivian-claim-verification-lab/FINAL_REPORT.md) |
| Agentic Orchestration Lab | When do deterministic or model-driven research steps justify their additional cost? | [Reproduction](experiments/vivian-agentic-orchestration-lab/README.md) · [Method](experiments/vivian-agentic-orchestration-lab/EVALUATION_PROTOCOL.md) · [Architecture](experiments/vivian-agentic-orchestration-lab/ARCHITECTURE.md) · [Final report](experiments/vivian-agentic-orchestration-lab/FINAL_REPORT.md) |

## Verify locally

Use Node.js 24 or later. The offline checks use the standard library and the committed fixtures.

```sh
npm test
npm run verify
```

The test suite exercises retrieval, provenance, scoring and orchestration controls. The verifiers check file digests, reproduce metrics from saved observations and check review, freeze and spending records. The experiments use small, reviewed benchmarks. Their reports distinguish offline controls, observed model runs and limitations.

Optional inference requires the environments described in the individual labs. Historical approval receipts document the recorded runs. New paid runs require fresh authorization, credentials and a new output directory.

See the [publication audit](PUBLICATION.md) for source commits, redactions, dependency scope and third-party rights.
