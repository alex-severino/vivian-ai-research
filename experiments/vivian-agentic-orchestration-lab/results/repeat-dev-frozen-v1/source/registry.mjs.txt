import {createLexicalSearch} from '../../src/features/studio/hybrid-search.ts';
import {object,string,assertSchema,citationSchema,array} from './schema.mjs';
import {hash} from './core.mjs';
export const searchSchema=object({query:string});
export const calculateSchema=object({widthPx:{type:'number'},heightPx:{type:'number'},ppi:{type:'number'}});
export const signature=call=>call.tool+':'+JSON.stringify(Object.fromEntries(Object.entries(call.arguments).sort().map(([k,v])=>[k,typeof v==='string'?v.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' '):v])));
export function validateCitations(answer,evidence){
 const errors=[];const byId=new Map(evidence.map(e=>[e.passageId,e]));
 if(['answer','conflict'].includes(answer.status)&&!answer.findings.length)errors.push('no_findings');
 for(const [i,f]of answer.findings.entries()){
  if(!f.citations.length)errors.push(`finding_${i}:missing_citation`);
  for(const c of f.citations){const p=byId.get(c.passageId);if(!p)errors.push(`finding_${i}:unknown_passage`);else if(!c.excerpt.trim()||!p.text.includes(c.excerpt))errors.push(`finding_${i}:excerpt_mismatch`);}
 }
 return {valid:errors.length===0,errors,semanticSupport:'not_assessed'};
}
/** @returns {Map<string, import('./contracts.ts').ToolDefinition>} */
export function createRegistry(corpus,{limit=4}={}){
 const rankers=new Map();
 const search=collection=>async({query},context)=>{
  if(!query.trim()||query.length>400)throw Error('invalid_arguments');
  const allowed=context.collections.filter(c=>collection==='all'||c===collection);
  const key=allowed.join(',');
  if(!rankers.has(key))rankers.set(key,createLexicalSearch(corpus.filter(p=>allowed.includes(p.collection)).map(p=>({...p,aliases:p.aliases??[]}))));
  const ranked=rankers.get(key)(query).sort((a,b)=>b.score-a.score||a.record.passageId.localeCompare(b.record.passageId));
  return {passages:ranked.slice(0,limit).map(({record,score})=>({...record,retrievalScore:score})),totalMatches:ranked.length};
 };
 const registry=new Map();
 for(const c of ['all','studio','science','project']){
  const name='search_'+c;registry.set(name,{name,description:`BM25 search ${c==='all'?'all permitted source collections':c+' passages'}; top ${limit}; no live network; topic relevance does not prove support.`,inputSchema:searchSchema,execute:search(c)});
 }
 registry.set('calculate',{name:'calculate',description:'Exact width/height in millimetres from explicitly supplied positive pixel dimensions and PPI.',inputSchema:calculateSchema,execute:async input=>{
  for(const v of Object.values(input))if(!Number.isFinite(v)||v<=0||v>1000000)throw Error('invalid_arguments');
  const widthMm=input.widthPx/input.ppi*25.4,heightMm=input.heightPx/input.ppi*25.4;
  return {passages:[{passageId:'calculation#'+hash(input).slice(0,12),documentId:'calculator',collection:'calculation',title:'Deterministic print calculation',aliases:[],text:`At ${input.ppi} PPI, ${input.widthPx} × ${input.heightPx} pixels gives ${widthMm.toFixed(1)} × ${heightMm.toFixed(1)} mm.`,input,values:{widthMm,heightMm}}],totalMatches:1};
 }});
 return registry;
}
// Postprocessors share explicit contracts but cannot be selected to bypass research-tool permissions.
export const postprocessorContracts={
 citationValidation:{inputSchema:object({citations:array(citationSchema)}),semantic:false},
 claimVerification:{labels:['supported','contradicted','insufficient_evidence'],policy:['off','flag','abstain'],fallible:true},
};
export function validateCall(call,registry,allowed){
 if(!registry.has(call.tool))return 'unknown_tool';
 if(!allowed.includes(call.tool))return 'disallowed_tool';
 try{assertSchema(call.arguments,registry.get(call.tool).inputSchema);}catch{return 'invalid_arguments';}
 if(call.tool.startsWith('search_')&&(!call.arguments.query.trim()||call.arguments.query.length>400))return 'invalid_arguments';
 if(call.tool==='calculate'&&Object.values(call.arguments).some(v=>v<=0||v>1000000))return 'invalid_arguments';
 return null;
}
