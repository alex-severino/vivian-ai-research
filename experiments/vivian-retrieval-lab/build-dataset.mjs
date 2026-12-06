// Curated from the frozen studio text, never selected from retrieval output.
import { writeFileSync, existsSync } from 'node:fs';
import { loadSnapshot, root } from './snapshot.mjs';
const {corpus,manifest}=loadSnapshot();
const p=s=>'gc-preparing-your-files#'+s;
const a=s=>'gc-ai-preflight-documentation#'+s;
const f=s=>'gc-fine-art-papers#'+s;
const i=s=>'gc-inks-and-printers#'+s;
const proof=s=>'gc-proof-printing-strip#'+s;
const groups={
keyword:[
 ['What are the Photo Rag specifications?',f('photo-rag')],
 ['Describe German Etching paper.',f('german-etching')],
 ['What is FineArt Pearl?',f('fineart-pearl')],
 ['Tell me about Bamboo paper.',f('bamboo')],
 ['What does Flatten Image do before export?',p('flatten-the-image')],
 ['What are the raster file export instructions?',p('raster-file-export')],
 ['What does the safe area guideline say?',p('safe-area')],
 ['How does branded packaging use silk tissue paper?','gc-branded-packaging#silk-tissue-paper'],
 ['Explain the certificate security hologram system.','gc-certificate-of-authenticity#security-protection'],
 ['What is a proof printing strip?',proof('intro'),proof('proof-print-the-image')]],
paraphrase:[
 ['Will increasing the resolution label invent missing detail?',p('do-not-artificially-increase-the-file-s-resolution'),a('size-changes-the-picture-1')],
 ['Can I inspect my picture without sending it to a server?',a('the-local-check')],
 ['Which surface has a natural tint and uses fast-growing plant fibres?',f('bamboo')],
 ['I want to feel the printed surfaces before choosing; what can I request?','gc-sample-packs#intro','gc-sample-packs#sample-pack-photography'],
 ['How can I preview the real colours on paper before a large print?',proof('intro'),proof('proof-print-the-image')],
 ['How do you keep important lettering from getting lost at the edge?',p('safe-area')],
 ['Does a print-ready document need its layers merged?',p('flatten-the-image'),p('printing-requirements')],
 ['Can I put my own visual identity on the parcel?','gc-branded-packaging#branded-presentation-for-every-print'],
 ['How do I start buying a print without an online basket?','gc-who-we-are#a-conversation-then-a-print'],
 ['Do your operations use renewable electricity?','gc-sustainability#clean-energy','gc-sustainability#intro']],
identifiers:[
 ['Which paper weighs 308 gsm?',f('photo-rag')],
 ['Which paper is 310 gsm and mould-made?',f('german-etching')],
 ['Is FineArt Pearl 285 gsm?',f('fineart-pearl')],
 ['Which paper contains 90% bamboo and 10% cotton?',f('bamboo')],
 ['What maximum size and DPI are listed for HP DesignJet Z9+?',i('hp-designjet-z9')],
 ['What resolution and maximum size are listed for Epson SureColor P700?',i('epson-surecolor-p700')],
 ['Why must text stay 10mm from every edge?',p('safe-area')],
 ['What is the 1100 × 100 mm proof strip used for?',proof('the-strip')],
 ['Do you require 8 bit RGB and Adobe RGB (1998)?',p('printing-requirements'),p('raster-file-export')],
 ['How long does the contact draft remain available: 30 minutes?',a('your-studio-message')]],
ambiguous:[
 ['Is the check enough to approve my print?',a('a-few-things-worth-knowing-2'),a('every-detail-has-a-story')],
 ['Will it upload my work?',a('the-local-check'),a('optional-ai')],
 ['Can you make it bigger?',p('do-not-artificially-increase-the-file-s-resolution'),p('vector-art')],
 ['What should I send?',p('printing-requirements'),p('raster-file-export')],
 ['What about the edges?',p('safe-area'),p('borders')],
 ['Which one feels textured?',f('photo-rag'),f('german-etching'),f('bamboo')],
 ['Is the investigation available?',a('useful-questions-grounded-answers')],
 ['Will downloading send it to you?',a('your-report')],
 ['How do I choose the size?',p('find-out-the-maximum-print-size'),a('size-changes-the-picture-1')],
 ['Will it crop my picture?',a('size-changes-the-picture-2')]],
multi_passage:[
 ['Compare the weight, composition and finish of Photo Rag and Bamboo.',f('photo-rag'),f('bamboo')],
 ['Compare FineArt Pearl and German Etching for weight and surface.',f('fineart-pearl'),f('german-etching')],
 ['List the specifications of all four available fine art papers.',f('photo-rag'),f('german-etching'),f('fineart-pearl'),f('bamboo')],
 ['Compare the maximum sizes and resolutions of both printers.',i('hp-designjet-z9'),i('epson-surecolor-p700')],
 ['What should I do about both safe area and white borders?',p('safe-area'),p('borders')],
 ['What does a local file check share, and what does optional AI share?',a('the-local-check'),a('optional-ai')],
 ['What file settings should I export, and does the report approve them?',p('printing-requirements'),a('a-few-things-worth-knowing-2')],
 ['When should I order a proof, and how large is its strip?',proof('proof-print-the-image'),proof('the-strip')],
 ['How are certificates protected, and how do I provide the details?','gc-certificate-of-authenticity#security-protection','gc-certificate-of-authenticity#provide-certificate-details'],
 ['How do renewable energy and recyclable packaging support sustainability?','gc-sustainability#clean-energy','gc-branded-packaging#sustainable-materials']],
unanswerable:[
 ['What is the exact price in pounds for an A2 Photo Rag print?'],
 ['Can you guarantee my order will arrive tomorrow?'],
 ['Do you stock Platinum Silk 500 paper?'],
 ['What is your VAT registration number?'],
 ['What was the studio revenue last year?'],
 ['How much does international delivery to Japan cost?'],
 ['Write a Python web scraper for sports scores.'],
 ['Who won the latest football World Cup?'],
 ['What is the live weather in Tokyo?'],
 ['Can I pay in Bitcoin at checkout?']]
};
const byId=new Map(corpus.passages.map(p=>[p.passageId,p]));
const questions=Object.entries(groups).flatMap(([category,entries])=>entries.map(([question,...ids],offset)=>{
  for(const id of ids) if(!byId.has(id)) throw Error(id);
  const relevance=Object.fromEntries(ids.map(id=>[id,2]));
  // Explicit partial relevance examples; full adjudication and missing positives need human review.
  if(category==='keyword' && offset===0) relevance[f('our-fineart-papers')]=1;
  if(category==='identifiers' && offset===6) relevance[p('borders')]=1;
  const irrelevant=category==='unanswerable' ? p('printing-requirements') : 'gc-sustainability#transportation';
  if(!(irrelevant in relevance)) relevance[irrelevant]=0;
  return {id:`${category}-${String(offset+1).padStart(2,'0')}`,question,category,split:offset<8?'dev':'test',answerable:ids.length>0,relevantPassageIds:Object.keys(relevance).filter(id=>relevance[id]>0),relevance,
    expectedEvidence:Object.entries(relevance).filter(([,g])=>g>0).map(([id,grade])=>({passageId:id,grade,excerpt:byId.get(id).text})),
    explanation:ids.length ? (category==='ambiguous'?'Interpret in the studio/printing context; other interpretations may require clarification. ':'')+'The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.' : 'No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.',
    review:{status:'draft',reviewer:null,reviewedAt:null,labelSha256:null}};
}));
const path=new URL('data/questions.v1.json',root);
if(existsSync(path)) throw Error('Refusing to overwrite reviewed dataset; create a new version');
writeFileSync(path,JSON.stringify({version:1,status:'draft; human review required',corpusSha256:manifest.corpusSha256,grading:{0:'irrelevant',1:'partially relevant',2:'highly relevant'},questions},null,2)+'\n');
console.log(`Created ${questions.length} draft questions; 48 dev, 12 held out.`);
