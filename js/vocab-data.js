/**
 * Public-Domain High-Frequency Quranic Vocabulary Dataset
 * Clean Unicode Arabic (with harakat), Bangla pronunciation, Bangla & English meanings.
 * Safe for public Free4Talk App Store publication (Rule 4 compliant).
 */
(function (global) {
  'use strict';

  const VOCAB_CATEGORIES = [
    { id: 'all', bn: 'সব শব্দ', en: 'All Words' },
    { id: 'pronouns', bn: 'সর্বনাম', en: 'Pronouns' },
    { id: 'particles', bn: 'অব্যয় ও প্রিপজিশন', en: 'Particles & Prepositions' },
    { id: 'questions', bn: 'প্রশ্নবাচক ও নির্দেশক', en: 'Interrogatives & Pointers' },
    { id: 'faith', bn: 'ঈমান ও ইবাদত', en: 'Faith & Worship' },
    { id: 'creation', bn: 'সৃষ্টি ও প্রকৃতি', en: 'Creation & Nature' },
    { id: 'people', bn: 'মানুষ ও নবি-রাসূল', en: 'People & Prophets' },
    { id: 'verbs', bn: 'গুরুত্বপূর্ণ ক্রিয়া', en: 'Common Verbs' },
    { id: 'qualities', bn: 'গুণাবলি ও বিশেষণ', en: 'Qualities & Adjectives' },
  ];

  const VOCAB_WORDS = [
    // Pronouns (সর্বনাম)
    { id: 1, cat: 'pronouns', lvl: 1, ar: 'هُوَ', tr: 'Huwa', bnPron: 'হুওয়া', bn: 'সে / তিনি (পুরুষ)', en: 'He', freq: 481 },
    { id: 2, cat: 'pronouns', lvl: 1, ar: 'هُمْ', tr: 'Hum', bnPron: 'হুম', bn: 'তারা (পুরুষ)', en: 'They (masc.)', freq: 444 },
    { id: 3, cat: 'pronouns', lvl: 1, ar: 'أَنْتَ', tr: 'Anta', bnPron: 'আনতা', bn: 'তুমি (পুরুষ)', en: 'You (sing. masc.)', freq: 81 },
    { id: 4, cat: 'pronouns', lvl: 1, ar: 'أَنْتُمْ', tr: 'Antum', bnPron: 'আনতুম', bn: 'তোমরা', en: 'You all', freq: 135 },
    { id: 5, cat: 'pronouns', lvl: 1, ar: 'أَنَا', tr: 'Ana', bnPron: 'আনা', bn: 'আমি', en: 'I', freq: 68 },
    { id: 6, cat: 'pronouns', lvl: 1, ar: 'نَحْنُ', tr: 'Nahnu', bnPron: 'নাহনু', bn: 'আমরা', en: 'We', freq: 86 },
    { id: 7, cat: 'pronouns', lvl: 1, ar: 'هِيَ', tr: 'Hiya', bnPron: 'হিয়া', bn: 'সে / তা (স্ত্রী)', en: 'She / It', freq: 64 },
    { id: 8, cat: 'pronouns', lvl: 1, ar: 'هُنَّ', tr: 'Hunna', bnPron: 'হুন্না', bn: 'তারা (স্ত্রী)', en: 'They (fem.)', freq: 19 },
    { id: 9, cat: 'pronouns', lvl: 1, ar: 'هُمَا', tr: 'Huma', bnPron: 'হুমা', bn: 'তারা দুজন', en: 'They two', freq: 15 },
    { id: 10, cat: 'pronouns', lvl: 1, ar: 'إِيَّاكَ', tr: 'Iyyaka', bnPron: 'ইয়্যাকা', bn: 'একমাত্র তোমারই', en: 'You alone', freq: 11 },

    // Particles & Prepositions (অব্যয় ও প্রিপজিশন)
    { id: 11, cat: 'particles', lvl: 1, ar: 'مِنْ', tr: 'Min', bnPron: 'মিন', bn: 'থেকে / হতে', en: 'From / Of', freq: 3226 },
    { id: 12, cat: 'particles', lvl: 1, ar: 'فِي', tr: 'Fi', bnPron: 'ফী', bn: 'মধ্যে / ভিতরে', en: 'In / Within', freq: 1701 },
    { id: 13, cat: 'particles', lvl: 1, ar: 'عَلَىٰ', tr: 'Ala', bnPron: 'আলা', bn: 'উপরে', en: 'On / Upon', freq: 1445 },
    { id: 14, cat: 'particles', lvl: 1, ar: 'إِلَىٰ', tr: 'Ila', bnPron: 'ইলা', bn: 'দিকে / পর্যন্ত', en: 'To / Towards', freq: 742 },
    { id: 15, cat: 'particles', lvl: 1, ar: 'عَنْ', tr: 'An', bnPron: 'আন', bn: 'সম্পর্কে / থেকে', en: 'About / From', freq: 465 },
    { id: 16, cat: 'particles', lvl: 1, ar: 'مَعَ', tr: 'Ma\'a', bnPron: 'মাআ', bn: 'সাথে', en: 'With', freq: 164 },
    { id: 17, cat: 'particles', lvl: 1, ar: 'إِنَّ', tr: 'Inna', bnPron: 'ইন্না', bn: 'নিশ্চয়ই', en: 'Indeed / Surely', freq: 1682 },
    { id: 18, cat: 'particles', lvl: 1, ar: 'لَا', tr: 'La', bnPron: 'লা', bn: 'না / নয়', en: 'No / Not', freq: 1720 },
    { id: 19, cat: 'particles', lvl: 1, ar: 'إِلَّا', tr: 'Illa', bnPron: 'ইল্লা', bn: 'ছাড়া / ব্যতীত', en: 'Except / Only', freq: 663 },
    { id: 20, cat: 'particles', lvl: 1, ar: 'ثُمَّ', tr: 'Thumma', bnPron: 'ছুম্মা', bn: 'অতঃপর / তারপর', en: 'Then / Afterward', freq: 338 },
    { id: 21, cat: 'particles', lvl: 1, ar: 'أَوْ', tr: 'Aw', bnPron: 'আও', bn: 'অথবা / কিংবা', en: 'Or', freq: 280 },
    { id: 22, cat: 'particles', lvl: 1, ar: 'قَدْ', tr: 'Qad', bnPron: 'কদ', bn: 'অবশ্যই / ইতিমধ্যে', en: 'Certainly / Already', freq: 406 },
    { id: 23, cat: 'particles', lvl: 1, ar: 'لَمْ', tr: 'Lam', bnPron: 'লাম', bn: 'না (অতীত)', en: 'Did not', freq: 353 },
    { id: 24, cat: 'particles', lvl: 1, ar: 'لَنْ', tr: 'Lan', bnPron: 'লান', bn: 'কখনো না (ভবিষ্যৎ)', en: 'Will never', freq: 106 },
    { id: 25, cat: 'particles', lvl: 1, ar: 'بَيْنَ', tr: 'Bayna', bnPron: 'বাইনা', bn: 'মাঝখানে / মধ্যে', en: 'Between / Among', freq: 266 },
    { id: 26, cat: 'particles', lvl: 1, ar: 'عِنْدَ', tr: 'Inda', bnPron: 'ইনদা', bn: 'নিকটে / কাছে', en: 'With / Near / At', freq: 201 },
    { id: 27, cat: 'particles', lvl: 1, ar: 'حَتَّىٰ', tr: 'Hatta', bnPron: 'হাত্তা', bn: 'পর্যন্ত / যতক্ষণ না', en: 'Until', freq: 142 },
    { id: 28, cat: 'particles', lvl: 1, ar: 'لَعَلَّ', tr: 'La\'alla', bnPron: 'লাআল্লা', bn: 'যেন / সম্ভবত', en: 'So that / Perhaps', freq: 129 },

    // Interrogatives & Pointers (প্রশ্নবাচক ও নির্দেশক)
    { id: 29, cat: 'questions', lvl: 1, ar: 'مَا', tr: 'Ma', bnPron: 'মা', bn: 'কী / যা / না', en: 'What / That which / Not', freq: 2150 },
    { id: 30, cat: 'questions', lvl: 1, ar: 'مَنْ', tr: 'Man', bnPron: 'মান', bn: 'কে / যে', en: 'Who / Whoever', freq: 831 },
    { id: 31, cat: 'questions', lvl: 1, ar: 'أَيْنَ', tr: 'Ayna', bnPron: 'আইনা', bn: 'কোথায়', en: 'Where', freq: 29 },
    { id: 32, cat: 'questions', lvl: 1, ar: 'كَيْفَ', tr: 'Kayfa', bnPron: 'কাইফা', bn: 'কীভাবে / কেমন', en: 'How', freq: 83 },
    { id: 33, cat: 'questions', lvl: 1, ar: 'مَتَىٰ', tr: 'Mata', bnPron: 'মাতা', bn: 'কখন', en: 'When', freq: 9 },
    { id: 34, cat: 'questions', lvl: 1, ar: 'هَلْ', tr: 'Hal', bnPron: 'হাল', bn: 'কি? (প্রশ্ন)', en: 'Is / Are / Do?', freq: 93 },
    { id: 35, cat: 'questions', lvl: 1, ar: 'هَٰذَا', tr: 'Hadha', bnPron: 'হাযা', bn: 'এটি / এই (পুরুষ)', en: 'This (masc.)', freq: 225 },
    { id: 36, cat: 'questions', lvl: 1, ar: 'ذَٰلِكَ', tr: 'Dhalika', bnPron: 'যালিকা', bn: 'ওটি / সেই', en: 'That (masc.)', freq: 479 },
    { id: 37, cat: 'questions', lvl: 1, ar: 'أُولَٰئِكَ', tr: 'Ula\'ika', bnPron: 'উলাইকা', bn: 'তারা / ওরা', en: 'Those', freq: 204 },
    { id: 38, cat: 'questions', lvl: 1, ar: 'الَّذِي', tr: 'Alladhi', bnPron: 'আল্লাযী', bn: 'যিনি / যে', en: 'Who / Which (sing.)', freq: 304 },
    { id: 39, cat: 'questions', lvl: 1, ar: 'الَّذِينَ', tr: 'Alladhina', bnPron: 'আল্লাযীনা', bn: 'যারা', en: 'Those who', freq: 1080 },
    { id: 40, cat: 'questions', lvl: 1, ar: 'كَمْ', tr: 'Kam', bnPron: 'কাম', bn: 'কত / কতগুলো', en: 'How many / How much', freq: 21 },

    // Faith & Worship (ঈমান ও ইবাদত)
    { id: 41, cat: 'faith', lvl: 1, ar: 'اللَّهُ', tr: 'Allah', bnPron: 'আল্লাহু', bn: 'আল্লাহ', en: 'Allah (God)', freq: 2699 },
    { id: 42, cat: 'faith', lvl: 1, ar: 'رَبّ', tr: 'Rabb', bnPron: 'রব্ব', bn: 'প্রতিপালক / প্রভু', en: 'Lord / Sustainer', freq: 975 },
    { id: 43, cat: 'faith', lvl: 1, ar: 'آيَة', tr: 'Ayah', bnPron: 'আয়াহ', bn: 'নিদর্শন / আয়াত', en: 'Sign / Verse', freq: 382 },
    { id: 44, cat: 'faith', lvl: 1, ar: 'كِتَاب', tr: 'Kitab', bnPron: 'কিতাব', bn: 'কিতাব / গ্রন্থ', en: 'Book / Scripture', freq: 261 },
    { id: 45, cat: 'faith', lvl: 1, ar: 'حَقّ', tr: 'Haqq', bnPron: 'হাক্ব', bn: 'সত্য / অধিকার', en: 'Truth / Right', freq: 247 },
    { id: 46, cat: 'faith', lvl: 1, ar: 'صَلَاة', tr: 'Salah', bnPron: 'সালাহ', bn: 'নামাজ / সালাত', en: 'Prayer', freq: 83 },
    { id: 47, cat: 'faith', lvl: 1, ar: 'زَكَاة', tr: 'Zakah', bnPron: 'যাকাহ', bn: 'যাকাত / পবিত্রতা', en: 'Charity / Purification', freq: 32 },
    { id: 48, cat: 'faith', lvl: 1, ar: 'دِين', tr: 'Din', bnPron: 'দীন', bn: 'জীবনবিধান / ধর্ম / প্রতিদান', en: 'Religion / Way / Judgment', freq: 92 },
    { id: 49, cat: 'faith', lvl: 1, ar: 'هُدًى', tr: 'Hudan', bnPron: 'হুদান', bn: 'হেদায়েত / পথনির্দেশ', en: 'Guidance', freq: 85 },
    { id: 50, cat: 'faith', lvl: 1, ar: 'رَحْمَة', tr: 'Rahmah', bnPron: 'রাহমাহ', bn: 'রহমত / দয়া', en: 'Mercy', freq: 114 },
    { id: 51, cat: 'faith', lvl: 1, ar: 'عَذَاب', tr: 'Adhab', bnPron: 'আযাব', bn: 'শাস্তি', en: 'Punishment', freq: 322 },
    { id: 52, cat: 'faith', lvl: 1, ar: 'جَنَّة', tr: 'Jannah', bnPron: 'জান্নাহ', bn: 'জান্নাত / বাগান', en: 'Paradise / Garden', freq: 147 },
    { id: 53, cat: 'faith', lvl: 1, ar: 'نَار', tr: 'Nar', bnPron: 'নার', bn: 'আগুন / জাহান্নাম', en: 'Fire / Hellfire', freq: 145 },
    { id: 54, cat: 'faith', lvl: 2, ar: 'تَقْوَىٰ', tr: 'Taqwa', bnPron: 'তাকওয়া', bn: 'আল্লাহভীতি / পরহেযগারি', en: 'God-consciousness / Piety', freq: 17 },
    { id: 55, cat: 'faith', lvl: 2, ar: 'صَبْر', tr: 'Sabr', bnPron: 'সবর', bn: 'ধৈর্য', en: 'Patience / Perseverance', freq: 103 },
    { id: 56, cat: 'faith', lvl: 2, ar: 'مَغْفِرَة', tr: 'Maghfirah', bnPron: 'মাগফিরাহ', bn: 'ক্ষমা', en: 'Forgiveness', freq: 28 },

    // Creation & Nature (সৃষ্টি ও প্রকৃতি)
    { id: 57, cat: 'creation', lvl: 1, ar: 'أَرْض', tr: 'Ard', bnPron: 'আরদ', bn: 'পৃথিবী / জমিন', en: 'Earth / Land', freq: 461 },
    { id: 58, cat: 'creation', lvl: 1, ar: 'سَمَاء', tr: 'Sama\'', bnPron: 'সামা', bn: 'আকাশ / আসমান', en: 'Sky / Heaven', freq: 310 },
    { id: 59, cat: 'creation', lvl: 1, ar: 'يَوْم', tr: 'Yawm', bnPron: 'ইয়াওম', bn: 'দিন / দিবস', en: 'Day', freq: 405 },
    { id: 60, cat: 'creation', lvl: 1, ar: 'لَيْل', tr: 'Layl', bnPron: 'লাইল', bn: 'রাত / রাত্রি', en: 'Night', freq: 92 },
    { id: 61, cat: 'creation', lvl: 1, ar: 'نَهَار', tr: 'Nahar', bnPron: 'নাহার', bn: 'দিন / দিবস', en: 'Daytime', freq: 57 },
    { id: 62, cat: 'creation', lvl: 1, ar: 'مَاء', tr: 'Ma\'', bnPron: 'মা', bn: 'পানি / জল', en: 'Water', freq: 63 },
    { id: 63, cat: 'creation', lvl: 1, ar: 'نُور', tr: 'Nur', bnPron: 'নূর', bn: 'আলো / জ্যোতি', en: 'Light', freq: 43 },
    { id: 64, cat: 'creation', lvl: 1, ar: 'شَمْس', tr: 'Shams', bnPron: 'শামস', bn: 'সূর্য', en: 'Sun', freq: 33 },
    { id: 65, cat: 'creation', lvl: 1, ar: 'قَمَر', tr: 'Qamar', bnPron: 'কমার', bn: 'চাঁদ', en: 'Moon', freq: 27 },
    { id: 66, cat: 'creation', lvl: 2, ar: 'بَحْر', tr: 'Bahr', bnPron: 'বাহর', bn: 'সমুদ্র / সাগর', en: 'Sea / Ocean', freq: 41 },
    { id: 67, cat: 'creation', lvl: 2, ar: 'جَبَل', tr: 'Jabal', bnPron: 'জাবাল', bn: 'পাহাড় / পর্বত', en: 'Mountain', freq: 39 },
    { id: 68, cat: 'creation', lvl: 2, ar: 'شَجَرَة', tr: 'Shajarah', bnPron: 'শাজারাহ', bn: 'গাছ / বৃক্ষ', en: 'Tree', freq: 26 },
    { id: 69, cat: 'creation', lvl: 2, ar: 'رِيح', tr: 'Rih', bnPron: 'রীহ', bn: 'বাতাস / বায়ু', en: 'Wind', freq: 29 },
    { id: 70, cat: 'creation', lvl: 1, ar: 'دُنْيَا', tr: 'Dunya', bnPron: 'দুনিয়া', bn: 'পার্থিব জীবন / দুনিয়া', en: 'Worldly life', freq: 115 },
    { id: 71, cat: 'creation', lvl: 1, ar: 'آخِرَة', tr: 'Akhirah', bnPron: 'আখিরাহ', bn: 'পরকাল / আখিরাত', en: 'Hereafter', freq: 115 },

    // People & Prophets (মানুষ ও নবি-রাসূল)
    { id: 72, cat: 'people', lvl: 1, ar: 'قَوْم', tr: 'Qawm', bnPron: 'কাওম', bn: 'জাতি / সম্প্রদায়', en: 'People / Nation', freq: 383 },
    { id: 73, cat: 'people', lvl: 1, ar: 'نَاس', tr: 'Nas', bnPron: 'নাস', bn: 'মানুষ / মানবজাতি', en: 'Mankind / People', freq: 241 },
    { id: 74, cat: 'people', lvl: 1, ar: 'رَسُول', tr: 'Rasul', bnPron: 'রাসূল', bn: 'রাসূল / বার্তাবাহক', en: 'Messenger', freq: 332 },
    { id: 75, cat: 'people', lvl: 1, ar: 'نَبِيّ', tr: 'Nabi', bnPron: 'নাবিয়্যু', bn: 'নবি', en: 'Prophet', freq: 75 },
    { id: 76, cat: 'people', lvl: 1, ar: 'عَبْد', tr: 'Abd', bnPron: 'আবদ', bn: 'বান্দা / দাস', en: 'Servant / Worshipper', freq: 131 },
    { id: 77, cat: 'people', lvl: 1, ar: 'نَفْس', tr: 'Nafs', bnPron: 'নাফস', bn: 'আত্মা / প্রাণ / নিজ', en: 'Soul / Self', freq: 295 },
    { id: 78, cat: 'people', lvl: 1, ar: 'قَلْب', tr: 'Qalb', bnPron: 'ক্বলব', bn: 'অন্তর / হৃদয়', en: 'Heart', freq: 132 },
    { id: 79, cat: 'people', lvl: 1, ar: 'مُؤْمِن', tr: 'Mu\'min', bnPron: 'মুমিন', bn: 'বিশ্বাসী / মুমিন', en: 'Believer', freq: 230 },
    { id: 80, cat: 'people', lvl: 1, ar: 'كَافِر', tr: 'Kafir', bnPron: 'কাফির', bn: 'অবিশ্বাসী / অস্বীকারকারী', en: 'Disbeliever', freq: 156 },
    { id: 81, cat: 'people', lvl: 1, ar: 'مَلَك', tr: 'Malak', bnPron: 'মালাক', bn: 'ফেরেশতা', en: 'Angel', freq: 88 },
    { id: 82, cat: 'people', lvl: 1, ar: 'شَيْطَان', tr: 'Shaytan', bnPron: 'শাইতান', bn: 'শয়তান', en: 'Satan / Devil', freq: 88 },
    { id: 83, cat: 'people', lvl: 2, ar: 'أَهْل', tr: 'Ahl', bnPron: 'আহল', bn: 'পরিবার / অধিবাসী', en: 'Family / People of', freq: 127 },
    { id: 84, cat: 'people', lvl: 2, ar: 'وَلِيّ', tr: 'Wali', bnPron: 'ওয়ালি', bn: 'অভিভাবক / বন্ধু', en: 'Guardian / Protector', freq: 86 },

    // Common Verbs (গুরুত্বপূর্ণ ক্রিয়া)
    { id: 85, cat: 'verbs', lvl: 1, ar: 'قَالَ', tr: 'Qala', bnPron: 'ক্বালা', bn: 'সে বলল', en: 'He said', freq: 1618 },
    { id: 86, cat: 'verbs', lvl: 1, ar: 'كَانَ', tr: 'Kana', bnPron: 'কানা', bn: 'ছিল / হলো', en: 'He was / Is', freq: 1358 },
    { id: 87, cat: 'verbs', lvl: 1, ar: 'آمَنَ', tr: 'Amana', bnPron: 'আমানা', bn: 'সে ঈমান আনল', en: 'He believed', freq: 537 },
    { id: 88, cat: 'verbs', lvl: 1, ar: 'عَلِمَ', tr: 'Alima', bnPron: 'আলিমা', bn: 'সে জানল', en: 'He knew', freq: 382 },
    { id: 89, cat: 'verbs', lvl: 1, ar: 'جَعَلَ', tr: 'Ja\'ala', bnPron: 'জাআলা', bn: 'সে বানাল / নির্ধারণ করল', en: 'He made / appointed', freq: 346 },
    { id: 90, cat: 'verbs', lvl: 1, ar: 'كَفَرَ', tr: 'Kafara', bnPron: 'কাফারা', bn: 'সে অস্বীকার করল', en: 'He disbelieved', freq: 289 },
    { id: 91, cat: 'verbs', lvl: 1, ar: 'جَاءَ', tr: 'Ja\'a', bnPron: 'জাআ', bn: 'সে এলো', en: 'He came', freq: 278 },
    { id: 92, cat: 'verbs', lvl: 1, ar: 'عَمِلَ', tr: 'Amila', bnPron: 'আমিলা', bn: 'সে কাজ করল', en: 'He did / worked', freq: 276 },
    { id: 93, cat: 'verbs', lvl: 1, ar: 'آتَىٰ', tr: 'Ata', bnPron: 'আতা', bn: 'সে দান করল', en: 'He gave', freq: 271 },
    { id: 94, cat: 'verbs', lvl: 1, ar: 'رَأَىٰ', tr: 'Ra\'a', bnPron: 'রাআ', bn: 'সে দেখল', en: 'He saw', freq: 271 },
    { id: 95, cat: 'verbs', lvl: 1, ar: 'شَاءَ', tr: 'Sha\'a', bnPron: 'শাআ', bn: 'সে চাইল / ইচ্ছা করল', en: 'He willed', freq: 236 },
    { id: 96, cat: 'verbs', lvl: 1, ar: 'خَلَقَ', tr: 'Khalaqa', bnPron: 'খলাক্বা', bn: 'সে সৃষ্টি করল', en: 'He created', freq: 184 },
    { id: 97, cat: 'verbs', lvl: 1, ar: 'أَنْزَلَ', tr: 'Anzala', bnPron: 'আনযালা', bn: 'তিনি নাযিল করলেন', en: 'He sent down', freq: 183 },
    { id: 98, cat: 'verbs', lvl: 1, ar: 'سَمِعَ', tr: 'Sami\'a', bnPron: 'সামিআ', bn: 'সে শুনল', en: 'He heard', freq: 148 },
    { id: 99, cat: 'verbs', lvl: 2, ar: 'ذَكَرَ', tr: 'Dhakara', bnPron: 'যাকারা', bn: 'সে স্মরণ করল', en: 'He remembered', freq: 163 },
    { id: 100, cat: 'verbs', lvl: 2, ar: 'عَبَدَ', tr: 'Abada', bnPron: 'আবাদা', bn: 'সে ইবাদত করল', en: 'He worshipped', freq: 122 },
    { id: 101, cat: 'verbs', lvl: 2, ar: 'غَفَرَ', tr: 'Ghafara', bnPron: 'গফারা', bn: 'তিনি ক্ষমা করলেন', en: 'He forgave', freq: 95 },
    { id: 102, cat: 'verbs', lvl: 2, ar: 'رَزَقَ', tr: 'Razaqa', bnPron: 'রাযাক্বা', bn: 'তিনি রিযিক দিলেন', en: 'He provided', freq: 61 },

    // Qualities & Adjectives (গুণাবলি ও বিশেষণ)
    { id: 103, cat: 'qualities', lvl: 1, ar: 'عَلِيم', tr: 'Alim', bnPron: 'আলীম', bn: 'সর্বজ্ঞ / মহাজ্ঞানী', en: 'All-Knowing', freq: 162 },
    { id: 104, cat: 'qualities', lvl: 1, ar: 'حَكِيم', tr: 'Hakim', bnPron: 'হাকীম', bn: 'প্রজ্ঞাময়', en: 'All-Wise', freq: 97 },
    { id: 105, cat: 'qualities', lvl: 1, ar: 'رَحِيم', tr: 'Rahim', bnPron: 'রাহীম', bn: 'পরম দয়ালু', en: 'Most Merciful', freq: 115 },
    { id: 106, cat: 'qualities', lvl: 1, ar: 'عَزِيز', tr: 'Aziz', bnPron: 'আযীয', bn: 'পরাক্রমশালী', en: 'Almighty / Exalted', freq: 99 },
    { id: 107, cat: 'qualities', lvl: 1, ar: 'غَفُور', tr: 'Ghafur', bnPron: 'গফূর', bn: 'অতি ক্ষমাশীল', en: 'Oft-Forgiving', freq: 91 },
    { id: 108, cat: 'qualities', lvl: 1, ar: 'عَظِيم', tr: 'Azim', bnPron: 'আযীম', bn: 'মহান / বিশাল', en: 'Great / Tremendous', freq: 107 },
    { id: 109, cat: 'qualities', lvl: 1, ar: 'خَيْر', tr: 'Khayr', bnPron: 'খাইর', bn: 'কল্যাণ / উত্তম', en: 'Good / Better', freq: 176 },
    { id: 110, cat: 'qualities', lvl: 1, ar: 'شَرّ', tr: 'Sharr', bnPron: 'শারর', bn: 'অকল্যাণ / মন্দ', en: 'Evil / Worse', freq: 31 },
    { id: 111, cat: 'qualities', lvl: 1, ar: 'مُبِين', tr: 'Mubin', bnPron: 'মুবীন', bn: 'সুস্পষ্ট', en: 'Clear / Manifest', freq: 119 },
    { id: 112, cat: 'qualities', lvl: 1, ar: 'قَدِير', tr: 'Qadir', bnPron: 'ক্বাদীর', bn: 'সর্বশক্তিমান', en: 'All-Powerful', freq: 45 },
    { id: 113, cat: 'qualities', lvl: 2, ar: 'سَمِيع', tr: 'Sami\'', bnPron: 'সামী', bn: 'সর্বশ্রোতা', en: 'All-Hearing', freq: 47 },
    { id: 114, cat: 'qualities', lvl: 2, ar: 'بَصِير', tr: 'Basir', bnPron: 'বাসীর', bn: 'সর্বদ্রষ্টা', en: 'All-Seeing', freq: 51 },
    { id: 115, cat: 'qualities', lvl: 2, ar: 'كَرِيم', tr: 'Karim', bnPron: 'কারীম', bn: 'সম্মানিত / দয়ালু', en: 'Noble / Generous', freq: 27 },
    { id: 116, cat: 'qualities', lvl: 2, ar: 'شَدِيد', tr: 'Shadid', bnPron: 'শাদীদ', bn: 'কঠোর / প্রচণ্ড', en: 'Severe / Intense', freq: 52 },
    { id: 117, cat: 'qualities', lvl: 2, ar: 'أَلِيم', tr: 'Alim (painful)', bnPron: 'আলীম (যন্ত্রণাদায়ক)', bn: 'যন্ত্রণাদায়ক', en: 'Painful', freq: 72 },
    { id: 118, cat: 'qualities', lvl: 2, ar: 'مُسْتَقِيم', tr: 'Mustaqim', bnPron: 'মুস্তাক্বীম', bn: 'সরল / সঠিক', en: 'Straight', freq: 37 },
    { id: 119, cat: 'qualities', lvl: 2, ar: 'كَبِير', tr: 'Kabir', bnPron: 'কাবীর', bn: 'বড় / মহৎ', en: 'Great / Large', freq: 44 },
    { id: 120, cat: 'qualities', lvl: 2, ar: 'قَرِيب', tr: 'Qarib', bnPron: 'ক্বারীব', bn: 'নিকটবর্তী', en: 'Near / Close', freq: 26 },
  ];

  global.VOCAB_CATEGORIES = VOCAB_CATEGORIES;
  global.VOCAB_WORDS = VOCAB_WORDS;
})(window);
