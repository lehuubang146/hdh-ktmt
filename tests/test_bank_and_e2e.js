const fs = require('fs');
const vm = require('vm');

const appPath = 'D:/HĐH&KTMT/quiz_web/app.js';
const readmePath = 'D:/HĐH&KTMT/quiz_web/README.md';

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
  setInterval: () => 1,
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

// Test Bank filter: All (20)
const allQuestions = app.getBankQuestions('all', '');
if (allQuestions.length !== 20) {
  console.error(`FAIL: Expected 20 bank questions for 'all', got ${allQuestions.length}`);
  process.exit(1);
}

// Test Bank filter: HDH (10)
const hdhQuestions = app.getBankQuestions('hdh', '');
if (hdhQuestions.length !== 10) {
  console.error(`FAIL: Expected 10 bank questions for 'hdh', got ${hdhQuestions.length}`);
  process.exit(1);
}

// Test Bank search keyword 'Moore'
const mooreResults = app.getBankQuestions('all', 'Moore');
if (mooreResults.length < 1) {
  console.error('FAIL: Search failed to find Moore question');
  process.exit(1);
}

// Test Bank search with Vietnamese accents 'tiến trình'
const procResults = app.getBankQuestions('all', 'tiến trình');
if (procResults.length < 1) {
  console.error('FAIL: Search failed to find "tiến trình"');
  process.exit(1);
}

// Verify README exists
if (!fs.existsSync(readmePath)) {
  console.error('FAIL: Missing README.md');
  process.exit(1);
}

console.log('PASS: Question Bank filtering, search, and full integration verified.');
