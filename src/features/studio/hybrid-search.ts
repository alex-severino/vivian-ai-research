import type { AcademyMatch } from '../academy/embedding.server';
import type { AcademyRecord } from '../academy/search';

// Hybrid ranking for the studio collection. Every studio passage is about Giclée Club, so the brand
// name carries no signal in a query and pulls generic pages titled "Giclée Club" above specific
// ones. The semantic query drops it, and BM25 adds exact-term evidence such as paper and printer
// names. Reciprocal rank fusion orders the semantic candidates that passed the similarity cutoff.

const stopWords = new Set((
  'a about an and are as at be been but by can could did do does for from has have how i if in is it its me my of on ' +
  'or our please should so than that the their them then there these this to us use was we were what when where which ' +
  'who why will with would you your giclee club gicleeclub studio'
).split(' '));

export function studioQuery(query: string) {
  const stripped = query.replace(/gicl[ée]e\s+club(?:['’]s)?/gi, ' ').replace(/\bthe studio(?:['’]s)?\b/gi, ' ')
    .replace(/\s+/g, ' ').trim();
  return stripped || query;
}

function tokens(text: string) {
  return (text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/colour/g, 'color').match(/[a-z0-9]+/g) ?? [])
    .filter((word) => !stopWords.has(word))
    .map((word) => word.length > 4 && word.endsWith('ies') ? word.slice(0, -3) + 'y'
      : word.length > 3 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word);
}

export function createLexicalSearch(records: AcademyRecord[]) {
  const documents = records.map((record) => tokens([record.title, record.aliases.join(' '), record.text].join(' ')));
  const averageLength = documents.reduce((sum, words) => sum + words.length, 0) / Math.max(1, documents.length);
  const frequency = new Map<string, number>();
  for (const words of documents) for (const word of new Set(words)) frequency.set(word, (frequency.get(word) ?? 0) + 1);

  return (query: string) => {
    const terms = [...new Set(tokens(query))];
    return records.map((record, index) => {
      const words = documents[index];
      let score = 0;
      for (const term of terms) {
        const count = words.filter((word) => word === term).length;
        if (count === 0) continue;
        const documentFrequency = frequency.get(term) ?? 0;
        const idf = Math.log(1 + (documents.length - documentFrequency + 0.5) / (documentFrequency + 0.5));
        score += idf * (count * 2.2) / (count + 1.2 * (0.25 + 0.75 * words.length / averageLength));
      }
      return { record, score };
    }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
  };
}

type Embed = (input: string[], signal: AbortSignal, onUsage?: (tokens: number) => void) => Promise<number[][]>;

// Shared by the production retriever and the evaluation harness so both rank identically.
export async function hybridRetrieve(
  query: string,
  signal: AbortSignal,
  search: {
    embed: Embed;
    semantic: (vector: number[], limit: number, minimumSimilarity: number) => AcademyMatch[];
    lexical: ReturnType<typeof createLexicalSearch>;
    limit: number;
    minimumSimilarity: number;
    onEmbeddingTokens?: (tokens: number) => void;
  },
) {
  const [vector] = await search.embed([studioQuery(query)], signal, search.onEmbeddingTokens);
  const scored = search.semantic(vector, Number.MAX_SAFE_INTEGER, -1);
  const candidates = scored.filter(({ score }) => score >= search.minimumSimilarity).slice(0, 20);
  const lexicalMatches = search.lexical(query);
  // The strongest exact-term matches are candidates even below the semantic cutoff: "checkout" should find
  // "Orders start as a message, not a checkout" although the passage is semantically about the studio.
  const admitted = new Set(candidates.map(({ record }) => record.passageId));
  for (const { record } of lexicalMatches.slice(0, lexicalCandidates)) {
    const match = scored.find((entry) => entry.record.passageId === record.passageId);
    if (match && !admitted.has(record.passageId)) candidates.push(match);
  }
  return fuseRankings(candidates, lexicalMatches, search.limit);
}

const lexicalCandidates = 3;

export function fuseRankings(semantic: AcademyMatch[], lexical: { record: AcademyRecord; score: number }[], limit: number) {
  const k = 60;
  const lexicalRank = new Map(lexical.slice(0, 20).map(({ record }, rank) => [record.passageId, rank]));
  const lexicalScore = new Map(lexical.map(({ record, score }) => [record.passageId, score]));
  return semantic
    .map((match, rank) => {
      const lexicalPosition = lexicalRank.get(match.record.passageId);
      const fused = 1 / (k + rank + 1) + (lexicalPosition === undefined ? 0 : 1 / (k + lexicalPosition + 1));
      return { ...match, lexicalScore: Number((lexicalScore.get(match.record.passageId) ?? 0).toFixed(3)), fused };
    })
    .sort((a, b) => b.fused - a.fused || b.score - a.score)
    .slice(0, limit)
    .map(({ fused: _fused, ...match }) => match);
}
