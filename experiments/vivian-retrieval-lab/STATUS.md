# Final phase outcomes

The evaluation cycle is complete on experiment/vivian-retrieval-lab. No merge or deployment is performed; production Vivian and its dependencies are unchanged.

1. Architecture audited against the real BM25, 256-dimensional embedding/cosine search and production fusion code. Corpus and vector snapshots are frozen.
2. All six arms executed: lexical, semantic, production hybrid, canonical RRF, hybrid/cross-encoder and guarded rewriting/hybrid/cross-encoder. Original results and the separately corrected canonical score-unit defect are preserved.
3. Alex Severino’s exact primary grades and subsequent confirmations are recorded. ambiguous-07/08 were explicitly restored to grade 2 and answerable; the exact-price question was confirmed unanswerable. The AI source-only audit considered all 5,580 question/passage pairs; Alex accepted 62 direct additions. Optional A05 and conditional C07/C08 were not applied. Controls/other negatives are not individually human-annotated.
4. Versioned final labels are in data/questions.v2.json, with reviewer identity, source provenance, dates, per-label origins and approval hashes. The original draft and pending review revision are unchanged. No required review issue remains.
5. The 576 preserved development observations were re-scored offline, isolating human-primary corrections from addition effects. No development API calls were repeated.
6. The configuration, corpus/dataset hashes, exact model/prompt/code versions and reranker thresholds 0 / -3.7235450744628906 were frozen before held-out inference. No configuration was tuned from test outcomes.
7. The authorized 12-question held-out evaluation completed across six arms with two timing repetitions: 144 observations, no provider errors. Held-out estimated API cost was US$0.002762; cumulative estimated experimentation was US$0.01402882, within US$0.10 additional / US$0.50 cumulative approval. Conservative cumulative reservations were US$0.32423336.
8. FINAL_REPORT.md, HUMAN_REVIEW.md, INTERVIEW_CASE_STUDY.md, reviewed dataset exports, machine-readable results, CSVs and actual question-level failures are complete. Free verification checks original hashes, approvals, freeze chronology, complete coverage and spending.

Held-out highlights: hybrid MRR@5=0.925; semantic Recall@5=0.825; reranking Recall@5=0.8417 with roughly twice hybrid median latency. The original reranker cutoff falsely refuses 30% of answerable test questions; the predeclared fitted alternative refuses 10%. Rewriting changes no effective query. Keep production hybrid unchanged; no statistical significance or enterprise-scale generalisation is claimed from 12 partly correlated test questions.

Validation passed: all 22 tests, lint, TypeScript, original-result checksums, reviewed approval hashes, frozen source/data hashes and held-out coverage/cost verification.
