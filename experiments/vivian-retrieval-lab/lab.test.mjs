import assert from 'node:assert/strict';
import { test } from 'node:test';
import { metrics, aggregate, percentile } from './metrics.mjs';
import { loadSnapshot, validateDataset, json, digest } from './snapshot.mjs';
import { createStrategies, canonicalRrf } from './strategies.mjs';
import { createProviders, guardedRewrite } from './providers.mjs';
import { hybridRetrieve, createLexicalSearch } from '../../src/features/studio/hybrid-search.ts';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
test('manually calculable graded ranking at k=3',()=>{
 const result=metrics(['wrong','b','a'],{a:2,b:1,c:2},3);
 close(result.precision,2/3);close(result.recall,2/3);close(result.hitRate,1);close(result.mrr,1/2);
 close(result.ndcg,(1/Math.log2(3)+3/2)/(3+3/Math.log2(3)+1/2));
});
test('perfect, missed, short, empty rankings and duplicate protection',()=>{
 assert.deepEqual(metrics(['a'],{a:2},1),{precision:1,recall:1,hitRate:1,mrr:1,ndcg:1});
 assert.equal(metrics(['a'],{a:2},3).precision,1/3);
 assert.equal(metrics(['x'],{a:2},1).mrr,0);
 assert.equal(metrics([],{a:2},8).recall,0);
 assert.throws(()=>metrics(['a','a'],{a:2},3));
 assert.throws(()=>metrics([],{a:3},1));
 assert.throws(()=>metrics([],{},0));
});
test('no relevant passages means undefined recall/MRR/nDCG, not a successful query',()=>{
 assert.deepEqual(metrics(['x'],{},5),{precision:0,recall:null,hitRate:null,mrr:null,ndcg:null});
 const base={latencyMs:1,costUsd:0,matches:[],metrics:Object.fromEntries([1,3,5,8].map(k=>[k,metrics(['a'],{a:2},k)]))};
 const a=aggregate([{...base,answerable:true,abstained:false},{...base,answerable:false,abstained:true}]);
 assert.equal(a.metrics[5].recall,1); assert.equal(a.negatives.correctAbstentionRate,1);
});
test('nearest rank p50/p95 and empty distributions',()=>{
 assert.equal(percentile([5,1,4,3,2],.5),3);assert.equal(percentile(Array.from({length:20},(_,i)=>i+1),.95),19);
 assert.equal(percentile([],.95),null);assert.throws(()=>percentile([1],0));
});
test('snapshot integrity and dataset partition/review gates',()=>{
 const {corpus,manifest}=loadSnapshot();const dataset=json('data/questions.v1.json');
 assert.equal(dataset.questions.length,60);
 const counts={};for(const q of dataset.questions)counts[q.category]=(counts[q.category]??0)+1;
 assert.deepEqual(Object.values(counts),[10,10,10,10,10,10]);
 assert.equal(validateDataset(dataset,corpus,manifest,{allowDraft:true}).length,48);
 assert.throws(()=>validateDataset(dataset,corpus,manifest));
 assert.throws(()=>validateDataset(dataset,corpus,manifest,{allowDraft:true,split:'test'}));
 const copy=structuredClone(dataset);copy.questions[0].relevance.unknown=2;
 assert.throws(()=>validateDataset(copy,corpus,manifest,{allowDraft:true}));
 const approved=structuredClone(dataset);
 for(const q of approved.questions)q.review={status:'approved',reviewer:'test only',reviewedAt:'2026-12-05',labelSha256:digest({question:q.question,answerable:q.answerable,relevance:q.relevance,expectedEvidence:q.expectedEvidence})};
 assert.equal(validateDataset(approved,corpus,manifest,{split:'test'}).length,12);
 approved.questions.find(q=>q.split==='test').question+=' Changed';
 assert.throws(()=>validateDataset(approved,corpus,manifest,{split:'test'}));
});
test('canonical fusion admits lexical-only passages',()=>{
 const m=id=>({record:{passageId:id},score:.5});
 const result=canonicalRrf([m('a')],[m('b'),m('a')],8);
 assert.equal(result[0].record.passageId,'a');assert.equal(result[1].record.passageId,'b');
});
test('lab production hybrid is identical to the actual production function',async()=>{
 const snapshot=loadSnapshot();const query='What is Photo Rag 308 gsm?';
 const vector=snapshot.index.vectors.find(v=>v.passageId==='gc-fine-art-papers#photo-rag').values;
 // Fixture verifies adapter equivalence only; not benchmark evidence or a real embedded query.
 const embed=async()=>({vectors:[vector],usage:{costUsd:0}});
 const retrieve=createStrategies({...snapshot,providers:{embed}});
 const got=await retrieve('hybrid',query);
 const expected=await hybridRetrieve(query,AbortSignal.timeout(1000),{embed:async()=>[vector],semantic:snapshot.semantic,lexical:createLexicalSearch(snapshot.corpus.passages),limit:8,minimumSimilarity:.3});
 assert.deepEqual(got.matches,expected);
});
test('rewrites preserve numbers and identifiers or fall back; paid calls opt in',async()=>{
 assert.equal(guardedRewrite('HP Z9+ at 300 PPI','printer size').fallback,true);
 assert.equal(guardedRewrite('do not crop, only fit','crop and fit').fallback,true);
 assert.equal(guardedRewrite('use sRGB at 90%','use RGB at 90').fallback,true);
 assert.equal(guardedRewrite('HP Z9+ at 300 PPI','HP Z9+ print 300 PPI').fallback,false);
 const provider=createProviders();await assert.rejects(()=>provider.embed(['hello'],AbortSignal.timeout(1000)),/Paid API disabled/);
});

test('canonical lexical-only candidates retain cosine separately from BM25',async()=>{
 const snapshot=loadSnapshot();
 const source=createLexicalSearch(snapshot.corpus.passages)('Photo Rag specifications').slice(0,20);
 assert.ok(source.length>0);
 // All candidates deliberately fall below the semantic cutoff; verify union admission
 // and score units. This fixture tests the bug, never benchmarks retrieval quality.
 const semantic=()=>source.map((m,i)=>({record:m.record,score:.2-i*.001}));
 const embed=async()=>({vectors:[snapshot.index.vectors[0].values],usage:{costUsd:0}});
 const retrieve=createStrategies({...snapshot,semantic,providers:{embed}});
 const got=await retrieve('hybrid-canonical','Photo Rag specifications');
 assert.equal(got.matches.length,8);
 assert.ok(got.matches.every(m=>m.score>=-1&&m.score<=1&&m.lexicalScore>0));
 assert.equal(got.abstained,true);
});
