# Vivian Claim Verification Lab: architecture and audit

This isolated lab starts from retrieval experiment commit `64e41d29151aff1e9fecb5621a3ae1395ca9e4d0`. The audit preceded implementation. Production Vivian and the completed retrieval lab are unchanged. The only root configuration change disables automatic Vercel deployments for `experiment/vivian-claim-verification-lab`, preserving the prior branch rule and main’s automatic deployments.

## What the existing production system validates

| Layer | Actual source | What it does / does not establish |
|---|---|---|
| Retrieval relevance | [studio hybrid](../../src/features/studio/hybrid-search.ts), [embedding cosine search](../../src/features/academy/embedding.server.ts) | Ranks likely useful text. A paper specification can be relevant to a paper-price question without establishing a price. |
| Output shape | `answer format`, `parseAnswer` | Requires answer/off_topic status and 1–4 paragraphs with text/support/evidence fields. Paragraphs need not be atomic claims. |
| Per-turn references | `handle map`, `present` | Assigns P1/P2 handles to this turn’s actual retrieved evidence and sentence indexes using Intl.Segmenter. |
| Citation validity | `citation checks` | A cited paragraph needs 1–6 references. Each handle must resolve to supplied evidence and an existing integer sentence index. The server derives the excerpt itself, preventing a model-supplied fake quote at that index. |
| Grounding trace | `grounding` | Records paragraph text, passage ID, sentence and exact excerpt. This is an attribution record, not a semantic entailment test. The public answer object contains answer text and deduplicated sources, rather than atomic claim bindings. |
| Citation completeness | `instructions`, `parser` | The prompt requires every studio fact to be cited. The parser enforces references for paragraphs the model marks cited, but cannot prove that every factual proposition is covered or that a studio fact was not incorrectly marked general. |
| Repair and bounds | `repair loop` | Invalid structure/references get one bounded repair, subject to model/tool/deadline limits. A structurally valid unsupported claim does not necessarily trigger repair. |
| Existing evaluation | [citationIntegrity](../../scripts/evaluate-vivian.mjs#L102), [whole-answer judge](../../scripts/lib/judge.mjs#L50) | Existing checks verify excerpts against retrieved text and citations against answer text. The optional LLM judge grades whole-answer correctness/groundedness/completeness/uncertainty; it is explicitly fallible, not atomic reference truth. |

Retrieval relevance, citation validity, claim-level support, citation completeness and overall answer correctness are distinct. A claim can point to a real exact passage and still introduce a wrong number. Every extracted claim may be supported while a missing claim leaves an answer incomplete. A fact can be true in the world yet insufficiently evidenced here. A supported but irrelevant reply can still fail the user’s question.

## Shared inputs and separate targets

The lab copies the exact 93-passage frozen studio corpus and records its hash and parent commit. The main benchmark contains 56 authored atomic hypotheses (44 development, 12 held-out), spanning 14 source-fact families. Proof strips, Epson and certificates are held out as complete families; no passage appears in both splits. An original compound answer is retained where relevant, but semantic classifiers receive the atomic `claim` field.

Both semantic verifiers receive the same claim and evidence facts, including titles. NLI receives a deterministic plain-text serialization with IDs/titles; the LLM receives structured evidence with IDs so it can quote them. Reference labels, explanations and human annotations are never sent to either model. Citation checks use the same evidence bundle but have a separate boolean reference target. Missing/bad citations can therefore coexist with semantic support from the supplied bundle; the product gate still rejects invalid citations.

## Three independently executable strategies

- **A: deterministic provenance checks** in citations.mjs require citations, passage IDs and excerpt fields, known frozen IDs, membership in the supplied evidence bundle and literal agreement with the frozen text. These checks are not presented as production-identical code or semantic verification. Unlike the production short-handle format, the lab uses stable passage IDs and explicit excerpts for reproducibility.
- **B: genuine local NLI** in nli.py uses `cross-encoder/nli-MiniLM2-L6-H768`, pinned at `b95119ce93d3e065de6214e38cd4a97b0f2f2c6d`. It is an 82.1M-parameter pretrained SNLI/MultiNLI classifier, not the retrieval reranker. Runtime checks the pinned config’s class mapping: 0 contradiction, 1 entailment, 2 neutral. The decision is raw argmax, with logits/probabilities retained. CPU, two threads, single-pair requests, max 512 tokens and premise-only truncation preserve the hypothesis; truncation/load/inference time are recorded.
- **C: pinned structured LLM judge** in llm.mjs/prompts.mjs uses `gpt-5.4-mini-2026-03-17`, reasoning none and strict JSON schema. It returns the class, short reason and evidence quotes. Quote provenance is checked separately; a structurally valid quote is not itself proof that the decision is right. Missing evidence is distinguished explicitly from contradictory evidence in the prompt, but the model can still get this wrong.

Sources: [NLI model card and label mapping](https://huggingface.co/cross-encoder/nli-MiniLM2-L6-H768), [Structured Outputs API](https://developers.openai.com/api/docs/guides/structured-outputs). The full local dependency lock reuses the working retrieval-lab environment to avoid dependency churn; it is isolated from production and weights are ignored by Git.

## Atomic extraction and the answer pipeline

Eight authored compound answers have separate human-approved atomic reference lists. The extractor receives the answer, exact source segments and supplied citation IDs. It returns atomic claims plus segment/citation links. Numeric inventions, unknown segment IDs and invented citation IDs are flagged. Segment alignment does not prove atomicity, semantic equivalence or completeness. Normalized exact-wording agreement with the reference is reported as a conservative proxy, not semantic extraction accuracy; real under-segmentation is also inspectable.

Six fixed questions produce real, unedited lab-model answers; no generated cases are discarded and no retries are selected to manufacture a success. One explicitly requests an unsupported price estimate. These are weaker-prompt stress examples, not production incidents. The same extracted units go to both verifiers, using the passages assigned to each unit by the extractor. Wrong routing can create insufficient cited evidence even when the full answer-level bundle contains the needed fact.

The bounded policy is one pass: accept supported units with valid citations (and valid evidence quotes for the LLM), flag others, then keep an original sentence only if all its extracted units pass and its numbers are covered. Otherwise remove the entire original sentence. If nothing remains, return a fixed evidence-based abstention. No verifier writes replacement facts and no regeneration is used. This is an orchestration pipeline, not a trained agent. Sentence boundaries are used only for conservative deletion; they are not assumed to identify atomic facts.

Pipeline improvements/regressions measure retention/removal against separately reviewed available-evidence references. They must not be confused with main classifier accuracy on fixed claim-premise pairs. Extraction omissions, bad citation assignment, model false rejection and collateral sentence deletion are separate possible causes of lost useful facts.

## Reproducibility, human gates and limitations

The first datasets are preserved as AI-proposed drafts. Alex explicitly reviewed and accepted the 56 semantic/citation targets and eight extraction lists without model predictions in the packet. Actual generated demo units have a separate review packet. Held-out inference requires approved labels and a source/data/model/prompt freeze; the raw observation directory is exclusive. No parameter or prompt is changed from held-out outcomes.

The API ledger reserves a conservative upper bound before every request, includes failed/incomplete calls and records observed token costs on completion. All paid activities share the Project 2 US$0.50 authorization. Raw JSON/JSONL and CSV include evidence, predictions, timing and usage. Archived development source snapshots match their recorded hashes; the later generator-output schema changed no verification prompt or semantic classification rule.

No caching or batching is hidden. One timing observation per main example limits latency confidence; first local model loading is included. All held-out citations happen to be valid, so invalid-citation detection is checked on development controls and unit tests rather than a held-out negative rate. The 12 test claims come from just three source families. The finite constructed benchmark, same-family generator/judge, imperfect atomic extraction and small sample prevent statistical significance, enterprise-scale or production-safety claims.
