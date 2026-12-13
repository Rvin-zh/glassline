'use strict';
const {evaluate,validateEvidence}=require('../research/evaluation/evidence');
const test=require('node:test');
const assert=require('node:assert/strict');
const rubric={criteria:[{id:'map',weight:2,pattern:'hash map'},{id:'list',weight:1,pattern:'linked list'}]};
test('weighted score and exact evidence',()=>{const r=evaluate('Use a hash map and linked list.',rubric);assert.equal(r.score,10);assert.equal(r.criteria[0].quote,'hash map');assert.equal(evaluate('Use a hash map.',rubric).score,20/3);});
test('empty input abstains',()=>assert.equal(evaluate(' ',rubric).score,null));
test('reject fabricated or duplicate evidence and missing criteria',()=>{
const answer='hash map';
for(const criteria of [[{id:'map',met:true,quote:'invented'},{id:'list',met:false,quote:null}],[{id:'map',met:true,quote:'hash map'},{id:'map',met:false,quote:null}],[{id:'map',met:true,quote:'hash map'}],[{id:'map',met:true,quote:''},{id:'list',met:false,quote:null}],[{id:'map',met:false,quote:'hash map'},{id:'list',met:false,quote:null}]]) assert.equal(validateEvidence(answer,rubric,criteria).status,'needs-review');
});
test('lexical evidence is not semantic correctness: explicit negative control',()=>{assert.equal(evaluate('Never use a hash map or linked list.',rubric).score,10);});
