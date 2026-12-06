import { writeFileSync } from 'node:fs';
import { root,json } from './core.mjs';
const data=json('data/benchmark.v1.json'),extraction=json('data/extraction.v1.json');
const lines=['# Compact claim verification review packet','',
 '**Proposed labels only — no human approval has been recorded.** This packet contains 56 atomic claim/evidence examples grouped into 14 source families, plus eight separate compound-answer decomposition references. Read each family’s evidence once, then check its four rows. No model predictions are shown.','',
 'Semantic labels: **supported** = every asserted fact follows from the supplied evidence; **contradicted** = evidence establishes an incompatible fact; **insufficient_evidence** = the needed fact is absent or outside the evidence. Do not use outside knowledge to turn missing evidence into contradiction. Titles are part of the premise. Citation validity is assessed separately: a true claim with a missing/bad citation may still be semantically supported by the provided evidence bundle.','',
 'Source-fact families are kept together: 44 development examples and 12 held-out examples. Source passages are disjoint across splits. The held-out sources are proof strips, Epson printer details and authenticity certificates. No held-out inference will run before your review and a frozen configuration.',''];
for(const family of [...new Set(data.examples.map(x=>x.family))]){
 const cases=data.examples.filter(x=>x.family===family);
 lines.push(`## ${family} (${cases[0].split})`,'');
 for(const e of cases[0].evidence)lines.push(`**${e.passageId} — ${e.title}**`,'',e.text.split('\n').map(l=>'> '+l).join('\n'),'');
 lines.push('| ID | Atomic claim | Proposed semantic label | Citation valid? | Reason |','|---|---|---|---|---|');
 for(const x of cases){
  const citation=x.citationValid?'Yes':!x.citations.length?'No citation':'Invalid: '+JSON.stringify(x.citations.map(c=>({passageId:c.passageId,excerpt:c.excerpt?.slice(0,55)})));
  lines.push(`| ${x.id} | ${x.claim} | ${x.expected} | ${citation} | ${x.explanation} |`);
 }
 lines.push('');
}
lines.push('## Separate atomic decomposition reference cases','', 'These are authored test fixtures, not actual generated answers. Review whether each list captures the facts in the original answer, with quantities/qualifiers preserved. Extraction will be evaluated separately; normalized exact wording agreement is only a conservative proxy for semantic equivalence. Actual generated demo answers will be recorded separately and never passed off as these fixtures.','');
for(const x of extraction.examples){lines.push(`### ${x.id}`,'',x.answer,'');for(const a of x.goldAtoms)lines.push(`- ${a.id}: ${a.claim} — ${a.expected}`);lines.push('');}
lines.push('## How to confirm efficiently','', 'Confirm all proposed reference labels and atomic lists, or reply with example IDs and corrected labels/atoms. Approval concerns these references, not any model’s predictions. If a case is unclear, keep it unresolved and do not approve it silently. A small separate packet will cover actual generated demonstration answers if their factual atoms need review.','',
 'API request scope: the public studio evidence, authored claims/error variants, authored extraction fixtures and actual generated demo answers would be sent to OpenAI for structured verification, extraction and generation. Expected labels and human review decisions are never included in judge inputs. No artwork, private knowledge fixtures, credentials or model weights are sent.');
writeFileSync(new URL('REVIEW.md',root),lines.join('\n')+'\n');
console.log('Created compact 14-family / 56-example source-based review packet.');
