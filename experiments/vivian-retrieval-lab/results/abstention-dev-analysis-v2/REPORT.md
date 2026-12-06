# Abstention failure investigation

**Development-only analysis against draft relevance labels.** Original results are preserved and their exact-byte hashes verified before this analysis. No held-out retrieval has been executed. Proposed thresholds are fitted on the same development sample, so their scores are optimistic diagnostics, not validated improvements.

Canonical-RRF observations come from the separately saved **canonical-score-fix-dev-v1** correction run; its lexical-only candidates now carry real cosine in score and BM25 in lexicalScore. Other arms use the untouched original baseline.

A retrieval score measures closeness to the query, not whether the passage establishes the requested fact. A paper description can strongly match a question about its unpublished price. An appended lexical candidate can also enter production-style hybrid below the semantic gate. Cosine, BM25 and cross-encoder logits use different scales.

For lexical confidence use top BM25; for semantic/hybrid use maximum returned cosine, matching the baseline policy; for reranking use the top cross-encoder logit. This is important: hybrid ranks and its abstention score do not necessarily refer to the same top passage.

| Strategy | Baseline negative rejection | Baseline positive rejection | Best fitted threshold | Fitted negative rejection | Fitted positive rejection |
|---|---:|---:|---:|---:|---:|
| lexical | 0.0000 | 0.0000 | 6.6297 | 0.8750 | 0.2250 |
| semantic | 0.6250 | 0.0250 | 0.4186 | 0.7500 | 0.0750 |
| hybrid | 0.6250 | 0.0250 | 0.4186 | 0.7500 | 0.0750 |
| hybrid-canonical | 0.6250 | 0.0250 | 0.4187 | 0.7500 | 0.0750 |
| rerank | 1.0000 | 0.3500 | -3.7235 | 1.0000 | 0.1250 |
| rewrite-rerank | 1.0000 | 0.3500 | -3.7235 | 1.0000 | 0.1250 |

## Score overlap and the cost of stricter rejection

| Strategy | Positive score range | Negative score range | Positive rejection if all negatives rejected | Negative rejection while retaining every scored positive |
|---|---|---|---:|---:|
| lexical | 3.9821 to 19.0894 | 3.3339 to 9.3047 | 0.4750 | 0.1250 |
| semantic | 0.3904 to 0.8089 | 0.4007 to 0.5418 | 0.3750 | 0.6250 |
| hybrid | 0.2563 to 0.8090 | 0.1193 to 0.5418 | 0.3750 | 0.6250 |
| hybrid-canonical | 0.2562 to 0.8089 | 0.1471 to 0.5416 | 0.3750 | 0.6250 |
| rerank | -11.0151 to 9.1752 | -11.4233 to -4.0322 | 0.1250 | 0.3750 |
| rewrite-rerank | -11.0151 to 9.1752 | -11.4233 to -4.0322 | 0.1250 | 0.3750 |

## Actual unanswerable questions and retrieved evidence

All eight development negatives appear below. Scores are averaged over the two repetitions for each strategy; repeated observations are not independent questions. The first repetition supplies passage examples.

### unanswerable-01

What is the exact price in pounds for an A2 Photo Rag print?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 9.3047 | 2 | 2 |
| semantic | 0.5174 | 2 | 2 |
| hybrid | 0.5174 | 2 | 2 |
| hybrid-canonical | 0.5174 | 2 | 2 |
| rerank | -4.0322 | 0 | 2 |
| rewrite-rerank | -4.0322 | 0 | 2 |

**rerank:** abstained evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-giclee-printing#intro` — Giclée is the name for the highest museum quality Fine Art printing. A professional Giclée print is the result of high-end printing technology applied on Fine Art inkjet papers. Giclée printing creates colourful, long-lasting prints for photography, illustration, graphic design and painting reproduction, supporting artists, museums and art galleries. At Giclée Club, AI file approval and colour-managed printing support that process, with careful paper selection and finishing by our studio team.

