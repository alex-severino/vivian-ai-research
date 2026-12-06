"""JSON-lines worker; genuine joint query/document cross-attention, CPU only."""
import json
import sys
import time
import importlib.metadata

model = None
MODEL = "cross-encoder/ms-marco-MiniLM-L6-v2"
# Supply an immutable Hugging Face commit in LAB_RERANK_REVISION for reproducible downloads.
import os
REVISION = os.environ.get("LAB_RERANK_REVISION")
for line in sys.stdin:
    request = json.loads(line)
    try:
        if not REVISION:
            raise ValueError("Set LAB_RERANK_REVISION to an immutable model commit")
        loaded = time.perf_counter()
        if model is None:
            from sentence_transformers import CrossEncoder
            model = CrossEncoder(MODEL, revision=REVISION, device="cpu", max_length=512)
        load_ms = (time.perf_counter() - loaded) * 1000
        scores = model.predict([(request["query"], doc) for doc in request["documents"]], batch_size=16, show_progress_bar=False)
        response = {"id": request["id"], "scores": [float(x) for x in scores], "model": MODEL,
                    "revision": REVISION, "loadMs": load_ms,
                    "versions": {p: importlib.metadata.version(p) for p in ("sentence-transformers", "transformers", "torch")}}
    except Exception as error:
        response = {"id": request["id"], "error": str(error)}
    print(json.dumps(response), flush=True)
