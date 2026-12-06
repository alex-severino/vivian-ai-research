import assert from 'node:assert/strict';
import { test } from 'node:test';
import { confidence, decisions, thresholdSweep } from './analyze-abstention.mjs';
const sample=(score,answerable,strategy='lexical')=>({strategy,answerable,matches:[{lexicalScore:score,score,rerankScore:score}],metrics:{8:{hitRate:answerable?1:null}}});
test('threshold replay exposes false acceptance versus false refusal trade-off',()=>{
 const rows=[sample(2,true),sample(3,true),sample(1,false),sample(4,false)];
 const baseline=decisions(rows,1);
 assert.equal(baseline.trueAccept,2);assert.equal(baseline.falseAccept,2);
 assert.equal(baseline.negativeRejection,0);assert.equal(baseline.falseAbstentionRate,0);
 const stricter=decisions(rows,2);
 assert.equal(stricter.trueAccept,2);assert.equal(stricter.falseAccept,1);
 assert.equal(stricter.trueAbstain,1);assert.equal(stricter.balancedAccuracy,.75);
 const rejectAll=decisions(rows,4.0001);
 assert.equal(rejectAll.trueAbstain,2);assert.equal(rejectAll.falseAbstain,2);
 assert.equal(rejectAll.balancedAccuracy,.5);
 assert.equal(Math.max(...thresholdSweep(rows).map(p=>p.balancedAccuracy)),.75);
});
test('replay uses the original score type and handles no retrieved evidence',()=>{
 assert.equal(confidence({...sample(3,true),strategy:'rerank',matches:[{score:.4,rerankScore:-2}]}),-2);
 assert.equal(confidence({...sample(.4,true,'hybrid'),matches:[{score:.4},{score:.8}]}),.8);
 const result=decisions([{...sample(3,true),matches:[]}],1);
 assert.equal(result.falseAbstain,1);assert.equal(result.negativeRejection,null);
 assert.equal(result.balancedAccuracy,null);
});
