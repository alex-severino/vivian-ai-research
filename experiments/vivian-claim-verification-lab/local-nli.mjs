import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { performance } from 'node:perf_hooks';
import { root,premise } from './core.mjs';
export function normalizeNliPayload(result){const {id:workerRequestId,...payload}=result;return {...payload,workerRequestId};}
export function createNli(python=new URL('.venv/bin/python',root).pathname){
 let child,id=0;const pending=new Map();
 function start(){
  child=spawn(python,[new URL('nli.py',root).pathname],{stdio:['pipe','pipe','inherit'],env:process.env});
  const fail=e=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error(e?.message??'NLI worker stopped'));}pending.clear();};child.on('error',fail);child.on('exit',()=>fail());
  createInterface({input:child.stdout}).on('line',line=>{let r;try{r=JSON.parse(line);}catch{return;}const p=pending.get(r.id);if(!p)return;clearTimeout(p.timer);pending.delete(r.id);r.error?p.reject(Error(r.error)):p.resolve(r);});
 }
 return {async verify(example){
  const t=performance.now();if(!child)start();const requestId=id++;
  const result=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{pending.delete(requestId);reject(Error('NLI timeout'));},60000);pending.set(requestId,{resolve,reject,timer});child.stdin.write(JSON.stringify({id:requestId,premise:premise(example.evidence),claim:example.claim})+'\n');});
  return {...normalizeNliPayload(result),latencyMs:performance.now()-t,costUsd:0};
 },close(){if(child){child.stdin.end();const timer=setTimeout(()=>child.kill(),3000);timer.unref();child.once('exit',()=>clearTimeout(timer));}}};
}
