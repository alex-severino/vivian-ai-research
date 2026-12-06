# Offline execution traces

**Real retrieved passages; scripted planning/generation. These are framework traces, not actual LLM research results.** Held-out and paid model comparisons remain pending.

## simple

What is the weight and composition of Photo Rag?

Stop: answered. Models: 1 **scripted**, tools: 1.

- search_all {"query":"What is the weight and composition of Photo Rag?"} → completed; gc-fine-art-papers#photo-rag, gc-fine-art-papers#our-fineart-papers, gc-inks-and-printers#transitions-and-gradients, gc-inks-and-printers#colour-representation

Final scripted output: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

## iterative

Follow the reading pointer in Project Cedar. What notebook hidden-state risk and dependency practice does that paper identify?

Stop: answered. Models: 4 **scripted**, tools: 2.

- Decision: research; Scripted fixture decision.
- search_project {"query":"Follow the reading pointer in Project Cedar. What notebook hidden-state risk and dependency practice does that paper identify?"} → completed; project-cedar#brief, project-maple#brief, project-cedar#policy-a, project-cedar#policy-b
- Decision: research; Scripted fixture decision.
- search_science {"query":"PMC6657818 notebooks hidden state dependencies"} → completed; PMC6657818#p003, PMC6657818#p014, PMC6657818#p011, PMC6657818#p021
- Decision: answer; Scripted fixture decision.

Final scripted output: The interactive and narrative nature of computational notebooks presents unique opportunities for performing and sharing computational research. With some forethought, they can provide not only richly detailed descriptions of analyses but also interactive computing environments for replicating, exploring, and extending them. Yet, as with other computing environments, using notebooks for research requires special care. Interactively running and editing code in notebooks can delete key steps or introduce “hidden state” that confounds analyses and confuses readers [12]. Analyses documented in notebooks cannot be easily rerun if users do not first freeze their dependencies, share their data, and adequately describe their computing environment [13]. And many notebooks lack sufficient descriptive text to guide readers in using them [11,14].

## unanswerable

According to the frozen literature, what is the exact universal percentage improvement in reproducibility from Jupyter notebooks?

Stop: model_abstention. Models: 2 **scripted**, tools: 1.

- Decision: research; Scripted fixture decision.
- search_all {"query":"According to the frozen literature, what is the exact universal percentage improvement in reproducibility from Jupyter notebooks?"} → completed; project-cedar#brief, PMC6657818#p004, PMC6657818#p022, PMC6657818#p017
- Decision: abstain; Scripted fixture decision.

Final scripted output: Scripted fixture decision.

## malformed-model

Photo Rag

Stop: malformed_model. Models: 1 **scripted**, tools: 0.

- Failure: malformed_model

Final scripted output: Research stopped: malformed_model. No unsupported replacement facts were generated.

## empty-retrieval

Photo Rag

Stop: empty_evidence. Models: 0 **scripted**, tools: 1.

- search_all {"query":"Photo Rag"} → completed; no evidence

Final scripted output: No supporting evidence was retrieved.

## exhausted-budget

Photo Rag

Stop: model_budget. Models: 0 **scripted**, tools: 0.

- Failure: model_budget

Final scripted output: Research stopped: model_budget. No unsupported replacement facts were generated.

## repeated-call

Photo Rag

Stop: answered. Models: 3 **scripted**, tools: 1.

- Decision: research; Scripted fixture decision.
- search_all {"query":"Photo Rag"} → completed; gc-fine-art-papers#photo-rag, gc-inks-and-printers#transitions-and-gradients, gc-inks-and-printers#colour-representation, gc-inks-and-printers#colours-and-blacks
- search_all {"query":" PHOTO RAG "} → duplicate_call; no evidence
- Decision: answer; Scripted fixture decision.

Final scripted output: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

