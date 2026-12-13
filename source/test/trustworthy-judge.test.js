'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {parseJudgeResponse} = require('../research/evaluation/structured-judge');
const rubric={criteria:[{id:'a',weight:1},{id:'b',weight:3}]};
const answer='Use an index.';
test('structured output derives weighted score from validated quotes',()=>{
  const result=parseJudgeResponse(answer,rubric,JSON.stringify({criteria:[{id:'a',met:true,quote:'index'},{id:'b',met:false,quote:null}]}));
  assert.equal(result.score,2.5);
});
test('malformed, incomplete, fabricated, duplicate, or extra fields are rejected',()=>{
  const good=[{id:'a',met:true,quote:'index'},{id:'b',met:false,quote:null}];
  const bad=['not json',JSON.stringify({criteria:good,score:10}),JSON.stringify({criteria:[good[0]]}),JSON.stringify({criteria:[{...good[0],quote:'invented'},good[1]]}),JSON.stringify({criteria:[good[0],good[0]]}),JSON.stringify({criteria:[{...good[0],score:10},good[1]]}),JSON.stringify({criteria:[good[0],{...good[1],quote:'index'}]})];
  for(const raw of bad) assert.equal(parseJudgeResponse(answer,rubric,raw).status,'needs-review');
});
