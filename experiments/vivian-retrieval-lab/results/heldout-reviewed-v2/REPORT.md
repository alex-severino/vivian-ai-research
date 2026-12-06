# Vivian retrieval benchmark

Status: **human-reviewed primary judgments and approved AI-assisted additions; negatives/controls remain explicitly AI-assessed**. Split: **test**. Review scope: human primary judgments and explicitly accepted AI-assisted additions; controls/negatives are not exhaustively human-annotated.

Corpus: 99f766fec99cdc3aa7cb7491e0853e1509436d61f39cd87cfdc2e4a7e7c13d81; 93 studio passages. Dataset: 1fbea3f3b416f89fb0c97c82783d5c33f60e66da03322cf7dfe15fd0fffa051a.
Executed 144 observations; 2 requested repetitions; wall time 67.4259 seconds. Run completed.

Raw observations, full retrieved passage text, scores, rewrites, per-stage latency and model usage are in results.json and observations.jsonl. questions.csv has one row per question/strategy/repeat/k. No answer generation is scored.

| Strategy | k | P | Recall | Hit | MRR | nDCG | p50 ms | p95 ms | Known USD | Unpriced |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| lexical | 1 | 0.7000 | 0.3917 | 0.7000 | 0.7000 | 0.7000 | 0.1284 | 0.3577 | 0.0000 | 0 |
| lexical | 3 | 0.4667 | 0.6167 | 0.8000 | 0.7500 | 0.7050 | 0.1284 | 0.3577 | 0.0000 | 0 |
| lexical | 5 | 0.3400 | 0.6917 | 0.9000 | 0.7700 | 0.7271 | 0.1284 | 0.3577 | 0.0000 | 0 |
| lexical | 8 | 0.2250 | 0.7083 | 0.9000 | 0.7700 | 0.7322 | 0.1284 | 0.3577 | 0.0000 | 0 |
| semantic | 1 | 0.8000 | 0.4417 | 0.8000 | 0.8000 | 0.8000 | 182.7657 | 330.0798 | 0.0000 | 0 |
| semantic | 3 | 0.6000 | 0.7583 | 1.0000 | 0.9000 | 0.8445 | 182.7657 | 330.0798 | 0.0000 | 0 |
| semantic | 5 | 0.4200 | 0.8250 | 1.0000 | 0.9000 | 0.8743 | 182.7657 | 330.0798 | 0.0000 | 0 |
| semantic | 8 | 0.2750 | 0.8750 | 1.0000 | 0.9000 | 0.8801 | 182.7657 | 330.0798 | 0.0000 | 0 |
| hybrid | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 | 0.9000 | 174.8149 | 360.3643 | 0.0000 | 0 |
| hybrid | 3 | 0.5667 | 0.7500 | 0.9000 | 0.9000 | 0.8552 | 174.8149 | 360.3643 | 0.0000 | 0 |
| hybrid | 5 | 0.3800 | 0.7833 | 1.0000 | 0.9250 | 0.8677 | 174.8149 | 360.3643 | 0.0000 | 0 |
| hybrid | 8 | 0.2750 | 0.8750 | 1.0000 | 0.9250 | 0.8965 | 174.8149 | 360.3643 | 0.0000 | 0 |
| hybrid-canonical | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 | 0.9000 | 177.0358 | 281.8677 | 0.0000 | 0 |
| hybrid-canonical | 3 | 0.5667 | 0.7500 | 0.9000 | 0.9000 | 0.8552 | 177.0358 | 281.8677 | 0.0000 | 0 |
| hybrid-canonical | 5 | 0.3800 | 0.7833 | 1.0000 | 0.9250 | 0.8677 | 177.0358 | 281.8677 | 0.0000 | 0 |
| hybrid-canonical | 8 | 0.2875 | 0.9000 | 1.0000 | 0.9250 | 0.9038 | 177.0358 | 281.8677 | 0.0000 | 0 |
| rerank | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 | 0.9000 | 335.7580 | 550.9661 | 0.0000 | 0 |
| rerank | 3 | 0.5667 | 0.7667 | 0.9000 | 0.9000 | 0.8492 | 335.7580 | 550.9661 | 0.0000 | 0 |
| rerank | 5 | 0.4000 | 0.8417 | 1.0000 | 0.9250 | 0.8813 | 335.7580 | 550.9661 | 0.0000 | 0 |
| rerank | 8 | 0.3000 | 0.9167 | 1.0000 | 0.9250 | 0.9129 | 335.7580 | 550.9661 | 0.0000 | 0 |
| rewrite-rerank | 1 | 0.9000 | 0.4667 | 0.9000 | 0.9000 | 0.9000 | 1524.2711 | 2800.3731 | 0.0027 | 0 |
| rewrite-rerank | 3 | 0.5667 | 0.7667 | 0.9000 | 0.9000 | 0.8492 | 1524.2711 | 2800.3731 | 0.0027 | 0 |
| rewrite-rerank | 5 | 0.4000 | 0.8417 | 1.0000 | 0.9250 | 0.8813 | 1524.2711 | 2800.3731 | 0.0027 | 0 |
| rewrite-rerank | 8 | 0.3000 | 0.9167 | 1.0000 | 0.9250 | 0.9129 | 1524.2711 | 2800.3731 | 0.0027 | 0 |

