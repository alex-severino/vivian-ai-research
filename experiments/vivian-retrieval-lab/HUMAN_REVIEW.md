# Human review and final label decisions

**All required label decisions are resolved.** Reviewer: **Alex Severino**. Record date: **2026-12-05**. The date of the earlier separate interactive review was not supplied; this date records receipt of the judgments and confirmations.

The separate interactive review used source passages or extracts rather than retrieval rankings. The AI missing-evidence audit also used corpus content independently of retrieval rankings. Held-out retrieval was not executed during either review.

The original [draft dataset](data/questions.v1.json), the [pending revision](data/questions.v2.pending.json) and every original benchmark result are preserved. The final reviewed revision is [questions.v2.json](data/questions.v2.json), SHA-256 `1fbea3f3b416f89fb0c97c82783d5c33f60e66da03322cf7dfe15fd0fffa051a`.

Provenance: [supplied judgments](human-review/alex-severino-instructions.v1.txt) (file SHA-256 `b6e02e23dd307fceabca1a67cb7b02ffea485c1de3024dccb14aad3138bdfbc0`) and [explicit follow-up confirmations](human-review/alex-confirmations.v1.json) (canonical JSON SHA-256 `1f7d14585e79aa5b5e5587d09925a6f388cad33458de45e587d9457782ab5355`).

## Initial passage-level human corrections

The two initial grade-zero decisions are historical and were explicitly superseded in the follow-up. Every other initial correction below remains in force.

| Question | Exact passage ID | Draft grade | Initial human grade | Final grade |
|---|---|---:|---:|---:|
| paraphrase-04 | `gc-sample-packs#intro` | 2 | 1 | 1 |
| paraphrase-05 | `gc-proof-printing-strip#intro` | 2 | 1 | 1 |
| paraphrase-07 | `gc-preparing-your-files#flatten-the-image` | 2 | 1 | 1 |
| ambiguous-02 | `gc-ai-preflight-documentation#the-local-check` | 2 | 1 | 1 |
| ambiguous-02 | `gc-ai-preflight-documentation#optional-ai` | 2 | 1 | 1 |
| ambiguous-03 | `gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution` | 2 | 1 | 1 |
| ambiguous-04 | `gc-preparing-your-files#raster-file-export` | 2 | 1 | 1 |
| ambiguous-05 | `gc-preparing-your-files#borders` | 2 | 1 | 1 |
| ambiguous-06 | `gc-fine-art-papers#photo-rag` | 2 | 1 | 1 |
| ambiguous-06 | `gc-fine-art-papers#german-etching` | 2 | 1 | 1 |
| ambiguous-06 | `gc-fine-art-papers#bamboo` | 2 | 1 | 1 |
| ambiguous-07 | `gc-ai-preflight-documentation#useful-questions-grounded-answers` | 2 | 0 | 2 |
| ambiguous-08 | `gc-ai-preflight-documentation#your-report` | 2 | 0 | 2 |
| identifiers-10 | `gc-ai-preflight-documentation#your-studio-message` | 2 | 1 | 1 |

All other displayed positive primary grades were accepted as proposed. The final revision therefore has 12 effective primary-grade changes from the original draft; the two restored passages finish at their original grade 2. Each restored question retains its initial grade-zero history.

## Resolved answerability decisions

- ambiguous-07: Alex explicitly restored its primary passage to grade 2 and marked the question answerable.
- ambiguous-08: Alex explicitly restored its primary passage to grade 2 and marked the question answerable.
- unanswerable-01: Alex confirmed unanswerability after the source-only audit found no exact A2 Photo Rag price. The only two price-related passages say the studio confirms the price; neither provides an amount.
- Other explicit unanswerability judgments remain: unanswerable-02, unanswerable-03, unanswerable-04, unanswerable-05, unanswerable-06, unanswerable-07, unanswerable-08, unanswerable-09, unanswerable-10.

## Missing-relevant-evidence audit and acceptance

The AI assistant read all 93 frozen passages against all 60 questions and constructed a 5,580-pair audit matrix. It proposed 62 direct additions, six optional shared-property additions and two conditional alternatives. Alex explicitly approved the 62 direct additions (A01–A31 excluding A05). A05 was not included in that approval and is not applied. C07/C08 are not applied because the primary passages were restored.

The approved set includes FineArt Pearl for ambiguous-06, four additional sample-pack passages for paraphrase-04, and the sustainability introduction for multi_passage-10. Exact question/passage IDs, grades and rationale are preserved in the [audit](human-review/corpus-audit.v1.json) and [addition CSV](human-review/proposed-additions.v1.csv). Final applied additions are listed in the reviewed dataset.

**Annotation scope:** primary positive judgments are human-reviewed; the additional 62 labels are AI-assisted proposals explicitly accepted by Alex. Original irrelevant controls and the rest of the AI grade-zero matrix were not individually human-reviewed. This is not exhaustive independent human annotation. Human approval of the agreed evaluation label set does not change that provenance.

## Approval and authorization

The existing approval mechanism was invoked only after the explicit follow-up decisions. All 60 questions have consistent answerability, relevantPassageIds, relevance grades, expected excerpts and approval content hashes. There are no outstanding binary answerability decisions or required addition approvals.

Alex separately authorized sending the 12 held-out questions to OpenAI for embeddings and query rewriting, with up to US$0.10 additional estimated charges and US$0.50 cumulative spending. Local reranking adds no paid service call. The exact configuration and thresholds were frozen before held-out execution; no configuration is chosen from held-out outcomes.

Residual uncertainty remains about completeness/quality of the AI-assisted negative audit and related/duplicated question templates. These are benchmark limitations rather than unresolved approval requests.
