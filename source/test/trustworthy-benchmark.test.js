'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {run,measure}=require('../research/evaluation/benchmark');
test('paired metrics retain direction and count large shifts',()=>{
  assert.deepEqual(measure([[1,3],[5,4]]),{count:2,meanSignedDelta:0.5,meanAbsoluteDelta:1.5,fractionOverOne:0.5});
});
test('pilot records keyword-negation failure without claiming fairness',()=>{
  const report=run();
  assert.equal(report.results.lexical.ranking.ties,12);
  assert.equal(report.results.lexical.identityExcludedByDesign.meanAbsoluteDelta,0);
  assert.match(report.limitations.join(' '),/not a fairness test/);
});

test('pilot exposes sensitivity to author-written paraphrases',()=>{
  const report=run();
  assert.equal(report.results.lexical.paraphrase.count,12);
  assert.ok(report.results.lexical.paraphrase.meanAbsoluteDelta > 0);
});
