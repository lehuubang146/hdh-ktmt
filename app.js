(function () {
  'use strict';

  const DATA = window.QUIZ_DATA || {};
  const STORAGE_KEY = 'quiz_hdh_ktmt_progress_v1';
  const THEME_KEY = 'quiz_hdh_ktmt_theme_v1';

  // SVG Icons helper
  const ICONS = {
    flag: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    flagFilled: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    cross: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    shuffle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    reset: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>'
  };

  // Central Application State
  const state = {
    activeSubject: 'hdh', // 'hdh' | 'ktmt'
    mode: 'practice',     // 'practice' | 'exam' | 'bank'
    theme: loadTheme(),
    progress: loadProgress(),
    practice: {
      topic: 'all',
      smart: 'all', // 'all' | 'unanswered' | 'wrong' | 'flagged'
      instantFeedback: true,
      showHint: false,
      shuffleQuestions: false,
      shuffleOptions: false,
      shuffledOptionsCache: {},
      orderIds: [],
      currentIndex: 0,
      revealedIds: {},
      confirmReset: false
    },
    exam: {
      phase: 'setup', // 'setup' | 'testing' | 'result'
      presetId: 'full',
      shuffleOptions: true,
      items: [],
      answers: {},
      flagged: {},
      currentIndex: 0,
      totalSeconds: 0,
      secondsLeft: 0,
      timerId: null,
      savedWrongNotice: false
    },
    bank: {
      scope: 'all', // 'all' | 'hdh' | 'ktmt'
      query: '',
      showAllAnswers: true,
      revealedSingle: {}
    },
    pendingAction: null // For Guarded Navigation Confirm Modal
  };

  // Helper: Persistence
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          hdh: parsed.hdh || { answered: {}, wrongIds: [], flaggedIds: [] },
          ktmt: parsed.ktmt || { answered: {}, wrongIds: [], flaggedIds: [] }
        };
      }
    } catch (e) {
      console.warn('LocalStorage load error', e);
    }
    return {
      hdh: { answered: {}, wrongIds: [], flaggedIds: [] },
      ktmt: { answered: {}, wrongIds: [], flaggedIds: [] }
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      console.warn('LocalStorage save error', e);
    }
    updateMasteryPill();
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return 'light';
  }

  function applyTheme() {
    if (document.documentElement) {
      document.documentElement.setAttribute('data-theme', state.theme);
    }
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch (e) {}
    const moon = document.getElementById('themeIconMoon');
    const sun = document.getElementById('themeIconSun');
    if (moon && sun) {
      moon.classList.toggle('hidden', state.theme === 'dark');
      sun.classList.toggle('hidden', state.theme !== 'dark');
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  }

  // Active Subject Helper
  function getActiveSubjectData() {
    return DATA[state.activeSubject] || DATA.hdh;
  }

  function getMasteryCount(subId) {
    const s = state.progress[subId || state.activeSubject];
    if (!s || !s.answered) return 0;
    return Object.values(s.answered).filter((a) => a && a.isCorrect).length;
  }

  function updateMasteryPill() {
    const el = document.getElementById('masteryText');
    if (el) {
      const sub = getActiveSubjectData();
      const count = getMasteryCount(state.activeSubject);
      const total = sub && sub.questions ? sub.questions.length : 10;
      el.innerText = `${count}/${total} đã thuộc`;
    }
  }

  // Guarded Navigation Check
  function canSwitchNavigation() {
    return !(state.mode === 'exam' && state.exam.phase === 'testing');
  }

  function confirmNavigationGuard(actionCallback) {
    if (canSwitchNavigation()) {
      actionCallback();
      return;
    }
    state.pendingAction = actionCallback;
    const modal = document.getElementById('confirmModal');
    const title = document.getElementById('confirmModalTitle');
    const desc = document.getElementById('confirmModalDesc');
    if (modal && title && desc) {
      title.innerText = 'Rời khỏi bài thi?';
      desc.innerText = 'Bài thi đang tính giờ! Nếu bạn chuyển môn hoặc rời trang bây giờ, kết quả bài thi hiện tại sẽ bị hủy.';
      modal.classList.remove('hidden');
    }
  }

  function dismissConfirmModal() {
    const modal = document.getElementById('confirmModal');
    if (modal) modal.classList.add('hidden');
    state.pendingAction = null;
  }

  function executeConfirmModalAction() {
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
    state.exam.phase = 'setup';
    const action = state.pendingAction;
    dismissConfirmModal();
    if (typeof action === 'function') action();
  }

  // Subject Switcher
  function setSubject(subId) {
    if (subId !== 'hdh' && subId !== 'ktmt') return;
    if (state.activeSubject === subId) return;

    confirmNavigationGuard(() => {
      state.activeSubject = subId;
      state.practice.currentIndex = 0;
      state.practice.topic = 'all';
      state.practice.smart = 'all';
      state.practice.shuffledOptionsCache = {};
      state.practice.revealedIds = {};

      // Sync topbar buttons
      const btnHdh = document.getElementById('subjectHdhBtn');
      const btnKtmt = document.getElementById('subjectKtmtBtn');
      if (btnHdh && btnKtmt) {
        btnHdh.classList.toggle('is-active', subId === 'hdh');
        btnKtmt.classList.toggle('is-active', subId === 'ktmt');
      }

      updateMasteryPill();
      render();
    });
  }

  // Mode Switcher
  function setMode(mode) {
    if (state.mode === mode) return;

    confirmNavigationGuard(() => {
      state.mode = mode;

      const tabs = [
        { id: 'tabPractice', mode: 'practice' },
        { id: 'tabExam', mode: 'exam' },
        { id: 'tabBank', mode: 'bank' }
      ];
      tabs.forEach((t) => {
        const el = document.getElementById(t.id);
        if (el) el.classList.toggle('is-active', state.mode === t.mode);
      });

      render();
    });
  }

  // ==========================================================================
  // PRACTICE MODE
  // ==========================================================================

  function reshuffleQuestions() {
    const sub = getActiveSubjectData();
    if (!sub || !sub.questions) return;
    const ids = sub.questions.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.practice.orderIds = ids;
    state.practice.currentIndex = 0;
  }

  function resetCurrentSubjectProgress() {
    state.progress[state.activeSubject] = { answered: {}, wrongIds: [], flaggedIds: [] };
    state.practice.revealedIds = {};
    state.practice.confirmReset = false;
    state.practice.currentIndex = 0;
    saveProgress();
    render();
  }

  function getPracticeFilteredQuestions() {
    const sub = getActiveSubjectData();
    if (!sub || !sub.questions) return [];

    const p = state.practice;
    const progress = state.progress[state.activeSubject];
    const wrongSet = new Set(progress.wrongIds);
    const flagSet = new Set(progress.flaggedIds);

    if (!Array.isArray(p.orderIds) || p.orderIds.length !== sub.questions.length) {
      p.orderIds = sub.questions.map((q) => q.id);
    }

    const qMap = new Map(sub.questions.map((q) => [q.id, q]));
    const ordered = p.shuffleQuestions
      ? p.orderIds.map((id) => qMap.get(id)).filter(Boolean)
      : sub.questions;

    return ordered.filter((q) => {
      if (p.topic !== 'all' && q.topicId !== p.topic) return false;
      if (p.smart === 'unanswered' && progress.answered[q.id]) return false;
      if (p.smart === 'wrong' && !wrongSet.has(q.id)) return false;
      if (p.smart === 'flagged' && !flagSet.has(q.id)) return false;
      return true;
    });
  }

  function getDisplayOptions(question) {
    if (!state.practice.shuffleOptions) return question.options;
    if (state.practice.shuffledOptionsCache[question.id]) {
      return state.practice.shuffledOptionsCache[question.id];
    }
    const cloned = [...question.options];
    for (let i = cloned.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
    }
    state.practice.shuffledOptionsCache[question.id] = cloned;
    return cloned;
  }

  function submitPracticeAnswer(questionId, selectedKey) {
    const sub = getActiveSubjectData();
    const q = sub.questions.find((it) => it.id === questionId);
    if (!q) return false;

    const isCorrect = selectedKey === q.answer;
    const prog = state.progress[state.activeSubject];
    prog.answered[q.id] = { selected: selectedKey, isCorrect };

    const wrongSet = new Set(prog.wrongIds);
    if (isCorrect) wrongSet.delete(q.id);
    else wrongSet.add(q.id);
    prog.wrongIds = Array.from(wrongSet);

    saveProgress();
    return isCorrect;
  }

  function toggleFlag(questionId) {
    const prog = state.progress[state.activeSubject];
    const flagSet = new Set(prog.flaggedIds);
    if (flagSet.has(questionId)) flagSet.delete(questionId);
    else flagSet.add(questionId);
    prog.flaggedIds = Array.from(flagSet);
    saveProgress();
    render();
  }

  function renderPractice(root) {
    const sub = getActiveSubjectData();
    const filtered = getPracticeFilteredQuestions();
    const p = state.practice;
    const prog = state.progress[state.activeSubject];

    if (p.currentIndex >= filtered.length) {
      p.currentIndex = Math.max(0, filtered.length - 1);
    }

    const currentQ = filtered[p.currentIndex];

    // Sub-header Topic & Filter Pills
    let topicsHtml = `<button type="button" class="pill-btn ${p.topic === 'all' ? 'is-active' : ''}" data-prac-topic="all">Tất cả (${sub.questions.length})</button>`;
    sub.topics.forEach((top) => {
      topicsHtml += `<button type="button" class="pill-btn ${p.topic === top.id ? 'is-active' : ''}" data-prac-topic="${top.id}">${top.label} (${top.count})</button>`;
    });

    const smartCounts = {
      all: sub.questions.length,
      unanswered: sub.questions.filter((it) => !prog.answered[it.id]).length,
      wrong: prog.wrongIds.length,
      flagged: prog.flaggedIds.length
    };

    let html = `
      <div class="subnav-bar">
        <div class="pill-group" aria-label="Lọc theo chuyên đề">
          ${topicsHtml}
        </div>
        <div class="pill-group" aria-label="Lọc theo trạng thái câu hỏi">
          <button type="button" class="pill-btn ${p.smart === 'all' ? 'is-active' : ''}" data-prac-smart="all">Tất cả (${smartCounts.all})</button>
          <button type="button" class="pill-btn ${p.smart === 'unanswered' ? 'is-active' : ''}" data-prac-smart="unanswered">Chưa làm (${smartCounts.unanswered})</button>
          <button type="button" class="pill-btn ${p.smart === 'wrong' ? 'is-active' : ''}" data-prac-smart="wrong">Làm sai (${smartCounts.wrong})</button>
          <button type="button" class="pill-btn ${p.smart === 'flagged' ? 'is-active' : ''}" data-prac-smart="flagged">Đã gắn cờ (${smartCounts.flagged})</button>
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="check-group">
          <label class="check-label">
            <input type="checkbox" id="chkInstant" ${p.instantFeedback ? 'checked' : ''} />
            <span>Chấm ngay</span>
          </label>
          <label class="check-label">
            <input type="checkbox" id="chkShuffleQ" ${p.shuffleQuestions ? 'checked' : ''} />
            <span>Trộn câu hỏi</span>
          </label>
          <label class="check-label">
            <input type="checkbox" id="chkShuffleO" ${p.shuffleOptions ? 'checked' : ''} />
            <span>Đảo đáp án</span>
          </label>
        </div>
        <div class="filter-actions-group">
          ${p.shuffleQuestions ? `
            <button type="button" class="btn-outline" id="btnReshuffleQ" title="Trộn lại thứ tự câu hỏi">
              ${ICONS.shuffle} <span>Xáo lại</span>
            </button>
          ` : ''}
          ${!p.confirmReset ? `
            <button type="button" class="btn-outline" id="btnAskReset" title="Đặt lại tiến độ làm bài môn này">
              ${ICONS.reset} <span>Đặt lại</span>
            </button>
          ` : `
            <div class="reset-inline-group">
              <button type="button" class="btn btn-danger btn-sm" id="btnConfirmReset" style="padding:4px 10px;font-size:0.75rem;">
                Xóa hết?
              </button>
              <button type="button" class="btn-outline btn-sm" id="btnCancelReset" style="padding:4px 8px;font-size:0.75rem;">
                Hủy
              </button>
            </div>
          `}
        </div>
      </div>
    `;

    if (!currentQ) {
      html += `
        <div class="practice-card" style="text-align:center;padding:48px 24px;">
          <h3 style="margin-bottom:8px;font-size:1.1rem;">Không có câu hỏi nào phù hợp với bộ lọc hiện tại</h3>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:18px;">Hãy chuyển sang mục Tất cả hoặc đặt lại bộ lọc để tiếp tục ôn tập.</p>
          <button type="button" class="btn btn-primary" id="btnResetFilters">Xem tất cả câu hỏi</button>
        </div>
      `;
      root.innerHTML = html;
      bindPracticeEvents(root, filtered);
      return;
    }

    const answeredInfo = prog.answered[currentQ.id];
    const isAnswered = Boolean(answeredInfo);
    const isFlagged = prog.flaggedIds.includes(currentQ.id);
    const displayOptions = getDisplayOptions(currentQ);
    const isRevealed = Boolean(p.revealedIds[currentQ.id]) || (p.instantFeedback && isAnswered);

    html += `
      <div class="practice-card">
        <div class="card-meta">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge-subject">${sub.badge}</span>
            <span class="badge-topic">${currentQ.topicLabel}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="flag-btn ${isFlagged ? 'is-flagged' : ''}" data-action="toggleFlag" data-id="${currentQ.id}" title="Gắn cờ câu hỏi (Phím F)">
              ${isFlagged ? ICONS.flagFilled : ICONS.flag}
              <span>${isFlagged ? 'Đã gắn cờ' : 'Gắn cờ'}</span>
            </button>
          </div>
        </div>

        ${currentQ.humor ? `<div class="humor-callout">${currentQ.humor}</div>` : ''}

        <div class="question-title">${currentQ.question}</div>

        <div class="options-grid">
    `;

    displayOptions.forEach((opt, idx) => {
      let optClass = 'option-btn';
      let iconHtml = '';
      const isSelected = isAnswered && answeredInfo.selected === opt.key;

      if (isRevealed) {
        if (opt.key === currentQ.answer) {
          optClass += ' is-correct';
          iconHtml = `<span class="option-feedback-icon" style="color:var(--state-correct);">${ICONS.check}</span>`;
        } else if (isSelected) {
          optClass += ' is-wrong';
          iconHtml = `<span class="option-feedback-icon" style="color:var(--state-wrong);">${ICONS.cross}</span>`;
        }
      } else if (isSelected) {
        optClass += ' is-selected';
        iconHtml = `<span class="option-feedback-icon" style="color:var(--primary);"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg></span>`;
      }

      html += `
        <button type="button" class="${optClass}" data-action="selectOption" data-id="${currentQ.id}" data-key="${opt.key}">
          <span class="option-key">[${idx + 1}]</span>
          <span class="option-text">${opt.text}</span>
          ${iconHtml}
        </button>
      `;
    });

    html += `</div>`;

    // Explanation & Hint Card
    if (isRevealed) {
      html += `
        <div class="explanation-card">
          <div class="exp-header">
            ${ICONS.info}
            <span>GIẢI THÍCH CHI TIẾT & BẢN CHẤT LÝ THUYẾT:</span>
          </div>
          <div class="exp-content">${currentQ.explanation}</div>
          ${currentQ.hint ? `<div class="hint-badge">Gợi ý: ${currentQ.hint}</div>` : ''}
        </div>
      `;
    }

    // Bottom Navigation Bar
    html += `
        <div class="practice-bottom-bar">
          <button type="button" class="btn btn-secondary" id="btnPrevQ" ${p.currentIndex === 0 ? 'disabled' : ''}>
            ${ICONS.prev} <span>Câu trước</span>
          </button>
          
          <button type="button" class="btn btn-secondary" id="btnOpenNavModal">
            ${ICONS.grid} <span class="nav-counter">Câu ${p.currentIndex + 1} / ${filtered.length}</span>
          </button>

          ${!p.instantFeedback ? `
            <button type="button" class="btn btn-secondary" id="btnRevealAns">
              ${ICONS.eye} <span>${isRevealed ? 'Ẩn đáp án' : 'Xem đáp án'}</span>
            </button>
          ` : ''}

          <button type="button" class="btn btn-primary" id="btnNextQ" ${p.currentIndex === filtered.length - 1 ? 'disabled' : ''}>
            <span>Câu tiếp theo</span> ${ICONS.next}
          </button>
        </div>
      </div>
    `;

    root.innerHTML = html;
    bindPracticeEvents(root, filtered);
  }

  function bindPracticeEvents(root, filtered) {
    const p = state.practice;

    // Filter Buttons
    root.querySelectorAll('[data-prac-topic]').forEach((b) => {
      b.addEventListener('click', () => {
        p.topic = b.getAttribute('data-prac-topic');
        p.currentIndex = 0;
        render();
      });
    });

    root.querySelectorAll('[data-prac-smart]').forEach((b) => {
      b.addEventListener('click', () => {
        p.smart = b.getAttribute('data-prac-smart');
        p.currentIndex = 0;
        render();
      });
    });

    const btnReset = root.getElementById ? root.getElementById('btnResetFilters') : root.querySelector('#btnResetFilters');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        p.topic = 'all';
        p.smart = 'all';
        p.currentIndex = 0;
        render();
      });
    }

    // Flag toggle
    root.querySelectorAll('[data-action="toggleFlag"]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.getAttribute('data-id'));
        toggleFlag(id);
      });
    });

    // Option click
    root.querySelectorAll('[data-action="selectOption"]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.getAttribute('data-id'));
        const key = b.getAttribute('data-key');
        submitPracticeAnswer(id, key);
        render();
      });
    });

    // Navigation buttons
    const btnPrev = root.querySelector('#btnPrevQ');
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (p.currentIndex > 0) {
          p.currentIndex--;
          render();
        }
      });
    }

    const btnNext = root.querySelector('#btnNextQ');
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        if (p.currentIndex < filtered.length - 1) {
          p.currentIndex++;
          render();
        }
      });
    }

    const btnOpenNav = root.querySelector('#btnOpenNavModal');
    if (btnOpenNav) {
      btnOpenNav.addEventListener('click', () => {
        openNavModal(filtered, p.currentIndex, (chosenIdx) => {
          p.currentIndex = chosenIdx;
          render();
        });
      });
    }

    const btnRevealAns = root.querySelector('#btnRevealAns');
    if (btnRevealAns) {
      btnRevealAns.addEventListener('click', () => {
        const currentQ = filtered[p.currentIndex];
        if (currentQ) {
          p.revealedIds[currentQ.id] = !p.revealedIds[currentQ.id];
          render();
        }
      });
    }

    // Practice Toolbar: Instant Feedback, Shuffle Questions, Shuffle Options, Reset Progress
    const chkInstant = root.querySelector('#chkInstant');
    if (chkInstant) {
      chkInstant.addEventListener('change', (e) => {
        p.instantFeedback = e.target.checked;
        render();
      });
    }

    const chkShuffleQ = root.querySelector('#chkShuffleQ');
    if (chkShuffleQ) {
      chkShuffleQ.addEventListener('change', (e) => {
        p.shuffleQuestions = e.target.checked;
        if (p.shuffleQuestions) {
          reshuffleQuestions();
        } else {
          const sub = getActiveSubjectData();
          p.orderIds = sub.questions.map((q) => q.id);
          p.currentIndex = 0;
        }
        render();
      });
    }

    const chkShuffleO = root.querySelector('#chkShuffleO');
    if (chkShuffleO) {
      chkShuffleO.addEventListener('change', (e) => {
        p.shuffleOptions = e.target.checked;
        p.shuffledOptionsCache = {};
        render();
      });
    }

    const btnReshuffle = root.querySelector('#btnReshuffleQ');
    if (btnReshuffle) {
      btnReshuffle.addEventListener('click', () => {
        reshuffleQuestions();
        render();
      });
    }

    const btnAskReset = root.querySelector('#btnAskReset');
    if (btnAskReset) {
      btnAskReset.addEventListener('click', () => {
        p.confirmReset = true;
        render();
      });
    }

    const btnCancelReset = root.querySelector('#btnCancelReset');
    if (btnCancelReset) {
      btnCancelReset.addEventListener('click', () => {
        p.confirmReset = false;
        render();
      });
    }

    const btnConfirmReset = root.querySelector('#btnConfirmReset');
    if (btnConfirmReset) {
      btnConfirmReset.addEventListener('click', () => {
        resetCurrentSubjectProgress();
      });
    }
  }

  // ==========================================================================
  // EXAM MODE
  // ==========================================================================

  function startExam(subId, presetId) {
    const sub = DATA[subId || state.activeSubject];
    if (!sub || !sub.questions) return;

    const preset = sub.presets.find((pr) => pr.id === presetId) || sub.presets[1] || { count: 10, minutes: 10 };
    let items = [...sub.questions];

    // Shuffle if needed
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    items = items.slice(0, preset.count);

    state.mode = 'exam';
    state.exam.phase = 'testing';
    state.exam.presetId = presetId;
    state.exam.items = items;
    state.exam.answers = {};
    state.exam.flagged = {};
    state.exam.currentIndex = 0;
    state.exam.totalSeconds = preset.minutes * 60;
    state.exam.secondsLeft = preset.minutes * 60;
    state.exam.savedWrongNotice = false;

    if (state.exam.timerId) clearInterval(state.exam.timerId);
    state.exam.timerId = setInterval(() => {
      state.exam.secondsLeft--;
      updateExamTimerDisplay();
      if (state.exam.secondsLeft <= 0) {
        clearInterval(state.exam.timerId);
        state.exam.timerId = null;
        submitExam();
      }
    }, 1000);

    render();
  }

  function updateExamTimerDisplay() {
    const el = document.getElementById('examTimerDisplay');
    if (!el) return;
    const m = Math.floor(state.exam.secondsLeft / 60);
    const s = state.exam.secondsLeft % 60;
    el.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    el.parentElement.classList.toggle('is-warning', state.exam.secondsLeft < 60);
  }

  function selectExamAnswer(questionId, key) {
    state.exam.answers[questionId] = key;
    render();
  }

  function toggleExamFlag(questionId) {
    state.exam.flagged[questionId] = !state.exam.flagged[questionId];
    render();
  }

  function submitExam() {
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
    state.exam.phase = 'result';

    let correctCount = 0;
    const wrongIds = [];
    state.exam.items.forEach((item) => {
      const userAns = state.exam.answers[item.id];
      if (userAns === item.answer) {
        correctCount++;
      } else {
        wrongIds.push(item.id);
      }
    });

    state.exam.resultScore = correctCount;
    state.exam.wrongIds = wrongIds;
    render();

    return {
      phase: state.exam.phase,
      score: correctCount,
      total: state.exam.items.length,
      wrongIds: wrongIds
    };
  }

  function saveExamWrongToPractice() {
    if (!state.exam.wrongIds || !state.exam.wrongIds.length) return;
    const prog = state.progress[state.activeSubject];
    const merged = new Set([...prog.wrongIds, ...state.exam.wrongIds]);
    prog.wrongIds = Array.from(merged);
    saveProgress();
    state.exam.savedWrongNotice = true;
    render();
  }

  function renderExam(root) {
    const sub = getActiveSubjectData();
    const ex = state.exam;

    // Phase 1: Setup
    if (ex.phase === 'setup') {
      let presetsHtml = '';
      sub.presets.forEach((pr) => {
        const isAct = ex.presetId === pr.id;
        presetsHtml += `
          <div class="preset-card ${isAct ? 'is-active' : ''}" data-preset="${pr.id}">
            <div class="preset-title">${pr.title}</div>
            <div class="preset-meta">Thời gian: ${pr.minutes} phút • Số lượng: ${pr.count} câu</div>
            <div class="preset-desc">${pr.desc}</div>
          </div>
        `;
      });

      root.innerHTML = `
        <div class="exam-setup-box">
          <div class="exam-subject-badge">
            <span>Môn thi: ${sub.name}</span>
          </div>
          <h2 class="exam-setup-title">Sẵn Sàng Cho Bài Thi Thử</h2>
          <p class="exam-setup-desc">Bài thi mô phỏng áp lực phòng thi thực tế với đồng hồ đếm ngược và chấm điểm chuẩn xác ngay khi nộp bài.</p>
          
          <div class="preset-cards">
            ${presetsHtml}
          </div>

          <button type="button" class="btn btn-primary" id="btnStartExam" style="padding:12px 32px;font-size:1rem;">
            Bắt đầu làm bài thi
          </button>
        </div>
      `;

      root.querySelectorAll('.preset-card').forEach((c) => {
        c.addEventListener('click', () => {
          ex.presetId = c.getAttribute('data-preset');
          render();
        });
      });

      const btnStart = root.querySelector('#btnStartExam');
      if (btnStart) {
        btnStart.addEventListener('click', () => {
          startExam(state.activeSubject, ex.presetId);
        });
      }
      return;
    }

    // Phase 2: Testing
    if (ex.phase === 'testing') {
      const items = ex.items;
      const currentItem = items[ex.currentIndex];
      const isFlagged = Boolean(ex.flagged[currentItem.id]);
      const currentAnswer = ex.answers[currentItem.id];

      const m = Math.floor(ex.secondsLeft / 60);
      const s = ex.secondsLeft % 60;
      const timerStr = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

      let optionsHtml = '';
      currentItem.options.forEach((opt, idx) => {
        const isSel = currentAnswer === opt.key;
        optionsHtml += `
          <button type="button" class="option-btn ${isSel ? 'is-selected' : ''}" data-action="examOption" data-key="${opt.key}">
            <span class="option-key">[${idx + 1}]</span>
            <span class="option-text">${opt.text}</span>
          </button>
        `;
      });

      root.innerHTML = `
        <div class="exam-timer-bar">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="badge-subject">${sub.badge} THI THỬ</span>
            <span style="font-size:0.88rem;font-weight:600;">Câu ${ex.currentIndex + 1} / ${items.length}</span>
          </div>
          <div class="timer-box">
            ${ICONS.clock}
            <span id="examTimerDisplay">${timerStr}</span>
          </div>
          <div>
            <button type="button" class="btn btn-danger" id="btnSubmitExamEarly" style="padding:5px 12px;font-size:0.8rem;">
              Nộp bài thi
            </button>
          </div>
        </div>

        <div class="practice-card">
          <div class="card-meta">
            <span class="badge-topic">${currentItem.topicLabel}</span>
            <button type="button" class="flag-btn ${isFlagged ? 'is-flagged' : ''}" id="btnExamFlag">
              ${isFlagged ? ICONS.flagFilled : ICONS.flag}
              <span>${isFlagged ? 'Đã gắn cờ' : 'Gắn cờ câu hỏi'}</span>
            </button>
          </div>

          <div class="question-title">${currentItem.question}</div>
          <div class="options-grid">${optionsHtml}</div>

          <div class="practice-bottom-bar">
            <button type="button" class="btn btn-secondary" id="btnExamPrev" ${ex.currentIndex === 0 ? 'disabled' : ''}>
              ${ICONS.prev} <span>Câu trước</span>
            </button>

            <button type="button" class="btn btn-secondary" id="btnExamOpenNav">
              ${ICONS.grid} <span>Bản đồ (${Object.keys(ex.answers).length}/${items.length})</span>
            </button>

            ${ex.currentIndex === items.length - 1 ? 
              `<button type="button" class="btn btn-primary" id="btnExamFinish">Nộp bài thi</button>` : 
              `<button type="button" class="btn btn-primary" id="btnExamNext"><span>Câu tiếp</span> ${ICONS.next}</button>`
            }
          </div>
        </div>
      `;

      root.querySelectorAll('[data-action="examOption"]').forEach((b) => {
        b.addEventListener('click', () => {
          selectExamAnswer(currentItem.id, b.getAttribute('data-key'));
        });
      });

      const btnFlag = root.querySelector('#btnExamFlag');
      if (btnFlag) btnFlag.addEventListener('click', () => toggleExamFlag(currentItem.id));

      const btnPrev = root.querySelector('#btnExamPrev');
      if (btnPrev) btnPrev.addEventListener('click', () => { if (ex.currentIndex > 0) { ex.currentIndex--; render(); } });

      const btnNext = root.querySelector('#btnExamNext');
      if (btnNext) btnNext.addEventListener('click', () => { if (ex.currentIndex < items.length - 1) { ex.currentIndex++; render(); } });

      const btnFinish = root.querySelector('#btnExamFinish');
      if (btnFinish) btnFinish.addEventListener('click', () => submitExam());

      const btnEarly = root.querySelector('#btnSubmitExamEarly');
      if (btnEarly) btnEarly.addEventListener('click', () => submitExam());

      const btnNav = root.querySelector('#btnExamOpenNav');
      if (btnNav) {
        btnNav.addEventListener('click', () => {
          openExamNavModal(items, ex.currentIndex, ex.answers, ex.flagged, (chosenIdx) => {
            ex.currentIndex = chosenIdx;
            render();
          });
        });
      }
      return;
    }

    // Phase 3: Result Breakdown
    if (ex.phase === 'result') {
      const items = ex.items;
      const score = ex.resultScore;
      const total = items.length;
      const pct = Math.round((score / total) * 100);

      let breakdownHtml = '';
      items.forEach((item, idx) => {
        const userAns = ex.answers[item.id];
        const isCor = userAns === item.answer;

        breakdownHtml += `
          <div class="bank-card" style="border-left:4px solid ${isCor ? 'var(--state-correct)' : 'var(--state-wrong)'}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-weight:700;font-size:0.9rem;">Câu ${idx + 1}: ${isCor ? '<span style="color:var(--state-correct)">CHÍNH XÁC</span>' : '<span style="color:var(--state-wrong)">CHƯA ĐÚNG</span>'}</span>
              <span class="badge-topic">${item.topicLabel}</span>
            </div>
            <div style="font-size:0.95rem;margin-bottom:12px;">${item.question}</div>
            <div style="font-size:0.85rem;margin-bottom:8px;">
              <strong>Đáp án bạn chọn:</strong> ${userAns ? userAns : '(Chưa chọn)'} • 
              <strong style="color:var(--state-correct)">Đáp án chuẩn:</strong> ${item.answer}
            </div>
            <div class="explanation-card" style="margin-top:8px;">
              <div class="exp-header">${ICONS.info} <span>GIẢI THÍCH:</span></div>
              <div class="exp-content">${item.explanation}</div>
            </div>
          </div>
        `;
      });

      root.innerHTML = `
        <div class="exam-result-card">
          <div class="result-score-circle">
            <span class="score-num">${score}</span>
            <span class="score-total">/ ${total} ĐIỂM</span>
          </div>
          <h2 style="font-size:1.3rem;margin-bottom:6px;">Kết Quả Bài Thi — ${sub.name}</h2>
          <p style="color:var(--text-secondary);font-size:0.9rem;">Đạt tỷ lệ ${pct}% câu trả lời chính xác.</p>

          <div class="result-stats-grid">
            <div class="stat-item">
              <div class="stat-val" style="color:var(--state-correct);">${score}</div>
              <div class="stat-lbl">Số câu đúng</div>
            </div>
            <div class="stat-item">
              <div class="stat-val" style="color:var(--state-wrong);">${ex.wrongIds.length}</div>
              <div class="stat-lbl">Số câu sai/bỏ qua</div>
            </div>
            <div class="stat-item">
              <div class="stat-val" style="color:var(--primary);">${pct}%</div>
              <div class="stat-lbl">Tỷ lệ chính xác</div>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px;">
            <button type="button" class="btn btn-primary" id="btnRestartExam">Thi lại bài khác</button>
            ${ex.wrongIds.length > 0 ? `
              <button type="button" class="btn btn-secondary" id="btnSaveWrongToPractice" ${ex.savedWrongNotice ? 'disabled' : ''}>
                ${ex.savedWrongNotice ? '✓ Đã lưu câu sai vào ôn tập' : '📥 Lưu câu sai vào danh sách ôn tập'}
              </button>
            ` : ''}
          </div>
        </div>

        <h3 style="font-size:1.1rem;margin-bottom:14px;">Chi Tiết Từng Câu Hỏi & Lời Giải:</h3>
        <div class="bank-list">${breakdownHtml}</div>
      `;

      const btnRestart = root.querySelector('#btnRestartExam');
      if (btnRestart) {
        btnRestart.addEventListener('click', () => {
          ex.phase = 'setup';
          render();
        });
      }

      const btnSaveWrong = root.querySelector('#btnSaveWrongToPractice');
      if (btnSaveWrong) {
        btnSaveWrong.addEventListener('click', () => saveExamWrongToPractice());
      }
    }
  }

  // ==========================================================================
  // QUESTION BANK & SEARCH MODE
  // ==========================================================================

  function removeVietnameseTones(str) {
    if (!str) return '';
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function getBankQuestions(scope, query) {
    let pool = [];
    if (scope === 'all') {
      const hdhQs = (DATA.hdh && DATA.hdh.questions) || [];
      const ktmtQs = (DATA.ktmt && DATA.ktmt.questions) || [];
      pool = [...hdhQs, ...ktmtQs];
    } else {
      const s = DATA[scope] || DATA.hdh;
      pool = (s && s.questions) ? [...s.questions] : [];
    }

    if (!query || !query.trim()) return pool;
    const cleanQ = removeVietnameseTones(query.trim());

    return pool.filter((q) => {
      const textMatch = removeVietnameseTones(q.question).includes(cleanQ);
      const expMatch = removeVietnameseTones(q.explanation).includes(cleanQ);
      const topicMatch = removeVietnameseTones(q.topicLabel).includes(cleanQ);
      const optMatch = q.options.some((o) => removeVietnameseTones(o.text).includes(cleanQ));
      return textMatch || expMatch || topicMatch || optMatch;
    });
  }

  function renderBank(root) {
    const b = state.bank;
    const questions = getBankQuestions(b.scope, b.query);

    let listHtml = '';
    if (questions.length === 0) {
      listHtml = `
        <div class="practice-card" style="text-align:center;padding:48px 24px;">
          <h3 style="margin-bottom:8px;">Không tìm thấy câu hỏi nào phù hợp với từ khóa "${b.query}"</h3>
          <p style="color:var(--text-secondary);font-size:0.9rem;">Thử tìm theo từ khóa khác hoặc chuyển phạm vi môn học.</p>
        </div>
      `;
    } else {
      questions.forEach((q, idx) => {
        const isRevealed = b.showAllAnswers || Boolean(b.revealedSingle[q.id]);
        const subInfo = DATA[q.subject] || {};

        let optionsHtml = '';
        q.options.forEach((opt) => {
          const isCorrect = opt.key === q.answer;
          optionsHtml += `
            <div style="margin-bottom:4px;display:flex;gap:8px;font-size:0.9rem;${isRevealed && isCorrect ? 'color:var(--state-correct);font-weight:600;' : ''}">
              <span style="font-family:var(--font-mono)">[${opt.key}]</span>
              <span>${opt.text}</span>
              ${isRevealed && isCorrect ? '✓' : ''}
            </div>
          `;
        });

        listHtml += `
          <div class="bank-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="badge-subject">${subInfo.badge || q.subject.toUpperCase()}</span>
                <span class="badge-topic">${q.topicLabel}</span>
              </div>
              <button type="button" class="btn btn-secondary" data-action="toggleSingleBankAns" data-id="${q.id}" style="padding:3px 10px;font-size:0.75rem;">
                ${isRevealed ? 'Ẩn đáp án' : 'Hiện đáp án'}
              </button>
            </div>

            <div style="font-size:0.98rem;font-weight:600;margin-bottom:12px;line-height:1.5;">
              Câu ${idx + 1}. ${q.question}
            </div>

            <div style="margin-bottom:12px;">${optionsHtml}</div>

            ${isRevealed ? `
              <div class="bank-answer-box">
                <div style="font-weight:700;margin-bottom:4px;color:var(--state-correct);">Đáp án chuẩn: [${q.answer}]</div>
                <div style="line-height:1.5;">${q.explanation}</div>
                ${q.hint ? `<div style="margin-top:6px;font-size:0.8rem;color:var(--text-secondary);">Gợi ý: ${q.hint}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      });
    }

    root.innerHTML = `
      <div class="subnav-bar">
        <div class="pill-group" aria-label="Phạm vi tra cứu">
          <button type="button" class="pill-btn ${b.scope === 'all' ? 'is-active' : ''}" data-bank-scope="all">Tất cả 20 câu</button>
          <button type="button" class="pill-btn ${b.scope === 'hdh' ? 'is-active' : ''}" data-bank-scope="hdh">HĐH (10 câu)</button>
          <button type="button" class="pill-btn ${b.scope === 'ktmt' ? 'is-active' : ''}" data-bank-scope="ktmt">KTMT (10 câu)</button>
        </div>

        <div style="display:flex;align-items:center;gap:10px;">
          <button type="button" class="btn-toggle ${b.showAllAnswers ? 'is-active' : ''}" id="btnToggleAllBankAns">
            ${ICONS.eye} <span>${b.showAllAnswers ? 'Đang hiện tất cả đáp án' : 'Đang ẩn đáp án (Flashcard)'}</span>
          </button>
        </div>
      </div>

      <div class="bank-search-bar">
        ${ICONS.search}
        <input type="text" class="bank-search-input" id="bankSearchInput" placeholder="Tìm kiếm theo từ khóa, chuyên đề hoặc câu hỏi..." value="${b.query}" />
      </div>

      <div class="bank-list">${listHtml}</div>
    `;

    // Event bindings for Bank
    root.querySelectorAll('[data-bank-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        b.scope = btn.getAttribute('data-bank-scope');
        render();
      });
    });

    const searchInput = root.querySelector('#bankSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        b.query = e.target.value;
        // Efficient re-render without full redraw loop
        const container = root.querySelector('.bank-list');
        if (container) {
          const qs = getBankQuestions(b.scope, b.query);
          // Simple fast refresh
          render();
          const freshInput = root.querySelector('#bankSearchInput');
          if (freshInput) {
            freshInput.focus();
            freshInput.selectionStart = freshInput.selectionEnd = freshInput.value.length;
          }
        }
      });
    }

    const btnToggleAll = root.querySelector('#btnToggleAllBankAns');
    if (btnToggleAll) {
      btnToggleAll.addEventListener('click', () => {
        b.showAllAnswers = !b.showAllAnswers;
        render();
      });
    }

    root.querySelectorAll('[data-action="toggleSingleBankAns"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-id'));
        b.revealedSingle[id] = !b.revealedSingle[id];
        render();
      });
    });
  }

  // ==========================================================================
  // MODALS (NAVIGATOR SHEET & CONFIRMATION)
  // ==========================================================================

  function openNavModal(items, currentIdx, onSelect) {
    const modal = document.getElementById('navModal');
    const body = document.getElementById('navModalBody');
    if (!modal || !body) return;

    const prog = state.progress[state.activeSubject];
    let gridHtml = '<div class="nav-grid">';

    items.forEach((item, idx) => {
      let cls = 'nav-grid-btn';
      if (idx === currentIdx) cls += ' is-current';
      if (prog.answered[item.id]) {
        cls += prog.answered[item.id].isCorrect ? ' is-answered' : ' is-wrong';
      }
      if (prog.flaggedIds.includes(item.id)) cls += ' is-flagged';

      gridHtml += `<button type="button" class="${cls}" data-nav-idx="${idx}">${idx + 1}</button>`;
    });
    gridHtml += '</div>';

    body.innerHTML = gridHtml;
    modal.classList.remove('hidden');

    body.querySelectorAll('[data-nav-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const chosen = Number(b.getAttribute('data-nav-idx'));
        modal.classList.add('hidden');
        onSelect(chosen);
      });
    });
  }

  function openExamNavModal(items, currentIdx, answers, flagged, onSelect) {
    const modal = document.getElementById('navModal');
    const body = document.getElementById('navModalBody');
    if (!modal || !body) return;

    let gridHtml = '<div class="nav-grid">';
    items.forEach((item, idx) => {
      let cls = 'nav-grid-btn';
      if (idx === currentIdx) cls += ' is-current';
      if (answers[item.id]) cls += ' is-answered';
      if (flagged[item.id]) cls += ' is-flagged';

      gridHtml += `<button type="button" class="${cls}" data-nav-idx="${idx}">${idx + 1}</button>`;
    });
    gridHtml += '</div>';

    body.innerHTML = gridHtml;
    modal.classList.remove('hidden');

    body.querySelectorAll('[data-nav-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const chosen = Number(b.getAttribute('data-nav-idx'));
        modal.classList.add('hidden');
        onSelect(chosen);
      });
    });
  }

  // ==========================================================================
  // MAIN RENDER ROUTER
  // ==========================================================================

  function render() {
    const root = document.getElementById('appRoot');
    if (!root) return;

    if (state.mode === 'practice') renderPractice(root);
    else if (state.mode === 'exam') renderExam(root);
    else if (state.mode === 'bank') renderBank(root);

    updateMasteryPill();
  }

  // ==========================================================================
  // INITIALIZATION & KEYBOARD SHORTCUTS
  // ==========================================================================

  function init() {
    applyTheme();
    updateMasteryPill();

    // Subject switcher buttons
    const btnHdh = document.getElementById('subjectHdhBtn');
    if (btnHdh) btnHdh.addEventListener('click', () => setSubject('hdh'));

    const btnKtmt = document.getElementById('subjectKtmtBtn');
    if (btnKtmt) btnKtmt.addEventListener('click', () => setSubject('ktmt'));

    // Mode tabs
    const tabPrac = document.getElementById('tabPractice');
    if (tabPrac) tabPrac.addEventListener('click', () => setMode('practice'));

    const tabEx = document.getElementById('tabExam');
    if (tabEx) tabEx.addEventListener('click', () => setMode('exam'));

    const tabBk = document.getElementById('tabBank');
    if (tabBk) tabBk.addEventListener('click', () => setMode('bank'));

    // Theme toggle
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', () => toggleTheme());

    // Confirm Modal
    const btnCancel = document.getElementById('confirmModalCancelBtn');
    if (btnCancel) btnCancel.addEventListener('click', () => dismissConfirmModal());

    const btnAction = document.getElementById('confirmModalActionBtn');
    if (btnAction) btnAction.addEventListener('click', () => executeConfirmModalAction());

    const closeNav = document.getElementById('closeNavModal');
    if (closeNav) {
      closeNav.addEventListener('click', () => {
        const modal = document.getElementById('navModal');
        if (modal) modal.classList.add('hidden');
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const activeTag = (document.activeElement && document.activeElement.tagName) || '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      const key = e.key;

      // 1-4 Option selection
      if (['1', '2', '3', '4'].includes(key)) {
        const idx = Number(key) - 1;
        if (state.mode === 'practice') {
          const filtered = getPracticeFilteredQuestions();
          const currentQ = filtered[state.practice.currentIndex];
          if (currentQ) {
            const opts = getDisplayOptions(currentQ);
            if (opts[idx]) submitPracticeAnswer(currentQ.id, opts[idx].key);
            render();
          }
        } else if (state.mode === 'exam' && state.exam.phase === 'testing') {
          const currentItem = state.exam.items[state.exam.currentIndex];
          if (currentItem && currentItem.options[idx]) {
            selectExamAnswer(currentItem.id, currentItem.options[idx].key);
          }
        }
      }

      // Arrows for Next/Prev
      if (key === 'ArrowLeft') {
        if (state.mode === 'practice' && state.practice.currentIndex > 0) {
          state.practice.currentIndex--;
          render();
        } else if (state.mode === 'exam' && state.exam.phase === 'testing' && state.exam.currentIndex > 0) {
          state.exam.currentIndex--;
          render();
        }
      }
      if (key === 'ArrowRight') {
        if (state.mode === 'practice') {
          const filtered = getPracticeFilteredQuestions();
          if (state.practice.currentIndex < filtered.length - 1) {
            state.practice.currentIndex++;
            render();
          }
        } else if (state.mode === 'exam' && state.exam.phase === 'testing') {
          if (state.exam.currentIndex < state.exam.items.length - 1) {
            state.exam.currentIndex++;
            render();
          }
        }
      }

      // 'f' or 'F' for flag
      if (key === 'f' || key === 'F') {
        if (state.mode === 'practice') {
          const filtered = getPracticeFilteredQuestions();
          const currentQ = filtered[state.practice.currentIndex];
          if (currentQ) toggleFlag(currentQ.id);
        } else if (state.mode === 'exam' && state.exam.phase === 'testing') {
          const currentItem = state.exam.items[state.exam.currentIndex];
          if (currentItem) toggleExamFlag(currentItem.id);
        }
      }
    });

    render();
  }

  // Self-boot if in browser
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  // Public Interface for Testing & Interop
  window.QUIZ_APP = {
    state,
    setSubject,
    getActiveSubject: getActiveSubjectData,
    submitPracticeAnswer,
    getMasteryCount,
    canSwitchNavigation,
    startExam,
    selectExamAnswer,
    toggleExamFlag,
    submitExam,
    getBankQuestions,
    reshuffleQuestions,
    resetCurrentSubjectProgress,
    render
  };
})();
