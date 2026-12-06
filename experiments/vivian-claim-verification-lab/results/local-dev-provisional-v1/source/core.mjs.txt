import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
export const root=new URL('./',import.meta.url);
export const json=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
export const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
export const fileHash=p=>createHash('sha256').update(readFileSync(new URL(p,root))).digest('hex');
export const write=(p,v,exclusive=false)=>writeFileSync(new URL(p,root),JSON.stringify(v,null,2)+'\n',exclusive?{flag:'wx'}:undefined);
export const corpus=json('data/corpus.v1.json');
export const passages=new Map(corpus.passages.map(p=>[p.passageId,p]));
export const CLASSES=['supported','contradicted','insufficient_evidence'];
export const NLI={model:'cross-encoder/nli-MiniLM2-L6-H768',revision:'b95119ce93d3e065de6214e38cd4a97b0f2f2c6d',maxLength:512,device:'cpu',threads:2};
export const LLM_MODEL='gpt-5.4-mini-2026-03-17';
export function evidenceFor(ids){return ids.map(id=>{const p=passages.get(id);if(!p)throw Error(id);return {passageId:id,title:p.title,text:p.text};});}
export const premise=evidence=>evidence.map(p=>`[${p.passageId}] ${p.title}\n${p.text}`).join('\n\n');
export function validateData(d,{split='dev',draft=false}={}){
 if(d.corpusSha256!==hash(corpus))throw Error('Corpus mismatch');
 const ids=new Set(),sources={dev:new Set(),test:new Set()};const families=new Map();
 for(const x of d.examples){
  if(ids.has(x.id)||!CLASSES.includes(x.expected)||!['dev','test'].includes(x.split))throw Error('Invalid example');ids.add(x.id);
  if(families.has(x.family)&&families.get(x.family)!==x.split)throw Error('Family leakage');families.set(x.family,x.split);
  for(const e of x.evidence){if(e.text!==passages.get(e.passageId)?.text||e.title!==passages.get(e.passageId)?.title)throw Error('Evidence changed');sources[x.split].add(e.passageId);}
  if(x.split===split&&(!draft||split==='test')&&(x.review?.status!=='approved'||x.review.hash!==hash({claim:x.claim,evidence:x.evidence,citations:x.citations,expected:x.expected,citationValid:x.citationValid})))throw Error('Human review required');
 }
 if([...sources.dev].some(id=>sources.test.has(id)))throw Error('Source fact leakage between dev and test');
 return d.examples.filter(x=>x.split===split);
}