## Category results at k=5

| Strategy | Category | Observations | Recall | MRR | nDCG |
|---|---|---:|---:|---:|---:|
| lexical | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| lexical | paraphrase | 4 | 0.1250 | 0.2500 | 0.2075 |
| lexical | identifiers | 4 | 1.0000 | 1.0000 | 1.0000 |
| lexical | ambiguous | 4 | 0.3333 | 0.6000 | 0.4443 |
| lexical | multi_passage | 4 | 1.0000 | 1.0000 | 0.9837 |
| lexical | unanswerable | 4 | n/a | n/a | n/a |
| semantic | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| semantic | paraphrase | 4 | 0.7500 | 0.7500 | 0.7499 |
| semantic | identifiers | 4 | 0.8750 | 1.0000 | 0.9436 |
| semantic | ambiguous | 4 | 0.5000 | 0.7500 | 0.6781 |
| semantic | multi_passage | 4 | 1.0000 | 1.0000 | 1.0000 |
| semantic | unanswerable | 4 | n/a | n/a | n/a |
| hybrid | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| hybrid | paraphrase | 4 | 0.6250 | 1.0000 | 0.8288 |
| hybrid | identifiers | 4 | 0.8750 | 1.0000 | 0.9684 |
| hybrid | ambiguous | 4 | 0.4167 | 0.6250 | 0.5412 |
| hybrid | multi_passage | 4 | 1.0000 | 1.0000 | 1.0000 |
| hybrid | unanswerable | 4 | n/a | n/a | n/a |
| hybrid-canonical | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| hybrid-canonical | paraphrase | 4 | 0.6250 | 1.0000 | 0.8288 |
| hybrid-canonical | identifiers | 4 | 0.8750 | 1.0000 | 0.9684 |
| hybrid-canonical | ambiguous | 4 | 0.4167 | 0.6250 | 0.5412 |
| hybrid-canonical | multi_passage | 4 | 1.0000 | 1.0000 | 1.0000 |
| hybrid-canonical | unanswerable | 4 | n/a | n/a | n/a |
| rerank | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| rerank | paraphrase | 4 | 0.6250 | 1.0000 | 0.8288 |
| rerank | identifiers | 4 | 1.0000 | 1.0000 | 1.0000 |
| rerank | ambiguous | 4 | 0.5833 | 0.6250 | 0.6040 |
| rerank | multi_passage | 4 | 1.0000 | 1.0000 | 0.9735 |
| rerank | unanswerable | 4 | n/a | n/a | n/a |
| rewrite-rerank | keyword | 4 | 1.0000 | 1.0000 | 1.0000 |
| rewrite-rerank | paraphrase | 4 | 0.6250 | 1.0000 | 0.8288 |
| rewrite-rerank | identifiers | 4 | 1.0000 | 1.0000 | 1.0000 |
| rewrite-rerank | ambiguous | 4 | 0.5833 | 0.6250 | 0.6040 |
| rewrite-rerank | multi_passage | 4 | 1.0000 | 1.0000 | 0.9735 |
| rewrite-rerank | unanswerable | 4 | n/a | n/a | n/a |

