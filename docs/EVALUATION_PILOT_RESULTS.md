# Initial synthetic evaluation pilot

Run `node source/research/evaluation/benchmark.js` from the repository root and `node --test source/test/trustworthy*.test.js` for the focused tests. The script compares the existing offline heuristic with the research-only lexical evidence scorer; it does not change the application.

Four hand-written questions, one each in system design, databases, software engineering, and machine learning, contain an author-labeled good answer and an explicitly negated bad answer. The lexical rubric was written alongside these examples. This is a smoke test, not an independent benchmark or held-out evaluation. All examples are synthetic.

| Observation | Offline heuristic | Lexical pilot |
| --- | ---: | ---: |
| Mean score increase from added generic text | 3/10 | 0/10 |
| Mean absolute score change for paraphrases | 1.25/10 | 10/10 |
| Good answers ranked above bad answers | 0/4 | 0/4 |
| Good and bad answers tied | 4/4 | 4/4 |

The lexical system gives all four negative controls full marks because it matches words in negated statements. An exact quote confirms text is present, not that it supports the criterion. Neither system should be treated as a reliable correctness evaluator on this evidence. Candidate metadata is excluded from both scorers by construction: the resulting zero difference is not evidence of fairness. The examples are too few and selected to expose these failure modes, so results must not be generalized.

The paraphrases are author-written, intended to preserve the key ideas, and have not been independently reviewed; their extreme lexical result was deliberately constructed to expose vocabulary dependence. The structured judge parser validates JSON shape and quoted substrings, but there is no live judge or semantic verification.

The larger independent pilot, held-out questions, independent human ratings, structured judge comparison, repeated runs, and full platform verification remain outstanding. No live provider calls were made. The merge gates in TRUSTWORTHY_EVALUATION_PLAN.md remain unmet.
