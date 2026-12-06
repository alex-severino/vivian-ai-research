import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const root=new URL('./',import.meta.url);
export const json=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
export const hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
export const fileHash=p=>createHash('sha256').update(readFileSync(new URL(p,root))).digest('hex');
export const write=(p,v)=>writeFileSync(new URL(p,root),JSON.stringify(v,null,2)+'\n',{flag:'wx'});
export const MODEL='gpt-5.4-mini-2026-03-17';
export const STRATEGIES=['rag','workflow','agent','hybrid'];
export const LIMITS={maxToolCalls:6,maxIterations:3,maxModelRequests:5,maxElapsedMs:30000,toolTimeoutMs:1500,maxRetries:1,maxTokens:100000,maxReservedUsd:.08,maxEvidence:12};
export const CONSUMERS={
 research:{allowed:['search_all','search_studio','search_science','search_project','calculate'],collections:['studio','science','project'],verification:'off',output:'findings'},
 studio:{allowed:['search_all','search_studio','calculate'],collections:['studio'],verification:'off',output:'findings'},
 literature:{allowed:['search_all','search_science'],collections:['science'],verification:'off',output:'evidence_brief'},
};
export function loadCorpus(){
 const studio=json('../vivian-retrieval-lab/data/corpus.v1.json').passages.map(p=>({...p,collection:'studio'}));
 return [...studio,...json('data/science-corpus.v1.json').passages,...json('data/project-corpus.v1.json').passages];
}
export function validateApproved(dataset,split){
 const selected=dataset.questions.filter(x=>x.split===split);
 const families=new Map();for(const q of dataset.questions){if(families.has(q.family)&&families.get(q.family)!==q.split)throw Error('Family leakage');families.set(q.family,q.split);}
 if(split==='test')for(const q of selected)if(q.review?.status!=='approved'||q.review.hash!==hash(referenceContent(q)))throw Error('Human reference approval required before held-out execution');
 return selected;
}
export const referenceContent=q=>({question:q.question,consumer:q.consumer,expected:q.expected,requirements:q.requirements,relevantPassageIds:q.relevantPassageIds});
