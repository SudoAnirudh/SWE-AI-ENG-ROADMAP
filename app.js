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
  } else if (view === 'docs') {
    document.getElementById('view-docs').classList.add('active');
    document.querySelector('.nav-btn[data-view="docs"]').classList.add('active');
    if (params.file) {
      selectedDocFile = params.file;
    }
    renderDocs();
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
    li.className = 'dsa-item';
    li.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      <span>${prob}</span>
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
        <li class="problem-p-item">
          <span>${p}</span>
          <span class="diff-badge ${diff}">${diff.toUpperCase()}</span>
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
        <li class="problem-p-item">
          <span>${q}</span>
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
  
  // Index Documentation
  if (typeof DOCS_LIST !== 'undefined') {
    DOCS_LIST.forEach(d => {
      searchIndex.push({
        title: d.name,
        category: 'Architecture Doc',
        snippet: `Official specification for: ${d.name}`,
        view: 'docs',
        params: { file: d.file }
      });
    });
  }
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

// Documentation Specifications List
const DOCS_LIST = [
  { file: "00_PROJECT_OVERVIEW.md", name: "00. Project Overview" },
  { file: "01_PRODUCT_REQUIREMENTS_DOCUMENT.md", name: "01. Product Requirements" },
  { file: "02_IMPLEMENTATION_ROADMAP.md", name: "02. Implementation Roadmap" },
  { file: "03_SYSTEM_ARCHITECTURE.md", name: "03. System Architecture" },
  { file: "04_HIGH_LEVEL_DESIGN.md", name: "04. High-Level Design" },
  { file: "05_LOW_LEVEL_DESIGN.md", name: "05. Low-Level Design" },
  { file: "06_DATABASE_DESIGN.md", name: "06. Database Design" },
  { file: "07_ER_DIAGRAM.md", name: "07. ER Diagram" },
  { file: "08_API_SPECIFICATION.md", name: "08. API Specification" },
  { file: "09_AUTHENTICATION.md", name: "09. Authentication" },
  { file: "10_PWA_ARCHITECTURE.md", name: "10. PWA Architecture" },
  { file: "11_FRONTEND_ARCHITECTURE.md", name: "11. Frontend Architecture" },
  { file: "12_BACKEND_ARCHITECTURE.md", name: "12. Backend Architecture" },
  { file: "13_AI_ENGINE.md", name: "13. AI Engine" },
  { file: "14_RAG_ARCHITECTURE.md", name: "14. RAG Architecture" },
  { file: "15_VECTOR_DATABASE.md", name: "15. Vector Database" },
  { file: "16_PROMPT_LIBRARY.md", name: "16. Prompt Library" },
  { file: "17_LEARNING_ENGINE.md", name: "17. Learning Engine" },
  { file: "18_ROADMAP_GENERATOR.md", name: "18. Roadmap Generator" },
  { file: "19_CAPSTONE_ENGINE.md", name: "19. Capstone Engine" },
  { file: "20_DSA_ENGINE.md", name: "20. DSA Engine" },
  { file: "21_SQL_ENGINE.md", name: "21. SQL Engine" },
  { file: "22_DATABASE_ENGINE.md", name: "22. Database Engine" },
  { file: "23_SYSTEM_DESIGN_ENGINE.md", name: "23. System Design Engine" },
  { file: "24_INTERVIEW_ENGINE.md", name: "24. Interview Engine" },
  { file: "25_FLASHCARD_ENGINE.md", name: "25. Flashcard Engine" },
  { file: "26_ANALYTICS.md", name: "26. Analytics" },
  { file: "27_GAMIFICATION.md", name: "27. Gamification" },
  { file: "28_NOTIFICATION_SYSTEM.md", name: "28. Notification System" },
  { file: "29_OFFLINE_SYNC.md", name: "29. Offline Sync" },
  { file: "30_STATE_MANAGEMENT.md", name: "30. State Management" },
  { file: "31_COMPONENT_LIBRARY.md", name: "31. Component Library" },
  { file: "32_DESIGN_SYSTEM.md", name: "32. Design System" },
  { file: "33_UI_UX_GUIDELINES.md", name: "33. UI/UX Guidelines" },
  { file: "34_SECURITY.md", name: "34. Security" },
  { file: "35_TESTING.md", name: "35. Testing" },
  { file: "36_DEPLOYMENT.md", name: "36. Deployment" },
  { file: "37_CI_CD.md", name: "37. CI/CD" },
  { file: "38_MONITORING.md", name: "38. Monitoring" },
  { file: "39_PERFORMANCE.md", name: "39. Performance" },
  { file: "40_SCALABILITY.md", name: "40. Scalability" },
  { file: "41_PROJECT_STRUCTURE.md", name: "41. Project Structure" },
  { file: "42_DEVELOPMENT_GUIDELINES.md", name: "42. Development Guidelines" },
  { file: "43_CODING_STANDARDS.md", name: "43. Coding Standards" },
  { file: "44_WEEKLY_MILESTONES.md", name: "44. Weekly Milestones" },
  { file: "45_30_DAY_ROADMAP.md", name: "45. 30-Day Roadmap" },
  { file: "46_FINAL_CAPSTONE.md", name: "46. Final Capstone" },
  { file: "47_FUTURE_SCOPE.md", name: "47. Future Scope" }
];

let selectedDocFile = null;

function renderDocs() {
  const tabsContainer = document.getElementById('docs-tabs-list');
  if (!tabsContainer) return;
  
  tabsContainer.innerHTML = '';
  
  DOCS_LIST.forEach(d => {
    const btn = document.createElement('button');
    btn.className = 'guide-tab-btn';
    btn.dataset.file = d.file;
    btn.innerText = d.name;
    
    if (selectedDocFile === d.file) {
      btn.classList.add('active');
    }
    
    btn.addEventListener('click', () => {
      document.querySelectorAll('#docs-tabs-list .guide-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadDocContent(d.file);
    });
    
    tabsContainer.appendChild(btn);
  });
  
  if (!selectedDocFile && DOCS_LIST.length > 0) {
    selectedDocFile = DOCS_LIST[0].file;
  }
  
  if (selectedDocFile) {
    const activeBtn = tabsContainer.querySelector(`.guide-tab-btn[data-file="${selectedDocFile}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active');
    }
    loadDocContent(selectedDocFile);
  }
}

function loadDocContent(filename) {
  selectedDocFile = filename;
  const contentArea = document.getElementById('doc-reader-content');
  if (!contentArea) return;
  
  contentArea.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-muted);">Loading document specification...</div>';
  
  fetch(`docs/${filename}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`Failed to load ${filename}`);
      }
      return res.text();
    })
    .then(text => {
      contentArea.innerHTML = formatMarkdown(text);
    })
    .catch(err => {
      console.error(err);
      contentArea.innerHTML = `
        <div style="padding: 24px; border: 1px solid var(--border-color); border-radius: 8px; background: rgba(255,0,0,0.1); color: #ff6b6b;">
          <h4>Error Loading Document</h4>
          <p>Could not fetch the document file <code>docs/${filename}</code>. Make sure the local web server is running and the file exists.</p>
        </div>
      `;
    });
}

// Setup Event Listeners
function setupEvents() {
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
