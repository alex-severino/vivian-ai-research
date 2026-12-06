# Outstanding review decisions

Only unresolved decisions and proposed additions appear here. Previously accepted primary evidence is recorded separately in HUMAN_REVIEW.md. No held-out retrieval has been run.

## Three answerability decisions

| Question | Recorded judgment | Source evidence / proposed resolution |
|---|---|---|
| ambiguous-07: “Is the investigation available?” | Alex set `gc-ai-preflight-documentation#useful-questions-grounded-answers` to **0**. No positive remains. | That passage says “AI investigation is currently in a private trial.” Keep the grade 0 and classify the unspecified referent as **requires clarification / unanswerable as worded**, or explicitly revise the grade/approve the conditional alternative C07. Do not silently treat it as answerable. |
| ambiguous-08: “Will downloading send it to you?” | Alex set `gc-ai-preflight-documentation#your-report` to **0**. No positive remains. | That passage says “Downloading it does not send it to the studio.” Keep grade 0 and classify the unspecified referents as **requires clarification / unanswerable as worded**, or explicitly revise the grade/approve conditional alternative C08. |
| unanswerable-01: exact A2 Photo Rag price in pounds | Alex marked uncertain. | All 93 frozen passages were read. Only two discuss price: `gc-who-we-are#a-conversation-then-a-print` and `gc-ai-preflight-documentation#a-clearer-way-to-talk-print`; both say price is confirmed with the studio. Neither gives any price, and no passage supplies an A2 price in pounds. Proposed answerability: **false**. |

“Requires clarification” distinguishes an underspecified question from a factual answer absent from the corpus. Either is scored as non-answerable under the chosen as-worded policy, only if Alex confirms it. The question wording itself will not change.

## Missing evidence proposals

This is an AI-assisted source-content audit, **not exhaustive human annotation**. It covers every question/passage pair (60 × 93 = 5,580) without consulting retrieval results. The grade-zero remainder is AI-assessed, and the original irrelevant controls are not represented as individually human-reviewed.

**Recommended confirmation batch: A01–A31 except A05: 62 proposed additions.** A05 adds six borderline shared-property judgments and can be accepted or rejected separately. C07/C08 are two conditional alternatives, excluded from the batch. See [proposed-additions.v1.csv](human-review/proposed-additions.v1.csv) for full exact passage IDs, the question text, grades, rationale and full source text. [CORPUS_REVIEW.md](CORPUS_REVIEW.md) has all source passages.

Grade 2 means the passage establishes the requested fact/operation. Grade 1 means substantive partial evidence or a plausible underspecified interpretation. Topical overlap alone is grade 0. Existing human grades are never overridden by this audit.

