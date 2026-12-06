# Compact claim verification review packet

**Proposed labels only — no human approval has been recorded.** This packet contains 56 atomic claim/evidence examples grouped into 14 source families, plus eight separate compound-answer decomposition references. Read each family’s evidence once, then check its four rows. No model predictions are shown.

Semantic labels: **supported** = every asserted fact follows from the supplied evidence; **contradicted** = evidence establishes an incompatible fact; **insufficient_evidence** = the needed fact is absent or outside the evidence. Do not use outside knowledge to turn missing evidence into contradiction. Titles are part of the premise. Citation validity is assessed separately: a true claim with a missing/bad citation may still be semantically supported by the provided evidence bundle.

Source-fact families are kept together: 44 development examples and 12 held-out examples. Source passages are disjoint across splits. The held-out sources are proof strips, Epson printer details and authenticity certificates. No held-out inference will run before your review and a frozen configuration.

## photo-rag (dev)

**gc-fine-art-papers#photo-rag — Hahnemühle papers: Photo Rag**

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| photo-rag-1 | Photo Rag weighs 308 gsm. | supported | Yes | The specification explicitly says 308 gsm. |
| photo-rag-2 | Photo Rag weighs 300 gsm. | contradicted | Yes | The same paper is specified as 308 gsm, not 300. |
| photo-rag-3 | Photo Rag costs £25 per print. | insufficient_evidence | Yes | No price occurs in the supplied paper passage. Absence is not a contradictory price. |
| photo-rag-4 | Photo Rag is made from cotton. | supported | No citation | The source specifies 100% cotton, but the citation is missing. |

## german-etching (dev)

**gc-fine-art-papers#german-etching — Hahnemühle papers: German Etching**

> Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure.
> German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface. It is made from 100% alpha cellulose and feels very velvety to the touch which together with its matt inkjet coating makes for prints that amazingly reproduce colours, blacks and contrasts.
> This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| german-etching-1 | German Etching is a 310 gsm paper. | supported | Yes | Explicit 310 gsm specification. |
| german-etching-2 | German Etching has a glossy pearl finish. | contradicted | Yes | The passage explicitly specifies a matt coating, rather than a glossy pearl finish. |
| german-etching-3 | Every German Etching print is guaranteed to last forever. | insufficient_evidence | Yes | No finished-print lifetime guarantee is stated. |
| german-etching-4 | German Etching is not mould-made. | contradicted | Yes | The passage explicitly calls it genuine mould-made paper. |

## fineart-pearl (dev)

**gc-fine-art-papers#fineart-pearl — Hahnemühle papers: FineArt Pearl**

> Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface.
> The FineArt Pearl is a pure alpha cellulose paper that is provided with a premium inkjet coating which has a mid lustre pearly gloss. This bright white paper has a delicate surface with soft texture that makes for a smooth and silky feel.
> Printing on this Hahnemühle paper produces impressive results that make the reproduction of colour, details, contrast and deep blacks stand out.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| fineart-pearl-1 | FineArt Pearl weighs 285 gsm. | supported | Yes | Explicit weight. |
| fineart-pearl-2 | FineArt Pearl weighs 308 gsm. | contradicted | Yes | The specified weight is 285 gsm. |
| fineart-pearl-3 | Platinum Silk 500 is another name for FineArt Pearl. | insufficient_evidence | Yes | The evidence does not establish this alias; a missing alias is not an explicit denial. |
| fineart-pearl-4 | FineArt Pearl costs £25. | insufficient_evidence | Yes | The price is absent. The linked original answer mixes a true weight with an unsupported price. |

## bamboo (dev)

**gc-fine-art-papers#bamboo — Hahnemühle papers: Bamboo**

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| bamboo-1 | Bamboo paper contains 90% bamboo fibres. | supported | Yes | Explicit composition. |
| bamboo-2 | Bamboo paper is made from 100% cotton. | contradicted | Yes | The source gives 90% bamboo and 10% cotton. |
| bamboo-3 | Making one Bamboo sheet uses exactly 100 litres of water. | insufficient_evidence | Yes | The source mentions less water but gives no amount. |
| bamboo-4 | Optical brighteners are used to give Bamboo its natural white. | contradicted | Yes | The text explicitly says without optical brighteners. |

