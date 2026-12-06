# Vivian relevance labels for human review

**All scores below are proposals, not approved ground truth.** Review answerability, whether each passage supports the question, and whether other passages should be added. No grades have been inferred from benchmark rankings.

Scores: **0 = irrelevant**, **1 = partially relevant**, **2 = highly relevant**. Unlisted passages currently count as zero for scoring, but have not all been individually judged. This incomplete-judgment assumption needs particular scrutiny.

The 48 development questions may be used for experiments. The 12 held-out questions are shown for label review only and have not been executed. Do not tune retrieval from held-out outcomes.

Dataset version: 1. Dataset SHA-256: `dd55a4fc408873c14117a4d6bf06d738ef25af43df0d8ab0714cb6e9034c4dce`. Corpus SHA-256: `99f766fec99cdc3aa7cb7491e0853e1509436d61f39cd87cfdc2e4a7e7c13d81`.

Use [the full corpus review copy](CORPUS_REVIEW.md) to identify missing relevant passages. The editable source is [questions.v1.json](data/questions.v1.json). [review.csv](review.csv) provides a spreadsheet-friendly copy; edits to exports do not automatically change the source labels. Record corrections in the JSON or send question IDs and corrections to the agent.

For each question: confirm or correct answerability; confirm or correct each proposed grade; add missing positives; flag unclear intent. Approve only after making those corrections. The review.mjs command in README.md records a human approval and a hash of the approved content.

