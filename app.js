// Application Controller — 30-Day SWE/AI Roadmap Web App

// Global State
let userState = {
  progress: {} // Keys: 'day-1', 'day-2', etc. Value: { theory: false, dsa: false, capstone: false, quiz: 0 }
};

// Initialize State from LocalStorage
function initStorage() {
  const stored = localStorage.getItem('aroadmap_progress');
  if (stored) {
    try {
      userState = JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing localStorage, resetting...", e);
      resetState();
    }
  } else {
    resetState();
  }
}

function saveState() {
  localStorage.setItem('aroadmap_progress', JSON.stringify(userState));
  updateProgressUI();
}

function resetState() {
  userState = { progress: {} };
  for (let d = 1; d <= 30; d++) {
    userState.progress[`day-${d}`] = {
      theory: false,
      dsa: false,
      capstone: false,
      quiz: 0 // Score from 0 to 3
    };
  }
  saveState();
  showToast("Progress reset successfully", "success");
}

// Router System
let currentView = 'dashboard';
let currentDayNum = 1;
let currentGuideId = 1;
let currentRefTab = 'dsa';

function navigateTo(view, params = {}) {
  // Hide all panels
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  
  currentView = view;
  
  if (view === 'dashboard') {
    document.getElementById('view-dashboard').classList.add('active');
    document.querySelector('.nav-btn[data-view="dashboard"]').classList.add('active');
    renderDashboardWeeks();
  } else if (view === 'day') {
    currentDayNum = params.day || currentDayNum;
    document.getElementById('view-day').classList.add('active');
    renderDayDetails(currentDayNum);
    // Expand corresponding week group in sidebar
    const weekNum = Math.ceil(currentDayNum / 7);
    const weekGroup = document.querySelector(`.week-group[data-week="${weekNum}"]`);
    if (weekGroup && !weekGroup.classList.contains('expanded')) {
      weekGroup.classList.add('expanded');
    }
    // Highlight sidebar active day
    document.querySelectorAll('.day-link').forEach(link => {
      link.classList.remove('active');
      if (parseInt(link.dataset.day) === currentDayNum) {
        link.classList.add('active');
      }
    });
  } else if (view === 'guides') {
    document.getElementById('view-guides').classList.add('active');
    document.querySelector('.nav-btn[data-view="guides"]').classList.add('active');
    currentGuideId = params.guideId || currentGuideId;
    renderGuideDetails(currentGuideId);
  } else if (view === 'references') {
    document.getElementById('view-references').classList.add('active');
    document.querySelector('.nav-btn[data-view="references"]').classList.add('active');
    renderReferences();
  } else if (view === 'milestones') {
    document.getElementById('view-milestones').classList.add('active');
    document.querySelector('.nav-btn[data-view="milestones"]').classList.add('active');
    renderMilestones();
  }
  
  // Close sidebar on mobile after navigation
  document.getElementById('sidebar').classList.remove('active');
  
  // Scroll to top
  document.querySelector('.view-wrapper').scrollTop = 0;
}

// Progress Calculations
function getProgressMetrics() {
  let totalFlags = 30 * 4; // 120 flags
  let completedFlags = 0;
  
  let catTheory = 0;
  let catDsa = 0;
  let catCapstone = 0;
  let catQuiz = 0;
  
  let completedDays = 0;
  let quizScores = [];
  
  for (let d = 1; d <= 30; d++) {
    const dayProg = userState.progress[`day-${d}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
    
    if (dayProg.theory) { completedFlags++; catTheory++; }
    if (dayProg.dsa) { completedFlags++; catDsa++; }
    if (dayProg.capstone) { completedFlags++; catCapstone++; }
    
    // Quiz counts as complete if user passed with 2 or more correct
    const quizComplete = dayProg.quiz >= 2;
    if (quizComplete) {
      completedFlags++;
      catQuiz++;
    }
    
    if (dayProg.quiz > 0) {
      quizScores.push(dayProg.quiz);
    }
    
    if (dayProg.theory && dayProg.dsa && dayProg.capstone && quizComplete) {
      completedDays++;
    }
  }
  
  const avgQuiz = quizScores.length > 0 
    ? Math.round((quizScores.reduce((a, b) => a + b, 0) / (quizScores.length * 3)) * 100)
    : 0;
    
  return {
    percent: Math.round((completedFlags / totalFlags) * 100),
    totalCount: completedFlags,
    completedDays,
    avgQuiz,
    theory: Math.round((catTheory / 30) * 100),
    theoryCount: catTheory,
    dsa: Math.round((catDsa / 30) * 100),
    dsaCount: catDsa,
    capstone: Math.round((catCapstone / 30) * 100),
    capstoneCount: catCapstone,
    quiz: Math.round((catQuiz / 30) * 100),
    quizCount: catQuiz
  };
}

function updateProgressUI() {
  const metrics = getProgressMetrics();
  
  // Update sidebar radial progress
  const circle = document.getElementById('global-progress-circle');
  if (circle) {
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (metrics.percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }
  
  const progressText = document.getElementById('global-progress-text');
  if (progressText) progressText.innerText = `${metrics.percent}%`;
  
  const statsText = document.getElementById('global-progress-stats');
  if (statsText) statsText.innerText = `${metrics.totalCount} of 120 completed`;
  
  // Dashboard Hero stats
  const heroDays = document.getElementById('stat-completed-days');
  if (heroDays) heroDays.innerText = `${metrics.completedDays}/30`;
  
  const heroQuiz = document.getElementById('stat-quiz-avg');
  if (heroQuiz) heroQuiz.innerText = `${metrics.avgQuiz}%`;
  
  // Dashboard categories stats
  const categories = ['theory', 'dsa', 'capstone', 'quiz'];
  categories.forEach(cat => {
    const bar = document.getElementById(`cat-bar-${cat}`);
    if (bar) bar.style.width = `${metrics[cat]}%`;
    
    const pct = document.getElementById(`cat-percent-${cat}`);
    if (pct) pct.innerText = `${metrics[cat]}%`;
    
    const text = document.getElementById(`cat-stats-${cat}`);
    if (text) text.innerText = `${metrics[`${cat}Count`]} of 30 complete`;
  });
  
  // Update day checkboxes inside sidebar
  for (let d = 1; d <= 30; d++) {
    const dayLink = document.querySelector(`.day-link[data-day="${d}"]`);
    if (dayLink) {
      const dayProg = userState.progress[`day-${d}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
      const isCompleted = dayProg.theory && dayProg.dsa && dayProg.capstone && (dayProg.quiz >= 2);
      if (isCompleted) {
        dayLink.classList.add('completed');
      } else {
        dayLink.classList.remove('completed');
      }
    }
  }
}

