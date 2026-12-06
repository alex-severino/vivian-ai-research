export const KS = [1, 3, 5, 8];
export const mean = values => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
// Nearest-rank empirical quantile; no interpolation.
export function percentile(values, p) {
  if (!(p > 0 && p <= 1) || values.some(v => !Number.isFinite(v))) throw Error('Invalid percentile');
  return values.length ? [...values].sort((a, b) => a - b)[Math.ceil(p * values.length) - 1] : null;
}
export function metrics(ranked, labels, k) {
  if (!Number.isInteger(k) || k < 1 || new Set(ranked).size !== ranked.length || !Object.values(labels).every(g => [0, 1, 2].includes(g))) throw Error('Invalid ranking, grade or k');
  const top = ranked.slice(0, k);
  const relevant = Object.values(labels).filter(g => g > 0).length;
  const hits = top.filter(id => (labels[id] ?? 0) > 0).length;
  const first = top.findIndex(id => (labels[id] ?? 0) > 0);
  const dcg = grades => grades.reduce((sum, g, i) => sum + (2 ** g - 1) / Math.log2(i + 2), 0);
  const ideal = dcg(Object.values(labels).sort((a, b) => b - a).slice(0, k));
  return { precision: hits / k, recall: relevant ? hits / relevant : null,
    hitRate: relevant ? Number(hits > 0) : null, mrr: relevant ? (first < 0 ? 0 : 1 / (first + 1)) : null,
    ndcg: ideal ? dcg(top.map(id => labels[id] ?? 0)) / ideal : null };
}
export function aggregate(rows) {
  const answerable = rows.filter(r => r.answerable && !r.error);
  const negatives = rows.filter(r => !r.answerable && !r.error);
  return { observations: rows.length, errors: rows.filter(r => r.error).length,
    answerable: answerable.length, unanswerable: negatives.length,
    metrics: Object.fromEntries(KS.map(k => [k, Object.fromEntries(['precision','recall','hitRate','mrr','ndcg'].map(name => [name, mean(answerable.map(r => r.metrics[k][name]).filter(v => v !== null))]))])),
    latencyMs: { p50: percentile(rows.filter(r => !r.error).map(r => r.latencyMs), .5), p95: percentile(rows.filter(r => !r.error).map(r => r.latencyMs), .95) },
    estimatedUsd: { totalKnown: rows.reduce((s, r) => s + (r.costUsd ?? 0), 0), unpricedQueries: rows.filter(r => r.costUsd === null).length },
    negatives: { irrelevantEvidenceRate: mean(negatives.map(r => Number(r.matches.length > 0))), correctAbstentionRate: mean(negatives.map(r => Number(r.abstained))) },
    answerableFalseAbstentionRate: mean(answerable.map(r => Number(r.abstained))) };
}
