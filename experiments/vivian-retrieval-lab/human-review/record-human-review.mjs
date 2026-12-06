import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root=new URL('../',import.meta.url);
const read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const original=read('data/questions.v1.json');
const record=read('human-review/recorded-judgments.v1.json');
const audit=read('human-review/corpus-audit.v1.json');
const corpus=read('data/corpus.v1.json');const byPassage=new Map(corpus.passages.map(p=>[p.passageId,p]));
const revision=structuredClone(original);
revision.version=2;revision.status='Recorded human primary judgments; audit and answerability confirmations pending; NOT approved for held-out execution';
revision.parentDatasetSha256=digest(original);
revision.humanReview={reviewer:record.reviewer,recordReceivedDate:'2026-12-05',dateMeaning:'Date recorded judgments were received; the separate interactive review date was not supplied.',interactiveReviewDate:null,provenance:record.source,sourceFile:record.sourceFile,sourceSha256:record.sourceSha256,scope:'Displayed positive primary evidence and stated answerability judgments only. Original irrelevant controls were not individually human-graded. Additional AI-assisted audit judgments are not attributed to Alex.',requiredConfirmations:['ambiguous-07 answerability','ambiguous-08 answerability','unanswerable-01 answerability','missing evidence additions'],apiHeldOutAuthorization:null};
revision.audit={source:'human-review/corpus-audit.v1.json',coverage:audit.coverage,proposalsApplied:false,exhaustiveHumanAnnotation:false};
for(const q of revision.questions){
 const human=[];
 for(const [passageId,grade] of Object.entries(q.relevance))if(grade>0){
  const correction=record.corrections.find(c=>c.questionId===q.id&&c.passageId===passageId);
  q.relevance[passageId]=correction?.humanGrade??grade;
  human.push({passageId,originalGrade:grade,grade:q.relevance[passageId],reviewer:record.reviewer,provenance:correction?'Explicit supplied passage-level correction':'Supplied acceptance of other displayed positive grades',sourceSha256:record.sourceSha256});
 }
 q.humanJudgments=human;
 q.labelProvenance=Object.fromEntries(Object.keys(q.relevance).map(id=>[id,human.some(j=>j.passageId===id)?{kind:'recorded-human-primary-judgment',reviewer:record.reviewer}:{kind:'original-AI-irrelevant-control',individuallyHumanReviewed:false}]));
 q.answerabilityProvenance=record.confirmedUnanswerable.includes(q.id)?{kind:'explicit-human-unanswerable',reviewer:record.reviewer}:{kind:'original-answerability-supported-by-accepted-positive-evidence',separateHumanBinaryVoteRecorded:false};
 q.pendingIssues=[];
 if(record.unresolvedAnswerability.includes(q.id)){
  q.previousAnswerable=q.answerable;q.answerable=null;
  q.answerabilityProvenance={kind:'unresolved',reason:q.id==='unanswerable-01'?'Alex marked uncertain; corpus audit proposes false.':'Alex removed every labelled positive; binary answerability needs explicit confirmation.'};
  q.pendingIssues.push('answerability');
 }
 const proposed=audit.proposals.filter(x=>x.questionId===q.id);
 if(proposed.length)q.pendingIssues.push('missing-evidence-confirmation');
 q.pendingAdditions=proposed.map(x=>({groupId:x.groupId,passageId:x.passageId,proposedGrade:x.proposedGrade,conditional:x.conditional,borderline:x.borderline,status:x.status}));
 q.relevantPassageIds=Object.keys(q.relevance).filter(id=>q.relevance[id]>0);
 q.expectedEvidence=q.relevantPassageIds.map(id=>({passageId:id,grade:q.relevance[id],excerpt:byPassage.get(id).text}));
 q.review={status:'pending-confirmation',reviewer:record.reviewer,reviewedAt:null,labelSha256:null,recordedJudgmentsOnly:true};
}
writeFileSync(new URL('data/questions.v2.pending.json',root),JSON.stringify(revision,null,2)+'\n',{flag:'wx'});
const lines=['# Human review record','',
 'Reviewer: **Alex Severino**. Recorded on **2026-12-05** from the supplied account of a separate interactive review. The date of that original interactive review was not provided. Source review used passages/extracts rather than retrieval rankings; no held-out retrieval was executed.','',
 `Source: [preserved supplied instructions](${record.sourceFile}), SHA-256 \`${record.sourceSha256}\`. Original draft dataset and every original result remain unchanged. The new [pending reviewed revision](data/questions.v2.pending.json) records these judgments without declaring the unresolved cases approved.`, '',
 '## Exact human corrections', '', '| Question | Passage | Draft grade | Human grade |', '|---|---|---:|---:|'];
for(const c of record.corrections)lines.push(`| ${c.questionId} | \`${c.passageId}\` | ${c.originalGrade} | ${c.humanGrade} |`);
lines.push('', 'All other displayed positive primary grades were accepted as proposed. That statement includes the previously displayed partial grades. The original irrelevant controls were generally not separately graded; their provenance remains AI-proposed. No unlisted passage is described as individually human-reviewed.', '',
 '## Answerability', '',
 `Explicitly confirmed unanswerable: ${record.confirmedUnanswerable.join(', ')}.`, '',
 'unanswerable-01 remains uncertain pending confirmation of the full-corpus price audit. ambiguous-07 and ambiguous-08 retain the exact human grade 0; answerability is represented as null in the pending revision until Alex resolves the absence of positive evidence. Neither is silently changed to answerable or unanswerable.', '',
 '## Additional corpus audit', '',
 'The AI assistant read all 93 frozen passages against all 60 questions and constructed a 5,580-pair audit matrix independently of retrieval rankings. This is AI-assisted auditing, not exhaustive human annotation. It proposes 62 direct additions, six optional shared-property additions and two conditional alternatives for the unresolved ambiguous questions. Nothing from this proposal set has been applied as a human judgment.', '',
 'The full audit is [corpus-audit.v1.json](human-review/corpus-audit.v1.json). Its grade-zero remainder is AI-assessed only. [REVIEW_ISSUES.md](REVIEW_ISSUES.md) contains only decisions still needed, proposed additions and the held-out API authorization request.', '',
 '## Approval gate', '',
 'The existing approval mechanism has not been invoked for this pending revision. Final approval requires explicit resolution of the three answerability cases and addition decisions. A selected test question must have a consistent binary answerability value, passage grades, expected excerpts and a valid approval hash. Held-out API authorization is separate from label approval.');
writeFileSync(new URL('HUMAN_REVIEW.md',root),lines.join('\n')+'\n');
console.log('Recorded 14 exact corrections in v2.pending; no approval stamps, no paid calls.');
