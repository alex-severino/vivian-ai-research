import { verifyArchivedArtifact } from '../../provenance/verify.mjs';
// Offline diagnostic and in-sample threshold experiment. Never reruns retrieval or changes baseline files.
import { writeFileSync, mkdirSync } from 'node:fs';
import { root, json } from './snapshot.mjs';
import { mean } from './metrics.mjs';
import { parseArgs } from 'node:util';
export function confidence(row) {
 if(!row.matches.length)return null;
 if(row.strategy==='lexical')return row.matches[0].lexicalScore;
 if(row.strategy.includes('rerank'))return row.matches[0].rerankScore;
 return Math.max(...row.matches.map(match=>match.score));
}
export function decisions(rows,threshold) {
 const counts={trueAccept:0,falseAccept:0,trueAbstain:0,falseAbstain:0,acceptedWithoutLabelledHit:0};
 for(const row of rows) {
  const score=confidence(row); const accept=score!==null&&score>=threshold;
  if(accept && row.answerable)counts.trueAccept++;
  else if(accept)counts.falseAccept++;
  else if(row.answerable)counts.falseAbstain++;
  else counts.trueAbstain++;
  if(accept && (!row.answerable || row.metrics[8].hitRate===0))counts.acceptedWithoutLabelledHit++;
 }
 const positiveCount=counts.trueAccept+counts.falseAbstain;
 const negativeCount=counts.falseAccept+counts.trueAbstain;
 const positiveAcceptance=positiveCount?counts.trueAccept/positiveCount:null;
 const negativeRejection=negativeCount?counts.trueAbstain/negativeCount:null;
 return {threshold,...counts,positiveCount,negativeCount,positiveAcceptance,negativeRejection,
  falseAbstentionRate:positiveCount?counts.falseAbstain/positiveCount:null,
  balancedAccuracy:positiveAcceptance===null||negativeRejection===null?null:(positiveAcceptance+negativeRejection)/2};
}
export function thresholdSweep(rows) {
 const observed=rows.map(confidence).filter(Number.isFinite);
 const thresholds=[...new Set([...observed,Math.max(...observed)+1e-9])].sort((a,b)=>a-b);
 return thresholds.map(t=>decisions(rows,t));
}
export function analyze() {
 const preserved=json('results/baselines.v1.sha256.json');
 const archiveLocations=json('results/archive-source-locations.json').locations;
 for(const [path,expected] of Object.entries(preserved.files)) {
  verifyArchivedArtifact('vivian-retrieval-lab',archiveLocations[path]??path,expected);
 }
 const {values}=parseArgs({options:{'canonical-run':{type:'string'},out:{type:'string',default:'abstention-dev-analysis-v1'}}});
 const run=json('results/full-dev-baseline-v1/results.json');
 if(values['canonical-run']) {
  const corrected=json(`results/${values['canonical-run']}/results.json`);
  if(corrected.metadata.failure || corrected.metadata.datasetSha256!==run.metadata.datasetSha256 || corrected.metadata.snapshot.corpusSha256!==run.metadata.snapshot.corpusSha256 || corrected.rows.some(r=>r.strategy!=='hybrid-canonical'||r.split!=='dev'||r.error))throw Error('Invalid canonical correction run');
  const replacements=new Map(corrected.rows.map(r=>[`${r.questionId}:${r.repeat}`,r]));
  const originals=run.rows.filter(r=>r.strategy==='hybrid-canonical');
  if(originals.length!==replacements.size)throw Error('Canonical correction coverage differs');
  run.rows=run.rows.map(r=>r.strategy==='hybrid-canonical'?replacements.get(`${r.questionId}:${r.repeat}`):r);
 }
 if(run.metadata.failure||run.metadata.split!=='dev'||run.rows.some(r=>r.split!=='dev'||r.error))throw Error('Only completed development observations may be analysed');
 const folder=new URL(`results/${values.out}/`,root);mkdirSync(folder);
 const summary={source:'full-dev-baseline-v1',canonicalCorrectionRun:values['canonical-run']??null,baselineChecksumsVerified:true,method:'offline in-sample development replay; no extra API requests, no held-out evaluation, no labels changed',strategies:{}};
 const lines=['# Abstention failure investigation','',
  '**Development-only analysis against draft relevance labels.** Original results are preserved and their exact-byte hashes verified before this analysis. No held-out retrieval has been executed. Proposed thresholds are fitted on the same development sample, so their scores are optimistic diagnostics, not validated improvements.','',
  values['canonical-run']?`Canonical-RRF observations come from the separately saved **${values['canonical-run']}** correction run; its lexical-only candidates now carry real cosine in score and BM25 in lexicalScore. Other arms use the untouched original baseline.`:'The original canonical arm contains a score-unit defect (BM25 values in cosine score); see the baseline ERRATA.md. Its canonical abstention figures are invalid and retained only for audit.', '',
  'A retrieval score measures closeness to the query, not whether the passage establishes the requested fact. A paper description can strongly match a question about its unpublished price. An appended lexical candidate can also enter production-style hybrid below the semantic gate. Cosine, BM25 and cross-encoder logits use different scales.','',
  'For lexical confidence use top BM25; for semantic/hybrid use maximum returned cosine, matching the baseline policy; for reranking use the top cross-encoder logit. This is important: hybrid ranks and its abstention score do not necessarily refer to the same top passage.','',
  '| Strategy | Baseline negative rejection | Baseline positive rejection | Best fitted threshold | Fitted negative rejection | Fitted positive rejection |', '|---|---:|---:|---:|---:|---:|'];
 const fixed=n=>n===null?'n/a':Number(n).toFixed(4);
 const sweeps=[];
 for(const strategy of run.metadata.strategies) {
  const rows=run.rows.filter(r=>r.strategy===strategy);
  const threshold=strategy==='lexical'?1:strategy.includes('rerank')?0:.3;
  const baseline=decisions(rows,threshold);
  if(rows.some(row=>row.abstained !== (confidence(row)===null||confidence(row)<threshold)))throw Error('Replay disagrees with original abstention decision');
  const sweep=thresholdSweep(rows);
  const best=[...sweep].sort((a,b)=>b.balancedAccuracy-a.balancedAccuracy||a.falseAbstentionRate-b.falseAbstentionRate||a.threshold-b.threshold)[0];
  const positives=rows.filter(r=>r.answerable).map(confidence).filter(Number.isFinite);
  const negatives=rows.filter(r=>!r.answerable).map(confidence).filter(Number.isFinite);
  const rejectEveryNegative=decisions(rows,Math.max(...negatives)+1e-9);
  const retainEveryScoredPositive=decisions(rows,Math.min(...positives));
  summary.strategies[strategy]={baseline,bestFitted:best,rejectEveryNegative,retainEveryScoredPositive,
   positiveScoreRange:[Math.min(...positives),Math.max(...positives)],negativeScoreRange:[Math.min(...negatives),Math.max(...negatives)],
   scoreOverlap:Math.min(...positives)<=Math.max(...negatives),observations:rows.length,uniqueQuestions:new Set(rows.map(r=>r.questionId)).size};
  for(const point of sweep)sweeps.push({strategy,...point});
  lines.push(`| ${strategy} | ${fixed(baseline.negativeRejection)} | ${fixed(baseline.falseAbstentionRate)} | ${fixed(best.threshold)} | ${fixed(best.negativeRejection)} | ${fixed(best.falseAbstentionRate)} |`);
 }
 lines.push('', '## Score overlap and the cost of stricter rejection', '', '| Strategy | Positive score range | Negative score range | Positive rejection if all negatives rejected | Negative rejection while retaining every scored positive |', '|---|---|---|---:|---:|');
 for(const [s,a] of Object.entries(summary.strategies))lines.push(`| ${s} | ${a.positiveScoreRange.map(fixed).join(' to ')} | ${a.negativeScoreRange.map(fixed).join(' to ')} | ${fixed(a.rejectEveryNegative.falseAbstentionRate)} | ${fixed(a.retainEveryScoredPositive.negativeRejection)} |`);
 lines.push('', '## Actual unanswerable questions and retrieved evidence', '', 'All eight development negatives appear below. Scores are averaged over the two repetitions for each strategy; repeated observations are not independent questions. The first repetition supplies passage examples.');
 const questionIds=[...new Set(run.rows.filter(r=>!r.answerable).map(r=>r.questionId))];
 const negativeEvidence=[];
 for(const id of questionIds) {
  const selected=run.rows.filter(r=>r.questionId===id);lines.push('',`### ${id}`, '',selected[0].question,'','| Strategy | Mean confidence | Accepted observations | Observations |', '|---|---:|---:|---:|');
  for(const strategy of run.metadata.strategies){const samples=selected.filter(r=>r.strategy===strategy);lines.push(`| ${strategy} | ${fixed(mean(samples.map(confidence).filter(Number.isFinite)))} | ${samples.filter(r=>!r.abstained).length} | ${samples.length} |`);}
  for(const r of selected.filter(r=>r.repeat===0)) {
   const examples=r.matches.slice(0,2).map(m=>({passageId:m.record.passageId,title:m.record.title,text:m.record.text,score:m.score,rerankScore:m.rerankScore??null}));
   negativeEvidence.push({questionId:id,strategy:r.strategy,question:r.question,confidence:confidence(r),abstained:r.abstained,examples});
   lines.push('',`**${r.strategy}:** ${r.abstained?'abstained':'accepted'} evidence.`);
   for(const m of examples)lines.push('',`- \`${m.passageId}\` — ${m.text.replaceAll('\n',' ')}`);
  }
 }
 const rewrites=run.rows.filter(r=>r.strategy==='rewrite-rerank');
 const fallbacks=rewrites.filter(r=>r.rewrite?.fallback);
 summary.rewriteDiagnostic={observations:rewrites.length,effectiveQueryChanges:rewrites.filter(r=>r.query!==r.originalQuery).length,proposedQueryChanges:rewrites.filter(r=>r.rewrite.proposed!==r.originalQuery).length,fallbacks:fallbacks.length,fallbackRate:fallbacks.length/rewrites.length,
  missingTokenFrequency:Object.fromEntries([...new Set(fallbacks.flatMap(r=>r.rewrite.missing))].map(t=>[t,fallbacks.filter(r=>r.rewrite.missing.includes(t)).length]))};
 lines.push('', '## Rewrite guard diagnostic', '',`The guard fell back to the original query in ${fallbacks.length}/${rewrites.length} observations. Effective query changes: ${rewrites.filter(r=>r.query!==r.originalQuery).length}/${rewrites.length}; proposed query changes: ${rewrites.filter(r=>r.rewrite.proposed!==r.originalQuery).length}/${rewrites.length}. In this executed run the model mostly returned the question verbatim; all actually used queries were unchanged, so the rewriting arm adds cost and latency without changing retrieval inputs. It conservatively protects capitalised question words as well as true identifiers. Inspect the recorded proposed rewrites: this can prevent useful rewrites and means the rewriting arm measures the guarded pipeline, not an unconstrained rewrite model. No guard was changed during the baseline run.`);
 lines.push('', '## Recommended next step', '',
  'Use the fitted thresholds as a development diagnostic only. They trade false acceptance against refusal of answerable questions; fitting cannot manufacture absent evidence. Review the labels before choosing any threshold. Repeated observations do not increase the number of independent negative intents beyond eight.',
  'For a stronger abstention design, separate topic relevance from evidence sufficiency. A candidate must establish the requested attribute (price, delivery commitment, exact product, identifier) before it can support an answer. Otherwise request clarification for ambiguous questions or say the corpus does not establish the fact. Test such a verifier as a separate development arm with its own cost/latency and false-refusal metrics; it is not implemented or deployed here.',
  'The threshold replay changes only the abstention decision, not retrieval or quality metrics. It makes no new API calls and gives no end-to-end latency or generated-answer claim. Original baseline files, corpus, questions and production Vivian are unchanged. No test result is used to select these candidates.');
 writeFileSync(new URL('analysis.json',folder),JSON.stringify({...summary,negativeEvidence,sweeps},null,2)+'\n');
 const fields=['strategy','threshold','trueAccept','falseAccept','trueAbstain','falseAbstain','acceptedWithoutLabelledHit','positiveCount','negativeCount','positiveAcceptance','negativeRejection','falseAbstentionRate','balancedAccuracy'];
 writeFileSync(new URL('thresholds.csv',folder),[fields.join(','),...sweeps.map(row=>fields.map(f=>row[f]??'').join(','))].join('\n')+'\n');
 writeFileSync(new URL('REPORT.md',folder),lines.join('\n')+'\n');
 console.log(JSON.stringify(summary,null,2));
}
if(process.argv[1]===new URL(import.meta.url).pathname)analyze();
