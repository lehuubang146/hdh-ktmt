const fs = require('fs');
const vm = require('vm');

const appPath = 'D:/HĐH&KTMT/quiz_web/app.js';
if (!fs.existsSync(appPath)) {
  console.error(`FAIL: File does not exist at ${appPath}`);
  process.exit(1);
}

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
  },
  setInterval: (fn, ms) => 123,
  clearInterval: () => {}
};

const qCode = fs.readFileSync('D:/HĐH&KTMT/quiz_web/data/questions.js', 'utf8');
const appCode = fs.readFileSync(appPath, 'utf8');

const ctx = vm.createContext({
  window: windowMock,
  document: windowMock.document,
  localStorage: windowMock.localStorage,
  setInterval: windowMock.setInterval,
  clearInterval: windowMock.clearInterval,
  console
});

vm.runInContext(qCode, ctx);
vm.runInContext(appCode, ctx);

const app = ctx.window.QUIZ_APP;

// Start exam for HDH
app.startExam('hdh', 'full');
const exState = app.state.exam;
if (exState.phase !== 'testing') {
  console.error('FAIL: Exam phase must be testing');
  process.exit(1);
}
if (exState.items.length !== 10) {
  console.error(`FAIL: Full exam must have 10 items, found ${exState.items.length}`);
  process.exit(1);
}

// Guarded navigation check
const canSwitch = app.canSwitchNavigation();
if (canSwitch !== false) {
  console.error('FAIL: Navigation must be guarded during testing phase');
  process.exit(1);
}

// Answer and submit
exState.items.forEach(item => {
  app.selectExamAnswer(item.id, item.answer); // Answer all correctly
});

const result = app.submitExam();
if (result.phase !== 'result') {
  console.error('FAIL: Exam phase must be result after submit');
  process.exit(1);
}
if (result.score !== 10) {
  console.error(`FAIL: Expected score 10, got ${result.score}`);
  process.exit(1);
}

// After submission, navigation should not be blocked
if (app.canSwitchNavigation() !== true) {
  console.error('FAIL: Navigation should be allowed after exam result');
  process.exit(1);
}

console.log('PASS: Exam lifecycle, scoring, and guarded navigation verified.');