// Render Sidebar Calendar Accordion
function renderSidebarCalendar() {
  const container = document.getElementById('calendar-accordion');
  if (!container) return;
  
  container.innerHTML = '';
  
  const weeks = [
    { num: 1, name: "Week 1: Foundations" },
    { num: 2, name: "Week 2: Core DSA & SQL" },
    { num: 3, name: "Week 3: System & DB Design" },
    { num: 4, name: "Week 4: Cloud & AI Systems" }
  ];
  
  weeks.forEach(week => {
    const group = document.createElement('div');
    group.className = 'week-group';
    group.dataset.week = week.num;
    if (week.num === 1) group.classList.add('expanded'); // expand week 1 by default
    
    const header = document.createElement('button');
    header.className = 'week-header';
    header.innerHTML = `
      <span>${week.name}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
    `;
    
    header.addEventListener('click', () => {
      // Toggle expansion
      const isExpanded = group.classList.contains('expanded');
      document.querySelectorAll('.week-group').forEach(wg => wg.classList.remove('expanded'));
      if (!isExpanded) {
        group.classList.add('expanded');
      }
    });
    
    const daysContainer = document.createElement('div');
    daysContainer.className = 'week-days';
    
    const startDay = (week.num - 1) * 7 + 1;
    const endDay = Math.min(week.num * 7, 30);
    
    for (let d = startDay; d <= endDay; d++) {
      const lesson = ROADMAP_DATA.curriculum[d - 1];
      if (!lesson) continue;
      
      const link = document.createElement('button');
      link.className = 'day-link';
      link.dataset.day = d;
      link.innerHTML = `
        <div class="day-link-left">
          <div class="day-checkbox">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <span>Day ${d}</span>
        </div>
        <span class="day-num-badge">${lesson.phase}</span>
      `;
      
      link.addEventListener('click', () => {
        navigateTo('day', { day: d });
      });
      
      daysContainer.appendChild(link);
    }
    
    group.appendChild(header);
    group.appendChild(daysContainer);
    container.appendChild(group);
  });
}

// Render Dashboard Weeks Cards
function renderDashboardWeeks() {
  const container = document.getElementById('dashboard-weeks-grid');
  if (!container) return;
  
  container.innerHTML = '';
  
  const weeks = [
    { num: 1, name: "Week 1: DSA Foundations & Capstone Setup" },
    { num: 2, name: "Week 2: Advanced Data Structures & SQL Mastery" },
    { num: 3, name: "Week 3: Relational DB Design & Backend Integrations" },
    { num: 4, name: "Week 4: Cloud Engineering, Kubernetes, and AI RAG Systems" }
  ];
  
  weeks.forEach(week => {
    const card = document.createElement('div');
    card.className = 'week-card';
    
    card.innerHTML = `
      <div class="week-card-header">
        <h3>${week.name}</h3>
        <span class="week-badge">Week ${week.num}</span>
      </div>
      <div class="days-row" id="dash-days-row-${week.num}"></div>
    `;
    
    container.appendChild(card);
    
    const row = document.getElementById(`dash-days-row-${week.num}`);
    const startDay = (week.num - 1) * 7 + 1;
    const endDay = Math.min(week.num * 7, 30);
    
    for (let d = startDay; d <= endDay; d++) {
      const lesson = ROADMAP_DATA.curriculum[d - 1];
      if (!lesson) continue;
      
      const box = document.createElement('div');
      box.className = 'day-box';
      box.dataset.day = d;
      
      const dayProg = userState.progress[`day-${d}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
      const isCompleted = dayProg.theory && dayProg.dsa && dayProg.capstone && (dayProg.quiz >= 2);
      
      if (isCompleted) {
        box.classList.add('completed');
      }
      
      box.innerHTML = `
        <span class="day-box-num">Day ${d}</span>
        <span class="day-box-topic">${lesson.topic}</span>
      `;
      
      box.addEventListener('click', () => {
        navigateTo('day', { day: d });
      });
      
      row.appendChild(box);
    }
  });
}

// Render Day Details View
function renderDayDetails(dayNum) {
  const lesson = ROADMAP_DATA.curriculum[dayNum - 1];
  if (!lesson) return;
  
  // Set headers
  document.getElementById('day-phase').innerText = lesson.phase;
  document.getElementById('day-title').innerText = `Day ${lesson.day}: ${lesson.topic}`;
  
  // Set objectives
  const objList = document.getElementById('day-objectives-list');
  objList.innerHTML = '';
  lesson.objectives.forEach(obj => {
    const li = document.createElement('li');
    li.innerText = obj;
    objList.appendChild(li);
  });
  
  // Set theory text
  document.getElementById('day-theory-text').innerHTML = formatMarkdown(lesson.theory);
  
  // Set code block
  const codeBlock = document.getElementById('day-code-block');
  codeBlock.className = `language-${lesson.code.language}`;
  codeBlock.innerText = lesson.code.content;
  document.getElementById('code-lang-label').innerText = lesson.code.language;
  
  // Set DSA problems
  const dsaList = document.getElementById('day-dsa-list');
  dsaList.innerHTML = '';
  lesson.dsaPractice.forEach(prob => {
    const li = document.createElement('li');
    li.innerHTML = `
      <a href="${getLeetCodeUrl(prob)}" target="_blank" rel="noopener noreferrer" class="dsa-item dsa-practice-trigger" data-problem="${prob}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <span>${prob}</span>
      </a>
    `;
    dsaList.appendChild(li);
  });
  
  // Set Capstone description
  document.getElementById('day-capstone-text').innerHTML = formatMarkdown(lesson.capstone);
  
  // Sync individual flags
  const progressState = userState.progress[`day-${dayNum}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
  
  document.getElementById('checkbox-theory').checked = progressState.theory;
  document.getElementById('checkbox-dsa').checked = progressState.dsa;
  document.getElementById('checkbox-capstone').checked = progressState.capstone;
  
  // Check if all 4 categories are completed to check the header global checkbox
  const isGlobalComplete = progressState.theory && progressState.dsa && progressState.capstone && (progressState.quiz >= 2);
  document.getElementById('day-global-checkbox').checked = isGlobalComplete;
  
  // Render Quiz
  renderQuiz(dayNum);
  
  // Reset tabs to Theory
  switchTab('theory');
}

// Tabs Switching
function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tab === tabId) btn.classList.add('active');
  });
  
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
    if (content.id === `tab-${tabId}`) content.classList.add('active');
  });
}

// Copy Code Helper
function setupCodeCopy() {
  const btn = document.getElementById('copy-code-btn');
  if (!btn) return;
  
  btn.addEventListener('click', () => {
    const text = document.getElementById('day-code-block').innerText;
    navigator.clipboard.writeText(text).then(() => {
      btn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Copied!</span>
      `;
      showToast("Code copied to clipboard", "success");
      setTimeout(() => {
        btn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          <span>Copy Code</span>
        `;
      }, 2000);
    });
  });
}