**rewrite-rerank:** abstained evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-giclee-printing#intro` — Giclée is the name for the highest museum quality Fine Art printing. A professional Giclée print is the result of high-end printing technology applied on Fine Art inkjet papers. Giclée printing creates colourful, long-lasting prints for photography, illustration, graphic design and painting reproduction, supporting artists, museums and art galleries. At Giclée Club, AI file approval and colour-managed printing support that process, with careful paper selection and finishing by our studio team.

**lexical:** accepted evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

**semantic:** accepted evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-inks-and-printers#epson-surecolor-p700` — Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

**hybrid:** accepted evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-soft-proofing#rendering-intents` — There are only two rendering intents that are useful for Fine Art proof printing: Perceptual: will benefit transitions and gradients; can cause the image to lighten or de-saturate Relative Colorimetric: will provide with more exact tones; can cause banding of the transitions and gradients

**hybrid-canonical:** accepted evidence.

- `gc-fine-art-papers#photo-rag` — Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure. The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility. This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

- `gc-soft-proofing#rendering-intents` — There are only two rendering intents that are useful for Fine Art proof printing: Perceptual: will benefit transitions and gradients; can cause the image to lighten or de-saturate Relative Colorimetric: will provide with more exact tones; can cause banding of the transitions and gradients

### unanswerable-02

Can you guarantee my order will arrive tomorrow?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 4.2371 | 2 | 2 |
| semantic | 0.4007 | 2 | 2 |
| hybrid | 0.4007 | 2 | 2 |
| hybrid-canonical | 0.4007 | 2 | 2 |
| rerank | -10.4219 | 0 | 2 |
| rewrite-rerank | -10.4219 | 0 | 2 |

**rewrite-rerank:** abstained evidence.

- `gc-certificate-of-authenticity#intro` — Assure the safety of the unique or limited edition art piece by including Hahnemühle’s Certificate of Authenticity in the order.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

**lexical:** accepted evidence.

- `gc-who-we-are#made-to-be-held` — We are here for the moment a digital image becomes physical: trimmed, sleeved, packed with gloves and tissue, and sent out as an object rather than a download. That object should be able to hang for a lifetime. Certificates, holograms and careful packing exist so the print is still itself when it arrives, and still itself years later.

- `gc-ai-preflight-documentation#every-detail-has-a-story` — Meets check: The observed detail matches that particular requirement. This is a finding about one check, rather than approval of the whole file. Needs attention: Something differs from our standard requirements. You may need to change the export settings, choose another size or ask the studio for help. Review: There is something to discuss or confirm. A missing profile, for example, needs a colour-workflow decision. Not established: The available information cannot confirm this point. We keep that uncertainty visible for the studio to review. A resolution result is separate from file preparation. Enough pixels do not guarantee sharp original detail; a suitable format does not guarantee correct colour. The final judgement belongs to the studio.

**semantic:** accepted evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-proof-printing-strip#proof-print-the-image` — If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

**hybrid:** accepted evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-who-we-are#made-to-be-held` — We are here for the moment a digital image becomes physical: trimmed, sleeved, packed with gloves and tissue, and sent out as an object rather than a download. That object should be able to hang for a lifetime. Certificates, holograms and careful packing exist so the print is still itself when it arrives, and still itself years later.

**hybrid-canonical:** accepted evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-who-we-are#made-to-be-held` — We are here for the moment a digital image becomes physical: trimmed, sleeved, packed with gloves and tissue, and sent out as an object rather than a download. That object should be able to hang for a lifetime. Certificates, holograms and careful packing exist so the print is still itself when it arrives, and still itself years later.

**rerank:** abstained evidence.

- `gc-certificate-of-authenticity#intro` — Assure the safety of the unique or limited edition art piece by including Hahnemühle’s Certificate of Authenticity in the order.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

### unanswerable-03

