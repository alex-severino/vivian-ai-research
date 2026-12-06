# Vivian retrieval benchmark

Status: **draft; human review required**. Split: **dev**. Human relevance review is required before product conclusions.

Corpus: 99f766fec99cdc3aa7cb7491e0853e1509436d61f39cd87cfdc2e4a7e7c13d81; 93 studio passages. Dataset: dd55a4fc408873c14117a4d6bf06d738ef25af43df0d8ab0714cb6e9034c4dce.
Executed 96 observations; 2 requested repetitions; wall time 0.0653 seconds. Run completed.

Raw observations, full retrieved passage text, scores, rewrites, per-stage latency and model usage are in results.json and observations.jsonl. questions.csv has one row per question/strategy/repeat/k. No answer generation is scored.

| Strategy | k | P | Recall | Hit | MRR | nDCG | p50 ms | p95 ms | Known USD | Unpriced |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| lexical | 1 | 0.6000 | 0.4708 | 0.6000 | 0.6000 | 0.6000 | 0.1311 | 0.2799 | 0.0000 | 0 |
| lexical | 3 | 0.3583 | 0.7479 | 0.8750 | 0.7333 | 0.7011 | 0.1311 | 0.2799 | 0.0000 | 0 |
| lexical | 5 | 0.2250 | 0.7688 | 0.8750 | 0.7333 | 0.7110 | 0.1311 | 0.2799 | 0.0000 | 0 |
| lexical | 8 | 0.1406 | 0.7688 | 0.8750 | 0.7333 | 0.7110 | 0.1311 | 0.2799 | 0.0000 | 0 |

## Category results at k=5

| Strategy | Category | Observations | Recall | MRR | nDCG |
|---|---|---:|---:|---:|---:|
| lexical | keyword | 16 | 0.9375 | 0.8542 | 0.8696 |
| lexical | paraphrase | 16 | 0.5625 | 0.5000 | 0.4922 |
| lexical | identifiers | 16 | 0.9375 | 1.0000 | 0.9783 |
| lexical | ambiguous | 16 | 0.5625 | 0.5625 | 0.4879 |
| lexical | multi_passage | 16 | 0.8438 | 0.7500 | 0.7271 |
| lexical | unanswerable | 16 | n/a | n/a | n/a |

## Abstention and unanswerable questions

| Strategy | Negative observations | Retrieved irrelevant evidence | Correct abstention | False abstention on answerable |
|---|---:|---:|---:|---:|
| lexical | 16 | 1.0000 | 0.0000 | 0.0000 |

## Failure analysis

Examples below include retrieved passage IDs, scores and actual text. A positive can retrieve some relevant evidence while still missing other required passages.

### lexical: keyword-01

What are the Photo Rag specifications?

Recall@5: 0.5000. Abstained: false. 

- gc-fine-art-papers#photo-rag; score 11.1621; rerank n/a: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- gc-inks-and-printers#transitions-and-gradients; score 3.2876; rerank n/a: The blacks are of incredible depth and crispness as the HP DesignJet Z9+ has a Matte and Photo Black cartridges as well as a designated Grey cartridge to further perfect gradients and colour transitions.

- gc-inks-and-printers#colour-representation; score 2.8958; rerank n/a: It uses 9 pigment based inks, namely: Cyan, Magenta, Yellow, Matte Black, Photo Black, Chromatic Red, Chromatic Green, Chromatic Blue and Grey. This means it can reproduce colour schemes to extremely high fidelities as it disposes of both RGB and CMYK colour models.

### lexical: paraphrase-02

Can I inspect my picture without sending it to a server?

Recall@5: 0.0000. Abstained: false. 

- gc-preparing-your-files#intro; score 4.2371; rerank n/a: A carefully prepared file is the starting point for a detailed, faithful print. These guidelines help you prepare the artwork for file review and our colour-managed print workflow. It can be a little daunting at first, so please feel completely free to contact us. You can ask us any questions you might have about preparing the files for printing.

- gc-ai-preflight-documentation#what-the-file-reveals; score 3.9821; rerank n/a: Readable metadata and the file structures we can inspect. Some formats and private Photoshop data reveal less than others. Anything we cannot establish is clearly marked for review. These are technical observations. The checker does not judge your artwork, examine its visual sharpness, establish colour accuracy or prove that it has never been enlarged. Our studio reviews the original before printing.

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 3.3238; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### lexical: paraphrase-04

