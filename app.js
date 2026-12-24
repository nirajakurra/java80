/* ===========================================================
   app.js — Offline-ready 80-Question Java Docs Engine
   =========================================================== */
(function () {
  const STORAGE_DONE = 'java80_done_v1';
  const STORAGE_THEME = 'java80_theme_v4';

  // Concise scannable labels for the LEFT sidebar ONLY.
  // The RIGHT main page ALWAYS shows the exact full syllabus question wording!
  const SIDEBAR_SUMMARIES = {
    // Unit 1
    'u1-q1': 'JVM, JRE, JDK & Bytecode',
    'u1-q2': 'WORA vs Platform-Dependent',
    'u1-q3': 'Implicit & Explicit Type Casting',
    'u1-q4': '5 Marks, Percentage & Grades',
    'u1-q5': 'Switch: Classic vs Modern (->)',
    'u1-q6': 'Loops & Armstrong Numbers',
    'u1-q7': '2nd Largest & Smallest (No Sort)',
    'u1-q8': 'Matrix Add, Mul & Transpose',
    'u1-q9': 'String vs Builder vs Buffer',
    'u1-q10': 'Palindrome (No Spaces/Case)',
    'u1-q11': 'String + vs StringBuilder Cost',
    'u1-q12': 'Word Frequency (HashMap)',
    'u1-q13': 'JDK 9 Modules (exports/requires)',
    'u1-q14': 'Scanner Student Report',
    'u1-q15': 'Student Mgmt Menu System',
    'u1-q16': 'Topper, Avg & Pass %',
    // Unit 2
    'u2-q1': 'Classes & Objects: BankAccount',
    'u2-q2': 'Constructors (Default/Param/Overload)',
    'u2-q3': 'Method Overloading: Area',
    'u2-q4': 'Encapsulation: Employee Get/Set',
    'u2-q5': 'Access Modifiers (4-3-2-1 Rule)',
    'u2-q6': 'static Counter & this Keyword',
    'u2-q7': 'Single & Multilevel Inheritance',
    'u2-q8': 'super Keyword (3 Uses)',
    'u2-q9': 'Constructor Chaining Order',
    'u2-q10': 'Overloading vs Overriding',
    'u2-q11': 'Dynamic Method Dispatch',
    'u2-q12': 'Abstract Shape + Printable',
    'u2-q13': 'Abstract vs Interface (Payment)',
    'u2-q14': 'Interface default & static',
    'u2-q15': 'Employee OOP (4 Pillars)',
    'u2-q16': 'Employee Polymorphism Array',
    // Unit 3
    'u3-q1': 'Packages: Banking Structure',
    'u3-q2': 'CLASSPATH & Missing Errors',
    'u3-q3': 'Static Nested Class',
    'u3-q4': 'Static vs Local vs Anonymous',
    'u3-q5': 'Checked vs Unchecked Exceptions',
    'u3-q6': 'Nested try, Multi-catch, finally',
    'u3-q7': 'throw vs throws (Age Check)',
    'u3-q8': 'Custom InsufficientBalanceEx',
    'u3-q9': 'Exception Best Practices',
    'u3-q10': 'Byte vs Character Streams',
    'u3-q11': 'Copy Binary File (Streams)',
    'u3-q12': 'Count Chars, Words & Lines',
    'u3-q13': 'BufferedInputStream vs Reader',
    'u3-q14': 'Text vs Binary (Doc Mgmt)',
    'u3-q15': 'Save/Read Student File I/O',
    'u3-q16': 'Ticket Booking (Pkg + Custom Ex)',
    // Unit 4
    'u4-q1': 'JCF Hierarchy: List/Set/Map/Queue',
    'u4-q2': 'ArrayList vs LinkedList',
    'u4-q3': 'ArrayList Employee CRUD',
    'u4-q4': 'HashSet vs TreeSet (Rolls)',
    'u4-q5': 'HashMap vs Linked vs TreeMap',
    'u4-q6': 'HashMap Student CRUD',
    'u4-q7': 'Queue vs PriorityQueue (Hospital)',
    'u4-q8': 'PriorityQueue Task Scheduler',
    'u4-q9': 'Generics: Safety & No Cast',
    'u4-q10': 'Generic Class StorageBox<T>',
    'u4-q11': 'Generic Method findMax<T>',
    'u4-q12': 'Arrays & Collections Utilities',
    'u4-q13': 'Comparable vs Comparator',
    'u4-q14': 'Sort Students: Marks ↓ Name ↑',
    'u4-q15': 'University List + Set + Map',
    'u4-q16': 'Smart Scheduler (Tie-Break PQ)',
    // Unit 5
    'u5-q1': 'Thread Class vs Runnable',
    'u5-q2': '3 Threads: Nums, Alpha, Symbols',
    'u5-q3': 'Thread Life Cycle (6 States)',
    'u5-q4': 'Race Condition: BankAccount',
    'u5-q5': 'synchronized BankAccount',
    'u5-q6': 'synchronized vs ReentrantLock',
    'u5-q7': 'Producer-Consumer (wait/notify)',
    'u5-q8': 'wait/notify Bugs & Best Rules',
    'u5-q9': 'Coding Standards & Javadoc',
    'u5-q10': 'JUnit 5 CalculatorTest',
    'u5-q11': 'Unit Testing & JUnit Benefits',
    'u5-q12': 'JDBC Connect, Insert & Select',
    'u5-q13': 'JDBC CRUD Operations',
    'u5-q14': 'SQLi vs PreparedStatement',
    'u5-q15': 'Java: Cloud, Micro, Big Data',
    'u5-q16': 'Employee DAO (JDBC + JUnit)'
  };

  const units = window.JAVA_GUIDE.units || [];
  const allQuestions = [];
  units.forEach((u) => {
    u.questions.forEach((q) => {
      allQuestions.push({ unit: u, q, id: `${u.id}-q${q.num}` });
    });
  });

  let doneSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]');
    if (Array.isArray(saved)) doneSet = new Set(saved);
  } catch (_) {}

  let currentFilter = 'all';
  let searchQuery = '';
  const collapsedUnits = new Set();
  // By default keep Unit 1 expanded and others expanded too unless searching?
  // Keeping Unit 1 expanded and others collapsed makes the sidebar super clean on first load!
  units.forEach((u, idx) => {
    if (idx > 0) collapsedUnits.add(u.id);
  });

  const navList = document.getElementById('navList');
  const mainContent = document.getElementById('mainContent');
  const progressText = document.getElementById('progressText');
  const progressFill = document.getElementById('progressFill');
  const searchInput = document.getElementById('searchInput');
  const clearSearch = document.getElementById('clearSearch');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');

  // ===== Desktop Sidebar Collapse + Drag-Resize (Saved in localStorage) =====
  const STORAGE_SIDEBAR_COLLAPSED = 'java80_sb_collapsed';
  const STORAGE_SIDEBAR_WIDTH = 'java80_sb_width';
  const MIN_SB_W = 220;
  const MAX_SB_W = 460;

  function applySidebarWidth(px) {
    const clamped = Math.max(MIN_SB_W, Math.min(MAX_SB_W, Math.round(px)));
    document.documentElement.style.setProperty('--sidebar-w', `${clamped}px`);
    if (!document.body.classList.contains('sidebar-collapsed')) {
      document.documentElement.style.setProperty('--sidebar-live-w', `${clamped}px`);
    }
    try { localStorage.setItem(STORAGE_SIDEBAR_WIDTH, String(clamped)); } catch (_) {}
  }

  function setSidebarCollapsed(collapsed) {
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    if (collapsed) {
      document.documentElement.style.setProperty('--sidebar-live-w', '0px');
    } else {
      const curW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sidebar-w'), 10) || 322;
      document.documentElement.style.setProperty('--sidebar-live-w', `${curW}px`);
    }
    try { localStorage.setItem(STORAGE_SIDEBAR_COLLAPSED, collapsed ? '1' : '0'); } catch (_) {}
  }

  try {
    const savedW = parseInt(localStorage.getItem(STORAGE_SIDEBAR_WIDTH) || '', 10);
    if (!Number.isNaN(savedW) && savedW >= MIN_SB_W && savedW <= MAX_SB_W) applySidebarWidth(savedW);
    if (localStorage.getItem(STORAGE_SIDEBAR_COLLAPSED) === '1') setSidebarCollapsed(true);
  } catch (_) {}

  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const reopenBtn = document.getElementById('sidebarReopenBtn');
  const resizer = document.getElementById('sidebarResizer');

  if (collapseBtn) collapseBtn.addEventListener('click', () => setSidebarCollapsed(true));
  if (reopenBtn) reopenBtn.addEventListener('click', () => setSidebarCollapsed(false));

  if (resizer) {
    let dragging = false;
    resizer.addEventListener('mousedown', (e) => {
      if (window.innerWidth <= 920) return;
      dragging = true;
      document.body.classList.add('resizing-sidebar');
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = sidebar.getBoundingClientRect();
      applySidebarWidth(e.clientX - rect.left);
    });
    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove('resizing-sidebar');
    });
  }

  // ===== Unlimited Browser-Native Text-to-Speech Engine (Zero API Limit) =====
  // Uses window.speechSynthesis with sentence chunking (<= 170 chars) so Chrome
  // never hits its 15-second utterance cutoff on long exam answers.
  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const tts = {
    playing: false,
    paused: false,
    scrubbing: false,
    runId: 0,
    chunks: [],
    chunkSecs: [],
    totalSecs: 0,
    index: 0,
    rate: 1.0,
    voiceURI: '',
    currentQId: null,
    currentLabel: ''
  };
  let ttsPlayerEl = null;
  let activeUtterance = null; // pinned so Chrome GC never kills onend mid-speech
  const STORAGE_VOICE = 'java80_voice_v2'; // v2: English-only voices (clears any saved hi-IN voice)
  try {
    localStorage.removeItem('java80_voice_v1');
    tts.voiceURI = localStorage.getItem(STORAGE_VOICE) || '';
  } catch (_) {}

  function estimateChunkSeconds(text, rate) {
    const words = Math.max(1, String(text || '').trim().split(/\s+/).length);
    return Math.max(1.2, (words / 2.55) / (rate || 1.0));
  }

  function computeChunkTimings() {
    tts.chunkSecs = tts.chunks.map((c) => estimateChunkSeconds(typeof c === 'string' ? c : c.text, tts.rate));
    tts.totalSecs = tts.chunkSecs.reduce((a, b) => a + b, 0);
  }

  let currentHighlightEl = null;
  function clearSpeechHighlight() {
    if (currentHighlightEl) {
      currentHighlightEl.classList.remove('tts-reading');
      currentHighlightEl = null;
    }
    document.querySelectorAll('.tts-reading').forEach((el) => el.classList.remove('tts-reading'));
  }

  function highlightSpeechTarget(selector) {
    if (!selector) { clearSpeechHighlight(); return; }
    const el = document.querySelector(selector);
    if (!el) return;
    if (currentHighlightEl === el) return;
    clearSpeechHighlight();
    el.classList.add('tts-reading');
    currentHighlightEl = el;
    // Smoothly auto-scroll so every active sentence glides into the comfortable reading zone
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const midY = (r.top + r.bottom) / 2;
    const topZone = vh * 0.2;
    const botZone = vh * 0.68;
    if (r.top < 20 || r.bottom > vh - 86 || midY < topZone || midY > botZone) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function elapsedSecondsAt(idx) {
    let s = 0;
    for (let i = 0; i < Math.min(idx, tts.chunkSecs.length); i++) s += tts.chunkSecs[i];
    return s;
  }

  function formatTime(sec) {
    const total = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  let ttsRestartTimer = null;
  function restartSpeechChunk(delayMs = 75) {
    if (ttsRestartTimer) {
      clearTimeout(ttsRestartTimer);
      ttsRestartTimer = null;
    }
    const restartIdx = tts.index;
    tts.runId++;
    const myRunId = tts.runId;
    if (ttsSupported) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    tts.index = restartIdx;
    // Chrome drops utterances if speak() runs synchronously right after cancel()
    ttsRestartTimer = setTimeout(() => {
      ttsRestartTimer = null;
      if (myRunId === tts.runId && tts.playing && !tts.paused) {
        speakNextChunk(myRunId);
      }
    }, delayMs);
  }

  function seekToChunk(newIdx, resumeIfPaused) {
    if (!tts.chunks.length) return;
    const clamped = Math.max(0, Math.min(tts.chunks.length - 1, newIdx));
    tts.index = clamped;
    if (resumeIfPaused) tts.paused = false;
    tts.playing = true;
    updateTtsPlayerUI();
    if (!tts.paused) restartSpeechChunk(75);
    else {
      tts.runId++;
      if (ttsRestartTimer) { clearTimeout(ttsRestartTimer); ttsRestartTimer = null; }
      if (ttsSupported) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    }
  }

  function skipBySeconds(deltaSecs) {
    if (!tts.chunks.length) return;
    computeChunkTimings();
    const curElapsed = elapsedSecondsAt(tts.index);
    const targetElapsed = Math.max(0, Math.min(tts.totalSecs, curElapsed + deltaSecs));
    let targetIdx = tts.index;
    if (deltaSecs > 0) {
      let acc = 0;
      targetIdx = tts.chunks.length - 1;
      for (let i = 0; i < tts.chunkSecs.length; i++) {
        acc += tts.chunkSecs[i];
        if (acc >= targetElapsed) { targetIdx = i; break; }
      }
      if (targetIdx === tts.index && tts.index < tts.chunks.length - 1) targetIdx++;
    } else {
      let acc = 0;
      targetIdx = 0;
      for (let i = 0; i < tts.chunkSecs.length; i++) {
        if (acc + tts.chunkSecs[i] > targetElapsed) { targetIdx = i; break; }
        acc += tts.chunkSecs[i];
      }
      if (targetIdx === tts.index && tts.index > 0) targetIdx--;
    }
    seekToChunk(targetIdx, false);
  }

  function ensureTtsPlayer() {
    if (ttsPlayerEl) return ttsPlayerEl;
    const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
    const el = document.createElement('div');
    el.id = 'ttsPlayer';
    el.className = 'tts-player';
    el.hidden = true;
    el.innerHTML = `
      <div class="tts-bar">
        <button type="button" class="tts-ctrl-btn" id="ttsBack10" title="Back 10s" aria-label="Back 10 seconds">−10</button>
        <button type="button" class="tts-ctrl-btn primary" id="ttsPlayPause" title="Pause / Resume" aria-label="Pause or resume">❚❚</button>
        <button type="button" class="tts-ctrl-btn" id="ttsFwd10" title="Forward 10s" aria-label="Forward 10 seconds">+10</button>
        <span class="tts-time" id="ttsElapsed">0:00</span>
        <input type="range" id="ttsScrub" class="tts-scrub" min="0" max="0" value="0" step="1" aria-label="Skip through narration" />
        <span class="tts-time" id="ttsTotal">0:00</span>
        <button type="button" class="tts-ctrl-btn rate" id="ttsRateBtn" title="Click to change speed">1.0×</button>
        <button type="button" class="tts-ctrl-btn voice-btn" id="ttsVoiceBtn" title="Choose voice (Indian English prioritized)" aria-label="Choose voice">🎙</button>
        <button type="button" class="tts-ctrl-btn danger stop" id="ttsStop" title="Stop" aria-label="Stop narration">×</button>
      </div>
      <div class="tts-voice-menu" id="ttsVoiceMenu" hidden></div>
      <div class="tts-error" id="ttsError" hidden></div>
    `;
    document.body.appendChild(el);
    ttsPlayerEl = el;

    el.querySelector('#ttsBack10').addEventListener('click', () => skipBySeconds(-10));
    el.querySelector('#ttsFwd10').addEventListener('click', () => skipBySeconds(10));
    el.querySelector('#ttsPlayPause').addEventListener('click', toggleTtsPause);
    el.querySelector('#ttsStop').addEventListener('click', () => stopSpeech(true));

    const scrub = el.querySelector('#ttsScrub');
    scrub.addEventListener('input', () => {
      tts.scrubbing = true;
      const previewIdx = Math.max(0, Math.min(tts.chunks.length - 1, parseInt(scrub.value, 10) || 0));
      const pct = tts.chunks.length > 1 ? (previewIdx / (tts.chunks.length - 1)) * 100 : 0;
      scrub.style.setProperty('--scrub-pct', `${pct}%`);
      computeChunkTimings();
      el.querySelector('#ttsElapsed').textContent = formatTime(elapsedSecondsAt(previewIdx));
      const previewItem = tts.chunks[previewIdx];
      if (previewItem && previewItem.target) highlightSpeechTarget(previewItem.target);
    });
    scrub.addEventListener('change', () => {
      tts.scrubbing = false;
      const targetIdx = parseInt(scrub.value, 10) || 0;
      seekToChunk(targetIdx, false);
    });

    const rateBtn = el.querySelector('#ttsRateBtn');
    rateBtn.addEventListener('click', () => {
      const curPos = RATES.findIndex((r) => Math.abs(r - tts.rate) < 0.01);
      const nextRate = RATES[(curPos + 1) % RATES.length];
      tts.rate = nextRate;
      rateBtn.textContent = `${Number.isInteger(nextRate) ? nextRate.toFixed(1) : nextRate}×`;
      computeChunkTimings();
      if (tts.playing && !tts.paused) {
        restartSpeechChunk(75);
      } else {
        updateTtsPlayerUI();
      }
    });

    const voiceBtn = el.querySelector('#ttsVoiceBtn');
    const voiceMenu = el.querySelector('#ttsVoiceMenu');
    voiceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      populateVoices();
      voiceMenu.hidden = !voiceMenu.hidden;
    });
    document.addEventListener('click', (e) => {
      if (voiceMenu && !voiceMenu.hidden && !el.contains(e.target)) {
        voiceMenu.hidden = true;
      }
    });

    populateVoices();
    if (ttsSupported && typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', populateVoices);
    }
    return el;
  }

  // Strictly English-only voice filter — NEVER selects or lists Hindi (hi-IN) or non-English voices!
  const NON_ENGLISH_NAME_RE = /hindi|हिन्दी|hinglish|marathi|gujarati|tamil|telugu|bengali|bangla|kannada|malayalam|punjabi|urdu|sanskrit|odia|assamese|nepali/i;
  const INDIAN_ENGLISH_NAME_RE = /\b(india|indian|heera|ravi|neerja|prabhat|rishi|veena|isha|kajal|aditi|raveena|tara|ananya|kavya)\b/i;

  function isEnglishVoice(v) {
    if (!v) return false;
    const lang = String(v.lang || '').trim().toLowerCase();
    const name = String(v.name || '').trim();
    if (!/^en([-_]|$)/.test(lang)) return false;
    if (NON_ENGLISH_NAME_RE.test(name)) return false;
    return true;
  }

  function isIndianEnglishVoice(v) {
    if (!isEnglishVoice(v)) return false;
    const lang = String(v.lang || '').trim().toLowerCase();
    const name = String(v.name || '').trim();
    return /^en[-_]in\b/.test(lang) || INDIAN_ENGLISH_NAME_RE.test(name);
  }

  function rankVoice(v) {
    if (!isEnglishVoice(v)) return 99; // Strictly exclude all non-English (incl. Hindi) voices
    const name = String(v.name || '').toLowerCase();
    // 0: Indian English ONLY (highest priority!)
    if (isIndianEnglishVoice(v)) return 0;
    // 1: Other English voices (prefer Google/Natural/Neural)
    if (/google|natural|neural|aria|samantha|daniel|serena|oliver/.test(name)) return 1;
    // 2: All other English voices
    return 2;
  }

  function populateVoices() {
    if (!ttsSupported) return;
    const allVoices = window.speechSynthesis.getVoices() || [];
    const englishVoices = allVoices
      .filter(isEnglishVoice)
      .sort((a, b) => rankVoice(a) - rankVoice(b) || a.name.localeCompare(b.name));

    // Drop any saved voice that is missing or not strictly English
    if (allVoices.length && (!tts.voiceURI || !englishVoices.some((v) => v.voiceURI === tts.voiceURI))) {
      tts.voiceURI = englishVoices[0] ? englishVoices[0].voiceURI : '';
      try {
        if (tts.voiceURI) localStorage.setItem(STORAGE_VOICE, tts.voiceURI);
        else localStorage.removeItem(STORAGE_VOICE);
      } catch (_) {}
    }
    if (!ttsPlayerEl) return;
    const menu = ttsPlayerEl.querySelector('#ttsVoiceMenu');
    if (!menu) return;
    if (!englishVoices.length) {
      menu.innerHTML = `<div class="tts-voice-menu-title">English-Only Voices</div><div class="tts-voice-opt" style="cursor:default;opacity:0.75;"><span>Default English (en-IN)</span><small>en-IN</small></div>`;
      return;
    }
    const hasIN = englishVoices.some(isIndianEnglishVoice);
    const noteHtml = hasIN
      ? ''
      : `<div class="tts-voice-note">No Indian English (en-IN) voice is installed on this OS — showing English-only voices (no Hindi). Open in Microsoft Edge, Android Chrome, or macOS Safari for a built-in Indian English speaker.</div>`;
    menu.innerHTML = `<div class="tts-voice-menu-title">${hasIN ? 'Indian English &amp; English Voices' : 'English Voices Only (no Hindi)'}</div>` +
      englishVoices.map((v) => {
        const isIN = isIndianEnglishVoice(v);
        const active = v.voiceURI === tts.voiceURI;
        return `<button type="button" class="tts-voice-opt ${active ? 'active' : ''}" data-uri="${esc(v.voiceURI)}">
          <span>${isIN ? '🇮🇳 ' : ''}${esc(v.name)}</span>
          <small>${esc(v.lang)}</small>
        </button>`;
      }).join('') + noteHtml;
    menu.querySelectorAll('.tts-voice-opt').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        tts.voiceURI = btn.getAttribute('data-uri');
        try { localStorage.setItem(STORAGE_VOICE, tts.voiceURI); } catch (_) {}
        menu.hidden = true;
        populateVoices();
        if (tts.playing && !tts.paused) {
          restartSpeechChunk(75);
        } else if (tts.playing && tts.paused) {
          // Clicking a voice while paused resumes previewing in the chosen voice cleanly
          tts.paused = false;
          updateTtsPlayerUI();
          restartSpeechChunk(75);
        }
      });
    });
  }

  function cleanForSpeech(raw) {
    return String(raw || '')
      .replace(/[\u0900-\u097F]+/g, ' ') // safeguard: strip any Devanagari script
      .replace(/O\(n²\)/g, 'O of n squared')
      .replace(/O\(n³\)/g, 'O of n cubed')
      .replace(/O\(n\)/g, 'O of n')
      .replace(/O\(1\)/g, 'O of 1')
      .replace(/O\(log n\)/g, 'O of log n')
      .replace(/²/g, ' squared')
      .replace(/³/g, ' cubed')
      .replace(/[’‘]/g, "'")
      .replace(/<->|↔/g, ' goes back and forth to ')
      .replace(/⇄/g, ' exchanges with ')
      .replace(/->|→|⇒/g, ' to ')
      .replace(/←/g, ' from ')
      .replace(/↑/g, ' ascending ')
      .replace(/↓/g, ' descending ')
      .replace(/(\d)\s*–\s*(\d)/g, '$1 to $2')
      .replace(/−/g, ' minus ')
      .replace(/–|—/g, ', ')
      .replace(/≈/g, ' approximately ')
      .replace(/×/g, ' times ')
      .replace(/!=/g, ' not equal to ')
      .replace(/==/g, ' equals ')
      .replace(/>=/g, ' greater than or equal to ')
      .replace(/<=/g, ' less than or equal to ')
      .replace(/&&/g, ' and ')
      .replace(/\|\|/g, ' or ')
      .replace(/[•·✦◈⊞λ●✓○⚡▶▾❚]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitIntoChunks(text, maxLen = 140) {
    const cleaned = cleanForSpeech(text);
    if (!cleaned) return [];
    const sentences = cleaned.match(/[^.!?\n]+[.!?]?/g) || [cleaned];
    const out = [];
    for (const rawS of sentences) {
      const s = rawS.trim();
      if (!s) continue;
      if (s.length <= maxLen) {
        out.push(s);
      } else {
        // Split long sentences on commas/semicolons, then words
        const parts = s.split(/(?<=[,;:])\s+/);
        let cur = '';
        for (const p of parts) {
          if ((cur + ' ' + p).trim().length <= maxLen) {
            cur = (cur + ' ' + p).trim();
          } else {
            if (cur) out.push(cur);
            if (p.length <= maxLen) {
              cur = p;
            } else {
              const words = p.split(/\s+/);
              cur = '';
              for (const w of words) {
                if ((cur + ' ' + w).trim().length <= maxLen) cur = (cur + ' ' + w).trim();
                else { if (cur) out.push(cur); cur = w; }
              }
            }
          }
        }
        if (cur) out.push(cur);
      }
    }
    return out;
  }

  function codeToReadableSpeech(code) {
    return String(code || '')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .replace(/\/\/([^\n]*)/g, '. Comment: $1. ')
      .replace(/\bSystem\.out\.println\b/g, 'print line')
      .replace(/\bSystem\.out\.print\b/g, 'print')
      .replace(/\bpublic static void main\s*\([^)]*\)/g, 'main method')
      .replace(/\{/g, ', open block, ')
      .replace(/\}/g, ', close block. ')
      .replace(/;/g, '. ')
      .replace(/\(\s*\)/g, ' ')
      .replace(/[()[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function diagramToSpeech(d) {
    if (!d) return [];
    const lines = ['Visual recall diagram.'];
    if (d.title) lines.push(d.title + '.');
    if (d.type === 'flow' && d.steps) {
      d.steps.forEach((s, i) => {
        const lbl = typeof s === 'string' ? s : s.label;
        const sub = typeof s === 'string' ? '' : (s.sub || '');
        lines.push(`Step ${i + 1}: ${lbl}${sub ? ', ' + sub : ''}.`);
      });
    } else if (d.type === 'nested' && d.layers) {
      d.layers.forEach((l) => lines.push(`${l.label}: ${l.sub || ''}.`));
    } else if (d.type === 'boxes' && d.items) {
      d.items.forEach((it) => lines.push(`${it.label}: ${(it.sub || '').replace(/\n/g, ', ')}.`));
    } else if (d.type === 'tree' && d.branches) {
      lines.push(`Root: ${d.root}.`);
      d.branches.forEach((b) => {
        lines.push(`${b.label}${(b.children && b.children.length) ? ' contains ' + b.children.join(', ') : ''}.`);
      });
    }
    if (d.caption) lines.push(d.caption);
    return lines;
  }

  function tableToSpeech(tbl) {
    if (!tbl || !tbl.rows || !tbl.rows.length) return [];
    const lines = [`${tbl.title || 'Comparison table'}.`];
    tbl.rows.forEach((r) => {
      lines.push(tbl.headers.map((h, i) => `${h}: ${r[i] || ''}`).join(', ') + '.');
    });
    return lines;
  }

  function buildQuestionSpeechScript(unit, q) {
    const items = []; // [{ text, target }]
    const push = (text, target) => {
      if (!text) return;
      splitIntoChunks(text, 140).forEach((c) => items.push({ text: c, target }));
    };

    push(`${unit.shortTitle}, Question ${q.num}. ${q.question}`, '.q-title-card');

    const qConcepts = (window.JAVA_GUIDE.concepts && window.JAVA_GUIDE.concepts[`${unit.id}-q${q.num}`]) || [];
    if (qConcepts.length) {
      push('Key concepts used.', '#sec-meaning .concepts-block');
      qConcepts.forEach(([term, def], i) => {
        push(`${term}: ${def}`, `#sec-meaning .concept-item:nth-child(${i + 1})`);
      });
    }
    if (q.easy && q.easy.length) {
      push('Easy meaning.', '#sec-meaning');
      q.easy.forEach((pt, i) => push(pt, `#sec-meaning ul li:nth-child(${i + 1})`));
    }
    if (q.cpp) push(`C plus plus connection. ${q.cpp}`, '#sec-meaning .cpp-box');

    if (q.diagram) {
      const d = q.diagram;
      push(`Visual recall diagram.${d.title ? ' ' + d.title + '.' : ''}`, '#sec-diagram');
      if (d.type === 'flow' && d.steps) {
        d.steps.forEach((s, i) => {
          const lbl = typeof s === 'string' ? s : s.label;
          const sub = typeof s === 'string' ? '' : (s.sub || '');
          push(`Step ${i + 1}: ${lbl}${sub ? ', ' + sub : ''}.`, `#sec-diagram .cd-node:nth-of-type(${i + 1})`);
        });
      } else if (d.type === 'nested' && d.layers) {
        d.layers.forEach((l) => push(`${l.label}: ${l.sub || ''}.`, '#sec-diagram'));
      } else if (d.type === 'boxes' && d.items) {
        d.items.forEach((it, i) => {
          push(`${it.label}: ${(it.sub || '').replace(/\n/g, ', ')}.`, `#sec-diagram .cd-tile:nth-child(${i + 1})`);
        });
      } else if (d.type === 'tree' && d.branches) {
        push(`Root: ${d.root}.`, '#sec-diagram .cd-tree-root');
        d.branches.forEach((b, i) => {
          push(`${b.label}${(b.children && b.children.length) ? ' contains ' + b.children.join(', ') : ''}.`, `#sec-diagram .cd-tree-col:nth-child(${i + 1})`);
        });
      }
      if (d.caption) push(d.caption, '#sec-diagram .diagram-caption');
    }

    if (q.table && q.table.rows && q.table.rows.length) {
      push(`${q.table.title || 'Comparison table'}.`, '#sec-table');
      q.table.rows.forEach((r, i) => {
        const line = q.table.headers.map((h, hi) => `${h}: ${r[hi] || ''}`).join(', ') + '.';
        push(line, `#sec-table tbody tr:nth-child(${i + 1})`);
      });
    }
    if (q.extraTable && q.extraTable.rows && q.extraTable.rows.length) {
      push(`${q.extraTable.title || 'Additional table'}.`, '#sec-table-extra');
      q.extraTable.rows.forEach((r, i) => {
        const line = q.extraTable.headers.map((h, hi) => `${h}: ${r[hi] || ''}`).join(', ') + '.';
        push(line, `#sec-table-extra tbody tr:nth-child(${i + 1})`);
      });
    }

    if (q.syntax) {
      push('General syntax.', '#sec-syntax');
      push(codeToReadableSpeech(q.syntax), '#sec-syntax .syntax-block');
    }
    if (q.code) {
      push('Java program.', '#sec-code .code-frame');
      push(codeToReadableSpeech(q.code), '#sec-code .code-frame');
    }
    if (q.output) {
      push(`Expected output. ${q.output.replace(/\n+/g, '. ')}`, '#sec-code .output-block');
    }
    if (q.explain && q.explain.length) {
      push('Step by step explanation.', '#sec-code');
      q.explain.forEach((e, i) => push(e, `#sec-code ul li:nth-child(${i + 1})`));
    }
    if (q.extraCode) {
      push(`${q.extraCodeTitle || 'Additional example'}.`, '#sec-extra-code');
      push(codeToReadableSpeech(q.extraCode), '#sec-extra-code .code-frame');
    }
    if (q.memory) {
      push(`Remember in exam. ${q.memory}`, '#sec-recall');
    }
    return items;
  }

  function updateListenButtonUI() {
    const btn = document.getElementById('listenBtn');
    if (!btn) return;
    const activeHere = tts.playing && tts.currentQId === btn.getAttribute('data-qid');
    btn.classList.toggle('is-playing', activeHere && !tts.paused);
    if (activeHere && !tts.paused) {
      btn.innerHTML = `<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span><span>Stop Listening</span>`;
    } else if (activeHere && tts.paused) {
      btn.innerHTML = `<span>▶</span><span>Resume Audio</span>`;
    } else {
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><span>Listen</span>`;
    }
  }

  function updateTtsPlayerUI(errorMsg) {
    const el = ensureTtsPlayer();
    const ppBtn = el.querySelector('#ttsPlayPause');
    const backBtn = el.querySelector('#ttsBack10');
    const fwdBtn = el.querySelector('#ttsFwd10');
    const rateBtn = el.querySelector('#ttsRateBtn');
    const scrub = el.querySelector('#ttsScrub');
    const elapsedEl = el.querySelector('#ttsElapsed');
    const totalEl = el.querySelector('#ttsTotal');
    const errEl = el.querySelector('#ttsError');

    computeChunkTimings();
    const count = tts.chunks.length;
    const pct = count > 1 ? Math.round((Math.min(tts.index, count - 1) / (count - 1)) * 100) : 0;

    if (!tts.scrubbing) {
      scrub.max = Math.max(0, count - 1);
      scrub.value = Math.min(tts.index, Math.max(0, count - 1));
      scrub.style.setProperty('--scrub-pct', `${pct}%`);
      elapsedEl.textContent = formatTime(elapsedSecondsAt(tts.index));
    }
    totalEl.textContent = formatTime(tts.totalSecs);
    scrub.disabled = count === 0;

    rateBtn.textContent = `${Number.isInteger(tts.rate) ? tts.rate.toFixed(1) : tts.rate}×`;
    ppBtn.textContent = tts.paused ? '▶' : '❚❚';
    ppBtn.disabled = !tts.playing;
    ppBtn.style.opacity = tts.playing ? '1' : '0.45';
    backBtn.disabled = count === 0;
    fwdBtn.disabled = count === 0;

    if (errorMsg) {
      errEl.textContent = errorMsg;
      errEl.hidden = false;
    } else {
      errEl.hidden = true;
    }
    updateListenButtonUI();
  }

  function speakNextChunk(runId) {
    if (runId !== tts.runId || !tts.playing || tts.paused) return;
    if (tts.index >= tts.chunks.length) {
      // Finished the whole question!
      const el = ensureTtsPlayer();
      const scrub = el.querySelector('#ttsScrub');
      scrub.style.setProperty('--scrub-pct', '100%');
      scrub.value = scrub.max;
      el.querySelector('#ttsElapsed').textContent = formatTime(tts.totalSecs);
      tts.playing = false;
      tts.paused = false;
      clearSpeechHighlight();
      updateListenButtonUI();
      setTimeout(() => {
        if (!tts.playing && ttsPlayerEl) ttsPlayerEl.hidden = true;
      }, 1500);
      return;
    }

    const curItem = tts.chunks[tts.index];
    const chunkText = typeof curItem === 'string' ? curItem : curItem.text;
    const chunkTarget = typeof curItem === 'string' ? null : curItem.target;
    highlightSpeechTarget(chunkTarget);

    updateTtsPlayerUI();
    const utt = new SpeechSynthesisUtterance(chunkText);
    activeUtterance = utt; // prevent Chrome GC from dropping onend
    utt.rate = tts.rate;
    const voices = (window.speechSynthesis.getVoices() || []).filter(isEnglishVoice);
    const chosen = voices.find((v) => v.voiceURI === tts.voiceURI)
      || voices.find(isIndianEnglishVoice)
      || voices[0];
    if (chosen) {
      utt.voice = chosen;
      utt.lang = chosen.lang;
    } else {
      utt.lang = 'en-IN';
    }

    const startedAt = Date.now();

    utt.onend = () => {
      if (runId !== tts.runId || !tts.playing || tts.paused) return;
      // Guard against environments with 0 speech voices where onend fires instantly & silently
      if (Date.now() - startedAt < 120 && chunkText.length >= 20) {
        activeUtterance = null;
        tts.playing = false;
        tts.paused = false;
        updateTtsPlayerUI(
          'No active speech voice in this browser pane (0 OS voices). Open index.html directly in Chrome, Edge, Safari, or on your phone for free, unlimited audio narration with no API limit.'
        );
        return;
      }
      tts.index++;
      setTimeout(() => speakNextChunk(runId), 35);
    };
    utt.onerror = (ev) => {
      if (runId !== tts.runId) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      activeUtterance = null;
      tts.playing = false;
      tts.paused = false;
      updateTtsPlayerUI(
        'Browser speech synthesis reported no active OS voice on this device. Open index.html in Chrome, Edge, Safari, or Android for free unlimited offline audio.'
      );
    };

    try {
      window.speechSynthesis.speak(utt);
    } catch (_) {
      tts.playing = false;
      updateTtsPlayerUI('Speech synthesis could not start in this browser.');
    }
  }

  function startSpeechForQuestion(unit, q, qid) {
    const el = ensureTtsPlayer();
    el.hidden = false;

    if (!ttsSupported) {
      tts.playing = false;
      tts.currentLabel = `${unit.shortTitle} · Q${q.num}`;
      updateTtsPlayerUI('Your browser does not support Web Speech synthesis. Open in Chrome, Edge, or Safari.');
      return;
    }

    // If currently playing THIS same question, clicking Listen acts as Stop
    if (tts.playing && tts.currentQId === qid && !tts.paused) {
      stopSpeech(true);
      return;
    }
    if (tts.playing && tts.currentQId === qid && tts.paused) {
      toggleTtsPause();
      return;
    }

    stopSpeech(false);
    populateVoices();

    tts.chunks = buildQuestionSpeechScript(unit, q);
    tts.index = 0;
    tts.playing = true;
    tts.paused = false;
    tts.currentQId = qid;
    tts.currentLabel = `${unit.shortTitle} · Q${q.num} — Full Question Narration`;
    tts.runId++;

    // Gentle hint if OS truly has zero voices
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) {
      updateTtsPlayerUI('No OS speech voice found on this device yet — if audio is silent, open index.html in Chrome/Edge/Safari on your laptop or phone.');
    } else {
      updateTtsPlayerUI();
    }

    speakNextChunk(tts.runId);
  }

  function toggleTtsPause() {
    if (!ttsSupported || !tts.playing) return;
    if (!tts.paused) {
      tts.paused = true;
      tts.runId++;
      try { window.speechSynthesis.cancel(); } catch (_) {}
      updateTtsPlayerUI();
    } else {
      tts.paused = false;
      tts.runId++;
      updateTtsPlayerUI();
      speakNextChunk(tts.runId);
    }
  }

  function stopSpeech(hideBar) {
    if (ttsRestartTimer) {
      clearTimeout(ttsRestartTimer);
      ttsRestartTimer = null;
    }
    tts.runId++;
    tts.playing = false;
    tts.paused = false;
    tts.index = 0;
    if (ttsSupported) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (hideBar && ttsPlayerEl) ttsPlayerEl.hidden = true;
    activeUtterance = null;
    clearSpeechHighlight();
    updateListenButtonUI();
  }

  window.addEventListener('beforeunload', () => stopSpeech(true));

  // ===== Theme (Instant, Flicker-Free, Synced Across Tabs) =====
  let themeSwitchTimer = null;
  function normalizeTheme(val) {
    return val === 'dark' ? 'dark' : 'light';
  }
  function updateThemeToggleUI(theme) {
    const isDark = theme === 'dark';
    const nextLabel = isDark ? 'Switch to Light theme' : 'Switch to Dark theme';
    ['themeToggle', 'themeToggleMobile'].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', nextLabel);
      btn.setAttribute('title', nextLabel);
    });
    const csMeta = document.getElementById('colorSchemeMeta');
    if (csMeta) csMeta.setAttribute('content', isDark ? 'only dark' : 'only light');
    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', isDark ? '#141224' : '#d9d6f4');
  }
  function applyTheme(theme, persist = true) {
    const next = normalizeTheme(theme);
    const isDark = next === 'dark';
    const bgHex = isDark ? '#141224' : '#d9d6f4';
    const fgHex = isDark ? '#f6f5ff' : '#18182b';
    const html = document.documentElement;
    const body = document.body;
    if (themeSwitchTimer) {
      clearTimeout(themeSwitchTimer);
      themeSwitchTimer = null;
    }
    html.classList.add('theme-switching');
    html.setAttribute('data-theme', next);
    html.style.colorScheme = 'only ' + next;
    html.style.backgroundColor = bgHex;
    html.style.color = fgHex;
    if (body) {
      body.setAttribute('data-theme', next);
      body.style.colorScheme = 'only ' + next;
      body.style.backgroundColor = bgHex;
      body.style.color = fgHex;
    }
    updateThemeToggleUI(next);
    // Atomic full-viewport tile repaint (prevents mixed black/white GPU tiles in Chrome/WebView!)
    const scrollY = window.scrollY || 0;
    if (body && body.style) {
      const prevVis = body.style.visibility;
      body.style.visibility = 'hidden';
      void html.offsetHeight;
      body.style.visibility = prevVis;
    } else {
      void html.offsetHeight;
    }
    if (scrollY) window.scrollTo(0, scrollY);
    themeSwitchTimer = setTimeout(() => {
      html.classList.remove('theme-switching');
      themeSwitchTimer = null;
    }, 60);
    if (persist) {
      try { localStorage.setItem(STORAGE_THEME, next); } catch (_) {}
    }
  }
  // Always open in Light theme first when loading the URL; toggling stays active during the session
  try {
    ['java80_theme_v1', 'java80_theme_v2', 'java80_theme_v3', 'java80_theme_v4'].forEach((k) => localStorage.removeItem(k));
  } catch (_) {}
  applyTheme('light', false);
  function toggleTheme() {
    const cur = normalizeTheme(document.documentElement.getAttribute('data-theme'));
    applyTheme(cur === 'dark' ? 'light' : 'dark', false);
  }
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);
  document.getElementById('themeToggleMobile').addEventListener('click', toggleTheme);

  // ===== Mobile drawer =====
  function closeDrawer() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  }
  document.getElementById('menuToggle').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('show');
  });
  backdrop.addEventListener('click', closeDrawer);

  // ===== Escape HTML =====
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // ===== Lightweight Java Syntax Highlighter =====
  function highlightJava(code) {
    const raw = esc(code);
    const regex = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b(?:public|private|protected|class|interface|extends|implements|static|final|void|return|new|if|else|for|while|do|switch|case|default|break|continue|try|catch|finally|throw|throws|import|package|this|super|abstract|synchronized|yield|module|requires|exports|boolean|true|false|null|int|double|float|char|long|short|byte)\b|\b(?:String|StringBuilder|StringBuffer|System|Scanner|Object|Integer|Double|Math|Arrays|Collections|ArrayList|LinkedList|HashSet|LinkedHashSet|TreeSet|HashMap|LinkedHashMap|TreeMap|Queue|PriorityQueue|Comparable|Comparator|List|Set|Map|Thread|Runnable|ReentrantLock|Exception|RuntimeException|ArithmeticException|NullPointerException|ArrayIndexOutOfBoundsException|InterruptedException|IOException|FileNotFoundException|SQLException|FileReader|FileWriter|BufferedReader|BufferedWriter|FileInputStream|FileOutputStream|BufferedInputStream|BufferedOutputStream|DriverManager|Connection|Statement|PreparedStatement|ResultSet)\b|\b\d+(?:\.\d+)?\b)/g;
    const kwSet = new Set(['public','private','protected','class','interface','extends','implements','static','final','void','return','new','if','else','for','while','do','switch','case','default','break','continue','try','catch','finally','throw','throws','import','package','this','super','abstract','synchronized','yield','module','requires','exports','boolean','true','false','null','int','double','float','char','long','short','byte']);
    return raw.replace(regex, (m) => {
      if (m.startsWith('//') || m.startsWith('/*')) return `<span class="tok-com">${m}</span>`;
      if (m.startsWith('"') || m.startsWith("'")) return `<span class="tok-str">${m}</span>`;
      if (m.startsWith('@')) return `<span class="tok-ann">${m}</span>`;
      if (/^\d/.test(m)) return `<span class="tok-num">${m}</span>`;
      if (kwSet.has(m)) return `<span class="tok-kw">${m}</span>`;
      return `<span class="tok-type">${m}</span>`;
    });
  }

  // Wrap syntax-highlighted code lines with crisp line numbers
  function formatCodeLines(code) {
    const highlighted = highlightJava(code);
    return highlighted.split('\n').map((line, i) =>
      `<span class="code-line"><span class="ln">${i + 1}</span><span class="lc">${line || ' '}</span></span>`
    ).join('');
  }

  // ===== Save Done =====
  function saveDone() {
    try { localStorage.setItem(STORAGE_DONE, JSON.stringify([...doneSet])); } catch (_) {}
    updateProgress();
  }
  function updateProgress() {
    const total = allQuestions.length;
    const done = doneSet.size;
    progressText.textContent = `${done} / ${total} done`;
    progressFill.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
  }

  // Map diagram hex colors to cohesive pastel clay tones (Light + Dark aware)
  function clayTone(hex) {
    const h = String(hex || '').toLowerCase();
    if (h.includes('16a34a') || h.includes('22c55e') || h.includes('10b981')) return 'mint';
    if (h.includes('dc2626') || h.includes('ef4444') || h.includes('e11d48')) return 'rose';
    if (h.includes('d97706') || h.includes('f59e0b') || h.includes('ea580c')) return 'peach';
    if (h.includes('7c3aed') || h.includes('8b5cf6') || h.includes('6366f1')) return 'lilac';
    if (h.includes('0891b2') || h.includes('06b6d4') || h.includes('0284c7')) return 'cyan';
    if (h.includes('64748b') || h.includes('475569')) return 'slate';
    return 'sky';
  }

  // ===== Render Eye-Catching 3D Claymorphism Visual Diagrams =====
  function renderDiagram(d, accentColor) {
    if (!d) return '';
    const defaultTone = clayTone(accentColor);
    let body = '';

    if (d.type === 'svg') {
      body = d.html;
    } else if (d.type === 'flow') {
      const steps = d.steps || [];
      const isCol = d.direction === 'col';
      body = `<div class="cd-flow ${isCol ? 'col' : 'row'}">` + steps.map((s, i) => {
        const label = typeof s === 'string' ? s : s.label;
        const sub = typeof s === 'string' ? '' : (s.sub || '');
        const tone = clayTone((typeof s !== 'string' && s.color) || accentColor);
        const arrow = i < steps.length - 1
          ? `<span class="cd-arrow" aria-hidden="true">${isCol ? '↓' : '→'}</span>`
          : '';
        return `
          <div class="cd-node tone-${tone}">
            <span class="cd-step-badge">${String(i + 1).padStart(2, '0')}</span>
            <div class="cd-node-body">
              <div class="cd-node-title">${esc(label)}</div>
              ${sub ? `<div class="cd-node-sub">${esc(sub)}</div>` : ''}
            </div>
          </div>${arrow}`;
      }).join('') + `</div>`;
    } else if (d.type === 'nested') {
      const layers = d.layers || [];
      // Build Russian-doll clay cards from innermost outward
      let inner = '';
      for (let i = layers.length - 1; i >= 0; i--) {
        const l = layers[i];
        const tone = clayTone(l.color || accentColor);
        inner = `
          <div class="cd-nest-layer tone-${tone}">
            <div class="cd-nest-head">
              <span class="cd-nest-pill">${esc(l.label)}</span>
              ${l.sub ? `<span class="cd-nest-sub">${esc(l.sub)}</span>` : ''}
            </div>
            ${inner}
          </div>`;
      }
      body = `<div class="cd-nest">${inner}</div>`;
    } else if (d.type === 'boxes') {
      const items = d.items || [];
      const cols = Math.min(items.length, d.cols || 3);
      body = (d.title ? `<div class="cd-title">${esc(d.title)}</div>` : '') +
        `<div class="cd-grid" style="--cd-cols:${cols}">` + items.map((it) => {
          const tone = clayTone(it.color || accentColor);
          const subLines = it.sub ? String(it.sub).split('\n').map((ln) => `<div>${esc(ln)}</div>`).join('') : '';
          return `
            <div class="cd-tile tone-${tone}">
              <div class="cd-tile-head">
                <span class="cd-tile-dot"></span>
                <span class="cd-tile-title">${esc(it.label)}</span>
              </div>
              ${subLines ? `<div class="cd-tile-sub">${subLines}</div>` : ''}
            </div>`;
        }).join('') + `</div>`;
    } else if (d.type === 'tree') {
      const branches = d.branches || [];
      body = `
        <div class="cd-tree">
          <div class="cd-tree-root tone-${defaultTone}">${esc(d.root)}</div>
          <div class="cd-tree-stem" aria-hidden="true"></div>
          <div class="cd-tree-branches" style="--cd-bcols:${Math.min(4, Math.max(1, branches.length))}">
            ${branches.map((b) => {
              const tone = clayTone(b.color || accentColor);
              const kids = (b.children || []).map((k) => `<div class="cd-tree-kid">${esc(k)}</div>`).join('');
              return `
                <div class="cd-tree-col tone-${tone}">
                  <div class="cd-tree-branch">${esc(b.label)}</div>
                  ${kids ? `<div class="cd-tree-kids">${kids}</div>` : ''}
                </div>`;
            }).join('')}
          </div>
        </div>`;
    }

    return `
      <div class="section-card" id="sec-diagram">
        <div class="section-head">
          <span class="sec-icon diagram">◈</span>
          <h3>Visual Recall Diagram</h3>
        </div>
        <div class="diagram-wrap">
          ${body}
          ${d.caption ? `<div class="diagram-caption">${esc(d.caption)}</div>` : ''}
        </div>
      </div>`;
  }

  // ===== Parse Hash Route =====
  function parseRoute() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    if (!h || h === 'overview') return { type: 'overview' };
    const m = h.match(/^(u\d+)\/q(\d+)$/);
    if (m) {
      const idx = allQuestions.findIndex((item) => item.unit.id === m[1] && String(item.q.num) === m[2]);
      if (idx !== -1) return { type: 'question', idx };
    }
    return { type: 'overview' };
  }

  // ===== Render Sidebar =====
  function renderSidebar() {
    const route = parseRoute();
    const activeId = route.type === 'question' ? allQuestions[route.idx].id : 'overview';
    const qLower = searchQuery.trim().toLowerCase();

    let html = `
      <a href="#/overview" class="nav-overview-link ${activeId === 'overview' ? 'active' : ''}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;opacity:0.75;"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        <span>Start Here · C++ → Java Plan</span>
      </a>
    `;

    let shownCount = 0;
    units.forEach((u) => {
      const filteredQs = u.questions.filter((q) => {
        const id = `${u.id}-q${q.num}`;
        const isDone = doneSet.has(id);
        if (currentFilter === 'done' && !isDone) return false;
        if (currentFilter === 'todo' && isDone) return false;
        if (qLower) {
          const shortLbl = SIDEBAR_SUMMARIES[id] || '';
          const hay = `${u.title} q${q.num} ${shortLbl} ${q.question} ${q.tags || ''} ${q.memory || ''}`.toLowerCase();
          return hay.includes(qLower);
        }
        return true;
      });

      if (qLower || currentFilter !== 'all') {
        if (!filteredQs.length) return;
      }

      shownCount += filteredQs.length;
      const doneInUnit = u.questions.filter((q) => doneSet.has(`${u.id}-q${q.num}`)).length;
      const isCollapsed = (!qLower && currentFilter === 'all' && collapsedUnits.has(u.id));

      html += `
        <div class="unit-group ${isCollapsed ? 'collapsed' : ''}" data-unit="${u.id}">
          <button class="unit-header" type="button" data-toggle-unit="${u.id}">
            <span class="unit-header-left">
              <span class="unit-dot" style="background:${u.color}"></span>
              <span class="unit-title-text">${esc(u.shortTitle)}</span>
            </span>
            <span class="unit-meta">
              <span>${doneInUnit}/${u.questions.length}</span>
              <span class="unit-caret">▾</span>
            </span>
          </button>
          <div class="unit-items">
            ${filteredQs.map((q) => {
              const id = `${u.id}-q${q.num}`;
              const isDone = doneSet.has(id);
              const isActive = activeId === id;
              const summary = SIDEBAR_SUMMARIES[id] || q.question;
              return `
                <a href="#/${u.id}/q${q.num}" class="nav-q-link ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-qid="${id}" title="${esc(q.question)}">
                  <span class="nav-q-num">${isDone ? '✓' : 'Q' + q.num}</span>
                  <span class="nav-q-text">${esc(summary)}</span>
                </a>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    if (shownCount === 0 && (qLower || currentFilter !== 'all')) {
      html += `<div class="nav-empty">No matching questions found.</div>`;
    }

    navList.innerHTML = html;

    // Bind unit accordion toggles
    navList.querySelectorAll('[data-toggle-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-toggle-unit');
        if (collapsedUnits.has(uid)) collapsedUnits.delete(uid);
        else collapsedUnits.add(uid);
        btn.closest('.unit-group').classList.toggle('collapsed');
      });
    });

    // Close mobile drawer on link click
    navList.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeDrawer);
    });
  }

  // ===== Render Table Helper =====
  function renderTable(tbl, secId) {
    if (!tbl || !tbl.rows || !tbl.rows.length) return '';
    return `
      <div class="section-card" ${secId ? `id="${secId}"` : ''}>
        <div class="section-head">
          <span class="sec-icon table">⊞</span>
          <h3>${esc(tbl.title || 'Comparison / Key Terms')}</h3>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>
              ${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // ===== Render Overview Page =====
  function renderOverview() {
    const ov = window.JAVA_GUIDE.overview;
    if (!ov) {
      mainContent.innerHTML = '<div class="loading-state">Overview not found.</div>';
      return;
    }

    const doneCount = doneSet.size;
    let html = `
      <div class="page-animate">
      <div class="page-top-bar">
        <a href="#/u1/q1" class="done-toggle is-done" style="text-decoration:none;">Start Unit 1 Q1 →</a>
      </div>

      <div class="hero-card">
        <div class="hero-eyebrow">⚡ C++ → Java · 1-Day Exam Sprint</div>
        <h2>${esc(ov.title)}</h2>
        <p>${esc(ov.intro)}</p>
        <div class="hero-stats">
          <div class="stat-tile"><strong>80</strong><span>Total Questions</span></div>
          <div class="stat-tile"><strong>5 Units</strong><span>Q1–Q16 Each</span></div>
          <div class="stat-tile"><strong>5 Marks</strong><span>SPPU Format</span></div>
          <div class="stat-tile"><strong>${doneCount}/80</strong><span>Completed</span></div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-head">
          <span class="sec-icon">✦</span>
          <h3>Jump Into Any Unit (Bento Index)</h3>
        </div>
        <div class="unit-grid">
          ${units.map((u) => {
            const dCount = u.questions.filter((q) => doneSet.has(`${u.id}-q${q.num}`)).length;
            return `
              <a href="#/${u.id}/q1" class="unit-summary-card" style="--ucolor:${u.color}">
                <div>
                  <div class="unit-card-head">
                    <h4><span class="unit-dot" style="background:${u.color};color:${u.color}"></span>${esc(u.shortTitle)}</h4>
                    <span class="q-pill">${dCount}/${u.questions.length}</span>
                  </div>
                  <p>${esc(u.title.replace(/^Unit\s+\d+\s*[–-]\s*/i, ''))}</p>
                </div>
                <div class="unit-card-foot"><span>Open Q1–Q16</span><span>→</span></div>
              </a>`;
          }).join('')}
        </div>
      </div>
    `;

    html += renderDiagram(ov.bigPictureDiagram, '#2563eb');
    html += renderTable(ov.cppTable);

    html += `
      <div class="warning-box">
        <strong>Top 7 Exam Traps for C++ Programmers:</strong>
        <ul style="margin:6px 0 0;padding-left:18px;">
          ${ov.traps.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    `;

    html += renderTable(ov.scheduleTable);

    html += `
      <div class="section-card">
        <div class="section-head">
          <span class="sec-icon code">&lt;/&gt;</span>
          <h3>Universal Java Starter Skeleton</h3>
        </div>
        <div class="code-frame">
          <div class="code-header">
            <span class="code-header-left"><span class="code-dots"><i></i><i></i><i></i></span><span>Main.java</span></span>
            <span class="code-header-right"><span class="lang-badge">JAVA</span><button class="copy-btn" data-copy="starter">Copy</button></span>
          </div>
          <pre class="code-block" id="code-starter" data-raw="${esc(ov.starterCode)}">${formatCodeLines(ov.starterCode)}</pre>
        </div>
      </div>
    `;

    html += renderDiagram(ov.jcfDiagram, '#d97706');
    html += renderDiagram(ov.threadDiagram, '#16a34a');

    html += `
      <div class="page-nav">
        <span class="page-nav-btn" style="opacity:0.45;cursor:default;">
          <span class="dir">Beginning</span>
          <span class="label">You're on the Overview page</span>
        </span>
        <a href="#/u1/q1" class="page-nav-btn next">
          <span class="dir">Start Unit 1 →</span>
          <span class="label">Q1. ${esc(units[0] ? units[0].questions[0].question : 'First Question')}</span>
        </a>
      </div>
      </div>
    `;

    mainContent.innerHTML = html;
    bindCopyButtons();
  }

  // ===== Render Single Question Page =====
  function renderQuestion(idx) {
    const { unit, q, id } = allQuestions[idx];
    const isDone = doneSet.has(id);
    const prev = idx > 0 ? allQuestions[idx - 1] : null;
    const next = idx < allQuestions.length - 1 ? allQuestions[idx + 1] : null;

    // Make sure this unit is expanded in sidebar
    collapsedUnits.delete(unit.id);

    const jumpItems = [
      { id: 'sec-meaning', label: 'Meaning' },
      q.diagram ? { id: 'sec-diagram', label: 'Diagram' } : null,
      q.table ? { id: 'sec-table', label: 'Table' } : null,
      q.syntax ? { id: 'sec-syntax', label: 'Syntax' } : null,
      q.code ? { id: 'sec-code', label: 'Program' } : null,
      q.memory ? { id: 'sec-recall', label: 'Recall' } : null
    ].filter(Boolean);

    let html = `
      <div class="page-animate">
      <div class="page-top-bar">
        <div class="top-nav-group">
          <a href="${prev ? `#/${prev.unit.id}/q${prev.q.num}` : '#/overview'}" class="top-nav-btn" title="${prev ? `Previous: ${esc(prev.unit.shortTitle)} Q${prev.q.num}` : 'Back to Overview'}">← Prev</a>
          <a href="${next ? `#/${next.unit.id}/q${next.q.num}` : '#/overview'}" class="top-nav-btn" title="${next ? `Next: ${esc(next.unit.shortTitle)} Q${next.q.num}` : 'Back to Overview'}">${next ? 'Next →' : 'Done →'}</a>
        </div>
        <div class="top-actions">
          <button id="listenBtn" class="listen-btn" type="button" data-qid="${id}" title="Listen to this entire question (unlimited offline voice)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span>Listen</span>
          </button>
          <button id="doneToggleBtn" class="done-toggle ${isDone ? 'is-done' : ''}" type="button">
            ${isDone ? '✓ Learned' : 'Mark as Learned'}
          </button>
        </div>
      </div>

      <div class="q-title-card" style="--unit-color:${unit.color}">
        <h2>Q${q.num}. ${esc(q.question)}</h2>
      </div>

      <div class="jump-bar">
        ${jumpItems.map((j, ji) => `<button type="button" class="jump-pill ${ji === 0 ? 'first' : ''}" data-jump="${j.id}">${j.label}</button>`).join('')}
      </div>
    `;

    if (q.note) {
      html += `<div class="warning-box"><strong>Important:</strong> ${esc(q.note)}</div>`;
    }

    // Easy Meaning + Diagram (side-by-side in clay pair grid for compact diagrams!)
    const conceptList = (window.JAVA_GUIDE.concepts && window.JAVA_GUIDE.concepts[id]) || [];
    const conceptsHtml = conceptList.length ? `
      <div class="concepts-block">
        <div class="concepts-label">Key Concepts Used</div>
        <div class="concepts-list">
          ${conceptList.map(([term, def]) => `<div class="concept-item"><span class="concept-term">${esc(term)}</span><span class="concept-def">${esc(def)}</span></div>`).join('')}
        </div>
      </div>
    ` : '';
    const compactDiagram = q.diagram && (q.diagram.type === 'nested' || (q.diagram.type === 'boxes' && (q.diagram.cols || 3) <= 2));
    const meaningHtml = `
      <div class="section-card" id="sec-meaning">
        <div class="section-head">
          <span class="sec-icon">✦</span>
          <h3>Easy Meaning (Zero-Java Friendly)</h3>
        </div>
        ${conceptsHtml}
        <ul>${(q.easy || []).map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
        ${q.cpp ? `<div class="cpp-box"><strong>C++ Connection:</strong> ${esc(q.cpp)}</div>` : ''}
      </div>
    `;
    if (compactDiagram) {
      html += `<div class="clay-pair-grid">${meaningHtml}${renderDiagram(q.diagram, unit.color)}</div>`;
    } else {
      html += meaningHtml;
      if (q.diagram) html += renderDiagram(q.diagram, unit.color);
    }

    // Table(s)
    if (q.table) html += renderTable(q.table, 'sec-table');
    if (q.extraTable) html += renderTable(q.extraTable, 'sec-table-extra');

    // Syntax box
    if (q.syntax) {
      html += `
        <div class="section-card" id="sec-syntax">
          <div class="section-head">
            <span class="sec-icon syntax">λ</span>
            <h3>General Syntax to Memorize</h3>
          </div>
          <pre class="syntax-block">${esc(q.syntax)}</pre>
        </div>
      `;
    }

    // Code block + Output + Walkthrough
    if (q.code) {
      html += `
        <div class="section-card" id="sec-code">
          <div class="section-head">
            <span class="sec-icon code">&lt;/&gt;</span>
            <h3>Java Program (Exam-Ready)</h3>
          </div>
          <div class="code-frame">
            <div class="code-header">
              <span class="code-header-left"><span class="code-dots"><i></i><i></i><i></i></span><span>${esc(q.filename || 'Main.java')}</span></span>
              <span class="code-header-right"><span class="lang-badge">JAVA</span><button class="copy-btn" data-copy="main">Copy</button></span>
            </div>
            <pre class="code-block" id="code-main" data-raw="${esc(q.code)}">${formatCodeLines(q.code)}</pre>
          </div>
          ${q.output ? `<div class="output-label">● Expected Output</div><pre class="output-block">${esc(q.output)}</pre>` : ''}
          ${q.explain && q.explain.length ? `
            <div class="section-head" style="margin-top:20px;">
              <span class="sec-icon">→</span>
              <h3>Step-by-Step Explanation</h3>
            </div>
            <ul>${q.explain.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
          ` : ''}
        </div>
      `;
    }

    // Extra Code (e.g. Q5 cross-package fix or Q9 "Before" snippet)
    if (q.extraCode) {
      html += `
        <div class="section-card" id="sec-extra-code">
          <div class="section-head">
            <span class="sec-icon code">+</span>
            <h3>${esc(q.extraCodeTitle || 'Additional Exam Example')}</h3>
          </div>
          <div class="code-frame">
            <div class="code-header">
              <span class="code-header-left"><span class="code-dots"><i></i><i></i><i></i></span><span>${esc(q.extraFilename || 'Example.java')}</span></span>
              <span class="code-header-right"><span class="lang-badge">JAVA</span><button class="copy-btn" data-copy="extra">Copy</button></span>
            </div>
            <pre class="code-block" id="code-extra" data-raw="${esc(q.extraCode)}">${formatCodeLines(q.extraCode)}</pre>
          </div>
        </div>
      `;
    }

    // One-line exam recall
    if (q.memory) {
      html += `
        <div class="memory-box" id="sec-recall">
          <strong>Remember in Exam:</strong> ${esc(q.memory)}
        </div>
      `;
    }

    html += `
      </div>
    `;

    mainContent.innerHTML = html;

    mainContent.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-jump'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.getElementById('listenBtn').addEventListener('click', () => {
      startSpeechForQuestion(unit, q, id);
    });
    updateListenButtonUI();

    document.getElementById('doneToggleBtn').addEventListener('click', () => {
      if (doneSet.has(id)) doneSet.delete(id);
      else doneSet.add(id);
      saveDone();
      renderSidebar();
      renderQuestion(idx);
    });
    bindCopyButtons();
  }

  function bindCopyButtons() {
    mainContent.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.getAttribute('data-copy');
        const el = document.getElementById(`code-${key}`);
        if (!el) return;
        const rawText = el.getAttribute('data-raw') || el.innerText;
        try {
          await navigator.clipboard.writeText(rawText);
          const old = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = old; }, 1200);
        } catch (_) {
          btn.textContent = 'Select & Copy';
        }
      });
    });
  }

  // ===== Render Route =====
  function renderApp() {
    const route = parseRoute();
    if (route.type === 'overview') renderOverview();
    else renderQuestion(route.idx);
    renderSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Keep active link visible inside sidebar
    const activeLink = navList.querySelector('.active');
    if (activeLink) activeLink.scrollIntoView({ block: 'nearest' });
  }

  // ===== Events =====
  window.addEventListener('hashchange', () => {
    stopSpeech(true);
    renderApp();
  });

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    clearSearch.hidden = !searchQuery;
    renderSidebar();
  });
  clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearch.hidden = true;
    renderSidebar();
    searchInput.focus();
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.getAttribute('data-filter');
      renderSidebar();
    });
  });

  document.getElementById('resetProgress').addEventListener('click', () => {
    if (confirm('Reset all learned checkmarks?')) {
      doneSet.clear();
      saveDone();
      renderApp();
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target === searchInput || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      if (e.key === 'Escape') searchInput.blur();
      return;
    }
    if (e.key === '/') {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    const route = parseRoute();
    if (e.key === 'ArrowRight') {
      if (route.type === 'overview' && allQuestions.length) {
        location.hash = `#/${allQuestions[0].unit.id}/q${allQuestions[0].q.num}`;
      } else if (route.type === 'question' && route.idx < allQuestions.length - 1) {
        const nxt = allQuestions[route.idx + 1];
        location.hash = `#/${nxt.unit.id}/q${nxt.q.num}`;
      }
    } else if (e.key === 'ArrowLeft') {
      if (route.type === 'question') {
        if (route.idx === 0) location.hash = '#/overview';
        else {
          const prv = allQuestions[route.idx - 1];
          location.hash = `#/${prv.unit.id}/q${prv.q.num}`;
        }
      }
    }
  });

  // Initial boot
  updateProgress();
  renderApp();
})();
