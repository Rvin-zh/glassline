'use strict';

// Research-only pilot. Lexical evidence is not semantic correctness.
function evaluate(answer, rubric) {
  if (typeof answer !== 'string' || !answer.trim() || !rubric) return {status:'unavailable', score:null, criteria:[]};
  const criteria = rubric.criteria.map(c => {
    const match = answer.match(new RegExp(c.pattern, 'i'));
    return {id:c.id, met:Boolean(match), quote:match ? match[0] : null};
  });
  return validateEvidence(answer,rubric,criteria);
}
function validateEvidence(answer,rubric,criteria) {
  const invalid = () => ({status:'needs-review',score:null,criteria:[]});
  if(typeof answer !== 'string' || !answer.trim() || !rubric || !Array.isArray(criteria) || !Array.isArray(rubric.criteria) || !rubric.criteria.length || criteria.length !== rubric.criteria.length) return invalid();
  const expected = new Map(rubric.criteria.map(c=>[c.id,c]));
  if(expected.size !== rubric.criteria.length || [...expected.values()].some(c=>!Number.isFinite(c.weight)||c.weight<=0)) return invalid();
  const seen = new Set();
  let points=0;
  for(const c of criteria) {
    if(!c || !expected.has(c.id) || seen.has(c.id) || typeof c.met !== 'boolean') return invalid();
    seen.add(c.id);
    if(c.met) {
      if(typeof c.quote !== 'string' || !c.quote.trim() || !answer.includes(c.quote)) return invalid();
      points += expected.get(c.id).weight;
    } else if(c.quote !== null) return invalid();
  }
  const total = [...expected.values()].reduce((sum,c)=>sum+c.weight,0);
  return {status:'scored',score:10*points/total,criteria:criteria.map(({id,met,quote})=>({id,met,quote})),limitation:'Exact evidence presence does not establish semantic support.'};
}
module.exports={evaluate,validateEvidence};
