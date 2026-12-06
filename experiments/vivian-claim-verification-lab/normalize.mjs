import {hash} from './core.mjs';
export function canonicalRows(rows,dataset){
 return rows.map((row,index)=>{
  const candidates=dataset.examples.filter(x=>x.family===row.family&&x.claim===row.claim&&hash(x.evidence)===hash(row.evidence));
  if(candidates.length!==1)throw Error('Cannot uniquely recover stable example identity');
  const x=candidates[0];const expected=row.strategy==='citation'?x.citationValid:x.expected;
  if(expected!==row.expected)throw Error('Reference annotation changed unexpectedly');
  if(typeof row.id==='string'&&row.id!==x.id)throw Error('Conflicting stable ID');
  return {...row,id:x.id,rawRowIndex:index,rawTransportId:row.id,identityRecoveredFromContent:typeof row.id==='number'};
 });
}
