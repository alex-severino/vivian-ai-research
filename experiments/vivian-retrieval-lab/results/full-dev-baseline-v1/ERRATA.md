# Preserved baseline: canonical RRF score-unit defect

This run remains unchanged, including its JSON, CSV, report and raw observations. Exact-byte checksums and the original execution source are recorded in ../baselines.v1.sha256.json.

The hybrid-canonical arm originally carried BM25 in the score field for passages admitted only from the lexical list. Its abstention logic then compared those values with a cosine threshold. Values above 1 in that arm are BM25 scores, not cosine. The original canonical abstention percentages and threshold sweep are therefore invalid. Canonical ranking uses fusedScore independently, so this defect need not change ordering; the correction run explicitly checks for ranking differences.

The isolated lab implementation now stores real cosine in score and BM25 separately in lexicalScore for every union candidate. A regression test covers lexical-only candidates below the semantic threshold. The correction is measured separately in ../canonical-score-fix-dev-v1/, with a new source hash. No production source or other benchmark arm was modified.

Do not use the canonical abstention figures from this original report or the first abstention analysis for decisions. Use ../../RESULTS.md and ../abstention-dev-analysis-v2/REPORT.md, which identify the correction run explicitly. Human relevance review is still required.
