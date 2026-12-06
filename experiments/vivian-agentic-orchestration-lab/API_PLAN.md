# New Project 3 inference authorization proposal

This proposal was written before Project 3 paid inference. Alex subsequently authorized it explicitly; receipts are in `review/`. The completed study used 358 requests with US$0.72279525 estimated charges and US$2.84099025 conservative reservations. No inference remains. Earlier projects' approvals were not reused. The remainder records the original proposal.

Provider: **OpenAI**. Pinned model: **gpt-5.4-mini-2026-03-17**, used consistently for research decisions, answer generation, optional finding verification and separate reference-rubric scoring. BM25 retrieval and arithmetic run locally, without embedding charges. The judge is fallible and shares a model family with the generator.

Transferred data: the benchmark questions; selected public studio passages; attributed CC-BY scientific text; explicitly synthetic public project memoranda; generated answers, extracted verification units, safe execution summaries and tool arguments. Reference criteria go only to the separate scorer, never to planning/generation. Credentials, artwork, private fixtures and private model reasoning are excluded. Requests set `store:false`.

Plan: 32 questions × four arms = 128 primary answers, one extra repetition for three development questions (12 answers), and up to four optional verification audits reused to compare flagging and abstention. Expect roughly **250–450 requests**, depending on stopping behaviour; the absolute predeclared ceiling is **634**, including all permitted transient retries and separate scoring requests. Many negative cases require no scorer call. No successful answer is retried to select a better result.

Estimated usage-based cost: **US$0.75–2.00**. Proposed **hard conservative cap: US$4.00 for Project 3**. This is an estimate, not an invoice or permission to exceed the cap if the study stops early. Current standard full-input prices are US$0.75/M input and US$4.50/M output tokens; cache discounts are ignored. [Official model pricing](https://developers.openai.com/api/docs/models/gpt-5.4-mini).

Before each call, the ledger reserves `(request UTF-8 bytes + 512) × input price + max output tokens × output price`. Bodies over 24,000 bytes are rejected. The engine also enforces per-run monetary/token reservations, model/tool limits and deadlines. Failed/incomplete/unknown requests retain their reservation; observed usage is logged separately. The serial benchmark runner does not execute concurrent paid calls; independent local tools can run concurrently. The ledger is never reset to bypass the cap. If reservations reach US$4, the study stops with preserved partial observations and does not infer further authorization.

Held-out inference additionally requires approved references and a source/data/model/prompt freeze. The reviewable proposal is in [REVIEW.md](REVIEW.md); exact predeclared counts and controls are in [data/protocol.v1.json](data/protocol.v1.json).