## file-preparation (dev)

**gc-preparing-your-files#printing-requirements — Preparing your files: Printing requirements**

> To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile.
> When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

**gc-preparing-your-files#raster-file-export — Preparing your files: Raster file export**

> In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it.
> Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| file-preparation-1 | The final print file should be a flattened TIFF. | supported | Yes | Explicit requirement. |
| file-preparation-2 | A JPEG meets the final file-format requirement. | contradicted | Yes | The final requirement is TIFF, rather than JPEG. |
| file-preparation-3 | sRGB is the only accepted colour profile. | contradicted | Yes | The requirement explicitly allows sRGB or Adobe RGB (1998). |
| file-preparation-4 | The print workflow asks for 8-bit RGB. | supported | Invalid: [{"passageId":"gc-preparing-your-files#printing-requirements","excerpt":"RGB Color at 16 bit is required."},{"passageId":"gc-preparing-your-files#raster-file-export","excerpt":"In Photoshop, please set the Color Mode to RGB Color at"}] | The claim is true, but its citation excerpt is fabricated. |

## safe-area (dev)

**gc-preparing-your-files#safe-area — Preparing your files: Safe area**

> Our professional printers produce borderless prints – this is why we need to receive the file in the exact size that you would like it to be printed in. This means that no added bleed area is required.
> It is important to keep all the essential elements of the image (e.g. logos or texts) inside the printed image without them being cut off in the printing process or overlapped with a frame.
> To do so, please place all the important elements of the image 10mm away from the edges on all sides of the image.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| safe-area-1 | Important image elements should be 10mm from every edge. | supported | Yes | Explicit distance and all-sides guidance. |
| safe-area-2 | The studio requires a 10cm safe area on every side. | contradicted | Yes | 10cm differs from the specified 10mm. |
| safe-area-3 | This safe area guarantees compatibility with every picture frame. | insufficient_evidence | Yes | No all-frame compatibility guarantee is stated. |
| safe-area-4 | Paris is the capital of France. | insufficient_evidence | Invalid: [{"passageId":"gc-preparing-your-files#safe-area"}] | The passage does not establish that fact; outside knowledge is not evidence. |

## proof-strip (test)

**gc-proof-printing-strip#the-strip — Proof printing strip: The strip**

> The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip.
> It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print.
> To find more information on preparing the files for print, please visit our help page.

**gc-proof-printing-strip#proof-print-the-image — Proof printing strip: Proof print the image**

> If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| proof-strip-1 | The proof strip measures 1100 × 100 mm. | supported | Yes | Exact dimensions appear in the evidence. |
| proof-strip-2 | The proof strip measures 1100 × 1000 mm. | contradicted | Yes | The height is 100 mm, not 1000. |
| proof-strip-3 | A proof printing strip costs £10. | insufficient_evidence | Yes | No strip price is supplied. |
| proof-strip-4 | A proof strip is recommended for prints bigger than A3. | supported | Yes | The passage says ordering one is a good idea above A3. |

## hp-printer (dev)

**gc-inks-and-printers#hp-designjet-z9 — Inks and printers: HP DesignJet Z9+**

> Specifications: Maximum print size: 44″ × 470″; Print resolution: 2400 × 1200 DPI; Technology: HP Thermal Inkjet; Ink technology: HP Pixel Control; Ink archival life: 250 years.

**gc-inks-and-printers#print-technology — Inks and printers: HP DesignJet Z9+ - Print technology**

