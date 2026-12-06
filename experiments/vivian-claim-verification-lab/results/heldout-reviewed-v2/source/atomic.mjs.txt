import {validateCitations} from './citations.mjs';
export function segments(answer){return [...new Intl.Segmenter('en',{granularity:'sentence'}).segment(answer)].map(({segment,index},i)=>({id:'s'+i,text:segment,start:index,end:index+segment.length}));}
const numbers=text=>text.match(/\d+(?:[.,]\d+)*/g)??[];
export function attachAtoms(answerId,answer,citations,output){
 const parts=segments(answer),allowed=new Set(citations.map(c=>c.passageId));
 return output.atoms.map((a,i)=>{
  const part=parts.find(p=>p.id===a.segmentId);const errors=[];
  if(!part)errors.push('unknown_source_segment');
  if(a.passageIds.some(id=>!allowed.has(id)))errors.push('invented_citation');
  if(numbers(a.claim).some(n=>!numbers(part?.text??'').includes(n)))errors.push('invented_number');
  return {id:`${answerId}-a${i+1}`,parentAnswerId:answerId,originalAnswer:answer,claim:a.claim,segmentId:a.segmentId,sourceStart:part?.start??null,sourceEnd:part?.end??null,sourceText:part?.text??null,passageIds:a.passageIds,alignmentErrors:errors};
 });
}
export async function extractAnswer(llm,input){
 const result=await llm.extract({answer:input.answer,segments:segments(input.answer),citations:input.citations.map(c=>({passageId:c.passageId}))});
 return {...result,atoms:attachAtoms(input.id,input.answer,input.citations,result.output)};
}
export async function verifyAnswer(input,atoms,verify,{maxAttempts=1}={}){
 if(!Number.isInteger(maxAttempts)||maxAttempts<1||maxAttempts>2)throw Error('Verification bound must be 1 or 2');
 // This experiment uses one removal pass. It never fabricates or regenerates replacement facts.
 const decisions=[];
 for(const atom of atoms){
  const ids=new Set(atom.passageIds);const evidence=input.evidence.filter(e=>ids.has(e.passageId));
  const citations=input.citations.filter(c=>ids.has(c.passageId));
  const validity=validateCitations({evidence,citations});
  const result=atom.alignmentErrors.length||!validity.valid?null:await verify({claim:atom.claim,evidence,citations});
  const accepted=!!result&&result.label==='supported'&&result.quoteValid!==false;
  decisions.push({atom,citation:validity,verification:result,action:accepted?'accept':'flag',accepted});
 }
 const kept=[],removed=[];
 for(const part of segments(input.answer)){
  const linked=decisions.filter(d=>d.atom.segmentId===part.id);
  const numeralCoverage=numbers(part.text).every(n=>linked.some(d=>numbers(d.atom.claim).includes(n)));
  if(linked.length&&linked.every(d=>d.accepted)&&numeralCoverage)kept.push(part);else removed.push({...part,reason:!linked.length?'no_extracted_claim':!numeralCoverage?'uncovered_number':'claim_flagged'});
 }
 const answer=kept.map(p=>input.answer.slice(p.start,p.end)).join('').trim();
 return {attempts:1,maxAttempts,policy:'Remove whole original sentence if any extracted atom fails or a number is uncovered; no replacement generation',decisions,keptSegments:kept,removedSegments:removed,answer:answer||'The supplied evidence does not support a verified answer.',abstained:!answer,outputUsesOriginalSegmentsOnly:!answer||kept.every(p=>input.answer.slice(p.start,p.end)===p.text)};
}
export const normalized=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9]+/g,' ').trim();
export function extractionAgreement(gold,predicted){
 const expected=new Set(gold.map(x=>normalized(x.claim))),actual=new Set(predicted.map(x=>normalized(x.claim)));
 const hit=[...actual].filter(x=>expected.has(x)).length;
 return {referenceAtoms:expected.size,extractedAtoms:actual.size,exactWordingMatches:hit,exactWordingPrecision:actual.size?hit/actual.size:null,exactWordingRecall:expected.size?hit/expected.size:null,alignedRate:predicted.length?predicted.filter(a=>!a.alignmentErrors.length).length/predicted.length:null,limitation:'Normalized exact wording is a conservative agreement proxy; semantically equivalent paraphrases can be counted as mismatches.'};
}