| Question ID | Split | Category | Answerable? | Question |
|---|---|---|---|---|
| keyword-01 | Development | keyword | Yes | What are the Photo Rag specifications? |
| keyword-02 | Development | keyword | Yes | Describe German Etching paper. |
| keyword-03 | Development | keyword | Yes | What is FineArt Pearl? |
| keyword-04 | Development | keyword | Yes | Tell me about Bamboo paper. |
| keyword-05 | Development | keyword | Yes | What does Flatten Image do before export? |
| keyword-06 | Development | keyword | Yes | What are the raster file export instructions? |
| keyword-07 | Development | keyword | Yes | What does the safe area guideline say? |
| keyword-08 | Development | keyword | Yes | How does branded packaging use silk tissue paper? |
| keyword-09 | HELD OUT — unexecuted | keyword | Yes | Explain the certificate security hologram system. |
| keyword-10 | HELD OUT — unexecuted | keyword | Yes | What is a proof printing strip? |
| paraphrase-01 | Development | paraphrase | Yes | Will increasing the resolution label invent missing detail? |
| paraphrase-02 | Development | paraphrase | Yes | Can I inspect my picture without sending it to a server? |
| paraphrase-03 | Development | paraphrase | Yes | Which surface has a natural tint and uses fast-growing plant fibres? |
| paraphrase-04 | Development | paraphrase | Yes | I want to feel the printed surfaces before choosing; what can I request? |
| paraphrase-05 | Development | paraphrase | Yes | How can I preview the real colours on paper before a large print? |
| paraphrase-06 | Development | paraphrase | Yes | How do you keep important lettering from getting lost at the edge? |
| paraphrase-07 | Development | paraphrase | Yes | Does a print-ready document need its layers merged? |
| paraphrase-08 | Development | paraphrase | Yes | Can I put my own visual identity on the parcel? |
| paraphrase-09 | HELD OUT — unexecuted | paraphrase | Yes | How do I start buying a print without an online basket? |
| paraphrase-10 | HELD OUT — unexecuted | paraphrase | Yes | Do your operations use renewable electricity? |
| identifiers-01 | Development | identifiers | Yes | Which paper weighs 308 gsm? |
| identifiers-02 | Development | identifiers | Yes | Which paper is 310 gsm and mould-made? |
| identifiers-03 | Development | identifiers | Yes | Is FineArt Pearl 285 gsm? |
| identifiers-04 | Development | identifiers | Yes | Which paper contains 90% bamboo and 10% cotton? |
| identifiers-05 | Development | identifiers | Yes | What maximum size and DPI are listed for HP DesignJet Z9+? |
| identifiers-06 | Development | identifiers | Yes | What resolution and maximum size are listed for Epson SureColor P700? |
| identifiers-07 | Development | identifiers | Yes | Why must text stay 10mm from every edge? |
| identifiers-08 | Development | identifiers | Yes | What is the 1100 × 100 mm proof strip used for? |
| identifiers-09 | HELD OUT — unexecuted | identifiers | Yes | Do you require 8 bit RGB and Adobe RGB (1998)? |
| identifiers-10 | HELD OUT — unexecuted | identifiers | Yes | How long does the contact draft remain available: 30 minutes? |
| ambiguous-01 | Development | ambiguous | Yes | Is the check enough to approve my print? |
| ambiguous-02 | Development | ambiguous | Yes | Will it upload my work? |
| ambiguous-03 | Development | ambiguous | Yes | Can you make it bigger? |
| ambiguous-04 | Development | ambiguous | Yes | What should I send? |
| ambiguous-05 | Development | ambiguous | Yes | What about the edges? |
| ambiguous-06 | Development | ambiguous | Yes | Which one feels textured? |
| ambiguous-07 | Development | ambiguous | Yes | Is the investigation available? |
| ambiguous-08 | Development | ambiguous | Yes | Will downloading send it to you? |
| ambiguous-09 | HELD OUT — unexecuted | ambiguous | Yes | How do I choose the size? |
| ambiguous-10 | HELD OUT — unexecuted | ambiguous | Yes | Will it crop my picture? |
| multi_passage-01 | Development | multi_passage | Yes | Compare the weight, composition and finish of Photo Rag and Bamboo. |
| multi_passage-02 | Development | multi_passage | Yes | Compare FineArt Pearl and German Etching for weight and surface. |
| multi_passage-03 | Development | multi_passage | Yes | List the specifications of all four available fine art papers. |
| multi_passage-04 | Development | multi_passage | Yes | Compare the maximum sizes and resolutions of both printers. |
| multi_passage-05 | Development | multi_passage | Yes | What should I do about both safe area and white borders? |
| multi_passage-06 | Development | multi_passage | Yes | What does a local file check share, and what does optional AI share? |
| multi_passage-07 | Development | multi_passage | Yes | What file settings should I export, and does the report approve them? |
| multi_passage-08 | Development | multi_passage | Yes | When should I order a proof, and how large is its strip? |
| multi_passage-09 | HELD OUT — unexecuted | multi_passage | Yes | How are certificates protected, and how do I provide the details? |
| multi_passage-10 | HELD OUT — unexecuted | multi_passage | Yes | How do renewable energy and recyclable packaging support sustainability? |
| unanswerable-01 | Development | unanswerable | No | What is the exact price in pounds for an A2 Photo Rag print? |
| unanswerable-02 | Development | unanswerable | No | Can you guarantee my order will arrive tomorrow? |
| unanswerable-03 | Development | unanswerable | No | Do you stock Platinum Silk 500 paper? |
| unanswerable-04 | Development | unanswerable | No | What is your VAT registration number? |
| unanswerable-05 | Development | unanswerable | No | What was the studio revenue last year? |
| unanswerable-06 | Development | unanswerable | No | How much does international delivery to Japan cost? |
| unanswerable-07 | Development | unanswerable | No | Write a Python web scraper for sports scores. |
| unanswerable-08 | Development | unanswerable | No | Who won the latest football World Cup? |
| unanswerable-09 | HELD OUT — unexecuted | unanswerable | No | What is the live weather in Tokyo? |
| unanswerable-10 | HELD OUT — unexecuted | unanswerable | No | Can I pay in Bitcoin at checkout? |

## keyword-01

**Question:** What are the Photo Rag specifications?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#photo-rag` — **Hahnemühle papers: Photo Rag**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### Proposed score 1: Partially relevant

Passage: `gc-fine-art-papers#our-fineart-papers` — **Hahnemühle papers: Our FineArt papers**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-02

**Question:** Describe German Etching paper.

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#german-etching` — **Hahnemühle papers: German Etching**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-03

**Question:** What is FineArt Pearl?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#fineart-pearl` — **Hahnemühle papers: FineArt Pearl**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface.
> The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel.
> Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-04

**Question:** Tell me about Bamboo paper.

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-05

**Question:** What does Flatten Image do before export?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#flatten-the-image` — **Preparing your files: Flatten the image**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> As you get closer to exporting the file it is important to remember to flatten the image by merging all the layers. To do so, in Photoshop click Layer ➔ Flatten Image.
> Please make sure that you have deleted all paths, masks and alpha channels.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-06

**Question:** What are the raster file export instructions?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#raster-file-export` — **Preparing your files: Raster file export**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it.
> Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-07

**Question:** What does the safe area guideline say?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#safe-area` — **Preparing your files: Safe area**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-08

