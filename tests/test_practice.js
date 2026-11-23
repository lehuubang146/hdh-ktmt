const fs = require('fs');
const vm = require('vm');

const appPath = 'D:/HĐH&KTMT/quiz_web/app.js';
if (!fs.existsSync(appPath)) {
  console.error(`FAIL: File does not exist at ${appPath}`);
  process.exit(1);
}

// Mock browser globals
const localStorageData = {};
const mockElement = () => ({
  addEventListener: () => {},
  querySelectorAll: () => [],
  querySelector: () => null,
  classList: { toggle: () => {}, add: () => {}, remove: () => {} },
  setAttribute: () => {},
  innerHTML: '',
  innerText: '',
  value: ''
});

const windowMock = {
  localStorage: {
    getItem: (k) => localStorageData[k] || null,
    setItem: (k, v) => { localStorageData[k] = v; }
  },
  document: {
    documentElement: { setAttribute: () => {} },
    getElementById: () => mockElement(),
    querySelectorAll: () => [],
    addEventListener: () => {}
  }
};

const qCode = fs.readFileSync('D:/HĐH&KTMT/quiz_web/data/questions.js', 'utf8');
const appCode = fs.readFileSync(appPath, 'utf8');

const ctx = vm.createContext({
  window: windowMock,
  document: windowMock.document,
  localStorage: windowMock.localStorage,
  setInterval: () => 1,
  clearInterval: () => {},
  console
});

vm.runInContext(qCode, ctx);
vm.runInContext(appCode, ctx);

if (typeof ctx.window.QUIZ_APP !== 'object') {
  console.error('FAIL: QUIZ_APP not exposed for testing');
  process.exit(1);
}
const app = ctx.window.QUIZ_APP;

// Test subject switching
app.setSubject('hdh');
if (app.getActiveSubject().id !== 'hdh') {
  console.error('FAIL: Failed to set subject hdh');
  process.exit(1);
}
app.setSubject('ktmt');
if (app.getActiveSubject().id !== 'ktmt') {
  console.error('FAIL: Failed to set subject ktmt');
  process.exit(1);
}

// Test answer checking in practice
app.setSubject('hdh');
const q1 = app.getActiveSubject().questions[0];
const isCorrect = app.submitPracticeAnswer(q1.id, q1.answer);
if (!isCorrect) {
  console.error('FAIL: Correct answer flagged as wrong');
  process.exit(1);
}
if (app.getMasteryCount('hdh') < 1) {
  console.error('FAIL: Mastery did not increment after correct answer');
  process.exit(1);
}

// Test shuffling questions
app.state.practice.shuffleQuestions = true;
app.reshuffleQuestions();
if (!Array.isArray(app.state.practice.orderIds) || app.state.practice.orderIds.length !== 10) {
  console.error('FAIL: Shuffled orderIds invalid');
  process.exit(1);
}

// Test resetting progress
app.resetCurrentSubjectProgress();
if (app.getMasteryCount('hdh') !== 0) {
  console.error('FAIL: Mastery count not 0 after reset');
  process.exit(1);
}

console.log('PASS: Practice mode logic, shuffling, reset and subject switching verified.');