## Abstention and unanswerable questions

| Strategy | Negative observations | Retrieved irrelevant evidence | Correct abstention | False abstention on answerable |
|---|---:|---:|---:|---:|
| lexical | 4 | 0.5000 | 0.5000 | 0.1000 |
| semantic | 4 | 0.0000 | 1.0000 | 0.0000 |
| hybrid | 4 | 0.5000 | 1.0000 | 0.0000 |
| hybrid-canonical | 4 | 0.5000 | 1.0000 | 0.0000 |
| rerank | 4 | 0.5000 | 1.0000 | 0.3000 |
| rewrite-rerank | 4 | 0.5000 | 1.0000 | 0.3000 |

## Failure analysis

Examples below include retrieved passage IDs, scores and actual text. A positive can retrieve some relevant evidence while still missing other required passages.

### hybrid: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.2500. Abstained: false. 

- gc-who-we-are#a-conversation-then-a-print; score 0.4489; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-proof-printing-strip#intro; score 0.4367; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

- gc-proof-printing-strip#proof-print-the-image; score 0.4527; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### hybrid-canonical: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.2500. Abstained: false. 

- gc-who-we-are#a-conversation-then-a-print; score 0.4488; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-proof-printing-strip#intro; score 0.4366; rerank n/a: Pair digital file checks with a physical proof. See the colour, sharpness and feel of the print before committing to a larger size.

- gc-proof-printing-strip#proof-print-the-image; score 0.4527; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

### rerank: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.2500. Abstained: true. 

- gc-who-we-are#a-conversation-then-a-print; score 0.4489; rerank -3.5578: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-branded-packaging#triangular-packaging; score 0.3799; rerank -7.1724: The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- gc-preparing-your-files#intro; score 0.4292; rerank -8.1841: A carefully prepared file is the starting point for a detailed, faithful print. These guidelines help you prepare the artwork for file review and our colour-managed print workflow. It can be a little daunting at first, so please feel completely free to contact us. You can ask us any questions you might have about preparing the files for printing.

### rewrite-rerank: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.2500. Abstained: true. 

- gc-who-we-are#a-conversation-then-a-print; score 0.4489; rerank -3.5578: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-branded-packaging#triangular-packaging; score 0.3799; rerank -7.1724: The print is then placed into one of our strong triangular tubes that keep it protected. Once delivered, the triangular shape helps with grabbing hold of and taking out the print without damaging it. This guarantees a safe, risk-free delivery and unpacking.

- gc-preparing-your-files#intro; score 0.4291; rerank -8.1841: A carefully prepared file is the starting point for a detailed, faithful print. These guidelines help you prepare the artwork for file review and our colour-managed print workflow. It can be a little daunting at first, so please feel completely free to contact us. You can ask us any questions you might have about preparing the files for printing.

### lexical: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.2500. Abstained: false. 

- gc-ai-preflight-documentation#a-little-more-understanding; score 4.3556; rerank n/a: Your file carries useful information about how it was made. We read those details on your device and compare them with our print requirements. The check helps you make decisions before you send the original to the studio.

- gc-who-we-are#a-conversation-then-a-print; score 4.0239; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-ai-preflight-documentation#your-report; score 3.9545; rerank n/a: The PDF is made on your device. It contains the findings and print plan, without the artwork or filename. Downloading it does not send it to the studio.

### semantic: paraphrase-09

How do I start buying a print without an online basket?

Recall@5: 0.5000. Abstained: false. 

- gc-proof-printing-strip#proof-print-the-image; score 0.4527; rerank n/a: If you are printing anything bigger than A3 it is a good idea to order a proof printing strip. This way you will really know what the large format print will look and feel like.

- gc-who-we-are#a-conversation-then-a-print; score 0.4489; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

