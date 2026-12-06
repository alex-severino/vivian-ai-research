// Render the proposed judgments without executing retrieval or approving any labels.
import { writeFileSync } from 'node:fs';
import { loadSnapshot, json, root, digest } from './snapshot.mjs';
const {corpus,manifest}=loadSnapshot();
const dataset=json('data/questions.v1.json');
const byId=new Map(corpus.passages.map(p=>[p.passageId,p]));
const gradeNames={0:'Irrelevant',1:'Partially relevant',2:'Highly relevant'};
const quote=text=>text.split('\n').map(line=>'> '+line).join('\n');
const csv=value=>'"'+String(value??'').replaceAll('"','""')+'"';
const lines=['# Vivian relevance labels for human review','',
  '**All scores below are proposals, not approved ground truth.** Review answerability, whether each passage supports the question, and whether other passages should be added. No grades have been inferred from benchmark rankings.','',
  'Scores: **0 = irrelevant**, **1 = partially relevant**, **2 = highly relevant**. Unlisted passages currently count as zero for scoring, but have not all been individually judged. This incomplete-judgment assumption needs particular scrutiny.','',
  'The 48 development questions may be used for experiments. The 12 held-out questions are shown for label review only and have not been executed. Do not tune retrieval from held-out outcomes.','',
  `Dataset version: ${dataset.version}. Dataset SHA-256: \`${digest(dataset)}\`. Corpus SHA-256: \`${manifest.corpusSha256}\`.`,
  '', 'Use [the full corpus review copy](CORPUS_REVIEW.md) to identify missing relevant passages. The editable source is [questions.v1.json](data/questions.v1.json). [review.csv](review.csv) provides a spreadsheet-friendly copy; edits to exports do not automatically change the source labels. Record corrections in the JSON or send question IDs and corrections to the agent.','',
  'For each question: confirm or correct answerability; confirm or correct each proposed grade; add missing positives; flag unclear intent. Approve only after making those corrections. The review.mjs command in README.md records a human approval and a hash of the approved content.','',
  '| Question ID | Split | Category | Answerable? | Question |', '|---|---|---|---|---|'];
for(const q of dataset.questions) lines.push(`| ${q.id} | ${q.split==='test'?'HELD OUT — unexecuted':'Development'} | ${q.category} | ${q.answerable?'Yes':'No'} | ${q.question.replaceAll('|','\\|')} |`);
const rows=[['question_id','split','category','question','answerable_proposed','passage_id','relevance_proposed','relevance_name','passage_title','passage_text','source_url','explanation','human_grade','human_notes']];
for(const q of dataset.questions) {
  lines.push('',`## ${q.id}`, '',`**Question:** ${q.question}`, '',`**Split:** ${q.split==='test'?'Held out — not executed':'Development'}. **Category:** ${q.category}. **Proposed answerability:** ${q.answerable?'Answerable':'Unanswerable'}. **Review:** ${q.review.status}.`, '', q.explanation);
  if(!q.answerable) lines.push('', '**Expected evidence:** none. The scored passage below is an explicit irrelevant example, not evidence that answers the question.');
  for(const [id,grade] of Object.entries(q.relevance)) {
    const p=byId.get(id);
    lines.push('',`### Proposed score ${grade}: ${gradeNames[grade]}`, '',`Passage: \`${id}\` — **${p.title}**`, '', `[Source page](${p.sourceUrl})`, '', quote(p.text));
    rows.push([q.id,q.split,q.category,q.question,q.answerable,id,grade,gradeNames[grade],p.title,p.text,p.sourceUrl,q.explanation,'','']);
  }
  lines.push('', '- [ ] Answerability reviewed', '- [ ] Passage grades reviewed', '- [ ] Missing relevant passages checked', '- [ ] Ambiguity or correction notes recorded');
}
writeFileSync(new URL('REVIEW.md',root),lines.join('\n')+'\n');
writeFileSync(new URL('review.csv',root),rows.map(row=>row.map(csv).join(',')).join('\n')+'\n');
const all=['# Frozen studio corpus for label review','', 'These are all 93 passages available to every strategy. Find missing relevant passages here; all belong to the same frozen snapshot used in the benchmark.',''];
for(const [i,p] of corpus.passages.entries()) all.push(`## ${i+1}. ${p.title}`, '',`ID: \`${p.passageId}\``, '',`[Source](${p.sourceUrl})`, '',p.text,'');
writeFileSync(new URL('CORPUS_REVIEW.md',root),all.join('\n'));
console.log(`Exported ${dataset.questions.length} questions and ${rows.length-1} explicit judgments; no labels approved, no retrieval executed.`);
