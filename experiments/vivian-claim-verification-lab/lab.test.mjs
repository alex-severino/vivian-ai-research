import assert from 'node:assert/strict';
import {test} from 'node:test';
import {classification,citationMetrics} from './metrics.mjs';
import {validateCitations} from './citations.mjs';
import {json,validateData} from './core.mjs';
test('three-class metrics have hand-calculable precision, recall, F1 and confusion',()=>{
 const rows=[['supported','supported'],['supported','contradicted'],['contradicted','contradicted'],['contradicted','insufficient_evidence'],['insufficient_evidence','supported'],['insufficient_evidence','insufficient_evidence']].map(([expected,predicted])=>({expected,predicted,latencyMs:1,costUsd:0}));
 const m=classification(rows);assert.equal(m.accuracy,.5);assert.equal(m.macroF1,.5);
 for(const c of Object.values(m.perClass)){assert.equal(c.precision,.5);assert.equal(c.recall,.5);assert.equal(c.f1,.5);}
 assert.equal(m.falseAcceptanceOfUnsupported,.25);assert.equal(m.falseRejectionOfSupported,.5);
 assert.equal(m.confusion.supported.contradicted,1);assert.equal(m.unsupportedDetection.recall,.75);
});
test('empty metrics and errors never count as semantic support',()=>{
 assert.equal(classification([]).accuracy,null);
 const m=classification([{expected:'supported',predicted:'error',latencyMs:1,costUsd:null}]);assert.equal(m.accuracy,0);assert.equal(m.falseRejectionOfSupported,1);assert.equal(m.errors,1);assert.equal(m.costUsd.unpriced,1);
 assert.throws(()=>classification([{expected:'neutral',predicted:'supported'}]));
});
test('citation checks validate provenance and fields, not semantic truth',()=>{
 const d=json('data/benchmark.v1.json');
 const right=d.examples.find(x=>x.id==='photo-rag-1');const wrong=d.examples.find(x=>x.id==='photo-rag-2');
 assert.equal(validateCitations(right).valid,true);assert.equal(validateCitations(wrong).valid,true);
 for(const x of d.examples)assert.equal(validateCitations(x).valid,x.citationValid,x.id);
 assert.deepEqual(citationMetrics([{expected:true,predicted:true},{expected:false,predicted:true},{expected:false,predicted:false},{expected:true,predicted:false}]),{n:4,tp:1,fp:1,fn:1,tn:1,accuracy:.5,precision:.5,recall:.5});
});
test('source-fact families and held-out gates are enforced',()=>{
 const d=json('data/benchmark.v1.json');assert.equal(d.examples.length,56);assert.equal(validateData(d,{draft:true}).length,44);
 assert.throws(()=>validateData(d,{split:'test',draft:true}),/review/);
 const changed=structuredClone(d);changed.examples[0].split='test';assert.throws(()=>validateData(changed,{draft:true}),/Family leakage/);
 const stale=structuredClone(d);stale.examples[0].evidence[0].text+=' altered';assert.throws(()=>validateData(stale,{draft:true}),/Evidence changed/);
});

import {attachAtoms,verifyAnswer,extractionAgreement} from './atomic.mjs';
test('atomic alignment and conservative removal prevent replacement-fact invention',async()=>{
 const answer='Photo Rag is cotton and costs £25.';
 const d=json('data/benchmark.v1.json').examples.find(x=>x.id==='photo-rag-1');
 const input={id:'fixture',answer,evidence:d.evidence,citations:d.citations};
 const atoms=attachAtoms(input.id,answer,input.citations,{atoms:[{claim:'Photo Rag is cotton.',segmentId:'s0',passageIds:d.sourcePassageIds},{claim:'Photo Rag costs £25.',segmentId:'s0',passageIds:d.sourcePassageIds}]});
 const result=await verifyAnswer(input,atoms,async x=>({label:x.claim.includes('25')?'insufficient_evidence':'supported'}));
 assert.equal(result.abstained,true);assert.equal(result.attempts,1);assert.equal(result.keptSegments.length,0);
 const invented=attachAtoms('fixture',answer,input.citations,{atoms:[{claim:'Photo Rag costs £30.',segmentId:'s0',passageIds:d.sourcePassageIds}]});assert.ok(invented[0].alignmentErrors.includes('invented_number'));
 await assert.rejects(()=>verifyAnswer(input,atoms,async()=>({label:'supported'}),{maxAttempts:3}));
 const m=extractionAgreement([{claim:'Photo Rag is cotton.'}],[{claim:'Photo Rag is cotton',alignmentErrors:[]},{claim:'It costs £25',alignmentErrors:[]}]);assert.equal(m.exactWordingPrecision,.5);assert.equal(m.exactWordingRecall,1);
});

import {canonicalRows} from './normalize.mjs';
import {normalizeNliPayload} from './local-nli.mjs';
test('NLI transport IDs cannot overwrite stable identities; original rows are preserved',()=>{
 const d=json('data/benchmark.v2.json'),x=d.examples[0];
 const raw={id:0,family:x.family,claim:x.claim,evidence:x.evidence,strategy:'nli',expected:x.expected,predicted:'supported'};
 const fixed=canonicalRows([raw],d)[0];assert.equal(fixed.id,x.id);assert.equal(fixed.rawTransportId,0);assert.equal(raw.id,0);
 const payload=normalizeNliPayload({id:4,label:'supported'});assert.equal(payload.id,undefined);assert.equal(payload.workerRequestId,4);assert.equal(payload.label,'supported');
 assert.throws(()=>canonicalRows([{...raw,claim:'not an existing claim'}],d));
});
