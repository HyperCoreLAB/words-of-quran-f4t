/**
 * Words of Quran (কুরআনের শব্দাবলি) — iOS 27 Liquid Glass Free4Talk External App
 * - English default language; 3 separate PDF editions (English, Arabic, Bengali) for Level 1 & Level 2
 * - Welcome Glass Pop-up -> Books Library Shelf -> Full-Screen Continuous Vertical Scroll PDF Reader
 * - Floating centered rounded Glass Header & Footer with scroll-triggered auto-hide HUD
 * - Always-visible circular iOS 27 Back button in Reader mode
 * - Right-side Header Language & Settings Glass Pop-up (Language, Dark/Light, Paper Filter, Sound)
 * - Synced Flashcards + Multi-difficulty Live Multiplayer Quiz (Easy / Medium / Hard / Master)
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
        en: './books/level-1-en.pdf',
        ar: './books/level-1-ar.pdf',
        bn: './books/level-1.pdf',
      },
      en: 'Words of Quran — Level 1',
      ar: 'كلمات القرآن — المستوى ١',
      bn: 'কুরআনের শব্দাবলি — লেভেল ১',
      shortEn: 'Level 1',
      shortAr: 'المستوى ١',
      shortBn: 'লেভেল ১',
    },
    level2: {
      id: 'level2',
      urls: {
        en: './books/level-2-en.pdf',
        ar: './books/level-2-ar.pdf',
        bn: './books/level-2.pdf',
      },
      en: 'Words of Quran — Level 2',
      ar: 'كلمات القرآن — المستوى ٢',
      bn: 'কুরআনের শব্দাবলি — লেভেল ২',
      shortEn: 'Level 2',
      shortAr: 'المستوى ٢',
      shortBn: 'লেভেল ২',
    },
  };

  const DIFFICULTIES = {
    easy: { time: 20, levelFilter: 1, basePts: 80, speedMult: 3 },
    medium: { time: 15, levelFilter: null, basePts: 100, speedMult: 4 },
    hard: { time: 10, levelFilter: null, basePts: 130, speedMult: 6 },
    extreme: { time: 7, levelFilter: null, basePts: 160, speedMult: 10 },
  };

  const I18N = {
    en: {
      appTitle: 'Words of Quran',
      tabBooks: 'Books',
      tabVocab: 'Flashcards',
      tabQuiz: 'Quiz',
      libraryHeroTitle: 'Words of Quran — Library',
      libraryHeroSub: 'Choose a book thumbnail to open the full-screen synced PDF reader, or jump straight into the Quiz.',
      libraryBtn: 'Books',
      selectBook: 'Select Book',
      book1Title: 'Words of Quran — Level 1',
      book1Desc: 'Jobayer Al Mahmud • 600 core words',
      book2Title: 'Words of Quran — Level 2',
      book2Desc: 'Jobayer Al Mahmud • 900 advanced words',
      loadLocalPdf: 'Open Local PDF',
      bookmarks: 'Shared Bookmarks',
      addBookmark: 'Bookmark Current Page',
      roomMembers: 'Room Participants',
      roomChat: 'Room Study Chat',
      settingsTitle: 'Settings & Language',
      pdfLangLabel: 'Language (App & PDF Book)',
      themeLabel: 'Appearance',
      paperLabel: 'PDF Paper Filter',
      soundLabel: 'Sound Effects',
      prev: 'Prev',
      next: 'Next',
      fitWidth: 'Fit',
      followingHost: 'Sync',
      freeBrowse: 'Free',
      tapToFlip: 'Tap card to reveal meaning',
      flipCard: 'Reveal / Hide',
      knowIt: 'Know It',
      practiceMore: 'Practice',
      quizTitle: 'Live Quranic Vocabulary Quiz',
      quizDesc: 'Play together in real time — faster correct answers earn bonus points!',
      startQuiz: 'Start Room Quiz',
      waitHostQuiz: 'Waiting for the Host to start the quiz...',
      endQuiz: 'End Quiz',
      nextQuestion: 'Next ▶',
      quizFinished: 'Quiz Complete!',
      playAgain: 'Play Again',
      scoreboard: 'Room Scoreboard',
      hostLabel: 'Host',
      actingHostLabel: 'Acting Host',
      guestLabel: 'Guest',
      noBookmarks: 'No bookmarks yet',
      loadingPdf: 'Loading PDF...',
      pdfMissing: 'PDF not found. Use "Open Local PDF" or switch to Flashcards / Quiz.',
    },
    bn: {
      appTitle: 'কুরআনের শব্দাবলি',
      tabBooks: 'বই',
      tabVocab: 'ফ্ল্যাশকার্ড',
      tabQuiz: 'কুইজ',
      libraryHeroTitle: 'কুরআনের শব্দাবলি — লাইব্রেরি',
      libraryHeroSub: 'যেকোনো বইয়ে ক্লিক করে ফুল-স্ক্রিন সিঙ্কড PDF পড়ুন অথবা লাইভ কুইজ খেলুন।',
      libraryBtn: 'বইসমূহ',
      selectBook: 'বই নির্বাচন করুন',
      book1Title: 'কুরআনের শব্দাবলি — লেভেল ১',
      book1Desc: 'জোবায়ের আল মাহমুদ • ৬০০ শব্দে ৬০,০৫৬ শব্দ',
      book2Title: 'কুরআনের শব্দাবলি — লেভেল ২',
      book2Desc: 'জোবায়ের আল মাহমুদ • ৯০০ শব্দে ৭,৫০০ শব্দ',
      loadLocalPdf: 'নিজের PDF খুলুন',
      bookmarks: 'শেয়ার্ড বুকমার্ক',
      addBookmark: 'বর্তমান পৃষ্ঠা বুকমার্ক করুন',
      roomMembers: 'রুমের সদস্যবৃন্দ',
      roomChat: 'রুম স্টাডি চ্যাট',
      settingsTitle: 'সেটিংস ও ভাষা',
      pdfLangLabel: 'ভাষা (অ্যাপ ও PDF বই)',
      themeLabel: 'থিম',
      paperLabel: 'PDF পেপার ফিল্টার',
      soundLabel: 'সাউন্ড',
      prev: 'পূর্বের',
      next: 'পরের',
      fitWidth: 'ফিট',
      followingHost: 'সিঙ্ক',
      freeBrowse: 'ফ্রি',
      tapToFlip: 'অর্থ দেখতে কার্ডে ক্লিক করুন',
      flipCard: 'অর্থ দেখুন / লুকান',
      knowIt: 'জানি',
      practiceMore: 'আবার দেখব',
      quizTitle: 'লাইভ কুরআনিক শব্দভান্ডার কুইজ',
      quizDesc: 'রুমের সবাই একসাথে অংশ নিন — সঠিক ও দ্রুত উত্তরে বেশি পয়েন্ট!',
      startQuiz: 'কুইজ শুরু করুন',
      waitHostQuiz: 'হোস্ট কুইজ শুরু করলে এখানে প্রশ্ন দেখা যাবে...',
      endQuiz: 'শেষ করুন',
      nextQuestion: 'পরবর্তী ▶',
      quizFinished: 'কুইজ সম্পন্ন হয়েছে!',
      playAgain: 'আবার খেলুন',
      scoreboard: 'রুম স্কোরবোর্ড',
      hostLabel: 'হোস্ট',
      actingHostLabel: 'অ্যাক্টিং হোস্ট',
      guestLabel: 'অংশগ্রহণকারী',
      noBookmarks: 'কোনো বুকমার্ক নেই',
      loadingPdf: 'PDF লোড হচ্ছে...',
      pdfMissing: 'PDF পাওয়া যায়নি। "নিজের PDF খুলুন" বা ফ্ল্যাশকার্ড/কুইজ ব্যবহার করুন।',
    },
    ar: {
      appTitle: 'كلمات القرآن',
      tabBooks: 'الكتب',
      tabVocab: 'البطاقات',
      tabQuiz: 'الاختبار',
      libraryHeroTitle: 'مكتبة كلمات القرآن',
      libraryHeroSub: 'اختر غلاف الكتاب لفتح قارئ PDF بملء الشاشة، أو ابدأ الاختبار الجماعي مباشرة.',
      libraryBtn: 'الكتب',
      selectBook: 'اختر الكتاب',
      book1Title: 'كلمات القرآن — المستوى الأول',
      book1Desc: 'المفردات القرآنية الأساسية الأكثر تكراراً',
      book2Title: 'كلمات القرآن — المستوى الثاني',
      book2Desc: 'المفردات القرآنية المتقدمة والشائعة',
      loadLocalPdf: 'فتح ملف PDF محلي',
      bookmarks: 'الإشارات المرجعية',
      addBookmark: 'حفظ الصفحة الحالية',
      roomMembers: 'المشاركون في الغرفة',
      roomChat: 'دردشة الدراسة',
      settingsTitle: 'الإعدادات واللغة',
      pdfLangLabel: 'اللغة (التطبيق وكتاب PDF)',
      themeLabel: 'المظهر',
      paperLabel: 'لون صفحة PDF',
      soundLabel: 'الأصوات',
      prev: 'السابق',
      next: 'التالي',
      fitWidth: 'ملاءمة',
      followingHost: 'مزامنة',
      freeBrowse: 'تصفح حر',
      tapToFlip: 'اضغط على البطاقة لإظهار المعنى',
      flipCard: 'إظهار / إخفاء',
      knowIt: 'أعرفها',
      practiceMore: 'مراجعة',
      quizTitle: 'اختبار مفردات القرآن المباشر',
      quizDesc: 'تنافسوا معاً في الوقت الفعلي — الإجابات الأسرع تمنح نقاطاً أعلى!',
      startQuiz: 'بدء الاختبار',
      waitHostQuiz: 'بانتظار المضيف لبدء الاختبار...',
      endQuiz: 'إنهاء',
      nextQuestion: 'التالي ▶',
      quizFinished: 'انتهى الاختبار!',
      playAgain: 'العب مجدداً',
      scoreboard: 'لوحة النقاط',
      hostLabel: 'المضيف',
      actingHostLabel: 'المضيف البديل',
      guestLabel: 'مشارك',
      noBookmarks: 'لا توجد إشارات مرجعية بعد',
      loadingPdf: 'جاري تحميل PDF...',
      pdfMissing: 'تعذر تحميل الملف. جرّب فتح ملف PDF محلي أو استخدم البطاقات والاختبار.',
    },
  };

  const bridge = new window.Free4TalkBridge();
  const sound = new window.SoundManager();

  // Application State (English Default)
  const state = {
    lang: 'en',
    pdfLang: 'en', // 'en' | 'ar' | 'bn'
    activeTab: 'books',
    inReader: false,
    knownParticipants: new Set(),

    // Book / PDF state (continuous vertical scroll)
    bookId: 'level1',
    hostBookId: 'level1',
    pageNum: 1,
    hostPageNum: 1,
    hostScrollRatio: 0,
    totalPages: 1,
    scale: 1.15,
    fitWidth: true,
    followHost: true,
    pointerEnabled: false,
    bookmarks: [],
    pdfDocCache: {},
    currentPdfDoc: null,
    pageObserver: null,
    renderedPages: new Set(),
    renderingPages: new Set(),
    renderQueue: [],
    isProcessingQueue: false,
    activeRenderTask: null,
    activeRenderPage: null,
    renderEpoch: 0,
    renderDebounceTimer: null,
    lastAvatarSig: '',
    slotHeight: 630,
    scrollRafPending: false,
    basePageWidth: 414,
    basePageHeight: 630,
    isProgrammaticScroll: false,
    lastScrollTop: 0,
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
    vocabVotes: {},

    // Room Chat state
    chatOpen: false,
    chatUnread: 0,
    chatMessages: [], // [{ from, text, pageTag }]

    // Quiz state
    quiz: {
      active: false,
      finished: false,
      difficulty: 'medium',
      questions: [],
      currentIndex: 0,
      timeLeft: 15,
      revealed: false,
      myAnswerId: null,
      answersByPlayer: {},
      scores: {},
      timerInterval: null,
    },
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    const badgeMap = { en: 'EN', bn: 'বাংলা', ar: 'عربي' };
    $('header-lang-badge').textContent = badgeMap[state.pdfLang] || 'EN';
    updateFooterBookLabel();
    updateRoleUI();
    updateFollowButtonUI();
    renderBookmarks();
    renderVocabCategorySelects();
    renderFlashcard();
  }

  function updateFooterBookLabel() {
    const b = BOOKS[state.bookId];
    if (!b) {
      $('footer-book-label').textContent = 'Local PDF';
      return;
    }
    if (state.lang === 'bn') $('footer-book-label').textContent = b.shortBn;
    else if (state.lang === 'ar') $('footer-book-label').textContent = b.shortAr;
    else $('footer-book-label').textContent = b.shortEn;
  }

  // ========================
  // GLASS MODALS
  // ========================
  function openModal(id) {
    closeAllModals();
    const el = $(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.remove('open');
  }

  function closeAllModals() {
    document.querySelectorAll('.glass-modal-backdrop.open').forEach((m) => {
      m.classList.remove('open');
    });
    $('reactions-popover').classList.remove('open');
  }

  // ========================
  // ROLE & PARTICIPANTS UI
  // ========================
  function updateRoleUI() {
    const pill = $('role-pill');
    const dot = $('role-dot');
    const isHost = bridge.isEffectiveHost();

    $('participant-count').textContent = Math.max(1, bridge.participants.length);

    if (!bridge.isReady) {
      pill.textContent = 'Connecting...';
      dot.className = 'role-dot guest';
      return;
    }
    if (bridge.isOriginalOwner()) {
      pill.textContent = `👑 ${t('hostLabel')}`;
      dot.className = 'role-dot';
    } else if (isHost) {
      pill.textContent = `⭐ ${t('actingHostLabel')}`;
      dot.className = 'role-dot';
    } else {
      pill.textContent = `👤 ${t('guestLabel')}`;
      dot.className = 'role-dot guest';
    }

    document.body.classList.toggle('is-guest', !isHost);
    $('btn-start-quiz').style.display = isHost ? 'inline-flex' : 'none';
    $('quiz-guest-wait').style.display = isHost ? 'none' : 'block';
    $('btn-end-quiz').style.display = isHost && state.quiz.active ? 'inline-flex' : 'none';
    $('btn-quiz-next').style.display =
      isHost && state.quiz.active && state.quiz.revealed ? 'inline-flex' : 'none';
    $('btn-quiz-restart').style.display = isHost ? 'inline-flex' : 'none';

    $('btn-pointer').style.display = isHost ? 'inline-flex' : 'none';
    $('btn-open-books').style.display = isHost ? 'inline-flex' : 'none';
    $('btn-header-books').style.display = isHost ? 'inline-flex' : 'none';
    $('btn-back-library').style.display = isHost ? 'inline-flex' : 'none';
    $('readerBackBtn').style.visibility = isHost ? 'visible' : 'hidden';
    $('btn-bookmark').style.display = isHost ? 'inline-flex' : 'none';
    $('btn-follow-host').style.display = isHost ? 'none' : 'inline-flex';
    if (!isHost) {
      state.followHost = true;
      updateFollowButtonUI();
    }
  }

  function renderHeaderAvatars() {
    const strip = $('header-avatar-strip');
    if (!strip) return;
    const sig = bridge.participants.slice(0, 4).map((p) => p.id).join('|');
    if (sig === state.lastAvatarSig) return;
    state.lastAvatarSig = sig;
    strip.innerHTML = '';
    bridge.participants.slice(0, 4).forEach((p) => {
      const box = document.createElement('span');
      box.className = 'header-avatar-mini';
      box.appendChild(
        bridge.createProfileElement(
          'avatar',
          p.id,
          { width: '20px', height: '20px' },
          { width: '20px', height: '20px' }
        )
      );
      strip.appendChild(box);
    });
  }

  function renderChatMessages() {
    const list = $('chat-messages');
    if (!list) return;
    list.innerHTML = '';
    if (!state.chatMessages.length) {
      const empty = document.createElement('div');
      empty.className = 'modal-label';
      empty.style.textAlign = 'center';
      empty.style.marginTop = '18px';
      empty.textContent = 'Ask a question or react live with your room!';
      list.appendChild(empty);
      return;
    }
    state.chatMessages.forEach((m) => {
      const div = document.createElement('div');
      const isMine = bridge.me && m.from === bridge.me.id;
      div.className = 'chat-msg' + (isMine ? ' mine' : '');

      const head = document.createElement('div');
      head.className = 'chat-msg-head';

      const av = document.createElement('div');
      av.className = 'avatar-box';
      av.style.width = '18px';
      av.style.height = '18px';
      av.appendChild(
        bridge.createProfileElement('avatar', m.from, { width: '18px', height: '18px' }, { width: '18px', height: '18px' })
      );

      const nm = document.createElement('div');
      nm.className = 'name-box';
      nm.appendChild(
        bridge.createProfileElement(
          'name',
          m.from,
          {
            fontSize: '11.5px',
            fontWeight: 'bold',
            color: document.documentElement.dataset.theme === 'light' ? '#0f172a' : '#e6be6a',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
          { width: '110px', height: '16px' }
        )
      );

      head.appendChild(av);
      head.appendChild(nm);
      if (m.pageTag) {
        const tag = document.createElement('span');
        tag.style.marginLeft = 'auto';
        tag.style.fontSize = '10.5px';
        tag.textContent = m.pageTag;
        head.appendChild(tag);
      }

      const body = document.createElement('div');
      body.textContent = m.text;
      body.style.wordBreak = 'break-word';

      div.appendChild(head);
      div.appendChild(body);
      list.appendChild(div);
    });
    list.scrollTop = list.scrollHeight;
  }

  function updateChatUnreadBadge() {
    const badge = $('chat-unread-badge');
    if (!badge) return;
    if (state.chatUnread > 0 && !state.chatOpen) {
      badge.textContent = state.chatUnread > 9 ? '9+' : String(state.chatUnread);
      badge.classList.add('show');
    } else {
      badge.classList.remove('show');
    }
  }

  function appendChatMessage(from, text, pageTag = '', notify = true) {
    if (!text) return;
    state.chatMessages.push({ from, text: String(text).slice(0, 200), pageTag });
    if (state.chatMessages.length > 60) state.chatMessages.shift();
    renderChatMessages();
    if (notify && !state.chatOpen) {
      state.chatUnread += 1;
      updateChatUnreadBadge();
      sound.playNotify();
      showToast(text.slice(0, 48), from);
    }
  }

  function sendChatMessage(rawText) {
    const text = String(rawText || '').trim().slice(0, 200);
    if (!text || !bridge.me) return;
    const pageTag = state.inReader ? `P.${state.pageNum}` : '';
    appendChatMessage(bridge.me.id, text, pageTag, false);
    bridge.broadcastTcp({ type: 'CHAT_MSG', text, pageTag });
  }

  function renderParticipantsList() {
    renderHeaderAvatars();
    const container = $('participants-list');
    container.innerHTML = '';
    const hostId = bridge.getEffectiveHostId();

    bridge.participants.forEach((p) => {
      const row = document.createElement('div');
      row.className = 'participant-row';

      const left = document.createElement('div');
      left.style.display = 'flex';
      left.style.alignItems = 'center';
      left.style.gap = '8px';

      const avatarBox = document.createElement('div');
      avatarBox.className = 'avatar-box';
      avatarBox.appendChild(
        bridge.createProfileElement(
          'avatar',
          p.id,
          { width: '24px', height: '24px' },
          { width: '24px', height: '24px' }
        )
      );

      const nameBox = document.createElement('div');
      nameBox.className = 'name-box';
      nameBox.appendChild(
        bridge.createProfileElement(
          'name',
          p.id,
          {
            fontSize: '13px',
            color: document.documentElement.dataset.theme === 'light' ? '#0f172a' : '#f1f5f9',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
          { width: '140px', height: '18px' }
        )
      );

      left.appendChild(avatarBox);
      left.appendChild(nameBox);
      row.appendChild(left);

      const badge = document.createElement('span');
      badge.className = 'shelf-tag' + (p.id === hostId ? ' gold' : '');
      badge.textContent = p.id === hostId ? `👑 ${t('hostLabel')}` : t('guestLabel');
      row.appendChild(badge);

      container.appendChild(row);
    });
  }

  function showToast(text, senderId = null) {
    const container = $('toast-container');
    const item = document.createElement('div');
    item.className = 'toast-item ios-glass-strong';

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
          { fontSize: '12px', fontWeight: 'bold', color: '#e6be6a', whiteSpace: 'nowrap' },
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
    }, 3000);
  }

  // ========================
  // TABS & READER VIEW STATE
  // ========================
  function setReaderMode(enabled) {
    state.inReader = Boolean(enabled);
    document.body.classList.toggle('in-reader', state.inReader && state.activeTab === 'books');
    document.body.classList.remove('hud-hidden');
    $('books-library-view').classList.toggle('hidden', state.inReader);
    $('books-reader-view').classList.toggle('hidden', !state.inReader);
    $('bottomFooterWrap').style.display =
      state.inReader && state.activeTab === 'books' ? 'flex' : 'none';
  }

  function switchTab(tab, fromNetwork = false) {
    if (!['books', 'vocab', 'quiz'].includes(tab)) return;
    state.activeTab = tab;
    document.body.classList.remove('hud-hidden');

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tab}`);
    });

    document.body.classList.toggle('in-reader', state.inReader && tab === 'books');
    $('bottomFooterWrap').style.display =
      state.inReader && tab === 'books' ? 'flex' : 'none';

    if (tab === 'books' && state.inReader && state.currentPdfDoc) {
      rebuildPdfPages(state.pageNum, getScrollRatio());
    }

    if (!fromNetwork && bridge.isEffectiveHost()) {
      bridge.broadcastTcp({ type: 'TAB_CHANGE', tab });
    }
  }

  // ========================
  // FULL-SCREEN SCROLL PDF READER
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
    btn.classList.add('active');
    btn.innerHTML = `🔒 <span>${t('followingHost')} (P.${state.hostPageNum})</span>`;
  }

  function highlightActiveBookCard() {
    document.querySelectorAll('.book-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.book === state.bookId);
    });
    updateFooterBookLabel();
  }

  async function loadBook(bookId, targetPage = 1, fromNetwork = false, targetScrollRatio = null) {
    const book = BOOKS[bookId];
    if (!book) return;

    setReaderMode(true);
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
      const pdfUrl = (book.urls && book.urls[state.pdfLang]) || book.urls.en;
      const cacheKey = `${bookId}:${state.pdfLang}`;
      let pdfDoc = state.pdfDocCache[cacheKey];
      if (!pdfDoc) {
        const loadingTask = window.pdfjsLib.getDocument({
          url: pdfUrl,
          rangeChunkSize: 65536,
          disableStream: false,
          disableAutoFetch: true,
        });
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
    setReaderMode(true);
    closeAllModals();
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
      const availW = Math.max(260, Math.min(viewportEl.clientWidth - 28, 900));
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

    // Invalidate & cancel any in-flight render from a previous scale/book
    state.renderEpoch += 1;
    state.renderQueue = [];
    if (state.activeRenderTask) {
      try { state.activeRenderTask.cancel(); } catch (_) {}
      state.activeRenderTask = null;
      state.activeRenderPage = null;
    }
    state.isProcessingQueue = false;

    if (state.pageObserver) {
      state.pageObserver.disconnect();
      state.pageObserver = null;
    }

    // Explicitly free GPU memory of any existing canvases
    container.querySelectorAll('canvas').forEach((c) => {
      c.width = 0;
      c.height = 0;
    });
    state.renderedPages.clear();
    state.renderingPages.clear();
    container.innerHTML = '';

    const scale = computePdfScale();
    const slotW = Math.floor(state.basePageWidth * scale);
    const slotH = Math.floor(state.basePageHeight * scale);
    state.slotHeight = slotH;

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

    if (typeof scrollRatio === 'number') {
      applyScrollRatio(scrollRatio);
    } else if (scrollToPageNum > 1) {
      scrollToPage(scrollToPageNum, true);
    } else {
      viewportEl.scrollTop = 0;
    }

    state.pageNum = detectVisiblePage();
    $('page-input').value = state.pageNum;
    scheduleVisibleWindowRender(scale);
  }

  // Ultra-fast virtualization: keep only currentPage ± 2 rendered, cancel stale renders immediately
  function scheduleVisibleWindowRender(scale = state.scale) {
    if (!state.currentPdfDoc) return;
    const container = $('pdf-pages-container');
    const center = state.pageNum || 1;
    const KEEP_RADIUS = 2;
    const RENDER_RADIUS = 1;

    // Cancel any in-flight render for a page we already scrolled far away from
    if (state.activeRenderTask && state.activeRenderPage !== null) {
      if (Math.abs(state.activeRenderPage - center) > KEEP_RADIUS) {
        try { state.activeRenderTask.cancel(); } catch (_) {}
        state.activeRenderTask = null;
        state.activeRenderPage = null;
      }
    }

    // 1. Recycle far-away canvases immediately to keep GPU memory minimal
    for (const pNum of [...state.renderedPages]) {
      if (Math.abs(pNum - center) > KEEP_RADIUS) {
        const slot = container.children[pNum - 1];
        if (slot) {
          const canvas = slot.querySelector('canvas');
          if (canvas) {
            canvas.width = 0;
            canvas.height = 0;
            canvas.remove();
          }
          if (!slot.querySelector('.pdf-page-placeholder')) {
            const ph = document.createElement('span');
            ph.className = 'pdf-page-placeholder';
            ph.textContent = `${pNum} / ${state.totalPages}`;
            slot.insertBefore(ph, slot.firstChild);
          }
        }
        state.renderedPages.delete(pNum);
      }
    }

    // 2. Build prioritized serial render queue (current page first, then immediate neighbors)
    const wanted = [];
    for (let d = 0; d <= RENDER_RADIUS; d++) {
      const candidates = d === 0 ? [center] : [center + d, center - d];
      candidates.forEach((p) => {
        if (p >= 1 && p <= state.totalPages && !state.renderedPages.has(p) && !state.renderingPages.has(p)) {
          wanted.push({ pageNum: p, scale, epoch: state.renderEpoch });
        }
      });
    }
    state.renderQueue = wanted;
    processRenderQueue();
  }

  async function processRenderQueue() {
    if (state.isProcessingQueue) return;
    state.isProcessingQueue = true;

    try {
      while (state.renderQueue.length > 0) {
        const job = state.renderQueue.shift();
        if (!job || job.epoch !== state.renderEpoch) continue;
        if (Math.abs(job.pageNum - state.pageNum) > 2) continue;
        if (state.renderedPages.has(job.pageNum)) continue;

        const container = $('pdf-pages-container');
        const slot = container.children[job.pageNum - 1];
        if (!slot) continue;

        await renderPdfPageSlot(job.pageNum, slot, job.scale, job.epoch);
        await new Promise((r) => setTimeout(r, 16));
      }
    } finally {
      state.isProcessingQueue = false;
    }
  }

  async function renderPdfPageSlot(pageNum, slot, scale, epoch) {
    if (!state.currentPdfDoc || !slot) return;
    if (state.renderedPages.has(pageNum) || state.renderingPages.has(pageNum)) return;
    state.renderingPages.add(pageNum);

    try {
      const page = await state.currentPdfDoc.getPage(pageNum);
      if (epoch !== state.renderEpoch || !slot.isConnected) return;

      const viewport = page.getViewport({ scale });
      const dpr = 1; // Fast 1x rasterization prevents GPU/memory stalls on 138-page PDFs

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext('2d', { alpha: false });
      const renderTask = page.render({ canvasContext: ctx, viewport });
      state.activeRenderTask = renderTask;
      state.activeRenderPage = pageNum;
      await renderTask.promise;

      if (state.activeRenderTask === renderTask) {
        state.activeRenderTask = null;
        state.activeRenderPage = null;
      }

      if (epoch !== state.renderEpoch || !slot.isConnected) {
        canvas.width = 0;
        canvas.height = 0;
        return;
      }
      const ph = slot.querySelector('.pdf-page-placeholder');
      if (ph) ph.remove();
      slot.insertBefore(canvas, slot.firstChild);
      state.renderedPages.add(pageNum);
      if (typeof page.cleanup === 'function') {
        try { page.cleanup(); } catch (_) {}
      }
    } catch (err) {
      if (err && err.name !== 'RenderingCancelledException') {
        console.error(`Render page ${pageNum} error:`, err);
      }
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
    const maxScroll = Math.max(1, vp.scrollHeight - vp.clientHeight);
    state.isProgrammaticScroll = true;
    vp.scrollTop = Math.round(Math.max(0, Math.min(1, ratio)) * maxScroll);
    setTimeout(() => {
      state.isProgrammaticScroll = false;
      state.pageNum = detectVisiblePage();
      $('page-input').value = state.pageNum;
      scheduleVisibleWindowRender(state.scale);
    }, 120);
  }

  // O(1) math — zero layout reflow during scroll!
  function detectVisiblePage() {
    const vp = $('pdf-viewport');
    const stride = (state.slotHeight || 630) + 16;
    const raw = Math.floor((Math.max(0, vp.scrollTop - 52) + vp.clientHeight * 0.25) / stride) + 1;
    return Math.max(1, Math.min(state.totalPages || 1, raw));
  }

  function scrollToPage(num, fromNetwork = false) {
    if (!state.currentPdfDoc) return;
    const clamped = Math.max(1, Math.min(Number(num) || 1, state.totalPages));
    const slot = $('pdf-pages-container').querySelector(`.pdf-page-slot[data-page="${clamped}"]`);
    if (slot) {
      state.isProgrammaticScroll = true;
      $('pdf-viewport').scrollTo({
        top: Math.max(0, slot.offsetTop - 72),
        behavior: fromNetwork ? 'auto' : 'smooth',
      });
      setTimeout(() => {
        state.isProgrammaticScroll = false;
        scheduleVisibleWindowRender(state.scale);
      }, 350);
    }

    state.pageNum = clamped;
    $('page-input').value = clamped;
    scheduleVisibleWindowRender(state.scale);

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
      pdfLang: state.pdfLang,
      pageNum: state.pageNum,
      scrollRatio: getScrollRatio(),
    });
  }

  function renderBookmarks() {
    const list = $('bookmarks-list');
    list.innerHTML = '';
    if (!state.bookmarks.length) {
      const empty = document.createElement('div');
      empty.className = 'modal-label';
      empty.style.textAlign = 'center';
      empty.textContent = t('noBookmarks');
      list.appendChild(empty);
      return;
    }
    state.bookmarks.forEach((bm) => {
      const item = document.createElement('div');
      item.className = 'bookmark-item';
      const title = BOOKS[bm.bookId] ? BOOKS[bm.bookId][state.lang] || BOOKS[bm.bookId].en : bm.bookId;
      item.innerHTML = `<span>🔖 ${title}</span><strong>P.${bm.page}</strong>`;
      item.addEventListener('click', () => {
        closeAllModals();
        if (bm.bookId !== state.bookId || !state.inReader) {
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
    if (dot.parentElement !== slot) slot.appendChild(dot);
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
        opt.textContent = state.lang === 'bn' ? `${c.bn} (${c.en})` : `${c.en}`;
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
    if (!state.vocabFiltered.length) state.vocabFiltered = [window.VOCAB_WORDS[0]];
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
    $('card-pron').textContent = `${word.tr}  •  ${word.bnPron}`;
    $('card-en').textContent = word.en;
    $('card-bn').textContent = word.bn;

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
  // MULTIPLAYER QUIZ (Easy / Medium / Hard / Master)
  // ========================
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuizQuestions(catId, count, mode, difficulty) {
    const diffCfg = DIFFICULTIES[difficulty] || DIFFICULTIES.medium;
    let pool = window.VOCAB_WORDS.filter((w) => {
      if (catId !== 'all' && w.cat !== catId) return false;
      if (diffCfg.levelFilter && w.lvl !== diffCfg.levelFilter) return false;
      return true;
    });
    if (pool.length < 4) pool = [...window.VOCAB_WORDS];
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));

    return picked.map((target, idx) => {
      const qMode = mode === 'mixed' ? (idx % 2 === 0 ? 'ar2mean' : 'mean2ar') : mode;

      // On Hard / Master, prefer distractors from the SAME category so choices are trickier
      let sameCat = window.VOCAB_WORDS.filter((w) => w.id !== target.id && w.cat === target.cat);
      let distractorPool =
        (difficulty === 'hard' || difficulty === 'extreme') && sameCat.length >= 3
          ? sameCat
          : window.VOCAB_WORDS.filter((w) => w.id !== target.id);

      const distractors = shuffle(distractorPool).slice(0, 3);
      const choices = shuffle([target, ...distractors]);

      if (qMode === 'mean2ar') {
        return {
          wordId: target.id,
          mode: qMode,
          prompt: `${target.en} — ${target.bn}`,
          sub: 'Choose the matching Arabic word',
          isArabicPrompt: false,
          options: choices.map((c) => ({ id: c.id, label: c.ar, isArabic: true })),
          answerId: target.id,
          revealText: `${target.ar} (${target.tr}) = ${target.en} / ${target.bn}`,
        };
      }

      return {
        wordId: target.id,
        mode: qMode,
        prompt: target.ar,
        sub: difficulty === 'extreme' ? 'Rapid Fire!' : `${target.tr} • ${target.bnPron}`,
        isArabicPrompt: true,
        options: choices.map((c) => ({ id: c.id, label: `${c.en} (${c.bn})`, isArabic: false })),
        answerId: target.id,
        revealText: `${target.ar} (${target.tr}) = ${target.en} / ${target.bn}`,
      };
    });
  }

  function startQuizAsHost() {
    if (!bridge.isEffectiveHost()) return;
    const catId = $('quiz-cat-select').value;
    const count = Number($('quiz-count-select').value) || 10;
    const mode = $('quiz-mode-select').value || 'ar2mean';
    const difficulty = $('quiz-diff-select').value || 'medium';

    const questions = buildQuizQuestions(catId, count, mode, difficulty);
    const scores = {};
    bridge.participants.forEach((p) => {
      scores[p.id] = { pts: 0, streak: 0 };
    });

    state.quiz.active = true;
    state.quiz.finished = false;
    state.quiz.difficulty = difficulty;
    state.quiz.questions = questions;
    state.quiz.currentIndex = 0;
    state.quiz.scores = scores;

    bridge.broadcastTcp({
      type: 'QUIZ_START',
      difficulty,
      questions,
      scores,
    });

    startQuizRound(0);
  }

  function startQuizRound(index) {
    const qz = state.quiz;
    const diffCfg = DIFFICULTIES[qz.difficulty] || DIFFICULTIES.medium;
    qz.currentIndex = index;
    qz.timeLeft = diffCfg.time;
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

    const diffCfg = DIFFICULTIES[qz.difficulty] || DIFFICULTIES.medium;
    qz.myAnswerId = optionId;
    const correct = optionId === q.answerId;
    const points = correct ? diffCfg.basePts + qz.timeLeft * diffCfg.speedMult : 0;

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
      const activeIds = bridge.participants.map((p) => p.id);
      const allAnswered = activeIds.every((id) => Boolean(qz.answersByPlayer[id]));
      if (allAnswered && !qz.revealed) revealQuizRound(false);
    }
  }

  function revealQuizRound(fromNetwork = false) {
    const qz = state.quiz;
    qz.revealed = true;
    clearInterval(qz.timerInterval);

    if (!fromNetwork && bridge.isEffectiveHost()) {
      bridge.broadcastTcp({ type: 'QUIZ_REVEAL', index: qz.currentIndex, scores: qz.scores });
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
      $('quiz-winner-text').textContent = `Top Score: ${topPts} pts`;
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
          {
            fontSize: '12px',
            color: document.documentElement.dataset.theme === 'light' ? '#0f172a' : '#f1f5f9',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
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
      inReader: state.inReader,
      bookId: state.bookId === 'local' ? 'level1' : state.bookId,
      pdfLang: state.pdfLang,
      pageNum: state.pageNum,
      scrollRatio: getScrollRatio(),
      bookmarks: state.bookmarks,
      chatMessages: state.chatMessages.slice(-20),
      vocabWordId: currentWord ? currentWord.id : 1,
      vocabFlipped: state.vocabFlipped,
      quiz: state.quiz.active
        ? {
            active: true,
            difficulty: state.quiz.difficulty,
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
      case 'SYNC_REQUEST':
        if (bridge.isEffectiveHost()) {
          sendFullSyncTo(from);
        }
        break;

      case 'FULL_SYNC':
        if (from !== hostId) return;
        closeModal('modal-welcome');
        if (data.bookmarks && Array.isArray(data.bookmarks)) {
          state.bookmarks = data.bookmarks;
          renderBookmarks();
        }
        if (data.chatMessages && Array.isArray(data.chatMessages)) {
          state.chatMessages = data.chatMessages;
          renderChatMessages();
        }
        if (data.pdfLang && ['en', 'ar', 'bn'].includes(data.pdfLang)) {
          state.pdfLang = data.pdfLang;
          state.lang = data.pdfLang;
          document.querySelectorAll('.lang-pill').forEach((p) => {
            p.classList.toggle('active', p.dataset.pdfLang === data.pdfLang);
          });
          applyI18n();
        }
        state.hostBookId = data.bookId || 'level1';
        state.hostPageNum = data.pageNum || 1;
        state.hostScrollRatio = typeof data.scrollRatio === 'number' ? data.scrollRatio : 0;
        if (data.inReader) {
          loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
        } else {
          setReaderMode(false);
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
          state.quiz.difficulty = data.quiz.difficulty || 'medium';
          state.quiz.questions = data.quiz.questions;
          state.quiz.scores = data.quiz.scores || {};
          startQuizRound(data.quiz.currentIndex || 0);
          if (data.quiz.revealed) revealQuizRound(true);
          renderScoreboard();
        }
        if (data.activeTab) switchTab(data.activeTab, true);
        break;

      case 'TAB_CHANGE':
        if (from === hostId && data.tab) {
          closeModal('modal-welcome');
          switchTab(data.tab, true);
        }
        break;

      case 'READER_CLOSE':
        if (from === hostId) {
          setReaderMode(false);
          document.body.classList.remove('hud-hidden');
        }
        break;

      case 'CHAT_MSG':
        if (data.text) {
          appendChatMessage(from, data.text, data.pageTag || '', true);
        }
        break;

      case 'BOOK_STATE':
        if (from !== hostId) return;
        closeModal('modal-welcome');
        {
          const langChanged =
            data.pdfLang &&
            ['en', 'ar', 'bn'].includes(data.pdfLang) &&
            data.pdfLang !== state.pdfLang;
          if (langChanged) {
            state.pdfLang = data.pdfLang;
            state.lang = data.pdfLang;
            document.querySelectorAll('.lang-pill').forEach((p) => {
              p.classList.toggle('active', p.dataset.pdfLang === data.pdfLang);
            });
            applyI18n();
          }
          state.hostBookId = data.bookId || state.hostBookId;
          state.hostPageNum = data.pageNum || 1;
          if (typeof data.scrollRatio === 'number') state.hostScrollRatio = data.scrollRatio;
          if (state.hostBookId !== state.bookId || !state.inReader || langChanged) {
            loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
          } else if (typeof data.scrollRatio === 'number') {
            applyScrollRatio(data.scrollRatio);
            state.pageNum = state.hostPageNum;
            $('page-input').value = state.pageNum;
          } else {
            scrollToPage(state.hostPageNum, true);
          }
          updateFollowButtonUI();
        }
        break;

      case 'BOOK_SCROLL':
        if (from !== hostId || !state.inReader) return;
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
        closeModal('modal-welcome');
        state.quiz.active = true;
        state.quiz.finished = false;
        state.quiz.difficulty = data.difficulty || 'medium';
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
          const diffCfg = DIFFICULTIES[state.quiz.difficulty] || DIFFICULTIES.medium;
          const correct = data.optionId === q.answerId;
          const tLeft = Math.max(0, Math.min(diffCfg.time, Number(data.timeLeft) || 0));
          const points = correct ? diffCfg.basePts + tLeft * diffCfg.speedMult : 0;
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
  // FREE4TALK LIFECYCLE
  // ========================
  bridge.on('me', () => updateRoleUI());

  bridge.on('participants', (list) => {
    const prevKnown = state.knownParticipants;
    const currentSet = new Set(list.map((p) => p.id));

    if (bridge.isReady && bridge.isEffectiveHost()) {
      list.forEach((p) => {
        if (p.id !== bridge.me.id && !prevKnown.has(p.id)) {
          sendFullSyncTo(p.id);
        }
      });
    }

    state.knownParticipants = currentSet;
    updateRoleUI();
    renderParticipantsList();
    renderScoreboard();
  });

  bridge.on('displayMode', (mode) => {
    sound.setDisplayMode(mode);
    document.body.classList.toggle('is-minimized', mode === 'MINIMIZED');
  });

  bridge.on('ready', () => {
    updateRoleUI();
    renderParticipantsList();
    renderScoreboard();
    renderChatMessages();
    // Guest immediately requests full room state from Effective Host upon READY
    if (!bridge.isEffectiveHost()) {
      const hostId = bridge.getEffectiveHostId();
      if (hostId) {
        bridge.sendTcp(hostId, { type: 'SYNC_REQUEST' });
      }
    }
  });

  // ========================
  // LANGUAGE & THEME SWITCHING
  // ========================
  function setLanguage(langCode) {
    if (!['en', 'bn', 'ar'].includes(langCode)) return;
    state.lang = langCode;
    state.pdfLang = langCode;
    document.querySelectorAll('.lang-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.pdfLang === langCode);
    });
    applyI18n();
    if (state.inReader && state.bookId !== 'local') {
      loadBook(state.bookId, 1, !bridge.isEffectiveHost());
    }
  }

  // ========================
  // DOM EVENT BINDINGS
  // ========================
  function bindUIEvents() {
    // Welcome modal enter button
    $('btn-welcome-enter').addEventListener('click', () => closeModal('modal-welcome'));

    // Modal triggers & close buttons
    $('btn-open-settings').addEventListener('click', () => openModal('modal-settings'));
    $('btn-open-books').addEventListener('click', () => openModal('modal-books'));
    $('btn-header-books').addEventListener('click', () => openModal('modal-books'));
    $('btn-open-bookmarks').addEventListener('click', () => openModal('modal-bookmarks'));
    $('btn-open-participants').addEventListener('click', () => {
      renderParticipantsList();
      openModal('modal-participants');
    });

    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll('.glass-modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    const guardHostAction = () => {
      if (bridge.isEffectiveHost()) return true;
      showToast('👑 Only the room Host controls navigation — you are synced live!');
      return false;
    };

    // Tabs (Host-only navigation)
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!guardHostAction()) return;
        switchTab(btn.dataset.tab);
      });
    });
    $('btn-hero-quiz').addEventListener('click', () => {
      if (!guardHostAction()) return;
      switchTab('quiz');
    });

    // Back to Library (Host-only, synced to room)
    const goBackToLibrary = () => {
      if (!guardHostAction()) return;
      setReaderMode(false);
      document.body.classList.remove('hud-hidden');
      bridge.broadcastTcp({ type: 'READER_CLOSE' });
    };
    $('readerBackBtn').addEventListener('click', goBackToLibrary);
    $('btn-back-library').addEventListener('click', goBackToLibrary);

    // Room Study Chat drawer & form (available to ALL participants for two-way interaction)
    $('btn-toggle-chat').addEventListener('click', () => {
      state.chatOpen = !state.chatOpen;
      $('chat-drawer').classList.toggle('open', state.chatOpen);
      if (state.chatOpen) {
        state.chatUnread = 0;
        updateChatUnreadBadge();
        renderChatMessages();
        $('chat-input').focus();
      }
    });
    $('btn-close-chat').addEventListener('click', () => {
      state.chatOpen = false;
      $('chat-drawer').classList.remove('open');
    });
    $('chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = $('chat-input');
      sendChatMessage(inp.value);
      inp.value = '';
    });
    document.querySelectorAll('.chat-quick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sendChatMessage(btn.dataset.quick);
      });
    });

    // Books Library Shelf cards (Host-only)
    document.querySelectorAll('.shelf-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (!guardHostAction()) return;
        const bookId = card.dataset.openBook;
        const langCode = card.dataset.openLang || 'en';
        state.pdfLang = langCode;
        state.lang = langCode;
        document.querySelectorAll('.lang-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.pdfLang === langCode);
        });
        applyI18n();
        loadBook(bookId, 1);
      });
    });

    // Book Switcher Glass Modal cards (Host-only)
    document.querySelectorAll('.book-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (!guardHostAction()) return;
        closeAllModals();
        if (card.dataset.book) loadBook(card.dataset.book, 1);
      });
    });

    // Language pills inside Settings Glass Modal
    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.addEventListener('click', () => setLanguage(pill.dataset.pdfLang));
    });

    // Theme pills (Dark / Light)
    document.querySelectorAll('.theme-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const theme = pill.dataset.themeVal;
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll('.theme-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.themeVal === theme);
        });
        renderParticipantsList();
        renderScoreboard();
      });
    });

    // Paper filter pills (Paper / Sepia / Quiet / Dark)
    document.querySelectorAll('.paper-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const paper = pill.dataset.paperVal;
        document.documentElement.dataset.paper = paper;
        document.querySelectorAll('.paper-pill').forEach((p) => {
          p.classList.toggle('active', p.dataset.paperVal === paper);
        });
      });
    });

    // Mute toggle
    $('btn-mute').addEventListener('click', () => {
      sound.setUserMuted(!sound.userMuted);
      $('btn-mute').textContent = sound.userMuted ? '🔇 Muted' : '🔊 Sound On';
    });

    // Reactions popover
    $('btn-toggle-reactions').addEventListener('click', (e) => {
      e.stopPropagation();
      $('reactions-popover').classList.toggle('open');
    });

    document.querySelectorAll('.react-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const emoji = btn.dataset.react;
        $('reactions-popover').classList.remove('open');
        sound.playNotify();
        showToast(emoji, bridge.me ? bridge.me.id : null);
        bridge.broadcastTcp({ type: 'REACTION', emoji });
      });
    });

    // Local PDF inputs
    [$('local-pdf-input'), $('local-pdf-input-shelf')].forEach((inp) => {
      if (!inp) return;
      inp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) loadLocalPdfFile(file);
      });
    });

    // PDF continuous scroll + Apple iOS 27 scroll-triggered HUD auto-hide
    $('page-input').addEventListener('change', (e) => scrollToPage(e.target.value));

    $('pdf-viewport').addEventListener('scroll', () => {
      if (!state.currentPdfDoc || state.scrollRafPending) return;
      state.scrollRafPending = true;
      requestAnimationFrame(() => {
        state.scrollRafPending = false;
        const vp = $('pdf-viewport');
        const currTop = vp.scrollTop;
        const delta = currTop - state.lastScrollTop;
        state.lastScrollTop = currTop;

        document.body.classList.toggle('scrolled', currTop > 20);

        if (!state.isProgrammaticScroll) {
          if (currTop < 40) {
            document.body.classList.remove('hud-hidden');
          } else if (delta > 12) {
            document.body.classList.add('hud-hidden');
            $('reactions-popover').classList.remove('open');
          } else if (delta < -6) {
            document.body.classList.remove('hud-hidden');
          }
        }

        const visiblePage = detectVisiblePage();
        if (visiblePage !== state.pageNum) {
          state.pageNum = visiblePage;
          $('page-input').value = visiblePage;
          // Debounce heavy page rendering briefly while fast-scrolling so Host never stutters
          clearTimeout(state.renderDebounceTimer);
          state.renderDebounceTimer = setTimeout(() => {
            scheduleVisibleWindowRender(state.scale);
          }, 90);
        }
        if (state.isProgrammaticScroll) return;

        const ratio = getScrollRatio();
        if (bridge.isEffectiveHost()) {
          state.hostPageNum = state.pageNum;
          state.hostScrollRatio = ratio;
          const now = Date.now();
          if (now - state.lastScrollSentAt >= 250 && state.bookId !== 'local') {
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
            scheduleVisibleWindowRender(state.scale);
            broadcastBookState();
          }, 450);
        } else if (Math.abs(ratio - state.hostScrollRatio) > 0.025) {
          clearTimeout(state.scrollSettleTimer);
          state.scrollSettleTimer = setTimeout(() => {
            applyScrollRatio(state.hostScrollRatio);
          }, 220);
        }
      });
    }, { passive: true });

    // Tap PDF page to toggle HUD if hidden
    $('pdf-pages-container').addEventListener('click', () => {
      if (document.body.classList.contains('hud-hidden')) {
        document.body.classList.remove('hud-hidden');
      }
    });

    // Zoom controls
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

    // Follow host pill (re-snap guest to host)
    $('btn-follow-host').addEventListener('click', () => {
      state.followHost = true;
      updateFollowButtonUI();
      if (state.hostBookId !== state.bookId) {
        loadBook(state.hostBookId, state.hostPageNum, true, state.hostScrollRatio);
      } else {
        applyScrollRatio(state.hostScrollRatio);
        state.pageNum = state.hostPageNum;
        $('page-input').value = state.pageNum;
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
      if (now - state.lastLaserSentAt < 50) return;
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
      if (e.key === 'Escape') closeAllModals();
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
        if (state.activeTab === 'books' && state.inReader && state.fitWidth && state.currentPdfDoc) {
          rebuildPdfPages(state.pageNum, getScrollRatio());
        }
      }, 160);
    });

    // Vocab Flashcard events (Host-only navigation)
    const toggleFlashcardFlip = () => {
      if (!bridge.isEffectiveHost()) return;
      state.vocabFlipped = !state.vocabFlipped;
      renderFlashcard();
      broadcastVocabState();
    };

    const stepFlashcard = (delta) => {
      if (!bridge.isEffectiveHost()) return;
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
      if (!bridge.isEffectiveHost()) return;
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
