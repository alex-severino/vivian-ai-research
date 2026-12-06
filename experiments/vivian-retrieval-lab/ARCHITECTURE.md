# Vivian retrieval architecture audit and implementation plan

Audited against the repository source at the commit in [the snapshot manifest](data/manifest.v1.json), before implementation. This laboratory is an experiment on the studio collection, not a replacement for the complete Vivian assistant.

## What exists

| Concern | Verified implementation | Meaning for the experiment |
|---|---|---|
| BM25 | [hybrid-search.ts:28](../../src/features/studio/hybrid-search.ts#L28) | Title, aliases and text are tokenised together. Accent removal, British/American colour normalisation, stop words and light plural stemming precede BM25. k1=1.2, b=0.75; positive scores only. No learned model or API. |
| Embedding | [embedding.server.ts:7](../../src/features/academy/embedding.server.ts#L7), [request:38](../../src/features/academy/embedding.server.ts#L38) | OpenAI text-embedding-3-small with explicitly reduced 256 dimensions; query and passage embeddings use the same model. |
| Similarity | [embedding.server.ts:71](../../src/features/academy/embedding.server.ts#L71) | Exact brute-force cosine, normalising both vectors; not an approximate vector database. Deterministic record-ID tie breaks. |
| Passage text | [embeddingText:29](../../src/features/academy/embedding.server.ts#L29) | Embeds title, comma-separated aliases and text together. Source URL is provenance, not model input. |
| Chunking | [ingestion:18](../../scripts/ingest-studio-knowledge.mjs#L18), [chunk:204](../../scripts/ingest-studio-knowledge.mjs#L204), [IDs:230](../../scripts/ingest-studio-knowledge.mjs#L230) | Heading-based sections split around 1,100 characters at paragraph boundaries, with explicit boundaries for some content. A single long paragraph can exceed that limit. Boilerplate removal and near-duplicate removal precede stable document/anchor IDs. |
| Indexing | [build-knowledge-index.mjs](../../scripts/build-knowledge-index.mjs), [corpus hash:23](../../src/features/academy/embedding.server.ts#L23) | Precomputed passage embeddings rounded to six decimals. Sorted passage fields are hashed; semantic search refuses stale indexes. The lab copies existing bytes/data, with additional whole-snapshot hashes, rather than regenerating embeddings. |
| Production hybrid | [hybridRetrieve:54](../../src/features/studio/hybrid-search.ts#L54), [fusion:82](../../src/features/studio/hybrid-search.ts#L82) | Brand stripped only from semantic query. Take first 20 semantic matches at cosine >=0.3; admit up to 3 strongest lexical records even below cutoff. Lexical ranking contributes only its top 20 ranks. RRF constant 60. Final studio limit 8. |
| Other collections | [academy retrieval](../../src/features/academy/retrieval.server.ts), [gallery retrieval](../../src/features/club/gallery-retrieval.server.ts) | Academy uses semantic retrieval (default top 5, cosine >=0.35); gallery is separate static search without embedding calls. They are excluded from this first lab snapshot. |
| Overrides | [retrieval-settings.ts](../../src/features/vivian/retrieval-settings.ts) | Production has environment/per-call cutoffs. The lab freezes documented defaults explicitly so local environment settings cannot silently alter comparisons. |
| Answer evaluation | [evaluate-vivian.mjs](../../scripts/evaluate-vivian.mjs), [golden](../../evals/vivian-golden.json), [private evaluation](../../scripts/evaluate-private-studio-rag.mjs) | Existing scripts combine tool selection, retrieval, citation checks, generation and optional LLM judging. Existing golden labels are draft answer-oriented acceptable evidence, not exhaustive graded retrieval judgments. Private synthetic fixtures are not imported into the benchmark. |
| Existing cost/latency | [answer.server.ts:164](../../src/features/vivian/answer.server.ts#L164), [existing report](../../docs/vivian-rag.md) | Existing traces measure embedding/model tokens, estimated API cost and latency. Historical report: final answer run median 3.2s and mean $0.0022; 51 retrieval probes had MRR 0.864 semantic / 0.884 hybrid. These are historical, differently designed measurements, not results of this lab. |

## Production fusion versus canonical RRF

Canonical RRF combines the union of two ranked lists: sum `1/(60 + oneBasedRank)` for each appearance. Production fuses only its admitted candidate list. Its semantic rank is the position in that admitted list: lexical-only additions receive a semantic contribution based on append order, even though they did not clear the semantic gate. The returned `score` remains the cosine, not the RRF score; `lexicalScore` is rounded BM25. This matters for abstention and interpreting results.

The lab `hybrid` arm calls the actual production function. A separate `hybrid-canonical` ablation uses the union of top 20 thresholded semantic and top 20 lexical lists with their independent original ranks. It changes candidate admission as well as fusion, so it cannot isolate the rank formula alone. The larger production hybrid pool contains at most 23 candidates (20 semantic + 3 lexical), which the reranking arms use before returning 8.

## Implementation plan and phase outcomes

1. Audit first: identify the real defaults and unusual fusion rules above. No production changes are needed.
2. Freeze corpus/index, reuse retrieval functions, provide five independent arms plus canonical RRF. Use a pinned local MiniLM cross-encoder with an isolated Python environment; keep optional Cohere API support explicit. Explain joint versus separate encoding in LEARNINGS.md.
3. Author 60 questions from frozen source text, balanced across six categories; retain 48 dev / 12 test. Human review is required and must include missing positive passages. Test execution is gated on review.
4. Implement metrics with hand-calculated unit tests, distinct negative-query handling, score-specific abstention and separate stage timing.
5. Run repeated real development measurements with identical source, questions, grades and final k. Capture all model revisions, source hashes, errors, ordering and cache conditions.
6. Write inspectable JSON/JSONL, CSV and Markdown results, category summaries and actual failure passages. Recommend further review before a production decision.
7. Provide the learning guide and repeatable commands. A dashboard is deferred to keep effort on evaluation integrity.

Only files under this experiment directory are added. Branch: `experiment/vivian-retrieval-lab`. There is no deployment, production route, dependency change or production retriever modification.
