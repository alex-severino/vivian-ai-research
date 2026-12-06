import {performance} from 'node:perf_hooks';
import {LIMITS,CONSUMERS,STRATEGIES,hash} from './core.mjs';
import {validateCall,signature,validateCitations} from './registry.mjs';
import {assertSchema,decisionSchema,answerSchema,verifySchema} from './schema.mjs';
export class Stop extends Error{constructor(reason){super(reason);this.reason=reason;}}
export async function timed(fn,signal,ms){
 const local=AbortSignal.timeout(Math.max(1,Math.ceil(ms)));const combined=AbortSignal.any([signal,local]);
 if(combined.aborted)throw new Stop('timeout');
 let listener;
 try{return await Promise.race([Promise.resolve().then(()=>fn(combined)),new Promise((_,reject)=>{listener=()=>reject(new Stop('timeout'));combined.addEventListener('abort',listener,{once:true});})]);}
 finally{combined.removeEventListener('abort',listener);}
}
const fixed=(status,message)=>({status,summary:message,findings:[],limitations:[message]});
export function auditDisposition(answer,audit){
 const validAssignments=audit.units.every(u=>Number.isInteger(u.findingIndex)&&u.findingIndex>=0&&u.findingIndex<answer.findings.length&&u.passageIds.length>0&&u.passageIds.every(id=>answer.findings[u.findingIndex].citations.some(c=>c.passageId===id)));
 const allFindingsRepresented=answer.findings.every((_,i)=>audit.units.some(u=>u.findingIndex===i));
 return {validAssignments,allFindingsRepresented,exhaustiveExtractionCertified:false,flagged:!validAssignments||!allFindingsRepresented||audit.units.some(u=>u.label!=='supported')};
}
export function interpret(question,collections){
 const science=/reproduc|research|FAIR|notebook|computational|PMC\d|10\.1371|data steward|software cit/i.test(question);
 const project=/project|release|shadow|canary|policy|workspace/i.test(question);
 const chosen=(science?['science']:project?['project']:['studio']).filter(x=>collections.includes(x));
 const topics=question.split(/\?|;|\band\b|\bversus\b|\bcompare\b/gi).map(x=>x.trim()).filter(x=>x.length>5);
 const queries=[question,...topics].filter((x,i,a)=>a.findIndex(y=>y.toLowerCase()===x.toLowerCase())===i).slice(0,3);
 const px=question.match(/(\d+)\s*[×x]\s*(\d+)\s*pixels.*?(\d+)\s*PPI/i);
 return {collections:chosen.length?chosen:collections.slice(0,1),queries,calculation:px?{widthPx:Number(px[1]),heightPx:Number(px[2]),ppi:Number(px[3])}:null};
}
export function evidenceGaps(question,evidence){
 const entities=['Photo Rag','Bamboo','German Etching','FineArt Pearl','Jupyter','FAIR',...(question.match(/PMC\d+/g)??[])];
 const text=evidence.map(p=>p.title+' '+p.text).join('\n').toLowerCase();
 return [...new Set(entities.filter(e=>question.toLowerCase().includes(e.toLowerCase())&&!text.includes(e.toLowerCase())))].map(e=>'Missing evidence mentioning '+e);
}
function normalizeModelCall(call){
 const a=call.arguments;
 if(a&&Object.keys(a).sort().join(',')==='heightPx,ppi,query,widthPx'){
  if(call.tool.startsWith('search_')){
   if(a.widthPx!==0||a.heightPx!==0||a.ppi!==0)return call;
   return {tool:call.tool,arguments:{query:a.query}};
  }
  if(call.tool==='calculate'&&a.query==='')return {tool:call.tool,arguments:{widthPx:a.widthPx,heightPx:a.heightPx,ppi:a.ppi}};
 }
 return call;
}
export async function runResearch({question,strategy,registry,provider,consumer='research',limits={},verification,signal= new AbortController().signal}){
 if(!STRATEGIES.includes(strategy))throw Error('Unknown strategy');
 const config=typeof consumer==='string'?CONSUMERS[consumer]:consumer;if(!config)throw Error('Unknown consumer');
 const budget={...LIMITS,...limits};
 for(const [k,v]of Object.entries(budget))if(!Number.isFinite(v)||v<0)throw Error('Invalid budget '+k);
 const began=performance.now(),trace=[],seen=new Set(),evidence=new Map();
 const state={question,strategy,consumer:typeof consumer==='string'?consumer:'custom',plan:[],toolsCalled:[],evidence:[],gaps:[],findings:[],iterations:0,modelRequests:0,toolCalls:0,retries:0,tokens:0,tokensReserved:0,reservedUsd:0,estimatedUsd:0,terminationReason:null,answer:null};
 const elapsed=()=>performance.now()-began;
 const event=(type,value={})=>trace.push({sequence:trace.length+1,type,elapsedMs:elapsed(),...value});
 const remaining=()=>({toolCalls:budget.maxToolCalls-state.toolCalls,iterations:budget.maxIterations-state.iterations,modelRequests:budget.maxModelRequests-state.modelRequests,elapsedMs:Math.max(0,budget.maxElapsedMs-elapsed()),tokens:budget.maxTokens-state.tokensReserved,reservedUsd:budget.maxReservedUsd-state.reservedUsd});
 function guard(){if(signal.aborted||elapsed()>=budget.maxElapsedMs)throw new Stop('timeout');}
 function modelInput(extra={}){
  return {question,tools:[...registry.values()].filter(t=>config.allowed.includes(t.name)).map(({name,description,inputSchema})=>({name,description,inputSchema})),plan:state.plan,toolsCalled:state.toolsCalled,evidence:state.evidence.map(p=>({passageId:p.passageId,title:p.title,text:p.text.slice(0,1000),excerpted:p.text.length>1000,collection:p.collection})),gaps:state.gaps,remaining:remaining(),...extra};
 }
 async function model(kind,input,schema){
  guard();if(state.modelRequests>=budget.maxModelRequests)throw new Stop('model_budget');
  const quote=provider.quote?.(kind,input)??{maximumUsd:0,maximumTokens:0};
  if(!Number.isFinite(quote.maximumUsd)||quote.maximumUsd<0||!Number.isFinite(quote.maximumTokens)||quote.maximumTokens<0)throw new Stop('invalid_cost_reservation');
  if(state.reservedUsd+quote.maximumUsd>budget.maxReservedUsd)throw new Stop('money_budget');
  if(state.tokensReserved+quote.maximumTokens>budget.maxTokens)throw new Stop('token_budget');
  state.modelRequests++;state.reservedUsd+=quote.maximumUsd;state.tokensReserved+=quote.maximumTokens;
  const t=performance.now();event('model_start',{kind,request:state.modelRequests,inputSha256:hash(input),maximumUsd:quote.maximumUsd});
  let result;
  try{result=await timed(s=>provider.complete(kind,input,{signal:s}),signal,budget.maxElapsedMs-elapsed());}
  catch(error){if(error.meta){state.tokens+=(error.meta.usage?.input_tokens??0)+(error.meta.usage?.output_tokens??0);state.estimatedUsd+=error.meta.costUsd??0;}event('model_error',{kind,reason:error.reason??'provider_error',metadata:error.meta??null});if(error.transient&&state.retries<budget.maxRetries){state.retries++;return model(kind,input,schema);}throw error;}
  state.tokens+=(result.usage?.input_tokens??0)+(result.usage?.output_tokens??0);state.estimatedUsd+=result.costUsd??0;
  event('model_complete',{kind,latencyMs:performance.now()-t,requestId:result.requestId??null,model:result.model??'offline-fixture',usage:result.usage??null,costUsd:result.costUsd??0,output:result.output});
  try{assertSchema(result.output,schema);}catch{throw new Stop('malformed_model');}
  return result.output;
 }
 async function execute(calls){
  guard();
  // Reserve and validate in request order before starting any concurrent work.
  const batch=calls.map(normalizeModelCall).map(call=>{
   let error=validateCall(call,registry,config.allowed);const key=error?null:signature(call);
   if(!error&&call.tool==='calculate'){
    const explicit=interpret(question,config.collections).calculation;
    if(!explicit||Object.keys(explicit).some(k=>explicit[k]!==call.arguments[k]))error='invalid_arguments';
   }
   if(!error&&seen.has(key))error='duplicate_call';
   if(!error&&state.toolCalls>=budget.maxToolCalls)error='tool_budget';
   const step=state.toolsCalled.length+1;
   if(!error){seen.add(key);state.toolCalls++;}
   const item={step,tool:call.tool,arguments:call.arguments,status:error??'started'};state.toolsCalled.push(item);event('tool_request',item);
   return {call,item,error};
  });
  const results=await Promise.all(batch.map(async task=>{
   if(task.error)return {...task,output:null};
   const t=performance.now();
   try{
    const output=await timed(s=>registry.get(task.call.tool).execute(task.call.arguments,{signal:s,collections:config.collections}),signal,Math.min(budget.toolTimeoutMs,budget.maxElapsedMs-elapsed()));
    if(!output||!Array.isArray(output.passages)||output.passages.some(p=>typeof p.passageId!=='string'||typeof p.text!=='string'||typeof p.title!=='string'||(!config.collections.includes(p.collection)&&p.collection!=='calculation')))throw new Stop('invalid_tool_output');
    return {...task,output,latencyMs:performance.now()-t};
   }catch(error){return {...task,error:error.reason==='timeout'?'tool_timeout':error.reason??'tool_error',output:null,latencyMs:performance.now()-t};}
  }));
  // Deterministic merge order even when tool execution finishes out of order.
  for(const {item,error,output,latencyMs}of results){
   item.status=error??'completed';item.latencyMs=latencyMs??0;item.evidenceIds=output?.passages.map(p=>p.passageId)??[];
   event('tool_result',{...item,output});
   for(const p of output?.passages??[])if(evidence.size<budget.maxEvidence||evidence.has(p.passageId))evidence.set(p.passageId,p);
  }
  state.evidence=[...evidence.values()];state.gaps=evidenceGaps(question,state.evidence);
  if(results.length&&results.every(x=>x.error==='tool_budget'))throw new Stop('tool_budget');
 }
 function finish(reason,answer){state.terminationReason=reason;state.answer=answer;state.findings=answer.findings;state.remaining=remaining();state.latencyMs=elapsed();event('termination',{reason,remaining:state.remaining,answer});return {state,trace};}
 event('start',{question,strategy,limits:budget,permissions:config.allowed,collections:config.collections,verification:verification??config.verification});
 try{
  if(budget.maxIterations<1)throw new Stop('iteration_budget');
  if(strategy==='rag'){
   state.iterations=1;await execute([{tool:'search_all',arguments:{query:question}}]);
  }else if(strategy==='workflow'){
   state.iterations=1;const interpreted=interpret(question,config.collections);state.plan=interpreted.queries;
   const calls=interpreted.collections.flatMap(c=>interpreted.queries.map(query=>({tool:'search_'+c,arguments:{query}})));
   if(interpreted.calculation&&config.allowed.includes('calculate'))calls.push({tool:'calculate',arguments:interpreted.calculation});
   event('application_plan',{interpretation:interpreted});await execute(calls);
  }else{
   if(strategy==='hybrid'&&/^(is it|is that|can i use it|will it)\b/i.test(question.trim()))return finish('clarification',fixed('clarify','Please specify the subject you mean.'));
   let stopped=false;
   while(state.iterations<budget.maxIterations){
    guard();state.iterations++;
    const d=await model('plan',modelInput(),decisionSchema);state.plan=d.subgoals;state.gaps=d.gaps;
    event('model_decision',{action:d.action,summary:d.summary,subgoals:d.subgoals,gaps:d.gaps});
    if(d.action!=='research'&&d.calls.length){event('decision_consistency',{action:d.action,override:'execute requested calls before accepting stop'});await execute(d.calls);continue;}
    if(d.action==='clarify')return finish('clarification',fixed('clarify',d.summary));
    if(d.action==='abstain')return finish('model_abstention',fixed('abstain',d.summary));
    if(d.action==='answer'){
     const gaps=evidenceGaps(question,state.evidence);
     if(strategy==='hybrid'&&(gaps.length||d.gaps.length)){
      event('sufficiency_check',{passed:false,heuristicGaps:gaps,modelGaps:d.gaps,semanticProof:false});
      if(d.calls.length){await execute(d.calls);continue;}
      return finish('evidence_gap',fixed('abstain','The requested facts are not fully established by the available evidence.'));
     }
     stopped=true;break;
    }
    if(!d.calls.length)return finish('no_progress',fixed('abstain','No valid next research step was supplied.'));
    await execute(d.calls);
   }
   if(!stopped)event('iteration_ceiling',{iterations:state.iterations});
  }
  guard();if(!state.evidence.length)return finish('empty_evidence',fixed('abstain','No supporting evidence was retrieved.'));
  const answer=await model('answer',modelInput(),answerSchema);
  const citations=validateCitations(answer,state.evidence);event('citation_validation',citations);
  if(!citations.valid)return finish('invalid_citation',fixed('abstain','The generated references failed validation.'));
  const policy=verification??config.verification;
  if(policy!=='off'&&answer.findings.length){
   const audit=await model('verify',{question,findings:answer.findings.map((f,findingIndex)=>({findingIndex,...f,evidence:state.evidence.filter(p=>f.citations.some(c=>c.passageId===p.passageId)).map(p=>({passageId:p.passageId,text:p.text}))}))},verifySchema);
   const disposition=auditDisposition(answer,audit),{flagged}=disposition;
   event('semantic_audit',{policy,...audit,...disposition});
   if(flagged&&policy==='abstain')return finish('verification_abstention',fixed('abstain','The optional verifier flagged unresolved support or extraction issues.'));
   if(flagged)answer.limitations.push('Optional automated verification flagged unresolved support or extraction issues; findings were preserved for review.');
  }
  return finish(answer.status==='abstain'?'answer_abstention':answer.status==='clarify'?'clarification':answer.status==='conflict'?'conflicting_evidence':'answered',answer);
 }catch(error){
  const reason=error.reason??'provider_error';event('error',{reason});
  return finish(reason,fixed('abstain','Research stopped: '+reason+'. No unsupported replacement facts were generated.'));
 }
}
