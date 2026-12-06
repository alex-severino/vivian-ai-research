import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { root,json,hash,LLM_MODEL } from './core.mjs';
import { VERIFY_PROMPT,VERIFY_SCHEMA,EXTRACT_PROMPT,EXTRACT_SCHEMA,GENERATE_PROMPT,GENERATE_SCHEMA } from './prompts.mjs';
export function createLlm(){
 const ledger=new URL('results/api-ledger.jsonl',root);
 async function call(kind,instructions,input,{schema,name,maxOutput=384}={}){
  const auth=json('review/api-authorization.v1.json');
  if(auth.status!=='approved'||auth.explicitUserApproval!==true||!process.env.OPENAI_API_KEY)throw Error('Explicit Project 2 API approval and local key required');
  const body={model:LLM_MODEL,store:false,reasoning:{effort:'none'},max_output_tokens:maxOutput,instructions,input:JSON.stringify(input),...(schema?{text:{format:{type:'json_schema',name,strict:true,schema}}}:{})};
  const bytes=Buffer.byteLength(JSON.stringify(body));
  const maximumUsd=((bytes+256)*.75+maxOutput*4.5)/1e6;
  const previous=existsSync(ledger)?readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[];
  const reserved=previous.filter(x=>x.event==='reservation').reduce((s,x)=>s+x.maximumUsd,0);
  if(reserved+maximumUsd>auth.maximumUsd)throw Error('Project 2 conservative budget exhausted before request');
  const requestId=`${Date.now()}-${previous.length}`;
  appendFileSync(ledger,JSON.stringify({event:'reservation',requestId,kind,maximumUsd,model:LLM_MODEL,inputSha256:hash(input),at:new Date().toISOString()})+'\n');
  const t=performance.now();
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY.trim()}`,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(60000)});
  if(!response.ok)throw Error(`OpenAI HTTP ${response.status}`);
  const result=await response.json();
  const text=(result.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
  const u=result.usage;const costUsd=u?(u.input_tokens*.75+u.output_tokens*4.5)/1e6:null;
  const meta={requestId,responseId:result.id,model:result.model,usage:u??null,costUsd,latencyMs:performance.now()-t,maximumUsd,status:result.status};
  appendFileSync(ledger,JSON.stringify({event:'completion',...meta,kind,at:new Date().toISOString()})+'\n');
  if(result.status!=='completed'||!text)throw Error('Incomplete model output; charged usage remains in ledger');
  const output=schema?JSON.parse(text):text;return {output,...meta};
 }
 return {
  async verify(example){
   const r=await call('verification',VERIFY_PROMPT,{claim:example.claim,evidence:example.evidence},{schema:VERIFY_SCHEMA,name:'claim_verification'});
   const quoteValid=r.output.quotes.every(q=>example.evidence.some(e=>e.passageId===q.passageId&&(e.text.includes(q.excerpt)||e.title.includes(q.excerpt)))&&q.excerpt.trim().length>0);
   const decisiveQuotes=r.output.label==='insufficient_evidence'||r.output.quotes.length>0;
   return {...r,...r.output,quoteValid:quoteValid&&decisiveQuotes};
  },
  extract:input=>call('extraction',EXTRACT_PROMPT,input,{schema:EXTRACT_SCHEMA,name:'atomic_claims',maxOutput:768}),
  generate:input=>call('generation',GENERATE_PROMPT,input,{schema:GENERATE_SCHEMA,name:'experimental_answer',maxOutput:384}),
 };
}