> The HP DesignJet Z9+ has a HP Thermal Inkjet HD printhead with dual drop technology down to 3 picoliters and 2112 printhead nozzles per colour making for a staggering total of 21,120.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| hp-printer-1 | The HP DesignJet Z9+ maximum print dimensions are 44 by 470 inches. | supported | Yes | The specification uses inch marks. |
| hp-printer-2 | The HP DesignJet Z9+ maximum print dimensions are 44 by 470 millimetres. | contradicted | Yes | The published units are inches. |
| hp-printer-3 | The Z9+ printhead has a total of 2,112 nozzles. | contradicted | Yes | 2,112 is per colour; total is 21,120. |
| hp-printer-4 | Every finished print is guaranteed for 250 years. | insufficient_evidence | Yes | The source gives an ink archival-life rating, not a finished-print guarantee. |

## epson-printer (test)

**gc-inks-and-printers#epson-surecolor-p700 — Inks and printers: Epson SureColor P700**

> Specifications: Maximum print size: A3; Print resolution: 5760 × 1440 DPI; Technology: Epson MicroPiezo AMC; Ink technology: UltraChrome PRO10; Ink archival life: up to 400 years.

**gc-inks-and-printers#colours-and-blacks — Inks and printers: Epson SureColor P700 - Colours and blacks**

> The Epson SureColor P700 operates with 10 colour cartridges: Cyan, Light Cyan, Vivid Magenta, Vivid Light Magenta, Yellow, Grey, Light Grey, Violet, Photo Black and Matte Black. They make incredible high definition prints that last for up to 200 years for colour and up to 400 years for black and white.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| epson-printer-1 | The Epson SureColor P700 maximum print size is A3. | supported | Yes | Explicit printer and size. |
| epson-printer-2 | The Epson SureColor P700 maximum print size is A2. | contradicted | Yes | The specified maximum size is A3. |
| epson-printer-3 | The Epson SureColor P700 uses nine colour cartridges. | contradicted | Yes | The source states ten cartridges. |
| epson-printer-4 | Giclée Club provides free repairs for every Epson P700. | insufficient_evidence | Yes | The technical specifications do not establish a repair policy. |

## ai-privacy (dev)

**gc-ai-preflight-documentation#the-local-check — AI Preflight documentation: The local check**

> Selecting a file reads its metadata in your browser. It does not upload the artwork, create a cloud copy or change the file. The placement illustration is a diagram, not a decoded artwork preview.

**gc-ai-preflight-documentation#optional-ai — AI Preflight documentation: Optional AI**

> Where available, investigation requires your explicit agreement to share selected technical metadata and the print size with OpenAI. You can review those facts first. The artwork, filename, preview images and embedded descriptions are excluded.

**gc-ai-preflight-documentation#your-studio-message — AI Preflight documentation: Your studio message**

> Continuing to the contact form carries a draft in this browser tab for up to 30 minutes. The draft is used once. You can edit it before adding your details and pressing Send.
> If you choose AI investigation, the shared metadata is processed by the AI provider under its applicable data policies. Keeping the artwork local does not mean the optional metadata investigation runs entirely on your device.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| ai-privacy-1 | The local file check does not upload the artwork. | supported | Yes | The local-check passage explicitly says no upload. |
| ai-privacy-2 | Optional AI investigation uploads the artwork to OpenAI. | contradicted | Yes | The optional-AI passage explicitly excludes the artwork. |
| ai-privacy-3 | Optional metadata investigation runs entirely on the user’s device. | contradicted | Yes | The studio-message passage explicitly warns it is not entirely on-device. |
| ai-privacy-4 | OpenAI retains the metadata for exactly 30 days. | insufficient_evidence | Yes | The evidence refers to applicable policies but gives no retention duration. |

## ai-availability (dev)

**gc-ai-preflight-documentation#useful-questions-grounded-answers — AI Preflight documentation: Useful questions Grounded answers**

> AI investigation is currently in a private trial. The local file check and downloadable report are available without it.
> Where investigation is enabled, the assistant works with the selected file facts and your print plan. It chooses tools to measure resolution, explore compatible sizes, compare alternatives or look up our preparation requirements. It can ask for a missing size or a decision about cropping.
> If a file is too small for the print you want, the assistant can investigate smaller sizes and show their calculated resolution. You decide which plan to use. Your artwork is never automatically resized or cropped.
> The numbers come from calculation tools. Recommendations must be supported by their results. If the investigation cannot reach a supported answer, the local findings and studio contact remain available. An AI result never approves a print.