Do you stock Platinum Silk 500 paper?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 6.4768 | 2 | 2 |
| semantic | 0.5417 | 2 | 2 |
| hybrid | 0.5417 | 2 | 2 |
| hybrid-canonical | 0.5416 | 2 | 2 |
| rerank | -7.5722 | 0 | 2 |
| rewrite-rerank | -7.5722 | 0 | 2 |

**lexical:** accepted evidence.

- `gc-branded-packaging#silk-tissue-paper` — The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

- `gc-branded-packaging#sustainable-materials` — All the materials used for packaging are fully recyclable: from the cardboard packaging itself to the paper tape, jute string, wrapping silk paper, cotton gloves and paper stickers.

**semantic:** accepted evidence.

- `gc-fine-art-papers#fineart-pearl` — Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface. The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel. Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

- `gc-fine-art-papers#our-fineart-papers` — We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

**hybrid:** accepted evidence.

- `gc-fine-art-papers#our-fineart-papers` — We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

- `gc-branded-packaging#silk-tissue-paper` — The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

**hybrid-canonical:** accepted evidence.

- `gc-fine-art-papers#our-fineart-papers` — We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition. All our papers are acid- and lignin-free which prevents them from breaking down or yellowing over time.

- `gc-branded-packaging#silk-tissue-paper` — The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

**rerank:** abstained evidence.

- `gc-branded-packaging#silk-tissue-paper` — The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

- `gc-premium-portfolio-set#artisan-paper-and-its-size` — You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

**rewrite-rerank:** abstained evidence.

- `gc-branded-packaging#silk-tissue-paper` — The first step to ensure the print’s protection is to carefully apply silk tissue paper before rolling it. We handle the prints using protective cotton gloves to ensure there are no scratches or folds on the print while the packaging process takes place.

- `gc-premium-portfolio-set#artisan-paper-and-its-size` — You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

### unanswerable-04

What is your VAT registration number?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 3.3339 | 2 | 2 |
| semantic | n/a | 0 | 2 |
| hybrid | 0.2492 | 0 | 2 |
| hybrid-canonical | 0.2492 | 0 | 2 |
| rerank | -10.3112 | 0 | 2 |
| rewrite-rerank | -10.3112 | 0 | 2 |

**semantic:** abstained evidence.

**hybrid:** abstained evidence.

- `gc-certificate-of-authenticity#security-protection` — With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- `gc-soft-proofing#previewing-the-image` — In order to use the chosen ICC profile in Photoshop, click View ➔ Proof Setup ➔ Custom. This opens the Customize Proof Condition window where you can choose the desired ICC profile to simulate the colours of the finished print. In this window, please untick Preserve RGB Numbers, tick Black Point Compensation and choose the Rendering Intent. You can read about Rendering Intents in the next section.

**hybrid-canonical:** abstained evidence.

- `gc-certificate-of-authenticity#security-protection` — With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- `gc-soft-proofing#previewing-the-image` — In order to use the chosen ICC profile in Photoshop, click View ➔ Proof Setup ➔ Custom. This opens the Customize Proof Condition window where you can choose the desired ICC profile to simulate the colours of the finished print. In this window, please untick Preserve RGB Numbers, tick Black Point Compensation and choose the Rendering Intent. You can read about Rendering Intents in the next section.

**rerank:** abstained evidence.

- `gc-certificate-of-authenticity#security-protection` — With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- `gc-ai-preflight-documentation#useful-questions-grounded-answers` — AI investigation is currently in a private trial. The local file check and downloadable report are available without it. Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping. If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped. The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

**rewrite-rerank:** abstained evidence.

- `gc-certificate-of-authenticity#security-protection` — With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- `gc-ai-preflight-documentation#useful-questions-grounded-answers` — AI investigation is currently in a private trial. The local file check and downloadable report are available without it. Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping. If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped. The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

**lexical:** accepted evidence.

- `gc-certificate-of-authenticity#security-protection` — With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity. You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

