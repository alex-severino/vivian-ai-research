# Vivian retrieval benchmark

Status: **draft; human review required**. Split: **dev**. Human relevance review is required before product conclusions.

Corpus: 99f766fec99cdc3aa7cb7491e0853e1509436d61f39cd87cfdc2e4a7e7c13d81; 93 studio passages. Dataset: dd55a4fc408873c14117a4d6bf06d738ef25af43df0d8ab0714cb6e9034c4dce.
Executed 96 observations; 2 requested repetitions; wall time 17.4825 seconds. Run completed.

Raw observations, full retrieved passage text, scores, rewrites, per-stage latency and model usage are in results.json and observations.jsonl. questions.csv has one row per question/strategy/repeat/k. No answer generation is scored.

| Strategy | k | P | Recall | Hit | MRR | nDCG | p50 ms | p95 ms | Known USD | Unpriced |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| hybrid-canonical | 1 | 0.7500 | 0.5708 | 0.7500 | 0.7500 | 0.7500 | 172.8515 | 223.7065 | 0.0000 | 0 |
| hybrid-canonical | 3 | 0.3750 | 0.7854 | 0.9000 | 0.8208 | 0.7705 | 172.8515 | 223.7065 | 0.0000 | 0 |
| hybrid-canonical | 5 | 0.2400 | 0.8229 | 0.9000 | 0.8208 | 0.7854 | 172.8515 | 223.7065 | 0.0000 | 0 |
| hybrid-canonical | 8 | 0.1625 | 0.8729 | 0.9250 | 0.8250 | 0.8059 | 172.8515 | 223.7065 | 0.0000 | 0 |

## Category results at k=5

| Strategy | Category | Observations | Recall | MRR | nDCG |
|---|---|---:|---:|---:|---:|
| hybrid-canonical | keyword | 16 | 0.9375 | 0.9375 | 0.9321 |
| hybrid-canonical | paraphrase | 16 | 0.7500 | 0.6875 | 0.6785 |
| hybrid-canonical | identifiers | 16 | 1.0000 | 1.0000 | 0.9931 |
| hybrid-canonical | ambiguous | 16 | 0.5833 | 0.6042 | 0.5295 |
| hybrid-canonical | multi_passage | 16 | 0.8438 | 0.8750 | 0.7937 |
| hybrid-canonical | unanswerable | 16 | n/a | n/a | n/a |

## Abstention and unanswerable questions

| Strategy | Negative observations | Retrieved irrelevant evidence | Correct abstention | False abstention on answerable |
|---|---:|---:|---:|---:|
| hybrid-canonical | 16 | 1.0000 | 0.6250 | 0.0250 |

## Failure analysis

Examples below include retrieved passage IDs, scores and actual text. A positive can retrieve some relevant evidence while still missing other required passages.

### hybrid-canonical: keyword-01

What are the Photo Rag specifications?

Recall@5: 0.5000. Abstained: false. 

- gc-fine-art-papers#photo-rag; score 0.7015; rerank n/a: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- gc-inks-and-printers#epson-surecolor-p700; score 0.5125; rerank n/a: Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

- gc-fine-art-papers#fineart-pearl; score 0.5067; rerank n/a: Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface. The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel. Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### hybrid-canonical: paraphrase-02

Can I inspect my picture without sending it to a server?

Recall@5: 0.0000. Abstained: false. 

- gc-ai-preflight-documentation#what-the-file-reveals; score 0.3717; rerank n/a: Readable metadata and the file structures we can inspect. Some formats and private Photoshop data reveal less than others. Anything we cannot establish is clearly marked for review. These are technical observations. The checker does not judge your artwork, examine its visual sharpness, establish colour accuracy or prove that it has never been enlarged. Our studio reviews the original before printing.

- gc-preparing-your-files#intro; score 0.3438; rerank n/a: A carefully prepared file is the starting point for a detailed, faithful print. These guidelines help you prepare the artwork for file review and our colour-managed print workflow. It can be a little daunting at first, so please feel completely free to contact us. You can ask us any questions you might have about preparing the files for printing.

- gc-ai-preflight-documentation#your-report; score 0.3403; rerank n/a: The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

### hybrid-canonical: paraphrase-04

I want to feel the printed surfaces before choosing; what can I request?

Recall@5: 0.0000. Abstained: false. 

- gc-proof-printing-strip#intro; score 0.5995; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

- gc-preparing-your-files#intro; score 0.5888; rerank n/a: A carefully prepared file is the starting point for a detailed, faithful print. These guidelines help you prepare the artwork for file review and our colour-managed print workflow. It can be a little daunting at first, so please feel completely free to contact us. You can ask us any questions you might have about preparing the files for printing.