I want to feel the printed surfaces before choosing; what can I request?

Recall@5: 0.0000. Abstained: false. 

- gc-sample-packs#sample-pack-graphic-design; score 5.8185; rerank n/a: Four graphic designs printed on the four Hahnemühle papers, making it possible to compare colour, surface and detail across the paper selection.

- gc-fine-art-papers#german-etching; score 5.5546; rerank n/a: Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure. German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts. This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

- gc-proof-printing-strip#intro; score 5.3446; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

### lexical: paraphrase-05

How can I preview the real colours on paper before a large print?

Recall@5: 0.5000. Abstained: false. 

- gc-proof-printing-strip#intro; score 7.6088; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

- gc-preparing-your-files#ai-preflight-file-check; score 6.3846; rerank n/a: The local checker below examines technical file details, including resolution at your chosen print size. The artwork stays in your browser. Our development preview also offers AI investigation of selected technical metadata after you explicitly agree to share it. If the file needs work, we will let you know so you can adjust it or choose a more suitable print size. Our studio makes the final approval and is here to help with questions about paper, colour and preparation. Every order needs the studio's file approval before it is printed.

- gc-home#before-the-ink; score 6.1158; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

### lexical: paraphrase-08

Can I put my own visual identity on the parcel?

Recall@5: 0.0000. Abstained: false. 

- gc-ai-preflight-documentation#what-the-file-reveals; score 3.9821; rerank n/a: Readable metadata and the file structures we can inspect. Some formats and private Photoshop data reveal less than others. Anything we cannot establish is clearly marked for review. These are technical observations. The checker does not judge your artwork, examine its visual sharpness, establish colour accuracy or prove that it has never been enlarged. Our studio reviews the original before printing.

### lexical: identifiers-07

Why must text stay 10mm from every edge?

Recall@5: 0.5000. Abstained: false. 

- gc-preparing-your-files#safe-area; score 11.7821; rerank n/a: Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required. It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame. To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

- gc-preparing-your-files#ai-preflight-file-check; score 5.0067; rerank n/a: The local checker below examines technical file details, including resolution at your chosen print size. The artwork stays in your browser. Our development preview also offers AI investigation of selected technical metadata after you explicitly agree to share it. If the file needs work, we will let you know so you can adjust it or choose a more suitable print size. Our studio makes the final approval and is here to help with questions about paper, colour and preparation. Every order needs the studio's file approval before it is printed.

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 4.6928; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### lexical: ambiguous-01

Is the check enough to approve my print?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#every-detail-has-a-story; score 5.1739; rerank n/a: Meets check: The observed detail matches that particular requirement. This is a finding about one check, rather than approval of the whole file. Needs attention: Something differs from our standard requirements. You may need to change the export settings, choose another size or ask the studio for help. Review: There is something to discuss or confirm. A missing profile, for example, needs a colour-workflow decision. Not established: The available information cannot confirm this point. We keep that uncertainty visible for the studio to review. A resolution result is separate from file preparation. Enough pixels do not guarantee sharp original detail; a suitable format does not guarantee correct colour. The final judgement belongs to the studio.

- gc-ai-preflight-documentation#useful-questions-grounded-answers; score 4.7066; rerank n/a: AI investigation is currently in a private trial. The local file check and downloadable report are available without it. Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping. If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped. The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

- gc-home#before-the-ink; score 3.4928; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

### lexical: ambiguous-02

Will it upload my work?

Recall@5: 0.5000. Abstained: false. 

- gc-certificate-of-authenticity#provide-certificate-details; score 7.6433; rerank n/a: All you need to do is add the certificate option when ordering the print, upload the digital signature and fill in the details of the artwork.

- gc-ai-preflight-documentation#the-local-check; score 4.2596; rerank n/a: Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

- gc-home#before-the-ink; score 3.2161; rerank n/a: How large can the work go? Check the detail at your intended print size, with your artwork still on your device.

### lexical: ambiguous-03

Can you make it bigger?

Recall@5: 0.0000. Abstained: false. 

- gc-proof-printing-strip#proof-print-the-image; score 4.1087; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

- gc-inks-and-printers#surecolor-technology; score 3.6748; rerank n/a: The Epson SureColor P700 uses the same technology as its large-format bigger siblings. Its state-of-the-art MicroPiezo AMC 10-channel drop-on-demand printhead with ink-repelling coating technology is created to produce stunning results.

- gc-fine-art-papers#fineart-pearl; score 2.5914; rerank n/a: Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface. The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel. Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