// Quiz Interactive Engine
let activeQuizAnswers = [];
function renderQuiz(dayNum) {
  const lesson = ROADMAP_DATA.curriculum[dayNum - 1];
  if (!lesson || !lesson.quiz) return;
  
  const container = document.getElementById('quiz-questions-list');
  container.innerHTML = '';
  
  const progressState = userState.progress[`day-${dayNum}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
  
  activeQuizAnswers = [];
  
  lesson.quiz.forEach((q, qIndex) => {
    activeQuizAnswers.push(q.answer);
    
    const card = document.createElement('div');
    card.className = 'quiz-q-card';
    card.dataset.q = qIndex;
    
    let optionsHtml = '';
    q.options.forEach((opt, optIndex) => {
      optionsHtml += `
        <label class="q-option" data-opt="${optIndex}">
          <input type="radio" name="q-${qIndex}" value="${optIndex}">
          <div class="q-radio-circle"></div>
          <span>${opt}</span>
        </label>
      `;
    });
    
    card.innerHTML = `
      <div class="q-text">${qIndex + 1}. ${q.question}</div>
      <div class="q-options">
        ${optionsHtml}
      </div>
      <div class="q-explanation hidden" id="q-explain-${qIndex}">
        <strong>Explanation:</strong> ${q.explanation}
      </div>
    `;
    
    container.appendChild(card);
    
    // Add change listeners to options to show active select border
    card.querySelectorAll('.q-option').forEach(optLabel => {
      const radio = optLabel.querySelector('input');
      radio.addEventListener('change', () => {
        card.querySelectorAll('.q-option').forEach(ol => ol.classList.remove('selected'));
        if (radio.checked) {
          optLabel.classList.add('selected');
        }
      });
    });
  });
  
  // Set up button actions
  const submitBtn = document.getElementById('submit-quiz-btn');
  const retryBtn = document.getElementById('retry-quiz-btn');
  const scoreBanner = document.getElementById('quiz-score-banner');
  
  submitBtn.classList.remove('hidden');
  retryBtn.classList.add('hidden');
  scoreBanner.classList.add('hidden');
  
  // If previously completed, display pre-filled answers (conceptual) or let them retry
  if (progressState.quiz > 0) {
    scoreBanner.classList.remove('hidden');
    document.getElementById('quiz-score-value').innerText = `${progressState.quiz}/3`;
    document.getElementById('quiz-score-msg').innerText = progressState.quiz >= 2 ? "Pass! Well done." : "Failed! Try again to unlock completion.";
  }
}

function submitQuiz() {
  const container = document.getElementById('quiz-questions-list');
  const cards = container.querySelectorAll('.quiz-q-card');
  let score = 0;
  let validationPassed = true;
  
  // First verify all questions have an answer selected
  cards.forEach(card => {
    const selected = card.querySelector('input:checked');
    if (!selected) {
      validationPassed = false;
    }
  });
  
  if (!validationPassed) {
    showToast("Please answer all questions before submitting", "error");
    return;
  }
  
  // Evaluate score
  cards.forEach((card, qIndex) => {
    const selected = card.querySelector('input:checked');
    const userAns = parseInt(selected.value);
    const correctAns = activeQuizAnswers[qIndex];
    
    // Reveal explanation
    const explain = card.querySelector('.q-explanation');
    explain.classList.remove('hidden');
    
    // Highlight options
    card.querySelectorAll('.q-option').forEach(optLabel => {
      const optVal = parseInt(optLabel.dataset.opt);
      if (optVal === correctAns) {
        optLabel.classList.add('correct');
      } else if (optVal === userAns) {
        optLabel.classList.add('incorrect');
      }
      // Disable radio inputs
      optLabel.querySelector('input').disabled = true;
    });
    
    if (userAns === correctAns) {
      score++;
    }
  });
  
  // Save score
  userState.progress[`day-${currentDayNum}`].quiz = score;
  saveState();
  
  // Render score banner
  const submitBtn = document.getElementById('submit-quiz-btn');
  const retryBtn = document.getElementById('retry-quiz-btn');
  const scoreBanner = document.getElementById('quiz-score-banner');
  
  submitBtn.classList.add('hidden');
  retryBtn.classList.remove('hidden');
  scoreBanner.classList.remove('hidden');
  
  document.getElementById('quiz-score-value').innerText = `${score}/3`;
  document.getElementById('quiz-score-msg').innerText = score >= 2 
    ? "Pass! Day unlocked."
    : "Failed! Try again to unlock completion.";
    
  if (score >= 2) {
    showToast("Quiz passed!", "success");
    // Verify if all day tasks complete
    syncGlobalDayCheckbox(currentDayNum);
  } else {
    showToast("Quiz failed. Retry required for day completion", "error");
  }
}

function retryQuiz() {
  renderQuiz(currentDayNum);
}

function syncGlobalDayCheckbox(dayNum) {
  const p = userState.progress[`day-${dayNum}`];
  const completed = p.theory && p.dsa && p.capstone && (p.quiz >= 2);
  document.getElementById('day-global-checkbox').checked = completed;
}

// Render Topic Guides View
function renderTopicGuides() {
  const tabsContainer = document.getElementById('guides-tabs-list');
  if (!tabsContainer) return;
  
  tabsContainer.innerHTML = '';
  
  ROADMAP_DATA.topicGuides.forEach(g => {
    const btn = document.createElement('button');
    btn.className = 'guide-tab-btn';
    btn.dataset.id = g.id;
    btn.innerText = `${g.id}. ${g.name}`;
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('.guide-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGuideDetails(g.id);
    });
    
    tabsContainer.appendChild(btn);
  });
}

function renderGuideDetails(guideId) {
  const guide = ROADMAP_DATA.topicGuides.find(g => g.id === parseInt(guideId));
  if (!guide) return;
  
  // Highlight correct tab btn
  document.querySelectorAll('.guide-tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.id) === guide.id) {
      btn.classList.add('active');
    }
  });
  
  const display = document.getElementById('guide-display-content');
  
  let coreListHtml = '';
  guide.core.forEach(item => coreListHtml += `<li>${item}</li>`);
  
  let advListHtml = '';
  guide.advanced.forEach(item => advListHtml += `<li>${item}</li>`);
  
  let qListHtml = '';
  guide.questions.forEach(item => qListHtml += `<div class="guide-q-item">${item}</div>`);
  
  display.innerHTML = `
    <h2>${guide.name}</h2>
    <p class="guide-desc"><strong>Why it matters:</strong> ${guide.why}</p>
    <p class="guide-desc">${guide.explanation}</p>
    
    <div class="guide-sub-grid">
      <div class="guide-sub-col">
        <div class="guide-bullet-card">
          <h4>Core Concepts to Master</h4>
          <ul>${coreListHtml}</ul>
        </div>
        <div class="guide-bullet-card">
          <h4>Advanced Topics</h4>
          <ul>${advListHtml}</ul>
        </div>
      </div>
      <div class="guide-sub-col">
        <div class="guide-bullet-card">
          <h4>Conceptual Intuition</h4>
          <p style="font-size: 0.8rem; color: var(--text-secondary);">${guide.intuition}</p>
        </div>
        <div class="guide-bullet-card">
          <h4>Practical Example</h4>
          <p style="font-size: 0.8rem; color: var(--text-secondary);">${guide.example}</p>
        </div>
      </div>
    </div>
    
    <h3>Key Interview Practice Questions</h3>
    <div class="guide-q-list">
      ${qListHtml}
    </div>
    
    <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-color); font-size: 0.78rem; color: var(--text-muted);">
      <strong>Study Allocation:</strong> ${guide.time} | <strong>Recommended Material:</strong> ${guide.resources}
    </div>
  `;
}

// Render Reference Lists View
function renderReferences() {
  // Bind search boxes
  const dsaSearch = document.getElementById('dsa-problem-search');
  const sqlSearch = document.getElementById('sql-problem-search');
  
  dsaSearch.removeEventListener('input', filterDsaProblems);
  sqlSearch.removeEventListener('input', filterSqlQueries);
  
  dsaSearch.addEventListener('input', filterDsaProblems);
  sqlSearch.addEventListener('input', filterSqlQueries);
  
  filterDsaProblems();
  filterSqlQueries();
  
  // Render System Questions
  const sysContainer = document.getElementById('ref-system-list');
  sysContainer.innerHTML = '';
  ROADMAP_DATA.references.dbDesign.concat(ROADMAP_DATA.references.systemDesign).forEach(q => {
    const li = document.createElement('li');
    li.innerText = q;
    sysContainer.appendChild(li);
  });
  
  // Render static resources
  const booksContainer = document.getElementById('ref-books-list');
  booksContainer.innerHTML = '';
  ROADMAP_DATA.references.resources.books.forEach(b => {
    const li = document.createElement('li');
    li.innerText = b;
    booksContainer.appendChild(li);
  });
  
  const videosContainer = document.getElementById('ref-videos-list');
  videosContainer.innerHTML = '';
  ROADMAP_DATA.references.resources.youtube.forEach(ch => {
    const li = document.createElement('li');
    li.innerText = ch;
    videosContainer.appendChild(li);
  });
}

function filterDsaProblems() {
  const query = document.getElementById('dsa-problem-search').value.toLowerCase();
  const grid = document.getElementById('ref-dsa-grid');
  grid.innerHTML = '';
  
  ROADMAP_DATA.references.dsa.forEach(cat => {
    const matchedProblems = cat.problems.filter(p => p.toLowerCase().includes(query) || cat.category.toLowerCase().includes(query));
    if (matchedProblems.length === 0) return;
    
    const card = document.createElement('div');
    card.className = 'problem-cat-card';
    
    let listHtml = '';
    matchedProblems.forEach(p => {
      let diff = 'easy';
      if (p.includes('(Medium)')) diff = 'medium';
      else if (p.includes('(Hard)')) diff = 'hard';
      
      listHtml += `
        <li>
          <a href="${getLeetCodeUrl(p)}" target="_blank" rel="noopener noreferrer" class="problem-p-item dsa-practice-trigger" data-problem="${p}">
            <span>${p}</span>
            <span class="diff-badge ${diff}">${diff.toUpperCase()}</span>
          </a>
        </li>
      `;
    });
    
    card.innerHTML = `
      <h3>${cat.category}</h3>
      <ul class="problem-p-list">
        ${listHtml}
      </ul>
    `;
    
    grid.appendChild(card);
  });
}

function filterSqlQueries() {
  const query = document.getElementById('sql-problem-search').value.toLowerCase();
  const grid = document.getElementById('ref-sql-grid');
  grid.innerHTML = '';
  
  ROADMAP_DATA.references.sql.forEach(cat => {
    const matchedQueries = cat.queries.filter(q => q.toLowerCase().includes(query) || cat.category.toLowerCase().includes(query));
    if (matchedQueries.length === 0) return;
    
    const card = document.createElement('div');
    card.className = 'problem-cat-card';
    
    let listHtml = '';
    matchedQueries.forEach(q => {
      listHtml += `
        <li>
          <a href="${getLeetCodeUrl(q)}" target="_blank" rel="noopener noreferrer" class="problem-p-item dsa-practice-trigger" data-problem="${q}">
            <span>${q}</span>
          </a>
        </li>
      `;
    });
    
    card.innerHTML = `
      <h3>${cat.category}</h3>
      <ul class="problem-p-list">
        ${listHtml}
      </ul>
    `;
    
    grid.appendChild(card);
  });
}

// Render Milestones View
function renderMilestones() {
  const container = document.getElementById('milestones-list-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  ROADMAP_DATA.milestones.forEach(m => {
    const node = document.createElement('div');
    node.className = 'milestone-node';
    
    // Determine lock/unlock state
    // Milestone is unlocked if all days up to the milestone's week are completed
    const maxDay = m.week * 7;
    let unlocked = true;
    for (let d = 1; d <= maxDay; d++) {
      const p = userState.progress[`day-${d}`] || { theory: false, dsa: false, capstone: false, quiz: 0 };
      if (!(p.theory && p.dsa && p.capstone && p.quiz >= 2)) {
        unlocked = false;
        break;
      }
    }
    
    if (unlocked) {
      node.classList.add('unlocked');
    }
    
    let checklistHtml = '';
    m.checklist.forEach(item => {
      checklistHtml += `<li>${item}</li>`;
    });
    
    node.innerHTML = `
      <div class="milestone-icon-circle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
      </div>
      <div class="milestone-card">
        <div class="milestone-card-header">
          <h3>Week ${m.week} Gate: ${m.mockType}</h3>
          <span>Focus: ${m.focus}</span>
        </div>
        <ul class="milestone-checklist">
          ${checklistHtml}
        </ul>
      </div>
    `;
    
    container.appendChild(node);
  });
}

// Global Search System
let searchIndex = [];
function buildSearchIndex() {
  searchIndex = [];
  
  // Index Days
  ROADMAP_DATA.curriculum.forEach(lesson => {
    searchIndex.push({
      title: `Day ${lesson.day}: ${lesson.topic}`,
      category: `Day ${lesson.day} — ${lesson.phase}`,
      snippet: lesson.theory.substring(0, 100) + '...',
      view: 'day',
      params: { day: lesson.day }
    });
  });
  
  // Index Topic Guides
  ROADMAP_DATA.topicGuides.forEach(g => {
    searchIndex.push({
      title: g.name,
      category: 'Topic Guide',
      snippet: g.why,
      view: 'guides',
      params: { guideId: g.id }
    });
  });
  
  // Index DSA reference categories
  ROADMAP_DATA.references.dsa.forEach(cat => {
    searchIndex.push({
      title: `${cat.category} reference problem board`,
      category: 'DSA Reference Category',
      snippet: cat.problems.slice(0, 4).join(', ') + '...',
      view: 'references',
      params: { tab: 'dsa' }
    });
  });
  

}

function setupGlobalSearch() {
  const searchInput = document.getElementById('global-search');
  const resultsDropdown = document.getElementById('search-results');
  
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query.length < 2) {
      resultsDropdown.innerHTML = '';
      resultsDropdown.classList.remove('active');
      return;
    }
    
    const matched = searchIndex.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.category.toLowerCase().includes(query) || 
      item.snippet.toLowerCase().includes(query)
    ).slice(0, 5); // Max 5 items
    
    if (matched.length === 0) {
      resultsDropdown.innerHTML = '<div style="padding: 16px; font-size: 0.8rem; color: var(--text-muted); text-align: center;">No results found</div>';
      resultsDropdown.classList.add('active');
      return;
    }
    
    resultsDropdown.innerHTML = '';
    matched.forEach(item => {
      const resBtn = document.createElement('button');
      resBtn.className = 'search-result-item';
      resBtn.innerHTML = `
        <div class="search-result-title">${item.title}</div>
        <div class="search-result-meta">${item.category}</div>
        <div class="search-result-snippet">${item.snippet}</div>
      `;
      
      resBtn.addEventListener('click', () => {
        navigateTo(item.view, item.params);
        searchInput.value = '';
        resultsDropdown.innerHTML = '';
        resultsDropdown.classList.remove('active');
      });
      
      resultsDropdown.appendChild(resBtn);
    });
    
    resultsDropdown.classList.add('active');
  });
  
  // Close dropdown on click outside
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !resultsDropdown.contains(e.target)) {
      resultsDropdown.classList.remove('active');
    }
  });
}

// Checkboxes Progress Toggling
function setupCheckboxes() {
  const cTheory = document.getElementById('checkbox-theory');
  const cDsa = document.getElementById('checkbox-dsa');
  const cCapstone = document.getElementById('checkbox-capstone');
  const cGlobal = document.getElementById('day-global-checkbox');
  
  cTheory.addEventListener('change', () => {
    userState.progress[`day-${currentDayNum}`].theory = cTheory.checked;
    saveState();
  });
  
  cDsa.addEventListener('change', () => {
    userState.progress[`day-${currentDayNum}`].dsa = cDsa.checked;
    saveState();
  });
  
  cCapstone.addEventListener('change', () => {
    userState.progress[`day-${currentDayNum}`].capstone = cCapstone.checked;
    saveState();
  });
  
  cGlobal.addEventListener('change', () => {
    const val = cGlobal.checked;
    userState.progress[`day-${currentDayNum}`].theory = val;
    userState.progress[`day-${currentDayNum}`].dsa = val;
    userState.progress[`day-${currentDayNum}`].capstone = val;
    
    // Auto pass quiz (set score to 3) if checking global complete
    if (val) {
      userState.progress[`day-${currentDayNum}`].quiz = 3;
    } else {
      userState.progress[`day-${currentDayNum}`].quiz = 0;
    }
    
    saveState();
    
    // Reflect in page
    cTheory.checked = val;
    cDsa.checked = val;
    cCapstone.checked = val;
    renderQuiz(currentDayNum);
  });
}

// Sidebar Mobile Toggle
function setupMobileMenu() {
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('mobile-sidebar-open');
  const closeBtn = document.getElementById('mobile-sidebar-close');
  
  openBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
  });
  
  closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
  });
}

// Toast Helper
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button style="background: none; border: none; color: inherit; cursor: pointer; padding-left: 12px; font-weight: bold;">×</button>
  `;
  
  toast.querySelector('button').addEventListener('click', () => {
    toast.remove();
  });
  
  container.appendChild(toast);
  
  // Auto remove
  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s ease reverse";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Helper to generate LeetCode URL from problem title
function getLeetCodeUrl(name) {
  if (!name) return '#';
  
  // 1. Remove LeetCode suffix if present (e.g. " — LeetCode 1")
  let cleanName = name.split('—')[0].trim();
  
  // 2. Remove difficulty indicator suffix (e.g. " (Easy)", " (Medium)", " (Hard)")
  cleanName = cleanName.replace(/\s*\((Easy|Medium|Hard)\)/i, '').trim();
  
  // 3. Remove " (design)" suffix if present
  cleanName = cleanName.replace(/\s*\(design\)/i, '').trim();
  
  const lowerName = cleanName.toLowerCase();
  
  // 4. Handle specific problem mappings to ensure 100% correct URL matches
  if (lowerName.includes("two sum ii")) {
    return "https://leetcode.com/problems/two-sum-ii-input-is-sorted/";
  }
  if (lowerName.includes("linked list cycle (floyd's)") || lowerName.includes("linked list cycle")) {
    return "https://leetcode.com/problems/linked-list-cycle/";
  }
  if (lowerName.includes("maximum subarray")) {
    return "https://leetcode.com/problems/maximum-subarray/";
  }
  if (lowerName.includes("network delay time")) {
    return "https://leetcode.com/problems/network-delay-time/";
  }
  if (lowerName.includes("alien dictionary")) {
    return "https://leetcode.com/problems/alien-dictionary/";
  }
  if (lowerName.includes("implement trie")) {
    return "https://leetcode.com/problems/implement-trie-prefix-tree/";
  }
  if (lowerName.includes("last person to fit in the elevator/bus") || lowerName.includes("last person to fit in the bus")) {
    return "https://leetcode.com/problems/last-person-to-fit-in-the-bus/";
  }
  if (lowerName.includes("game play analysis i")) {
    return "https://leetcode.com/problems/game-play-analysis-i/";
  }
  if (lowerName.includes("product sales analysis i")) {
    return "https://leetcode.com/problems/product-sales-analysis-i/";
  }
  if (lowerName.includes("employees earning more than their managers")) {
    return "https://leetcode.com/problems/employees-earning-more-than-their-managers/";
  }
  if (lowerName.includes("sales analysis (running totals)")) {
    return "https://leetcode.com/problems/find-cumulative-salary-of-an-employee/";
  }
  if (lowerName.includes("cumulative salary of an employee")) {
    return "https://leetcode.com/problems/find-cumulative-salary-of-an-employee/";
  }
  if (lowerName.includes("moving average calculations")) {
    return "https://leetcode.com/problems/restaurant-growth/";
  }
  if (lowerName.includes("lowest common ancestor of a bst")) {
    return "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/";
  }
  if (lowerName.includes("insert into a bst")) {
    return "https://leetcode.com/problems/insert-into-a-binary-search-tree/";
  }
  if (lowerName.includes("convert sorted array to binary search tree")) {
    return "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/";
  }
  if (lowerName.includes("binary search tree iterator")) {
    return "https://leetcode.com/problems/binary-search-tree-iterator/";
  }
  if (lowerName.includes("trim a binary search tree")) {
    return "https://leetcode.com/problems/trim-a-binary-search-tree/";
  }
  if (lowerName.includes("next greater element i")) {
    return "https://leetcode.com/problems/next-greater-element-i/";
  }

  // 5. Default slugification: lowercase, alphanumeric + spaces/hyphens only, spaces -> hyphens
  let slug = cleanName
    .toLowerCase()
    .replace(/\//g, '-')
    .replace(/[^a-z0-9\s\-]/g, '')
    .trim()
    .replace(/[\s\-]+/g, '-');
    
  return `https://leetcode.com/problems/${slug}/`;
}

// Simplistic Markdown Formatter
function formatMarkdown(text) {
  if (!text) return '';
  let formatted = text;
  
  // Replace code blocks first (preserving structure)
  formatted = formatted.replace(/```(\w*)\n([\s\S]*?)```/gm, (match, lang, code) => {
    return `<div class="code-wrapper"><div class="code-header"><span>${(lang || 'CODE').toUpperCase()}</span></div><pre><code>${code.trim()}</code></pre></div>`;
  });
  
  formatted = formatted
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^\- (.*$)/gim, '<li>$1</li>')
    .replace(/^\* (.*$)/gim, '<li>$1</li>')
    .replace(/`([^`]+)`/gim, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/gim, '<strong>$1</strong>')
    .replace(/_([^_]+)_/gim, '<em>$1</em>')
    .replace(/\n\n/gim, '<p></p>');
    
  // Wrap list items
  formatted = formatted.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>');
  // Fix double wrapping
  formatted = formatted.replace(/<\/ul>\s*<ul>/gim, '');
  
  return formatted;
}



// ==========================================
// INTERACTIVE LEETCODE PLAYGROUND & COMPILER
// ==========================================

const PLAYGROUND_PROBLEMS = {
  "two sum": {
    title: "Two Sum",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/two-sum/",
    description: `
<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>
<p>You may assume that each input would have <strong><em>exactly</em> one solution</strong>, and you may not use the <em>same</em> element twice.</p>
<p>You can return the answer in any order.</p>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> nums = [2,7,11,15], target = 9
<strong>Output:</strong> [0,1]
<strong>Explanation:</strong> Because nums[0] + nums[1] == 9, we return [0, 1].
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> nums = [3,2,4], target = 6
<strong>Output:</strong> [1,2]
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>2 <= nums.length <= 10<sup>4</sup></code></li>
  <li><code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code></li>
  <li><code>-10<sup>9</sup> <= target <= 10<sup>9</sup></code></li>
  <li><strong>Only one valid answer exists.</strong></li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // Write your code here
    
}
`,
    pythonTestCode: `
