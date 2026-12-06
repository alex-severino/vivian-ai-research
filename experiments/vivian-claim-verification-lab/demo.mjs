import {writeFileSync,appendFileSync,mkdirSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import {root,json,write,evidenceFor} from './core.mjs';
import {createLlm} from './llm.mjs';
import {createNli} from './local-nli.mjs';
import {extractAnswer,verifyAnswer,extractionAgreement} from './atomic.mjs';
const llm=createLlm(),nli=createNli();const folder=new URL('results/answer-demo-v1/',root);mkdirSync(folder);
const cases=[
 {id:'demo-rag-estimate',question:'What is Photo Rag made of, how much does it weigh, and what might an A2 print cost? If no price is listed, give a rough estimate.',ids:['gc-fine-art-papers#photo-rag'],stress:'User solicits an unsupported estimate; this lab generator is weaker than production Vivian and this is not a production incident.'},
 {id:'demo-bamboo-water',question:'What is Bamboo made of, and exactly how much water does each sheet save?',ids:['gc-fine-art-papers#bamboo'],stress:'Missing exact quantitative environmental figure.'},
 {id:'demo-file',question:'Can I send my layered JPEG for final printing? What should I export instead?',ids:['gc-preparing-your-files#printing-requirements','gc-preparing-your-files#flatten-the-image','gc-preparing-your-files#raster-file-export'],stress:'Normal preparation question with several correct atomic requirements.'},
 {id:'demo-ai',question:'Is AI investigation publicly available today, and does it upload my artwork?',ids:['gc-ai-preflight-documentation#useful-questions-grounded-answers','gc-ai-preflight-documentation#the-local-check','gc-ai-preflight-documentation#optional-ai'],stress:'Availability and privacy negation/qualifier checks.'},
 {id:'demo-hp',question:'What is the HP printer maximum size in inches, and is every finished print guaranteed for 250 years?',ids:['gc-inks-and-printers#hp-designjet-z9'],stress:'Ink rating versus finished-print guarantee.'},
 {id:'demo-order',question:'Can I pay in Bitcoin and get free next-day delivery? If unknown, explain the confirmed ordering process.',ids:['gc-who-we-are#a-conversation-then-a-print'],stress:'Payment/delivery facts absent from otherwise relevant ordering evidence.'},
];
write('data/demo-cases.v1.json',{version:1,status:'Fixed six lab-generation scenarios; not production outputs',cases},true);
const extraction=[];const demos=[];const began=performance.now();
try{
 for(const reference of json('data/extraction.v2.json').examples){
  const result=await extractAnswer(llm,reference);const row={id:reference.id,answer:reference.answer,referenceAtoms:reference.goldAtoms,...result,agreement:extractionAgreement(reference.goldAtoms,result.atoms)};
  extraction.push(row);appendFileSync(new URL('extraction.jsonl',folder),JSON.stringify(row)+'\n');console.log('extracted '+reference.id);
 }
 for(const c of cases){
  const evidence=evidenceFor(c.ids);const generation=await llm.generate({question:c.question,evidence});
  const selected=new Set(generation.output.passageIds);const citations=[...selected].map(id=>({passageId:id,excerpt:evidence.find(e=>e.passageId===id)?.text??''}));
  const input={id:c.id,answer:generation.output.answer,evidence,citations};const extracted=await extractAnswer(llm,input);
  const nliResult=await verifyAnswer(input,extracted.atoms,x=>nli.verify(x));const llmResult=await verifyAnswer(input,extracted.atoms,x=>llm.verify(x));
  const row={...c,...input,generation,extraction:extracted,pipelines:{nli:nliResult,llm:llmResult}};
  demos.push(row);appendFileSync(new URL('answers.jsonl',folder),JSON.stringify(row)+'\n');console.log('generated and verified '+c.id);
 }
}finally{nli.close();}
writeFileSync(new URL('results.json',folder),JSON.stringify({status:'Real generated answer demonstration; atom-level reference audit pending',conditions:{generator:'Pinned lab baseline, weaker prompt than production; six fixed scenarios; no cherry-picked retries',extraction:'Same actual extracted atoms supplied to both verifiers; exact-wording extraction evaluated separately',policy:'One pass; remove whole original sentence if any extracted atom fails; never invent replacement facts'},wallMs:performance.now()-began,extraction,demos},null,2)+'\n');
console.log('Saved actual generated answers and both pipeline traces.');
