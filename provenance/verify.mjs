import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('manifest.json', import.meta.url), 'utf8'));
const { adaptedExperimentSha256: adapted, originalExperimentSha256: original } = manifest;

export function verifyArchivedArtifact(lab, path, recorded, actual) {
  const fullPath = 'experiments/' + lab + '/' + path;
  assert.equal(original[fullPath], recorded, 'Original receipt entry ' + fullPath);
  const published = actual ?? createHash('sha256').update(readFileSync(new URL(fullPath, root))).digest('hex');
  assert.equal(published, adapted[fullPath] ?? recorded, 'Published entry ' + fullPath);
}

export function verifyArchivedArtifacts(lab, actual, recorded) {
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(recorded).sort(), lab);
  for (const [path, digest] of Object.entries(recorded)) {
    verifyArchivedArtifact(lab, path, digest, actual[path]);
  }
}

export function verifyPublication() {
  const expected = { ...original, ...adapted, ...manifest.retrievalDependencySha256 };
  const walk = (directory) => readdirSync(new URL(directory + '/', root), { withFileTypes: true }).flatMap((entry) => {
    const path = directory + '/' + entry.name;
    if (entry.isDirectory()) return walk(path);
    assert.ok(entry.isFile(), `Unexpected entry ${path}`);
    return [path];
  });
  assert.deepEqual([...walk('experiments'), ...walk('src')].sort(), Object.keys(expected).sort());
  for (const [path, digest] of Object.entries(expected)) {
    const actual = createHash('sha256').update(readFileSync(new URL(path, root))).digest('hex');
    assert.equal(actual, digest, path);
  }
  console.log(`Verified ${Object.keys(original).length} experiment files and ${Object.keys(manifest.retrievalDependencySha256).length} standalone retrieval files.`);
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) verifyPublication();
