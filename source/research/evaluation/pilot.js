'use strict';
// Hand-written synthetic pilot, not representative of real interview answers.
const cases = [
  {id:'cache',domain:'system-design',question:'How would you design a cache?',rubric:{criteria:[{id:'eviction',weight:1,pattern:'evict'},{id:'expiry',weight:1,pattern:'expir'}]},good:'I would evict old entries and use expiry to avoid stale data.',bad:'Never evict entries and never use expiry; stale data is acceptable.'},
  {id:'database',domain:'database',question:'How would you speed up a database query?',rubric:{criteria:[{id:'index',weight:1,pattern:'index'},{id:'plan',weight:1,pattern:'query plan'}]},good:'Inspect the query plan and add an index for the filter.',bad:'Ignore the query plan and remove every index, regardless of the query.'},
  {id:'testing',domain:'software-engineering',question:'How would you test a payment service?',rubric:{criteria:[{id:'failure',weight:1,pattern:'failure'},{id:'idempotency',weight:1,pattern:'idempoten'}]},good:'Test a network failure and verify idempotency on retries.',bad:'Ignore failure scenarios and never test idempotency on retries.'},
  {id:'monitoring',domain:'machine-learning',question:'How would you monitor an ML model?',rubric:{criteria:[{id:'drift',weight:1,pattern:'drift'},{id:'labels',weight:1,pattern:'labels'}]},good:'Monitor drift and compare predictions against delayed labels.',bad:'Ignore drift and never compare predictions with labels.'},
];
module.exports = {cases};
