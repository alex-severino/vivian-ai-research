"""Local joint premise/hypothesis NLI, not the retrieval ranking cross-encoder."""
import sys,json,time,os,importlib.metadata
MODEL='cross-encoder/nli-MiniLM2-L6-H768'
REVISION='b95119ce93d3e065de6214e38cd4a97b0f2f2c6d'
model=tokenizer=None
expected={0:'contradiction',1:'entailment',2:'neutral'}
labels={'entailment':'supported','contradiction':'contradicted','neutral':'insufficient_evidence'}
for line in sys.stdin:
    request=json.loads(line)
    try:
        began=time.perf_counter(); load_ms=0
        if model is None:
            import torch
            from transformers import AutoTokenizer,AutoModelForSequenceClassification
            torch.set_num_threads(2)
            tokenizer=AutoTokenizer.from_pretrained(MODEL,revision=REVISION)
            model=AutoModelForSequenceClassification.from_pretrained(MODEL,revision=REVISION).to('cpu').eval()
            actual={int(k):v.lower() for k,v in model.config.id2label.items()}
            if actual!=expected:raise ValueError('Pinned NLI label mapping differs from documented configuration')
            load_ms=(time.perf_counter()-began)*1000
        full=tokenizer(request['premise'],request['claim'],truncation=False)['input_ids']
        encoded=tokenizer(request['premise'],request['claim'],return_tensors='pt',truncation='only_first',max_length=512)
        with torch.inference_mode():
            logits=model(**encoded).logits[0]
            probabilities=logits.softmax(dim=0)
        winner=int(logits.argmax())
        result={'id':request['id'],'label':labels[expected[winner]],'logits':{labels[expected[i]]:float(x) for i,x in enumerate(logits)},'probabilities':{labels[expected[i]]:float(x) for i,x in enumerate(probabilities)},'model':MODEL,'revision':REVISION,'labelMapping':expected,'loadMs':load_ms,'inferenceMs':(time.perf_counter()-began)*1000-load_ms,'fullTokens':len(full),'usedTokens':int(encoded['input_ids'].shape[1]),'truncated':len(full)>512,'device':'cpu','threads':2,'versions':{p:importlib.metadata.version(p) for p in ['torch','transformers','tokenizers']}}
    except Exception as e:result={'id':request['id'],'error':str(e)}
    print(json.dumps(result),flush=True)