### lexical: ambiguous-04

What should I send?

Recall@5: 0.0000. Abstained: false. 

- gc-ai-preflight-documentation#your-report; score 4.2839; rerank n/a: The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

- gc-ai-preflight-documentation#a-little-more-understanding; score 3.7721; rerank n/a: Your file carries useful information about how it was made. We read those details on your device and compare them with our print requirements. The check helps you make decisions before you send the original to the studio.

- gc-ai-preflight-documentation#your-studio-message; score 3.0742; rerank n/a: Continuing to the contact form carries a draft in this browser tab for up to 30 minutes. The draft is used once. You can edit it before adding your details and pressing Send. If you choose AI investigation, the shared metadata is processed by the AI provider under its applicable data policies. Keeping the artwork local does not mean the optional metadata investigation runs entirely on your device.

### lexical: ambiguous-05

What about the edges?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 4.6928; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-preparing-your-files#safe-area; score 3.1155; rerank n/a: Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required. It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame. To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

### lexical: multi_passage-03

List the specifications of all four available fine art papers.

Recall@5: 0.2500. Abstained: false. 

- gc-giclee-printing#intro; score 7.5949; rerank n/a: Giclée is the name for the highest museum quality Fine Art printing. A professional Giclée print is the result of high-end printing technology applied on Fine Art inkjet papers. Giclée printing creates colourful, long-lasting prints for photography, illustration, graphic design and painting reproduction, supporting artists, museums and art galleries. At Giclée Club, AI file approval and colour-managed printing support that process, with careful paper selection and finishing by our studio team.

- gc-fine-art-papers#german-etching; score 7.5859; rerank n/a: Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure. German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts. This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

- gc-fine-art-papers#our-fineart-papers; score 7.1401; rerank n/a: We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

### lexical: multi_passage-07

What file settings should I export, and does the report approve them?

Recall@5: 0.5000. Abstained: false. 

- gc-preparing-your-files#vector-file-export; score 8.5265; rerank n/a: If the file is vector-based created in Illustrator, please make sure that the vector file is in the Color Mode RGB Color (File ➔ Document Color Mode) and confirm that the document uses sRGB or Adobe RGB (1998). Working-space settings alone do not establish the profile of an existing document; ask the studio if you are unsure about its colour workflow. Then export it as a raster TIFF file in 300 PPI. You can do this by clicking File ➔ Export ➔ Export As.

- gc-ai-preflight-documentation#a-few-things-worth-knowing-2; score 6.1615; rerank n/a: Is the report a print approval? No. It is a useful starting point. Our studio reviews the original detail, colour, borders, safe area and final export before approving a print.

- gc-ai-preflight-documentation#a-clearer-way-to-talk-print; score 6.0695; rerank n/a: Your landscape PDF brings the chosen dimensions, effective resolution and file findings together in one place. If you have run an AI investigation, its supported suggestions and questions are included too. Reports work with or without AI. Keep the report for reference, copy the summary or continue to an editable studio enquiry. Nothing is sent automatically. Tell us about the print you have in mind and we can confirm the file, paper, final size and price together. Before export, keep the original, include any borders inside the final dimensions and follow our safe-area guidance. We ask for a flattened, uncompressed TIFF in the intended size, with an embedded colour profile.

### lexical: unanswerable-01

What is the exact price in pounds for an A2 Photo Rag print?

Recall@5: n/a. Abstained: false. 

- gc-fine-art-papers#photo-rag; score 9.3047; rerank n/a: Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- gc-who-we-are#a-conversation-then-a-print; score 4.3543; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 3.6741; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### lexical: unanswerable-02

Can you guarantee my order will arrive tomorrow?

Recall@5: n/a. Abstained: false. 

- gc-who-we-are#made-to-be-held; score 4.2371; rerank n/a: We are here for the moment a digital image becomes physical: trimmed, sleeved, packed with gloves and tissue, and sent out as an object rather than a download. That object should be able to hang for a lifetime. Certificates, holograms and careful packing exist so the print is still itself when it arrives, and still itself years later.

- gc-ai-preflight-documentation#every-detail-has-a-story; score 3.8814; rerank n/a: Meets check: The observed detail matches that particular requirement. This is a finding about one check, rather than approval of the whole file. Needs attention: Something differs from our standard requirements. You may need to change the export settings, choose another size or ask the studio for help. Review: There is something to discuss or confirm. A missing profile, for example, needs a colour-workflow decision. Not established: The available information cannot confirm this point. We keep that uncertainty visible for the studio to review. A resolution result is separate from file preparation. Enough pixels do not guarantee sharp original detail; a suitable format does not guarantee correct colour. The final judgement belongs to the studio.

