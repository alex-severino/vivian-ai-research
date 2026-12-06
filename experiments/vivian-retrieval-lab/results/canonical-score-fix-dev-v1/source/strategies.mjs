import { performance } from 'node:perf_hooks';
import { createLexicalSearch, hybridRetrieve, studioQuery } from '../../src/features/studio/hybrid-search.ts';
export const STRATEGIES = ['lexical', 'semantic', 'hybrid', 'hybrid-canonical', 'rerank', 'rewrite-rerank'];
export const CONFIG = Object.freeze({ semanticCutoff: .3, semanticPool: 20, lexicalAdmission: 3, lexicalRankPool: 20, rrfK: 60, rerankPool: 23, finalK: 8, rewriteModel: 'gpt-5.4-mini-2026-03-17', cohereModel: 'rerank-v3.5' });
export function canonicalRrf(semantic, lexical, limit) {
  const byId = new Map();
  for (const ranking of [semantic, lexical]) for (const [i, match] of ranking.entries()) {
    const id = match.record.passageId;
    const current = byId.get(id) ?? { ...match, fusedScore: 0 };
    current.fusedScore += 1 / (60 + i + 1); byId.set(id, current);
  }
  return [...byId.values()].sort((a,b) => b.fusedScore - a.fusedScore || a.record.passageId.localeCompare(b.record.passageId)).slice(0, limit);
}
export function createStrategies({ corpus, semantic, providers }) {
  const lexical = createLexicalSearch(corpus.passages);
  return async function retrieve(strategy, originalQuery) {
    if (!STRATEGIES.includes(strategy)) throw Error('Unknown strategy');
    const start = performance.now();
    const stages = {}; const usage = []; let query = originalQuery; let rewrite = null;
    if (strategy === 'rewrite-rerank') {
      const t = performance.now(); rewrite = await providers.rewrite(query); query = rewrite.query;
      stages.rewriteMs = performance.now() - t; usage.push(rewrite.usage);
    }
    const retrievalStart = performance.now(); let matches;
    const embed = async (inputs, signal) => {
      const t = performance.now(); const result = await providers.embed(inputs, signal);
      stages.embeddingMs = performance.now() - t; usage.push(result.usage); return result.vectors;
    };
    if (strategy === 'lexical') matches = lexical(query).slice(0, 8).map(m => ({...m, lexicalScore:m.score}));
    else if (strategy === 'hybrid-canonical' || strategy === 'semantic') {
      const [vector] = await embed([strategy === 'semantic' ? query : studioQuery(query)], AbortSignal.timeout(30000));
      if (strategy === 'semantic') matches = semantic(vector, 8, .3);
      else {
        // Every canonical union candidate must retain its real cosine. BM25 scores
        // belong in lexicalScore; mixing them into score breaks cosine abstention.
        const all = semantic(vector, Number.MAX_SAFE_INTEGER, -1);
        const cosine = new Map(all.map(m => [m.record.passageId, m.score]));
        const ranked = all.filter(m => m.score >= .3).slice(0, 20);
        const lexicalRanked = lexical(query).slice(0, 20).map(({ record, score }) => ({
          record, score: cosine.get(record.passageId), lexicalScore: score,
        }));
        matches = canonicalRrf(ranked, lexicalRanked, 8);
      }
    } else {
      matches = await hybridRetrieve(query, AbortSignal.timeout(30000), {embed,semantic,lexical,limit:strategy === 'hybrid' ? 8 : 23,minimumSimilarity:.3});
    }
    stages.retrievalMs = performance.now() - retrievalStart;
    const candidates = matches;
    if (['rerank','rewrite-rerank'].includes(strategy) && matches.length) {
      const t = performance.now(); const result = await providers.rerank(query, matches);
      stages.rerankMs = performance.now() - t; usage.push(result.usage); matches = result.matches.slice(0,8);
    }
    const unpriced = usage.some(u => u.costUsd === null);
    // Abstention uses score types independently; fused ranks are never treated as probabilities.
    const abstained = !matches.length || (strategy === 'lexical' ? matches[0].lexicalScore < 1
      : ['rerank','rewrite-rerank'].includes(strategy) ? matches[0].rerankScore < providers.rerankThreshold
      : Math.max(...matches.map(m => m.score)) < .3);
    return { originalQuery, query, rewrite, stages, usage, latencyMs: performance.now()-start,
      costUsd: unpriced ? null : usage.reduce((s,u) => s+u.costUsd,0), abstained,
      candidatePassageIds: candidates.map(m => m.record.passageId), matches };
  };
}
