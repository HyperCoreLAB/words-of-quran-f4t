/**
 * Quranic Vocabulary & Synchronized Study App for Free4Talk
 * Features:
 * 1. Host-synchronized PDF Book Viewer (PDF.js) with Book 1 & Book 2 covers + local PDF fallback
 *    - Live UDP laser pointer overlay
 *    - Shared TCP bookmarks & classroom study reactions
 *    - Follow-host sync / free browse toggle
 * 2. Host-synchronized Public-Domain Quranic Vocabulary Flashcards (120 words, Arabic + Bangla + English)
 *    - Live room mastery voting (Know It / Practice More)
 * 3. Live Multiplayer Room Quiz with real-time Free4Talk profile iframe scoreboard
 */
(function () {
  'use strict';

  const PDFJS_WORKER =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  }

  const BOOKS = {
    level1: {
      id: 'level1',
      urls: {
        bn: './books/level-1.pdf',
        en: './books/level-1-en.pdf',
        ar: './books/level-1-ar.pdf',
      },
      bn: 'কুরআনের শব্দাবলি — লেভেল ১',
      en: 'Words of Quran — Level 1',
      ar: 'كلمات القرآن — المستوى ١',
    },
    level2: {
      id: 'level2',
      urls: {
        bn: './books/level-2.pdf',
        en: './books/level-2-en.pdf',
        ar: './books/level-2-ar.pdf',
      },
      bn: 'কুরআনের শব্দাবলি — লেভেল ২',
      en: 'Words of Quran — Level 2',
      ar: 'كلمات القرآن — المستوى ٢',
    },
  };

  const I18N = {
    bn: {
      appTitle: 'কুরআনের শব্দাবলি',
      appSub: 'জোবায়ের আল মাহমুদ • Free4Talk স্টাডি রুম',
      tabBooks: 'বই (PDF)',
      tabVocab: 'ফ্ল্যাশকার্ড',
      tabQuiz: 'লাইভ কুইজ',
      pdfLangLabel: 'বইয়ের ভাষা (PDF)',
      selectBook: 'বই নির্বাচন করুন',
      book1Title: 'কুরআনের শব্দাবলি — লেভেল ১',
      book1Desc: 'জোবায়ের আল মাহমুদ • ৬০০ শব্দে ৬০,০৫৬ শব্দ',
      book2Title: 'কুরআনের শব্দাবলি — লেভেল ২',
      book2Desc: 'জোবায়ের আল মাহমুদ • ৯০০ শব্দে ৭,৫০০ শব্দ',
      loadLocalPdf: 'নিজের PDF খুলুন',
      bookmarks: 'শেয়ার্ড বুকমার্ক',
      pageLabel: 'পৃষ্ঠা',
      prev: 'পূর্বের',
      next: 'পরের',
      fitWidth: 'ফিট',
      pointer: 'পয়েন্টার',
      followingHost: 'হোস্ট সিঙ্ক',
      freeBrowse: 'ফ্রি ব্রাউজ',
      tapToFlip: 'অর্থ দেখতে কার্ডে ক্লিক করুন',
      flipCard: 'অর্থ দেখুন / লুকান',
      random: 'এলোমেলো',
      knowIt: 'জানি',
      practiceMore: 'আবার দেখব',
      quizTitle: 'লাইভ কুরআনিক শব্দভান্ডার কুইজ',
      quizDesc: 'রুমের সবাই একসাথে অংশ নিন — সঠিক ও দ্রুত উত্তরে বেশি পয়েন্ট!',
      startQuiz: 'কুইজ শুরু করুন',
      waitHostQuiz: 'হোস্ট কুইজ শুরু করলে এখানে প্রশ্ন দেখা যাবে...',
      endQuiz: 'শেষ করুন',
      nextQuestion: 'পরবর্তী প্রশ্ন ▶',
      quizFinished: 'কুইজ সম্পন্ন হয়েছে!',
      playAgain: 'আবার খেলুন',
      scoreboard: 'রুম স্কোরবোর্ড',
      hostLabel: 'হোস্ট',
      actingHostLabel: 'অ্যাক্টিং হোস্ট',
      guestLabel: 'অংশগ্রহণকারী',
      noBookmarks: 'কোনো বুকমার্ক নেই',
      loadingPdf: 'PDF লোড হচ্ছে...',
      pdfMissing: 'PDF ফাইল পাওয়া যায়নি। "নিজের PDF খুলুন" থেকে ফাইল নির্বাচন করুন অথবা ফ্ল্যাশকার্ড/কুইজ ব্যবহার করুন।',
    },
    en: {
      appTitle: 'Words of Quran',
      appSub: 'Jobayer Al Mahmud • Free4Talk Study Room',
      tabBooks: 'Books (PDF)',
      tabVocab: 'Flashcards',
      tabQuiz: 'Live Quiz',
      pdfLangLabel: 'PDF Language',
      selectBook: 'Select Book',
      book1Title: 'Words of Quran — Level 1',
      book1Desc: 'Jobayer Al Mahmud • 600 core words (60,056 occurrences)',
      book2Title: 'Words of Quran — Level 2',
      book2Desc: 'Jobayer Al Mahmud • 900 words (7,500 occurrences)',
      loadLocalPdf: 'Open Local PDF',
      bookmarks: 'Shared Bookmarks',
      pageLabel: 'Page',
      prev: 'Prev',
      next: 'Next',
      fitWidth: 'Fit',
      pointer: 'Pointer',
      followingHost: 'Host Sync',
      freeBrowse: 'Free Browse',
      tapToFlip: 'Click card to reveal meaning',
      flipCard: 'Reveal / Hide Meaning',
      random: 'Random',
      knowIt: 'Know It',
      practiceMore: 'Practice',
      quizTitle: 'Live Quranic Vocabulary Quiz',
      quizDesc: 'Play together in real time — faster correct answers earn bonus points!',
      startQuiz: 'Start Room Quiz',
      waitHostQuiz: 'Waiting for the Host to start the quiz...',
      endQuiz: 'End Quiz',
      nextQuestion: 'Next Question ▶',
      quizFinished: 'Quiz Complete!',
      playAgain: 'Play Again',
      scoreboard: 'Room Scoreboard',
      hostLabel: 'Host',
      actingHostLabel: 'Acting Host',
      guestLabel: 'Participant',
      noBookmarks: 'No bookmarks yet',
      loadingPdf: 'Loading PDF...',
      pdfMissing: 'PDF file not found. Use "Open Local PDF" or switch to Flashcards / Live Quiz.',
    },
  };

  const bridge = new window.Free4TalkBridge();
  const sound = new window.SoundManager();

  // Application State
  const state = {
    lang: 'bn',
    activeTab: 'books',
    knownParticipants: new Set(),

    // Book / PDF state (continuous vertical scroll)
    bookId: 'level1',
    pdfLang: 'bn', // 'bn' | 'en' | 'ar'
    hostBookId: 'level1',
    pageNum: 1,
    hostPageNum: 1,
    hostScrollRatio: 0,
    totalPages: 1,
    scale: 1.15,
    fitWidth: true,
    followHost: true,
    pointerEnabled: false,
    bookmarks: [], // [{ bookId, page }]
    pdfDocCache: {},
    currentPdfDoc: null,
    pageObserver: null,
    renderedPages: new Set(),
    renderingPages: new Set(),
    basePageWidth: 414,
    basePageHeight: 630,
    isProgrammaticScroll: false,
    lastScrollSentAt: 0,
    scrollSettleTimer: null,
    lastLaserSentAt: 0,
    laserHideTimer: null,

    // Vocab Flashcards state
    vocabCat: 'all',
    vocabLvl: 'all',
    vocabQuery: '',
    vocabFiltered: [...window.VOCAB_WORDS],
    vocabIndex: 0,
    vocabFlipped: false,
    vocabVotes: {}, // { [participantId]: 'know' | 'practice' }

    // Quiz state
    quiz: {
      active: false,
      finished: false,
      questions: [], // [{ wordId, mode, prompt, sub, options: [{ id, label, isArabic }], answerId }]
      currentIndex: 0,
      timeLeft: 15,
      revealed: false,
      myAnswerId: null,
      answersByPlayer: {}, // { [pid]: { optionId, correct, points } }
      scores: {}, // { [pid]: { pts, streak } }
      timerInterval: null,
    },
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    updateRoleUI();
    updateFollowButtonUI();
    renderBookmarks();
    renderVocabCategorySelects();
    renderFlashcard();
  }

  // ========================
  // ROLE & PARTICIPANTS UI
  // ========================
  function updateRoleUI() {
    const pill = $('role-pill');
    const isHost = bridge.isEffectiveHost();
    if (!bridge.isReady) {
      pill.textContent = 'Connecting...';
      pill.className = 'role-pill guest';
      return;
    }
    if (bridge.isOriginalOwner()) {
      pill.textContent = `👑 ${t('hostLabel')}`;
      pill.className = 'role-pill';
    } else if (isHost) {
      pill.textContent = `⭐ ${t('actingHostLabel')}`;
      pill.className = 'role-pill';
    } else {
      pill.textContent = `👤 ${t('guestLabel')}`;
      pill.className = 'role-pill guest';
    }

    // Quiz setup controls: only effective host can start/advance quiz
    $('btn-start-quiz').style.display = isHost ? 'inline-flex' : 'none';
    $('quiz-guest-wait').style.display = isHost ? 'none' : 'block';
    $('btn-end-quiz').style.display = isHost && state.quiz.active ? 'inline-flex' : 'none';
    $('btn-quiz-next').style.display =
      isHost && state.quiz.active && state.quiz.revealed ? 'inline-flex' : 'none';
    $('btn-quiz-restart').style.display = isHost ? 'inline-flex' : 'none';

    // Pointer button only for host
    $('btn-pointer').style.display = isHost ? 'inline-flex' : 'none';
    // Follow host button only for guests
    $('btn-follow-host').style.display = isHost ? 'none' : 'inline-flex';
  }

  function renderParticipantsBar() {
    const container = $('participants-list');
    container.innerHTML = '';
    const hostId = bridge.getEffectiveHostId();

    bridge.participants.forEach((p) => {
      const chip = document.createElement('div');
      chip.className = 'participant-chip' + (p.id === hostId ? ' is-host' : '');

      const avatarBox = document.createElement('div');
      avatarBox.className = 'avatar-box';
      avatarBox.appendChild(
        bridge.createProfileElement(
          'avatar',
          p.id,
          { width: '22px', height: '22px' },
          { width: '22px', height: '22px' }
        )
      );

      const nameBox = document.createElement('div');
      nameBox.className = 'name-box';
      nameBox.appendChild(
        bridge.createProfileElement(
          'name',
          p.id,
          {
            fontSize: '12px',
            color: '#f3f7f5',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
          { width: '96px', height: '18px' }
        )
      );

      chip.appendChild(avatarBox);
      chip.appendChild(nameBox);
      if (p.id === hostId) {
        const crown = document.createElement('span');
        crown.textContent = '👑';
        crown.style.fontSize = '11px';
        chip.appendChild(crown);
      }
      container.appendChild(chip);
    });
  }

  function showToast(text, senderId = null) {
    const container = $('toast-container');
    const item = document.createElement('div');
    item.className = 'toast-item';

    if (senderId) {
      const avatarBox = document.createElement('div');
      avatarBox.className = 'avatar-box';
      avatarBox.appendChild(
        bridge.createProfileElement(
          'avatar',
          senderId,
          { width: '20px', height: '20px' },
          { width: '20px', height: '20px' }
        )
      );
      const nameBox = document.createElement('div');
      nameBox.className = 'name-box';
      nameBox.appendChild(
        bridge.createProfileElement(
          'name',
          senderId,
          { fontSize: '12px', fontWeight: 'bold', color: '#e5b75a', whiteSpace: 'nowrap' },
          { width: '80px', height: '18px' }
        )
      );
      item.appendChild(avatarBox);
      item.appendChild(nameBox);
    }

    const msg = document.createElement('span');
    msg.textContent = text;
    item.appendChild(msg);
    container.appendChild(item);

    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transition = 'opacity 0.25s ease';
      setTimeout(() => item.remove(), 260);
    }, 3200);
  }

  // ========================
  // TABS
  // ========================
  function switchTab(tab, fromNetwork = false) {
    if (!['books', 'vocab', 'quiz'].includes(tab)) return;
    state.activeTab = tab;

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tab}`);
    });

    if (tab === 'books' && state.currentPdfDoc) {
      rebuildPdfPages(state.pageNum);
    }

    if (!fromNetwork && bridge.isEffectiveHost()) {
      bridge.broadcastTcp({ type: 'TAB_CHANGE', tab });
    }
  }

  // ========================
  // PDF BOOK VIEWER
  // ========================
  function setPdfOverlay(visible, text = '') {
    const overlay = $('pdf-status-overlay');
    if (visible) {
      $('pdf-status-text').textContent = text || t('loadingPdf');
      overlay.classList.remove('hidden');
    } else {
      overlay.classList.add('hidden');
    }
  }

  function updateFollowButtonUI() {
    const btn = $('btn-follow-host');
    if (state.followHost) {
      btn.classList.add('active');
      btn.innerHTML = `🔗 <span>${t('followingHost')}</span>`;
    } else {
      btn.classList.remove('active');
      btn.innerHTML = `🔓 <span>${t('freeBrowse')} (P.${state.hostPageNum})</span>`;
    }
  }

  function highlightActiveBookCard() {
    document.querySelectorAll('.book-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.book === state.bookId);
    });
  }

  async function loadBook(bookId, targetPage = 1, fromNetwork = false, targetScrollRatio = null) {
    const book = BOOKS[bookId];
    if (!book) return;

    state.bookId = bookId;
    if (bridge.isEffectiveHost() || fromNetwork) {
      state.hostBookId = bookId;
      state.hostPageNum = targetPage;
      if (typeof targetScrollRatio === 'number') {
        state.hostScrollRatio = targetScrollRatio;
      }
    }
    highlightActiveBookCard();

    if (!window.pdfjsLib) {
      setPdfOverlay(true, 'PDF.js failed to load. Please check internet connection.');
      return;
    }

    setPdfOverlay(true, t('loadingPdf'));
    try {
      const pdfUrl = (book.urls && book.urls[state.pdfLang]) || book.urls.bn;
      const cacheKey = `${bookId}:${state.pdfLang}`;
      let pdfDoc = state.pdfDocCache[cacheKey];
      if (!pdfDoc) {
        const loadingTask = window.pdfjsLib.getDocument(pdfUrl);
        pdfDoc = await loadingTask.promise;
        state.pdfDocCache[cacheKey] = pdfDoc;
      }
      state.currentPdfDoc = pdfDoc;
      state.totalPages = pdfDoc.numPages;
      $('page-total').textContent = `/ ${state.totalPages}`;
      $('page-input').max = state.totalPages;

      const firstPage = await pdfDoc.getPage(1);
      const unscaled = firstPage.getViewport({ scale: 1 });
      state.basePageWidth = unscaled.width;
      state.basePageHeight = unscaled.height;

      const clamped = Math.max(1, Math.min(targetPage, state.totalPages));
      state.pageNum = clamped;
      $('page-input').value = clamped;
      setPdfOverlay(false);

      rebuildPdfPages(clamped, targetScrollRatio);

      if (!fromNetwork && bridge.isEffectiveHost()) {
        broadcastBookState();
      }
    } catch (err) {
      console.error('PDF load error:', err);
      setPdfOverlay(true, t('pdfMissing'));
    }
  }

  async function loadLocalPdfFile(file) {
    if (!file || !window.pdfjsLib) return;
    setPdfOverlay(true, t('loadingPdf'));
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      state.bookId = 'local';
      highlightActiveBookCard();
      state.currentPdfDoc = pdfDoc;
      state.totalPages = pdfDoc.numPages;
      state.pageNum = 1;
      $('page-total').textContent = `/ ${state.totalPages}`;
      $('page-input').value = 1;

      const firstPage = await pdfDoc.getPage(1);
      const unscaled = firstPage.getViewport({ scale: 1 });
      state.basePageWidth = unscaled.width;
      state.basePageHeight = unscaled.height;

      setPdfOverlay(false);
      rebuildPdfPages(1);
      showToast(`📂 ${file.name}`);
    } catch (err) {
      console.error('Local PDF error:', err);
      setPdfOverlay(true, 'Could not open this PDF file.');
    }
  }

  function computePdfScale() {
    const viewportEl = $('pdf-viewport');
    let targetScale = state.scale;
    if (state.fitWidth) {
      const availW = Math.max(240, viewportEl.clientWidth - 40);
      targetScale = Math.min(2.2, Math.max(0.55, availW / state.basePageWidth));
      state.scale = targetScale;
    }
    $('zoom-label').textContent = `${Math.round(targetScale * 100)}%`;
    return targetScale;
  }

  function rebuildPdfPages(scrollToPageNum = 1, scrollRatio = null) {
    if (!state.currentPdfDoc) return;
    const container = $('pdf-pages-container');
    const viewportEl = $('pdf-viewport');

    if (state.pageObserver) {
      state.pageObserver.disconnect();
      state.pageObserver = null;
    }
    state.renderedPages.clear();
    state.renderingPages.clear();
    container.innerHTML = '';

    const scale = computePdfScale();
    const slotW = Math.floor(state.basePageWidth * scale);
    const slotH = Math.floor(state.basePageHeight * scale);

    const frag = document.createDocumentFragment();
    for (let i = 1; i <= state.totalPages; i++) {
      const slot = document.createElement('div');
      slot.className = 'pdf-page-slot' + (state.pointerEnabled ? ' pointer-active' : '');
      slot.dataset.page = String(i);
      slot.style.width = `${slotW}px`;
      slot.style.height = `${slotH}px`;

      const ph = document.createElement('span');
      ph.className = 'pdf-page-placeholder';
      ph.textContent = `${i} / ${state.totalPages}`;

      const badge = document.createElement('span');
      badge.className = 'pdf-page-badge';
      badge.textContent = `${i}`;

      slot.appendChild(ph);
      slot.appendChild(badge);
      frag.appendChild(slot);
    }
    container.appendChild(frag);

    state.pageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pNum = Number(entry.target.dataset.page);
            if (pNum) renderPdfPageSlot(pNum, entry.target, scale);
          }
        });
      },
      { root: viewportEl, rootMargin: '700px 0px' }
    );

    container.querySelectorAll('.pdf-page-slot').forEach((slot) => {
      state.pageObserver.observe(slot);
    });

    if (typeof scrollRatio === 'number') {
      applyScrollRatio(scrollRatio);
    } else if (scrollToPageNum > 1) {
      scrollToPage(scrollToPageNum, true);
    } else {
      viewportEl.scrollTop = 0;
    }
  }

  async function renderPdfPageSlot(pageNum, slot, scale) {
    if (!state.currentPdfDoc || !slot) return;
    if (state.renderedPages.has(pageNum) || state.renderingPages.has(pageNum)) return;
    state.renderingPages.add(pageNum);

    try {
      const page = await state.currentPdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      slot.style.width = `${Math.floor(viewport.width)}px`;
      slot.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      await page.render({ canvasContext: ctx, viewport }).promise;

      if (!slot.isConnected) return;
      const ph = slot.querySelector('.pdf-page-placeholder');
      if (ph) ph.remove();
      slot.insertBefore(canvas, slot.firstChild);
      state.renderedPages.add(pageNum);
    } catch (err) {
      console.error(`Render page ${pageNum} error:`, err);
    } finally {
      state.renderingPages.delete(pageNum);
    }
  }

  function getScrollRatio() {
    const vp = $('pdf-viewport');
    const maxScroll = Math.max(1, vp.scrollHeight - vp.clientHeight);
    return Math.max(0, Math.min(1, vp.scrollTop / maxScroll));
  }

  function applyScrollRatio(ratio) {
    const vp = $('pdf-viewport');
    const maxScroll = Math.max(0, vp.scrollHeight - vp.clientHeight);
    state.isProgrammaticScroll = true;
    vp.scrollTop = Math.round(Math.max(0, Math.min(1, ratio)) * maxScroll);
    setTimeout(() => {
      state.isProgrammaticScroll = false;
    }, 120);
  }

  function detectVisiblePage() {
    const vp = $('pdf-viewport');
    const vpTop = vp.scrollTop + vp.clientHeight * 0.28;
    const slots = $('pdf-pages-container').children;
    if (!slots.length) return 1;

    let current = 1;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (slot.offsetTop <= vpTop) {
        current = i + 1;
      } else {
        break;
      }
    }
    return current;
  }

  function scrollToPage(num, fromNetwork = false) {
    if (!state.currentPdfDoc) return;
    const clamped = Math.max(1, Math.min(Number(num) || 1, state.totalPages));
    const slot = $('pdf-pages-container').querySelector(`.pdf-page-slot[data-page="${clamped}"]`);
    if (slot) {
      state.isProgrammaticScroll = true;
      $('pdf-viewport').scrollTo({ top: Math.max(0, slot.offsetTop - 12), behavior: fromNetwork ? 'auto' : 'smooth' });
      setTimeout(() => {
        state.isProgrammaticScroll = false;
      }, 350);
    }

    state.pageNum = clamped;
    $('page-input').value = clamped;

    if (bridge.isEffectiveHost()) {
      state.hostPageNum = clamped;
      broadcastBookState();
    } else if (!fromNetwork && clamped !== state.hostPageNum) {
      state.followHost = false;
      updateFollowButtonUI();
    }
  }

  function broadcastBookState() {
    if (!bridge.isEffectiveHost()) return;
    if (state.bookId === 'local') return;
    bridge.broadcastTcp({
      type: 'BOOK_STATE',
      bookId: state.bookId,
      pageNum: state.pageNum,
      scrollRatio: getScrollRatio(),
    });
  }

  function renderBookmarks() {
    const list = $('bookmarks-list');
    list.innerHTML = '';
    if (!state.bookmarks.length) {
      const empty = document.createElement('div');
      empty.className = 'page-total';
      empty.textContent = t('noBookmarks');
      list.appendChild(empty);
      return;
    }
    state.bookmarks.forEach((bm) => {
      const item = document.createElement('div');
      item.className = 'bookmark-item';
      const title = BOOKS[bm.bookId]
        ? (state.lang === 'bn' ? BOOKS[bm.bookId].bn : BOOKS[bm.bookId].en)
        : bm.bookId;
      item.innerHTML = `<span>🔖 ${title}</span><strong>P.${bm.page}</strong>`;
      item.addEventListener('click', () => {
        if (bm.bookId !== state.bookId) {
          loadBook(bm.bookId, bm.page);
        } else {
          scrollToPage(bm.page);
        }
      });
      list.appendChild(item);
    });
  }

  function showLaserDot(pageNum, nx, ny) {
    const slot = $('pdf-pages-container').querySelector(`.pdf-page-slot[data-page="${pageNum}"]`);
    if (!slot) return;
    let dot = document.getElementById('laser-dot');
    if (!dot) {
      dot = document.createElement('div');
      dot.id = 'laser-dot';
      dot.className = 'laser-dot';
    }
    if (dot.parentElement !== slot) {
      slot.appendChild(dot);
    }
    dot.style.left = `${(nx * 100).toFixed(2)}%`;
    dot.style.top = `${(ny * 100).toFixed(2)}%`;
    dot.style.display = 'block';
    clearTimeout(state.laserHideTimer);
    state.laserHideTimer = setTimeout(() => {
      dot.style.display = 'none';
    }, 1800);
  }

  // ========================
  // VOCABULARY FLASHCARDS
  // ========================
  function renderVocabCategorySelects() {
    const catSelect = $('vocab-cat-select');
    const quizCatSelect = $('quiz-cat-select');
    const prevVocab = catSelect.value || 'all';
    const prevQuiz = quizCatSelect.value || 'all';

    [catSelect, quizCatSelect].forEach((sel) => {
      sel.innerHTML = '';
      window.VOCAB_CATEGORIES.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = state.lang === 'bn' ? `${c.bn} (${c.en})` : `${c.en} (${c.bn})`;
        sel.appendChild(opt);
      });
    });

    catSelect.value = prevVocab;
    quizCatSelect.value = prevQuiz;
  }

  function filterVocab(resetIndex = true) {
    const q = state.vocabQuery.trim().toLowerCase();
    state.vocabFiltered = window.VOCAB_WORDS.filter((w) => {
      if (state.vocabCat !== 'all' && w.cat !== state.vocabCat) return false;
      if (state.vocabLvl !== 'all' && String(w.lvl) !== state.vocabLvl) return false;
      if (q) {
        const hay = `${w.ar} ${w.tr} ${w.bnPron} ${w.bn} ${w.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (!state.vocabFiltered.length) {
      state.vocabFiltered = [window.VOCAB_WORDS[0]];
    }
    if (resetIndex) {
      state.vocabIndex = 0;
      state.vocabFlipped = false;
      state.vocabVotes = {};
    } else if (state.vocabIndex >= state.vocabFiltered.length) {
      state.vocabIndex = 0;
    }
    renderFlashcard();
  }

  function renderFlashcard() {
    const word = state.vocabFiltered[state.vocabIndex] || window.VOCAB_WORDS[0];
    const catObj = window.VOCAB_CATEGORIES.find((c) => c.id === word.cat);
    const catLabel = catObj ? (state.lang === 'bn' ? catObj.bn : catObj.en) : word.cat;

    $('vocab-counter').textContent = `${state.vocabIndex + 1} / ${state.vocabFiltered.length}`;
    $('card-category').textContent = `${catLabel} • L${word.lvl}`;
    $('card-freq').textContent = `~${word.freq}× in Quran`;
    $('card-arabic').textContent = word.ar;
    $('card-pron').textContent = `${word.bnPron}  •  ${word.tr}`;
    $('card-bn').textContent = word.bn;
    $('card-en').textContent = word.en;

    const meaningBox = $('card-meaning-box');
    const hint = $('card-hint');
    if (state.vocabFlipped) {
      meaningBox.classList.remove('hidden');
      hint.style.display = 'none';
    } else {
      meaningBox.classList.add('hidden');
      hint.style.display = 'block';
    }

    let knowCount = 0;
    let practiceCount = 0;
    Object.values(state.vocabVotes).forEach((v) => {
      if (v === 'know') knowCount++;
      if (v === 'practice') practiceCount++;
    });
    $('know-count').textContent = knowCount;
    $('practice-count').textContent = practiceCount;
  }

  function broadcastVocabState() {
    if (!bridge.isEffectiveHost()) return;
    const word = state.vocabFiltered[state.vocabIndex];
    if (!word) return;
    bridge.broadcastTcp({
      type: 'VOCAB_STATE',
      wordId: word.id,
      flipped: state.vocabFlipped,
      cat: state.vocabCat,
      lvl: state.vocabLvl,
    });
  }

  // ========================
  // MULTIPLAYER QUIZ
  // ========================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuizQuestions(catId, count, mode) {
    let pool = window.VOCAB_WORDS.filter((w) => catId === 'all' || w.cat === catId);
    if (pool.length < 4) pool = [...window.VOCAB_WORDS];
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

    return picked.map((target) => {
      const distractors = shuffle(window.VOCAB_WORDS.filter((w) => w.id !== target.id)).slice(0, 3);
      const choices = shuffle([target, ...distractors]);

      if (mode === 'mean2ar') {
        return {
          wordId: target.id,
          mode,
          prompt: `${target.bn} — ${target.en}`,
          sub: state.lang === 'bn' ? 'সঠিক আরবি শব্দটি বেছে নিন' : 'Choose the matching Arabic word',
          isArabicPrompt: false,
          options: choices.map((c) => ({
            id: c.id,
            label: c.ar,
            isArabic: true,
          })),
          answerId: target.id,
          revealText: `${target.ar} (${target.bnPron}) = ${target.bn} / ${target.en}`,
        };
      }

      return {
        wordId: target.id,
        mode,
        prompt: target.ar,
        sub: `${target.bnPron} • ${target.tr}`,
        isArabicPrompt: true,
        options: choices.map((c) => ({
          id: c.id,
          label: `${c.bn} (${c.en})`,
          isArabic: false,
        })),
        answerId: target.id,
        revealText: `${target.ar} (${target.bnPron}) = ${target.bn} / ${target.en}`,
      };
    });
  }

  function startQuizAsHost() {
    if (!bridge.isEffectiveHost()) return;
    const catId = $('quiz-cat-select').value;
    const count = Number($('quiz-count-select').value) || 10;
    const mode = $('quiz-mode-select').value || 'ar2mean';

    const questions = buildQuizQuestions(catId, count, mode);
    const scores = {};
    bridge.participants.forEach((p) => {
      scores[p.id] = { pts: 0, streak: 0 };
    });

    state.quiz.active = true;
    state.quiz.finished = false;
    state.quiz.questions = questions;
    state.quiz.currentIndex = 0;
    state.quiz.scores = scores;

    bridge.broadcastTcp({
      type: 'QUIZ_START',
      questions,
      scores,
    });

    startQuizRound(0);
  }

  function startQuizRound(index) {
    const qz = state.quiz;
    qz.currentIndex = index;
    qz.timeLeft = 15;
    qz.revealed = false;
    qz.myAnswerId = null;
    qz.answersByPlayer = {};

    clearInterval(qz.timerInterval);
    renderQuizView();

    qz.timerInterval = setInterval(() => {
      qz.timeLeft = Math.max(0, qz.timeLeft - 1);
      $('quiz-timer').textContent = `${qz.timeLeft}s`;
      if (qz.timeLeft <= 0) {
        clearInterval(qz.timerInterval);
        if (bridge.isEffectiveHost() && !qz.revealed) {
          revealQuizRound(false);
        }
      }
    }, 1000);
  }

  function submitQuizAnswer(optionId) {
    const qz = state.quiz;
    if (!qz.active || qz.revealed || qz.myAnswerId !== null) return;
    const q = qz.questions[qz.currentIndex];
    if (!q) return;

    qz.myAnswerId = optionId;
    const correct = optionId === q.answerId;
    const points = correct ? 100 + qz.timeLeft * 4 : 0;

    if (correct) sound.playCorrect();
    else sound.playWrong();

    if (bridge.isEffectiveHost()) {
      recordPlayerAnswer(bridge.me.id, optionId, correct, points);
    } else {
      bridge.sendTcp(bridge.getEffectiveHostId(), {
        type: 'QUIZ_ANSWER',
        index: qz.currentIndex,
        optionId,
        timeLeft: qz.timeLeft,
      });
    }

    renderQuizView();
  }

  function recordPlayerAnswer(pid, optionId, correct, points) {
    const qz = state.quiz;
    if (qz.answersByPlayer[pid]) return;

    if (!qz.scores[pid]) qz.scores[pid] = { pts: 0, streak: 0 };
    if (correct) {
      qz.scores[pid].streak += 1;
      const streakBonus = qz.scores[pid].streak >= 3 ? 25 : 0;
      qz.scores[pid].pts += points + streakBonus;
    } else {
      qz.scores[pid].streak = 0;
    }

    qz.answersByPlayer[pid] = { optionId, correct, points };
    renderScoreboard();

    if (bridge.isEffectiveHost()) {
      bridge.broadcastTcp({ type: 'QUIZ_SCORES', scores: qz.scores });
      // Auto-reveal if everyone answered
      const activeIds = bridge.participants.map((p) => p.id);
      const allAnswered = activeIds.every((id) => Boolean(qz.answersByPlayer[id]));
      if (allAnswered && !qz.revealed) {
        revealQuizRound(false);
      }
    }
  }

  function revealQuizRound(fromNetwork = false) {
    const qz = state.quiz;
    qz.revealed = true;
    clearInterval(qz.timerInterval);

    if (!fromNetwork && bridge.isEffectiveHost()) {
      bridge.broadcastTcp({
        type: 'QUIZ_REVEAL',
        index: qz.currentIndex,
        scores: qz.scores,
      });
    }
    renderQuizView();
    renderScoreboard();
  }

  function nextQuizRound() {
    if (!bridge.isEffectiveHost()) return;
    const qz = state.quiz;
    if (qz.currentIndex + 1 >= qz.questions.length) {
      finishQuiz(false);
    } else {
      const nextIdx = qz.currentIndex + 1;
      bridge.broadcastTcp({ type: 'QUIZ_NEXT', index: nextIdx });
      startQuizRound(nextIdx);
    }
  }

  function finishQuiz(fromNetwork = false) {
    const qz = state.quiz;
    qz.active = false;
    qz.finished = true;
    clearInterval(qz.timerInterval);
    sound.playFinish();

    if (!fromNetwork && bridge.isEffectiveHost()) {
      bridge.broadcastTcp({ type: 'QUIZ_FINISH', scores: qz.scores });
    }
    renderQuizView();
    renderScoreboard();
  }

  function renderQuizView() {
    const qz = state.quiz;
    $('quiz-setup-view').style.display = !qz.active && !qz.finished ? 'flex' : 'none';
    $('quiz-play-view').style.display = qz.active ? 'flex' : 'none';
    $('quiz-finish-view').style.display = qz.finished ? 'flex' : 'none';

    updateRoleUI();

    if (qz.active) {
      const q = qz.questions[qz.currentIndex];
      if (!q) return;

      $('quiz-progress').textContent = `Q ${qz.currentIndex + 1} / ${qz.questions.length}`;
      $('quiz-timer').textContent = `${qz.timeLeft}s`;
      $('quiz-prompt-sub').textContent = q.sub;
      const promptMain = $('quiz-prompt-main');
      promptMain.textContent = q.prompt;
      promptMain.style.fontSize = q.isArabicPrompt ? '48px' : '22px';
      promptMain.style.direction = q.isArabicPrompt ? 'rtl' : 'ltr';

      const optsEl = $('quiz-options');
      optsEl.innerHTML = '';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt-btn' + (opt.isArabic ? ' arabic-opt' : '');
        btn.textContent = opt.label;
        btn.disabled = qz.myAnswerId !== null || qz.revealed;

        if (qz.myAnswerId === opt.id) btn.classList.add('selected');
        if (qz.revealed) {
          if (opt.id === q.answerId) btn.classList.add('correct');
          else if (qz.myAnswerId === opt.id) btn.classList.add('wrong');
        }
        btn.addEventListener('click', () => submitQuizAnswer(opt.id));
        optsEl.appendChild(btn);
      });

      const revealBar = $('quiz-reveal-bar');
      if (qz.revealed) {
        revealBar.style.display = 'flex';
        $('quiz-reveal-text').textContent = `✅ ${q.revealText}`;
        $('btn-quiz-next').style.display = bridge.isEffectiveHost() ? 'inline-flex' : 'none';
      } else {
        revealBar.style.display = 'none';
      }
    }

    if (qz.finished) {
      const entries = Object.entries(qz.scores).sort((a, b) => b[1].pts - a[1].pts);
      const topPts = entries.length ? entries[0][1].pts : 0;
      $('quiz-winner-text').textContent =
        state.lang === 'bn'
          ? `সর্বোচ্চ স্কোর: ${topPts} পয়েন্ট`
          : `Top Score: ${topPts} pts`;
    }
  }

  function renderScoreboard() {
    const list = $('scoreboard-list');
    list.innerHTML = '';

    const allIds = new Set([
      ...bridge.participants.map((p) => p.id),
      ...Object.keys(state.quiz.scores),
    ]);

    const sorted = [...allIds]
      .map((id) => ({
        id,
        pts: (state.quiz.scores[id] && state.quiz.scores[id].pts) || 0,
        streak: (state.quiz.scores[id] && state.quiz.scores[id].streak) || 0,
      }))
      .sort((a, b) => b.pts - a.pts);

    sorted.forEach((row, idx) => {
      const div = document.createElement('div');
      div.className = 'score-row';

      const userWrap = document.createElement('div');
      userWrap.className = 'score-user';

      const rank = document.createElement('span');
      rank.textContent = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `${idx + 1}.`;
      rank.style.fontSize = '13px';

      const av = document.createElement('div');
      av.className = 'avatar-box';
      av.appendChild(
        bridge.createProfileElement('avatar', row.id, { width: '22px', height: '22px' }, { width: '22px', height: '22px' })
      );

      const nm = document.createElement('div');
      nm.className = 'name-box';
      nm.appendChild(
        bridge.createProfileElement(
          'name',
          row.id,
          { fontSize: '12px', color: '#f3f7f5', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
          { width: '105px', height: '18px' }
        )
      );

      userWrap.appendChild(rank);
      userWrap.appendChild(av);
      userWrap.appendChild(nm);

      const pts = document.createElement('span');
      pts.className = 'score-pts';
      pts.textContent = `${row.pts} pts${row.streak >= 2 ? ` 🔥${row.streak}` : ''}`;

      div.appendChild(userWrap);
      div.appendChild(pts);
      list.appendChild(div);
    });
  }

  // ========================
  // FULL SYNC FOR NEW JOINERS
  // ========================
  function sendFullSyncTo(targetId) {
    if (!bridge.isEffectiveHost()) return;
    const currentWord = state.vocabFiltered[state.vocabIndex];
    bridge.sendTcp(targetId, {
      type: 'FULL_SYNC',
      activeTab: state.activeTab,
      bookId: state.bookId === 'local' ? 'level1' : state.bookId,
      pageNum: state.pageNum,
      scrollRatio: getScrollRatio(),
      bookmarks: state.bookmarks,
      vocabWordId: currentWord ? currentWord.id : 1,
      vocabFlipped: state.vocabFlipped,
      quiz: state.quiz.active
        ? {
            active: true,
            questions: state.quiz.questions,
            currentIndex: state.quiz.currentIndex,
            scores: state.quiz.scores,
            revealed: state.quiz.revealed,
          }
        : null,
    });
  }

  // ========================
  // INCOMING MESSAGES
  // ========================
  bridge.on('message', ({ from, data }) => {
    if (!data || typeof data !== 'object') return;
    const hostId = bridge.getEffectiveHostId();

    switch (data.type) {
      case 'FULL_SYNC':
        if (from !== hostId) return;
        if (data.bookmarks && Array.isArray(data.bookmarks)) {
          state.bookmarks = data.bookmarks;
          renderBookmarks();
        }
        state.hostBookId = data.bookId || 'level1';
        state.hostPageNum = data.pageNum || 1;
        state.hostScrollRatio = typeof data.scrollRatio === 'number' ? data.scrollRatio : 0;
        if (state.followHost) {
          loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
        }
        if (data.vocabWordId) {
          const idx = state.vocabFiltered.findIndex((w) => w.id === data.vocabWordId);
          if (idx >= 0) {
            state.vocabIndex = idx;
            state.vocabFlipped = Boolean(data.vocabFlipped);
            renderFlashcard();
          }
        }
        if (data.quiz && data.quiz.active) {
          state.quiz.active = true;
          state.quiz.finished = false;
          state.quiz.questions = data.quiz.questions;
          state.quiz.scores = data.quiz.scores || {};
          startQuizRound(data.quiz.currentIndex || 0);
          if (data.quiz.revealed) revealQuizRound(true);
          renderScoreboard();
        }
        if (data.activeTab) {
          switchTab(data.activeTab, true);
        }
        break;

      case 'TAB_CHANGE':
        if (from === hostId && data.tab) {
          switchTab(data.tab, true);
        }
        break;

      case 'BOOK_STATE':
        if (from !== hostId) return;
        state.hostBookId = data.bookId || state.hostBookId;
        state.hostPageNum = data.pageNum || 1;
        if (typeof data.scrollRatio === 'number') {
          state.hostScrollRatio = data.scrollRatio;
        }
        if (state.followHost) {
          if (state.hostBookId !== state.bookId) {
            loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
          } else if (typeof data.scrollRatio === 'number') {
            applyScrollRatio(data.scrollRatio);
            state.pageNum = state.hostPageNum;
            $('page-input').value = state.pageNum;
          } else {
            scrollToPage(state.hostPageNum, true);
          }
        } else {
          updateFollowButtonUI();
        }
        break;

      case 'BOOK_SCROLL':
        if (from !== hostId) return;
        if (data.bookId && data.bookId !== state.bookId) return;
        if (typeof data.pageNum === 'number') state.hostPageNum = data.pageNum;
        if (typeof data.scrollRatio === 'number') {
          state.hostScrollRatio = data.scrollRatio;
          if (state.followHost) {
            applyScrollRatio(data.scrollRatio);
            state.pageNum = state.hostPageNum;
            $('page-input').value = state.pageNum;
          } else {
            updateFollowButtonUI();
          }
        }
        break;

      case 'LASER_POS':
        if (
          from === hostId &&
          typeof data.page === 'number' &&
          typeof data.x === 'number' &&
          typeof data.y === 'number'
        ) {
          showLaserDot(data.page, data.x, data.y);
        }
        break;

      case 'BOOKMARK_ADD':
        if (data.bookId && data.page) {
          const exists = state.bookmarks.some(
            (b) => b.bookId === data.bookId && b.page === data.page
          );
          if (!exists) {
            state.bookmarks.push({ bookId: data.bookId, page: data.page });
            renderBookmarks();
            showToast(`🔖 P.${data.page}`, from);
          }
        }
        break;

      case 'REACTION':
        if (data.emoji) {
          sound.playNotify();
          showToast(data.emoji, from);
        }
        break;

      case 'VOCAB_STATE':
        if (from !== hostId) return;
        if (data.cat) {
          state.vocabCat = data.cat;
          $('vocab-cat-select').value = data.cat;
        }
        if (data.lvl) {
          state.vocabLvl = data.lvl;
          $('vocab-lvl-select').value = data.lvl;
        }
        filterVocab(false);
        if (data.wordId) {
          const idx = state.vocabFiltered.findIndex((w) => w.id === data.wordId);
          if (idx >= 0) {
            if (idx !== state.vocabIndex) state.vocabVotes = {};
            state.vocabIndex = idx;
          }
        }
        state.vocabFlipped = Boolean(data.flipped);
        renderFlashcard();
        break;

      case 'VOCAB_VOTE':
        if (data.vote === 'know' || data.vote === 'practice') {
          state.vocabVotes[from] = data.vote;
          renderFlashcard();
        }
        break;

      case 'QUIZ_START':
        if (from !== hostId) return;
        state.quiz.active = true;
        state.quiz.finished = false;
        state.quiz.questions = data.questions || [];
        state.quiz.scores = data.scores || {};
        switchTab('quiz', true);
        startQuizRound(0);
        renderScoreboard();
        break;

      case 'QUIZ_ANSWER':
        if (!bridge.isEffectiveHost() || !state.quiz.active) return;
        if (data.index !== state.quiz.currentIndex) return;
        {
          const q = state.quiz.questions[state.quiz.currentIndex];
          if (!q) return;
          const correct = data.optionId === q.answerId;
          const tLeft = Math.max(0, Math.min(15, Number(data.timeLeft) || 0));
          const points = correct ? 100 + tLeft * 4 : 0;
          recordPlayerAnswer(from, data.optionId, correct, points);
        }
        break;

      case 'QUIZ_SCORES':
        if (from === hostId && data.scores) {
          state.quiz.scores = data.scores;
          renderScoreboard();
        }
        break;

      case 'QUIZ_REVEAL':
        if (from === hostId) {
          if (data.scores) state.quiz.scores = data.scores;
          revealQuizRound(true);
        }
        break;

      case 'QUIZ_NEXT':
        if (from === hostId && typeof data.index === 'number') {
          startQuizRound(data.index);
        }
        break;

      case 'QUIZ_FINISH':
        if (from === hostId) {
          if (data.scores) state.quiz.scores = data.scores;
          finishQuiz(true);
        }
        break;

      default:
        break;
    }
  });

  // ========================
  // FREE4TALK LIFECYCLE EVENTS
  // ========================
  bridge.on('me', () => {
    updateRoleUI();
  });

  bridge.on('participants', (list) => {
    const prevKnown = state.knownParticipants;
    const currentSet = new Set(list.map((p) => p.id));

    // If we are effective host, send FULL_SYNC to newly arrived participants
    if (bridge.isReady && bridge.isEffectiveHost()) {
      list.forEach((p) => {
        if (p.id !== bridge.me.id && !prevKnown.has(p.id)) {
          sendFullSyncTo(p.id);
        }
      });
    }

    state.knownParticipants = currentSet;
    updateRoleUI();
    renderParticipantsBar();
    renderScoreboard();
  });

  bridge.on('displayMode', (mode) => {
    sound.setDisplayMode(mode);
    document.body.classList.toggle('is-minimized', mode === 'MINIMIZED');
  });

  bridge.on('ready', () => {
    updateRoleUI();
    renderParticipantsBar();
    renderScoreboard();
    loadBook('level1', 1, true);
  });

  // ========================
  // DOM EVENT BINDINGS
  // ========================
  function bindUIEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Language toggle
    $('btn-lang').addEventListener('click', () => {
      state.lang = state.lang === 'bn' ? 'en' : 'bn';
      document.documentElement.lang = state.lang;
      applyI18n();
    });

    // Mute toggle
    $('btn-mute').addEventListener('click', () => {
      sound.setUserMuted(!sound.userMuted);
      $('btn-mute').textContent = sound.userMuted ? '🔇' : '🔊';
    });

    // Quick study reactions
    document.querySelectorAll('.react-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const emoji = btn.dataset.react;
        sound.playNotify();
        showToast(emoji, bridge.me ? bridge.me.id : null);
        bridge.broadcastTcp({ type: 'REACTION', emoji });
      });
    });

    // Book language pills (Bengali / English / Arabic separate PDFs)
    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const nextLang = pill.dataset.pdfLang;
        if (!nextLang || nextLang === state.pdfLang) return;
        state.pdfLang = nextLang;
        document.querySelectorAll('.lang-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.pdfLang === nextLang);
        });
        if (state.bookId !== 'local') {
          loadBook(state.bookId, 1, true);
        }
      });
    });

    // Book selector cards
    document.querySelectorAll('.book-card').forEach((card) => {
      card.addEventListener('click', () => {
        const bid = card.dataset.book;
        if (bid) loadBook(bid, 1);
      });
    });

    // Local PDF input
    $('local-pdf-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadLocalPdfFile(file);
    });

    // PDF continuous scroll & zoom
    $('page-input').addEventListener('change', (e) => scrollToPage(e.target.value));

    $('pdf-viewport').addEventListener('scroll', () => {
      if (!state.currentPdfDoc) return;
      const visiblePage = detectVisiblePage();
      if (visiblePage !== state.pageNum) {
        state.pageNum = visiblePage;
        $('page-input').value = visiblePage;
      }
      if (state.isProgrammaticScroll) return;

      const ratio = getScrollRatio();
      if (bridge.isEffectiveHost()) {
        state.hostPageNum = state.pageNum;
        state.hostScrollRatio = ratio;
        const now = Date.now();
        if (now - state.lastScrollSentAt >= 80 && state.bookId !== 'local') {
          state.lastScrollSentAt = now;
          bridge.broadcastUdp({
            type: 'BOOK_SCROLL',
            bookId: state.bookId,
            pageNum: state.pageNum,
            scrollRatio: ratio,
          });
        }
        clearTimeout(state.scrollSettleTimer);
        state.scrollSettleTimer = setTimeout(() => {
          broadcastBookState();
        }, 250);
      } else if (state.followHost && Math.abs(ratio - state.hostScrollRatio) > 0.015) {
        state.followHost = false;
        updateFollowButtonUI();
      }
    });

    $('btn-zoom-in').addEventListener('click', () => {
      state.fitWidth = false;
      const ratio = getScrollRatio();
      state.scale = Math.min(2.5, state.scale + 0.15);
      rebuildPdfPages(state.pageNum, ratio);
    });
    $('btn-zoom-out').addEventListener('click', () => {
      state.fitWidth = false;
      const ratio = getScrollRatio();
      state.scale = Math.max(0.5, state.scale - 0.15);
      rebuildPdfPages(state.pageNum, ratio);
    });
    $('btn-fit-width').addEventListener('click', () => {
      state.fitWidth = true;
      const ratio = getScrollRatio();
      rebuildPdfPages(state.pageNum, ratio);
    });

    // Follow host toggle
    $('btn-follow-host').addEventListener('click', () => {
      state.followHost = !state.followHost;
      updateFollowButtonUI();
      if (state.followHost) {
        if (state.hostBookId !== state.bookId) {
          loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
        } else {
          applyScrollRatio(state.hostScrollRatio);
          state.pageNum = state.hostPageNum;
          $('page-input').value = state.pageNum;
        }
      }
    });

    // Bookmark current page
    $('btn-bookmark').addEventListener('click', () => {
      if (state.bookId === 'local') return;
      const exists = state.bookmarks.some(
        (b) => b.bookId === state.bookId && b.page === state.pageNum
      );
      if (!exists) {
        state.bookmarks.push({ bookId: state.bookId, page: state.pageNum });
        renderBookmarks();
        bridge.broadcastTcp({
          type: 'BOOKMARK_ADD',
          bookId: state.bookId,
          page: state.pageNum,
        });
        showToast(`🔖 P.${state.pageNum}`);
      }
    });

    // Laser pointer (Host only, throttled UDP)
    $('btn-pointer').addEventListener('click', () => {
      state.pointerEnabled = !state.pointerEnabled;
      $('btn-pointer').classList.toggle('active', state.pointerEnabled);
      $('pdf-pages-container')
        .querySelectorAll('.pdf-page-slot')
        .forEach((s) => s.classList.toggle('pointer-active', state.pointerEnabled));
    });

    const sendLaser = (targetEl, clientX, clientY) => {
      if (!state.pointerEnabled || !bridge.isEffectiveHost()) return;
      const slot = targetEl && targetEl.closest ? targetEl.closest('.pdf-page-slot') : null;
      if (!slot) return;
      const pageNum = Number(slot.dataset.page);
      if (!pageNum) return;

      const now = Date.now();
      if (now - state.lastLaserSentAt < 50) return; // max 20 Hz UDP
      state.lastLaserSentAt = now;

      const rect = slot.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      showLaserDot(pageNum, nx, ny);
      bridge.broadcastUdp({ type: 'LASER_POS', page: pageNum, x: nx, y: ny });
    };

    $('pdf-pages-container').addEventListener('mousemove', (e) => {
      sendLaser(e.target, e.clientX, e.clientY);
    });
    $('pdf-pages-container').addEventListener(
      'touchmove',
      (e) => {
        if (!state.pointerEnabled) return;
        const touch = e.touches && e.touches[0];
        if (touch) {
          const el = document.elementFromPoint(touch.clientX, touch.clientY);
          sendLaser(el, touch.clientX, touch.clientY);
        }
      },
      { passive: true }
    );

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (state.activeTab === 'vocab') {
        if (e.key === ' ') {
          e.preventDefault();
          toggleFlashcardFlip();
        }
        if (e.key === 'ArrowRight') stepFlashcard(1);
        if (e.key === 'ArrowLeft') stepFlashcard(-1);
      }
    });

    // Resize re-fit
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.activeTab === 'books' && state.fitWidth && state.currentPdfDoc) {
          rebuildPdfPages(state.pageNum, getScrollRatio());
        }
      }, 160);
    });

    // Vocab Flashcard events
    const toggleFlashcardFlip = () => {
      state.vocabFlipped = !state.vocabFlipped;
      renderFlashcard();
      broadcastVocabState();
    };

    const stepFlashcard = (delta) => {
      const len = state.vocabFiltered.length;
      state.vocabIndex = (state.vocabIndex + delta + len) % len;
      state.vocabFlipped = false;
      state.vocabVotes = {};
      renderFlashcard();
      broadcastVocabState();
    };

    $('flashcard').addEventListener('click', toggleFlashcardFlip);
    $('btn-card-flip').addEventListener('click', toggleFlashcardFlip);
    $('btn-card-prev').addEventListener('click', () => stepFlashcard(-1));
    $('btn-card-next').addEventListener('click', () => stepFlashcard(1));
    $('btn-card-random').addEventListener('click', () => {
      state.vocabIndex = Math.floor(Math.random() * state.vocabFiltered.length);
      state.vocabFlipped = false;
      state.vocabVotes = {};
      renderFlashcard();
      broadcastVocabState();
    });

    $('vocab-cat-select').addEventListener('change', (e) => {
      state.vocabCat = e.target.value;
      filterVocab(true);
      broadcastVocabState();
    });
    $('vocab-lvl-select').addEventListener('change', (e) => {
      state.vocabLvl = e.target.value;
      filterVocab(true);
      broadcastVocabState();
    });
    $('vocab-search').addEventListener('input', (e) => {
      state.vocabQuery = e.target.value;
      filterVocab(true);
    });

    $('btn-know-word').addEventListener('click', () => {
      if (!bridge.me) return;
      state.vocabVotes[bridge.me.id] = 'know';
      renderFlashcard();
      bridge.broadcastTcp({ type: 'VOCAB_VOTE', vote: 'know' });
    });
    $('btn-practice-word').addEventListener('click', () => {
      if (!bridge.me) return;
      state.vocabVotes[bridge.me.id] = 'practice';
      renderFlashcard();
      bridge.broadcastTcp({ type: 'VOCAB_VOTE', vote: 'practice' });
    });

    // Quiz controls
    $('btn-start-quiz').addEventListener('click', startQuizAsHost);
    $('btn-quiz-next').addEventListener('click', nextQuizRound);
    $('btn-end-quiz').addEventListener('click', () => finishQuiz(false));
    $('btn-quiz-restart').addEventListener('click', () => {
      state.quiz.active = false;
      state.quiz.finished = false;
      renderQuizView();
    });
  }

  // Boot
  bindUIEvents();
  applyI18n();
  filterVocab(true);
  bridge.init();
})();
