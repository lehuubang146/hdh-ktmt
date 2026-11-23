const fs = require('fs');

const filePath = 'D:/HĐH&KTMT/quiz_web/index.html';
if (!fs.existsSync(filePath)) {
  console.error(`FAIL: File does not exist at ${filePath}`);
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');

const requiredIds = [
  'appRoot',
  'subjectHdhBtn',
  'subjectKtmtBtn',
  'tabPractice',
  'tabExam',
  'tabBank',
  'masteryText',
  'themeToggle',
  'confirmModal',
  'navModal'
];

requiredIds.forEach(id => {
  if (!html.includes(`id="${id}"`)) {
    console.error(`FAIL: Missing required element id="${id}" in index.html`);
    process.exit(1);
  }
});

if (!html.includes('data/questions.js') || !html.includes('app.js') || !html.includes('styles.css')) {
  console.error('FAIL: Missing script or stylesheet links in index.html');
  process.exit(1);
}

console.log('PASS: HTML shell structure verified.');
