# Development results re-scored after human review

The exact same 576 saved development observations are scored three ways: original draft labels; recorded primary human corrections plus subsequent confirmations; then those labels plus the 62 explicitly approved AI-assisted additions. Corrected canonical observations are used consistently in every stage. No inference was repeated.

Reviewed dataset hash: `1fbea3f3b416f89fb0c97c82783d5c33f60e66da03322cf7dfe15fd0fffa051a`. All 48 development questions remain in every stage. Two initially zeroed ambiguous passages were explicitly restored to grade 2 by Alex; the price question was confirmed unanswerable. Therefore primary human grade changes leave binary relevance/answerability unchanged; their direct effect is on graded nDCG.

| Strategy | Draft nDCG@5 | Human-primary nDCG@5 | Reviewed nDCG@5 | Human-primary delta | Addition delta | Draft Recall@5 | Reviewed Recall@5 | Reviewed Precision@5 | Reviewed MRR@5 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| lexical | 0.7110 | 0.7033 | 0.7143 | -0.0077 | 0.0111 | 0.7688 | 0.7267 | 0.3100 | 0.7958 |
| semantic | 0.7911 | 0.7688 | 0.7734 | -0.0223 | 0.0046 | 0.8417 | 0.7637 | 0.3450 | 0.8675 |
| hybrid | 0.7986 | 0.7878 | 0.7877 | -0.0108 | -0.0001 | 0.8229 | 0.7767 | 0.3350 | 0.8583 |
| hybrid-canonical | 0.7854 | 0.7746 | 0.7761 | -0.0108 | 0.0016 | 0.8229 | 0.7817 | 0.3400 | 0.8508 |
| rerank | 0.7752 | 0.7615 | 0.7833 | -0.0137 | 0.0218 | 0.8167 | 0.7919 | 0.3550 | 0.8738 |
| rewrite-rerank | 0.7752 | 0.7615 | 0.7833 | -0.0137 | 0.0218 | 0.8167 | 0.7919 | 0.3550 | 0.8738 |

## Interpretation

These changes are caused by label changes, not a different retriever. Adding alternative/redundant relevant passages can improve precision, first-hit rank and nDCG, while increasing the total relevant-passage denominator and lowering recall. A lower reviewed recall is not itself evidence of a retrieval regression. The human-primary column isolates accepted grade corrections from the separate addition effect.

Full metrics at k=1,3,5,8, category summaries and per-question values are in comparison.json and questions.csv. Stored latency and cost values refer to the original inference, not this free offline re-score. No abstention threshold is re-fitted using the revised labels; thresholds 0 and -3.7235450744628906 remain the previously declared alternatives for reranking.

Primary evidence is human-reviewed, accepted additions are explicitly AI-assisted, and original irrelevant controls/negative matrix entries are not individually human-reviewed. This is not exhaustive independent human annotation.
