import {mkdirSync,appendFileSync} from 'node:fs';
import {root,json,write,hash} from './core.mjs';
import {createProvider} from './provider.mjs';
import {timed,auditDisposition} from './engine.mjs';
import {assertSchema,verifySchema} from './schema.mjs';
const ids=json('data/protocol.v1.json').verificationAblation.developmentIds;
const dev=json('results/dev-reviewed-v2/results.json'),provider=createProvider(),rows=[];
const folder=new URL('results/verification-policy-v1/',root);mkdirSync(folder);
for(const id of ids){
 const row=dev.rows.find(r=>r.questionId===id&&r.strategy==='rag');if(!row)throw Error('Missing predeclared actual RAG answer');
 const answer=row.result.state.answer,evidence=row.result.state.evidence;
 if(!answer.findings.length){rows.push({questionId:id,status:'inapplicable-no-findings',originalAnswer:answer,sourceRun:'dev-reviewed-v2'});continue;}
 const input={question:row.result.state.question,findings:answer.findings.map((f,findingIndex)=>({findingIndex,...f,evidence:evidence.filter(p=>f.citations.some(c=>c.passageId===p.passageId)).map(p=>({passageId:p.passageId,text:p.text}))}))};
 let audit=null,error=null;
 try{audit=await timed(signal=>provider.complete('verify',input,{signal}),new AbortController().signal,30000);assertSchema(audit.output,verifySchema);}catch(e){error=e.reason??'verification_error';}
 const disposition=error?{flagged:true,error}:auditDisposition(answer,audit.output);
 const flag=structuredClone(answer);if(disposition.flagged)flag.limitations.push('Optional automated verification flagged unresolved support or extraction issues; findings were preserved for review.');
 const abstain=disposition.flagged?{status:'abstain',summary:'The optional verifier flagged unresolved support or extraction issues.',findings:[],limitations:['Unresolved support or extraction issues.']}:structuredClone(answer);
 const result={questionId:id,status:error?'audit-failed':'audited',sourceRun:'dev-reviewed-v2',originalAnswer:answer,originalAnswerSha256:hash(answer),inputSha256:hash(input),audit,error,disposition,policies:{flag,abstain},originalRubricJudgement:row.judgement,scope:'Same actual answer and audit reused. Scorer/verification labels are fallible model outputs, not independently human-adjudicated unit truth. No regeneration or replacement fact.'};
 rows.push(result);appendFileSync(new URL('observations.jsonl',folder),JSON.stringify(result)+'\n');console.log(id,result.status,disposition.flagged?'flagged':'clear');
}
write('results/verification-policy-v1/results.json',{createdAt:new Date().toISOString(),predeclaredIds:ids,rows,destructiveRemovalComparison:'Project 2 only; different answers/labels, not a matched Project 3 causal comparison'});