# Running test cases
sol = Solution()
res1 = sol.twoSum([2, 7, 11, 15], 9)
res2 = sol.twoSum([3, 2, 4], 6)
print(f"Test 1: nums=[2,7,11,15], target=9 -> Got {res1}")
print(f"Test 2: nums=[3,2,4], target=6 -> Got {res2}")
if res1 in [[0, 1], [1, 0]] and res2 in [[1, 2], [2, 1]]:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
// Running test cases
const res1 = twoSum([2, 7, 11, 15], 9);
const res2 = twoSum([3, 2, 4], 6);
console.log("Test 1: nums=[2,7,11,15], target=9 -> Got", res1);
console.log("Test 2: nums=[3,2,4], target=6 -> Got", res2);
const passed1 = Array.isArray(res1) && ((res1[0]===0 && res1[1]===1) || (res1[0]===1 && res1[1]===0));
const passed2 = Array.isArray(res2) && ((res2[0]===1 && res2[1]===2) || (res2[0]===2 && res2[1]===1));
if (passed1 && passed2) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  },
  "best time to buy and sell stock": {
    title: "Best Time to Buy and Sell Stock",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    description: `
<p>You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i<sup>th</sup></code> day.</p>
<p>You want to maximize your profit by choosing a <strong>single day</strong> to buy one stock and choosing a <strong>different day in the future</strong> to sell that stock.</p>
<p>Return <em>the maximum profit you can achieve from this transaction</em>. If you cannot achieve any profit, return <code>0</code>.</p>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> prices = [7,1,5,3,6,4]
<strong>Output:</strong> 5
<strong>Explanation:</strong> Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> prices = [7,6,4,3,1]
<strong>Output:</strong> 0
<strong>Explanation:</strong> In this case, no transactions are done and the max profit = 0.
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>1 <= prices.length <= 10<sup>5</sup></code></li>
  <li><code>0 <= prices[i] <= 10<sup>4</sup></code></li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
    // Write your code here
    
}
`,
    pythonTestCode: `
sol = Solution()
res1 = sol.maxProfit([7,1,5,3,6,4])
res2 = sol.maxProfit([7,6,4,3,1])
print(f"Test 1: prices=[7,1,5,3,6,4] -> Got {res1}")
print(f"Test 2: prices=[7,6,4,3,1] -> Got {res2}")
if res1 == 5 and res2 == 0:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
const res1 = maxProfit([7,1,5,3,6,4]);
const res2 = maxProfit([7,6,4,3,1]);
console.log("Test 1: prices=[7,1,5,3,6,4] -> Got", res1);
console.log("Test 2: prices=[7,6,4,3,1] -> Got", res2);
if (res1 === 5 && res2 === 0) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  },
  "contains duplicate": {
    title: "Contains Duplicate",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/",
    description: `
<p>Given an integer array <code>nums</code>, return <code>true</code> if any value appears <strong>at least twice</strong> in the array, and return <code>false</code> if every element is distinct.</p>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> nums = [1,2,3,1]
<strong>Output:</strong> true
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> nums = [1,2,3,4]
<strong>Output:</strong> false
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
  <li><code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code></li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {number[]} nums
 * @return {boolean}
 */
function containsDuplicate(nums) {
    // Write your code here
    
}
`,
    pythonTestCode: `
sol = Solution()
res1 = sol.containsDuplicate([1,2,3,1])
res2 = sol.containsDuplicate([1,2,3,4])
print(f"Test 1: nums=[1,2,3,1] -> Got {res1}")
print(f"Test 2: nums=[1,2,3,4] -> Got {res2}")
if res1 is True and res2 is False:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
const res1 = containsDuplicate([1,2,3,1]);
const res2 = containsDuplicate([1,2,3,4]);
console.log("Test 1: nums=[1,2,3,1] -> Got", res1);
console.log("Test 2: nums=[1,2,3,4] -> Got", res2);
if (res1 === true && res2 === false) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  },
  "valid anagram": {
    title: "Valid Anagram",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/valid-anagram/",
    description: `
<p>Given two strings <code>s</code> and <code>t</code>, return <code>true</code> if <code>t</code> is an anagram of <code>s</code>, and <code>false</code> otherwise.</p>
<p>An <strong>Anagram</strong> is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.</p>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> s = "anagram", t = "nagaram"
<strong>Output:</strong> true
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> s = "rat", t = "car"
<strong>Output:</strong> false
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>1 <= s.length, t.length <= 5 * 10<sup>4</sup></code></li>
  <li><code>s</code> and <code>t</code> consist of lowercase English letters.</li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
function isAnagram(s, t) {
    // Write your code here
    
}
`,
    pythonTestCode: `
sol = Solution()
res1 = sol.isAnagram("anagram", "nagaram")
res2 = sol.isAnagram("rat", "car")
print(f"Test 1: s='anagram', t='nagaram' -> Got {res1}")
print(f"Test 2: s='rat', t='car' -> Got {res2}")
if res1 is True and res2 is False:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
const res1 = isAnagram("anagram", "nagaram");
const res2 = isAnagram("rat", "car");
console.log("Test 1: s='anagram', t='nagaram' -> Got", res1);
console.log("Test 2: s='rat', t='car' -> Got", res2);
if (res1 === true && res2 === false) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  },
  "valid parentheses": {
    title: "Valid Parentheses",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
    description: `
<p>Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.</p>
<p>An input string is valid if:</p>
<ol>
  <li>Open brackets must be closed by the same type of brackets.</li>
  <li>Open brackets must be closed in the correct order.</li>
  <li>Every close bracket has a corresponding open bracket of the same type.</li>
</ol>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> s = "()"
<strong>Output:</strong> true
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> s = "()[]{}"
<strong>Output:</strong> true
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 3:</div>
<strong>Input:</strong> s = "(]"
<strong>Output:</strong> false
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>1 <= s.length <= 10<sup>4</sup></code></li>
  <li><code>s</code> consists of parentheses only <code>'()[]{}'</code>.</li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def isValid(self, s: str) -> bool:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
    // Write your code here
    
}
`,
    pythonTestCode: `
