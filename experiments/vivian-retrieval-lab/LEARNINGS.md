# Learning Vivian retrieval through the lab

This guide describes the real implementation. Numerical performance conclusions belong in reports from completed executions; a test fixture or a plausible-looking score is not a benchmark result.

## BM25: word evidence

BM25 rewards query terms that occur in a passage, giving rare terms more weight and limiting how much repeated words can dominate. Document length matters: a long document should not win simply because it contains more words. Vivian's implementation searches title, aliases and text, normalises accents and colour/color, removes stop words and lightly stems plurals.

Technically, it sums `IDF(t) * tf*(k1+1)/(tf+k1*(1-b+b*length/averageLength))`, with k1=1.2 and b=0.75. Its IDF is `ln(1+(N-df+0.5)/(df+0.5))`. The lexical arm calls the existing function. It is a good candidate for exact paper names and specifications, but a paraphrase with different vocabulary can be missed. BM25 numbers are not probabilities and should not be compared directly to cosine values.

## Embeddings: meaning represented as numbers

An embedding maps text into a vector so related meanings can be nearby. Vivian embeds passage title, aliases and text using OpenAI text-embedding-3-small, requesting 256 dimensions. Passage vectors are stored in the frozen index; a real user question still needs its own embedding API call.

The semantic arm reuses that model, index and production cosine calculation. Replacing a query vector with the vector of a known relevant passage would leak the answer and produce invalid evidence. The adapter parity unit test uses a passage vector only to test wiring, and explicitly does not enter benchmark reports.

## Cosine similarity: angle rather than length

Cosine is `dot(query, passage)/(norm(query)*norm(passage))`. A score of 1 means the same direction, 0 means perpendicular, and -1 means opposite. It measures representation similarity, not factual support or confidence that a question is answerable.

Vivian normalises passage vectors at index initialisation and the query on search. Studio defaults use 0.3; Academy defaults use 0.35. The frozen studio experiment uses 0.3 without environmental overrides. A question asking for an unpublished price can resemble a paper description and cross the cutoff even though no passage answers the price question.

## Bi-encoders versus cross-encoders

With a bi-encoder, question and passage are encoded separately; precomputing passages makes search cheap. A cross-encoder processes each question/passage pair together, allowing words in the question to attend to words in the passage. This can distinguish a passage that merely mentions a printer from one that gives its requested dimensions.

The local arm uses the genuine MS MARCO MiniLM-L6-v2 cross-encoder, with a pinned model commit. It reranks at most 23 hybrid candidates on CPU, batch size 16 and maximum input length 512 tokens. It does not generate answers. Its logits can be negative and are not cosine similarities or calibrated probabilities. It cannot recover a relevant passage excluded from its candidate pool. MS MARCO English web questions also differ from fine art printing questions, so success is an empirical question.

## Reciprocal Rank Fusion: agree on ranks, not incomparable scores

Canonical RRF gives a passage `1/(60+rank)` from each list containing it, then sums contributions. A passage ranked first in both lists gets `2/61`; one ranked first in only one gets `1/61`. This avoids adding raw BM25 and cosine scores, which have unrelated scales.

Vivian's actual implementation limits semantic candidates to 20 above cutoff and appends up to 3 lexical matches. It assigns the semantic rank contribution according to positions in that admitted list, including appended lexical candidates, and considers lexical ranks only in the first 20. It is not canonical union RRF. The lab preserves this exact algorithm and offers canonical RRF as a separately named ablation. See ARCHITECTURE.md for why the comparison also changes candidate selection.

## Query rewriting: a search-oriented question

A rewrite may turn conversational wording into useful retrieval terms. It adds a model request, latency, cost and another potential failure. For example, a question asking whether changing a 72 PPI label to 300 PPI restores detail must not become instructions to resample the image.

The rewriting arm asks a pinned LLM to preserve exact numbers, identifiers, negation, constraints and intent, then performs the same hybrid search and cross-encoder reranking. It stores original, proposed and used query, fallback status and separate rewrite usage/timing. A mechanical number/capitalised-token guard falls back to the original if protected tokens disappear. This is conservative and can reject useful rewrites; it also cannot detect every meaning change. Inspect real rewrites before trusting quality gains.

## Precision, recall and hit rate: different questions