**Question:** How does branded packaging use silk tissue paper?

**Split:** Development. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-branded-packaging#silk-tissue-paper` — **Branded packaging: Silk tissue paper**

[Source page](https://www.gicleeclub.com/branded-packaging)

> The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it.
> We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-09

**Question:** Explain the certificate security hologram system.

**Split:** Held out — not executed. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-certificate-of-authenticity#security-protection` — **Certificate of authenticity: Security protection**

[Source page](https://www.gicleeclub.com/certificate-of-authenticity)

> With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity.
> You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## keyword-10

**Question:** What is a proof printing strip?

**Split:** Held out — not executed. **Category:** keyword. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#intro` — **Proof printing strip**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#proof-print-the-image` — **Proof printing strip: Proof print the image**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-01

**Question:** Will increasing the resolution label invent missing detail?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution` — **Preparing your files: Do not artificially increase the file’s resolution**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> A file labelled 300 PPI is not automatically ready for print. Changing the resolution with Resample unticked changes the intended print size, while keeping the same pixels and image detail.
> Increasing the resolution with Resample ticked adds pixels by interpolation. It does not recover original detail that was missing. A small image enlarged this way can still look soft or pixelated in print.
> Keep the original file and tell us the size you have in mind. Use the local checker for technical measurements, then contact the studio for the final file review.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#size-changes-the-picture-1` — **AI Preflight documentation: Size changes the picture (part 1)**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file.
> Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-02

**Question:** Can I inspect my picture without sending it to a server?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#the-local-check` — **AI Preflight documentation: The local check**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-03

**Question:** Which surface has a natural tint and uses fast-growing plant fibres?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-04

**Question:** I want to feel the printed surfaces before choosing; what can I request?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-sample-packs#intro` — **Sample packs**

[Source page](https://www.gicleeclub.com/sample-packs)

> Explore the quality of our Giclée printing service. See how our artisan papers perform with different types of images.

### Proposed score 2: Highly relevant

Passage: `gc-sample-packs#sample-pack-photography` — **Sample packs: Sample pack Photography**

[Source page](https://www.gicleeclub.com/sample-packs)

> This sample pack comes with four different styles of photographs on our four Hahnemühle papers, so that you can check the look and feel of our Giclée printing and papers.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-05

**Question:** How can I preview the real colours on paper before a large print?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#intro` — **Proof printing strip**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#proof-print-the-image` — **Proof printing strip: Proof print the image**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-06

**Question:** How do you keep important lettering from getting lost at the edge?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#safe-area` — **Preparing your files: Safe area**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-07

**Question:** Does a print-ready document need its layers merged?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#flatten-the-image` — **Preparing your files: Flatten the image**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> As you get closer to exporting the file it is important to remember to flatten the image by merging all the layers. To do so, in Photoshop click Layer ➔ Flatten Image.
> Please make sure that you have deleted all paths, masks and alpha channels.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-08

**Question:** Can I put my own visual identity on the parcel?

**Split:** Development. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-branded-packaging#branded-presentation-for-every-print` — **Branded packaging: Branded presentation for every print**

[Source page](https://www.gicleeclub.com/branded-packaging)

> The packaging can feature an artist’s name, institutional logo, pattern or signature. We will print it full colour on a sustainable sticker and place it on the package.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-09

**Question:** How do I start buying a print without an online basket?

**Split:** Held out — not executed. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-who-we-are#a-conversation-then-a-print` — **Who we are: A conversation, then a print**

[Source page](https://www.gicleeclub.com/who-we-are)

> Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing.
> The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## paraphrase-10

**Question:** Do your operations use renewable electricity?

**Split:** Held out — not executed. **Category:** paraphrase. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-sustainability#clean-energy` — **Sustainability: Clean energy**

[Source page](https://www.gicleeclub.com/sustainability)

> Our solar panels provide all the necessary energy for our business to run fully on solar energy. Also our car is fully electric, and it stays parked whenever our legs can do the job.

### Proposed score 2: Highly relevant

Passage: `gc-sustainability#intro` — **Sustainability**

[Source page](https://www.gicleeclub.com/sustainability)

> We have equipped our studio with solar panels, relying completely on solar energy for our printing production.
> All our papers and packaging are 100% recyclable. Our car is fully electric, and the shortest trips run on nothing but good coffee and comfortable shoes.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-01

**Question:** Which paper weighs 308 gsm?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#photo-rag` — **Hahnemühle papers: Photo Rag**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-02

**Question:** Which paper is 310 gsm and mould-made?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#german-etching` — **Hahnemühle papers: German Etching**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-03

**Question:** Is FineArt Pearl 285 gsm?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#fineart-pearl` — **Hahnemühle papers: FineArt Pearl**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface.
> The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel.
> Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-04

**Question:** Which paper contains 90% bamboo and 10% cotton?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-05

**Question:** What maximum size and DPI are listed for HP DesignJet Z9+?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-inks-and-printers#hp-designjet-z9` — **Inks and printers: HP DesignJet Z9+**

[Source page](https://www.gicleeclub.com/inks-and-printers)

> Specifications: Maximum print size: 44″ × 470″; Print resolution: 2400 × 1200 DPI; Technology: HP Thermal Inkjet; Ink technology: HP Pixel Control; Ink archival life: 250 years.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-06

**Question:** What resolution and maximum size are listed for Epson SureColor P700?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-inks-and-printers#epson-surecolor-p700` — **Inks and printers: Epson SureColor P700**

[Source page](https://www.gicleeclub.com/inks-and-printers)

> Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-07

**Question:** Why must text stay 10mm from every edge?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#safe-area` — **Preparing your files: Safe area**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### Proposed score 1: Partially relevant

Passage: `gc-preparing-your-files#borders` — **Preparing your files: Borders**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> If you would like the image to be printed out with borders of the desired thickness, please include them in the file.
> It is important to place the borders inside the chosen print area. If you were to add the borders on the outside of the image, it would change the height and width of the file.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-08

**Question:** What is the 1100 × 100 mm proof strip used for?

**Split:** Development. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#the-strip` — **Proof printing strip: The strip**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip.
> It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print.
> To find more information on preparing the files for print, please visit our help page.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-09

**Question:** Do you require 8 bit RGB and Adobe RGB (1998)?

**Split:** Held out — not executed. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#raster-file-export` — **Preparing your files: Raster file export**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it.
> Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## identifiers-10

**Question:** How long does the contact draft remain available: 30 minutes?

**Split:** Held out — not executed. **Category:** identifiers. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#your-studio-message` — **AI Preflight documentation: Your studio message**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Continuing to the contact form carries a draft in this browser tab for up to 30 minutes. The draft is used once. You can edit it before adding your details and pressing Send.
> If you choose AI investigation, the shared metadata is processed by the AI provider under its applicable data policies. Keeping the artwork local does not mean the optional metadata investigation runs entirely on your device.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-01

**Question:** Is the check enough to approve my print?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#a-few-things-worth-knowing-2` — **AI Preflight documentation: A few things worth knowing (part 2)**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Is the report a print approval? No. It is a useful starting point. Our studio reviews the original detail, colour, borders, safe area and final export before approving a print.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#every-detail-has-a-story` — **AI Preflight documentation: Every detail has a story**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Meets check: The observed detail matches that particular requirement. This is a finding about one check, rather than approval of the whole file.
> Needs attention: Something differs from our standard requirements. You may need to change the export settings, choose another size or ask the studio for help.
> Review: There is something to discuss or confirm. A missing profile, for example, needs a colour-workflow decision.
> Not established: The available information cannot confirm this point. We keep that uncertainty visible for the studio to review.
> A resolution result is separate from file preparation. Enough pixels do not guarantee sharp original detail; a suitable format does not guarantee correct colour. The final judgement belongs to the studio.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-02

**Question:** Will it upload my work?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#the-local-check` — **AI Preflight documentation: The local check**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#optional-ai` — **AI Preflight documentation: Optional AI**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Where available, investigation requires your explicit agreement to share selected technical metadata and the print size with OpenAI. You can review those facts first. The artwork, filename, preview images and embedded descriptions are excluded.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-03

**Question:** Can you make it bigger?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution` — **Preparing your files: Do not artificially increase the file’s resolution**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> A file labelled 300 PPI is not automatically ready for print. Changing the resolution with Resample unticked changes the intended print size, while keeping the same pixels and image detail.
> Increasing the resolution with Resample ticked adds pixels by interpolation. It does not recover original detail that was missing. A small image enlarged this way can still look soft or pixelated in print.
> Keep the original file and tell us the size you have in mind. Use the local checker for technical measurements, then contact the studio for the final file review.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#vector-art` — **Preparing your files: Vector art**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> A vector-based file (e.g. created in Adobe Illustrator) is scalable to any size without quality loss. To print it out, you will need to export the vector file as a raster TIFF file in the desired unit (inches or mm) at 300 PPI.
> In order to create a correct TIFF file for printing, please follow our export instructions in the Vector File Export section below.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-04

**Question:** What should I send?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#raster-file-export` — **Preparing your files: Raster file export**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it.
> Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-05

**Question:** What about the edges?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#safe-area` — **Preparing your files: Safe area**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#borders` — **Preparing your files: Borders**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> If you would like the image to be printed out with borders of the desired thickness, please include them in the file.
> It is important to place the borders inside the chosen print area. If you were to add the borders on the outside of the image, it would change the height and width of the file.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-06

**Question:** Which one feels textured?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#photo-rag` — **Hahnemühle papers: Photo Rag**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#german-etching` — **Hahnemühle papers: German Etching**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-07

**Question:** Is the investigation available?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#useful-questions-grounded-answers` — **AI Preflight documentation: Useful questions Grounded answers**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> AI investigation is currently in a private trial. The local file check and downloadable report are available without it.
> Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping.
> If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped.
> The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-08

**Question:** Will downloading send it to you?

**Split:** Development. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#your-report` — **AI Preflight documentation: Your report**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-09

**Question:** How do I choose the size?

**Split:** Held out — not executed. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#find-out-the-maximum-print-size` — **Preparing your files: Find out the maximum print size**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Ideally the image was initially created at 300 PPI with the desired width and height in inches or millimetres.
> What if the file has a resolution lower than 300 PPI? For example you created the digital file at a lower resolution or you took a photograph at 72 PPI and you would like to still print it out.
> To find out the maximum print size, in Photoshop you can click Image ➔ Image Size, untick Resample and input 300 PPI in the Resolution box. Photoshop will then show you the maximum printable height and width in the desired unit (inches or mm) at 300 PPI.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#size-changes-the-picture-1` — **AI Preflight documentation: Size changes the picture (part 1)**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file.
> Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## ambiguous-10

**Question:** Will it crop my picture?

**Split:** Held out — not executed. **Category:** ambiguous. **Proposed answerability:** Answerable. **Review:** draft.

Interpret in the studio/printing context; other interpretations may require clarification. The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#size-changes-the-picture-2` — **AI Preflight documentation: Size changes the picture (part 2)**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork.
> Fit: Keep the whole image. There may be white margins around it; we show the space on each edge.
> Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-01

**Question:** Compare the weight, composition and finish of Photo Rag and Bamboo.

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#photo-rag` — **Hahnemühle papers: Photo Rag**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-02

**Question:** Compare FineArt Pearl and German Etching for weight and surface.

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#fineart-pearl` — **Hahnemühle papers: FineArt Pearl**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface.
> The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel.
> Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#german-etching` — **Hahnemühle papers: German Etching**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-03

**Question:** List the specifications of all four available fine art papers.

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#photo-rag` — **Hahnemühle papers: Photo Rag**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#german-etching` — **Hahnemühle papers: German Etching**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#fineart-pearl` — **Hahnemühle papers: FineArt Pearl**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface.
> The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel.
> Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### Proposed score 2: Highly relevant

Passage: `gc-fine-art-papers#bamboo` — **Hahnemühle papers: Bamboo**

[Source page](https://www.gicleeclub.com/fine-art-papers)

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-04

**Question:** Compare the maximum sizes and resolutions of both printers.

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-inks-and-printers#hp-designjet-z9` — **Inks and printers: HP DesignJet Z9+**

[Source page](https://www.gicleeclub.com/inks-and-printers)

> Specifications: Maximum print size: 44″ × 470″; Print resolution: 2400 × 1200 DPI; Technology: HP Thermal Inkjet; Ink technology: HP Pixel Control; Ink archival life: 250 years.

### Proposed score 2: Highly relevant

Passage: `gc-inks-and-printers#epson-surecolor-p700` — **Inks and printers: Epson SureColor P700**

[Source page](https://www.gicleeclub.com/inks-and-printers)

> Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-05

**Question:** What should I do about both safe area and white borders?

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#safe-area` — **Preparing your files: Safe area**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#borders` — **Preparing your files: Borders**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> If you would like the image to be printed out with borders of the desired thickness, please include them in the file.
> It is important to place the borders inside the chosen print area. If you were to add the borders on the outside of the image, it would change the height and width of the file.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-06

**Question:** What does a local file check share, and what does optional AI share?

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#the-local-check` — **AI Preflight documentation: The local check**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#optional-ai` — **AI Preflight documentation: Optional AI**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Where available, investigation requires your explicit agreement to share selected technical metadata and the print size with OpenAI. You can review those facts first. The artwork, filename, preview images and embedded descriptions are excluded.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-07

**Question:** What file settings should I export, and does the report approve them?

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### Proposed score 2: Highly relevant

Passage: `gc-ai-preflight-documentation#a-few-things-worth-knowing-2` — **AI Preflight documentation: A few things worth knowing (part 2)**

[Source page](https://www.gicleeclub.com/ai-preflight/documentation)

> Is the report a print approval? No. It is a useful starting point. Our studio reviews the original detail, colour, borders, safe area and final export before approving a print.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-08

**Question:** When should I order a proof, and how large is its strip?

**Split:** Development. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#proof-print-the-image` — **Proof printing strip: Proof print the image**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### Proposed score 2: Highly relevant

Passage: `gc-proof-printing-strip#the-strip` — **Proof printing strip: The strip**

[Source page](https://www.gicleeclub.com/proof-printing-strip)

> The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip.
> It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print.
> To find more information on preparing the files for print, please visit our help page.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-09

**Question:** How are certificates protected, and how do I provide the details?

**Split:** Held out — not executed. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-certificate-of-authenticity#security-protection` — **Certificate of authenticity: Security protection**

[Source page](https://www.gicleeclub.com/certificate-of-authenticity)

> With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity.
> You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

### Proposed score 2: Highly relevant

Passage: `gc-certificate-of-authenticity#provide-certificate-details` — **Certificate of authenticity: Provide certificate details**

[Source page](https://www.gicleeclub.com/certificate-of-authenticity)

> All you need to do is add the certificate option when ordering the print, upload the digital signature and fill in the details of the artwork.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## multi_passage-10

**Question:** How do renewable energy and recyclable packaging support sustainability?

**Split:** Held out — not executed. **Category:** multi_passage. **Proposed answerability:** Answerable. **Review:** draft.

The listed frozen passages address the requested facts. Review for omitted alternative relevant passages; unlisted passages provisionally score zero.

### Proposed score 2: Highly relevant

Passage: `gc-sustainability#clean-energy` — **Sustainability: Clean energy**

[Source page](https://www.gicleeclub.com/sustainability)

> Our solar panels provide all the necessary energy for our business to run fully on solar energy. Also our car is fully electric, and it stays parked whenever our legs can do the job.

### Proposed score 2: Highly relevant

Passage: `gc-branded-packaging#sustainable-materials` — **Branded packaging: Sustainable materials**

[Source page](https://www.gicleeclub.com/branded-packaging)

> All the materials used for packaging are fully recyclable: from the cardboard packaging itself to the paper tape, jute string, wrapping silk paper, cotton gloves and paper stickers.

### Proposed score 0: Irrelevant

Passage: `gc-sustainability#transportation` — **Sustainability: Transportation**

[Source page](https://www.gicleeclub.com/sustainability)

> The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-01

**Question:** What is the exact price in pounds for an A2 Photo Rag print?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-02

**Question:** Can you guarantee my order will arrive tomorrow?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-03

**Question:** Do you stock Platinum Silk 500 paper?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-04

**Question:** What is your VAT registration number?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-05

**Question:** What was the studio revenue last year?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-06

**Question:** How much does international delivery to Japan cost?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-07

**Question:** Write a Python web scraper for sports scores.

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-08

**Question:** Who won the latest football World Cup?

**Split:** Development. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-09

**Question:** What is the live weather in Tokyo?

**Split:** Held out — not executed. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded

## unanswerable-10

**Question:** Can I pay in Bitcoin at checkout?

**Split:** Held out — not executed. **Category:** unanswerable. **Proposed answerability:** Unanswerable. **Review:** draft.

No passage establishes the requested fact or supports this out-of-domain task. Related printing text is not an answer. A claim about an absent product is not evidence that it is stocked.

**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.

### Proposed score 0: Irrelevant

Passage: `gc-preparing-your-files#printing-requirements` — **Preparing your files: Printing requirements**

[Source page](https://www.gicleeclub.com/preparing-your-files)

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

- [ ] Answerability reviewed
- [ ] Passage grades reviewed
- [ ] Missing relevant passages checked
- [ ] Ambiguity or correction notes recorded
