export function report({metadata:m,summaries,categories,rows}) {
  const number=n=>n===null||n===undefined?'n/a':Number(n).toFixed(4);
  const lines=['# Vivian retrieval benchmark', '',`Status: **${m.datasetStatus}**. Split: **${m.split}**. ${m.reviewScope?'Review scope: human primary judgments and explicitly accepted AI-assisted additions; controls/negatives are not exhaustively human-annotated.':'Human relevance review is required before product conclusions.'}`, '',
    `Corpus: ${m.snapshot.corpusSha256}; ${m.snapshot.passages} studio passages. Dataset: ${m.datasetSha256}.`,
    `Executed ${rows.length} observations; ${m.repeats} requested repetitions; wall time ${number(m.wallMs/1000)} seconds. ${m.failure??'Run completed.'}`,'',
    'Raw observations, full retrieved passage text, scores, rewrites, per-stage latency and model usage are in results.json and observations.jsonl. questions.csv has one row per question/strategy/repeat/k. No answer generation is scored.','',
    '| Strategy | k | P | Recall | Hit | MRR | nDCG | p50 ms | p95 ms | Known USD | Unpriced |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
  for(const [s,a] of Object.entries(summaries)) for(const [k,values] of Object.entries(a.metrics)) lines.push(`| ${s} | ${k} | ${Object.values(values).map(number).join(' | ')} | ${number(a.latencyMs.p50)} | ${number(a.latencyMs.p95)} | ${number(a.estimatedUsd.totalKnown)} | ${a.estimatedUsd.unpricedQueries} |`);
  lines.push('', '## Category results at k=5', '', '| Strategy | Category | Observations | Recall | MRR | nDCG |', '|---|---|---:|---:|---:|---:|');
  for(const [s,groups] of Object.entries(categories)) for(const [c,a] of Object.entries(groups)) lines.push(`| ${s} | ${c} | ${a.observations} | ${number(a.metrics[5].recall)} | ${number(a.metrics[5].mrr)} | ${number(a.metrics[5].ndcg)} |`);
  lines.push('', '## Abstention and unanswerable questions', '', '| Strategy | Negative observations | Retrieved irrelevant evidence | Correct abstention | False abstention on answerable |', '|---|---:|---:|---:|---:|');
  for(const [s,a] of Object.entries(summaries)) lines.push(`| ${s} | ${a.unanswerable} | ${number(a.negatives.irrelevantEvidenceRate)} | ${number(a.negatives.correctAbstentionRate)} | ${number(a.answerableFalseAbstentionRate)} |`);
  lines.push('', '## Failure analysis', '', 'Examples below include retrieved passage IDs, scores and actual text. A positive can retrieve some relevant evidence while still missing other required passages.');
  const failures=rows.filter(r=>r.error||(!r.answerable&&!r.abstained)||(r.answerable&&(r.metrics[5].recall<1||r.abstained)));
  // One example per question/strategy, independent of repetitions. The full file retains all failures.
  const seen=new Set();
  for(const r of failures) {
    const key=r.strategy+r.questionId;if(seen.has(key))continue;seen.add(key);
    lines.push('',`### ${r.strategy}: ${r.questionId}`, '', r.question,'',`Recall@5: ${number(r.metrics?.[5]?.recall)}. Abstained: ${r.abstained??'error'}. ${r.error??''}`);
    for(const match of r.matches.slice(0,3)) lines.push('',`- ${match.record.passageId}; score ${number(match.score)}; rerank ${number(match.rerankScore)}: ${match.record.text.replaceAll('\n',' ')}`);
  }
  lines.push('', '## Interpretation and recommendation', '',
    m.split==='test'?'This is the fixed, predeclared held-out evaluation. No configuration is tuned from its outcomes. Its small sample and partly correlated questions limit generalisation.':m.reviewScope?'These are reviewed development labels with explicitly mixed human/AI annotation provenance. No significance claim is justified.':'Treat these as provisional development measurements. Draft labels are incomplete judgments: an unlabelled passage may be relevant, and ambiguous questions need adjudication. Repeated requests measure timing variation, not independent relevance samples; no confidence intervals or significance claims are made.',
    m.split==='test'?'Preserve production retrieval until the quality, false-refusal and latency trade-offs justify a separately approved change. Held-out results do not establish enterprise-scale generalisation or improved generated answers.':'Preserve production retrieval while reviewing development findings. An improvement here does not establish improved generated answers.',
    'API prices are estimates from recorded usage. Local inference has zero billed API cost but consumes hardware. The first cross-encoder call includes loading. Model downloads/install time are outside query timings. No application cache or answer generator is used. Thresholds are uncalibrated and score types differ. See metadata.json for candidate pools, versions, host, request ordering and exact conditions.');
  return lines.join('\n')+'\n';
}
