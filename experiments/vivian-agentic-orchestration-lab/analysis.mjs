// Offline consolidation only. Frozen scoring and raw observations are never modified.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {root,json,hash,LIMITS} from './core.mjs';
import {judgeInput,summarize} from './scoring.mjs';
export const RUNS=['dev-reviewed-v2','diagnostic-dev-v3','heldout-reviewed-v2','repeat-dev-frozen-v1'];
export function analyze(){
 const dataset=json('data/benchmark.v2.json'),refs=new Map(dataset.questions.map(q=>[q.id,q]));
 const ledger=readFileSync(new URL('results/api-ledger.jsonl',root),'utf8').trim().split('\n').map(JSON.parse);
 const reservations=ledger.filter(x=>x.event==='reservation'),completions=ledger.filter(x=>x.event==='completion');
 const completionMap=new Map(completions.map(x=>[x.requestId,x])),used=new Set();
 function match(kind,inputSha256,requestId){
  const candidates=reservations.filter(r=>!used.has(r.requestId)&&r.kind===kind&&r.inputSha256===inputSha256&&(!requestId||r.requestId===requestId));
  assert.ok(candidates.length,`Missing ledger request ${kind}:${inputSha256}`);
  // Identical retry inputs are matched chronologically; no prediction is used to identify requests.
  const r=candidates[0];used.add(r.requestId);return {reservation:r,completion:completionMap.get(r.requestId)??null};
 }
 const runs=RUNS.map(name=>{
  const raw=json(`results/${name}/results.json`);
  const rows=raw.rows.map(original=>{
   const row=structuredClone(original),engineRequests=[];const q=refs.get(row.questionId);assert.ok(q);
   for(const e of row.result.trace.filter(e=>e.type==='model_start'))engineRequests.push(match(e.kind,e.inputSha256));
   let judgeRequest=null;if(row.judgeMeta||row.judgeError)judgeRequest=match('judge',hash(judgeInput(q,row.result)),row.judgeMeta?.requestId);
   const cost=engineRequests.reduce((s,r)=>s+(r.completion?.costUsd??0),0);
   const tokens=engineRequests.reduce((s,r)=>s+(r.completion?.usage?.input_tokens??0)+(r.completion?.usage?.output_tokens??0),0);
   row.accounting={engineRequestIds:engineRequests.map(r=>r.reservation.requestId),judgeRequestId:judgeRequest?.reservation.requestId??null,rawEstimatedUsd:row.result.state.estimatedUsd,rawTokens:row.result.state.tokens,observedKnownUsd:cost,observedTokens:tokens,unknownCompletions:engineRequests.filter(r=>!r.completion||r.completion.costUsd===null).length,judgeEstimatedUsd:judgeRequest?.completion?.costUsd??null,correctedFromLedger:Math.abs(cost-row.result.state.estimatedUsd)>1e-12||tokens!==row.result.state.tokens};
   row.result.state.estimatedUsd=cost;row.result.state.tokens=tokens;
   return row;
  });
  return {name,metadata:raw.metadata,rows,summary:summarize(rows)};
 });
 const policy=json('results/verification-policy-v1/results.json');
 for(const r of policy.rows)if(r.inputSha256)match('verify',r.inputSha256,r.audit?.requestId);
 assert.equal(used.size,reservations.length,'Every paid request must belong to a saved engine, scorer or policy audit');
 const costs={estimatedUsd:completions.reduce((s,x)=>s+(x.costUsd??0),0),conservativeReservedUsd:reservations.reduce((s,x)=>s+x.maximumUsd,0),authorizedCapUsd:4,requestCap:634,requests:reservations.length,completions:completions.length,unknownCompletions:reservations.filter(r=>!completionMap.has(r.requestId)).length,unpricedCompletions:completions.filter(r=>r.costUsd===null).length,statuses:Object.fromEntries([...new Set(completions.map(x=>x.status))].map(s=>[s,completions.filter(x=>x.status===s).length])),byKind:Object.fromEntries(['plan','answer','judge','verify'].map(k=>[k,{requests:reservations.filter(x=>x.kind===k).length,estimatedUsd:completions.filter(x=>x.kind===k).reduce((s,x)=>s+(x.costUsd??0),0)}]))};
 const all=runs.flatMap(r=>r.rows);
 const reliability=Object.fromEntries(runs.map(run=>[run.name,{observations:run.rows.length,invalidJudgements:run.rows.filter(r=>r.result.state.answer.findings.length&&!r.metrics.judgeValid).length,judgeErrors:run.rows.filter(r=>r.judgeError).length,providerTerminations:run.rows.filter(r=>['provider_error','incomplete_model','malformed_model','empty_model_output'].includes(r.result.state.terminationReason)).length,toolTimeouts:run.rows.reduce((s,r)=>s+r.result.state.toolsCalled.filter(t=>t.status==='tool_timeout').length,0),toolErrors:run.rows.reduce((s,r)=>s+r.result.state.toolsCalled.filter(t=>['tool_error','invalid_tool_output'].includes(t.status)).length,0),recoveredToolFailures:run.rows.filter(r=>r.result.state.toolsCalled.some(t=>['tool_error','tool_timeout'].includes(t.status))&&['answer','conflict'].includes(r.result.state.answer.status)).length,invalidToolAttempts:run.rows.reduce((s,r)=>s+r.result.state.toolsCalled.filter(t=>['invalid_arguments','unknown_tool','disallowed_tool'].includes(t.status)).length,0),duplicates:run.rows.reduce((s,r)=>s+r.result.state.toolsCalled.filter(t=>t.status==='duplicate_call').length,0),budgetViolations:run.rows.filter(r=>{const s=r.result.state;return s.toolCalls>LIMITS.maxToolCalls||s.modelRequests>LIMITS.maxModelRequests||s.iterations>LIMITS.maxIterations||s.reservedUsd>LIMITS.maxReservedUsd+1e-12||s.tokensReserved>LIMITS.maxTokens;}).length,deadlineOvershootsOver100ms:run.rows.filter(r=>r.result.state.latencyMs>LIMITS.maxElapsedMs+100).length,accountingCorrections:run.rows.filter(r=>r.accounting.correctedFromLedger).length}]));
 const repeats=runs.find(r=>r.name==='repeat-dev-frozen-v1').rows.map(r=>{
  const comparable=r.strategy==='rag'||r.strategy==='workflow';
  const source=comparable?'dev-reviewed-v2':r.questionId==='project-followup-1'?'diagnostic-dev-v3':null;
  const before=source?runs.find(x=>x.name===source).rows.find(x=>x.questionId===r.questionId&&x.strategy===r.strategy):null;
  return {questionId:r.questionId,strategy:r.strategy,comparisonSource:source,comparable:!!before,scope:comparable?'Answer prompt/model/retriever unchanged; infrastructure logging changes remain':before?'Final planner prompt/output limit; extraction helper refactor did not execute with verification off':'Planner version changed; no within-version repeatability claim',statusChanged:before?before.result.state.answer.status!==r.result.state.answer.status:null,taskScoreChanged:before?before.metrics.taskSuccess!==r.metrics.taskSuccess:null,byteIdenticalAnswer:before?hash(before.result.state.answer)===hash(r.result.state.answer):null,beforeTaskScore:before?.metrics.taskSuccess??null,afterTaskScore:r.metrics.taskSuccess,beforeLatencyMs:before?.result.state.latencyMs??null,afterLatencyMs:r.result.state.latencyMs};
 });
 const policySummary={selected:policy.rows.length,audited:policy.rows.filter(r=>r.status==='audited').length,inapplicable:policy.rows.filter(r=>r.status==='inapplicable-no-findings').length,auditFailures:policy.rows.filter(r=>r.error).length,flagged:policy.rows.filter(r=>r.disposition?.flagged).length,units:policy.rows.reduce((s,r)=>s+(r.audit?.output.units.length??0),0),changedAnswers:policy.rows.filter(r=>r.policies&&hash(r.policies.flag)!==hash(r.policies.abstain)).length,conclusion:'No flagged actual audit: policies identical on the three applicable answers. Negative/false-positive behaviour was exercised only by offline fixtures; no empirical quality benefit established.'};
 return {runs,costs,reliability,repeats,policySummary,policy,accountedRequests:[...used],accountingCorrections:all.filter(r=>r.accounting.correctedFromLedger).map(r=>({questionId:r.questionId,strategy:r.strategy,...r.accounting}))};
}
