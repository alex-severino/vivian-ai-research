/// <reference types="node" />

import { createHash } from 'node:crypto';

import type { AcademyRecord } from './search';

export const embeddingModel = 'text-embedding-3-small';
export const embeddingDimensions = 256;

// score is cosine similarity. lexicalScore is the BM25 score where hybrid ranking applies.
export type AcademyMatch = { record: AcademyRecord; score: number; lexicalScore?: number };
export type AcademyVectorIndex = {
  model: string;
  dimensions: number;
  corpusHash: string;
  vectors: { passageId: string; values: number[] }[];
};

export function academyPassages(records: AcademyRecord[]) {
  return [...records].sort((a, b) => a.id.localeCompare(b.id, 'en'));
}

export function academyCorpusHash(records: AcademyRecord[]) {
  const entries = academyPassages(records).map(({ id, passageId, title, aliases, text, sourceUrl }) =>
    [id, passageId, title, aliases, text, sourceUrl]);
  return createHash('sha256').update(JSON.stringify(entries)).digest('hex');
}

export function embeddingText(record: AcademyRecord) {
  return [record.title, record.aliases.join(', '), record.text].join('\n');
}

function validVector(values: number[]) {
  return Array.isArray(values) && values.length === embeddingDimensions &&
    values.every(Number.isFinite) && Math.hypot(...values) > 0;
}

export async function embedAcademy(input: string[], signal: AbortSignal, onUsage?: (tokens: number) => void) {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) throw new Error('The Academy embedding provider is unavailable.');

  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: embeddingModel,
      dimensions: embeddingDimensions,
      encoding_format: 'float',
      input,
    }),
    signal,
  });
  if (!response.ok) throw new Error('The Academy embedding provider rejected the request.');

  const result = await response.json() as {
    model?: string;
    usage?: { total_tokens?: number };
    data?: { index: number; embedding: number[] }[];
  };
  if (result.model !== embeddingModel || !Array.isArray(result.data) || result.data.length !== input.length) {
    throw new Error('Unexpected Academy embedding response.');
  }
  const ordered = [...result.data].sort((a, b) => a.index - b.index);
  if (!ordered.every(({ index, embedding }, offset) => index === offset && validVector(embedding))) {
    throw new Error('Invalid Academy embedding vectors.');
  }
  if (typeof result.usage?.total_tokens === 'number') onUsage?.(result.usage.total_tokens);
  return ordered.map(({ embedding }) => embedding);
}

export function createSemanticSearch(records: AcademyRecord[], index: AcademyVectorIndex, label = 'Academy') {
  const byPassage = new Map(records.map((record) => [record.passageId, record]));
  const indexedIds = new Set(index.vectors.map(({ passageId }) => passageId));
  if (index.model !== embeddingModel || index.dimensions !== embeddingDimensions ||
      index.corpusHash !== academyCorpusHash(records) || index.vectors.length !== records.length ||
      indexedIds.size !== byPassage.size) {
    throw new Error(`The ${label} vector index is stale. Regenerate the index for this dataset.`);
  }

  const references = index.vectors.map(({ passageId, values }) => {
    const record = byPassage.get(passageId);
    if (!record || !validVector(values)) throw new Error(`Invalid ${label} vector index entry.`);
    const length = Math.hypot(...values);
    return { record, unit: values.map((value) => value / length) };
  });

  return (query: number[], limit = 5, minimumSimilarity = 0.32): AcademyMatch[] => {
    if (!validVector(query)) throw new Error(`Invalid ${label} search vector.`);
    const length = Math.hypot(...query);
    return references
      .map(({ record, unit }) => ({
        record,
        score: unit.reduce((sum, value, index) => sum + value * query[index], 0) / length,
      }))
      .filter(({ score }) => score >= minimumSimilarity)
      .sort((a, b) => b.score - a.score || a.record.id.localeCompare(b.record.id, 'en'))
      .slice(0, limit);
  };
}
