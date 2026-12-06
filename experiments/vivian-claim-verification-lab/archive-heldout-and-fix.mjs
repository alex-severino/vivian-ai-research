import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {root,json,fileHash,write} from './core.mjs';
const f=json('data/evaluation.frozen.v1.json');const folder=new URL('results/heldout-reviewed-v2/source/',root);mkdirSync(folder);
for(const [p,h] of Object.entries(f.sourceHashes)){
 if(fileHash(p)!==h)throw Error('Executed source changed before archival: '+p);
 writeFileSync(new URL(p+'.txt',folder),readFileSync(new URL(p,root)),{flag:'wx'});
}
const path='local-nli.mjs',before=fileHash(path);let text=readFileSync(new URL(path,root),'utf8');
text=text.replace("export function createNli(","export function normalizeNliPayload(result){const {id:workerRequestId,...payload}=result;return {...payload,workerRequestId};}\nexport function createNli(");
text=text.replace('return {...result,latencyMs:performance.now()-t,costUsd:0};','return {...normalizeNliPayload(result),latencyMs:performance.now()-t,costUsd:0};');
writeFileSync(new URL(path,root),text);
write('results/nli-transport-fix.v1.json',{reason:'The raw worker id overwrote the stable example id in benchmark logging. Raw outputs are preserved. Canonical rows recover IDs by unique family + exact claim + evidence hash, without using predictions.',path,before,after:fileHash(path),changed:'Rename returned worker transport id to workerRequestId; no model, premise, hypothesis, probabilities, class decision or timing rule changed.',sourceArchive:'results/heldout-reviewed-v2/source/',newInferenceCalls:0},true);
console.log('Archived exact frozen execution source; fixed worker ID naming without changing or repeating predictions.');