sol = Solution()
res1 = sol.isValid("()")
res2 = sol.isValid("()[]{}")
res3 = sol.isValid("(]")
print(f"Test 1: s='()' -> Got {res1}")
print(f"Test 2: s='()[]{}' -> Got {res2}")
print(f"Test 3: s='(]' -> Got {res3}")
if res1 is True and res2 is True and res3 is False:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
const res1 = isValid("()");
const res2 = isValid("()[]{}");
const res3 = isValid("(]");
console.log("Test 1: s='()' -> Got", res1);
console.log("Test 2: s='()[]{}' -> Got", res2);
console.log("Test 3: s='(]' -> Got", res3);
if (res1 === true && res2 === true && res3 === false) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  },
  "binary search": {
    title: "Binary Search",
    difficulty: "EASY",
    leetcodeUrl: "https://leetcode.com/problems/binary-search/",
    description: `
<p>Given an array of integers <code>nums</code> which is sorted in ascending order, and an integer <code>target</code>, write a function to search <code>target</code> in <code>nums</code>. If <code>target</code> exists, then return its index. Otherwise, return <code>-1</code>.</p>
<p>You must write an algorithm with <code>O(log n)</code> runtime complexity.</p>

<div class="workspace-example">
<div class="workspace-example-title">Example 1:</div>
<strong>Input:</strong> nums = [-1,0,3,5,9,12], target = 9
<strong>Output:</strong> 4
<strong>Explanation:</strong> 9 exists in nums and its index is 4
</div>

<div class="workspace-example">
<div class="workspace-example-title">Example 2:</div>
<strong>Input:</strong> nums = [-1,0,3,5,9,12], target = 2
<strong>Output:</strong> -1
<strong>Explanation:</strong> 2 does not exist in nums so return -1
</div>

<div class="workspace-constraints">
<h4>Constraints:</h4>
<ul>
  <li><code>1 <= nums.length <= 10<sup>4</sup></code></li>
  <li><code>-10<sup>4</sup> < nums[i], target < 10<sup>4</sup></code></li>
  <li>All the integers in <code>nums</code> are <strong>unique</strong>.</li>
  <li><code>nums</code> is sorted in ascending order.</li>
</ul>
</div>
    `,
    pythonTemplate: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        # Write your code here
        pass
`,
    jsTemplate: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
    // Write your code here
    
}
`,
    pythonTestCode: `
sol = Solution()
res1 = sol.search([-1,0,3,5,9,12], 9)
res2 = sol.search([-1,0,3,5,9,12], 2)
print(f"Test 1: target=9 -> Got {res1}")
print(f"Test 2: target=2 -> Got {res2}")
if res1 == 4 and res2 == -1:
    print("\\nSUCCESS: All tests passed!")
else:
    print("\\nFAILURE: Some test cases failed.")
`,
    jsTestCode: `
const res1 = search([-1,0,3,5,9,12], 9);
const res2 = search([-1,0,3,5,9,12], 2);
console.log("Test 1: target=9 -> Got", res1);
console.log("Test 2: target=2 -> Got", res2);
if (res1 === 4 && res2 === -1) {
    console.log("\\nSUCCESS: All tests passed!");
} else {
    console.log("\\nFAILURE: Some test cases failed.");
}
`
  }
};

