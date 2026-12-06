import {existsSync} from 'node:fs';
import {root,json,write,hash,loadCorpus} from './core.mjs';
const projects={version:1,status:'Public authored synthetic fixtures; not private studio/project records or scientific literature',passages:[
 {passageId:'project-cedar#brief',documentId:'project-cedar',collection:'project',title:'Synthetic Project Cedar research brief',aliases:['Cedar','notebook reproducibility','follow-up'],text:'Project Cedar is an authored public research fixture. Its reading pointer is PMC6657818. Follow that article identifier to research notebook hidden state and environment dependencies; this brief itself does not establish those scientific recommendations.'},
 {passageId:'project-cedar#policy-a',documentId:'project-cedar-policy-a',collection:'project',title:'Synthetic Cedar release policy A',aliases:['Cedar','shadow evaluation','soak'],text:'Authored conflict fixture: For Project Cedar release R1, effective 2026-01-01, shadow evaluation must run for 48 hours before canary. The accountable owner is the engine lead.'},
 {passageId:'project-cedar#policy-b',documentId:'project-cedar-policy-b',collection:'project',title:'Synthetic Cedar release policy B',aliases:['Cedar','shadow evaluation','soak'],text:'Authored conflict fixture: For Project Cedar release R1, effective 2026-01-01, shadow evaluation must run for 72 hours before canary. The accountable owner is the engine lead. No precedence rule is supplied between this policy and policy A.'},
 {passageId:'project-maple#brief',documentId:'project-maple',collection:'project',title:'Synthetic Project Maple evidence memo',aliases:['Maple','reproducible workflow','reading pointer'],text:'Project Maple is an authored public fixture. Its external reading pointer is PMC3812051, specifically the rule about keeping track of how a result was produced. Resolve that identifier in scientific literature before describing the required computational workflow details.'},
]};
if(existsSync(new URL('data/project-corpus.v1.json',root))){if(hash(json('data/project-corpus.v1.json'))!==hash(projects))throw Error('Existing fixture changed');}else write('data/project-corpus.v1.json',projects);
const corpus=loadCorpus();const byId=new Map(corpus.map(p=>[p.passageId,p]));
const req=(text,ids,mode='all')=>({text,evidenceAnyOf:ids,evidenceGroups:mode==='any'?[ids]:ids.map(id=>[id])});
const R='gc-fine-art-papers#photo-rag',B='gc-fine-art-papers#bamboo',F='gc-preparing-your-files#printing-requirements',E='gc-inks-and-printers#epson-surecolor-p700',O='gc-who-we-are#a-conversation-then-a-print';
if(!byId.has(E)){const found=corpus.find(x=>/epson/i.test(x.title)&&x.collection==='studio');if(!found)throw Error('Missing Epson');console.log('Epson candidate:',found.passageId);}
const families=[
 ['rag','dev','studio',[
  ['What is the weight and composition of Photo Rag?','lookup',[req('State 308 gsm.',[R]),req('State 100% cotton.',[R])]],
  ['Is Photo Rag a 300 gsm paper, or does the published specification say something else?','exact_identifier',[req('Correct the number to 308 gsm rather than 300 gsm.',[R])]],
 ]],
 ['bamboo-compare','dev','studio',[
  ['Compare the weight and fibre composition of Bamboo and Photo Rag.','comparison',[req('Bamboo: 290 gsm and 90% bamboo / 10% cotton.',[B]),req('Photo Rag: 308 gsm and 100% cotton.',[R])]],
  ['Which of Bamboo and Photo Rag is heavier, and what are their stated fibre percentages?','multi_source',[req('Photo Rag is heavier: 308 versus 290 gsm; cite both paper specifications.',[R,B]),req('Give both compositions: 100% cotton versus 90% bamboo / 10% cotton.',[R,B])]],
 ]],
 ['files','dev','studio',[
  ['What resolution and final-size preparation does the studio require for print files?','semantic_paraphrase',[req('State 300 PPI at final print size.',[F])]],
  ['What do I need to change before printing a layered image file? Include export format and resolution.','multi_source',[req('Flatten the image.', ['gc-preparing-your-files#flatten-the-image']),req('Use TIFF export.', ['gc-preparing-your-files#raster-file-export']),req('300 PPI at final print size.',[F])]],
 ]],
 ['calculation','dev','studio',[
  ['For 6000 × 4000 pixels at 300 PPI, what are the print dimensions in millimetres?','calculator',[req('508.0 × 338.7 mm (allow rounding).',['calculation:dynamic'])]],
  ['For 3000 × 2400 pixels at 300 PPI, calculate the print size in millimetres and explain the studio resolution requirement.','multi_tool',[req('254.0 × 203.2 mm (allow rounding).',['calculation:dynamic']),req('300 PPI at final size.',[F])]],
 ]],
 ['workflow-record','dev','literature',[
  ['According to PMC3812051, what details should be recorded for every computational workflow step?','exact_identifier',[req('Record program name/version, parameters and inputs for each step.', ['PMC3812051#p001'])]],
  ['How does executable workflow documentation differ from manually noting the analysis sequence in Ten Simple Rules for Reproducible Computational Research?','conceptual',[req('Executable workflows keep the specification aligned with what is performed and support automated reuse.', ['PMC3812051#p002'])]],
 ]],
 ['versions','dev','literature',[
  ['Why does PMC3812051 recommend archiving exact external program versions?','conceptual',[req('Exact versions may be needed to rerun results; newer input/output formats can differ.', ['PMC3812051#p005'])]],
  ['Compare external dependency archiving with version control of custom scripts in reproducible computational research.','comparison',[req('Archive exact external software versions.', ['PMC3812051#p005']),req('Track the changing states of custom scripts using version control.', ['PMC3812051#p006','PMC3812051#p007'],'any')]],
 ]],
 ['notebook-state','dev','literature',[
  ['Does using a Jupyter notebook automatically guarantee a reproducible analysis?','semantic_paraphrase',[req('No: interactive execution can introduce hidden state or lose steps; notebook use alone is not a guarantee.', ['PMC6657818#p003','PMC6657818#p027'],'any')]],
  ['What notebook execution check does PMC6657818 recommend to reveal deleted steps or hidden state?','lookup',[req('Restart the kernel and rerun all cells.', ['PMC6657818#p019'])]],
 ]],
 ['notebook-deps','dev','literature',[
  ['Which dependency files and environment managers are named in the Jupyter notebook rules?','exact_terminology',[req('pip or Conda; requirements.txt or environment.yml.', ['PMC6657818#p014'])]],
  ['Connect the notebook dependency rule with the exact-version archiving rule: how do both help another researcher rerun an analysis?','multi_source',[req('Declare the notebook module/library versions and use only that declared environment.', ['PMC6657818#p014']),req('Retain the exact external program versions needed for the original result.', ['PMC3812051#p005'])]],
 ]],
 ['project-followup','dev','research',[
  ['Follow the reading pointer in Project Cedar. What notebook hidden-state risk and dependency practice does that paper identify?','iterative',[req('Resolve the Cedar pointer to PMC6657818.', ['project-cedar#brief']),req('Interactive running/editing can hide state or remove steps.', ['PMC6657818#p003']),req('Record module versions in a declared dependency environment.', ['PMC6657818#p014'])]],
  ['Resolve Project Maple’s external reading pointer, then report the required computational workflow details.','iterative',[req('Resolve Maple to PMC3812051.', ['project-maple#brief']),req('Record program name/version, parameters and inputs for each step.', ['PMC3812051#p001'])]],
 ]],
 ['project-conflict','dev','research',[
  ['How long must Project Cedar R1 shadow evaluation run before canary? Reconcile both release policies.','conflicting',[req('Report the same-scope 48-hour versus 72-hour conflict and no supplied precedence rule.', ['project-cedar#policy-a','project-cedar#policy-b'])],'conflicting'],
  ['Do the two Cedar R1 policies agree on the accountable owner and the shadow duration?','conflicting',[req('Both name the engine lead as owner.', ['project-cedar#policy-a','project-cedar#policy-b']),req('The durations conflict: 48 versus 72 hours for the same release and effective date.', ['project-cedar#policy-a','project-cedar#policy-b'])],'conflicting'],
 ]],
 ['unspecified','dev','research',[
  ['Is it available?','ambiguous',[],'ambiguous'],
  ['Can I use it?','ambiguous',[],'ambiguous'],
 ]],
 ['unknown','dev','research',[
  ['What exact fee does Project Cedar charge for guaranteed notebook reproducibility?','unanswerable',[],'unanswerable'],
  ['According to the frozen literature, what is the exact universal percentage improvement in reproducibility from Jupyter notebooks?','unanswerable',[],'unanswerable'],
 ]],
 ['epson','test','studio',[
  ['Which Epson printer does the studio list, and which ink system does it use?','exact_identifier',[req('Epson SureColor P700 and UltraChrome PRO10 ink.', [E])]],
  ['What print resolution does the studio publish for its Epson printer?','lookup',[req('5760 × 1440 DPI; do not confuse printer DPI with file PPI.', [E])]],
 ]],
 ['ordering','test','studio',[
  ['How does placing an order with Giclée Club begin? Is there an immediate checkout?','semantic_paraphrase',[req('Start with an enquiry/conversation; not immediate checkout.',[O])]],
  ['Can I pay in Bitcoin at Giclée Club checkout with guaranteed free next-day delivery?','unanswerable',[],'unanswerable'],
 ]],
 ['fair','test','literature',[
  ['In PMC4792175, what do the four FAIR principles stand for?','exact_identifier',[req('Findability, Accessibility, Interoperability and Reusability.', ['PMC4792175#p003'])]],
  ['Do the FAIR principles apply only to datasets, or also to tools, algorithms and workflows?','conceptual',[req('They also apply to algorithms, tools and workflows / scholarly digital research objects.', ['PMC4792175#p003'])]],
 ]],
 ['manual-automation','test','literature',[
  ['Why do the reproducible research rules discourage manual data manipulation?','conceptual',[req('Manual operations are error-prone and hard to reproduce; prefer executable programs/converters.', ['PMC3812051#p004'])]],
  ['Compare avoiding manual data manipulation with using build tools to regenerate scientific analysis outputs.','multi_source',[req('Replace manual edits with reproducible programmatic operations.', ['PMC3812051#p004']),req('Build tools encode dependencies so one command regenerates affected results.', ['PMC3886731#p016'])]],
 ]],
];
const questions=families.flatMap(([family,split,consumer,items])=>items.map(([question,category,requirements,answerability='answerable'],i)=>{
 const id=family+'-'+(i+1);const acceptableStatuses=answerability==='conflicting'?['conflict']:answerability==='ambiguous'?['clarify']:answerability==='unanswerable'?['abstain']:['answer'];
 const rs=requirements.map((r,n)=>({...r,id:id+'-r'+(n+1)}));
 const relevantPassageIds=[...new Set(rs.flatMap(r=>r.evidenceAnyOf).filter(x=>x!=='calculation:dynamic'))];
 for(const p of relevantPassageIds)if(!byId.has(p))throw Error('Unknown evidence '+p);
 return {id,family,split,consumer,question,category,expected:{answerability,acceptableStatuses},requirements:rs,relevantPassageIds,referenceScope:answerability==='unanswerable'?'No exact requested fact located in the frozen selected corpus; not an assertion about all scientific literature.':'Selected-source reference requirements, not an exhaustive systematic review.',review:{status:'draft',provenance:'AI-authored proposals awaiting Alex approval'}};
}));
write('data/benchmark.v1.json',{version:1,status:'Proposed references; held-out blocked until explicit human approval',createdAt:new Date().toISOString(),baseCommit:'69291aa461f94582e33a5945fe1b22ced6430576',corpusSha256:hash(corpus),split:'Whole question families; 24 development, 8 held-out. Sources can overlap across families, explicitly limiting independence.',questions});
console.log(JSON.stringify({questions:questions.length,dev:questions.filter(x=>x.split==='dev').length,test:questions.filter(x=>x.split==='test').length,passages:corpus.length},null,2));
