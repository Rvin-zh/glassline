'use strict';
// Research-only parser: valid quotes are not evidence of semantic correctness.
const {validateEvidence} = require('./evidence');
function parseJudgeResponse(answer, rubric, raw) {
  const invalid = () => ({status:'needs-review',score:null,criteria:[]});
  if (typeof raw !== 'string') return invalid();
  let value;
  try { value = JSON.parse(raw); } catch { return invalid(); }
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).length !== 1 || !Array.isArray(value.criteria)) return invalid();
  for (const entry of value.criteria) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry) ||
        Object.keys(entry).length !== 3 ||
        !['id','met','quote'].every(key => Object.hasOwn(entry,key))) return invalid();
  }
  return validateEvidence(answer, rubric, value.criteria);
}
module.exports = {parseJudgeResponse};
