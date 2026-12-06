import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const d=read('data/questions.v2.json'),record=read('human-review/recorded-judgments.v1.json'),conf=read('human-review/alex-confirmations.v1.json'),audit=read('human-review/corpus-audit.v1.json');
const corpus=read('data/corpus.v1.json'),byP=new Map(corpus.passages.map(p=>[p.passageId,p]));
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const source='human-review/alex-confirmations.v1.json';
const lines=['# Human review and final label decisions','',
 '**All required label decisions are resolved.** Reviewer: **Alex Severino**. Record date: **2026-12-05**. The date of the earlier separate interactive review was not supplied; this date records receipt of the judgments and confirmations.','',
 'The separate interactive review used source passages or extracts rather than retrieval rankings. The AI missing-evidence audit also used corpus content independently of retrieval rankings. Held-out retrieval was not executed during either review.', '',
 `The original [draft dataset](data/questions.v1.json), the [pending revision](data/questions.v2.pending.json) and every original benchmark result are preserved. The final reviewed revision is [questions.v2.json](data/questions.v2.json), SHA-256 \`${digest(d)}\`.`, '',
 `Provenance: [supplied judgments](${record.sourceFile}) (file SHA-256 \`${record.sourceSha256}\`) and [explicit follow-up confirmations](${source}) (canonical JSON SHA-256 \`${digest(conf)}\`).`, '',
 '## Initial passage-level human corrections', '',
 'The two initial grade-zero decisions are historical and were explicitly superseded in the follow-up. Every other initial correction below remains in force.', '',
 '| Question | Exact passage ID | Draft grade | Initial human grade | Final grade |', '|---|---|---:|---:|---:|'];
for(const c of record.corrections){const q=d.questions.find(q=>q.id===c.questionId);lines.push(`| ${c.questionId} | \`${c.passageId}\` | ${c.originalGrade} | ${c.humanGrade} | ${q.relevance[c.passageId]} |`);}
lines.push('', 'All other displayed positive primary grades were accepted as proposed. The final revision therefore has 12 effective primary-grade changes from the original draft; the two restored passages finish at their original grade 2. Each restored question retains its initial grade-zero history.', '',
 '## Resolved answerability decisions', '',
 '- ambiguous-07: Alex explicitly restored its primary passage to grade 2 and marked the question answerable.',
 '- ambiguous-08: Alex explicitly restored its primary passage to grade 2 and marked the question answerable.',
 '- unanswerable-01: Alex confirmed unanswerability after the source-only audit found no exact A2 Photo Rag price. The only two price-related passages say the studio confirms the price; neither provides an amount.',
 `- Other explicit unanswerability judgments remain: ${record.confirmedUnanswerable.join(', ')}.`, '',
 '## Missing-relevant-evidence audit and acceptance', '',
 'The AI assistant read all 93 frozen passages against all 60 questions and constructed a 5,580-pair audit matrix. It proposed 62 direct additions, six optional shared-property additions and two conditional alternatives. Alex explicitly approved the 62 direct additions (A01–A31 excluding A05). A05 was not included in that approval and is not applied. C07/C08 are not applied because the primary passages were restored.', '',
 'The approved set includes FineArt Pearl for ambiguous-06, four additional sample-pack passages for paraphrase-04, and the sustainability introduction for multi_passage-10. Exact question/passage IDs, grades and rationale are preserved in the [audit](human-review/corpus-audit.v1.json) and [addition CSV](human-review/proposed-additions.v1.csv). Final applied additions are listed in the reviewed dataset.', '',
 '**Annotation scope:** primary positive judgments are human-reviewed; the additional 62 labels are AI-assisted proposals explicitly accepted by Alex. Original irrelevant controls and the rest of the AI grade-zero matrix were not individually human-reviewed. This is not exhaustive independent human annotation. Human approval of the agreed evaluation label set does not change that provenance.', '',
 '## Approval and authorization', '',
 'The existing approval mechanism was invoked only after the explicit follow-up decisions. All 60 questions have consistent answerability, relevantPassageIds, relevance grades, expected excerpts and approval content hashes. There are no outstanding binary answerability decisions or required addition approvals.', '',
 'Alex separately authorized sending the 12 held-out questions to OpenAI for embeddings and query rewriting, with up to US$0.10 additional estimated charges and US$0.50 cumulative spending. Local reranking adds no paid service call. The exact configuration and thresholds were frozen before held-out execution; no configuration is chosen from held-out outcomes.', '',
 'Residual uncertainty remains about completeness/quality of the AI-assisted negative audit and related/duplicated question templates. These are benchmark limitations rather than unresolved approval requests.');
writeFileSync(new URL('HUMAN_REVIEW.md',root),lines.join('\n')+'\n');
copyFileSync(new URL('REVIEW_ISSUES.md',root),new URL('human-review/REVIEW_ISSUES.initial.md',root));
writeFileSync(new URL('REVIEW_ISSUES.md',root),'# Outstanding review issues\n\nNone remain. Alex restored ambiguous-07/08 to grade 2 and answerable, confirmed unanswerable-01 as unanswerable, accepted the 62 direct additions and separately authorized held-out API calls within US$0.10 additional / US$0.50 cumulative limits. Optional A05 and conditional C07/C08 are not applied.\n\nSee [HUMAN_REVIEW.md](HUMAN_REVIEW.md) for exact provenance and [the original proposal packet](human-review/REVIEW_ISSUES.initial.md) for the preserved decision history. Residual annotation-completeness limitations are stated explicitly; no exhaustive human grading of irrelevant controls is claimed.\n');
const resolution=audit.proposals.map(p=>({...p,status:d.audit.appliedAdditions.some(x=>x.questionId===p.questionId&&x.passageId===p.passageId)?'AI-assisted proposal explicitly accepted by Alex':'Not applied',decisionSource:source}));
writeFileSync(new URL('human-review/audit-resolution.v1.json',root),JSON.stringify(resolution,null,2)+'\n');
const review=['# Reviewed benchmark dataset v2','', 'Source of truth: [questions.v2.json](data/questions.v2.json). Scope: human primary judgments plus explicitly accepted AI-assisted additions. Controls/other grade-zero judgments are not individually human-annotated. Approval reflects the agreed label set.',''];
const csv=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const csvRows=[['question_id','split','question','answerable','passage_id','grade','provenance','passage_text']];
for(const q of d.questions){
 review.push(`## ${q.id} (${q.split})`, '',`**${q.question}**`, '',`Answerable: **${q.answerable?'yes':'no'}**. Approved by ${q.review.reviewer}.`);
 for(const [id,g] of Object.entries(q.relevance)){
  const p=byP.get(id),origin=q.labelProvenance[id].kind;
  review.push('',`**Grade ${g}** — \`${id}\` — ${origin}`, '',p.text.split('\n').map(l=>'> '+l).join('\n'));
  csvRows.push([q.id,q.split,q.question,q.answerable,id,g,origin,p.text]);
 }
 review.push('');
}
writeFileSync(new URL('REVIEWED_DATASET.md',root),review.join('\n').trimEnd()+'\n');
writeFileSync(new URL('human-review/reviewed-labels.v2.csv',root),csvRows.map(r=>r.map(csv).join(',')).join('\n')+'\n');
console.log('Updated final human-review provenance, resolved-issue packet and readable reviewed dataset.');
