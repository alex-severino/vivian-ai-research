import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createSemanticSearch } from '../../src/features/academy/embedding.server.ts';
export const root = new URL('./', import.meta.url);
export const json = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
export const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function loadSnapshot() {
  const corpus = json('data/corpus.v1.json');
  const index = json('data/vectors.v1.json');
  const manifest = json('data/manifest.v1.json');
  if (digest(corpus) !== manifest.corpusSha256 || digest(index) !== manifest.indexSha256) throw Error('Snapshot integrity failure');
  const semantic = createSemanticSearch(corpus.passages, index, 'lab snapshot');
  return { corpus, index, manifest, semantic };
}
export function validateDataset(dataset, corpus, manifest, { allowDraft = false, split = 'dev' } = {}) {
  if (!['dev', 'test'].includes(split)) throw Error('Select dev or test explicitly');
  if (dataset.corpusSha256 !== manifest.corpusSha256) throw Error('Dataset and corpus differ');
  const ids = new Set(corpus.passages.map(p => p.passageId));
  const seen = new Set();
  for (const q of dataset.questions) {
    if (seen.has(q.id) || !['dev', 'test'].includes(q.split) || !q.question?.trim()) throw Error('Invalid question identity');
    seen.add(q.id);
    if (typeof q.answerable !== 'boolean' || !Object.values(q.relevance).every(g => [0, 1, 2].includes(g)) || !Object.keys(q.relevance).every(id => ids.has(id))) throw Error(`Invalid labels: ${q.id}`);
    if (q.answerable !== Object.values(q.relevance).some(g => g > 0)) throw Error(`Answerability mismatch: ${q.id}`);
    if (JSON.stringify(q.relevantPassageIds) !== JSON.stringify(Object.keys(q.relevance).filter(id => q.relevance[id] > 0))) throw Error(`Relevant ID mismatch: ${q.id}`);
    if (q.split === split && (!allowDraft || split === 'test') && (q.review.status !== 'approved' || !q.review.reviewer || !q.review.reviewedAt || q.review.labelSha256 !== digest({question:q.question, answerable:q.answerable, relevance:q.relevance, expectedEvidence:q.expectedEvidence}))) throw Error(`Human review required: ${q.id}`);
  }
  return dataset.questions.filter(q => q.split === split);
}
