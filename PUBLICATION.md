# Publication audit

The [provenance manifest](provenance/manifest.json) records the three source tips and SHA-256 digests for all 460 exported experiment files. Separate published digests identify every adaptation. The baseline manifests, frozen configurations, original verification receipts, benchmark labels and archived execution source retain their recorded bytes. The private branch bundle retains unredacted artifacts and complete source history.

## Standalone reproduction

- The only app-derived runtime files are the shared BM25 and hybrid ranking module and the cosine search and embedding module. Both retain their original bytes so the frozen configurations can verify them. The accompanying search file contains only the record type needed by those modules.
- The public verifiers check original receipt digests against the source manifest, and published copies against their corresponding digests. The original verifiers were run offline in a private restore of all three branches, including their checks of the original Git history and deployment configuration. The public retrieval verifier pins the independently checked draft digest. Public verification prints its results without overwriting the original receipts.
- The original app history, application entry points, deployment configuration, application assets and unrelated app tests were excluded. The lab documentation treats references to deployed components as historical architecture context.

## Redactions

- In four retrieval runs, the machine hostname was replaced in the metadata file and its copy embedded in the results file. All observation rows and environment settings used to interpret the measurements were retained.
- The agentic lab's historical test log replaces the absolute app checkout prefix with a placeholder. The project brief omits private interview context. The original files and their hashes remain in the private backup.
- Human validation records retain the public reviewer attribution, explicit decisions and their scope. Scientific papers retain the original author attribution.

## Rights and source scope

- The Studio records are excerpts from Giclée Club web pages. Each record carries its source URL and corpus version. The archived evaluation uses those text snapshots and synthetic fixtures.
- The scientific collection contains selected prose from five Creative Commons Attribution articles. The [corpus file](experiments/vivian-agentic-orchestration-lab/data/science-corpus.v1.json) retains author names, article URLs, licence notices, source paragraphs and extraction changes. The two older [PLOS papers](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1003285) ([second article](https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1001745)) state CC BY in the publisher notice without specifying a version in the captured source. The three other sources link to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Python requirements point to separately distributed packages. The [reranker](https://huggingface.co/cross-encoder/ms-marco-MiniLM-L6-v2) and [NLI](https://huggingface.co/cross-encoder/nli-MiniLM2-L6-H768) weights are retrieved separately under their upstream terms. No installed packages, weights, images or private source collections are bundled.
- This repository has no blanket licence grant. Third-party works retain their respective terms. Publication here grants no rights to the commercial app.

## Publication checks

The audit scanned text files for credential patterns, personal contact data, local paths and machine identifiers. File inventory and source review covered runtime dependencies, corpus inputs, generated outputs, human review packets and archived tools. The benchmark evidence distinguishes fictional project fixtures, public studio source text and attributed literature.
