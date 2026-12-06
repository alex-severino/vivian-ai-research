export {mean,percentile} from '../vivian-retrieval-lab/metrics.mjs';
import {CLASSES} from './core.mjs';
import {mean,percentile} from '../vivian-retrieval-lab/metrics.mjs';
const ratio=(n,d)=>d?n/d:null;
export function classification(rows){
 if(rows.some(r=>!CLASSES.includes(r.expected)||![...CLASSES,'error'].includes(r.predicted)))throw Error('Invalid classification label');
 const confusion=Object.fromEntries(CLASSES.map(a=>[a,Object.fromEntries([...CLASSES,'error'].map(b=>[b,0]))]));
 for(const r of rows)confusion[r.expected][r.predicted]++;
 const perClass=Object.fromEntries(CLASSES.map(label=>{
  const tp=rows.filter(r=>r.expected===label&&r.predicted===label).length,fp=rows.filter(r=>r.expected!==label&&r.predicted===label).length,fn=rows.filter(r=>r.expected===label&&r.predicted!==label).length;
  const precision=tp+fp?tp/(tp+fp):0,recall=tp+fn?tp/(tp+fn):0;
  return [label,{tp,fp,fn,precision,recall,f1:precision+recall?2*precision*recall/(precision+recall):0,support:tp+fn}];
 }));
 const supported=rows.filter(r=>r.expected==='supported'),unsupported=rows.filter(r=>r.expected!=='supported');
 const binary=positive=>{const tp=rows.filter(r=>positive(r.expected)&&positive(r.predicted)).length,fp=rows.filter(r=>!positive(r.expected)&&positive(r.predicted)).length,fn=rows.filter(r=>positive(r.expected)&&!positive(r.predicted)).length;return {tp,fp,fn,precision:ratio(tp,tp+fp),recall:ratio(tp,tp+fn)};};
 return {n:rows.length,accuracy:ratio(rows.filter(r=>r.expected===r.predicted).length,rows.length),macroF1:mean(Object.values(perClass).map(r=>r.f1)),perClass,confusion,
 falseAcceptanceOfUnsupported:ratio(unsupported.filter(r=>r.predicted==='supported').length,unsupported.length),falseRejectionOfSupported:ratio(supported.filter(r=>r.predicted!=='supported').length,supported.length),unsupportedDetection:binary(x=>x==='contradicted'||x==='insufficient_evidence'),contradictionDetection:binary(x=>x==='contradicted'),errors:rows.filter(r=>r.predicted==='error').length,
 latencyMs:{p50:percentile(rows.map(r=>r.latencyMs).filter(Number.isFinite),.5),p95:percentile(rows.map(r=>r.latencyMs).filter(Number.isFinite),.95),max:rows.length?Math.max(...rows.map(r=>r.latencyMs)):null},costUsd:{known:rows.reduce((s,r)=>s+(r.costUsd??0),0),unpriced:rows.filter(r=>r.costUsd===null).length}};
}
export function citationMetrics(rows){
 const tp=rows.filter(r=>r.expected&&r.predicted).length,fp=rows.filter(r=>!r.expected&&r.predicted).length,fn=rows.filter(r=>r.expected&&!r.predicted).length,tn=rows.filter(r=>!r.expected&&!r.predicted).length;
 return {n:rows.length,tp,fp,fn,tn,accuracy:ratio(tp+tn,rows.length),precision:ratio(tp,tp+fp),recall:ratio(tp,tp+fn)};
}
