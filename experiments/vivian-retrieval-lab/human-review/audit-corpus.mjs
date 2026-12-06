// AI-assisted source-content audit. Does not import retrievers or read any retrieval results.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root=new URL('../',import.meta.url);
const read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const draft=read('data/questions.v1.json');const corpus=read('data/corpus.v1.json');
const supplied=readFileSync(new URL('human-review/alex-severino-instructions.v1.txt',root));
const p=s=>'gc-preparing-your-files#'+s,a=s=>'gc-ai-preflight-documentation#'+s,f=s=>'gc-fine-art-papers#'+s;
const proof=s=>'gc-proof-printing-strip#'+s,sample=s=>'gc-sample-packs#'+s;
const corrections=[
 ['paraphrase-04',sample('intro'),1],['paraphrase-05',proof('intro'),1],['paraphrase-07',p('flatten-the-image'),1],
 ['ambiguous-02',a('the-local-check'),1],['ambiguous-02',a('optional-ai'),1],
 ['ambiguous-03',p('do-not-artificially-increase-the-file-s-resolution'),1],['ambiguous-04',p('raster-file-export'),1],['ambiguous-05',p('borders'),1],
 ['ambiguous-06',f('photo-rag'),1],['ambiguous-06',f('german-etching'),1],['ambiguous-06',f('bamboo'),1],
 ['ambiguous-07',a('useful-questions-grounded-answers'),0],['ambiguous-08',a('your-report'),0],['identifiers-10',a('your-studio-message'),1],
];
const groups=[];
function group(id,title,questions,passages,grade,reason,options={}) {
 groups.push({id,title,questions,passages,grade,reason,...options});
}
group('A01','Missing textured paper',['ambiguous-06'],[f('fineart-pearl')],1,'FineArt Pearl explicitly has a delicately textured surface; the same partial grade as the three papers accepted by Alex.');
group('A02','Other sample packs',['paraphrase-04'],['sample-pack-illustration','sample-pack-graphic-design','sample-pack-painting','sample-pack-mixed-arts'].map(sample),2,'Each passage describes actual artworks printed on the four papers for seeing or feeling print/paper differences.');
group('A03','Combined sustainability evidence',['multi_passage-10'],['gc-sustainability#intro'],2,'The introduction explicitly states both solar energy and recyclable papers/packaging.');
group('A04','What a proof strip is',['keyword-10'],[proof('the-strip')],2,'Describes the physical strip dimensions and selection of printed image regions.');
group('A05','Shared paper properties',['keyword-02','keyword-03','keyword-04','multi_passage-01','multi_passage-02','multi_passage-03'],[f('our-fineart-papers')],1,'Universal acid-/lignin-free properties apply to the named studio papers, but do not give their individual specifications. This is a borderline partial-relevance convention; explicitly approve or reject this group.',{borderline:true});
group('A06','Raster export requirements',['keyword-06'],[p('printing-requirements'),a('a-clearer-way-to-talk-print')],1,'Gives substantive export settings (flattened TIFF, profile, compression or resolution), although not all Photoshop steps.');
group('A07','Resolution-label counterexample',['paraphrase-01'],[a('a-few-things-worth-knowing-1')],1,'Explains why a 300 PPI label can still have too few pixels at the chosen size.');
group('A08','Local inspection privacy',['paraphrase-02'],[p('ai-preflight-file-check')],2,'Explicitly says the local checker examines technical details while artwork stays in the browser.');
group('A09','On-device inspection context',['paraphrase-02'],[a('a-little-more-understanding')],1,'States that file details are read on the device before sending the original to the studio; less explicit about upload than the primary passage.');
group('A10','Physical proofs as another surface preview',['paraphrase-04'],[proof('intro'),proof('proof-print-the-image')],1,'A physical proof is an alternative way to see and feel an actual print, although it is not a sample-pack comparison.');
group('A11','Selecting a proof region',['paraphrase-05'],[proof('the-strip')],1,'Recommends a colourful/complex area or highlights/shadows/mid tones for the physical proof.');
group('A12','Flattened final-file evidence',['paraphrase-07'],[a('format-preparation'),a('a-clearer-way-to-talk-print'),a('a-few-things-worth-knowing-1')],1,'States the flattened TIFF requirement or warns that not detecting layers does not prove flattening.');
group('A13','Personalised packaging',['paraphrase-08'],['gc-branded-packaging#intro'],2,'Explicitly permits an artist name, logo, pattern or signature on the package.');
group('A14','Branded sticker by enquiry',['paraphrase-08'],['gc-who-we-are#a-conversation-then-a-print'],1,'Says customers can ask for a branded sticker but does not detail full-colour packaging production.');
group('A15','Starting with a studio enquiry',['paraphrase-09'],['gc-who-we-are#our-vision-1',a('a-clearer-way-to-talk-print'),a('your-studio-message')],1,'Describes an enquiry or editable contact draft before confirming the print; less direct about absence of checkout.');
group('A16','Purpose of the specified proof strip',['identifiers-08'],[proof('intro'),proof('proof-print-the-image')],1,'Explains preview purpose/when to order, while the existing primary passage supplies the exact dimensions.');
group('A17','Exact RGB/profile requirement',['identifiers-09'],[a('colour-profile')],2,'Explicitly specifies 8-bit RGB and sRGB or Adobe RGB (1998).');
group('A18','RGB export profile without bit depth',['identifiers-09'],[p('vector-file-export')],1,'Specifies RGB and the exact profiles but not 8-bit depth.');
group('A19','Check does not approve a print',['ambiguous-01'],[p('ai-preflight-file-check'),a('what-the-file-reveals')],2,'The technical checker leaves final approval/review to the studio.');
group('A20','Other approval limitations',['ambiguous-01'],[a('useful-questions-grounded-answers'),p('do-not-artificially-increase-the-file-s-resolution')],1,'AI results never approve a print, or file size/resolution still needs final studio review.');
group('A21','What stays local / what is shared',['ambiguous-02'],[p('ai-preflight-file-check'),a('your-studio-message')],1,'Distinguishes local artwork from consent-based metadata investigation, consistent with Alex’s partial primary grades.');
group('A22','Constraints on making a print bigger',['ambiguous-03'],[p('find-out-the-maximum-print-size'),a('size-changes-the-picture-1'),a('useful-questions-grounded-answers')],1,'Explains size/resolution constraints, smaller alternatives and no automatic artwork resizing.');
group('A23','Other final file requirements',['ambiguous-04'],[p('vector-file-export'),a('a-clearer-way-to-talk-print'),a('format-preparation'),a('a-few-things-worth-knowing-1')],1,'Provides final TIFF/profile/export preparation facts without assuming the unspecified file/tool.');
group('A24','Borders/crop at the edges',['ambiguous-05'],[a('size-changes-the-picture-2'),a('a-clearer-way-to-talk-print')],1,'Describes margins/crop and borders inside final dimensions; does not replace the 10mm safe-area rule.');
group('A25','Other print-size guidance',['ambiguous-09'],[p('do-not-artificially-increase-the-file-s-resolution'),a('pixels-print-size'),a('useful-questions-grounded-answers'),a('a-few-things-worth-knowing-1')],1,'Supplies effective-resolution constraints, smaller-size alternatives or chosen-size warnings.');
group('A26','No automatic cropping',['ambiguous-10'],[a('useful-questions-grounded-answers')],1,'Explicitly says artwork is never automatically resized or cropped; the primary placement passage explains Fit versus Fill.');
group('A27','Borders and safe-area export reminder',['multi_passage-05'],[a('a-clearer-way-to-talk-print')],1,'Says borders belong inside final dimensions and references safe-area guidance.');
group('A28','Local check / optional AI sharing context',['multi_passage-06'],[p('ai-preflight-file-check'),a('your-studio-message'),a('a-little-more-understanding')],1,'Adds local inspection/metadata-sharing facts but is less complete than the two approved primary passages.');
group('A29','Additional export-setting facts',['multi_passage-07'],[p('raster-file-export'),p('vector-file-export'),p('flatten-the-image'),a('colour-profile'),a('format-preparation'),a('a-clearer-way-to-talk-print')],1,'Directly supports the export-settings part of this multi-part question.');
group('A30','Additional approval limitations',['multi_passage-07'],[p('ai-preflight-file-check'),a('every-detail-has-a-story'),a('what-the-file-reveals'),a('useful-questions-grounded-answers')],1,'Supports the distinction between technical findings/AI results and final studio approval.');
group('A31','Physical proof preview purpose',['multi_passage-08'],[proof('intro')],1,'Gives the reason for a proof before larger printing; dimensions and A3 trigger remain in the approved primary passages.');
// Conditional alternatives, not proposed as a way to bypass Alex’s grade-zero decisions.
group('C07','Alternative evidence only if AI Preflight is the intended referent',['ambiguous-07'],[p('ai-preflight-file-check')],1,'Says a development preview offers investigation after consent; approve only if the question is intentionally about this AI Preflight feature.',{conditional:true});
group('C08','Alternative evidence only if the PDF is the intended referent',['ambiguous-08'],[a('a-clearer-way-to-talk-print')],1,'Explains report actions and that nothing is sent automatically; approve only if the unspecified download means the report PDF.',{conditional:true});
const byQ=new Map(draft.questions.map(q=>[q.id,q]));const byP=new Map(corpus.passages.map(p=>[p.passageId,p]));
const proposals=[];
for(const g of groups)for(const qid of g.questions)for(const id of g.passages){
 const q=byQ.get(qid),passage=byP.get(id);if(!q||!passage||id in q.relevance)throw Error(`Invalid proposed addition ${qid} ${id}`);
 proposals.push({groupId:g.id,questionId:qid,passageId:id,proposedGrade:g.grade,reason:g.reason,conditional:!!g.conditional,borderline:!!g.borderline,status:'pending Alex confirmation',provenance:'AI-assisted source-content audit; not a human judgment',excerpt:passage.text});
}
const correctionMap=new Map(corrections.map(([q,id,g])=>[q+'|'+id,g]));
const proposalMap=new Map(proposals.map(x=>[x.questionId+'|'+x.passageId,x]));
const matrix=[];
for(const q of draft.questions)for(const passage of corpus.passages){
 const key=q.id+'|'+passage.passageId;const original=q.relevance[passage.passageId];
 const proposal=proposalMap.get(key);let grade=0,origin='AI-assisted audit',status='AI-assessed only';let reason='No substantive evidence for the requested fact or operation under the stated question scope; topic overlap, title-only matches and generic praise do not suffice.';
 if(original!==undefined){grade=correctionMap.has(key)?correctionMap.get(key):original;if(original>0){origin='Alex Severino recorded primary-evidence judgment';status='human judgment recorded';reason=correctionMap.has(key)?'Explicit passage-level correction supplied by Alex.':'Displayed positive grade accepted as proposed in the supplied human review.';}else{origin='Original AI-proposed irrelevant control';reason='Original control retained, not represented as individually human-reviewed.';}}
 else if(proposal){grade=proposal.proposedGrade;status='pending human confirmation';reason=proposal.reason;}
 if(q.id.startsWith('unanswerable-'))reason='No frozen passage establishes the requested exact fact or out-of-domain task; neighbouring topics are not evidence. '+(q.id==='unanswerable-01'?'Exact-price absence is an AI audit conclusion awaiting Alex’s answerability confirmation.':'');
 matrix.push({questionId:q.id,passageId:passage.passageId,grade,origin,status,reason});
}
const input={version:1,reviewer:'Alex Severino',reviewDate:'2026-12-05',recordedAt:new Date().toISOString(),source:'User-supplied record of a separate interactive human review based on source passages/extracts, not retrieval rankings',sourceFile:'human-review/alex-severino-instructions.v1.txt',sourceSha256:hash(supplied),originalDatasetSha256:hash(readFileSync(new URL('data/questions.v1.json',root))),corrections:corrections.map(([questionId,passageId,grade])=>({questionId,passageId,originalGrade:2,humanGrade:grade})),acceptedOtherDisplayedPositiveGrades:true,irrelevantControlsIndividuallyReviewed:false,confirmedUnanswerable:['unanswerable-02','unanswerable-03','unanswerable-04','unanswerable-05','unanswerable-06','unanswerable-07','unanswerable-08','unanswerable-09','unanswerable-10'],unresolvedAnswerability:['ambiguous-07','ambiguous-08','unanswerable-01']};
const priceMatches=corpus.passages.filter(p=>/price|pricing|£|GBP|\bA2\b|\bpounds\b|\bcost\b|\bcharge\b/i.test(p.text)).map(p=>({passageId:p.passageId,text:p.text}));
const audit={version:1,performedBy:'AI assistant',method:'Source-only reading of all 93 passages and all 60 questions, followed by explicit curated addition proposals and a full pair matrix. No retrieval results, rankings, generated answers or held-out retrieval were read to select proposals.',rubric:'Grade 2 establishes the requested fact/operation; grade 1 substantively answers part of a multi-part question or a plausible underspecified interpretation; grade 0 is merely adjacent topic or fails to establish the requested attribute. Human judgments take precedence. Shared universal paper properties are explicitly flagged as a borderline convention for Alex to decide.',coverage:{questions:draft.questions.length,passages:corpus.passages.length,pairs:matrix.length},exhaustiveHumanAnnotation:false,limitations:['Full pair coverage is an AI audit, not independent exhaustive human annotation.','Related or redundant passages may increase recall denominators without changing retrieval.','Human grade-zero judgments on ambiguous-07/08 are preserved; alternatives require explicit confirmation.'],priceInvestigation:{questionId:'unanswerable-01',conclusion:'No exact A2 Photo Rag price in pounds occurs anywhere in the 93-passage frozen corpus.',requiresHumanConfirmation:true,priceOrCurrencyOrA2Matches:priceMatches},groups,proposals,matrix};
writeFileSync(new URL('human-review/recorded-judgments.v1.json',root),JSON.stringify(input,null,2)+'\n');
writeFileSync(new URL('human-review/corpus-audit.v1.json',root),JSON.stringify(audit,null,2)+'\n');
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
writeFileSync(new URL('human-review/proposed-additions.v1.csv',root),[['group','question_id','question','passage_id','proposed_grade','conditional','borderline','reason','passage_text'],...proposals.map(x=>[x.groupId,x.questionId,byQ.get(x.questionId).question,x.passageId,x.proposedGrade,x.conditional,x.borderline,x.reason,x.excerpt])].map(row=>row.map(csv).join(',')).join('\n')+'\n');
console.log(JSON.stringify({coverage:audit.coverage,groups:groups.length,proposals:proposals.length,humanCorrections:corrections.length,priceMatches:priceMatches.map(p=>p.passageId)},null,2));
