// Free integration diagnostic, not a hybrid benchmark: candidates come from BM25 only.
import { writeFileSync } from 'node:fs';
import { createLexicalSearch } from '../../src/features/studio/hybrid-search.ts';
import { loadSnapshot, root } from './snapshot.mjs';
import { createProviders } from './providers.mjs';
const snapshot=loadSnapshot();
const query='What weight and surface does Photo Rag have?';
const candidates=createLexicalSearch(snapshot.corpus.passages)(query).slice(0,23);
const provider=createProviders({reranker:'local',python:new URL('.venv/bin/python',root).pathname});
try {
 const result=await provider.rerank(query,candidates);
 const output={diagnostic:'Real local inference on BM25 candidates; not arm D/E or benchmark evidence',query,snapshot:snapshot.manifest.corpusSha256,...result};
 writeFileSync(new URL('results/local-reranker-check.json',root),JSON.stringify(output,null,2)+'\n');
 console.log(JSON.stringify({top:result.matches[0]?.record.passageId,usage:result.usage},null,2));
} finally {provider.close();}