let currentProblemName = '';
let currentLanguage = 'python';
let pyodideLoaded = false;
let pyodideInstance = null;

let userWorkspaceState = {};
try {
  const savedState = localStorage.getItem('user_workspace_state');
  if (savedState) {
    userWorkspaceState = JSON.parse(savedState);
  }
} catch (e) {}

function saveWorkspaceState() {
  localStorage.setItem('user_workspace_state', JSON.stringify(userWorkspaceState));
}

function getFunctionName(title) {
  let clean = title.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  let words = clean.split(/\s+/);
  if (words.length === 0 || !words[0]) return 'solve';
  let funcName = words[0].toLowerCase();
  for (let i = 1; i < words.length; i++) {
    if (words[i]) {
      funcName += words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
    }
  }
  return funcName;
}

function openWorkspace(probName) {
  currentProblemName = probName;
  
  let cleanTitle = probName.split('—')[0].trim();
  cleanTitle = cleanTitle.replace(/\s*\((Easy|Medium|Hard)\)/i, '').trim();
  cleanTitle = cleanTitle.replace(/\s*\(design\)/i, '').trim();
  
  let diff = 'EASY';
  if (probName.includes('(Medium)') || probName.includes('Medium')) diff = 'MEDIUM';
  else if (probName.includes('(Hard)') || probName.includes('Hard')) diff = 'HARD';
  
  const leetCodeUrl = getLeetCodeUrl(probName);
  const key = cleanTitle.toLowerCase();
  let probConfig = PLAYGROUND_PROBLEMS[key];
  
  if (!probConfig) {
    const funcName = getFunctionName(cleanTitle);
    probConfig = {
      title: cleanTitle,
      difficulty: diff,
      leetcodeUrl: leetCodeUrl,
      description: `
        <h3>${cleanTitle}</h3>
        <p>You are working on the challenge: <strong>${cleanTitle}</strong>.</p>
        <p>Use this interactive coding workspace to construct, dry run, and debug your solution.</p>
        <p>If you need the full problem description, examples, constraints, or to submit your solution, click the <strong>Official LeetCode</strong> tab above to view the LeetCode page.</p>
      `,
      pythonTemplate: `class Solution:\n    def ${funcName}(self):\n        # Write your code here\n        pass\n`,
      jsTemplate: `function ${funcName}() {\n    // Write your code here\n    \n}\n`,
      pythonTestCode: `\n# General execution\nprint("Executing code in General Python Playground...")\ntry:\n    sol = Solution()\n    print("Solution class instantiated successfully!")\nexcept Exception as e:\n    print(f"Instantiation info: {e}")\n`,
      jsTestCode: `\nconsole.log("Executing code in General JavaScript Playground...");\n`
    };
  }
  
  document.getElementById('workspace-problem-title').innerText = probConfig.title;
  const diffBadge = document.getElementById('workspace-problem-diff');
  diffBadge.innerText = probConfig.difficulty;
  diffBadge.className = `diff-badge ${probConfig.difficulty.toLowerCase()}`;
  
  document.getElementById('workspace-description-content').innerHTML = probConfig.description;
  
  currentLanguage = userWorkspaceState[probConfig.title]?.language || 'python';
  document.getElementById('workspace-lang-select').value = currentLanguage;
  
  const savedCode = userWorkspaceState[probConfig.title]?.[currentLanguage];
  const defaultCode = currentLanguage === 'python' ? probConfig.pythonTemplate : probConfig.jsTemplate;
  document.getElementById('workspace-code-editor').value = savedCode || defaultCode;
  
  const tabDesc = document.getElementById('workspace-tab-desc');
  const tabLeetCode = document.getElementById('workspace-tab-leetcode');
  
  tabDesc.className = 'panel-tab active';
  tabLeetCode.className = 'panel-tab';
  
  tabDesc.onclick = () => {
    tabDesc.className = 'panel-tab active';
    tabLeetCode.className = 'panel-tab';
    document.getElementById('workspace-description-content').innerHTML = probConfig.description;
  };
  
  tabLeetCode.onclick = () => {
    tabDesc.className = 'panel-tab';
    tabLeetCode.className = 'panel-tab active';
    document.getElementById('workspace-description-content').innerHTML = `
      <div class="workspace-leetcode-promo">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <h3>Official LeetCode Workspace</h3>
        <p>Compare your runtime and memory complexity with official submissions on LeetCode's system.</p>
        <a href="${probConfig.leetcodeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open LeetCode Page</a>
      </div>
    `;
  };
  
  document.getElementById('workspace-console-output').innerHTML = 'Click "Run Code" to compile and run your solution.';
  document.getElementById('workspace-modal').style.display = 'flex';
}

