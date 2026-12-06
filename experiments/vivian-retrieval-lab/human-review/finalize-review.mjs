import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { approveQuestion } from '../review.mjs';
const root=new URL('../',import.meta.url);const read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const pending=read('data/questions.v2.pending.json'),audit=read('human-review/corpus-audit.v1.json');
const corpus=read('data/corpus.v1.json');const byP=new Map(corpus.passages.map(p=>[p.passageId,p]));
// Exact decisions received through the asynchronous user reply; not inferred approvals.
const confirmations={version:1,reviewer:'Alex Severino',recordedAt:new Date().toISOString(),recordDate:'2026-12-05',source:'Explicit user responses to the four outstanding-decision questions in this conversation',decisions:[
 {issue:'ambiguous-07 and ambiguous-08',answer:'Restore both primary passages to grade 2; mark both answerable'},
 {issue:'unanswerable-01',answer:'Confirm unanswerable'},
 {issue:'missing evidence additions',answer:'Approve the 62 direct additions',approvedGroups:audit.groups.filter(g=>!g.borderline&&!g.conditional).map(g=>g.id),excludedGroups:['A05','C07','C08']},
 {issue:'held-out payload and cost',answer:'Authorize the held-out calls and spending',questions:12,provider:'OpenAI',purposes:['query embeddings','query rewriting'],additionalMaximumUsd:.10,cumulativeMaximumUsd:.50},
]};
writeFileSync(new URL('human-review/alex-confirmations.v1.json',root),JSON.stringify(confirmations,null,2)+'\n',{flag:'wx'});
const revised=structuredClone(pending);const applied=[];
for(const q of revised.questions){
 if(q.id==='ambiguous-07'||q.id==='ambiguous-08'){
  const id=q.id==='ambiguous-07'?'gc-ai-preflight-documentation#useful-questions-grounded-answers':'gc-ai-preflight-documentation#your-report';
  q.relevance[id]=2;q.answerable=true;
  q.humanJudgmentHistory=q.humanJudgments;
  q.humanJudgments=q.humanJudgments.map(j=>j.passageId===id?{...j,grade:2,provenance:'Subsequent explicit Alex confirmation restores grade 2; initial grade 0 retained in humanJudgmentHistory',confirmationSource:'human-review/alex-confirmations.v1.json'}:j);
  q.answerabilityProvenance={kind:'explicit-human-answerable',reviewer:'Alex Severino',source:'human-review/alex-confirmations.v1.json'};
 }
 if(q.id==='unanswerable-01'){q.answerable=false;q.answerabilityProvenance={kind:'AI price-absence audit explicitly confirmed by Alex',reviewer:'Alex Severino',source:'human-review/alex-confirmations.v1.json'};}
 for(const proposal of audit.proposals.filter(x=>x.questionId===q.id&&!x.conditional&&!x.borderline)){
  q.relevance[proposal.passageId]=proposal.proposedGrade;
  q.labelProvenance[proposal.passageId]={kind:'AI-assisted corpus-audit proposal explicitly accepted by Alex',group:proposal.groupId,reviewer:'Alex Severino',source:'human-review/alex-confirmations.v1.json',individuallyHumanAnnotated:false};
  applied.push({questionId:q.id,passageId:proposal.passageId,grade:proposal.proposedGrade,group:proposal.groupId});
 }
 q.relevantPassageIds=Object.keys(q.relevance).filter(id=>q.relevance[id]>0);
 q.expectedEvidence=q.relevantPassageIds.map(id=>({passageId:id,grade:q.relevance[id],excerpt:byP.get(id).text}));
 q.pendingIssues=[];q.pendingAdditions=[];
}
if(applied.length!==62)throw Error('Approved addition count differs');
revised.humanReview.requiredConfirmations=[];
revised.humanReview.confirmationSource='human-review/alex-confirmations.v1.json';
revised.humanReview.confirmationSha256=digest(confirmations);
revised.humanReview.apiHeldOutAuthorization=confirmations.decisions[3];
revised.audit.proposalsApplied=true;revised.audit.appliedAdditions=applied;
revised.audit.notAppliedGroups={A05:'Not included in the approved direct-addition batch',C07:'Conditional alternative unnecessary after primary grade restored',C08:'Conditional alternative unnecessary after primary grade restored'};
revised.approvalConditions={ready:true,missingEvidenceAudit:'All 93 passages reviewed by the AI assistant, independently of rankings; 62 proposed additions explicitly accepted by Alex',unresolvedAnswerability:[],controlScope:'Original irrelevant controls and AI-audited negatives are not individually human-reviewed',remainingLimitations:['AI-assisted full-corpus audit may still miss relevant evidence.','Accepted AI-assisted additions are distinct from individually human-graded primary passages.','Small partly correlated held-out dataset; no statistical significance claim.']};
// Invoke the existing content-hash approval mechanism only after all required confirmations.
for(const q of revised.questions)approveQuestion(revised,q.id,'Alex Severino',confirmations.recordedAt);
writeFileSync(new URL('data/questions.v2.json',root),JSON.stringify(revised,null,2)+'\n',{flag:'wx'});
console.log(`Finalized v2: ${revised.questions.length} approved questions, ${applied.length} approved additions; original draft and pending revision unchanged.`);