- gc-sample-packs#intro; score 0.4422; rerank n/a: Explore the quality of our Giclée printing service. See how our artisan papers perform with different types of images.

### rerank: paraphrase-10

Do your operations use renewable electricity?

Recall@5: 1.0000. Abstained: true. 

- gc-sustainability#clean-energy; score 0.5581; rerank -6.6714: Our solar panels provide all the necessary energy for our business to run fully on solar energy. Also our car is fully electric, and it stays parked whenever our legs can do the job.

- gc-sustainability#intro; score 0.4488; rerank -7.8779: We have equipped our studio with solar panels, relying completely on solar energy for our printing production. All our papers and packaging are 100% recyclable. Our car is fully electric, and the shortest trips run on nothing but good coffee and comfortable shoes.

- gc-sustainability#transportation; score 0.4151; rerank -8.0643: The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

### rewrite-rerank: paraphrase-10

Do your operations use renewable electricity?

Recall@5: 1.0000. Abstained: true. 

- gc-sustainability#clean-energy; score 0.5581; rerank -6.6714: Our solar panels provide all the necessary energy for our business to run fully on solar energy. Also our car is fully electric, and it stays parked whenever our legs can do the job.

- gc-sustainability#intro; score 0.4488; rerank -7.8779: We have equipped our studio with solar panels, relying completely on solar energy for our printing production. All our papers and packaging are 100% recyclable. Our car is fully electric, and the shortest trips run on nothing but good coffee and comfortable shoes.

- gc-sustainability#transportation; score 0.4151; rerank -8.0643: The car that we use for work travels is fully electric. For everything closer to home, our favourite zero-emission engine is a good cup of coffee and a comfortable pair of shoes.

### lexical: paraphrase-10

Do your operations use renewable electricity?

Recall@5: 0.0000. Abstained: true. 

### semantic: identifiers-09

Do you require 8 bit RGB and Adobe RGB (1998)?

Recall@5: 0.7500. Abstained: false. 

- gc-ai-preflight-documentation#colour-profile; score 0.6027; rerank n/a: The colour mode, bit depth and embedded ICC profile, where the file makes them available. Our standard workflow asks for 8-bit RGB with a recognised sRGB or Adobe RGB (1998) profile.

- gc-preparing-your-files#raster-file-export; score 0.4927; rerank n/a: In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it. Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

- gc-soft-proofing#previewing-the-image; score 0.4925; rerank n/a: In order to use the chosen ICC profile in Photoshop, click View ➔ Proof Setup ➔ Custom. This opens the Customize Proof Condition window where you can choose the desired ICC profile to simulate the colours of the finished print. In this window, please untick Preserve RGB Numbers, tick Black Point Compensation and choose the Rendering Intent. You can read about Rendering Intents in the next section.

### hybrid: identifiers-09

Do you require 8 bit RGB and Adobe RGB (1998)?

Recall@5: 0.7500. Abstained: false. 

- gc-ai-preflight-documentation#colour-profile; score 0.6028; rerank n/a: The colour mode, bit depth and embedded ICC profile, where the file makes them available. Our standard workflow asks for 8-bit RGB with a recognised sRGB or Adobe RGB (1998) profile.

- gc-preparing-your-files#raster-file-export; score 0.4929; rerank n/a: In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it. Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

- gc-preparing-your-files#printing-requirements; score 0.4588; rerank n/a: To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile. When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### hybrid-canonical: identifiers-09

Do you require 8 bit RGB and Adobe RGB (1998)?

Recall@5: 0.7500. Abstained: false. 

- gc-ai-preflight-documentation#colour-profile; score 0.6028; rerank n/a: The colour mode, bit depth and embedded ICC profile, where the file makes them available. Our standard workflow asks for 8-bit RGB with a recognised sRGB or Adobe RGB (1998) profile.