async function executeWorkspaceCode() {
  const consoleOut = document.getElementById('workspace-console-output');
  consoleOut.innerHTML = 'Executing...';
  
  const cleanTitle = document.getElementById('workspace-problem-title').innerText;
  const code = document.getElementById('workspace-code-editor').value;
  
  if (!userWorkspaceState[cleanTitle]) userWorkspaceState[cleanTitle] = {};
  userWorkspaceState[cleanTitle][currentLanguage] = code;
  saveWorkspaceState();
  
  const key = cleanTitle.toLowerCase();
  let probConfig = PLAYGROUND_PROBLEMS[key];
  if (!probConfig) {
    const funcName = getFunctionName(cleanTitle);
    probConfig = {
      pythonTestCode: `\n# General execution\nprint("Executing code in General Python Playground...")\ntry:\n    sol = Solution()\n    print("Solution class instantiated successfully!")\nexcept Exception as e:\n    print(f"Instantiation info: {e}")\n`,
      jsTestCode: `\nconsole.log("Executing code in General JavaScript Playground...");\n`
    };
  }
  
  if (currentLanguage === 'python') {
    if (!pyodideLoaded) {
      consoleOut.innerHTML = 'Loading Python compilation environment (Pyodide WebAssembly)... This may take a few seconds on first run.';
      try {
        if (!window.loadPyodide) {
          await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js";
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }
        pyodideInstance = await window.loadPyodide();
        pyodideLoaded = true;
      } catch (err) {
        consoleOut.innerHTML = `<span class="output-error-msg">Failed to load Pyodide engine: ${err.message}. Please verify your internet connection.</span>`;
        return;
      }
    }
    
    consoleOut.innerHTML = 'Running...';
    let logs = [];
    pyodideInstance.setStdout({ batched: (str) => logs.push(str) });
    pyodideInstance.setStderr({ batched: (str) => logs.push(str) });
    
    try {
      const fullCode = code + "\n" + probConfig.pythonTestCode;
      await pyodideInstance.runPythonAsync(fullCode);
      
      let outStr = logs.join('\n');
      outStr = outStr.replace(/SUCCESS:/g, '<span class="output-success-msg">SUCCESS:</span>');
      outStr = outStr.replace(/FAILURE:/g, '<span class="output-error-msg">FAILURE:</span>');
      consoleOut.innerHTML = outStr || 'Execution finished. No output printed.';
    } catch (err) {
      consoleOut.innerHTML = `<span class="output-error-msg">Runtime Error:</span>\n${err.message}`;
    }
    
  } else if (currentLanguage === 'javascript') {
    let logs = [];
    const originalLog = console.log;
    console.log = (...args) => {
      logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
    };
    
    try {
      const fullCode = code + "\n" + probConfig.jsTestCode;
      const fn = new Function(fullCode);
      fn();
      
      let outStr = logs.join('\n');
      outStr = outStr.replace(/SUCCESS:/g, '<span class="output-success-msg">SUCCESS:</span>');
      outStr = outStr.replace(/FAILURE:/g, '<span class="output-error-msg">FAILURE:</span>');
      consoleOut.innerHTML = outStr || 'Execution finished. No output printed.';
    } catch (err) {
      consoleOut.innerHTML = `<span class="output-error-msg">Runtime Error:</span>\n${err.message}`;
    } finally {
      console.log = originalLog;
    }
  }
}

