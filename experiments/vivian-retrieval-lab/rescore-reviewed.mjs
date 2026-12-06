// Offline label comparison: rankings, retrieval latency, costs and abstention decisions remain unchanged.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { root, json, digest, loadSnapshot, validateDataset } from './snapshot.mjs';
import { metrics, aggregate, KS } from './metrics.mjs';
const snapshot=loadSnapshot(),draft=json('data/questions.v1.json'),reviewed=json('data/questions.v2.json');
validateDataset(reviewed,snapshot.corpus,snapshot.manifest,{split:'dev'});
validateDataset(reviewed,snapshot.corpus,snapshot.manifest,{split:'test'});
const baseline=json('results/full-dev-baseline-v1/results.json'),canonical=json('results/canonical-score-fix-dev-v1/results.json');
const strategies=baseline.metadata.strategies;
const sourceRows=strategies.flatMap(s=>(s==='hybrid-canonical'?canonical:baseline).rows.filter(r=>r.strategy===s));
const byDraft=new Map(draft.questions.map(q=>[q.id,q]));const byReviewed=new Map(reviewed.questions.map(q=>[q.id,q]));
const humanOnly=new Map(reviewed.questions.map(q=>{
 const old=byDraft.get(q.id);const relevance={...old.relevance};
 for(const judgment of q.humanJudgments)relevance[judgment.passageId]=judgment.grade;
 return [q.id,{...q,relevance}];
}));
const folders=new URL('results/reviewed-dev-v2/',root);mkdirSync(folders);
const rescored=[];
for(const r of sourceRows){
 if(r.split!=='dev'||r.error)throw Error('Only successful preserved development observations may be rescored');
 const ranked=r.matches.map(m=>m.record.passageId);
 const versions={draft:byDraft.get(r.questionId),humanPrimary:humanOnly.get(r.questionId),reviewed:byReviewed.get(r.questionId)};
 const scores=Object.fromEntries(Object.entries(versions).map(([name,q])=>[name,Object.fromEntries(KS.map(k=>[k,metrics(ranked,q.relevance,k)]))]));
 rescored.push({questionId:r.questionId,question:r.question,strategy:r.strategy,repeat:r.repeat,category:r.category,answerable:versions.reviewed.answerable,sourceRun:r.strategy==='hybrid-canonical'?'canonical-score-fix-dev-v1':'full-dev-baseline-v1',scores,latencyMs:r.latencyMs,costUsd:r.costUsd,abstained:r.abstained,matches:r.matches,
  reviewedRelevantPassageIds:versions.reviewed.relevantPassageIds,originalRelevantPassageIds:versions.draft.relevantPassageIds});
}
const stageRows=stage=>rescored.map(r=>({...r,metrics:r.scores[stage]}));
const summaries=Object.fromEntries(strategies.map(s=>[s,Object.fromEntries(['draft','humanPrimary','reviewed'].map(stage=>[stage,aggregate(stageRows(stage).filter(r=>r.strategy===s))]))]));
const categories=Object.fromEntries(strategies.map(s=>[s,Object.fromEntries([...new Set(rescored.map(r=>r.category))].map(c=>[c,aggregate(stageRows('reviewed').filter(r=>r.strategy===s&&r.category===c))]))]));
const sources=Object.fromEntries(['results/full-dev-baseline-v1/results.json','results/canonical-score-fix-dev-v1/results.json','data/questions.v1.json','data/questions.v2.json'].map(p=>[p,createHash('sha256').update(readFileSync(new URL(p,root))).digest('hex')]));
const result={method:'Offline rescoring of preserved rankings against three label stages; no retrieval/LLM calls and no original files overwritten',inferenceCostAddedUsd:0,originalDatasetSha256:digest(draft),reviewedDatasetSha256:digest(reviewed),sourceFileHashes:sources,summaries,categories,rows:rescored};
writeFileSync(new URL('comparison.json',folders),JSON.stringify(result,null,2)+'\n');
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const columns=['question_id','strategy','repeat','k',...['draft','humanPrimary','reviewed'].flatMap(s=>['precision','recall','mrr','ndcg'].map(m=>s+'_'+m)),'human_primary_ndcg_delta','approved_additions_ndcg_delta','source_run'];
const records=rescored.flatMap(r=>KS.map(k=>[r.questionId,r.strategy,r.repeat,k,...['draft','humanPrimary','reviewed'].flatMap(s=>['precision','recall','mrr','ndcg'].map(m=>r.scores[s][k][m])),r.scores.humanPrimary[k].ndcg===null?null:r.scores.humanPrimary[k].ndcg-r.scores.draft[k].ndcg,r.scores.reviewed[k].ndcg===null?null:r.scores.reviewed[k].ndcg-r.scores.humanPrimary[k].ndcg,r.sourceRun].map(csv).join(',')));
writeFileSync(new URL('questions.csv',folders),[columns.join(','),...records].join('\n')+'\n');
const f=x=>x===null?'n/a':Number(x).toFixed(4);
const lines=['# Development results re-scored after human review','',
 'The exact same 576 saved development observations are scored three ways: original draft labels; recorded primary human corrections plus subsequent confirmations; then those labels plus the 62 explicitly approved AI-assisted additions. Corrected canonical observations are used consistently in every stage. No inference was repeated.','',
 `Reviewed dataset hash: \`${digest(reviewed)}\`. All 48 development questions remain in every stage. Two initially zeroed ambiguous passages were explicitly restored to grade 2 by Alex; the price question was confirmed unanswerable. Therefore primary human grade changes leave binary relevance/answerability unchanged; their direct effect is on graded nDCG.`, '',
 '| Strategy | Draft nDCG@5 | Human-primary nDCG@5 | Reviewed nDCG@5 | Human-primary delta | Addition delta | Draft Recall@5 | Reviewed Recall@5 | Reviewed Precision@5 | Reviewed MRR@5 |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
for(const [s,a] of Object.entries(summaries)){
 const d=a.draft.metrics[5],h=a.humanPrimary.metrics[5],v=a.reviewed.metrics[5];
 lines.push(`| ${s} | ${f(d.ndcg)} | ${f(h.ndcg)} | ${f(v.ndcg)} | ${f(h.ndcg-d.ndcg)} | ${f(v.ndcg-h.ndcg)} | ${f(d.recall)} | ${f(v.recall)} | ${f(v.precision)} | ${f(v.mrr)} |`);
}
lines.push('', '## Interpretation', '',
 'These changes are caused by label changes, not a different retriever. Adding alternative/redundant relevant passages can improve precision, first-hit rank and nDCG, while increasing the total relevant-passage denominator and lowering recall. A lower reviewed recall is not itself evidence of a retrieval regression. The human-primary column isolates accepted grade corrections from the separate addition effect.', '',
 'Full metrics at k=1,3,5,8, category summaries and per-question values are in comparison.json and questions.csv. Stored latency and cost values refer to the original inference, not this free offline re-score. No abstention threshold is re-fitted using the revised labels; thresholds 0 and -3.7235450744628906 remain the previously declared alternatives for reranking.', '',
 'Primary evidence is human-reviewed, accepted additions are explicitly AI-assisted, and original irrelevant controls/negative matrix entries are not individually human-reviewed. This is not exhaustive independent human annotation.');
writeFileSync(new URL('REPORT.md',folders),lines.join('\n')+'\n');
console.log(JSON.stringify({observations:rescored.length,inferenceCostAddedUsd:0,reviewedDatasetSha256:digest(reviewed),summary:Object.fromEntries(Object.entries(summaries).map(([s,a])=>[s,a.reviewed.metrics[5]]))},null,2));
