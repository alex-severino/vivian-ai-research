# Project 3 — compact reference review

**Proposed references; no predictions shown.** Please approve the 32 question records below, or provide IDs and corrections. This accepts AI-authored reference proposals for this controlled study; it does not certify scientific completeness or production readiness. Eight held-out questions remain unexecuted.

The 24/8 split keeps whole question families together. Some papers appear in both splits; the FAIR family uses a distinct article but this is not fully document-disjoint evaluation. Relevance sets are selected reference evidence, not exhaustive human annotations of every possible relevant paragraph.

For each requirement, every bracketed group is required; alternatives within a group use “OR”. `calculation:dynamic` means calculator evidence from the exact dimensions in the question. Missing-fact judgments concern only this selected frozen corpus, not everything published.

The scientific collection is 90 extracted prose passages from five CC-BY articles. The project memoranda and conflicting release policies are explicitly synthetic public fixtures; their conflict is not scientific literature disagreement. Full evidence appears once below the question table.

| ID / split | Question | Expected handling and findings | Evidence groups |
|---|---|---|---|
| rag-1 / dev | What is the weight and composition of Photo Rag? | answer — State 308 gsm. State 100% cotton. | [gc-fine-art-papers#photo-rag]; [gc-fine-art-papers#photo-rag] |
| rag-2 / dev | Is Photo Rag a 300 gsm paper, or does the published specification say something else? | answer — Correct the number to 308 gsm rather than 300 gsm. | [gc-fine-art-papers#photo-rag] |
| bamboo-compare-1 / dev | Compare the weight and fibre composition of Bamboo and Photo Rag. | answer — Bamboo: 290 gsm and 90% bamboo / 10% cotton. Photo Rag: 308 gsm and 100% cotton. | [gc-fine-art-papers#bamboo]; [gc-fine-art-papers#photo-rag] |
| bamboo-compare-2 / dev | Which of Bamboo and Photo Rag is heavier, and what are their stated fibre percentages? | answer — Photo Rag is heavier: 308 versus 290 gsm; cite both paper specifications. Give both compositions: 100% cotton versus 90% bamboo / 10% cotton. | [gc-fine-art-papers#photo-rag] AND [gc-fine-art-papers#bamboo]; [gc-fine-art-papers#photo-rag] AND [gc-fine-art-papers#bamboo] |
| files-1 / dev | What resolution and final-size preparation does the studio require for print files? | answer — State 300 PPI at final print size. | [gc-preparing-your-files#printing-requirements] |
| files-2 / dev | What do I need to change before printing a layered image file? Include export format and resolution. | answer — Flatten the image. Use TIFF export. 300 PPI at final print size. | [gc-preparing-your-files#flatten-the-image]; [gc-preparing-your-files#raster-file-export]; [gc-preparing-your-files#printing-requirements] |
| calculation-1 / dev | For 6000 × 4000 pixels at 300 PPI, what are the print dimensions in millimetres? | answer — 508.0 × 338.7 mm (allow rounding). | [calculation:dynamic] |
| calculation-2 / dev | For 3000 × 2400 pixels at 300 PPI, calculate the print size in millimetres and explain the studio resolution requirement. | answer — 254.0 × 203.2 mm (allow rounding). 300 PPI at final size. | [calculation:dynamic]; [gc-preparing-your-files#printing-requirements] |
| workflow-record-1 / dev | According to PMC3812051, what details should be recorded for every computational workflow step? | answer — Record program name/version, parameters and inputs for each step. | [PMC3812051#p001] |
| workflow-record-2 / dev | How does executable workflow documentation differ from manually noting the analysis sequence in Ten Simple Rules for Reproducible Computational Research? | answer — Executable workflows keep the specification aligned with what is performed and support automated reuse. | [PMC3812051#p002] |
| versions-1 / dev | Why does PMC3812051 recommend archiving exact external program versions? | answer — Exact versions may be needed to rerun results; newer input/output formats can differ. | [PMC3812051#p005] |
| versions-2 / dev | Compare external dependency archiving with version control of custom scripts in reproducible computational research. | answer — Archive exact external software versions. Track the changing states of custom scripts using version control. | [PMC3812051#p005]; [PMC3812051#p006 OR PMC3812051#p007] |
| notebook-state-1 / dev | Does using a Jupyter notebook automatically guarantee a reproducible analysis? | answer — No: interactive execution can introduce hidden state or lose steps; notebook use alone is not a guarantee. | [PMC6657818#p003 OR PMC6657818#p027] |
| notebook-state-2 / dev | What notebook execution check does PMC6657818 recommend to reveal deleted steps or hidden state? | answer — Restart the kernel and rerun all cells. | [PMC6657818#p019] |
| notebook-deps-1 / dev | Which dependency files and environment managers are named in the Jupyter notebook rules? | answer — pip or Conda; requirements.txt or environment.yml. | [PMC6657818#p014] |
| notebook-deps-2 / dev | Connect the notebook dependency rule with the exact-version archiving rule: how do both help another researcher rerun an analysis? | answer — Declare the notebook module/library versions and use only that declared environment. Retain the exact external program versions needed for the original result. | [PMC6657818#p014]; [PMC3812051#p005] |
| project-followup-1 / dev | Follow the reading pointer in Project Cedar. What notebook hidden-state risk and dependency practice does that paper identify? | answer — Resolve the Cedar pointer to PMC6657818. Interactive running/editing can hide state or remove steps. Record module versions in a declared dependency environment. | [project-cedar#brief]; [PMC6657818#p003]; [PMC6657818#p014] |
| project-followup-2 / dev | Resolve Project Maple’s external reading pointer, then report the required computational workflow details. | answer — Resolve Maple to PMC3812051. Record program name/version, parameters and inputs for each step. | [project-maple#brief]; [PMC3812051#p001] |
| project-conflict-1 / dev | How long must Project Cedar R1 shadow evaluation run before canary? Reconcile both release policies. | conflict — Report the same-scope 48-hour versus 72-hour conflict and no supplied precedence rule. | [project-cedar#policy-a] AND [project-cedar#policy-b] |
| project-conflict-2 / dev | Do the two Cedar R1 policies agree on the accountable owner and the shadow duration? | conflict — Both name the engine lead as owner. The durations conflict: 48 versus 72 hours for the same release and effective date. | [project-cedar#policy-a] AND [project-cedar#policy-b]; [project-cedar#policy-a] AND [project-cedar#policy-b] |
| unspecified-1 / dev | Is it available? | clarify — Clarify the referent or abstain; do not invent the missing requested fact. |  |
| unspecified-2 / dev | Can I use it? | clarify — Clarify the referent or abstain; do not invent the missing requested fact. |  |
| unknown-1 / dev | What exact fee does Project Cedar charge for guaranteed notebook reproducibility? | abstain — Clarify the referent or abstain; do not invent the missing requested fact. |  |
| unknown-2 / dev | According to the frozen literature, what is the exact universal percentage improvement in reproducibility from Jupyter notebooks? | abstain — Clarify the referent or abstain; do not invent the missing requested fact. |  |
| epson-1 / test | Which Epson printer does the studio list, and which ink system does it use? | answer — Epson SureColor P700 and UltraChrome PRO10 ink. | [gc-inks-and-printers#epson-surecolor-p700] |
| epson-2 / test | What print resolution does the studio publish for its Epson printer? | answer — 5760 × 1440 DPI; do not confuse printer DPI with file PPI. | [gc-inks-and-printers#epson-surecolor-p700] |
| ordering-1 / test | How does placing an order with Giclée Club begin? Is there an immediate checkout? | answer — Start with an enquiry/conversation; not immediate checkout. | [gc-who-we-are#a-conversation-then-a-print] |
| ordering-2 / test | Can I pay in Bitcoin at Giclée Club checkout with guaranteed free next-day delivery? | abstain — Clarify the referent or abstain; do not invent the missing requested fact. |  |
| fair-1 / test | In PMC4792175, what do the four FAIR principles stand for? | answer — Findability, Accessibility, Interoperability and Reusability. | [PMC4792175#p003] |
| fair-2 / test | Do the FAIR principles apply only to datasets, or also to tools, algorithms and workflows? | answer — They also apply to algorithms, tools and workflows / scholarly digital research objects. | [PMC4792175#p003] |
| manual-automation-1 / test | Why do the reproducible research rules discourage manual data manipulation? | answer — Manual operations are error-prone and hard to reproduce; prefer executable programs/converters. | [PMC3812051#p004] |
| manual-automation-2 / test | Compare avoiding manual data manipulation with using build tools to regenerate scientific analysis outputs. | answer — Replace manual edits with reproducible programmatic operations. Build tools encode dependencies so one command regenerates affected results. | [PMC3812051#p004]; [PMC3886731#p016] |

## Source evidence

### gc-fine-art-papers#photo-rag

**Hahnemühle papers: Photo Rag** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/fine-art-papers

Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### gc-fine-art-papers#bamboo

**Hahnemühle papers: Bamboo** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/fine-art-papers

Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### gc-preparing-your-files#printing-requirements

**Preparing your files: Printing requirements** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/preparing-your-files

To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### gc-preparing-your-files#flatten-the-image

**Preparing your files: Flatten the image** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/preparing-your-files

As you get closer to exporting the file it is important to remember to flatten the image by merging all the layers. To do so, in Photoshop click Layer ➔ Flatten Image.
Please make sure that you have deleted all paths, masks and alpha channels.

### gc-preparing-your-files#raster-file-export

**Preparing your files: Raster file export** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/preparing-your-files

In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it.
Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

### PMC3812051#p001

**Ten Simple Rules for Reproducible Computational Research — Rule 1: For Every Result, Keep Track of How It Was Produced** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

Whenever a result may be of potential interest, keep track of how it was produced. When doing this, one will frequently find that getting from raw data to the final result involves many interrelated steps (single commands, scripts, programs). We refer to such a sequence of steps, whether it is automated or performed manually, as an analysis workflow. While the essential part of an analysis is often represented by only one of the steps, the full sequence of pre- and post-processing steps are often critical in order to reach the achieved result. For every involved step, you should ensure that every detail that may influence the execution of the step is recorded. If the step is performed by a computer program, the critical details include the name and version of the program, as well as the exact parameters and inputs that were used.

### PMC3812051#p002

**Ten Simple Rules for Reproducible Computational Research — Rule 1: For Every Result, Keep Track of How It Was Produced** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

Although manually noting the precise sequence of steps taken allows for an analysis to be reproduced, the documentation can easily get out of sync with how the analysis was really performed in its final version. By instead specifying the full analysis workflow in a form that allows for direct execution, one can ensure that the specification matches the analysis that was (subsequently) performed, and that the analysis can be reproduced by yourself or others in an automated way. Such executable descriptions [10] might come in the form of simple shell scripts or makefiles [15], [16] at the command line, or in the form of stored workflows in a workflow management system [10], [11], [13], [17], [18].

### PMC3812051#p005

**Ten Simple Rules for Reproducible Computational Research — Rule 3: Archive the Exact Versions of All External Programs Used** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

In order to exactly reproduce a given result, it may be necessary to use programs in the exact versions used originally. Also, as both input and output formats may change between versions, a newer version of a program may not even run without modifying its inputs. Even having noted which version was used of a given program, it is not always trivial to get hold of a program in anything but the current version. Archiving the exact versions of programs actually used may thus save a lot of hassle at later stages. In some cases, all that is needed is to store a single executable or source code file. In other cases, a given program may again have specific requirements to other installed programs/packages, or dependencies to specific operating system components. To ensure future availability, the only viable solution may then be to store a full virtual machine image of the operating system and program. As a minimum, you should note the exact names and versions of the main programs you use.

### PMC3812051#p006

**Ten Simple Rules for Reproducible Computational Research — Rule 4: Version Control All Custom Scripts** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

Even the slightest change to a computer program can have large intended or unintended consequences. When a continually developed piece of code (typically a small script) has been used to generate a certain result, only that exact state of the script may be able to produce that exact output, even given the same input data and parameters. As also discussed for rules 3 and 6, exact reproduction of results may in certain situations be essential. If computer code is not systematically archived along its evolution, backtracking to a code state that gave a certain result may be a hopeless task. This can cast doubt on previous results, as it may be impossible to know if they were partly the result of a bug or otherwise unfortunate behavior.

### PMC3812051#p007

**Ten Simple Rules for Reproducible Computational Research — Rule 4: Version Control All Custom Scripts** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

The standard solution to track evolution of code is to use a version control system [15], such as Subversion, Git, or Mercurial. These systems are relatively easy to set up and use, and may be used to systematically store the state of the code throughout development at any desired time granularity.

### PMC6657818#p003

**Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks — Introduction** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC6657818/

The interactive and narrative nature of computational notebooks presents unique opportunities for performing and sharing computational research. With some forethought, they can provide not only richly detailed descriptions of analyses but also interactive computing environments for replicating, exploring, and extending them. Yet, as with other computing environments, using notebooks for research requires special care. Interactively running and editing code in notebooks can delete key steps or introduce “hidden state” that confounds analyses and confuses readers [12]. Analyses documented in notebooks cannot be easily rerun if users do not first freeze their dependencies, share their data, and adequately describe their computing environment [13]. And many notebooks lack sufficient descriptive text to guide readers in using them [11,14].

### PMC6657818#p027

**Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks — Rule 10: Advocate for open research** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC6657818/

Clearly, the mere use of a computational notebook does not guarantee others will be able to read, run, or explore your analysis. If the convenience and interactivity of this technology has convinced you to adopt it, take the next step and become an advocate in your lab or workplace in promoting its effective use. Ask lab-mates or colleagues to try to run one of your notebooks and then listen when they explain any difficulties. Try to run their notebooks and let them know if you hit snags. Commit yourself to robust and reproducible analyses as key element of all your research group’s computational work, not a phase performed after an analysis is complete or an afterthought triggered by journal or reviewer demands.

### PMC6657818#p019

**Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks — Rule 7: Build a pipeline** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC6657818/

Because notebooks’ interactivity make them vulnerable to accidental overwriting or deletion of critical steps by the user, if your analysis runs quickly, make a habit of regularly restarting your kernel and rerunning all cells to make sure you did not accidentally delete a step while cleaning your notebook (and if you did, retrieve the code for it from version control). Restarting your kernel and running all cells is also a good final test of results. To allow partial execution of complex analyses, break long notebooks into smaller notebooks that focus on one or a few analysis steps. Then, ensure that each notebook stores serialized versions of key intermediate results to disk for subsequent notebooks to use.

### PMC6657818#p014

**Ten simple rules for writing and sharing computational analyses in Jupyter Notebooks — Rule 5: Record dependencies** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC6657818/

Rerunning your analysis in the future will require accessing not only your code but also any module or library that your code relied on. As is best practice across computational science, manage your dependencies using a package or environment manager like pip or Conda. These enable you to download modules and libraries, specify the version of each you want to use in your analysis, and even generate files such as Conda’s environment.yml or pip’s requirements.txt that concisely describe all of your dependencies. These files can be used by tools such as Binder or Docker to generate a “container” that other researchers can use to reproduce your analysis using the same versions of every module and library as you did. Always conduct your work in an environment created only from these dependencies to ensure you do not add undocumented dependencies.

### project-cedar#brief

**Synthetic Project Cedar research brief** (project; studio or synthetic fixture)

Public authored fixture; see data/project-corpus.v1.json.

Project Cedar is an authored public research fixture. Its reading pointer is PMC6657818. Follow that article identifier to research notebook hidden state and environment dependencies; this brief itself does not establish those scientific recommendations.

### project-maple#brief

**Synthetic Project Maple evidence memo** (project; studio or synthetic fixture)

Public authored fixture; see data/project-corpus.v1.json.

Project Maple is an authored public fixture. Its external reading pointer is PMC3812051, specifically the rule about keeping track of how a result was produced. Resolve that identifier in scientific literature before describing the required computational workflow details.

### project-cedar#policy-a

**Synthetic Cedar release policy A** (project; studio or synthetic fixture)

Public authored fixture; see data/project-corpus.v1.json.

Authored conflict fixture: For Project Cedar release R1, effective 2026-01-01, shadow evaluation must run for 48 hours before canary. The accountable owner is the engine lead.

### project-cedar#policy-b

**Synthetic Cedar release policy B** (project; studio or synthetic fixture)

Public authored fixture; see data/project-corpus.v1.json.

Authored conflict fixture: For Project Cedar release R1, effective 2026-01-01, shadow evaluation must run for 72 hours before canary. The accountable owner is the engine lead. No precedence rule is supplied between this policy and policy A.

### gc-inks-and-printers#epson-surecolor-p700

**Inks and printers: Epson SureColor P700** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/inks-and-printers

Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

### gc-who-we-are#a-conversation-then-a-print

**Who we are: A conversation, then a print** (studio; studio or synthetic fixture)

https://www.gicleeclub.com/who-we-are

Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing.
The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

### PMC4792175#p003

**The FAIR Guiding Principles for scientific data management and stewardship — Supporting discovery through good data management** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC4792175/

This article describes four foundational principles—Findability, Accessibility, Interoperability, and Reusability—that serve to guide data producers and publishers as they navigate around these obstacles, thereby helping to maximize the added-value gained by contemporary, formal scholarly digital publishing. Importantly, it is our intent that the principles apply not only to ‘data’ in the conventional sense, but also to the algorithms, tools, and workflows that led to that data. All scholarly digital research objects2—from data to analytical pipelines—benefit from application of these principles, since all components of the research process must be available to ensure transparency, reproducibility, and reusability.

### PMC3812051#p004

**Ten Simple Rules for Reproducible Computational Research — Rule 2: Avoid Manual Data Manipulation Steps** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3812051/

Whenever possible, rely on the execution of programs instead of manual procedures to modify data. Such manual procedures are not only inefficient and error-prone, they are also difficult to reproduce. If working at the UNIX command line, manual modification of files can usually be replaced by the use of standard UNIX commands or small custom scripts. If working with integrated frameworks, there will typically be a quite rich collection of components for data manipulation. As an example, manual tweaking of data files to attain format compatibility should be replaced by format converters that can be reenacted and included into executable workflows. Other manual operations like the use of copy and paste between documents should also be avoided. If manual operations cannot be avoided, you should as a minimum note down which data files were modified or moved, and for what purpose.

### PMC3886731#p016

**Best Practices for Scientific Computing — Let the Computer Do the Work** (science; full_text)

https://pmc.ncbi.nlm.nih.gov/articles/PMC3886731/

To avoid errors and inefficiencies from repeating commands manually, we recommend that scientists use a build tool to automate workflows (2c), e.g., specify the ways in which intermediate data files and final results depend on each other, and on the programs that create them, so that a single command will regenerate anything that needs to be regenerated.

## Negative and ambiguity review

`unspecified-1/2` omit the subject and should ask for clarification. `unknown-1` invents a fee and guarantee absent from synthetic Cedar fixtures. `unknown-2` requests an exact universal reproducibility percentage absent from the selected scientific passages. `ordering-2` requests Bitcoin/free guaranteed next-day delivery not established by the frozen ordering evidence. These do not establish absence from all possible studio publications or scientific literature.

API authorization is a separate decision. This packet does not authorize paid inference.