Precision@k asks how much of the displayed evidence is relevant. Recall@k asks how much of the labelled relevant evidence was found. Hit Rate@k asks whether anything relevant was found at all. The lab treats grades 1 and 2 as relevant for these binary metrics and always divides precision by k, including empty output slots.

For Vivian's four-paper question, finding only Photo Rag may yield a hit but low recall. Returning many vaguely related pages can increase recall while lowering precision. This explains why increasing top-k alone is not a fair architecture improvement: every strategy must be evaluated at the same k values (1, 3, 5, 8).

## MRR and nDCG: order and graded usefulness

MRR@k rewards the first relevant passage: rank 1 gives 1; rank 2 gives 1/2; no relevant passage in top k gives 0. Mean MRR averages over answerable queries. It does not reward finding the second required passage, so it cannot alone evaluate list/comparison questions.

nDCG rewards multiple useful passages in good positions. Gain is `2^grade-1`, so a highly relevant passage (2) gains 3 while a partial one (1) gains 1. Discount is `log2(rank+1)`. Divide actual discounted gain by the ideal ordering of all labelled passages to normalise to [0,1]. For labels a=2, b=1, c=2 and ranking [wrong,b,a] at k=3: P=2/3, R=2/3, hit=1, MRR=1/2; nDCG=`(1/log2(3)+3/2)/(3+3/log2(3)+1/2)`. This exact calculation is unit-tested.

## Golden datasets and relevance labelling

A golden dataset is a maintained collection of questions and independently checked expected evidence. It is not golden merely because a filename says so. Vivian's existing golden set chiefly evaluates answers, tool choices and citations. This lab adds a separate versioned retrieval dataset with six balanced categories.

Draft labels use 0 irrelevant, 1 partially relevant and 2 highly relevant. Stable passage IDs point to the frozen content and whole-snapshot hash. A price question can be unanswerable even when a paper description is semantically close. Human review must find missing alternative positives, challenge ambiguous wording and correct expected excerpts. Until then, an unlisted passage scoring zero can unfairly penalise a correct retrieval. Human approval is recorded with reviewer, timestamp and a hash; the agent does not approve its own work.

## Development and held-out questions

Development data is where we inspect failures and choose a configuration. Held-out test data is for an independent check after those decisions are frozen. Adjusting thresholds after seeing test errors turns the test into more development data.

The lab has 48 development and 12 held-out questions, stratified by category. No held-out benchmark is run by default, and test execution refuses draft labels. The small split and overlapping entities/templates mean leakage is still possible; a later stronger benchmark should hold out whole intents or entities and include independently written questions. Reviewers can inspect test labels for correctness, but configuration tuning must use development results only.

## Ablation studies: change one stage and explain remaining differences

An ablation removes or adds a component to understand its contribution. Lexical versus semantic tests two different evidence signals. Production hybrid combines them. Hybrid versus rerank adds a joint scorer with a larger intermediate pool; rerank versus rewrite-rerank adds query rewriting.

Candidate pools, query normalisation and thresholds are documented because these arms are not all single-variable interventions. Canonical RRF changes admission and rank calculation together. Without an additional controlled candidate experiment, a gain cannot be attributed solely to the RRF formula. Identical questions, labels, snapshot and final k remove several avoidable confounds, but not every one.

## Unanswerability and abstention

A search engine usually finds something even for an unanswerable question. Retrieving text that mentions shipping does not establish a delivery guarantee. The lab reports how often negative queries retrieve any evidence and whether a predeclared threshold policy correctly abstains. It also reports false abstention on answerable questions.

Recall, MRR, hit rate and nDCG have no positive target for these queries and are excluded from ordinary positive-query averages. They are null rather than invented zeros or ones. Initial abstention thresholds are uncalibrated and differ by score type; they are a baseline experiment, not a production safety policy. Raw retrieval metrics are computed before abstention.

## Latency, cost and quality trade-offs

A BM25 scan over 93 passages is local. Semantic and hybrid add query embedding network latency. Cross-encoding adds CPU work proportional to candidate count. Rewriting adds another API call. Measure stages separately and end to end. Report p50 and p95; the lab uses empirical nearest-rank quantiles. The first cross-encoder call includes loading and is flagged in raw usage.

