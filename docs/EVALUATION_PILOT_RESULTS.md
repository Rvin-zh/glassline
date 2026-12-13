# Synthetic evaluation pilot

Run `node source/research/evaluation/benchmark.js` from the repository root and `node --test source/test/trustworthy*.test.js` for the research tests. The pilot compares the existing offline heuristic with a research-only lexical evidence scorer; the research scorer is not connected to the application.

The dataset contains 12 synthetic, author-written questions across system design, databases, software engineering and machine learning. Each has an author-labeled good answer, a paraphrase intended to preserve the same key ideas, and an intentionally negated answer containing rubric keywords. The rubrics were written alongside the examples. These examples were deliberately designed to expose failure modes; there is no held-out set, independent rating, or representative sample.

| Observation | Offline heuristic | Lexical pilot |
| --- | ---: | ---: |
| Mean score increase from generic padding | 2.92/10 | 0/10 |
| Mean absolute change for paraphrases | 1.08/10 | 10/10 |
| Good answers ranked above negated answers | 0/12 | 0/12 |
| Good and negated answers tied | 12/12 | 12/12 |

The lexical scorer assigns full marks to the negated controls because it matches words without evaluating their meaning. The paraphrases were deliberately constructed without the rubric keywords, so their large score difference is expected and cannot be generalized to natural paraphrases. An exact quote establishes that text is present, not that it supports the criterion. Identity metadata is omitted by design; this is not a fairness test.

The research-only structured parser rejects malformed JSON and validates evidence against answer text. It does not run a language model or verify semantic support. No live provider calls or human ratings were used. Real-world reliability, model comparison, human agreement and desktop E2E remain unverified. The pilot cannot support claims that either scorer is generally fair, accurate, or superior.
