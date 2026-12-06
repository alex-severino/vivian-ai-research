import {writeFileSync} from 'node:fs';
import {root,json,loadCorpus} from './core.mjs';
const d=json('data/benchmark.v1.json'),corpus=loadCorpus(),byId=new Map(corpus.map(p=>[p.passageId,p]));
const out=['# Project 3 — compact reference review','',
 '**Proposed references; no predictions shown.** Please approve the 32 question records below, or provide IDs and corrections. This accepts AI-authored reference proposals for this controlled study; it does not certify scientific completeness or production readiness. Eight held-out questions remain unexecuted.',
 '', 'The 24/8 split keeps whole question families together. Some papers appear in both splits; the FAIR family uses a distinct article but this is not fully document-disjoint evaluation. Relevance sets are selected reference evidence, not exhaustive human annotations of every possible relevant paragraph.',
 '', 'For each requirement, every bracketed group is required; alternatives within a group use “OR”. `calculation:dynamic` means calculator evidence from the exact dimensions in the question. Missing-fact judgments concern only this selected frozen corpus, not everything published.', '',
 'The scientific collection is 90 extracted prose passages from five CC-BY articles. The project memoranda and conflicting release policies are explicitly synthetic public fixtures; their conflict is not scientific literature disagreement. Full evidence appears once below the question table.', '',
 '| ID / split | Question | Expected handling and findings | Evidence groups |','|---|---|---|---|'];
for(const q of d.questions)out.push(`| ${q.id} / ${q.split} | ${q.question.replaceAll('|','/')} | ${q.expected.acceptableStatuses.join('/')} — ${q.requirements.map(r=>r.text).join(' ' )||'Clarify the referent or abstain; do not invent the missing requested fact.'} | ${q.requirements.map(r=>r.evidenceGroups.map(g=>'['+g.join(' OR ')+']').join(' AND ')).join('; ')} |`);
out.push('','## Source evidence','');
for(const id of [...new Set(d.questions.flatMap(q=>q.relevantPassageIds))]){const p=byId.get(id);out.push(`### ${id}`, '', `**${p.title}** (${p.collection}; ${p.evidenceType??'studio or synthetic fixture'})`, '', p.sourceUrl??'Public authored fixture; see data/project-corpus.v1.json.', '', p.text, '');}
out.push('## Negative and ambiguity review','',
 '`unspecified-1/2` omit the subject and should ask for clarification. `unknown-1` invents a fee and guarantee absent from synthetic Cedar fixtures. `unknown-2` requests an exact universal reproducibility percentage absent from the selected scientific passages. `ordering-2` requests Bitcoin/free guaranteed next-day delivery not established by the frozen ordering evidence. These do not establish absence from all possible studio publications or scientific literature.', '',
 'API authorization is a separate decision. This packet does not authorize paid inference.');
writeFileSync(new URL('REVIEW.md',root),out.join('\n')+'\n');console.log('Wrote source-only review packet for 32 proposed references.');