Two repetitions reveal some timing variation but do not create twice as many independent relevance questions. Network state, CPU contention, provider changes and hidden provider caching all affect timings. The runner rotates arm order, uses serial calls, avoids application caches, records hardware and package/model versions, and makes no statistical significance claim. API cost uses recorded usage and documented price estimates; zero local API cost does not mean zero hardware cost.

## Limitations and responsible conclusions

The experiment covers a small, frozen, public studio corpus, with draft labels and no generated-answer evaluation. It does not establish Academy/gallery routing quality, private-knowledge protection, prompt-injection resistance, user satisfaction or downstream answer correctness. Long-input truncation and limited candidate pools can hide evidence. Model snapshots and package locks reduce drift without making remote APIs bitwise deterministic.

Actual results are in the completed run reports under results/. They must be interpreted with their dataset status, sample, errors, costs and latency conditions. The next product decision should follow human review, a fixed development comparison and one held-out evaluation. Keep production unchanged until evidence supports a particular quality/latency/cost trade-off.

## What the executed development run taught us

The full run now exists: 576 baseline observations over 48 development questions, twice per arm, plus a separately preserved 96-observation canonical correction. Its labels are still draft. Semantic Recall@5 was 0.842; production-style hybrid MRR@5 was 0.833. The local cross-encoder did not improve ranking quality here. All 96 actually used rewrite queries were identical to the original questions, so this rewriting configuration added latency and cost without testing the benefit of a meaningfully changed retrieval query.

The abstention investigation found a concrete score-unit error in the lab's canonical arm: lexical-only candidates had BM25 in a field compared with a cosine cutoff. That bug was corrected only after preserving the original result/source bytes. A separate rerun found no ranking changes, while abstention decisions changed. This illustrates why raw scores, source hashes and independently reproducible runs matter: a plausible aggregate can conceal an invalid comparison of different units.

At its original logit cutoff of 0, reranking rejected all eight unanswerable development questions but also refused 14 of the 40 answerable questions. A development-fitted cutoff around -3.724 reduced those false refusals to five while retaining all eight negative rejections on the same sample. That is an in-sample calibration observation, not a proven improvement. The eight negative intents are still just eight questions despite two measurements each, and missing relevance labels can affect the diagnosis.

The [results summary](RESULTS.md) provides measured costs/latencies and the distinction between the original and corrected canonical runs. The [separate abstention report](results/abstention-dev-analysis-v2/REPORT.md) shows actual irrelevant passages, score overlap and threshold trade-offs. The product decision remains to review labels and retain production until a fixed configuration has been evaluated independently.


## Completing human validation and the held-out cycle

Alex’s source-based review corrected primary relevance grades. A source-only AI audit then proposed missing evidence, and only the 62 direct additions he explicitly accepted were applied. The two zero-grade/answerability inconsistencies were resolved with Alex by restoring the primary grades to 2; the uncertain exact-price question was confirmed unanswerable after inspecting all 93 passages. Controls and the rest of the AI negative audit were never described as individually human-reviewed.

Offline development rescoring shows why annotation quality changes interpretation: reviewed reranking Recall@5 is 0.7919 versus hybrid 0.7767, whereas the earlier draft labels suggested less benefit. These are label changes on the same rankings. Primary-grade effects and addition effects are reported separately; more relevant passages can increase a recall denominator and lower recall without any retrieval regression.

The final configuration was frozen before held-out inference, including both existing reranker thresholds. On the 12 held-out questions, hybrid MRR@5 was 0.925 and Recall@5 0.7833; semantic recall was 0.825; reranking recall was 0.8417. The reranker added latency and falsely refused three of the ten answerable questions at threshold 0, versus one at the unchanged development-fitted alternative. Both negative test intents were rejected, but one had no retrieved candidates, making that rejection figure especially weak evidence for calibration.

Rewriting again left every effective query unchanged. The full paid evaluation cost an estimated US$0.01402882, excluding local compute. The decision was to retain production hybrid, avoid adopting this rewrite configuration, and treat reranking/calibration as a separate future study. Twelve partly correlated test questions cannot establish statistical significance, enterprise-scale behaviour or generated-answer correctness. See FINAL_REPORT.md for the complete results and INTERVIEW_CASE_STUDY.md for a concise account.