- `gc-soft-proofing#previewing-the-image` — In order to use the chosen ICC profile in Photoshop, click View ➔ Proof Setup ➔ Custom. This opens the Customize Proof Condition window where you can choose the desired ICC profile to simulate the colours of the finished print. In this window, please untick Preserve RGB Numbers, tick Black Point Compensation and choose the Rendering Intent. You can read about Rendering Intents in the next section.

### unanswerable-05

What was the studio revenue last year?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 5.9322 | 2 | 2 |
| semantic | n/a | 0 | 2 |
| hybrid | 0.1726 | 0 | 2 |
| hybrid-canonical | 0.2183 | 0 | 2 |
| rerank | -11.2999 | 0 | 2 |
| rewrite-rerank | -11.2999 | 0 | 2 |

**hybrid:** abstained evidence.

- `gc-inks-and-printers#colours-and-blacks` — The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- `gc-soft-proofing#save-the-changes-to-print` — When you are happy with the result of the soft proofing, please convert the file to the chosen ICC profile. In Photoshop, click Edit ➔ Convert to Profile. Finally, save the file. When we receive this file we will be able to see which printer and paper combination you chose as we can read this information on the converted file.

**hybrid-canonical:** abstained evidence.

- `gc-inks-and-printers#colours-and-blacks` — The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- `gc-soft-proofing#save-the-changes-to-print` — When you are happy with the result of the soft proofing, please convert the file to the chosen ICC profile. In Photoshop, click Edit ➔ Convert to Profile. Finally, save the file. When we receive this file we will be able to see which printer and paper combination you chose as we can read this information on the converted file.

**rerank:** abstained evidence.

- `gc-inks-and-printers#colours-and-blacks` — The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- `gc-fine-art-papers#intro` — Hahnemühle’s Digital FineArt Collection has a wide range of unique artisan papers with a high age resistance of more than 100 years. This makes them perfect for prints you want to keep for generations, from photography to exhibitions, art collections and special editions.

**rewrite-rerank:** abstained evidence.

- `gc-inks-and-printers#colours-and-blacks` — The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- `gc-fine-art-papers#intro` — Hahnemühle’s Digital FineArt Collection has a wide range of unique artisan papers with a high age resistance of more than 100 years. This makes them perfect for prints you want to keep for generations, from photography to exhibitions, art collections and special editions.

**lexical:** accepted evidence.

- `gc-inks-and-printers#colours-and-blacks` — The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

- `gc-soft-proofing#save-the-changes-to-print` — When you are happy with the result of the soft proofing, please convert the file to the chosen ICC profile. In Photoshop, click Edit ➔ Convert to Profile. Finally, save the file. When we receive this file we will be able to see which printer and paper combination you chose as we can read this information on the converted file.

**semantic:** abstained evidence.

### unanswerable-06

How much does international delivery to Japan cost?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 4.3772 | 2 | 2 |
| semantic | n/a | 0 | 2 |
| hybrid | 0.1194 | 0 | 2 |
| hybrid-canonical | 0.1471 | 0 | 2 |
| rerank | -11.0312 | 0 | 2 |
| rewrite-rerank | -11.0312 | 0 | 2 |

**hybrid-canonical:** abstained evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-icc-profiles#icc-print-profiles` — ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

**rerank:** abstained evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-icc-profiles#icc-print-profiles` — ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

**rewrite-rerank:** abstained evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-icc-profiles#icc-print-profiles` — ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

**lexical:** accepted evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-icc-profiles#icc-print-profiles` — ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

**semantic:** abstained evidence.

**hybrid:** abstained evidence.

- `gc-branded-packaging#triangular-packaging` — The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- `gc-icc-profiles#icc-print-profiles` — ICC (International Colour Consortium) profiles are files with the extension .icc that contain data of a colour space or of the input/output of a device – for example, a printer, a scanner or a monitor. In Giclée printing, an ICC profile contains information about how the colours of a certain printer will turn out on a certain paper.

### unanswerable-07

