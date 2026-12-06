import { passages } from './core.mjs';
export function validateCitations(example){
 const errors=[];
 if(!Array.isArray(example.citations)||!example.citations.length)errors.push('missing_citation');
 const evidence=new Map((example.evidence??[]).map(p=>[p.passageId,p]));
 for(const [i,c] of (example.citations??[]).entries()){
  if(!c||typeof c.passageId!=='string'||!c.passageId||typeof c.excerpt!=='string'||!c.excerpt){errors.push(`citation_${i}:required_field`);continue;}
  const p=passages.get(c.passageId),given=evidence.get(c.passageId);
  if(!p)errors.push(`citation_${i}:unknown_passage`);
  else if(!given)errors.push(`citation_${i}:not_in_supplied_evidence`);
  else if(given.text!==p.text||given.title!==p.title||!p.text.includes(c.excerpt)||!given.text.includes(c.excerpt))errors.push(`citation_${i}:evidence_mismatch`);
 }
 return {valid:errors.length===0,errors,semanticSupport:'not_assessed'};
}