| Group | Questions | Proposed grade | Passage suffixes (full IDs and text in CSV) | Reason |
|---|---|---:|---|---|
| A01 | ambiguous-06 | 1 | `gc-fine-art-papers#fineart-pearl` | FineArt Pearl explicitly has a delicately textured surface; the same partial grade as the three papers accepted by Alex. |
| A02 | paraphrase-04 | 2 | `gc-sample-packs#sample-pack-illustration`<br>`gc-sample-packs#sample-pack-graphic-design`<br>`gc-sample-packs#sample-pack-painting`<br>`gc-sample-packs#sample-pack-mixed-arts` | Each passage describes actual artworks printed on the four papers for seeing or feeling print/paper differences. |
| A03 | multi_passage-10 | 2 | `gc-sustainability#intro` | The introduction explicitly states both solar energy and recyclable papers/packaging. |
| A04 | keyword-10 | 2 | `gc-proof-printing-strip#the-strip` | Describes the physical strip dimensions and selection of printed image regions. |
| A05 (optional) | keyword-02, keyword-03, keyword-04, multi_passage-01, multi_passage-02, multi_passage-03 | 1 | `gc-fine-art-papers#our-fineart-papers` | Universal acid-/lignin-free properties apply to the named studio papers, but do not give their individual specifications. This is a borderline partial-relevance convention; explicitly approve or reject this group. |
| A06 | keyword-06 | 1 | `gc-preparing-your-files#printing-requirements`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print` | Gives substantive export settings (flattened TIFF, profile, compression or resolution), although not all Photoshop steps. |
| A07 | paraphrase-01 | 1 | `gc-ai-preflight-documentation#a-few-things-worth-knowing-1` | Explains why a 300 PPI label can still have too few pixels at the chosen size. |
| A08 | paraphrase-02 | 2 | `gc-preparing-your-files#ai-preflight-file-check` | Explicitly says the local checker examines technical details while artwork stays in the browser. |
| A09 | paraphrase-02 | 1 | `gc-ai-preflight-documentation#a-little-more-understanding` | States that file details are read on the device before sending the original to the studio; less explicit about upload than the primary passage. |
| A10 | paraphrase-04 | 1 | `gc-proof-printing-strip#intro`<br>`gc-proof-printing-strip#proof-print-the-image` | A physical proof is an alternative way to see and feel an actual print, although it is not a sample-pack comparison. |
| A11 | paraphrase-05 | 1 | `gc-proof-printing-strip#the-strip` | Recommends a colourful/complex area or highlights/shadows/mid tones for the physical proof. |
| A12 | paraphrase-07 | 1 | `gc-ai-preflight-documentation#format-preparation`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print`<br>`gc-ai-preflight-documentation#a-few-things-worth-knowing-1` | States the flattened TIFF requirement or warns that not detecting layers does not prove flattening. |
| A13 | paraphrase-08 | 2 | `gc-branded-packaging#intro` | Explicitly permits an artist name, logo, pattern or signature on the package. |
| A14 | paraphrase-08 | 1 | `gc-who-we-are#a-conversation-then-a-print` | Says customers can ask for a branded sticker but does not detail full-colour packaging production. |
| A15 | paraphrase-09 | 1 | `gc-who-we-are#our-vision-1`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print`<br>`gc-ai-preflight-documentation#your-studio-message` | Describes an enquiry or editable contact draft before confirming the print; less direct about absence of checkout. |
| A16 | identifiers-08 | 1 | `gc-proof-printing-strip#intro`<br>`gc-proof-printing-strip#proof-print-the-image` | Explains preview purpose/when to order, while the existing primary passage supplies the exact dimensions. |
| A17 | identifiers-09 | 2 | `gc-ai-preflight-documentation#colour-profile` | Explicitly specifies 8-bit RGB and sRGB or Adobe RGB (1998). |
| A18 | identifiers-09 | 1 | `gc-preparing-your-files#vector-file-export` | Specifies RGB and the exact profiles but not 8-bit depth. |
| A19 | ambiguous-01 | 2 | `gc-preparing-your-files#ai-preflight-file-check`<br>`gc-ai-preflight-documentation#what-the-file-reveals` | The technical checker leaves final approval/review to the studio. |
| A20 | ambiguous-01 | 1 | `gc-ai-preflight-documentation#useful-questions-grounded-answers`<br>`gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution` | AI results never approve a print, or file size/resolution still needs final studio review. |
| A21 | ambiguous-02 | 1 | `gc-preparing-your-files#ai-preflight-file-check`<br>`gc-ai-preflight-documentation#your-studio-message` | Distinguishes local artwork from consent-based metadata investigation, consistent with Alex’s partial primary grades. |
| A22 | ambiguous-03 | 1 | `gc-preparing-your-files#find-out-the-maximum-print-size`<br>`gc-ai-preflight-documentation#size-changes-the-picture-1`<br>`gc-ai-preflight-documentation#useful-questions-grounded-answers` | Explains size/resolution constraints, smaller alternatives and no automatic artwork resizing. |
| A23 | ambiguous-04 | 1 | `gc-preparing-your-files#vector-file-export`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print`<br>`gc-ai-preflight-documentation#format-preparation`<br>`gc-ai-preflight-documentation#a-few-things-worth-knowing-1` | Provides final TIFF/profile/export preparation facts without assuming the unspecified file/tool. |
| A24 | ambiguous-05 | 1 | `gc-ai-preflight-documentation#size-changes-the-picture-2`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print` | Describes margins/crop and borders inside final dimensions; does not replace the 10mm safe-area rule. |
| A25 | ambiguous-09 | 1 | `gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution`<br>`gc-ai-preflight-documentation#pixels-print-size`<br>`gc-ai-preflight-documentation#useful-questions-grounded-answers`<br>`gc-ai-preflight-documentation#a-few-things-worth-knowing-1` | Supplies effective-resolution constraints, smaller-size alternatives or chosen-size warnings. |
| A26 | ambiguous-10 | 1 | `gc-ai-preflight-documentation#useful-questions-grounded-answers` | Explicitly says artwork is never automatically resized or cropped; the primary placement passage explains Fit versus Fill. |
| A27 | multi_passage-05 | 1 | `gc-ai-preflight-documentation#a-clearer-way-to-talk-print` | Says borders belong inside final dimensions and references safe-area guidance. |
| A28 | multi_passage-06 | 1 | `gc-preparing-your-files#ai-preflight-file-check`<br>`gc-ai-preflight-documentation#your-studio-message`<br>`gc-ai-preflight-documentation#a-little-more-understanding` | Adds local inspection/metadata-sharing facts but is less complete than the two approved primary passages. |
| A29 | multi_passage-07 | 1 | `gc-preparing-your-files#raster-file-export`<br>`gc-preparing-your-files#vector-file-export`<br>`gc-preparing-your-files#flatten-the-image`<br>`gc-ai-preflight-documentation#colour-profile`<br>`gc-ai-preflight-documentation#format-preparation`<br>`gc-ai-preflight-documentation#a-clearer-way-to-talk-print` | Directly supports the export-settings part of this multi-part question. |
| A30 | multi_passage-07 | 1 | `gc-preparing-your-files#ai-preflight-file-check`<br>`gc-ai-preflight-documentation#every-detail-has-a-story`<br>`gc-ai-preflight-documentation#what-the-file-reveals`<br>`gc-ai-preflight-documentation#useful-questions-grounded-answers` | Supports the distinction between technical findings/AI results and final studio approval. |
| A31 | multi_passage-08 | 1 | `gc-proof-printing-strip#intro` | Gives the reason for a proof before larger printing; dimensions and A3 trigger remain in the approved primary passages. |
| C07 (conditional) | ambiguous-07 | 1 | `gc-preparing-your-files#ai-preflight-file-check` | Says a development preview offers investigation after consent; approve only if the question is intentionally about this AI Preflight feature. |
| C08 (conditional) | ambiguous-08 | 1 | `gc-ai-preflight-documentation#a-clearer-way-to-talk-print` | Explains report actions and that nothing is sent automatically; approve only if the unspecified download means the report PDF. |

## API authorization

The earlier spending approval explicitly covered development questions only. After these label decisions are resolved, the proposed held-out run sends the 12 held-out questions to OpenAI for embeddings and query rewriting, uses the already-installed local cross-encoder and evaluates the same six arms, with two timing repetitions. Request: **up to US$0.10 additional estimated API charges**, staying within US$0.50 cumulative total. No artwork, credentials or private studio fixtures are sent. No API call will be made until this held-out payload and expenditure are explicitly authorized.

## What confirmation enables

Apply only the confirmed additions/answerability decisions in a new dataset revision; keep the original draft and results untouched. Re-score existing development observations without inference. Freeze dataset/corpus/code/model/prompt hashes and both predeclared reranker thresholds (0 and the original development-fitted -3.7235450744628906), then execute held-out once as a fixed evaluation with timing repeats. No configuration is selected using held-out outcomes.
