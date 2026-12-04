/* ==========================================================================
   AWRAAD ADMIN CONTROL PANEL V3 — ZERO-TOUCH PLUG-IN ENGINE
   - Strictly Admin-Controlled: Users have ZERO ON/OFF toggles & ZERO hints.
   - Logged-in Admin sees ALL complete features (with Test User View toggle).
   - Stealth Trigger: 7 rapid taps strictly on App Logo only.
   - Separate Events & Urs ON/OFF + CRUD, Old Classic Theme ON/OFF,
     Bashair Fazail/Ihtiyaat ON/OFF, Tajweed Colors & Explanation ON/OFF.
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_CONFIG_KEY = 'awraad_cp_config_v3';
  var STORAGE_PREV_CONFIG_KEY = 'awraad_cp_config_v2';
  var STORAGE_ADMIN_SESSION_KEY = 'awraad_cp_admin_auth_v2';
  var STORAGE_TEST_USER_VIEW_KEY = 'awraad_cp_test_user_view_v2';
  var STORAGE_GH_TOKEN_KEY = 'awraad_cp_gh_pat_local_only';

  try { localStorage.removeItem('awraad_cp_user_prefs_v1'); } catch (_) {}

  var DEFAULT_CONFIG = {
  "schemaVersion": 3,
  "updatedAt": "2026-12-05T04:25:00+05:30",
  "remoteSyncUrl": "https://hashmisyedsalahuddin-hash.github.io/awraad-app/app-control.json",
  "githubRepo": "hashmisyedsalahuddin-hash/awraad-app",
  "githubBranch": "gh-pages",
  "githubPath": "app-control.json",
  "security": {
    "adminCredSha256": "bfc98a93d22ca8b91994bf9f14bbc36a3dcbef699aca6f4dfcd82abb32c63bf2"
  },
  "content": {
    "muqaddima": {
      "enabled": true,
      "label": "Muqaddima Sections (All Pages)",
      "labelUr": "مقدمہ (تعارف و ابتدائی کلمات)"
    },
    "shajara": {
      "enabled": true,
      "label": "Entire Shajara Section",
      "labelUr": "شجرہ شریف (مکمل سلسلہ)"
    },
    "awraad": {
      "enabled": true,
      "label": "Awraad & Mamoolat",
      "labelUr": "معمولات و اوراد (نماز / روزانہ / ہفتہ وار)"
    },
    "dailyAwraad": {
      "enabled": true,
      "label": "Daily Awraad Page",
      "labelUr": "الاوراد الیومیہ (روزانہ)"
    },
    "dalail": {
      "enabled": true,
      "label": "Dalail-ul-Khairat (All Hizbs)",
      "labelUr": "دلائل الخیرات (احزاب)"
    },
    "bashair": {
      "enabled": true,
      "label": "Bashair-ul-Khairat (Full Section)",
      "labelUr": "صلاۃ بشائر الخیرات (مکمل)"
    },
    "bashairFazail": {
      "enabled": true,
      "label": "Bashair-ul-Khairat — Fazail",
      "labelUr": "فضائل بشائر الخیرات"
    },
    "bashairEhtiyat": {
      "enabled": true,
      "label": "Bashair-ul-Khairat — Ihtiyaat",
      "labelUr": "بشائر الخیرات کی احتیاطیں"
    },
    "usboo": {
      "enabled": true,
      "label": "Usboo-e-Shareef",
      "labelUr": "اورادِ اسبوع الشریف"
    },
    "tajweedGuide": {
      "enabled": true,
      "label": "Tajweed Coding Explanation",
      "labelUr": "تفصیل الوان التجوید"
    }
  },
  "features": {
    "oldTheme": {
      "enabled": false,
      "label": "Old Classic Theme (ON = Old / OFF = Modern)",
      "labelUr": "پرانا کلاسک تھیم"
    },
    "tajweedColors": {
      "enabled": true,
      "label": "Tajweed Color Coding",
      "labelUr": "تجوید رنگین کوڈنگ"
    },
    "liveSessions": {
      "enabled": true,
      "label": "Live Sessions (Google Meet)",
      "labelUr": "لائیو سیشنز"
    },
    "eventsCalendar": {
      "enabled": true,
      "label": "Events & Hijri Calendar",
      "labelUr": "ایونٹس اور ہجری کیلنڈر"
    },
    "ursAlerts": {
      "enabled": true,
      "label": "Urs & Urs Notifications",
      "labelUr": "عرس اور عرس نوٹیفکیشنز"
    },
    "yaadReminder": {
      "enabled": true,
      "label": "Yaad-e-Haq Reminder",
      "labelUr": "یادِ حق ریمائنڈر"
    },
    "homeWidget": {
      "enabled": true,
      "label": "Home Screen Widget",
      "labelUr": "ہوم اسکرین ویجیٹ"
    },
    "localLanguage": {
      "enabled": true,
      "label": "Local Language Selector",
      "labelUr": "ایپ کی زبان"
    },
    "tasbeeh": {
      "enabled": true,
      "label": "Tasbeeh Counter",
      "labelUr": "تسبیح کاؤنٹر"
    },
    "zikrTimer": {
      "enabled": true,
      "label": "Zikr / Muraqaba Timer",
      "labelUr": "ذکر و مراقبہ ٹائمر"
    },
    "dailyMalfooz": {
      "enabled": true,
      "label": "Daily Malfooz Card",
      "labelUr": "روزانہ ملفوظ"
    },
    "prayerTimes": {
      "enabled": true,
      "label": "Prayer Times",
      "labelUr": "اوقاتِ نماز"
    },
    "bookmarks": {
      "enabled": true,
      "label": "Bookmarks & Continue Reading",
      "labelUr": "بک مارکس"
    },
    "autoScroll": {
      "enabled": true,
      "label": "Auto-Scroll Reader",
      "labelUr": "آٹو اسکرول"
    },
    "quickSearch": {
      "enabled": true,
      "label": "Quick Search",
      "labelUr": "فوری تلاش"
    },
    "shortcutRail": {
      "enabled": true,
      "label": "Floating Side Shortcut Rail",
      "labelUr": "سائیڈ شارٹ کٹ بار"
    },
    "bottomDock": {
      "enabled": true,
      "label": "Bottom Navigation Dock",
      "labelUr": "نچلا نیویگیشن بار"
    },
    "darkModeToggle": {
      "enabled": true,
      "label": "Day / Night Theme Switch",
      "labelUr": "دن / رات تھیم سوئچ"
    },
    "hijriDate": {
      "enabled": true,
      "label": "Hijri Date & Correction",
      "labelUr": "ہجری تاریخ"
    },
    "readingProgress": {
      "enabled": true,
      "label": "Reading Progress & Scroll-Top",
      "labelUr": "ریڈنگ پروگریس بار"
    },
    "displaySettings": {
      "enabled": true,
      "label": "Display & Font Settings",
      "labelUr": "ڈسپلے اور فونٹ سیٹنگز"
    }
  },
  "eventsConfig": {
    "autoLoadShajaraUrs": true,
    "googleCalendarEmbedUrl": "",
    "liveSessions": [
      {
        "id": "weekly-tuesday-session",
        "title": "Weekly Online Session - Tafseer Ul Quran [ONLY For Ladies]",
        "titleUr": "",
        "host": "Conducted by: Hazrath Qibla",
        "sessionMode": "Session Mode: Online [Google Meet]",
        "description": "",
        "meetUrl": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 2,
        "startHour": 11,
        "startMinute": 0,
        "durationMinutes": 60,
        "showEndTime": true,
        "timezoneLabel": "IST",
        "location": "Online [Google Meet]",
        "customStartISO": ""
      },
      {
        "id": "weekly-sunday-halqa",
        "title": "Halqa e Zikr o Taalemaat",
        "titleUr": "حلقۂ ذکر و تعلیمات",
        "host": "",
        "sessionMode": "",
        "description": "",
        "meetUrl": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 0,
        "startHour": 16,
        "startMinute": 40,
        "durationMinutes": 60,
        "showEndTime": false,
        "timezoneLabel": "IST",
        "location": "Khankhaa e Alaviya Nooriya, Saadaat Nagar",
        "customStartISO": ""
      },
      {
        "id": "weekly-saturday-taleemaat",
        "title": "Khusoosi Taleemaat Session [For Ahle Silsila]",
        "titleUr": "",
        "host": "Conducted by: Sajjaad e Sahab",
        "sessionMode": "",
        "description": "",
        "meetUrl": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 6,
        "startHour": 7,
        "startMinute": 0,
        "durationMinutes": 60,
        "showEndTime": false,
        "timezoneLabel": "IST",
        "location": "Khankha e Alaviya Nooriya",
        "customStartISO": ""
      },
      {
        "id": "biweekly-saturday-ladies",
        "title": "Khusoosi Taaleemaat Session [ONLY For Ladies of Ahle Silsila]",
        "titleUr": "",
        "host": "Conducted by: Abid Mulsaab",
        "sessionMode": "",
        "description": "",
        "meetUrl": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 2,
        "anchorDate": "2026-11-28",
        "dayOfWeek": 6,
        "startHour": 18,
        "startMinute": 15,
        "durationMinutes": 60,
        "showEndTime": false,
        "customTimeLabel": "After Maghrib",
        "timezoneLabel": "IST",
        "location": "",
        "customStartISO": ""
      }
    ],
    "events": [
      {
        "id": "weekly-tuesday-session",
        "title": "Weekly Online Session - Tafseer Ul Quran [ONLY For Ladies]",
        "titleUr": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 2,
        "startHour": 11,
        "startMinute": 0,
        "durationMinutes": 60,
        "location": "Online [Google Meet]",
        "description": "Conducted by: Hazrath Qibla • Session Mode: Online [Google Meet] • 11:00 AM to 12:00 PM IST (60 mins)",
        "meetUrl": ""
      },
      {
        "id": "weekly-sunday-halqa",
        "title": "Halqa e Zikr o Taalemaat",
        "titleUr": "حلقۂ ذکر و تعلیمات",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 0,
        "startHour": 16,
        "startMinute": 40,
        "durationMinutes": 60,
        "location": "Khankhaa e Alaviya Nooriya, Saadaat Nagar",
        "description": "Every Sunday @ 4:40 PM — Halqa e Zikr o Taalemaat @ Khankhaa e Alaviya Nooriya, Saadaat Nagar.",
        "meetUrl": ""
      },
      {
        "id": "weekly-saturday-taleemaat",
        "title": "Khusoosi Taleemaat Session [For Ahle Silsila]",
        "titleUr": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 6,
        "startHour": 7,
        "startMinute": 0,
        "durationMinutes": 60,
        "location": "Khankha e Alaviya Nooriya",
        "description": "Conducted by: Sajjaad e Sahab • Every Saturday @ 7:00 AM @ Khankha e Alaviya Nooriya.",
        "meetUrl": ""
      },
      {
        "id": "biweekly-saturday-ladies",
        "title": "Khusoosi Taaleemaat Session [ONLY For Ladies of Ahle Silsila]",
        "titleUr": "",
        "isRecurringWeekly": true,
        "intervalWeeks": 2,
        "anchorDate": "2026-11-28",
        "dayOfWeek": 6,
        "startHour": 18,
        "startMinute": 15,
        "durationMinutes": 60,
        "customTimeLabel": "After Maghrib",
        "location": "",
        "description": "Conducted by: Abid Mulsaab • Every Alternate Saturday — After Maghrib.",
        "meetUrl": ""
      },
      {
        "id": "thursday-khatm",
        "title": "Shab-e-Jumu'ah Awraad & Durood Gathering",
        "titleUr": "شبِ جمعہ محفلِ درود و اوراد",
        "isRecurringWeekly": true,
        "intervalWeeks": 1,
        "dayOfWeek": 4,
        "startHour": 21,
        "startMinute": 0,
        "durationMinutes": 45,
        "location": "Online / Home",
        "description": "Shab-e-Jumu'ah mein Dalail-ul-Khairat aur khas Durood Shareef ka ihtimam.",
        "meetUrl": ""
      }
    ],
    "monthlyHijriEvents": [
      {
        "id": "monthly-gyarhween-fatiha",
        "title": "Har Chaand ki 11 Taareeq - Gyaarwii ki Faatiha Ka Ihtemaam Kare",
        "titleUr": "ہر چاند کی ۱۱ تاریخ — گیارہویں کی فاتحہ کا اہتمام کریں",
        "hijriDay": 11,
        "description": "Har Chaand ki 11 Taareeq ko Gyaarwii ki Faatiha aur Isaal-e-Sawab ka ihtemaam karein."
      }
    ],
    "hijriEvents": [
      {
        "id": "urs-ghaus-e-azam",
        "type": "urs",
        "title": "Urs-e-Ghaus-e-Azam (R.A.) — Gyarhween Shareef",
        "titleUr": "عرسِ غوثِ اعظم حضرت شیخ عبدالقادر جیلانی رضی اللہ عنہ",
        "hijriDay": 11,
        "hijriMonth": 4,
        "silsila": "Silsila e Qadriya",
        "wisaalYear": "561ھ",
        "location": "Baghdad Shareef",
        "description": "Gyarhween Shareef — Fatiha, Khatm-e-Qadriya aur Isaal-e-Sawab.",
        "shajaraHash": "#qadriya"
      },
      {
        "id": "urs-khwaja-gharib-nawaz",
        "type": "urs",
        "title": "Urs-e-Khwaja Gharib Nawaz (R.A.) — Chhati Shareef",
        "titleUr": "عرسِ حضرت خواجہ معین الدین چشتی اجمیری رحمۃ اللہ علیہ",
        "hijriDay": 6,
        "hijriMonth": 7,
        "silsila": "Silsila e Chishtiya",
        "wisaalYear": "633ھ",
        "location": "Ajmer Shareef",
        "description": "Chhati Shareef — Khatm-e-Khwajgan aur Fatiha Khwani.",
        "shajaraHash": "#chishtiyya"
      }
    ]
  }
};

  function sha256Hex(str) {
    function rightRotate(v, amt) { return (v >>> amt) | (v << (32 - amt)); }
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    var hi = Math.floor(bitLen / 0x100000000);
    var lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);

    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W = new Array(64);

    for (var offset = 0; offset < bytes.length; offset += 64) {
      for (var t = 0; t < 16; t++) {
        W[t] = (bytes[offset + t * 4] << 24) | (bytes[offset + t * 4 + 1] << 16) |
               (bytes[offset + t * 4 + 2] << 8) | (bytes[offset + t * 4 + 3]);
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = rightRotate(W[t2 - 15], 7) ^ rightRotate(W[t2 - 15], 18) ^ (W[t2 - 15] >>> 3);
        var s1 = rightRotate(W[t2 - 2], 17) ^ rightRotate(W[t2 - 2], 19) ^ (W[t2 - 2] >>> 10);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c2 = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (var j = 0; j < 64; j++) {
        var S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[j] + W[j]) | 0;
        var S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        var maj = (a & b) ^ (a & c2) ^ (b & c2);
        var temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c2; c2 = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c2) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = '';
    for (var k = 0; k < 8; k++) out += ('00000000' + (H[k] >>> 0).toString(16)).slice(-8);
    return out;
  }

  function clone(obj) {
    try { return JSON.parse(JSON.stringify(obj)); } catch (_) { return {}; }
  }

  function pad2(n) {
    var s = String(n == null ? 0 : n);
    return s.length < 2 ? '0' + s : s;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\x22/g, '&quot;');
  }

  function mergeConfig(base, incoming) {
    var out = clone(base);
    if (!incoming || typeof incoming !== 'object') return out;
    if (incoming.updatedAt) out.updatedAt = incoming.updatedAt;
    if (incoming.remoteSyncUrl) out.remoteSyncUrl = incoming.remoteSyncUrl;
    if (incoming.githubRepo) out.githubRepo = incoming.githubRepo;
    if (incoming.githubBranch) out.githubBranch = incoming.githubBranch;
    if (incoming.githubPath) out.githubPath = incoming.githubPath;
    if (incoming.security && incoming.security.adminCredSha256) {
      out.security.adminCredSha256 = String(incoming.security.adminCredSha256);
    }
    if (incoming.content && typeof incoming.content === 'object') {
      Object.keys(out.content).forEach(function (k) {
        if (incoming.content[k] && typeof incoming.content[k].enabled === 'boolean') {
          out.content[k].enabled = incoming.content[k].enabled;
        }
      });
    }
    if (incoming.features && typeof incoming.features === 'object') {
      Object.keys(out.features).forEach(function (k) {
        if (incoming.features[k] && typeof incoming.features[k].enabled === 'boolean') {
          out.features[k].enabled = incoming.features[k].enabled;
        }
      });
      if (incoming.features.liveEvents && typeof incoming.features.liveEvents.enabled === 'boolean') {
        if (!incoming.features.liveSessions) out.features.liveSessions.enabled = incoming.features.liveEvents.enabled;
        if (!incoming.features.eventsCalendar) out.features.eventsCalendar.enabled = incoming.features.liveEvents.enabled;
        if (!incoming.features.ursAlerts) out.features.ursAlerts.enabled = incoming.features.liveEvents.enabled;
      }
    }
    if (incoming.eventsConfig && typeof incoming.eventsConfig === 'object') {
      var ec = incoming.eventsConfig;
      if (typeof ec.autoLoadShajaraUrs === 'boolean') out.eventsConfig.autoLoadShajaraUrs = ec.autoLoadShajaraUrs;
      if (typeof ec.googleCalendarEmbedUrl === 'string') out.eventsConfig.googleCalendarEmbedUrl = ec.googleCalendarEmbedUrl;
      if (Array.isArray(ec.liveSessions)) out.eventsConfig.liveSessions = clone(ec.liveSessions);
      if (Array.isArray(ec.events)) out.eventsConfig.events = clone(ec.events);
      if (Array.isArray(ec.monthlyHijriEvents)) out.eventsConfig.monthlyHijriEvents = clone(ec.monthlyHijriEvents);
      if (Array.isArray(ec.hijriEvents)) out.eventsConfig.hijriEvents = clone(ec.hijriEvents);
    }
    return out;
  }

  function loadStoredConfig() {
    try {
      var raw = localStorage.getItem(STORAGE_CONFIG_KEY) || localStorage.getItem(STORAGE_PREV_CONFIG_KEY);
      if (raw) return mergeConfig(DEFAULT_CONFIG, JSON.parse(raw));
    } catch (_) {}
    return clone(DEFAULT_CONFIG);
  }

  function saveStoredConfig(cfg) {
    try { localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(cfg)); } catch (_) {}
  }

  function getActiveCredHash(cfg) {
    return (cfg && cfg.security && cfg.security.adminCredSha256) || DEFAULT_CONFIG.security.adminCredSha256;
  }

  function checkAdminLoggedIn(cfg) {
    try {
      var saved = localStorage.getItem(STORAGE_ADMIN_SESSION_KEY) || '';
      return !!saved && saved === getActiveCredHash(cfg);
    } catch (_) {
      return false;
    }
  }

  function setAdminSession(credHash) {
    try {
      if (credHash) localStorage.setItem(STORAGE_ADMIN_SESSION_KEY, credHash);
      else localStorage.removeItem(STORAGE_ADMIN_SESSION_KEY);
    } catch (_) {}
  }

  function isTestUserViewOn() {
    try { return localStorage.getItem(STORAGE_TEST_USER_VIEW_KEY) === '1'; } catch (_) { return false; }
  }

  function setTestUserViewOn(flag) {
    try { localStorage.setItem(STORAGE_TEST_USER_VIEW_KEY, flag ? '1' : '0'); } catch (_) {}
  }

  var initialCfg = loadStoredConfig();
  var state = {
    config: initialCfg,
    isAdmin: checkAdminLoggedIn(initialCfg),
    testUserView: isTestUserViewOn()
  };

  function isAdminFullBypass() {
    return state.isAdmin && !state.testUserView;
  }

  function isVisibleNow(group, key) {
    if (isAdminFullBypass()) return true;
    var item = state.config[group] && state.config[group][key];
    return !item ? true : !!item.enabled;
  }

  function isOldThemeActiveNow() {
    if (isAdminFullBypass()) return false;
    return !!(state.config.features && state.config.features.oldTheme && state.config.features.oldTheme.enabled);
  }

  function applyEventsConfig() {
    var ec = state.config.eventsConfig || {};
    var ursOn = isVisibleNow('features', 'ursAlerts');
    var ls = Array.isArray(ec.liveSessions) ? clone(ec.liveSessions) : [];
    var compiled = {
      autoLoadShajaraUrs: ursOn && (ec.autoLoadShajaraUrs !== false),
      liveSession: ls.length ? clone(ls[0]) : null,
      liveSessions: ls,
      googleCalendarEmbedUrl: ec.googleCalendarEmbedUrl || '',
      events: Array.isArray(ec.events) ? clone(ec.events) : [],
      monthlyHijriEvents: Array.isArray(ec.monthlyHijriEvents) ? clone(ec.monthlyHijriEvents) : [],
      hijriEvents: ursOn && Array.isArray(ec.hijriEvents) ? clone(ec.hijriEvents) : []
    };
    if (window.AWRAAD_EVENTS_CONFIG && typeof window.AWRAAD_EVENTS_CONFIG === 'object') {
      Object.keys(compiled).forEach(function (k) {
        window.AWRAAD_EVENTS_CONFIG[k] = compiled[k];
      });
    } else {
      window.AWRAAD_EVENTS_CONFIG = compiled;
    }
  }

  function applyOldThemeState() {
    var oldOn = isOldThemeActiveNow();
    var root = document.documentElement;
    if (root) {
      root.classList.toggle('aw-cp-old-theme', oldOn);
      if (oldOn) root.classList.remove('awraad-modern-ui');
      else root.classList.add('awraad-modern-ui');
    }
    if (document.body) {
      if (oldOn) document.body.classList.remove('awraad-modern-ui');
      else document.body.classList.add('awraad-modern-ui');
    }
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (/ui-modern-theme\.css/i.test(href)) {
        links[i].disabled = oldOn;
      }
    }
  }

  function applyTajweedControlState() {
    var tajOn = isVisibleNow('features', 'tajweedColors');
    var root = document.documentElement;
    var body = document.body;
    if (!tajOn) {
      if (root) root.classList.add('tajweed-colors-off');
      if (body) body.classList.add('tajweed-colors-off');
    } else {
      var userPrefOn = true;
      try { userPrefOn = localStorage.getItem('app_tajweed_colors') !== 'false'; } catch (_) {}
      if (root) root.classList.toggle('tajweed-colors-off', !userPrefOn);
      if (body) body.classList.toggle('tajweed-colors-off', !userPrefOn);
    }
    var tjChk = document.getElementById('tajweedToggleCheckbox');
    if (tjChk) {
      var row = tjChk.closest('.setting-row, .settings-row, .aw-set-row, .toggle-row') || tjChk.parentElement;
      if (row) row.classList.add('aw-cp-tajweed-row');
    }
  }

  function syncBashairActiveSection() {
    if (!document.body) return;
    var faz = document.getElementById('bashair-fazael');
    var eht = document.getElementById('bashair-ehtiyat');
    var sal = document.getElementById('bashair-salaat');
    if (!faz || !sal) return;
    var fazHidden = !isVisibleNow('content', 'bashairFazail');
    var ehtHidden = !isVisibleNow('content', 'bashairEhtiyat');
    if (fazHidden && faz.classList.contains('active')) {
      faz.classList.remove('active');
      if (!ehtHidden && eht) eht.classList.add('active');
      else sal.classList.add('active');
    } else if (ehtHidden && eht && eht.classList.contains('active')) {
      eht.classList.remove('active');
      sal.classList.add('active');
    }
  }

  var origShajaraCardHtml = null;
  var origShajaraHeadingHtml = null;

  function syncShajaraAwraadPresentation() {
    if (!document.body) return;
    var shajaraOn = isVisibleNow('content', 'shajara');
    var awraadOn = isVisibleNow('content', 'awraad');

    var mainCard = document.querySelector('#main-menu a[href="#menu-shijara"]');
    if (mainCard) {
      if (origShajaraCardHtml === null) origShajaraCardHtml = mainCard.innerHTML;
      if (!shajaraOn && awraadOn) {
        mainCard.innerHTML = 'مَعْمُوْلَاتُ الْأَوْرَادِ <span class="urdu-sub">روزانہ، نماز اور ہفتہ واری معمولات</span>';
      } else if (origShajaraCardHtml !== null) {
        mainCard.innerHTML = origShajaraCardHtml;
      }
    }

    var shHeading = document.querySelector('#menu-shijara > .section-heading');
    if (shHeading) {
      if (origShajaraHeadingHtml === null) origShajaraHeadingHtml = shHeading.innerHTML;
      if (!shajaraOn && awraadOn) {
        shHeading.innerHTML = '<span class="no-tajweed">فہرستِ معمولات و اوراد</span>';
      } else if (origShajaraHeadingHtml !== null) {
        shHeading.innerHTML = origShajaraHeadingHtml;
      }
    }

    var labels = document.querySelectorAll('#awraadSideDrawer .drawer-group-label');
    for (var i = 0; i < labels.length; i++) {
      if (/shajara/i.test(labels[i].textContent || '')) {
        labels[i].classList.add('aw-cp-shajara-group-label');
      }
    }
  }

  function syncEventsModalTabs() {
    var modal = document.getElementById('eventsModal');
    if (!modal) return;
    var evOn = isVisibleNow('features', 'eventsCalendar');
    var ursOn = isVisibleNow('features', 'ursAlerts');
    var ursBtn = document.getElementById('calSubUrsBtn');
    var listBtn = document.getElementById('calSubListBtn');
    if (!evOn && ursOn && ursBtn && !ursBtn.classList.contains('active')) {
      ursBtn.click();
    } else if (evOn && !ursOn && ursBtn && ursBtn.classList.contains('active') && listBtn) {
      listBtn.click();
    }
  }

  function syncAdminBar() {
    if (!document.body) return;
    var bar = document.getElementById('awCpAdminBar');
    if (state.isAdmin) {
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'awCpAdminBar';
        document.body.appendChild(bar);
      }
      var modeTxt = state.testUserView ? 'User Preview' : 'Admin Full View';
      bar.innerHTML = '' +
        '<span>' + modeTxt + '</span>' +
        '<button type="button" id="awCpBarOpenBtn">Panel</button>' +
        '<button type="button" id="awCpBarLogoutBtn">Logout</button>';
      document.getElementById('awCpBarOpenBtn').onclick = function () { openAdminPanel(); };
      document.getElementById('awCpBarLogoutBtn').onclick = function () { logoutAdmin(); };
    } else if (bar) {
      bar.remove();
    }
  }

  function setModalOpenFlag(open) {
    if (document.documentElement) {
      document.documentElement.classList.toggle('aw-cp-modal-open', !!open);
    }
  }

  function logoutAdmin() {
    state.isAdmin = false;
    state.testUserView = false;
    setAdminSession('');
    setTestUserViewOn(false);
    var p = document.getElementById('awCpAdminBackdrop');
    if (p) p.remove();
    setModalOpenFlag(false);
    applyAllControls();
  }

  function applyAllControls() {
    var root = document.documentElement;
    if (root) {
      Object.keys(state.config.content).forEach(function (k) {
        root.classList.toggle('aw-hide-c-' + k, !isVisibleNow('content', k));
      });
      Object.keys(state.config.features).forEach(function (k) {
        if (k === 'oldTheme') return;
        root.classList.toggle('aw-hide-f-' + k, !isVisibleNow('features', k));
      });
    }
    applyEventsConfig();
    applyOldThemeState();
    applyTajweedControlState();
    syncShajaraAwraadPresentation();
    syncBashairActiveSection();
    syncEventsModalTabs();
    syncAdminBar();
  }

  applyAllControls();

  function syncRemoteConfig(forceToastCb) {
    var localUrl = './app-control.json';
    var remoteUrl = (state.config.remoteSyncUrl || '').trim();
    var hasLocal = false;
    try { hasLocal = !!localStorage.getItem(STORAGE_CONFIG_KEY); } catch (_) {}

    var chain = Promise.resolve();
    if (!hasLocal) {
      chain = fetch(localUrl, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (data && typeof data === 'object') {
            state.config = mergeConfig(DEFAULT_CONFIG, data);
            state.isAdmin = checkAdminLoggedIn(state.config);
            saveStoredConfig(state.config);
            applyAllControls();
          }
        })
        .catch(function () {});
    }

    if (!remoteUrl) {
      if (forceToastCb) forceToastCb('No Remote Sync URL configured.');
      return chain;
    }

    return chain.then(function () {
      var sep = remoteUrl.indexOf('?') === -1 ? '?' : '&';
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
      return fetch(remoteUrl + sep + 't=' + Date.now(), {
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      })
        .then(function (r) {
          if (timer) clearTimeout(timer);
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (remoteData) {
          if (!remoteData || typeof remoteData !== 'object') return;
          var remoteTs = Date.parse(remoteData.updatedAt || '') || 0;
          var localTs = Date.parse(state.config.updatedAt || '') || 0;
          if (forceToastCb || remoteTs >= localTs) {
            state.config = mergeConfig(DEFAULT_CONFIG, remoteData);
            state.isAdmin = checkAdminLoggedIn(state.config);
            saveStoredConfig(state.config);
            applyAllControls();
            if (forceToastCb) forceToastCb('Synced latest remote config (' + (state.config.updatedAt || 'OK') + ').');
          }
        })
        .catch(function (err) {
          if (timer) clearTimeout(timer);
          if (forceToastCb) forceToastCb('Offline / Sync skipped: ' + (err && err.message ? err.message : 'unavailable'));
        });
    });
  }

  // --- STRICT 7-TAP LOGO TRIGGER ONLY ---
  var tapCount = 0;
  var lastTapMs = 0;

  function registerLogoTrigger(el) {
    if (!el || el.getAttribute('data-aw-cp-logo') === '1') return;
    el.setAttribute('data-aw-cp-logo', '1');
    el.addEventListener('click', function (ev) {
      var now = Date.now();
      if (now - lastTapMs > 3000) tapCount = 0;
      lastTapMs = now;
      tapCount++;
      if (tapCount >= 7) {
        tapCount = 0;
        if (ev && ev.preventDefault) ev.preventDefault();
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (state.isAdmin) openAdminPanel();
        else openAdminLogin();
      }
    });
  }

  function bindLogoTriggers() {
    var selectors = [
      '#drawerBrandLogo',
      '#awraadSplashLogo',
      'img[src*="icon.jpg"]',
      'img[src*="icon-512.png"]',
      '.drawer-brand img',
      '.navbar-logo',
      '.app-logo'
    ];
    var list = document.querySelectorAll(selectors.join(','));
    for (var i = 0; i < list.length; i++) {
      registerLogoTrigger(list[i]);
    }
  }

  function openAdminLogin() {
    if (document.getElementById('awCpLoginBackdrop') || document.getElementById('awCpAdminBackdrop')) return;
    var bd = document.createElement('div');
    bd.id = 'awCpLoginBackdrop';
    bd.className = 'aw-cp-backdrop';
    bd.innerHTML = '' +
      '<div class="aw-cp-login-box">' +
        '<h3>Admin Credentials</h3>' +
        '<label class="aw-cp-label">Admin ID</label>' +
        '<input id="awCpAdminIdInput" class="aw-cp-input" type="text" autocomplete="off" autocapitalize="none" placeholder="Enter Admin ID"/>' +
        '<label class="aw-cp-label">PIN / Password</label>' +
        '<input id="awCpAdminPinInput" class="aw-cp-input" type="password" autocomplete="off" placeholder="Enter PIN / Password"/>' +
        '<div class="aw-cp-actions">' +
          '<button type="button" class="aw-cp-btn" id="awCpLoginBtn">Login</button>' +
          '<button type="button" class="aw-cp-btn secondary" id="awCpLoginCancelBtn">Cancel</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bd);
    setModalOpenFlag(true);

    var idInp = document.getElementById('awCpAdminIdInput');
    var pinInp = document.getElementById('awCpAdminPinInput');
    setTimeout(function () { if (idInp) idInp.focus(); }, 40);

    function closeLogin() { bd.remove(); setModalOpenFlag(false); }
    function verifyCreds() {
      var uid = (idInp ? idInp.value : '').trim().toLowerCase();
      var upin = (pinInp ? pinInp.value : '').trim();
      var hash = sha256Hex(uid + ':' + upin);
      var target = getActiveCredHash(state.config);
      if (uid && upin && hash === target) {
        state.isAdmin = true;
        state.testUserView = false;
        setAdminSession(hash);
        setTestUserViewOn(false);
        bd.remove();
        applyAllControls();
        openAdminPanel();
      } else {
        closeLogin();
      }
    }

    document.getElementById('awCpLoginCancelBtn').onclick = closeLogin;
    document.getElementById('awCpLoginBtn').onclick = verifyCreds;
    idInp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && pinInp) pinInp.focus(); });
    pinInp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') verifyCreds(); });
    bd.addEventListener('click', function (ev) { if (ev.target === bd) closeLogin(); });
  }

  var activeAdminTab = 'content';
  var activeEventBucket = 'liveSessions';
  var editingEventIdx = -1;
  var showEventForm = false;

  function openAdminPanel() {
    if (!state.isAdmin) { openAdminLogin(); return; }
    var existing = document.getElementById('awCpAdminBackdrop');
    if (existing) existing.remove();

    var bd = document.createElement('div');
    bd.id = 'awCpAdminBackdrop';
    bd.className = 'aw-cp-backdrop';
    bd.innerHTML = '' +
      '<div class="aw-cp-panel">' +
        '<div class="aw-cp-panel-head">' +
          '<div>' +
            '<h2>Awraad Admin Panel</h2>' +
            '<div class="aw-cp-panel-sub">Admin Full Access • Control User Visibility &amp; Events</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-shrink:0;">' +
            '<button type="button" class="aw-cp-btn danger small" id="awCpLogoutTopBtn">Logout</button>' +
            '<button type="button" class="aw-cp-btn secondary small" id="awCpCloseAdminBtn">Close</button>' +
          '</div>' +
        '</div>' +
        '<div class="aw-cp-tabs">' +
          '<button type="button" class="aw-cp-tab" data-tab="content">Sections</button>' +
          '<button type="button" class="aw-cp-tab" data-tab="features">App Features</button>' +
          '<button type="button" class="aw-cp-tab" data-tab="events">Events &amp; Urs</button>' +
          '<button type="button" class="aw-cp-tab" data-tab="publish">Sync &amp; Security</button>' +
        '</div>' +
        '<div class="aw-cp-panel-body" id="awCpAdminBody"></div>' +
      '</div>';

    document.body.appendChild(bd);
    setModalOpenFlag(true);

    function closePanel() { bd.remove(); setModalOpenFlag(false); }
    document.getElementById('awCpCloseAdminBtn').onclick = closePanel;
    document.getElementById('awCpLogoutTopBtn').onclick = function () { logoutAdmin(); };
    bd.addEventListener('click', function (ev) { if (ev.target === bd) closePanel(); });

    var tabs = bd.querySelectorAll('.aw-cp-tab');
    for (var i = 0; i < tabs.length; i++) {
      (function (btn) {
        btn.onclick = function () {
          activeAdminTab = btn.getAttribute('data-tab');
          editingEventIdx = -1;
          showEventForm = false;
          renderAdminTab();
        };
      })(tabs[i]);
    }

    renderAdminTab();
  }

  function markConfigChanged() {
    state.config.updatedAt = new Date().toISOString();
    saveStoredConfig(state.config);
    applyAllControls();
  }

  function renderAdminTab() {
    var bd = document.getElementById('awCpAdminBackdrop');
    var body = document.getElementById('awCpAdminBody');
    if (!bd || !body) return;

    var tabs = bd.querySelectorAll('.aw-cp-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === activeAdminTab);
    }

    if (activeAdminTab === 'content') renderMasterToggleTab(body, 'content', 'Sections Visible to Users');
    else if (activeAdminTab === 'features') renderMasterToggleTab(body, 'features', 'App Features Visible to Users');
    else if (activeAdminTab === 'events') renderEventsTab(body);
    else renderPublishTab(body);
  }

  function renderMasterToggleTab(body, group, heading) {
    var html = '<div style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<strong style="color:#F2D384;font-size:13.5px;">' + escapeHtml(heading) + '</strong>' +
      '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="aw-cp-btn small" id="awCpAllOnBtn">All ON</button>' +
        '<button type="button" class="aw-cp-btn secondary small" id="awCpAllOffBtn">All OFF</button>' +
      '</div>' +
    '</div>' +
    '<div class="aw-cp-row-sub-ltr" style="margin-bottom:10px;">' +
      'Admin controls what Users see (Users have NO toggles). Admin sees all complete features automatically unless "Preview User View" is enabled in Sync &amp; Security.' +
    '</div>';

    Object.keys(state.config[group]).forEach(function (k) {
      var it = state.config[group][k];
      html += '' +
        '<div class="aw-cp-row">' +
          '<div class="aw-cp-row-info">' +
            '<div class="aw-cp-row-title">' + escapeHtml(it.label) + '</div>' +
            (it.labelUr ? '<div class="aw-cp-row-ur">' + escapeHtml(it.labelUr) + '</div>' : '') +
          '</div>' +
          '<label class="aw-cp-switch">' +
            '<input type="checkbox" data-adm-master="' + k + '"' + (it.enabled ? ' checked' : '') + '/>' +
            '<span class="aw-cp-slider"></span>' +
          '</label>' +
        '</div>';
    });

    body.innerHTML = html;

    var masters = body.querySelectorAll('input[data-adm-master]');
    for (var i = 0; i < masters.length; i++) {
      (function (inp) {
        inp.onchange = function () {
          var key = inp.getAttribute('data-adm-master');
          state.config[group][key].enabled = !!inp.checked;
          markConfigChanged();
        };
      })(masters[i]);
    }

    document.getElementById('awCpAllOnBtn').onclick = function () {
      Object.keys(state.config[group]).forEach(function (k) {
        if (k === 'oldTheme') return;
        state.config[group][k].enabled = true;
      });
      markConfigChanged();
      renderAdminTab();
    };
    document.getElementById('awCpAllOffBtn').onclick = function () {
      Object.keys(state.config[group]).forEach(function (k) {
        if (k === 'oldTheme') return;
        state.config[group][k].enabled = false;
      });
      markConfigChanged();
      renderAdminTab();
    };
  }

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HIJRI_MONTHS = [
    '1 - Muharram', '2 - Safar', '3 - Rabi-ul-Awwal', '4 - Rabi-us-Sani',
    '5 - Jamadi-ul-Awwal', '6 - Jamadi-us-Sani', '7 - Rajab', '8 - Shaban',
    '9 - Ramadan', '10 - Shawwal', '11 - Zil-Qadah', '12 - Zil-Hijjah'
  ];

  function renderEventsTab(body) {
    var ec = state.config.eventsConfig;
    var list = ec[activeEventBucket] || [];
    var f = state.config.features;

    var html = '' +
      '<div class="aw-cp-row">' +
        '<div class="aw-cp-row-info">' +
          '<div class="aw-cp-row-title">Live Sessions (User Visibility)</div>' +
          '<div class="aw-cp-row-sub-ltr">Show / Hide Live Session button &amp; tab</div>' +
        '</div>' +
        '<label class="aw-cp-switch">' +
          '<input type="checkbox" id="awCpEvLiveChk"' + (f.liveSessions.enabled ? ' checked' : '') + '/>' +
          '<span class="aw-cp-slider"></span>' +
        '</label>' +
      '</div>' +
      '<div class="aw-cp-row">' +
        '<div class="aw-cp-row-info">' +
          '<div class="aw-cp-row-title">Events &amp; Hijri Calendar (User Visibility)</div>' +
          '<div class="aw-cp-row-sub-ltr">Show / Hide Upcoming Events &amp; Hijri Grid</div>' +
        '</div>' +
        '<label class="aw-cp-switch">' +
          '<input type="checkbox" id="awCpEvCalChk"' + (f.eventsCalendar.enabled ? ' checked' : '') + '/>' +
          '<span class="aw-cp-slider"></span>' +
        '</label>' +
      '</div>' +
      '<div class="aw-cp-row">' +
        '<div class="aw-cp-row-info">' +
          '<div class="aw-cp-row-title">Urs &amp; Urs Alerts (User Visibility)</div>' +
          '<div class="aw-cp-row-sub-ltr">Show / Hide Urs tab, Today Urs Banner &amp; Alerts</div>' +
        '</div>' +
        '<label class="aw-cp-switch">' +
          '<input type="checkbox" id="awCpEvUrsChk"' + (f.ursAlerts.enabled ? ' checked' : '') + '/>' +
          '<span class="aw-cp-slider"></span>' +
        '</label>' +
      '</div>' +
      '<div class="aw-cp-row" style="margin-bottom:10px;">' +
        '<div class="aw-cp-row-info">' +
          '<div class="aw-cp-row-title">Auto-Load Mashaykheen Urs from Shajara</div>' +
          '<div class="aw-cp-row-sub-ltr">autoLoadShajaraUrs</div>' +
        '</div>' +
        '<label class="aw-cp-switch">' +
          '<input type="checkbox" id="awCpAutoUrsChk"' + (ec.autoLoadShajaraUrs !== false ? ' checked' : '') + '/>' +
          '<span class="aw-cp-slider"></span>' +
        '</label>' +
      '</div>' +

      '<div class="aw-cp-bucket-grid">' +
        '<button type="button" class="aw-cp-btn small' + (activeEventBucket === 'liveSessions' ? '' : ' secondary') + '" data-eb="liveSessions">Live Sessions (' + (ec.liveSessions || []).length + ')</button>' +
        '<button type="button" class="aw-cp-btn small' + (activeEventBucket === 'events' ? '' : ' secondary') + '" data-eb="events">Regular Events (' + (ec.events || []).length + ')</button>' +
        '<button type="button" class="aw-cp-btn small' + (activeEventBucket === 'monthlyHijriEvents' ? '' : ' secondary') + '" data-eb="monthlyHijriEvents">Monthly Hijri (' + (ec.monthlyHijriEvents || []).length + ')</button>' +
        '<button type="button" class="aw-cp-btn small' + (activeEventBucket === 'hijriEvents' ? '' : ' secondary') + '" data-eb="hijriEvents">Urs / Hijri (' + (ec.hijriEvents || []).length + ')</button>' +
      '</div>';

    var cur = editingEventIdx >= 0 && list[editingEventIdx] ? list[editingEventIdx] : null;
    if (!showEventForm && !cur) {
      html += '<div style="margin-bottom:10px;">' +
        '<button type="button" class="aw-cp-btn" id="awCpOpenAddEvBtn" style="width:100%;">+ Create New Record (' + activeEventBucket + ')</button>' +
      '</div>';
    } else {
      html += '<div class="aw-cp-form-box">';
      html += '<strong style="color:#F2D384;font-size:13px;display:block;margin-bottom:8px;">' +
        (cur ? 'Update Record' : 'Create New Record') + ' (' + activeEventBucket + ')</strong>';

      html += '<label class="aw-cp-label">Title (English)</label>' +
        '<input id="evTitle" class="aw-cp-input" value="' + escapeHtml(cur ? cur.title : '') + '" placeholder="Event / Session / Urs Title"/>';
      html += '<label class="aw-cp-label">Title (Urdu — Optional)</label>' +
        '<input id="evTitleUr" class="aw-cp-input" value="' + escapeHtml(cur ? cur.titleUr : '') + '" placeholder="اردو عنوان"/>';

      if (activeEventBucket === 'liveSessions' || activeEventBucket === 'events') {
        html += '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Day of Week</label><select id="evDay" class="aw-cp-select">' +
            DAYS.map(function (d, i) {
              return '<option value="' + i + '"' + ((cur ? Number(cur.dayOfWeek) : 0) === i ? ' selected' : '') + '>' + d + '</option>';
            }).join('') +
          '</select></div>' +
          '<div><label class="aw-cp-label">Repeat Every (Weeks)</label>' +
            '<input id="evIntWeeks" type="number" min="1" max="8" class="aw-cp-input" value="' + escapeHtml(cur && cur.intervalWeeks ? cur.intervalWeeks : 1) + '"/>' +
          '</div>' +
        '</div>';

        html += '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Start Hour (0-23)</label>' +
            '<input id="evHour" type="number" min="0" max="23" class="aw-cp-input" value="' + escapeHtml(cur && cur.startHour != null ? cur.startHour : 11) + '"/></div>' +
          '<div><label class="aw-cp-label">Start Minute (0-59)</label>' +
            '<input id="evMin" type="number" min="0" max="59" class="aw-cp-input" value="' + escapeHtml(cur && cur.startMinute != null ? cur.startMinute : 0) + '"/></div>' +
        '</div>';

        html += '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Duration (mins)</label>' +
            '<input id="evDur" type="number" min="15" max="360" class="aw-cp-input" value="' + escapeHtml(cur && cur.durationMinutes ? cur.durationMinutes : 60) + '"/></div>' +
          '<div><label class="aw-cp-label">Custom Time Label</label>' +
            '<input id="evTimeLbl" class="aw-cp-input" value="' + escapeHtml(cur ? cur.customTimeLabel : '') + '" placeholder="e.g. After Maghrib"/></div>' +
        '</div>';

        if (activeEventBucket === 'liveSessions') {
          html += '<div class="aw-cp-grid2">' +
            '<div><label class="aw-cp-label">Host (Optional)</label>' +
              '<input id="evHost" class="aw-cp-input" value="' + escapeHtml(cur ? cur.host : '') + '" placeholder="Conducted by..."/></div>' +
            '<div><label class="aw-cp-label">Session Mode</label>' +
              '<input id="evMode" class="aw-cp-input" value="' + escapeHtml(cur ? cur.sessionMode : '') + '" placeholder="Online [Google Meet]"/></div>' +
          '</div>';
        }

        html += '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Location</label>' +
            '<input id="evLoc" class="aw-cp-input" value="' + escapeHtml(cur ? cur.location : '') + '" placeholder="Online / Khankha"/></div>' +
          '<div><label class="aw-cp-label">Anchor Date</label>' +
            '<input id="evAnchor" class="aw-cp-input" value="' + escapeHtml(cur ? cur.anchorDate : '') + '" placeholder="YYYY-MM-DD"/></div>' +
        '</div>';

        html += '<label class="aw-cp-label">Google Meet / Join URL (Optional)</label>' +
          '<input id="evMeet" class="aw-cp-input" value="' + escapeHtml(cur ? cur.meetUrl : '') + '" placeholder="https://meet.google.com/..."/>';
      } else if (activeEventBucket === 'monthlyHijriEvents') {
        html += '<label class="aw-cp-label">Hijri Day of Month (1-30)</label>' +
          '<input id="evHDay" type="number" min="1" max="30" class="aw-cp-input" value="' + escapeHtml(cur && cur.hijriDay ? cur.hijriDay : 11) + '"/>';
      } else {
        html += '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Hijri Day (1-30)</label>' +
            '<input id="evHDay" type="number" min="1" max="30" class="aw-cp-input" value="' + escapeHtml(cur && cur.hijriDay ? cur.hijriDay : 11) + '"/></div>' +
          '<div><label class="aw-cp-label">Hijri Month</label><select id="evHMonth" class="aw-cp-select">' +
            HIJRI_MONTHS.map(function (m, idx) {
              var mv = idx + 1;
              return '<option value="' + mv + '"' + ((cur ? Number(cur.hijriMonth) : 4) === mv ? ' selected' : '') + '>' + m + '</option>';
            }).join('') +
          '</select></div>' +
        '</div>' +
        '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">Silsila</label>' +
            '<input id="evSilsila" class="aw-cp-input" value="' + escapeHtml(cur ? cur.silsila : '') + '" placeholder="Silsila e Qadriya"/></div>' +
          '<div><label class="aw-cp-label">Location</label>' +
            '<input id="evLoc" class="aw-cp-input" value="' + escapeHtml(cur ? cur.location : '') + '" placeholder="City / Dargah"/></div>' +
        '</div>';
      }

      html += '<label class="aw-cp-label">Description</label>' +
        '<textarea id="evDesc" class="aw-cp-textarea" placeholder="Details...">' + escapeHtml(cur ? cur.description : '') + '</textarea>';

      html += '<div class="aw-cp-actions">' +
        '<button type="button" class="aw-cp-btn" id="awCpSaveEvBtn">' + (cur ? 'Save Changes' : '+ Save Record') + '</button>' +
        '<button type="button" class="aw-cp-btn secondary" id="awCpCancelEditBtn">Cancel</button>' +
      '</div></div>';
    }

    if (list.length === 0) {
      html += '<div class="aw-cp-row-sub-ltr" style="text-align:center;padding:12px;">No records in this category yet.</div>';
    }

    list.forEach(function (ev, idx) {
      var meta = '';
      if (activeEventBucket === 'liveSessions' || activeEventBucket === 'events') {
        meta = (DAYS[Number(ev.dayOfWeek) || 0]) + ' • ' +
          pad2(ev.startHour) + ':' + pad2(ev.startMinute) +
          (ev.customTimeLabel ? ' (' + ev.customTimeLabel + ')' : '') +
          (ev.location ? ' • ' + ev.location : '') +
          (ev.meetUrl ? ' • Meet Link Set' : '');
      } else if (activeEventBucket === 'monthlyHijriEvents') {
        meta = 'Every Hijri Month — Day ' + ev.hijriDay;
      } else {
        meta = 'Hijri ' + ev.hijriDay + '/' + ev.hijriMonth + (ev.silsila ? ' • ' + ev.silsila : '') + (ev.location ? ' • ' + ev.location : '');
      }
      html += '' +
        '<div class="aw-cp-ev-card">' +
          '<div class="aw-cp-ev-card-title">' + escapeHtml(ev.title) + '</div>' +
          (ev.titleUr ? '<div class="aw-cp-row-ur">' + escapeHtml(ev.titleUr) + '</div>' : '') +
          '<div class="aw-cp-ev-card-meta">' + escapeHtml(meta) + '</div>' +
          '<div class="aw-cp-actions">' +
            '<button type="button" class="aw-cp-btn secondary small" data-edit-idx="' + idx + '">Edit</button>' +
            '<button type="button" class="aw-cp-btn danger small" data-del-idx="' + idx + '">Delete</button>' +
          '</div>' +
        '</div>';
    });

    body.innerHTML = html;

    document.getElementById('awCpEvLiveChk').onchange = function (e) {
      state.config.features.liveSessions.enabled = !!e.target.checked;
      markConfigChanged();
    };
    document.getElementById('awCpEvCalChk').onchange = function (e) {
      state.config.features.eventsCalendar.enabled = !!e.target.checked;
      markConfigChanged();
    };
    document.getElementById('awCpEvUrsChk').onchange = function (e) {
      state.config.features.ursAlerts.enabled = !!e.target.checked;
      markConfigChanged();
    };
    document.getElementById('awCpAutoUrsChk').onchange = function (e) {
      state.config.eventsConfig.autoLoadShajaraUrs = !!e.target.checked;
      markConfigChanged();
    };

    var ebBtns = body.querySelectorAll('button[data-eb]');
    for (var i = 0; i < ebBtns.length; i++) {
      (function (b) {
        b.onclick = function () {
          activeEventBucket = b.getAttribute('data-eb');
          editingEventIdx = -1;
          showEventForm = false;
          renderAdminTab();
        };
      })(ebBtns[i]);
    }

    var openAddBtn = document.getElementById('awCpOpenAddEvBtn');
    if (openAddBtn) {
      openAddBtn.onclick = function () {
        editingEventIdx = -1;
        showEventForm = true;
        renderAdminTab();
      };
    }

    var cancelBtn = document.getElementById('awCpCancelEditBtn');
    if (cancelBtn) {
      cancelBtn.onclick = function () {
        editingEventIdx = -1;
        showEventForm = false;
        renderAdminTab();
      };
    }

    var saveBtn = document.getElementById('awCpSaveEvBtn');
    if (saveBtn) {
      saveBtn.onclick = function () {
        var title = (document.getElementById('evTitle').value || '').trim();
        if (!title) return;
        var id = (cur && cur.id) ? cur.id : (activeEventBucket + '-' + Date.now());
        var obj = {
          id: id,
          title: title,
          titleUr: (document.getElementById('evTitleUr').value || '').trim(),
          description: (document.getElementById('evDesc').value || '').trim()
        };
        if (activeEventBucket === 'liveSessions' || activeEventBucket === 'events') {
          obj.isRecurringWeekly = true;
          obj.intervalWeeks = Math.max(1, parseInt(document.getElementById('evIntWeeks').value, 10) || 1);
          obj.dayOfWeek = parseInt(document.getElementById('evDay').value, 10) || 0;
          obj.startHour = Math.min(23, Math.max(0, parseInt(document.getElementById('evHour').value, 10) || 0));
          obj.startMinute = Math.min(59, Math.max(0, parseInt(document.getElementById('evMin').value, 10) || 0));
          obj.durationMinutes = Math.max(15, parseInt(document.getElementById('evDur').value, 10) || 60);
          obj.location = (document.getElementById('evLoc').value || '').trim();
          obj.meetUrl = (document.getElementById('evMeet').value || '').trim();
          obj.timezoneLabel = 'IST';
          obj.customStartISO = '';
          var tl = (document.getElementById('evTimeLbl').value || '').trim();
          if (tl) obj.customTimeLabel = tl;
          var anc = (document.getElementById('evAnchor').value || '').trim();
          if (anc) obj.anchorDate = anc;
          if (activeEventBucket === 'liveSessions') {
            obj.host = (document.getElementById('evHost').value || '').trim();
            obj.sessionMode = (document.getElementById('evMode').value || '').trim();
            obj.showEndTime = !tl;
          }
        } else if (activeEventBucket === 'monthlyHijriEvents') {
          obj.hijriDay = Math.min(30, Math.max(1, parseInt(document.getElementById('evHDay').value, 10) || 11));
        } else {
          obj.type = 'urs';
          obj.hijriDay = Math.min(30, Math.max(1, parseInt(document.getElementById('evHDay').value, 10) || 1));
          obj.hijriMonth = Math.min(12, Math.max(1, parseInt(document.getElementById('evHMonth').value, 10) || 1));
          obj.silsila = (document.getElementById('evSilsila').value || '').trim();
          obj.location = (document.getElementById('evLoc').value || '').trim();
        }

        if (!Array.isArray(state.config.eventsConfig[activeEventBucket])) {
          state.config.eventsConfig[activeEventBucket] = [];
        }
        if (editingEventIdx >= 0) {
          state.config.eventsConfig[activeEventBucket][editingEventIdx] = obj;
        } else {
          state.config.eventsConfig[activeEventBucket].push(obj);
        }
        editingEventIdx = -1;
        showEventForm = false;
        markConfigChanged();
        renderAdminTab();
      };
    }

    var editBtns = body.querySelectorAll('button[data-edit-idx]');
    for (var m = 0; m < editBtns.length; m++) {
      (function (b) {
        b.onclick = function () {
          editingEventIdx = parseInt(b.getAttribute('data-edit-idx'), 10);
          showEventForm = true;
          renderAdminTab();
          body.scrollTop = 0;
        };
      })(editBtns[m]);
    }

    var delBtns = body.querySelectorAll('button[data-del-idx]');
    for (var n = 0; n < delBtns.length; n++) {
      (function (b) {
        b.onclick = function () {
          var idx = parseInt(b.getAttribute('data-del-idx'), 10);
          state.config.eventsConfig[activeEventBucket].splice(idx, 1);
          editingEventIdx = -1;
          showEventForm = false;
          markConfigChanged();
          renderAdminTab();
        };
      })(delBtns[n]);
    }
  }

  function renderPublishTab(body) {
    var savedPat = '';
    try { savedPat = localStorage.getItem(STORAGE_GH_TOKEN_KEY) || ''; } catch (_) {}

    body.innerHTML = '' +
      '<div class="aw-cp-row">' +
        '<div class="aw-cp-row-info">' +
          '<div class="aw-cp-row-title">Preview User View (Test Mode)</div>' +
          '<div class="aw-cp-row-sub-ltr">OFF = Admin sees ALL features • ON = Preview exact User View</div>' +
        '</div>' +
        '<label class="aw-cp-switch">' +
          '<input type="checkbox" id="awCpTestUserViewChk"' + (state.testUserView ? ' checked' : '') + '/>' +
          '<span class="aw-cp-slider"></span>' +
        '</label>' +
      '</div>' +

      '<div class="aw-cp-form-box">' +
        '<strong style="color:#F2D384;font-size:13px;display:block;margin-bottom:8px;">1-Tap Live Publish (No .AAB Rebuild Needed)</strong>' +
        '<label class="aw-cp-label">Live Remote Sync URL (GitHub Pages)</label>' +
        '<input id="cpSyncUrl" class="aw-cp-input" value="' + escapeHtml(state.config.remoteSyncUrl || '') + '"/>' +
        '<div class="aw-cp-grid2">' +
          '<div><label class="aw-cp-label">GitHub Repo (owner/repo)</label>' +
            '<input id="cpGhRepo" class="aw-cp-input" value="' + escapeHtml(state.config.githubRepo || '') + '"/></div>' +
          '<div><label class="aw-cp-label">Target Branch</label>' +
            '<input id="cpGhBranch" class="aw-cp-input" value="' + escapeHtml(state.config.githubBranch || 'gh-pages') + '"/></div>' +
        '</div>' +
        '<label class="aw-cp-label">GitHub Token (Saved ONLY on Your Phone)</label>' +
        '<input id="cpGhToken" type="password" class="aw-cp-input" value="' + escapeHtml(savedPat) + '" placeholder="ghp_... (optional, for 1-tap live publish)"/>' +
        '<div class="aw-cp-actions">' +
          '<button type="button" class="aw-cp-btn" id="cpPublishLiveBtn">Publish Live to Users</button>' +
          '<button type="button" class="aw-cp-btn secondary" id="cpPullNowBtn">Fetch Live Config</button>' +
        '</div>' +
        '<div id="cpPublishStatus" class="aw-cp-status"></div>' +
      '</div>' +

      '<div class="aw-cp-form-box">' +
        '<strong style="color:#F2D384;font-size:13px;display:block;margin-bottom:8px;">Backup / Export / Import JSON</strong>' +
        '<div class="aw-cp-actions">' +
          '<button type="button" class="aw-cp-btn secondary" id="cpExportJsonBtn">Download JSON</button>' +
          '<button type="button" class="aw-cp-btn secondary" id="cpCopyJsonBtn">Copy JSON</button>' +
          '<label class="aw-cp-btn secondary" style="cursor:pointer;">Import JSON<input id="cpImportFile" type="file" accept=".json,application/json" style="display:none;"/></label>' +
        '</div>' +
      '</div>' +

      '<div class="aw-cp-form-box">' +
        '<strong style="color:#F2D384;font-size:13px;display:block;margin-bottom:8px;">Change Admin Credentials (ID + PIN/Password)</strong>' +
        '<label class="aw-cp-label">New Admin ID</label>' +
        '<input id="cpNewAdminId" type="text" autocapitalize="none" class="aw-cp-input" placeholder="e.g. admin"/>' +
        '<div class="aw-cp-grid2">' +
          '<input id="cpNewPin1" type="password" class="aw-cp-input" placeholder="New PIN / Password"/>' +
          '<input id="cpNewPin2" type="password" class="aw-cp-input" placeholder="Confirm PIN / Password"/>' +
        '</div>' +
        '<div class="aw-cp-actions">' +
          '<button type="button" class="aw-cp-btn secondary" id="cpChangeCredsBtn">Update Credentials</button>' +
          '<button type="button" class="aw-cp-btn danger" id="cpResetDefaultsBtn">Reset All Defaults</button>' +
        '</div>' +
      '</div>';

    var statusEl = document.getElementById('cpPublishStatus');
    function showStatus(msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.classList.add('show');
    }

    document.getElementById('awCpTestUserViewChk').onchange = function (e) {
      state.testUserView = !!e.target.checked;
      setTestUserViewOn(state.testUserView);
      applyAllControls();
    };

    document.getElementById('cpPullNowBtn').onclick = function () {
      state.config.remoteSyncUrl = (document.getElementById('cpSyncUrl').value || '').trim();
      saveStoredConfig(state.config);
      showStatus('Fetching latest app-control.json...');
      syncRemoteConfig(function (msg) { showStatus(msg); });
    };

    document.getElementById('cpPublishLiveBtn').onclick = function () {
      state.config.remoteSyncUrl = (document.getElementById('cpSyncUrl').value || '').trim();
      state.config.githubRepo = (document.getElementById('cpGhRepo').value || '').trim();
      state.config.githubBranch = (document.getElementById('cpGhBranch').value || 'gh-pages').trim();
      var token = (document.getElementById('cpGhToken').value || '').trim();
      try { localStorage.setItem(STORAGE_GH_TOKEN_KEY, token); } catch (_) {}

      if (!token || !state.config.githubRepo) {
        showStatus('Enter GitHub Repo & Token first (or use Download JSON).');
        return;
      }

      markConfigChanged();
      var path = state.config.githubPath || 'app-control.json';
      var apiUrl = 'https://api.github.com/repos/' + state.config.githubRepo + '/contents/' + path;
      var headers = {
        'Authorization': 'Bearer ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };
      showStatus('Publishing app-control.json to ' + state.config.githubBranch + '...');

      fetch(apiUrl + '?ref=' + encodeURIComponent(state.config.githubBranch), { headers: headers })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (meta) {
          var jsonStr = JSON.stringify(state.config, null, 2);
          var b64 = btoa(unescape(encodeURIComponent(jsonStr)));
          var payload = {
            message: 'Update app-control.json via Awraad Admin Panel (' + state.config.updatedAt + ')',
            content: b64,
            branch: state.config.githubBranch
          };
          if (meta && meta.sha) payload.sha = meta.sha;
          return fetch(apiUrl, { method: 'PUT', headers: headers, body: JSON.stringify(payload) });
        })
        .then(function (r) {
          if (!r.ok) return r.json().then(function (e) { throw new Error(e.message || ('HTTP ' + r.status)); });
          showStatus('Published LIVE! All Play Store & PWA users will auto-sync within ~30 seconds.');
        })
        .catch(function (err) {
          showStatus('Publish failed: ' + (err && err.message ? err.message : 'Check token/repo/internet'));
        });
    };

    document.getElementById('cpExportJsonBtn').onclick = function () {
      var blob = new Blob([JSON.stringify(state.config, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'app-control.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      showStatus('Downloaded app-control.json.');
    };

    document.getElementById('cpCopyJsonBtn').onclick = function () {
      var txt = JSON.stringify(state.config, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showStatus('Copied JSON to clipboard.'); });
      } else {
        showStatus('Clipboard unavailable — use Download JSON.');
      }
    };

    document.getElementById('cpImportFile').onchange = function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || '{}'));
          state.config = mergeConfig(DEFAULT_CONFIG, parsed);
          markConfigChanged();
          showStatus('Imported app-control.json successfully.');
        } catch (_) {
          showStatus('Invalid JSON file.');
        }
      };
      reader.readAsText(file);
    };

    document.getElementById('cpChangeCredsBtn').onclick = function () {
      var nid = (document.getElementById('cpNewAdminId').value || '').trim().toLowerCase();
      var p1 = (document.getElementById('cpNewPin1').value || '').trim();
      var p2 = (document.getElementById('cpNewPin2').value || '').trim();
      if (nid.length < 3 || p1.length < 4 || p1 !== p2) {
        showStatus('Admin ID (min 3 chars) and matching PIN/Password (min 4 chars) required.');
        return;
      }
      var newHash = sha256Hex(nid + ':' + p1);
      state.config.security.adminCredSha256 = newHash;
      setAdminSession(newHash);
      markConfigChanged();
      document.getElementById('cpNewAdminId').value = '';
      document.getElementById('cpNewPin1').value = '';
      document.getElementById('cpNewPin2').value = '';
      showStatus('Admin Credentials updated! Tap Publish Live to sync across devices.');
    };

    document.getElementById('cpResetDefaultsBtn').onclick = function () {
      state.config = clone(DEFAULT_CONFIG);
      state.testUserView = false;
      setTestUserViewOn(false);
      setAdminSession(getActiveCredHash(state.config));
      saveStoredConfig(state.config);
      applyAllControls();
      showStatus('Reset all switches & events to defaults.');
    };
  }

  var obsTimer = null;
  function onDomReady() {
    applyAllControls();
    bindLogoTriggers();

    setTimeout(applyAllControls, 250);
    setTimeout(applyAllControls, 900);

    document.addEventListener('click', function (ev) {
      var evBtn = ev.target && ev.target.closest ? ev.target.closest('#openEventsCalendarBtn, [data-rail-trigger="openEventsCalendarBtn"]') : null;
      if (evBtn) setTimeout(syncEventsModalTabs, 120);
      var setBtn = ev.target && ev.target.closest ? ev.target.closest('#openSettingsBtn, [data-rail-trigger="openSettingsBtn"]') : null;
      if (setBtn) setTimeout(applyTajweedControlState, 120);
    }, true);

    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function () {
        if (obsTimer) return;
        obsTimer = setTimeout(function () {
          obsTimer = null;
          bindLogoTriggers();
          applyOldThemeState();
          applyTajweedControlState();
          syncShajaraAwraadPresentation();
          syncEventsModalTabs();
        }, 220);
      });
      obs.observe(document.body, { childList: true, subtree: false });
    }

    setTimeout(function () { syncRemoteConfig(); }, 950);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady);
  } else {
    onDomReady();
  }
  /* AWRAAD_CP_SCROLL_FIX_V31 */
  (function () {
    function allowPanelScroll(ev) {
      if (ev.target && ev.target.closest && ev.target.closest('#awCpAdminBody')) {
        ev.stopImmediatePropagation();
      }
    }
    window.addEventListener('touchmove', allowPanelScroll, { capture: true, passive: true });
    window.addEventListener('wheel', allowPanelScroll, { capture: true, passive: true });
    var origSetFlag = setModalOpenFlag;
    setModalOpenFlag = function (open) {
      origSetFlag(open);
      if (open) {
        var dr = document.getElementById('awraadSideDrawer');
        if (dr && (dr.classList.contains('open') || dr.classList.contains('show') || dr.classList.contains('active'))) {
          var cb = document.getElementById('closeDrawerBtn');
          if (cb) { try { cb.click(); } catch (_) {} }
        }
      }
    };
  })();
  /* AWRAAD_MODAL_ZINDEX_CLOSE_FIX_V32 */
  (function () {
    var DRAWER_CLOSE_TRIGGERS = '#openPrayerTimesBtn, #drawerPrayerDetailsLine, #openSettingsBtn, #openEventsCalendarBtn, #openLiveSessionBtn, #openBookmarksBtn, #openQuickSearchDrawerBtn, #openTasbeehBtn';
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest(DRAWER_CLOSE_TRIGGERS)) {
        if (typeof window.awraadCloseDrawer === 'function') {
          try { window.awraadCloseDrawer(); } catch (_) {}
        }
      }
      var closeBtn = t.closest('#closePrayerTimesBtn, #closeSettingsBtn, #closeEventsModalBtn');
      if (closeBtn) {
        var modal = closeBtn.closest('#prayerTimesModal, #settingsModal, #eventsModal');
        if (modal) {
          modal.classList.remove('show');
          if (typeof window.awraadSyncScrollLock === 'function') {
            try { window.awraadSyncScrollLock(); } catch (_) {}
          }
        }
      }
    }, true);
  })();
})();