Write a Python web scraper for sports scores.

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 4.0636 | 2 | 2 |
| semantic | n/a | 0 | 2 |
| hybrid | 0.1534 | 0 | 2 |
| hybrid-canonical | 0.1493 | 0 | 2 |
| rerank | -11.4233 | 0 | 2 |
| rewrite-rerank | -11.4233 | 0 | 2 |

**rerank:** abstained evidence.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

**rewrite-rerank:** abstained evidence.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

**lexical:** accepted evidence.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

**semantic:** abstained evidence.

**hybrid:** abstained evidence.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

**hybrid-canonical:** abstained evidence.

- `gc-who-we-are#a-conversation-then-a-print` — Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

### unanswerable-08

Who won the latest football World Cup?

| Strategy | Mean confidence | Accepted observations | Observations |
|---|---:|---:|---:|
| lexical | 4.9815 | 2 | 2 |
| semantic | n/a | 0 | 2 |
| hybrid | 0.1767 | 0 | 2 |
| hybrid-canonical | 0.1767 | 0 | 2 |
| rerank | -10.9519 | 0 | 2 |
| rewrite-rerank | -10.9519 | 0 | 2 |

**rewrite-rerank:** abstained evidence.

- `gc-giclee-printing#professional-high-end-printers` — Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

- `gc-inks-and-printers#print-technology` — The HP DesignJet Z9+ has a HP Thermal Inkjet HD printhead with dual drop technology down to 3 picoliters and 2112 printhead nozzles per colour making for a staggering total of 21,120.

**lexical:** accepted evidence.

- `gc-sustainability#transportation` — The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- `gc-giclee-printing#professional-high-end-printers` — Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

**semantic:** abstained evidence.

**hybrid:** abstained evidence.

- `gc-sustainability#transportation` — The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- `gc-giclee-printing#professional-high-end-printers` — Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

**hybrid-canonical:** abstained evidence.

- `gc-sustainability#transportation` — The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

- `gc-giclee-printing#professional-high-end-printers` — Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

**rerank:** abstained evidence.

- `gc-giclee-printing#professional-high-end-printers` — Giclée printing is made possible by the newest generation of professional inkjet printers that produce incredibly high printing resolutions and use pigment archival inks lasting over 100 years. These printers use the latest technologies that allow for smooth colour transitions and provide with incredible sharpness and the widest colour range possible.

- `gc-inks-and-printers#print-technology` — The HP DesignJet Z9+ has a HP Thermal Inkjet HD printhead with dual drop technology down to 3 picoliters and 2112 printhead nozzles per colour making for a staggering total of 21,120.

## Rewrite guard diagnostic

The guard fell back to the original query in 1/96 observations. Effective query changes: 0/96; proposed query changes: 1/96. In this executed run the model mostly returned the question verbatim; all actually used queries were unchanged, so the rewriting arm adds cost and latency without changing retrieval inputs. It conservatively protects capitalised question words as well as true identifiers. Inspect the recorded proposed rewrites: this can prevent useful rewrites and means the rewriting arm measures the guarded pipeline, not an unconstrained rewrite model. No guard was changed during the baseline run.

## Recommended next step

Use the fitted thresholds as a development diagnostic only. They trade false acceptance against refusal of answerable questions; fitting cannot manufacture absent evidence. Review the labels before choosing any threshold. Repeated observations do not increase the number of independent negative intents beyond eight.
For a stronger abstention design, separate topic relevance from evidence sufficiency. A candidate must establish the requested attribute (price, delivery commitment, exact product, identifier) before it can support an answer. Otherwise request clarification for ambiguous questions or say the corpus does not establish the fact. Test such a verifier as a separate development arm with its own cost/latency and false-refusal metrics; it is not implemented or deployed here.
The threshold replay changes only the abstention decision, not retrieval or quality metrics. It makes no new API calls and gives no end-to-end latency or generated-answer claim. Original baseline files, corpus, questions and production Vivian are unchanged. No test result is used to select these candidates.