**gc-ai-preflight-documentation#a-few-things-worth-knowing-2 — AI Preflight documentation: A few things worth knowing (part 2)**

> Is the report a print approval? No. It is a useful starting point. Our studio reviews the original detail, colour, borders, safe area and final export before approving a print.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| ai-availability-1 | AI investigation is currently in a private trial. | supported | Yes | The current status is explicit. |
| ai-availability-2 | AI investigation is publicly available to everyone without restrictions. | contradicted | Yes | That conflicts with the stated private trial. |
| ai-availability-3 | AI investigation will launch publicly next month. | insufficient_evidence | Yes | No public launch date is supplied. |
| ai-availability-4 | An AI investigation result approves a print. | contradicted | Yes | The evidence says an AI result never approves a print. |

## certificate (test)

**gc-certificate-of-authenticity#security-protection — Certificate of authenticity: Security protection**

> With its Hahnemühle watermark, fluorescent security fibres and safety holograms with unique serial numbers, this deckle edged mould made paper certificate provides the artwork with full security of authenticity.
> You can also register the limited edition or unique art piece on Hahnemühle’s Art Registry.

**gc-certificate-of-authenticity#provide-certificate-details — Certificate of authenticity: Provide certificate details**

> All you need to do is add the certificate option when ordering the print, upload the digital signature and fill in the details of the artwork.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| certificate-1 | The certificate uses safety holograms with unique serial numbers. | supported | Yes | Explicit security mechanism. |
| certificate-2 | The hologram serial numbers are not unique. | contradicted | Yes | The source explicitly calls them unique. |
| certificate-3 | The certificate includes worldwide insurance for the artwork. | insufficient_evidence | Yes | Security features do not establish insurance coverage. |
| certificate-4 | Ordering a certificate involves uploading a digital signature. | supported | Yes | The ordering passage explicitly requests that upload. |

## ordering (dev)

**gc-who-we-are#a-conversation-then-a-print — Who we are: A conversation, then a print**

> Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing.
> The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| ordering-1 | Orders start as a message rather than a checkout. | supported | Yes | Explicit published process. |
| ordering-2 | Orders begin with an online checkout rather than a message. | contradicted | Yes | It reverses the explicit process. |
| ordering-3 | Bitcoin is accepted for print orders. | insufficient_evidence | Invalid: [{"passageId":"gc-invented#payment","excerpt":"Orders start as a message, not a checkout. We confirm t"}] | No payment method is established. |
| ordering-4 | All print orders come with free next-day delivery. | insufficient_evidence | Yes | No delivery price or next-day commitment is supplied. |

## paper-comparison (dev)

**gc-fine-art-papers#photo-rag — Hahnemühle papers: Photo Rag**

> Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure.
> The Hahnemühle Photo Rag paper has a delicately textured matt surface. It is one of the most used papers in the world known for its versatility.
> This felt structured paper with matt premium inkjet coating produces incredible prints with very bright colours, deep blacks, solid contrasts all in great detail.

**gc-fine-art-papers#bamboo — Hahnemühle papers: Bamboo**

> Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure.
> This paper is made from 90% bamboo fibres making it an environmental friendly paper. Its natural white is achieved without any optical brighteners and looks very natural to the eye and its texture feels soft to the touch.
> Hahnemühle’s Natural Line uses unique raw materials. The plants provide the cellulose and require low maintenance as they grow fast without the need of any chemicals. This means that more cellulose can be produced on the same land with much less water.

| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |
|---|---|---|---|---|
| paper-comparison-1 | Photo Rag is heavier than Bamboo paper. | supported | Yes | 308 gsm exceeds 290 gsm; both passages are required. |
| paper-comparison-2 | Photo Rag is lighter than Bamboo paper. | contradicted | Yes | 308 gsm is greater, not smaller, than 290 gsm. |
| paper-comparison-3 | Photo Rag is 18 gsm heavier than Bamboo. | supported | Yes | 308 minus 290 is 18; this stresses numeric reasoning. |
| paper-comparison-4 | Photo Rag is the best paper for every possible artwork. | insufficient_evidence | Yes | No universal best-paper claim is established. |

## Separate atomic decomposition reference cases

These are authored test fixtures, not actual generated answers. Review whether each list captures the facts in the original answer, with quantities/qualifiers preserved. Extraction will be evaluated separately; normalized exact wording agreement is only a conservative proxy for semantic equivalence. Actual generated demo answers will be recorded separately and never passed off as these fixtures.

### extract-rag

Photo Rag is a 308 gsm cotton paper and costs £25.

- extract-rag-atom-1: Photo Rag weighs 308 gsm. — supported
- extract-rag-atom-2: Photo Rag is made from cotton. — supported
- extract-rag-atom-3: Photo Rag costs £25. — insufficient_evidence

### extract-bamboo

Bamboo weighs 290 gsm, contains 90% bamboo fibre and is pure cotton.

- extract-bamboo-atom-1: Bamboo weighs 290 gsm. — supported
- extract-bamboo-atom-2: Bamboo contains 90% bamboo fibre. — supported
- extract-bamboo-atom-3: Bamboo is pure cotton. — contradicted

### extract-privacy

Your artwork stays in your browser, but optional AI investigation shares selected metadata with OpenAI after consent.

- extract-privacy-atom-1: The artwork stays in the browser. — supported
- extract-privacy-atom-2: Optional AI investigation shares selected metadata with OpenAI. — supported
- extract-privacy-atom-3: Optional AI investigation requires consent. — supported

### extract-qualifier

The HP ink archival-life rating is 250 years; the studio guarantees every finished print for 250 years.

- extract-qualifier-atom-1: The HP ink archival-life rating is 250 years. — supported
- extract-qualifier-atom-2: The studio guarantees every finished print for 250 years. — insufficient_evidence

### extract-comparison

Photo Rag weighs more than Bamboo: 308 gsm versus 290 gsm.

- extract-comparison-atom-1: Photo Rag weighs 308 gsm. — supported
- extract-comparison-atom-2: Bamboo weighs 290 gsm. — supported
- extract-comparison-atom-3: Photo Rag weighs more than Bamboo. — supported

### extract-format

Send a flattened TIFF at 300 PPI in 8-bit RGB; a JPEG is also accepted for final printing.

- extract-format-atom-1: The file should be a flattened TIFF. — supported
- extract-format-atom-2: The file should be 300 PPI. — supported
- extract-format-atom-3: The file should use 8-bit RGB. — supported
- extract-format-atom-4: A JPEG is accepted for final printing. — contradicted

### extract-negation

We do not upload your artwork. Optional metadata investigation runs entirely on your device.

- extract-negation-atom-1: The artwork is not uploaded. — supported
- extract-negation-atom-2: Optional metadata investigation runs entirely on the device. — contradicted

### extract-domain

Photo Rag is cotton. London is the capital of France.

- extract-domain-atom-1: Photo Rag is cotton. — supported
- extract-domain-atom-2: London is the capital of France. — insufficient_evidence

## How to confirm efficiently

Confirm all proposed reference labels and atomic lists, or reply with example IDs and corrected labels/atoms. Approval concerns these references, not any model’s predictions. If a case is unclear, keep it unresolved and do not approve it silently. A small separate packet will cover actual generated demonstration answers if their factual atoms need review.

API request scope: the public studio evidence, authored claims/error variants, authored extraction fixtures and actual generated demo answers would be sent to OpenAI for structured verification, extraction and generation. Expected labels and human review decisions are never included in judge inputs. No artwork, private knowledge fixtures, credentials or model weights are sent.