- gc-preparing-your-files#raster-file-export; score 0.4927; rerank n/a: In Photoshop, please set the Color Mode to RGB Color at 8 Bits/Channel (Image ➔ Mode). Confirm that the document uses sRGB or Adobe RGB (1998). If conversion is needed, use Edit ➔ Convert to Profile and preview the result. Changing the working space in Color Settings alone does not convert an existing document. If its source profile is unknown, ask the studio before assigning or converting it. Save the image as a TIFF file with no compression (File ➔ Save As), with Embed Color Profile selected. Keep the original editable artwork separately.

- gc-preparing-your-files#printing-requirements; score 0.4586; rerank n/a: To get the best printing results we need to receive a flattened TIFF file with 300 PPI resolution, RGB Color at 8 bit in the desired size in sRGB or Adobe RGB (1998) colour profile. When you start creating a digital image in raster (e.g. in Photoshop) it is wise to think about the maximum size (inches or mm) that you would like to print in the future and set the document to 300 PPI.

### lexical: ambiguous-09

How do I choose the size?

Recall@5: 0.1667. Abstained: false. 

- gc-premium-portfolio-set#artisan-paper-and-its-size; score 4.5903; rerank n/a: You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

- gc-proof-printing-strip#the-strip; score 4.0572; rerank n/a: The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip. It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print. To find more information on preparing the files for print, please visit our help page.

- gc-preparing-your-files#ai-preflight-file-check; score 3.2890; rerank n/a: The local checker below examines technical file details, including resolution at your chosen print size. The artwork stays in your browser. Our development preview also offers AI investigation of selected technical metadata after you explicitly agree to share it. If the file needs work, we will let you know so you can adjust it or choose a more suitable print size. Our studio makes the final approval and is here to help with questions about paper, colour and preparation. Every order needs the studio's file approval before it is printed.

### semantic: ambiguous-09

How do I choose the size?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4622; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-ai-preflight-documentation#pixels-print-size; score 0.4322; rerank n/a: The actual width and height in pixels, compared with your chosen print dimensions. This tells us the effective resolution and whether a smaller size may be a better starting point.

- gc-ai-preflight-documentation#size-changes-the-picture-1; score 0.4159; rerank n/a: The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file. Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

### hybrid: ambiguous-09

How do I choose the size?

Recall@5: 0.3333. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4623; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-premium-portfolio-set#artisan-paper-and-its-size; score 0.3950; rerank n/a: You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

- gc-proof-printing-strip#the-strip; score 0.3705; rerank n/a: The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip. It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print. To find more information on preparing the files for print, please visit our help page.

### hybrid-canonical: ambiguous-09

How do I choose the size?

Recall@5: 0.3333. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4622; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-premium-portfolio-set#artisan-paper-and-its-size; score 0.3950; rerank n/a: You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

- gc-proof-printing-strip#the-strip; score 0.3706; rerank n/a: The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip. It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print. To find more information on preparing the files for print, please visit our help page.

### rerank: ambiguous-09

How do I choose the size?

Recall@5: 0.1667. Abstained: true. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4622; rerank -0.0085: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-premium-portfolio-set#artisan-paper-and-its-size; score 0.3950; rerank -0.7843: You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

- gc-proof-printing-strip#the-strip; score 0.3704; rerank -1.7814: The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip. It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print. To find more information on preparing the files for print, please visit our help page.

### rewrite-rerank: ambiguous-09

How do I choose the size?

Recall@5: 0.1667. Abstained: true. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4623; rerank -0.0085: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-premium-portfolio-set#artisan-paper-and-its-size; score 0.3950; rerank -0.7843: You can choose from our selection of Hahnemühle papers and pick the desired size: A5, A4 or A3. The portfolio will have the highest printing quality there is on the best paper on the market.

- gc-proof-printing-strip#the-strip; score 0.3705; rerank -1.7814: The strip size is 1100 × 100 mm or 44″ × 4″. If the image’s width is smaller than 1100 mm you can place different parts of the image on the strip. It’s a good idea to choose the most important part of the image to be proof printed. For design, illustration and painting reproduction choose the most colourful or complex area. For photography choose an area with highlights, shadows and mid tones to check the tonal range of the print. To find more information on preparing the files for print, please visit our help page.

### semantic: ambiguous-10

