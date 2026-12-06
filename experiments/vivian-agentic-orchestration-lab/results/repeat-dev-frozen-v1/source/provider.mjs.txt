import {appendFileSync,existsSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {root,json,hash,MODEL} from './core.mjs';
import {PLAN_PROMPT,ANSWER_PROMPT,VERIFY_PROMPT} from './prompts.mjs';
import {decisionSchema,answerSchema,verifySchema} from './schema.mjs';
import {JUDGE_PROMPT,judgeSchema} from './scoring.mjs';
const definitions={plan:{prompt:PLAN_PROMPT,schema:decisionSchema,maxOutput:650},answer:{prompt:ANSWER_PROMPT,schema:answerSchema,maxOutput:650},verify:{prompt:VERIFY_PROMPT,schema:verifySchema,maxOutput:650},judge:{prompt:JUDGE_PROMPT,schema:judgeSchema,maxOutput:650}};
export function createProvider(){
 const ledger=new URL('results/api-ledger.jsonl',root);
 function bodyFor(kind,input){const d=definitions[kind];if(!d)throw Error('Unknown model operation');return {model:MODEL,store:false,reasoning:{effort:'none'},max_output_tokens:d.maxOutput,instructions:d.prompt,input:JSON.stringify(input),text:{format:{type:'json_schema',name:'research_'+kind,strict:true,schema:d.schema}}};}
 function quote(kind,input){const body=bodyFor(kind,input),bytes=Buffer.byteLength(JSON.stringify(body));if(bytes>24000)throw Object.assign(Error('Model input too large'),{reason:'input_limit'});return {maximumUsd:((bytes+512)*.75+body.max_output_tokens*4.5)/1e6,maximumTokens:bytes+512+body.max_output_tokens};}
 return {quote,async complete(kind,input,{signal}={}){
  const auth=json('review/api-authorization.v1.json');
  if(auth.status!=='approved'||auth.explicitUserApproval!==true||auth.project!==3||!process.env.OPENAI_API_KEY)throw Error('New explicit Project 3 authorization and local key required');
  const bound=quote(kind,input),records=existsSync(ledger)?readFileSync(ledger,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[];
  const reserved=records.filter(x=>x.event==='reservation').reduce((s,x)=>s+x.maximumUsd,0);
  if(records.filter(x=>x.event==='reservation').length>=634)throw Object.assign(Error('Global request ceiling'),{reason:'global_request_budget'});
  if(reserved+bound.maximumUsd>auth.maximumUsd)throw Object.assign(Error('Global monetary cap'),{reason:'global_money_budget'});
  const requestId=hash({sequence:records.length,at:Date.now(),input:hash(input)}).slice(0,24);
  appendFileSync(ledger,JSON.stringify({event:'reservation',requestId,kind,model:MODEL,inputSha256:hash(input),...bound,at:new Date().toISOString()})+'\n');
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY.trim(),'Content-Type':'application/json'},body:JSON.stringify(bodyFor(kind,input)),signal});
  if(!response.ok)throw Object.assign(Error('Provider HTTP '+response.status),{transient:[429,500,502,503].includes(response.status)});
  const raw=await response.json(),usage=raw.usage,costUsd=usage?(usage.input_tokens*.75+usage.output_tokens*4.5)/1e6:null;
  const meta={requestId,responseId:raw.id,model:raw.model,status:raw.status,usage:usage??null,costUsd,maximumUsd:bound.maximumUsd};
  appendFileSync(ledger,JSON.stringify({event:'completion',kind,...meta,at:new Date().toISOString()})+'\n');
  const text=(raw.output??[]).flatMap(x=>x.content??[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
  mkdirSync(new URL('results/provider-responses/',root),{recursive:true});
  writeFileSync(new URL('results/provider-responses/'+requestId+'.json',root),JSON.stringify({...meta,outputText:text,incompleteDetails:raw.incomplete_details??null},null,2)+'\n',{flag:'wx'});
  // Store only returned public answer text/metadata, never private reasoning items or request headers.
  if(raw.status!=='completed'||!text)throw Object.assign(Error('Incomplete provider response; reservation retained'),{reason:raw.status!=='completed'?'incomplete_model':'empty_model_output',meta});
  let output;try{output=JSON.parse(text);}catch{throw Object.assign(Error('Malformed JSON'),{reason:'malformed_model',meta});}
  return {output,...meta};
 }};
}
