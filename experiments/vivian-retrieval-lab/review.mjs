import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { json, root, digest } from './snapshot.mjs';
export function approveQuestion(dataset,id,reviewer,reviewedAt=new Date().toISOString()) {
 if(!reviewer?.trim())throw Error('A human reviewer identity is required');
 const q=dataset.questions.find(q=>q.id===id);if(!q)throw Error('Unknown question');
 if(dataset.version>=2 && (!dataset.approvalConditions?.ready || q.pendingIssues?.length || q.pendingAdditions?.length))throw Error('Required human review conditions remain unresolved');
 const positives=Object.keys(q.relevance).filter(p=>q.relevance[p]>0);
 if(typeof q.answerable!=='boolean'||q.answerable!==(positives.length>0)||JSON.stringify(q.relevantPassageIds)!==JSON.stringify(positives))throw Error('Answerability and relevance must be consistent before approval');
 if(JSON.stringify(q.expectedEvidence.map(e=>e.passageId))!==JSON.stringify(positives)||q.expectedEvidence.some(e=>e.grade!==q.relevance[e.passageId]))throw Error('Expected evidence must match the approved grades');
 q.review={status:'approved',reviewer:reviewer.trim(),reviewedAt,labelSha256:digest({question:q.question,answerable:q.answerable,relevance:q.relevance,expectedEvidence:q.expectedEvidence}),scope:dataset.version>=2?'Recorded human primary judgments and explicitly accepted AI-assisted additions; not exhaustive individual human grading of controls/negatives.':'Manually reviewed question labels'};
 if(dataset.questions.every(q=>q.review.status==='approved'))dataset.status=dataset.version>=2?'human-reviewed primary judgments and approved AI-assisted additions; negatives/controls remain explicitly AI-assessed':'human-reviewed';
 return q;
}
if(process.argv[1]===new URL(import.meta.url).pathname){
 const {values}=parseArgs({options:{approve:{type:'string'},reviewer:{type:'string'},dataset:{type:'string',default:'data/questions.v1.json'}}});
 if(!values.approve||!values.reviewer)throw Error('Use --approve <question-id> --reviewer <human-name> after reviewing the labels');
 const dataset=json(values.dataset);const q=approveQuestion(dataset,values.approve,values.reviewer);
 writeFileSync(new URL(values.dataset,root),JSON.stringify(dataset,null,2)+'\n');console.log(`Recorded human approval for ${q.id}.`);
}
