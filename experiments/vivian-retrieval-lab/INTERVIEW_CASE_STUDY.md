# Vivian Retrieval Lab — interview case study

## Problem and responsibility

Vivian is a fine-art-printing assistant. I built an isolated retrieval lab to test whether more complex search stages improved evidence quality enough to justify their latency and cost. Production was left unchanged; the work lived on an experiment branch with deployment disabled.

## Approach

I first audited the real implementation: BM25, 256-dimensional text-embedding-3-small vectors, exact cosine search and production’s non-canonical RRF admission rules. I froze 93 studio passages and compared lexical, semantic, production hybrid, canonical RRF, hybrid plus a pinned local cross-encoder, and guarded LLM rewriting plus reranking. The benchmark had 60 source-grounded questions, six categories and a 48/12 development/test split.

I unit-tested precision, recall, MRR, nDCG and negative-query handling. I preserved raw rankings, full passages, per-stage timings, model usage and source hashes. An early canonical score-unit bug was corrected in a separate run after preserving the original evidence.

## Human validation and independence

Alex Severino reviewed primary source evidence independently of retrieval rankings. I recorded his exact grades and history, audited all 93 passages for missing evidence, and applied only his explicitly accepted 62 additions. Two grade-zero/answerability inconsistencies were resolved with Alex, not silently overridden. Controls and remaining negatives were clearly described as AI-assessed rather than exhaustive human annotations.

I re-scored existing development observations without new inference, isolating primary human grade effects from the effect of added relevant passages. Before seeing held-out retrieval, I froze code/data/model/prompt hashes and both reranker cutoffs: 0 and the previously development-fitted -3.723545. The 12 held-out questions then ran across all six arms with two timing repetitions; no configuration was tuned from those outcomes.

## Results and decision

On reviewed held-out labels, hybrid MRR@5 was 0.925 versus semantic 0.900. Semantic had higher Recall@5 than hybrid (0.825 versus 0.783), while reranking raised recall to 0.842 and nDCG@5 to 0.881 versus hybrid 0.868. Reranking roughly doubled median latency (336ms versus 175ms). Its original cutoff refused 30% of answerable questions; the predeclared fitted alternative refused 10%. Both rejected the two negative test questions, but one negative had no candidates and the sample was too small for a calibration claim.

Rewriting changed no effective query and increased median latency to about 1.52 seconds. The held-out API cost was about US$0.00276; total paid experimentation was about US$0.01403, excluding local compute. I recommended keeping production hybrid, avoiding this rewriting stage, and treating reranking/calibration as a separate development decision rather than promoting it automatically.

## What I would say about limitations

The test has only 12 partly correlated questions, two negative intents and one small studio corpus. Repeats measure timing variation, not independent relevance samples. Labels mix direct human primary judgments with accepted AI-assisted additions. The work does not establish statistical significance, enterprise-scale performance or generated-answer correctness. The main lesson is to validate evidence labels, preserve failure history and measure false refusal as well as ranking quality before making a product decision.
