# Learning claim verification through Vivian

**Natural Language Inference (NLI)** asks whether one text licenses another. For Vivian, the premise is a frozen studio passage and the hypothesis is a claim such as “Photo Rag weighs 308 gsm.” Our local model is a pretrained three-class classifier; we did not train or fine-tune it, and it is different from the Project 1 ranking cross-encoder.

**Premise and hypothesis** are deliberately asymmetric. “Photo Rag is 308 gsm” can support “Photo Rag is a paper with that weight.” A vague statement about fine-art papers cannot establish the exact weight. Both local and LLM verifiers see the same evidence facts, without reference answers or expected classes.

**Entailment / supported** means all of the assertion follows from the evidence, including quantities, units, entity identity, negation and qualifications. A passage giving 308 gsm supports the matching weight, not a 300 gsm claim. Correct extraction and evidence selection are prerequisites for that comparison.

**Contradiction** requires an incompatible fact. If the proof strip is 1100 × 100 mm, asserting a 1000 mm height conflicts with the explicit dimension. If the artwork is explicitly excluded from AI sharing, saying the artwork is uploaded conflicts with the source. A false real-world claim is not automatically contradicted by an unrelated premise.

**Neutral / insufficient evidence** means a needed fact is not established. Photo Rag’s paper specification has no £25 price. It neither supports that price nor supplies a different price that contradicts it. Likewise, certificate security features do not establish worldwide insurance. The held-out LLM mistake on insurance shows why “not supported” and “contradicted” cannot be collapsed casually.

**Grounding** is the link from an assertion to provided evidence. A real source ID and exact quote establish traceability, but do not guarantee that a claim follows. Project 1 retrieval found likely useful passages; this experiment asks a narrower question about what those passages establish.

**Faithfulness** asks whether an answer sticks to the supplied material. It differs from factual truth: Paris can be the capital of France, yet a paper specification does not support that assertion. It also differs from usefulness: deleting nearly every fact can improve retained-evidence precision while leaving a useless answer.

**Atomic claims** separate independently checkable propositions. “Photo Rag is a 308 gsm cotton paper and costs £25” contains weight, composition and price. One sentence can therefore have several truth/support values. We preserve parent answer, source segment and citation links for extracted units. The extractor sometimes leaves compound propositions intact or duplicates overlapping facts; alignment alone does not prove atomicity.

**Citation validity** concerns existence, fields, provenance and quote agreement. The deterministic validator rejects a missing citation, unknown passage, missing excerpt or fabricated quote. It intentionally does not decide whether a 300 gsm claim follows from a genuine 308 gsm source.

**Citation completeness** asks whether all factual assertions have adequate evidence. Attaching one real citation to a paragraph does not establish every clause. Extraction can omit the unsupported clause; an omitted price is particularly dangerous. The demo checks numeric coverage and removes whole sentences conservatively, but nonnumeric omissions can still escape. Wrong claim-to-passage routing can reject a fact that exists elsewhere in the original evidence bundle.

**LLM-as-a-judge** uses a language model as an evaluator with a pinned prompt, explicit rubric and structured output. Here it must classify using supplied evidence and quote its basis. It remains fallible: real development errors turned absent guarantees or launch dates into contradictions, and the held-out insurance case was similarly misclassified. The human-approved references, not the judge’s own verdicts, define measured accuracy.

**Confusion matrices** show reference class by predicted class. They reveal whether the model mostly confuses contradiction with neutral or accepts unsupported claims. The held-out local model largely defaulted to insufficient evidence: low false acceptance coexisted with heavy rejection of supported claims. A single accuracy number would hide that trade-off.

**Precision, recall and F1** are computed per class. Supported precision asks how many accepted claims really are supported; supported recall asks how much valid information survives. F1 is their harmonic mean, so a model cannot score well simply by rejecting everything. Macro-F1 gives equal weight to all three classes. The unit test has six hand-labelled decisions, two reference examples per class, with precision=recall=F1=0.5 and accuracy=0.5. Missing predictions count as errors, not convenient neutral labels.

**False acceptance** is predicting supported for a reference contradiction or insufficient-evidence claim. In the development run the NLI model accepted a printer dimension with millimetres substituted for inches. A low rate on seven unsupported held-out claims is not a safety guarantee.

**False rejection** is declining support for a genuinely supported claim. The local model rejected four of the five supported test hypotheses. Even a useful LLM verifier can remove a supported sentence through one mistaken unit, a bad evidence quote, or incorrect citation assignment. The product demonstration reports lost useful units, not just removed unsupported units.

**Verification latency and inference cost** are measured separately from extraction and answer generation. NLI runs locally with no API bill but uses CPU, memory and a downloaded model. The LLM adds network/model latency and token charges. The first NLI load is retained and visible in the tail; with 12 test examples, p95 is the maximum observation. We report estimated charges from actual usage and a conservative ledger cap, not an invoice or a claim that local inference is free.

**Extraction evaluation is a separate task.** The eight authored answers have 22 reference atoms; the actual extractor produced 18. Only 11 matched reference wording after normalization. That exact-wording proxy penalizes valid paraphrases and must not be called semantic extraction accuracy. Three cases had fewer extracted units than reference units, exposing under-segmentation; every recorded source alignment can still be valid while a claim is missed or remains compound.

**Development versus held-out evaluation** protects against fitting a prompt to the answers being reported as a test. Four examples from each source-fact family stay together, with no passage shared across splits. We used development observations to understand errors but did not change the verifier prompt/model/decision rule to improve held-out scores. Human label acceptance and the configuration freeze happened before test inference. The test is still only 12 authored claims in three families, not twelve independent business domains.

**A bounded pipeline is not a trained agent.** Our demonstration generates an answer, extracts units, checks citations, verifies support, and removes failing original sentences once. It never invents a corrected price or replacement fact. If no sentence survives, it returns an evidence-based abstention. The policy can improve evidence faithfulness and regress in completeness; both must be measured before any product integration.

Actual numbers and the limits of their interpretation are in FINAL_REPORT.md, with inspectable observations and human review provenance. Nothing here changes production Vivian or establishes statistical significance or enterprise-scale generalisation.
