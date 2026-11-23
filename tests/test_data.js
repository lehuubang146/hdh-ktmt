const fs = require('fs');
const vm = require('vm');

const filePath = 'D:/HĐH&KTMT/quiz_web/data/questions.js';

if (!fs.existsSync(filePath)) {
  console.error(`FAIL: File does not exist at ${filePath}`);
  process.exit(1);
}

const code = fs.readFileSync(filePath, 'utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const data = sandbox.window.QUIZ_DATA;
if (!data) {
  console.error('FAIL: QUIZ_DATA is not defined on window');
  process.exit(1);
}

if (!data.hdh || !data.ktmt) {
  console.error('FAIL: Missing hdh or ktmt in QUIZ_DATA');
  process.exit(1);
}

['hdh', 'ktmt'].forEach((sub) => {
  const s = data[sub];
  if (!Array.isArray(s.questions) || s.questions.length !== 10) {
    console.error(`FAIL: ${sub} must have exactly 10 questions, found ${s.questions ? s.questions.length : 0}`);
    process.exit(1);
  }
  s.questions.forEach((q, idx) => {
    if (!q.id || !q.question || !Array.isArray(q.options) || q.options.length !== 4) {
      console.error(`FAIL: ${sub} Q${idx + 1} has invalid question/options format`);
      process.exit(1);
    }
    if (!['A', 'B', 'C', 'D'].includes(q.answer)) {
      console.error(`FAIL: ${sub} Q${idx + 1} invalid answer: ${q.answer}`);
      process.exit(1);
    }
    if (!q.explanation || typeof q.explanation !== 'string') {
      console.error(`FAIL: ${sub} Q${idx + 1} missing explanation`);
      process.exit(1);
    }
  });
});

console.log('PASS: All 20 questions extracted and validated correctly.');