- gc-soft-proofing#rendering-intents; score 0.5609; rerank n/a: There are only two rendering intents that are useful for Fine Art proof printing: Perceptual: will benefit transitions and gradients; can cause the image to lighten or de-saturate Relative Colorimetric: will provide with more exact tones; can cause banding of the transitions and gradients

### hybrid-canonical: ambiguous-01

Is the check enough to approve my print?

Recall@5: 0.5000. Abstained: false. 

- gc-home#before-the-ink; score 0.5991; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

- gc-proof-printing-strip#intro; score 0.5453; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

- gc-ai-preflight-documentation#every-detail-has-a-story; score 0.5237; rerank n/a: Meets check: The observed detail matches that particular requirement. This is a finding about one check, rather than approval of the whole file. Needs attention: Something differs from our standard requirements. You may need to change the export settings, choose another size or ask the studio for help. Review: There is something to discuss or confirm. A missing profile, for example, needs a colour-workflow decision. Not established: The available information cannot confirm this point. We keep that uncertainty visible for the studio to review. A resolution result is separate from file preparation. Enough pixels do not guarantee sharp original detail; a suitable format does not guarantee correct colour. The final judgement belongs to the studio.

### hybrid-canonical: ambiguous-02

Will it upload my work?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#the-local-check; score 0.4429; rerank n/a: Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

- gc-home#before-the-ink; score 0.4387; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

- gc-preparing-your-files#ai-preflight-file-check; score 0.4668; rerank n/a: The local checker below examines technical file details, including resolution at your chosen print size. The artwork stays in your browser. Our development preview also offers AI investigation of selected technical metadata after you explicitly agree to share it. If the file needs work, we will let you know so you can adjust it or choose a more suitable print size. Our studio makes the final approval and is here to help with questions about paper, colour and preparation. Every order needs the studio's file approval before it is printed.

### hybrid-canonical: ambiguous-03

Can you make it bigger?

Recall@5: 0.0000. Abstained: false. 

- gc-home#before-the-ink; score 0.3905; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

- gc-proof-printing-strip#proof-print-the-image; score 0.2518; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.3865; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### hybrid-canonical: ambiguous-04

What should I send?

Recall@5: 0.0000. Abstained: false. 

- gc-ai-preflight-documentation#a-little-more-understanding; score 0.4527; rerank n/a: Your file carries useful information about how it was made. We read those details on your device and compare them with our print requirements. The check helps you make decisions before you send the original to the studio.

- gc-ai-preflight-documentation#your-studio-message; score 0.4140; rerank n/a: Continuing to the contact form carries a draft in this browser tab for up to 30 minutes. The draft is used once. You can edit it before adding your details and pressing Send. If you choose AI investigation, the shared metadata is processed by the AI provider under its applicable data policies. Keeping the artwork local does not mean the optional metadata investigation runs entirely on your device.

- gc-ai-preflight-documentation#your-report; score 0.3051; rerank n/a: The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

### hybrid-canonical: ambiguous-06

Which one feels textured?

Recall@5: 0.6667. Abstained: false. 

- gc-fine-art-papers#german-etching; score 0.3586; rerank n/a: Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure. German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts. This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

- gc-fine-art-papers#photo-rag; score 0.3539; rerank n/a: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- gc-sample-packs#sample-pack-mixed-arts; score 0.3519; rerank n/a: Here you will find four different artworks – an illustration, a design, a photograph and a painting – each one on a different Hahnemühle paper. This will give you an idea of what Giclée printing feels and looks like.

### hybrid-canonical: ambiguous-08

Will downloading send it to you?

Recall@5: 1.0000. Abstained: true. 

- gc-ai-preflight-documentation#your-report; score 0.2562; rerank n/a: The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

- gc-ai-preflight-documentation#a-little-more-understanding; score 0.2159; rerank n/a: Your file carries useful information about how it was made. We read those details on your device and compare them with our print requirements. The check helps you make decisions before you send the original to the studio.

- gc-ai-preflight-documentation#your-studio-message; score 0.2358; rerank n/a: Continuing to the contact form carries a draft in this browser tab for up to 30 minutes. The draft is used once. You can edit it before adding your details and pressing Send. If you choose AI investigation, the shared metadata is processed by the AI provider under its applicable data policies. Keeping the artwork local does not mean the optional metadata investigation runs entirely on your device.

### hybrid-canonical: multi_passage-03

List the specifications of all four available fine art papers.

Recall@5: 0.2500. Abstained: false. 

