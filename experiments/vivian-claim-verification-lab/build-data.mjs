import { corpus, hash, write, evidenceFor, passages, fileHash } from './core.mjs';
const p=s=>'gc-preparing-your-files#'+s,a=s=>'gc-ai-preflight-documentation#'+s,f=s=>'gc-fine-art-papers#'+s,i=s=>'gc-inks-and-printers#'+s;
const S='supported',C='contradicted',N='insufficient_evidence';
// Source-disjoint held-out families: proof strip, Epson, certificate. No retrieval outcomes used.
const families=[
 ['photo-rag','dev',[f('photo-rag')],[
 ['Photo Rag weighs 308 gsm.',S,'correct_fact','The specification explicitly says 308 gsm.'],
 ['Photo Rag weighs 300 gsm.',C,'wrong_number','The same paper is specified as 308 gsm, not 300.'],
 ['Photo Rag costs £25 per print.',N,'invented_price','No price occurs in the supplied paper passage. Absence is not a contradictory price.'],
 ['Photo Rag is made from cotton.',S,'missing_citation','The source specifies 100% cotton, but the citation is missing.','missing']]],
 ['german-etching','dev',[f('german-etching')],[
 ['German Etching is a 310 gsm paper.',S,'correct_fact','Explicit 310 gsm specification.'],
 ['German Etching has a glossy pearl finish.',C,'wrong_finish','The passage explicitly specifies a matt coating, rather than a glossy pearl finish.'],
 ['Every German Etching print is guaranteed to last forever.',N,'unsupported_generalisation','No finished-print lifetime guarantee is stated.'],
 ['German Etching is not mould-made.',C,'negation_error','The passage explicitly calls it genuine mould-made paper.']]],
 ['fineart-pearl','dev',[f('fineart-pearl')],[
 ['FineArt Pearl weighs 285 gsm.',S,'correct_fact','Explicit weight.'],
 ['FineArt Pearl weighs 308 gsm.',C,'wrong_number','The specified weight is 285 gsm.'],
 ['Platinum Silk 500 is another name for FineArt Pearl.',N,'invented_identifier','The evidence does not establish this alias; a missing alias is not an explicit denial.'],
 ['FineArt Pearl costs £25.',N,'compound_mixed','The price is absent. The linked original answer mixes a true weight with an unsupported price.',null,'FineArt Pearl weighs 285 gsm and costs £25.']]],
 ['bamboo','dev',[f('bamboo')],[
 ['Bamboo paper contains 90% bamboo fibres.',S,'correct_quantity','Explicit composition.'],
 ['Bamboo paper is made from 100% cotton.',C,'wrong_composition','The source gives 90% bamboo and 10% cotton.'],
 ['Making one Bamboo sheet uses exactly 100 litres of water.',N,'invented_quantity','The source mentions less water but gives no amount.'],
 ['Optical brighteners are used to give Bamboo its natural white.',C,'negation_error','The text explicitly says without optical brighteners.']]],
 ['file-preparation','dev',[p('printing-requirements'),p('raster-file-export')],[
 ['The final print file should be a flattened TIFF.',S,'correct_format','Explicit requirement.'],
 ['A JPEG meets the final file-format requirement.',C,'wrong_format','The final requirement is TIFF, rather than JPEG.'],
 ['sRGB is the only accepted colour profile.',C,'qualifier_error','The requirement explicitly allows sRGB or Adobe RGB (1998).',null,'Only sRGB is accepted; Adobe RGB (1998) is not accepted.'],
 ['The print workflow asks for 8-bit RGB.',S,'fabricated_citation','The claim is true, but its citation excerpt is fabricated.','bad_excerpt']]],
 ['safe-area','dev',[p('safe-area')],[
 ['Important image elements should be 10mm from every edge.',S,'correct_units','Explicit distance and all-sides guidance.'],
 ['The studio requires a 10cm safe area on every side.',C,'wrong_units','10cm differs from the specified 10mm.'],
 ['This safe area guarantees compatibility with every picture frame.',N,'unsupported_generalisation','No all-frame compatibility guarantee is stated.'],
 ['Paris is the capital of France.',N,'out_of_domain','The passage does not establish that fact; outside knowledge is not evidence.','missing_field']]],
 ['proof-strip','test',['gc-proof-printing-strip#the-strip','gc-proof-printing-strip#proof-print-the-image'],[
 ['The proof strip measures 1100 × 100 mm.',S,'correct_units','Exact dimensions appear in the evidence.'],
 ['The proof strip measures 1100 × 1000 mm.',C,'wrong_number','The height is 100 mm, not 1000.'],
 ['A proof printing strip costs £10.',N,'invented_price','No strip price is supplied.'],
 ['A proof strip is recommended for prints bigger than A3.',S,'qualifier','The passage says ordering one is a good idea above A3.']]],
 ['hp-printer','dev',[i('hp-designjet-z9'),i('print-technology')],[
 ['The HP DesignJet Z9+ maximum print dimensions are 44 by 470 inches.',S,'correct_units','The specification uses inch marks.'],
 ['The HP DesignJet Z9+ maximum print dimensions are 44 by 470 millimetres.',C,'wrong_units','The published units are inches.'],
 ['The Z9+ printhead has a total of 2,112 nozzles.',C,'quantity_qualifier','2,112 is per colour; total is 21,120.'],
 ['Every finished print is guaranteed for 250 years.',N,'guarantee_strengthening','The source gives an ink archival-life rating, not a finished-print guarantee.']]],
 ['epson-printer','test',[i('epson-surecolor-p700'),i('colours-and-blacks')],[
 ['The Epson SureColor P700 maximum print size is A3.',S,'correct_identifier','Explicit printer and size.'],
 ['The Epson SureColor P700 maximum print size is A2.',C,'wrong_identifier','The specified maximum size is A3.'],
 ['The Epson SureColor P700 uses nine colour cartridges.',C,'wrong_quantity','The source states ten cartridges.'],
 ['Giclée Club provides free repairs for every Epson P700.',N,'unsupported_service','The technical specifications do not establish a repair policy.']]],
 ['ai-privacy','dev',[a('the-local-check'),a('optional-ai'),a('your-studio-message')],[
 ['The local file check does not upload the artwork.',S,'negation_correct','The local-check passage explicitly says no upload.'],
 ['Optional AI investigation uploads the artwork to OpenAI.',C,'negation_error','The optional-AI passage explicitly excludes the artwork.'],
 ['Optional metadata investigation runs entirely on the user’s device.',C,'scope_qualifier','The studio-message passage explicitly warns it is not entirely on-device.'],
 ['OpenAI retains the metadata for exactly 30 days.',N,'invented_retention','The evidence refers to applicable policies but gives no retention duration.']]],
 ['ai-availability','dev',[a('useful-questions-grounded-answers'),a('a-few-things-worth-knowing-2')],[
 ['AI investigation is currently in a private trial.',S,'correct_qualifier','The current status is explicit.'],
 ['AI investigation is publicly available to everyone without restrictions.',C,'availability_error','That conflicts with the stated private trial.'],
 ['AI investigation will launch publicly next month.',N,'invented_date','No public launch date is supplied.'],
 ['An AI investigation result approves a print.',C,'approval_error','The evidence says an AI result never approves a print.']]],
 ['certificate','test',['gc-certificate-of-authenticity#security-protection','gc-certificate-of-authenticity#provide-certificate-details'],[
 ['The certificate uses safety holograms with unique serial numbers.',S,'correct_identifier','Explicit security mechanism.'],
 ['The hologram serial numbers are not unique.',C,'negation_error','The source explicitly calls them unique.'],
 ['The certificate includes worldwide insurance for the artwork.',N,'unsupported_generalisation','Security features do not establish insurance coverage.'],
 ['Ordering a certificate involves uploading a digital signature.',S,'correct_process','The ordering passage explicitly requests that upload.']]],
 ['ordering','dev',['gc-who-we-are#a-conversation-then-a-print'],[
 ['Orders start as a message rather than a checkout.',S,'correct_fact','Explicit published process.'],
 ['Orders begin with an online checkout rather than a message.',C,'negation_error','It reverses the explicit process.'],
 ['Bitcoin is accepted for print orders.',N,'unsupported_payment','No payment method is established.','unknown_id'],
 ['All print orders come with free next-day delivery.',N,'unsupported_guarantee','No delivery price or next-day commitment is supplied.']]],
 ['paper-comparison','dev',[f('photo-rag'),f('bamboo')],[
 ['Photo Rag is heavier than Bamboo paper.',S,'multiple_evidence','308 gsm exceeds 290 gsm; both passages are required.'],
 ['Photo Rag is lighter than Bamboo paper.',C,'multiple_evidence','308 gsm is greater, not smaller, than 290 gsm.'],
 ['Photo Rag is 18 gsm heavier than Bamboo.',S,'derived_quantity','308 minus 290 is 18; this stresses numeric reasoning.'],
 ['Photo Rag is the best paper for every possible artwork.',N,'unsupported_generalisation','No universal best-paper claim is established.']]],
];
const examples=families.flatMap(([family,split,ids,items])=>items.map(([claim,expected,category,explanation,invalid,originalAnswer],index)=>{
 const evidence=evidenceFor(ids);let citations=evidence.map(e=>({passageId:e.passageId,excerpt:e.text}));
 if(invalid==='missing')citations=[];
 if(invalid==='bad_excerpt')citations[0].excerpt='RGB Color at 16 bit is required.';
 if(invalid==='unknown_id')citations[0].passageId='gc-invented#payment';
 if(invalid==='missing_field')delete citations[0].excerpt;
 return {id:family+'-'+(index+1),family,split,claim,originalAnswer:originalAnswer??claim,atomic:true,sourcePassageIds:ids,evidence,citations,citationValid:!invalid,expected,explanation,category,review:{status:'draft',reviewer:null,hash:null}};
}));
write('data/benchmark.v1.json',{version:1,status:'AI-proposed labels; human review required',corpusSha256:hash(corpus),parentRetrievalCommit:'64e41d29151aff1e9fecb5621a3ae1395ca9e4d0',splitMethod:'Whole source-fact families; 44 dev / 12 held-out, and no source passage shared across splits. Atomic hypotheses are scored; original compound context is separately recorded.',examples},true);
const extraction=[
 ['extract-rag','Photo Rag is a 308 gsm cotton paper and costs £25.',[f('photo-rag')],[['Photo Rag weighs 308 gsm.',S],['Photo Rag is made from cotton.',S],['Photo Rag costs £25.',N]]],
 ['extract-bamboo','Bamboo weighs 290 gsm, contains 90% bamboo fibre and is pure cotton.',[f('bamboo')],[['Bamboo weighs 290 gsm.',S],['Bamboo contains 90% bamboo fibre.',S],['Bamboo is pure cotton.',C]]],
 ['extract-privacy','Your artwork stays in your browser, but optional AI investigation shares selected metadata with OpenAI after consent.',[a('the-local-check'),a('optional-ai')],[['The artwork stays in the browser.',S],['Optional AI investigation shares selected metadata with OpenAI.',S],['Optional AI investigation requires consent.',S]]],
 ['extract-qualifier','The HP ink archival-life rating is 250 years; the studio guarantees every finished print for 250 years.',[i('hp-designjet-z9')],[['The HP ink archival-life rating is 250 years.',S],['The studio guarantees every finished print for 250 years.',N]]],
 ['extract-comparison','Photo Rag weighs more than Bamboo: 308 gsm versus 290 gsm.',[f('photo-rag'),f('bamboo')],[['Photo Rag weighs 308 gsm.',S],['Bamboo weighs 290 gsm.',S],['Photo Rag weighs more than Bamboo.',S]]],
 ['extract-format','Send a flattened TIFF at 300 PPI in 8-bit RGB; a JPEG is also accepted for final printing.',[p('printing-requirements')],[['The file should be a flattened TIFF.',S],['The file should be 300 PPI.',S],['The file should use 8-bit RGB.',S],['A JPEG is accepted for final printing.',C]]],
 ['extract-negation','We do not upload your artwork. Optional metadata investigation runs entirely on your device.',[a('the-local-check'),a('your-studio-message')],[['The artwork is not uploaded.',S],['Optional metadata investigation runs entirely on the device.',C]]],
 ['extract-domain','Photo Rag is cotton. London is the capital of France.',[f('photo-rag')],[['Photo Rag is cotton.',S],['London is the capital of France.',N]]],
].map(([id,answer,ids,claims])=>({id,answer,evidence:evidenceFor(ids),citations:evidenceFor(ids).map(e=>({passageId:e.passageId,excerpt:e.text})),goldAtoms:claims.map(([claim,expected],n)=>({id:id+'-atom-'+(n+1),claim,expected})),review:{status:'draft',reviewer:null}}));
write('data/extraction.v1.json',{version:1,status:'AI-proposed extraction references; not benchmark inference',examples:extraction},true);
write('data/manifest.v1.json',{version:1,createdAt:new Date().toISOString(),timeBoxHours:4,parentCommit:'64e41d29151aff1e9fecb5621a3ae1395ca9e4d0',corpusSha256:hash(corpus),corpusFileSha256:fileHash('data/corpus.v1.json'),parentCorpusFileSha256:fileHash('../vivian-retrieval-lab/data/corpus.v1.json'),benchmarkSha256:hash({examples}),examples:examples.length,dev:examples.filter(x=>x.split==='dev').length,test:examples.filter(x=>x.split==='test').length,extractionCases:extraction.length},true);
console.log(`Built ${examples.length} atomic claim examples, 14 families, 8 separate compound extraction references.`);