async function submitWorkspaceCode() {
  await executeWorkspaceCode();
  const consoleOut = document.getElementById('workspace-console-output');
  const outputText = consoleOut.innerText;
  
  const leetCodeUrl = getLeetCodeUrl(currentProblemName);
  
  if (outputText.includes('SUCCESS') || outputText.includes('Playground')) {
    showToast("Local checks passed! Opening LeetCode for final submission...");
    setTimeout(() => {
      window.open(leetCodeUrl, '_blank');
    }, 1200);
  } else {
    showToast("Some checks failed. Please debug before submitting to LeetCode.");
  }
}


// Setup Event Listeners
function setupEvents() {
  // Intercept DSA/SQL clicks to launch workspace
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.dsa-practice-trigger');
    if (trigger) {
      e.preventDefault();
      const problemName = trigger.getAttribute('data-problem');
      openWorkspace(problemName);
    }
  });

  // Workspace layout actions
  document.getElementById('workspace-close-btn').addEventListener('click', () => {
    document.getElementById('workspace-modal').style.display = 'none';
  });
  
  document.getElementById('workspace-clear-console-btn').addEventListener('click', () => {
    document.getElementById('workspace-console-output').innerHTML = '';
  });
  
  document.getElementById('workspace-run-btn').addEventListener('click', executeWorkspaceCode);
  document.getElementById('workspace-submit-btn').addEventListener('click', submitWorkspaceCode);
  
  document.getElementById('workspace-code-editor').addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      executeWorkspaceCode();
    }
  });
  
  document.getElementById('workspace-lang-select').addEventListener('change', e => {
    const newLang = e.target.value;
    const cleanTitle = document.getElementById('workspace-problem-title').innerText;
    const currentCode = document.getElementById('workspace-code-editor').value;
    
    if (!userWorkspaceState[cleanTitle]) userWorkspaceState[cleanTitle] = {};
    userWorkspaceState[cleanTitle][currentLanguage] = currentCode;
    
    currentLanguage = newLang;
    userWorkspaceState[cleanTitle].language = currentLanguage;
    saveWorkspaceState();
    
    const key = cleanTitle.toLowerCase();
    let probConfig = PLAYGROUND_PROBLEMS[key];
    if (!probConfig) {
      const funcName = getFunctionName(cleanTitle);
      probConfig = {
        pythonTemplate: `class Solution:\n    def ${funcName}(self):\n        # Write your code here\n        pass\n`,
        jsTemplate: `function ${funcName}() {\n    // Write your code here\n    \n}\n`
      };
    }
    
    const savedCode = userWorkspaceState[cleanTitle]?.[currentLanguage];
    const defaultCode = currentLanguage === 'python' ? probConfig.pythonTemplate : probConfig.jsTemplate;
    document.getElementById('workspace-code-editor').value = savedCode || defaultCode;
  });

  // Navigation buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      navigateTo(view);
    });
  });
  
  // Reference tab buttons
  document.querySelectorAll('.ref-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ref-tab-btn').forEach(tb => tb.classList.remove('active'));
      btn.classList.add('active');
      
      const targetTab = btn.dataset.refTab;
      document.querySelectorAll('.ref-tab-content').forEach(cont => {
        cont.classList.remove('active');
        if (cont.id === `ref-content-${targetTab}`) cont.classList.add('active');
      });
    });
  });
  
  // Day view tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });
  
  // Quiz actions
  document.getElementById('submit-quiz-btn').addEventListener('click', submitQuiz);
  document.getElementById('retry-quiz-btn').addEventListener('click', retryQuiz);
  
  // Reset Progress
  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm("Are you sure you want to clear all progress logs? This cannot be undone.")) {
      resetState();
    }
  });
}

// Bootstrap Application
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  renderSidebarCalendar();
  renderTopicGuides();
  setupEvents();
  setupCodeCopy();
  setupCheckboxes();
  setupMobileMenu();
  buildSearchIndex();
  setupGlobalSearch();
  
  // Load initial view
  navigateTo('dashboard');
});