- gc-fine-art-papers#our-fineart-papers; score 0.7520; rerank n/a: We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

- gc-fine-art-papers#german-etching; score 0.6810; rerank n/a: Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure. German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts. This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

- gc-giclee-printing#fine-art-papers; score 0.6477; rerank n/a: Another essential component of true Giclée printing are unique high-quality papers created specifically for high-end printing. They are characterised by artisanal surface textures and special inkjet coatings that bring out an incredible amount of detail, contrast, brightness of colours and amazing depths of blacks. A key factor of these papers is their longevity of more than 100 years, which makes them ideal for art collections, limited editions, photography, and museum and gallery exhibitions.

### hybrid-canonical: multi_passage-07

What file settings should I export, and does the report approve them?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#a-few-things-worth-knowing-2; score 0.6409; rerank n/a: Is the report a print approval? No. It is a useful starting point. Our studio reviews the original detail, colour, borders, safe area and final export before approving a print.

- gc-preparing-your-files#vector-file-export; score 0.5798; rerank n/a: If the file is vector-based created in Illustrator, please make sure that the vector file is in the Color Mode RGB Color (File ➔ Document Color Mode) and confirm that the document uses sRGB or Adobe RGB (1998). Working-space settings alone do not establish the profile of an existing document; ask the studio if you are unsure about its colour workflow. Then export it as a raster TIFF file in 300 PPI. You can do this by clicking File ➔ Export ➔ Export As.

- gc-ai-preflight-documentation#a-clearer-way-to-talk-print; score 0.5908; rerank n/a: Your landscape PDF brings the chosen dimensions, effective resolution and file findings together in one place. If you have run an AI investigation, its supported suggestions and questions are included too. Reports work with or without AI. Keep the report for reference, copy the summary or continue to an editable studio enquiry. Nothing is sent automatically. Tell us about the print you have in mind and we can confirm the file, paper, final size and price together. Before export, keep the original, include any borders inside the final dimensions and follow our safe-area guidance. We ask for a flattened, uncompressed TIFF in the intended size, with an embedded colour profile.

### hybrid-canonical: unanswerable-01

What is the exact price in pounds for an A2 Photo Rag print?

Recall@5: n/a. Abstained: false. 

- gc-fine-art-papers#photo-rag; score 0.5174; rerank n/a: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- gc-soft-proofing#rendering-intents; score 0.4330; rerank n/a: There are only two rendering intents that are useful for Fine Art proof printing: Perceptual: will benefit transitions and gradients; can cause the image to lighten or de-saturate Relative Colorimetric: will provide with more exact tones; can cause banding of the transitions and gradients

- gc-inks-and-printers#epson-surecolor-p700; score 0.4487; rerank n/a: Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

### hybrid-canonical: unanswerable-02

Can you guarantee my order will arrive tomorrow?

Recall@5: n/a. Abstained: false. 

- gc-branded-packaging#triangular-packaging; score 0.4007; rerank n/a: The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- gc-who-we-are#made-to-be-held; score 0.3253; rerank n/a: We are here for the moment a digital image becomes physical: trimmed, sleeved, packed with gloves and tissue, and sent out as an object rather than a download. That object should be able to hang for a lifetime. Certificates, holograms and careful packing exist so the print is still itself when it arrives, and still itself years later.

- gc-proof-printing-strip#proof-print-the-image; score 0.3536; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### hybrid-canonical: unanswerable-03

Do you stock Platinum Silk 500 paper?

Recall@5: n/a. Abstained: false. 

- gc-fine-art-papers#our-fineart-papers; score 0.5151; rerank n/a: We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

- gc-branded-packaging#silk-tissue-paper; score 0.4766; rerank n/a: The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

- gc-fine-art-papers#fineart-pearl; score 0.5416; rerank n/a: Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface. The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel. Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

## Interpretation and recommendation

Treat these as provisional development measurements. Draft labels are incomplete judgments: an unlabelled passage may be relevant, and ambiguous questions need adjudication. Repeated requests measure timing variation, not independent relevance samples; no confidence intervals or significance claims are made.
Preserve production retrieval while a human reviews the labels. Compare strategies on the reviewed development set before choosing a quality/latency/cost trade-off, then execute the held-out test once. An improvement here does not establish improved generated answers.
API prices are estimates from recorded usage. Local inference has zero billed API cost but consumes hardware. The first cross-encoder call includes loading. Model downloads/install time are outside query timings. No application cache or answer generator is used. Thresholds are uncalibrated and score types differ. See metadata.json for candidate pools, versions, host, request ordering and exact conditions.
