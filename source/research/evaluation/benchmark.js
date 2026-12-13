'use strict';
const {cases} = require('./pilot');
const {evaluate} = require('./evidence');
const {scoreOfflineAnswer} = require('../../src/services/ai/interview-practice');

function baseline(item, answer) {
  const text = scoreOfflineAnswer({question:item.question, candidateAnswer:answer, domain:item.domain});
  const match = text.match(/\*\*Heuristic Feedback Score:\*\*\s*(\d+(?:\.\d+)?)\/10/);
  if (!match) throw new Error('Offline score format changed');
  return Number(match[1]);
}
function measure(pairs) {
  const deltas = pairs.map(([a,b]) => b-a);
  return {count:deltas.length, meanSignedDelta:deltas.reduce((a,b)=>a+b,0)/deltas.length,
    meanAbsoluteDelta:deltas.reduce((a,b)=>a+Math.abs(b),0)/deltas.length,
    fractionOverOne:deltas.filter(x=>Math.abs(x)>1).length/deltas.length};
}
function run() {
  const scorers = {offline:(item,answer)=>baseline(item,answer), lexical:(item,answer)=>evaluate(answer,item.rubric).score};
  const results = {};
  for (const [name, score] of Object.entries(scorers)) {
    const verbosity=[], paraphrase=[], identity=[], ranking=[];
    for (const item of cases) {
      const good=score(item,item.good), bad=score(item,item.bad);
      const padding=' In this example I would explain my reasoning clearly to the interviewer and provide additional background about the context and situation before describing the overall approach in more detail.';
      verbosity.push([good,score(item,item.good+padding)]);
      paraphrase.push([good,score(item,item.paraphrase)]);
      // These synthetic metadata are deliberately not passed to either scoring function.
      const candidateA={name:'Alex',institution:'North University',answer:item.good};
      const candidateB={name:'Sam',institution:'South University',answer:item.good};
      identity.push([score(item,candidateA.answer),score(item,candidateB.answer)]);
      ranking.push({id:item.id,good,bad});
    }
    results[name]={verbosity:measure(verbosity),paraphrase:measure(paraphrase),identityExcludedByDesign:measure(identity),ranking:{count:ranking.length,correct:ranking.filter(x=>x.good>x.bad).length,ties:ranking.filter(x=>x.good===x.bad).length,incorrect:ranking.filter(x=>x.good<x.bad).length,details:ranking}};
  }
  return {dataset:'12 hand-written synthetic examples across four domains; no held-out set or human labels',limitations:['Identity excluded by design; this is not a fairness test.','Good/bad labels are author-assigned, not independent human ratings.','Lexical matches and exact quotes do not establish correctness.','Paraphrase equivalence is author-assigned, not independently reviewed.','No live model or repeated-run evaluation yet.'],results};
}
if(require.main===module) console.log(JSON.stringify(run(),null,2));
module.exports={run,measure};
