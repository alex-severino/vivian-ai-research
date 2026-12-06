import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {root,json} from './core.mjs';
for(const name of ['local-dev-provisional-v1','llm-dev-v2']){
 const result=json(`results/${name}/results.json`);const directory=new URL(`results/${name}/source/`,root);mkdirSync(directory);
 for(const [path,expected] of Object.entries(result.metadata.sourceHashes)){
  let text=readFileSync(new URL(path,root),'utf8');
  if(path==='llm.mjs')text=text.replace('EXTRACT_SCHEMA,GENERATE_PROMPT,GENERATE_SCHEMA','EXTRACT_SCHEMA,GENERATE_PROMPT').replace("call('generation',GENERATE_PROMPT,input,{schema:GENERATE_SCHEMA,name:'experimental_answer',maxOutput:384})","call('generation',GENERATE_PROMPT,input,{maxOutput:384})");
  if(path==='prompts.mjs')text=text.replace(/\nexport const GENERATE_SCHEMA=.*\n$/,'').replace('Return the answer text and the IDs of the supplied passages you used. Cite only supplied passage IDs. This is an experimental baseline answer, not a production response.','Return plain text. This is an experimental baseline answer, not a production response.');
  const actual=createHash('sha256').update(text).digest('hex');if(actual!==expected)throw Error('Cannot reconstruct recorded development source: '+name+' '+path);
  writeFileSync(new URL(path+'.txt',directory),text,{flag:'wx'});
 }
}
console.log('Archived exact hash-verified development execution sources; verifier prompts unchanged by later generation-schema addition.');