- gc-branded-packaging#triangular-packaging; score 3.8369; rerank n/a: The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

### lexical: unanswerable-03

Do you stock Platinum Silk 500 paper?

Recall@5: n/a. Abstained: false. 

- gc-branded-packaging#silk-tissue-paper; score 6.4768; rerank n/a: The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

- gc-branded-packaging#sustainable-materials; score 5.7976; rerank n/a: All the materials used for packaging are fully recyclable: from the cardboard packaging itself to the paper tape, jute string, wrapping silk paper, cotton gloves and paper stickers.

- gc-fine-art-papers#our-fineart-papers; score 1.7339; rerank n/a: We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

### lexical: unanswerable-04

What is your VAT registration number?

Recall@5: n/a. Abstained: false. 

- gc-certificate-of-authenticity#security-protection; score 3.3339; rerank n/a: With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- gc-soft-proofing#previewing-the-image; score 3.0445; rerank n/a: In order to use the chosen ICC profile in Photoshop, click View ➔ Proof Setup ➔ Custom. This opens the Customize Proof Condition window where you can choose the desired ICC profile to simulate the colours of the finished print. In this window, please untick Preserve RGB Numbers, tick Black Point Compensation and choose the Rendering Intent. You can read about Rendering Intents in the next section.

- gc-ai-preflight-documentation#useful-questions-grounded-answers; score 2.1521; rerank n/a: AI investigation is currently in a private trial. The local file check and downloadable report are available without it. Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping. If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped. The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

### lexical: unanswerable-05

What was the studio revenue last year?

Recall@5: n/a. Abstained: false. 

- gc-inks-and-printers#colours-and-blacks; score 5.9322; rerank n/a: The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- gc-soft-proofing#save-the-changes-to-print; score 3.4058; rerank n/a: When you are happy with the result of the soft proofing, please convert the file to the chosen ICC profile. In Photoshop, click Edit ➔ Convert to Profile. Finally, save the file. When we receive this file we will be able to see which printer and paper combination you chose as we can read this information on the converted file.

- gc-fine-art-papers#intro; score 2.5996; rerank n/a: Hahnemühle’s Digital FineArt Collection has a wide range of unique artisan papers with a high age resistance of more than 100 years. This makes them perfect for prints you want to keep for generations, from photography to exhibitions, art collections and special editions.

### lexical: unanswerable-06

How much does international delivery to Japan cost?

Recall@5: n/a. Abstained: false. 

- gc-branded-packaging#triangular-packaging; score 4.3772; rerank n/a: The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- gc-icc-profiles#icc-print-profiles; score 3.7541; rerank n/a: ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 3.3238; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

### lexical: unanswerable-07

Write a Python web scraper for sports scores.

Recall@5: n/a. Abstained: false. 

- gc-who-we-are#a-conversation-then-a-print; score 4.0636; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

### lexical: unanswerable-08

Who won the latest football World Cup?

Recall@5: n/a. Abstained: false. 

- gc-sustainability#transportation; score 4.9815; rerank n/a: The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- gc-giclee-printing#professional-high-end-printers; score 4.8907; rerank n/a: Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

- gc-inks-and-printers#print-technology; score 3.7950; rerank n/a: The HP DesignJet Z9+ has a HP Thermal Inkjet HD printhead with dual drop technology down to 3 picoliters and 2112 printhead nozzles per colour making for a staggering total of 21,120.

## Interpretation and recommendation

Treat these as provisional development measurements. Draft labels are incomplete judgments: an unlabelled passage may be relevant, and ambiguous questions need adjudication. Repeated requests measure timing variation, not independent relevance samples; no confidence intervals or significance claims are made.
Preserve production retrieval while a human reviews the labels. Compare strategies on the reviewed development set before choosing a quality/latency/cost trade-off, then execute the held-out test once. An improvement here does not establish improved generated answers.
API prices are estimates from recorded usage. Local inference has zero billed API cost but consumes hardware. The first cross-encoder call includes loading. Model downloads/install time are outside query timings. No application cache or answer generator is used. Thresholds are uncalibrated and score types differ. See metadata.json for candidate pools, versions, host, request ordering and exact conditions.
