const fs = require('fs');

const filePath = 'D:/HĐH&KTMT/quiz_web/styles.css';
if (!fs.existsSync(filePath)) {
  console.error(`FAIL: File does not exist at ${filePath}`);
  process.exit(1);
}

const css = fs.readFileSync(filePath, 'utf8');

const requiredSelectors = [
  ':root',
  '[data-theme="dark"]',
  '.topbar',
  '.subject-switcher',
  '.mode-tabs',
  '.practice-card',
  '.option-btn',
  '.option-btn.is-correct',
  '.option-btn.is-wrong',
  '.explanation-card',
  '.exam-timer-bar',
  '.bank-card',
  '@media (max-width: 768px)'
];

requiredSelectors.forEach(sel => {
  if (!css.includes(sel)) {
    console.error(`FAIL: Missing CSS selector: ${sel}`);
    process.exit(1);
  }
});

console.log('PASS: CSS styling selectors and responsive breakpoints verified.');
