# Human review and inference authorization

Reviewer: **Alex Severino**. References are AI-authored proposals accepted by Alex, not independently authored or exhaustively human-annotated scientific ground truth.

Alex explicitly replied **“Approve the proposed Project 3 references”** to the 32-question [source-only review packet](REVIEW.md), and separately **“Authorize Project 3 calls up to US$4.00”** to [API_PLAN.md](API_PLAN.md). The latter includes public/licensed/synthetic evidence, generated outputs and separate judging/verification, with a new project-specific ceiling; earlier approvals were not assumed.

`review/human-approval.v1.json` records the exact decisions, reviewer, receipt time and packet/draft hashes. `data/benchmark.v1.json` preserves proposed questions/findings/status/evidence groups. `data/benchmark.v2.json` preserves the same substantive reference content with approval and per-question hashes. No predictions were shown in the review packet, and labels are not changed to agree with model outputs.

The reviewed split is 24 development / eight held-out, grouped by question family. Selected positive evidence groups can overlap across families/documents; remaining corpus negatives are not individually human-reviewed, and there is no exhaustive relevance or inter-rater claim. Negative references mean the selected corpus does not establish the requested exact fact, not that no publication or private studio record could do so. Two conflict questions use explicitly authored public policies, not contradictory scientific findings.

The expected Epson references were checked against the actual frozen P700/UltraChrome PRO10 passage before issuing the review packet; printer DPI is distinct from file PPI. Scientific reference statements point to actual selected paragraphs, including exact program versions, notebook dependencies/hidden state and the FAIR principles. Mathematical expected values are independently calculable from the supplied pixels/PPI and 25.4 mm per inch.

Development output failures are preserved; fixes are permitted only before held-out freeze. The manifest records approved data/corpus/source/model/prompt/configuration before the first held-out request. The separate model scorer receives approved reference requirements for grading; planning and generation do not. An LLM score against approved criteria is still not human adjudication of the actual outputs. Failure analysis and limitations must say so.

API authorization excludes credentials, artwork, private fixtures and private reasoning. The ledger records all reservations/usage, including failures, with a global US$4 ceiling and no automatic increase. No approval here authorizes a merge, deployment, private-corpus access or a production integration.