Will it crop my picture?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4690; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution; score 0.4223; rerank n/a: A file labelled 300 PPI is not automatically ready for print. Changing the resolution with Resample unticked changes the intended print size, while keeping the same pixels and image detail. Increasing the resolution with Resample ticked adds pixels by interpolation. It does not recover original detail that was missing. A small image enlarged this way can still look soft or pixelated in print. Keep the original file and tell us the size you have in mind. Use the local checker for technical measurements, then contact the studio for the final file review.

- gc-preparing-your-files#borders; score 0.4207; rerank n/a: If you would like the image to be printed out with borders of the desired thickness, please include them in the file. It is important to place the borders inside the chosen print area. If you were to add the borders on the outside of the image, it would change the height and width of the file.

### hybrid: ambiguous-10

Will it crop my picture?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4690; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-ai-preflight-documentation#size-changes-the-picture-1; score 0.4140; rerank n/a: The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file. Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

- gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution; score 0.4223; rerank n/a: A file labelled 300 PPI is not automatically ready for print. Changing the resolution with Resample unticked changes the intended print size, while keeping the same pixels and image detail. Increasing the resolution with Resample ticked adds pixels by interpolation. It does not recover original detail that was missing. A small image enlarged this way can still look soft or pixelated in print. Keep the original file and tell us the size you have in mind. Use the local checker for technical measurements, then contact the studio for the final file review.

### hybrid-canonical: ambiguous-10

Will it crop my picture?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 0.4691; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-ai-preflight-documentation#size-changes-the-picture-1; score 0.4141; rerank n/a: The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file. Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

- gc-preparing-your-files#do-not-artificially-increase-the-file-s-resolution; score 0.4223; rerank n/a: A file labelled 300 PPI is not automatically ready for print. Changing the resolution with Resample unticked changes the intended print size, while keeping the same pixels and image detail. Increasing the resolution with Resample ticked adds pixels by interpolation. It does not recover original detail that was missing. A small image enlarged this way can still look soft or pixelated in print. Keep the original file and tell us the size you have in mind. Use the local checker for technical measurements, then contact the studio for the final file review.

### lexical: ambiguous-10

Will it crop my picture?

Recall@5: 0.5000. Abstained: false. 

- gc-ai-preflight-documentation#size-changes-the-picture-2; score 3.3238; rerank n/a: Exact: Your image and print need matching proportions. If they differ, we ask you to choose a placement instead of stretching the artwork. Fit: Keep the whole image. There may be white margins around it; we show the space on each edge. Fill: Cover the chosen print area. Some artwork may be cropped; we show how much would be lost at each edge.

- gc-ai-preflight-documentation#size-changes-the-picture-1; score 2.8831; rerank n/a: The same file can have plenty of detail for a small print and too few pixels for a large one. Effective PPI means pixels per inch at the size you actually want to print. We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file. Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel. Simply changing a file's PPI label does not add detail. Enlarging the pixels does not recover detail that was missing.

### lexical: unanswerable-10

Can I pay in Bitcoin at checkout?

Recall@5: n/a. Abstained: false. 

- gc-who-we-are#a-conversation-then-a-print; score 4.0636; rerank n/a: Orders start as a message, not a checkout. We confirm the file, the paper, the size and the price with you. Then we print under one roof in London, with careful finishing and packing. The studio is small on purpose. You can write, you can visit, and you can ask for a personal note or a branded sticker. The aim is a print house you can actually reach — and a standard that does not drop when the order is one sheet.

## Interpretation and recommendation

This is the fixed, predeclared held-out evaluation. No configuration is tuned from its outcomes. Its small sample and partly correlated questions limit generalisation.
Preserve production retrieval until the quality, false-refusal and latency trade-offs justify a separately approved change. Held-out results do not establish enterprise-scale generalisation or improved generated answers.
API prices are estimates from recorded usage. Local inference has zero billed API cost but consumes hardware. The first cross-encoder call includes loading. Model downloads/install time are outside query timings. No application cache or answer generator is used. Thresholds are uncalibrated and score types differ. See metadata.json for candidate pools, versions, host, request ordering and exact conditions.
