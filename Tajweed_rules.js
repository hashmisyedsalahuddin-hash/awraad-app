// =========================================================
// PART 0. CRISP INLINE SVG ICON LIBRARY (0 KB BINARY OVERHEAD)
// =========================================================
(function() {
    function svg(paths, cls) {
        return '<svg class="svg-ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + paths + '</svg>';
    }
    window.AWRAAD_SVG = {
        menu: svg('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>'),
        search: svg('<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
        star: svg('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'),
        starSm: svg('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', 'svg-ic-sm'),
        moon: svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
        sun: svg('<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'),
        sunLow: svg('<circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="21"/><line x1="3" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="21" y2="12"/>', 'svg-ic-sm'),
        home: svg('<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>'),
        scroll: svg('<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>'),
        book: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
        video: svg('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>'),
        videoSm: svg('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>', 'svg-ic-sm'),
        calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'),
        calendarSm: svg('<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>', 'svg-ic-sm'),
        beads: svg('<circle cx="12" cy="5" r="2"/><circle cx="18" cy="8.5" r="2"/><circle cx="18" cy="15.5" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="6" cy="15.5" r="2"/><circle cx="6" cy="8.5" r="2"/>'),
        mosque: svg('<path d="M12 3c2.5 2.2 4 4.2 4 6.5V21H8V9.5C8 7.2 9.5 5.2 12 3z"/><path d="M4 21v-8a2 2 0 0 1 4 0v8"/><path d="M16 21v-8a2 2 0 0 1 4 0v8"/><line x1="2" y1="21" x2="22" y2="21"/>'),
        settings: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
        autoscroll: svg('<polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/>'),
        close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
        chevronDown: svg('<polyline points="6 9 12 15 18 9"/>', 'svg-ic-sm'),
        play: svg('<polygon points="6 4 20 12 6 20 6 4"/>', 'svg-ic-fill'),
        pause: svg('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>', 'svg-ic-fill'),
        up: svg('<polyline points="18 15 12 9 6 15"/>'),
        copySm: svg('<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>', 'svg-ic-sm'),
        bellSm: svg('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>', 'svg-ic-sm'),
        clockSm: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', 'svg-ic-sm'),
        pinSm: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', 'svg-ic-sm'),
        scrollSm: svg('<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>', 'svg-ic-sm'),
        refreshSm: svg('<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>', 'svg-ic-sm'),
        trashSm: svg('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>', 'svg-ic-sm'),
        bookmarkPlus: svg('<path class="bm-ribbon" d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><line class="bm-plus" x1="12" y1="7" x2="12" y2="13"/><line class="bm-plus" x1="9" y1="10" x2="15" y2="10"/>')
    };
})();

// =========================================================
// PART 1. IMMEDIATE EARLY THEME SYNC (ZERO-FLASH FALLBACK)
// =========================================================
(function() {
    try {
        var root = document.documentElement;
        var body = document.body;
        var isDark = localStorage.getItem('theme') === 'dark';
        var savedBg = localStorage.getItem('app_custom_bg');
        var savedText = localStorage.getItem('app_custom_text');
        var savedArabicSize = localStorage.getItem('app_arabic_font_size') || localStorage.getItem('app_font_size');
        var savedUrduSize = localStorage.getItem('app_urdu_font_size');
        var savedLineHeight = localStorage.getItem('app_line_height');
        var tajweedOff = localStorage.getItem('app_tajweed_colors') === 'false';

        if (isDark) {
            root.classList.add('dark-mode');
            if (body) body.classList.add('dark-mode');
        }
        if (tajweedOff) {
            root.classList.add('tajweed-colors-off');
            if (body) body.classList.add('tajweed-colors-off');
        }

        if (savedBg && /^#[0-9a-fA-F]{6}$/.test(savedBg)) {
            var r = parseInt(savedBg.substring(1, 3), 16);
            var g = parseInt(savedBg.substring(3, 5), 16);
            var b = parseInt(savedBg.substring(5, 7), 16);
            var r1 = r / 255, g1 = g / 255, b1 = b / 255;
            var max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
            var h = 0, s = 0, l = (max + min) / 2;
            if (max !== min) {
                var d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                if (max === r1) h = (g1 - b1) / d + (g1 < b1 ? 6 : 0);
                else if (max === g1) h = (b1 - r1) / d + 2;
                else h = (r1 - g1) / d + 4;
                h *= 60;
            }
            h = Math.round(h); s = Math.round(s * 100); l = Math.round(l * 100);
            var toLin = function(c) { var v = c / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
            var lum = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
            var isDarkBg = lum < 0.28;
            var isNeutral = s < 10;

            var t;
            if (!isDarkBg) {
                var cardL = l > 94 ? l - 4 : Math.min(l + 6, 98);
                var navL = Math.max(l - 5, 76);
                var borderL = Math.max(l - 34, 28);
                t = {
                    text: isNeutral ? '#111111' : 'hsl(' + h + ',' + Math.min(s, 45) + '%,14%)',
                    cardBg: isNeutral ? 'hsl(0,0%,' + cardL + '%)' : 'hsl(' + h + ',' + Math.min(s, 42) + '%,' + cardL + '%)',
                    cardText: isNeutral ? '#1a365d' : 'hsl(' + h + ',' + Math.min(s, 65) + '%,18%)',
                    cardSubtext: isNeutral ? '#555555' : 'hsl(' + h + ',' + Math.min(s, 38) + '%,34%)',
                    cardHoverBg: isNeutral ? '#1a365d' : 'hsl(' + h + ',' + Math.min(s + 10, 68) + '%,30%)',
                    cardHoverText: '#ffffff',
                    border: isNeutral ? '#F2D384' : 'hsl(' + h + ',' + Math.min(s + 10, 65) + '%,' + borderL + '%)',
                    ruledBorder: isNeutral ? 'rgba(120,130,145,0.45)' : 'hsla(' + h + ',' + Math.min(s, 45) + '%,' + borderL + '%,0.45)',
                    navBg: isNeutral ? 'hsl(0,0%,' + navL + '%)' : 'hsl(' + h + ',' + Math.min(s, 35) + '%,' + navL + '%)',
                    tableHeadBg: isNeutral ? '#1a365d' : 'hsl(' + h + ',' + Math.min(s + 5, 60) + '%,26%)',
                    tableHeadText: '#ffffff'
                };
            } else {
                var cardL2 = Math.min(l + 9, 34);
                var navL2 = Math.max(l - 4, 8);
                var borderL2 = Math.min(l + 32, 74);
                t = {
                    text: isNeutral ? '#f5f6fa' : 'hsl(' + h + ',' + Math.min(s, 25) + '%,95%)',
                    cardBg: isNeutral ? 'hsl(0,0%,' + cardL2 + '%)' : 'hsl(' + h + ',' + Math.min(s, 38) + '%,' + cardL2 + '%)',
                    cardText: isNeutral ? '#ffffff' : 'hsl(' + h + ',' + Math.min(s, 32) + '%,96%)',
                    cardSubtext: isNeutral ? '#c8ccd4' : 'hsl(' + h + ',' + Math.min(s, 30) + '%,78%)',
                    cardHoverBg: isNeutral ? '#F2D384' : 'hsl(' + h + ',' + Math.min(s + 12, 70) + '%,' + Math.min(l + 26, 68) + '%)',
                    cardHoverText: '#111111',
                    border: isNeutral ? '#F2D384' : 'hsl(' + h + ',' + Math.min(s + 15, 70) + '%,' + borderL2 + '%)',
                    ruledBorder: isNeutral ? 'rgba(220,225,235,0.30)' : 'hsla(' + h + ',' + Math.min(s, 45) + '%,' + borderL2 + '%,0.38)',
                    navBg: isNeutral ? 'hsl(0,0%,' + navL2 + '%)' : 'hsl(' + h + ',' + Math.min(s, 35) + '%,' + navL2 + '%)',
                    tableHeadBg: isNeutral ? '#2d3748' : 'hsl(' + h + ',' + Math.min(s + 8, 55) + '%,' + Math.min(l + 16, 40) + '%)',
                    tableHeadText: '#ffffff'
                };
            }

            root.style.backgroundColor = savedBg;
            root.style.setProperty('--user-bg-color', savedBg);
            root.style.setProperty('--auto-text', t.text);
            root.style.setProperty('--auto-card-bg', t.cardBg);
            root.style.setProperty('--auto-card-text', t.cardText);
            root.style.setProperty('--auto-card-subtext', t.cardSubtext);
            root.style.setProperty('--auto-card-hover-bg', t.cardHoverBg);
            root.style.setProperty('--auto-card-hover-text', t.cardHoverText);
            root.style.setProperty('--auto-border', t.border);
            root.style.setProperty('--auto-ruled-border', t.ruledBorder);
            root.style.setProperty('--auto-nav-bg', t.navBg);
            root.style.setProperty('--auto-table-head-bg', t.tableHeadBg);
            root.style.setProperty('--auto-table-head-text', t.tableHeadText);
            root.classList.add('custom-bg-active');
            root.classList.toggle('custom-bg-dark', isDarkBg);
            if (body) {
                body.classList.add('custom-bg-active');
                body.classList.toggle('custom-bg-dark', isDarkBg);
            }
        } else if (isDark) {
            root.style.backgroundColor = '#121212';
        }

        if (savedText) {
            root.style.setProperty('--user-text-color', savedText);
            root.classList.add('custom-text-active');
            if (body) body.classList.add('custom-text-active');
        }
        if (savedArabicSize) {
            root.style.setProperty('--user-arabic-size', savedArabicSize + 'px');
            root.classList.add('custom-arabic-size-active');
            if (body) body.classList.add('custom-arabic-size-active');
        }
        if (savedUrduSize) {
            root.style.setProperty('--user-urdu-size', savedUrduSize + 'px');
            root.classList.add('custom-urdu-size-active');
            if (body) body.classList.add('custom-urdu-size-active');
        }
        if (savedLineHeight) {
            var lhEarly = parseFloat(savedLineHeight);
            if (!isNaN(lhEarly) && lhEarly >= 1.6 && lhEarly <= 4.5) {
                root.style.setProperty('--user-line-height', String(lhEarly));
                root.style.setProperty('--user-urdu-line-height', String(Math.max(1.75, +(lhEarly * 0.72).toFixed(2))));
                root.classList.add('custom-line-height-active');
                if (body) body.classList.add('custom-line-height-active');
            }
        }

        if (document.head && !document.getElementById('awraad-amiri-font-link')) {
            var amiriLink = document.createElement('link');
            amiriLink.id = 'awraad-amiri-font-link';
            amiriLink.rel = 'stylesheet';
            amiriLink.href = './local-fonts.css';
            document.head.appendChild(amiriLink);
        }
    } catch (e) {}
})();

// =========================================================
// PART 2. GLOBAL SCREEN HEADER (AUTO-INJECT AT VERY TOP)
// =========================================================
(function() {
    function injectScreenHeader() {
        if (document.querySelector('.screen-header')) return; 

        const headerDiv = document.createElement('div');
        headerDiv.className = 'screen-header';
        headerDiv.innerHTML = `
            <div class="screen-header-title">أَوْرَادُ الْعَلَوِيَّةِ</div>
            <div class="bismillah-header">بِسْمِ <span class="allah-name">اللّٰهِ</span> الرَّحْمٰنِ الرَّحِيْمِ</div>
        `;

        const continuousInner = document.querySelector('.continuous-inner');
        if (continuousInner) {
            continuousInner.insertAdjacentElement('afterbegin', headerDiv); 
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectScreenHeader);
    } else {
        injectScreenHeader();
    }
})();

// =========================================================
// PART 3. DAILY MALFOOZAT LOGIC
// =========================================================
(function() {
    // Yahan maine aapka naya malfooz sahi tags aur quotes ke sath add kar diya hai
    const malfoozatList = [
        {
            id: 1,
            text: "<span class=\"allah-name\">اللہ</span> کی مدد لینے والے کا <span class=\"allah-name\">اللہ</span> خاص طور پر مددگار بن جاتا ہے۔ <span class=\"malfooz-ayat\">﴿وَكَانَ حَقًّا عَلَيْنَا نَصْرُ الْمُؤْمِنِيْنَ﴾</span> <span class=\"malfooz-note\">(الروم : 47)</span>"
        },
        {
            id: 2,
            text: "<span class=\"allah-name\">اللہ</span> کے سہارے رہنے والے پر <span class=\"allah-name\">اللہ</span> سہارا بن جاتا ہے۔"
        },
        {
            id: 3,
            text: "مومن اپنے تعلق کو <span class=\"allah-name\">اللہ</span> سے قوی کرتا ہے تو اس بندے کے ساتھ <span class=\"allah-name\">اللہ</span> کا فضل خصوصی ہو جاتا ہے۔"
        },
        {
            id: 4,
            text: "جو <span class=\"allah-name\">اللہ</span> سے ڈرتے ہیں پر ہیز گاری اختیار کرتے ہیں، انہی کے لئے قرآن ہدایت ہے <span class=\"malfooz-ayat\">﴿هُدًى لِّلْمُتَّقِيْنَ﴾</span> <span class=\"malfooz-note\">(البقرة:02)</span>"
        },
        {
            id: 6,
            text: "یہ قرآن انہی لوگوں کے لئے ہدایت ہے ، جو غیب پر ایمان رکھتے ہیں، <span class=\"allah-name\">اللہ</span> کی ذات پر یقین رکھتےہیں، بغیر دیکھے تب کے عذاب پر ایمان رکھتے ہیں، میدان حشر میں جمع ہونے پر یقین رکھتےہیں، <span class=\"allah-name\">اللہ</span> کے سامنے حساب دینے پر یقین رکھتے ہیں، جنت پر ، دوزخ پر، پل صراط پر یقین رکھتے ہیں۔"
        },
        {
            id: 7,
            text: "جو غیب پر ایمان رکھتے ہیں ، وہی لوگ قرآن سے فائدہ اٹھاتے ہیں، اور جن کو قرآن نے فائدہ دیا انہی کے لئے جنت ہے۔"
        },
        {
            id: 8,
            text: "للہیت ہمارے اندر ہونا چاہئے <span class=\"malfooz-ayat\">مُخْلِصِيْنَ لَهُ الدِّيْنَ</span>"
        },
        {
            id: 9,
            text: "دوسروں کو دکھانے کے لئے نیکیاں کرنا منافقین کی علامت ہے۔ جو ایسا کرتا ہے اس کی ساری نیکیاں برباد ہو جاتی ہیں۔"
        },
        {
            id: 10,
            text: "ہر مشکل میں پہلے <span class=\"allah-name\">اللہ</span> کو پکارنا چاہئے۔ غیر کی مدد کی طرف دیکھنا بھی نہیں چاہئے۔"
        },
        {
            id: 11,
            text: "کسی بندے کی مدد و نصرت اس کے ایمان کے حساب سے ہوتی ہے۔"
        },
        {
            id: 12,
            text: "ہر مشکل میں <span class=\"allah-name\">اللہ</span> کو پکارنا ، <span class=\"allah-name\">اللہ</span> سے مدد مانگنا، پھر <span class=\"allah-name\">اللہ</span> کی مدد کو محسوس کرنا چاہئے، اس سے <span class=\"allah-name\">اللہ</span> پر بھروسہ ہونے لگتا ہے۔"
        },
        {
            id: 13,
            text: "ہر نعمت <span class=\"allah-name\">اللہ</span> کی ہے ۔ اگر کوئی یہ احساس رکھے تو اس کو <span class=\"allah-name\">اللہ</span> سے بڑھ کر کوئی محبوب نہیں ہو سکتا ہے۔"
        },
        {
            id: 14,
            text: "جو <span class=\"allah-name\">اللہ</span> کا علم ہے وہی تمہارا نظریہ وہی تمہاری نظر بن جانا چاہئے۔ تمہیں زیادہ محنت نہیں کرنی ہے، بس تمہارے باطن کے احساس کو بدلنا ہے۔"
        },
        {
            id: 15,
            text: "علم کی نظر سے دیکھنے کو بصیرت کہتے ہیں۔ علم کی نظر سے دیکھنا گویا دل کی آنکھ ہے۔"
        },
        {
            id: 16,
            text: "قرآن میں ذکر علی الدوام کی اہمیت اتنی بیان کی گئی ہے تو اس کے حصول کا طریقہ بھی بتادیا گیا ہے۔ <span class=\"malfooz-ayat\">﴿الرَّحْمٰنُ فَاسْئَلْ بِهٖ خَبِيْرًا﴾</span> <span class=\"malfooz-note\">(الفرقان : ۵۹) (رحمن کے بارے میں کسی با خبر سے پوچھو )</span>"
        },
        {
            id: 17,
            text: "عارف جب قرآن پڑھتا ہے تو اس پر ایمانی خوشیاں طاری ہوتی ہیں، <span class=\"allah-name\">اللہ</span> کرے ہم سب کے دلوں پر بھی ان خوشیوں کا نزول ہو۔"
        },
        {
            id: 18,
            text: "کلمہ طیبہ پڑھنے سے دل میں سکون راحت اور ٹھنڈک طاری ہوتی ہے۔"
        },
        {
            id: 19,
            text: "<span class=\"allah-name\">اللہ</span> کے علم کا کمال ہے کہ چیز دیکھنے سے پہلے دیکھے بغیر، اس چیز کو جانتا ہے اور <span class=\"allah-name\">اللہ</span> ہی بالذات عالم ہے۔"
        },
        {
            id: 20,
            text: "<span class=\"allah-name\">اللہ</span> تعالیٰ کا شکر ہے کہ اس نے ہم کو علم صحیح کی دولت سے سرفراز فرمایا۔ اب اس علم صحیح کو عمل میں لاکر خوب باطن کو پاک کرو۔"
        },
        {
            id: 21,
            text: "<span class=\"allah-name\">اللہ</span> تعالیٰ سے دعا ہے کہ جو کچھ تو نے علم صحیح عطا کیا ہے ، اس علم کو محل یقین پر بٹھا ۔ واسطہ <span class=\"prophet-name\">محمد</span> ﷺ کا۔"
        },
        {
            id: 22,
            text: "حقدار کو حق دینا انصاف کہلاتا ہے۔"
        },
        {
            id: 23,
            text: "سالکین کا مقصد پہلے سے ہی متعین ہے کہ وہ <span class=\"allah-name\">اللہ</span> والے بننا ۔"
        },
        {
            id: 24,
            text: "ہم سالکین کا کام ہی یہی ہے کفر، شرک، نفاق، ارتداد سے ظاہر کے ساتھ باطن کو بھی پاک کرے۔"
        },
        {
            id: 25,
            text: "باطن سے شرک جتنا دور ہو گا اتنی ہی قربت حق ملے گی ۔"
        },
        {
            id: 26,
            text: "شرک گندگی ہے اور <span class=\"allah-name\">اللہ</span> گندگی کو پسند نہیں کرتا۔"
        },
        {
            id: 27,
            text: "گندے قلب میں <span class=\"allah-name\">اللہ</span> کی تجلی نہیں ہوتی ۔"
        },
        {
            id: 28,
            text: "مخلوق کی نفی کرنے والے ملحدین کہلاتے ہیں اور یہ کفر ہے۔"
        },
        {
            id: 29,
            text: "ہم کسی درجے میں بھی مخلوق کی نفی نہیں کر سکتے ۔"
        },
        {
            id: 30,
            text: "راہ توحید کے عمل میں ہمیشہ مصروف و مگن رہنا۔"
        },
        {
            id: 31,
            text: "شرک و نفاق کی گندگیوں کو دور کرنے کے لئے توحید پر عمل پیرا ہونا ضروری ہے۔"
        },
        {
            id: 32,
            text: "سلوک میں کاہلی و نادانی کی سزا درجات سے محرومی ہے۔"
        },
        {
            id: 28,
            text: "عزت کسے کہتے ہیں؟ مصداق کیا ہے۔۔؟ کچھ ہونے کا نام عزت ہے۔ نہ ہونے کا نام ذلت ہے۔ <span class=\"malfooz-ayat\">﴿يَآ أَيُّهَا الَّذِيْنَ اٰمَنُوْٓا أَنْتُمُ الْفُقَرَآءُ إِلَى اللّٰهِ﴾</span> <span class=\"malfooz-note\">(القرآن)</span>"
        },
        {
            id: 29,
            text: "ہمیشہ کے لئے کوئی چیز ہونا ہی حقیقی عزت ہے۔"
        },
        {
            id: 30,
            text: "مَالِكُ الْمُلْكِ اگر تم کو ائے میرے پیارے کہے تو یہ کتنی بڑی عزت ہے۔۔؟ مفت میں <span class=\"allah-name\">اللہ</span> تعالی یہ نعمتیں سرفراز کر رہا ہے اس کی قدر کرو۔"
        },
        {
            id: 31,
            text: "<span class=\"allah-name\">اللہ</span> ایسا داتا ایسا جواد ہے بن مانگے ، بے پوچھے ہی دیتا چلا جاتا ہے، نوازتا چلا جاتا ہے۔"
        },
        {
            id: 32,
            text: "بے قوتی ، بے ثبوتی، بے وجودی ذلت ہے اور اس کا احساس کرنا عبادت ہے۔"
        },
        {
            id: 33,
            text: "تڑپ کر جو دعا مانگی جاتی ہے فوراً قبول ہوتی ہے۔"
        },
        {
            id: 34,
            text: "دعا کی قبولیت کی کیا شرائط ہیں۔۔؟<br>۱. استحضار (یعنی جس سے مانگ رہے ہیں اس کو اپنے پاس، اپنے سامنے پانا)<br>۲. اضطرار (تڑپ)<br>۳. واسطہ (وسیلہ)"
        },
        {
            id: 35,
            text: "اشرف علی تھانوی کہتے ہیں ، اگر مرید دعا میں پیر کا واسطہ دیتا ہے تو اس نے حق میں کبریت احمر سے ( یعنی فوراً قبول ہوتی ہے )"
        },
        {
            id: 36,
            text: "جب تم <span class=\"allah-name\">اللہ</span> کی پسند کو اہمیت نہیں دو گے تو <span class=\"allah-name\">اللہ</span> تمہاری پسند اور دعا کو کیوں اہمیت دے گا ۔ ؟"
        },
        {
            id: 37,
            text: "<span class=\"allah-name\">اللہ</span> ہر آن ہم کو زندگی و حیات سے مالا مال کر رہا ہے۔ اس لئے حضور اکرم ﷺ ہم کو یہ دعا سکھائے: <span class=\"malfooz-ayat\">اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَآ أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ</span>"
        },
        {
            id: 38,
            text: "خود سے گذر و حق کو پاؤ۔"
        },
        {
            id: 39,
            text: "کمالات الہی کو پانے میں خود کو گم کرو۔"
        },
        {
            id: 40,
            text: "اپنے آپ کو خود کرنے والے کے احساس سے آزاد کرو کہ سب کچھ <span class=\"allah-name\">اللہ</span> سے ہے، تب قرب نصیب ہوگا ۔"
        },
        {
            id: 41,
            text: "جو ظاہر ہے اس کو پاؤ ۔ <span class=\"malfooz-ayat\">﴿هُوَ الظَّاهِرُ﴾</span>"
        },
        {
            id: 42,
            text: "ہر چیز <span class=\"allah-name\">اللہ</span> کی ہے ہماری نہیں ہے بولنے میں ہمارا کیا جاتا ہے۔<br><span class=\"poetry-lines\">میرا مجھ میں کچھ بھی ناہی ، جو کچھ ہے سو تیرا<br>تیرا تجھ کو سونپا تو کیا جاتا ہے میرا</span>"
        },
        {
            id: 43,
            text: "مخلوق میں جو بھی خوبی ہے وہ مخلوق کی اپنی نہیں بلکہ <span class=\"allah-name\">اللہ</span> عطا کرتا ہے۔"
        },
        {
            id: 44,
            text: "<span class=\"allah-name\">اللہ</span> جیسا ہے ویسا ہی پانا ، یہ طریقت میں <span class=\"allah-name\">اللہ</span> کا ہوتا ہے۔ <span class=\"malfooz-ayat\">اٰمَنْتُ بِاللّٰهِ كَمَا هُوَ بِأَسْمَآئِهٖ وَصِفَاتِهٖ</span>"
        },
        {
            id: 45,
            text: "<span class=\"allah-name\">اللہ</span> ہی کائنات میں نافع وضار ہے جتنا سمجھ پائیں گے، اتنا ہی ایمان مضبوط ہوگا۔"
        },
        {
            id: 46,
            text: "ہمارے ساتھ آگے کیا ہونے والا ہے ہم کیا کہہ سکتے ہیں ( یعنی <span class=\"allah-name\">اللہ</span> ہی کو غیب کا علم ہے )"
        },
        {
            id: 47,
            text: "<span class=\"allah-name\">اللہ</span> سے محبت و خوف کا دعوی کرنے والا، تنہائیوں میں اپنے اعمال کو اور قبر کو یاد کر کے روتا ہے۔"
        },
        {
            id: 48,
            text: "تقابل کر کے دیکھو وہ کون ہے جو تم کو <span class=\"allah-name\">اللہ</span> سے بڑھ کر محبت کرتا ہے؟"
        },
        {
            id: 49,
            text: "ایک ماں کو جیسا اپنی اولاد کے بارے میں احساس ہے اس سے ستر (70) گنا بڑھ کر <span class=\"allah-name\">اللہ</span> کو اپنے بندوں کا خیال ہے۔"
        },
        {
            id: 50,
            text: "حضور ﷺ بھی اپنی امت سے شدید محبت کرتے ہیں۔ ایک مرتبہ حضور جنگل میں جا کر پھوٹ پھوٹ کر رونے لگے، <span class=\"allah-name\">اللہ</span> تعالیٰ جبریل علیہ السلام کو بھیجے کہ پوچھو میرے حبیب کیوں رو رہے ہیں؟ حضور ﷺ جبریل کو فرمائے کہ میری امت۔"
        },
        {
            id: 51,
            text: "<span class=\"allah-name\">اللہ</span> تعالیٰ صاف سنا دیے <span class=\"malfooz-ayat\">﴿اَللّٰهُ وَلِيُّ الَّذِيْنَ اٰمَنُوْا﴾</span> (<span class=\"allah-name\">اللہ</span> ایمان والوں کا دوست ہے) اس کی علامت کیا ہے؟ <span class=\"malfooz-ayat\">﴿يُخْرِجُهُمْ مِّنَ الظُّلُمَاتِ إِلَى النُّوْرِ﴾</span> (وہ ان کو (مومنوں) کو اندھیروں سے نور کی طرف لاتا ہے) یعنی اگر برائی سے اچھائی کی طرف لوٹ رہے ہیں تو بڑی اچھی بات ہے۔"
        },
        {
            id: 52,
            text: "حضور ﷺ صاف انداز میں بتا دیے <span class=\"malfooz-ayat\">اَنْتَ مَعَ مَنْ أَحْبَبْتَ</span> (قیامت کے دن) تم ان ہی کے ساتھ ہو گے جس سے تم محبت کرتے ہو۔"
        },
        {
            id: 53,
            text: "تم سو جاتے ہو <span class=\"allah-name\">اللہ</span> تمہاری حفاظت کرتا ہے۔"
        },
        {
            id: 54,
            text: "<span class=\"allah-name\">اللہ</span> ایسے طریقے سے ہماری حفاظت کرتا ہے ہم کو احساس تک نہیں ہوتا ۔"
        },
        {
            id: 55,
            text: "<span class=\"allah-name\">اللہ</span> ہمیں چلا رہا ہے، کھلا رہا پلا رہا ہے، ہماری ہر حاجت پوری کر رہا ہے۔"
        },
        {
            id: 56,
            text: "<span class=\"allah-name\">اللہ</span> یہ جانتا ہے کہ میرے سوا اس بندے کا کوئی نہیں ہے کون ہے جو میرے سوا اس کی حاجات پوری کرے۔۔؟ تو یہ <span class=\"allah-name\">اللہ</span> کی محبت ہے۔"
        },
        {
            id: 57,
            text: "اپنے باطن کو خود سے خالی اتنا کرو کہ حق کے کمالات کا مکمل ظہور ہو جائے۔"
        },
        {
            id: 58,
            text: "تمام کمالات <span class=\"allah-name\">اللہ</span> کے ہیں مخلوق کا کچھ بھی نہیں۔ یہ جو ہم اپنے سمجھ رہے ہیں ، یہ جھوٹ ہے، تو جھوٹ سے توبہ کرو۔"
        },
        {
            id: 59,
            text: "یہ ہمارا جسم پنجرہ ہے اسے کبھی بھی خالی کرنا ہے۔ اب ہم اس پنجرے کو سنوارنے میں پوری توانائیاں صرف کر رہے ہیں۔ مگر باطن کے تعلق سے غافل ہیں۔"
        },
        {
            id: 60,
            text: "یہ ساری کائنات <span class=\"allah-name\">اللہ</span> کے اسماء وصفات کی آئینہ ہے۔"
        },
        {
            id: 61,
            text: "<span class=\"allah-name\">اللہ</span> نے ہمارے جسم میں روح پھونکا تو تمام اعضاء و جوارح کام کرنا شروع کر دیئے۔"
        },
        {
            id: 62,
            text: "روح نہیں تو بات کرنا ، چلنا ، دیکھنا وغیرہ کچھ بھی نہیں ہوتا تو اصلیت ہماری مردہ پن ہے۔"
        },
        {
            id: 63,
            text: "اپنے آپ کو مردہ بولنے سے یا سمجھنے سے کتراتے کیوں ہو۔۔؟"
        },
        {
            id: 64,
            text: "سرکار دو جہاں ﷺ ارذل العمری (بڑھاپے) سے <span class=\"allah-name\">اللہ</span> کی پناہ مانگتے تھے۔"
        },
        {
            id: 65,
            text: "<span class=\"allah-name\">اللہ</span> والے ہمیشہ موت کے لئے تیار رہتے ہیں، توبہ واستغفار کرتے ، <span class=\"allah-name\">اللہ</span> کی محبت میں غرق رہتے ہیں۔"
        },
        {
            id: 66,
            text: "عزت اچھائیوں کی ہوتی ہے ، کمالات کی ہوتی ہے، تو سارے کمالات رکھنے والا <span class=\"allah-name\">اللہ</span> ہے، اس لئے ساری تعریفیں اس کے لئے ہیں۔"
        },
        {
            id: 67,
            text: "اپنی ہر حاجت اور ہر معاملہ کو <span class=\"allah-name\">اللہ</span> کے سپرد کرنا چاہئے ۔ <span class=\"malfooz-ayat\">وَاعْتَصِمُوْا بِاللّٰهِ</span>"
        },
        {
            id: 68,
            text: "سرکار دو عالم ﷺ اپنے ہر امتی کو ہدایت پر دیکھنا پسند فرماتے ہیں۔"
        },
        {
            id: 69,
            text: "حشر میں ہر کوئی آپ ﷺ کی شان دیکھ کر رشک کرے گا ۔ واہ واہ کیا شان ہے !!"
        },
        {
            id: 70,
            text: "میدان حشر وہ۔۔ جہاں سرکار اپنی پوری شان کے ساتھ جلوہ گر ہوں گے۔"
        },
        {
            id: 71,
            text: "صحابہ کرام سرکار کی صحبت میں ایمان سیکھتے تھے۔"
        },
        {
            id: 72,
            text: "مومن کس کو کہتے ہیں؟ جس کا تعلق <span class=\"allah-name\">اللہ</span> سے درست ہو (وہ مومن ہے)۔"
        },
        {
            id: 73,
            text: "مومن <span class=\"allah-name\">اللہ</span> پر جیسا اعتماد کرتا ہے، <span class=\"allah-name\">اللہ</span> ویسی ہی شان کے ساتھ مدد کرتا ہے۔"
        },
        {
            id: 74,
            text: "ہم کو اپنے جیب پر جتنا بھروسہ ہے، <span class=\"allah-name\">اللہ</span> پر اتنا بھروسہ نہیں ہے، الا ماشاء <span class=\"allah-name\">اللہ</span>"
        },
        {
            id: 75,
            text: "یکسو ہو جاؤ ، <span class=\"allah-name\">اللہ</span> کے ساتھ حنیف ہو جاؤ۔"
        },
        {
            id: 76,
            text: "کوئی (شخص) صادقین کی صحبت میں بیٹھ کر ایمان سیکھتا ہے تو ایمان میں ترقی ہونے لگتی ہے۔"
        },
        {
            id: 77,
            text: "ایسے پر بھروسہ کرو جسے موت نہیں ۔ <span class=\"malfooz-ayat\">فَتَوَكَّلْ عَلَى الْحَيِّ الَّذِيْ لَا يَمُوْتُ</span>"
        },
        {
            id: 78,
            text: "ایمان کی نعمت (ثمرات) یہاں دنیا میں ہم کو ملے تو آخرت میں بھی یقیناً ملے گی۔"
        },
        {
            id: 79,
            text: "ہم کو ایمان سیکھنے کی ضرورت ہے (ایمان تحقیقی کی ضرورت ہے) کلمہ طیبہ سیکھنے کی ضرورت ہے۔"
        },
        {
            id: 80,
            text: "کلمہ لَآ إِلٰهَ إِلَّا <span class=\"allah-name\">اللّٰهُ</span> کے اندر علم ہے، جس کو <span class=\"allah-name\">اللہ</span> سکھنے کا حکم دیتا ہے، <span class=\"malfooz-ayat\">﴿فَاعْلَمْ أَنَّهٗ لَآ إِلٰهَ إِلَّا اللّٰهُ﴾</span> (القرآن)"
        },
        {
            id: 81,
            text: "مشرک مصیبت یا حاجت کے وقت مخلوق سے مدد مانگتا ہے، ظاہر نظر آنے والی طاقت کے سامنے جھک جاتا ہے اور مومن <span class=\"allah-name\">اللہ</span> کا دامن تھامتا ہے۔"
        },
        {
            id: 82,
            text: "<span class=\"allah-name\">اللہ</span> سے اپنے معاملات کو اتنا استوار کرو کہ چھوٹی چھوٹی ضرورتیں بھی تم کو <span class=\"allah-name\">اللہ</span> سے ملتی ہوئی محسوس کر سکو۔"
        },
        {
            id: 83,
            text: "<span class=\"allah-name\">اللہ</span> زمین و آسمان کا نور ہے۔ <span class=\"malfooz-ayat\">﴿اَللّٰهُ نُوْرُ السَّمٰوَاتِ وَالْأَرْضِ﴾</span> (القرآن) تو نور کیا ہے۔؟ سمجھو۔۔!!"
        },
        {
            id: 84,
            text: "خود کو چھپا کر سب کو ظاہر کرتا ہے۔ حق تعالیٰ اگر خود کو دکھانا ہوتا تو پھر کوئی دوسرا نہیں ہوتا۔"
        },
        {
            id: 85,
            text: "کسی بھی مخلوق کو ہم <span class=\"allah-name\">اللہ</span> نہیں کہہ سکتے مخلوق مخلوق ہے، <span class=\"allah-name\">اللہ</span> <span class=\"allah-name\">اللہ</span> ہے۔"
        },
        {
            id: 86,
            text: "<span class=\"allah-name\">اللہ</span> فرماتا ہے اے آدم کی اولاد میں نے ہر شئے تیرے لئے پیدا کی ہے اور مجھے پیدا کیا ہے میرے لئے ۔ <span class=\"malfooz-ayat\">يَابْنَ آدَمَ خَلَقْتُ كُلَّ أَشْيَاءَ لِأَجَلِكَ وَخَلَقْتُكَ لِأَجَلِيْ</span>"
        },
        {
            id: 87,
            text: "جہاں جہاں مخلوق ہے، وہاں وہاں حق تعالیٰ ہونے کا پتہ دے رہے ہیں، <span class=\"malfooz-ayat\">﴿هُوَ الْأَوَّلُ وَالْاٰخِرُ وَالظَّاهِرُ وَالْبَاطِنُ﴾</span> (القرآن) ترجمہ : وہی اول وہی آخر وہی ظاہر و ہی باطن ۔"
        },
        {
            id: 88,
            text: "حضور ﷺ بھی فرماتے ہیں: <span class=\"malfooz-ayat\">اَللّٰهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، اَللّٰهُمَّ أَنْتَ الْاٰخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ ، اَللّٰهُمَّ أَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ ، اَللّٰهُمَّ الْبَاطِنُ فَلَيْسَ دُوْنَكَ شَيْءٌ</span><br>ترجمہ : یا <span class=\"allah-name\">اللہ</span> تو ہی اول ہے پس تجھ سے پہلے کوئی نہیں، یا <span class=\"allah-name\">اللہ</span> تو ہی آخر ہے پس تیرے بعد کوئی نہیں، یا <span class=\"allah-name\">اللہ</span> تو ہی ظاہر ہے پس تیرے اوپر کوئی نہیں، یا <span class=\"allah-name\">اللہ</span> تو ہی آخر (باطن) ہے پس تیرے بعد (نیچے) کوئی نہیں۔"
        },
        {
            id: 89,
            text: "علم ایک سمندر ہے اور علم جب کھلے گا تو باتیں سمجھ میں آتی جائے گی۔"
        },
        {
            id: 90,
            text: "تم کو تمہاری اصلیت جاننے میں کیا برائی ہے۔۔؟ تمہاری اصلیت کیا ہے۔۔؟ تم خود سے کچھ نہیں ہو۔"
        },
        {
            id: 91,
            text: "ہرا رنگ نفسِ مطمئنہ کی علامت ہے یا اشارہ ہے۔"
        },
        {
            id: 92,
            text: "جو <span class=\"allah-name\">اللہ</span> سے مطمئن رہنے کا عادی ہو وہی ہرا رنگ والا ہے۔ وہی قادری ہوا۔ اب چاہے ہری ٹوپی ،شملا ، پہنو نہ پہنو۔۔۔ وہی قادری ہوا۔ <span class=\"malfooz-ayat\">﴿صِبْغَةَ اللّٰهِ وَمَنْ أَحْسَنُ مِنَ اللّٰهِ صِبْغَةً﴾</span> (ترجمہ: <span class=\"allah-name\">اللہ</span> کا رنگ اور <span class=\"allah-name\">اللہ</span> کے رنگ سے حسیں و بہتر کون ہے) (القرآن)"
        },
        {
            id: 93,
            text: "عارف جس کی نگاہوں سے شفا ملتی ہے، وہ جن نگاہوں سے حق تعالیٰ کو دیکھتا ہے۔"
        },
        {
            id: 94,
            text: "یا الہی میں مگن رہو، یہ کیفیت دادا سرکار حضور غوث اعظم کے باطن کی ہے۔"
        },
        {
            id: 95,
            text: "اولیاء <span class=\"allah-name\">اللہ</span> کے پاس فنا فی الشیخ اور تصور شیخ کی بڑی اہمیت ہے۔"
        },
        {
            id: 96,
            text: "نفس امارہ کی پسندیدہ غذا ذکر الہی نہیں ہے، ہاں نفس مطمئنہ کی ہے۔"
        },
        {
            id: 97,
            text: "یہ دنیا ہے یہاں اسباب سے سب ہوتا ہے۔"
        },
        {
            id: 98,
            text: "مجاہدہ کرے تو ہدایت ہے <span class=\"malfooz-ayat\">﴿وَالَّذِيْنَ جَاهَدُوْا فِيْنَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾</span> (ترجمہ: اور وہ لوگ جو ہم میں مجاہدہ کرتے ہیں ہم ضرور بہ ضرور ہدایت کے راستے کھول دیتے ہیں ) ۔ مجاہدہ نہیں تو کچھ بھی نہیں۔"
        },
        {
            id: 99,
            text: "ہدایت کا مرکز <span class=\"prophet-name\">محمد</span> ﷺ ہیں۔"
        },
        {
            id: 100,
            text: "اپنے قلب کی حفاظت کرو。"
        },
        {
            id: 101,
            text: "کسی مومن کا دل مت دکھاؤ کیونکہ مومن کا قلب <span class=\"allah-name\">اللہ</span> کا عرش ہوتا ہے۔"
        },
        {
            id: 102,
            text: "ہم آپس میں گفتگو کرتے ہیں تو شیطان اور نفس تاک میں رہتے ہیں کہ کچھ نہ کچھ زبان سے ایسا لفظ نکلے کہ آپس میں اختلافات ہو جائیں۔"
        },
        {
            id: 103,
            text: "مردہ دلوں کو زندہ کرنا یہ حضور غوث اعظم رضی <span class=\"allah-name\">اللہ</span> عنہ کی کرامت ہے۔"
        },
        {
            id: 104,
            text: "حقیقی کرامت مردے زندہ ہونا نہیں ہے بلکہ دل زندہ ہونا ہے۔"
        },
        {
            id: 105,
            text: "ذکر دوام کی توفیق بھی <span class=\"allah-name\">اللہ</span> تعالی اس کو دیتا ہے جو اطاعت الہی میں ہمہ تن مصروف رہتا ہے، توبہ واستغفار اس کا شیوہ ہو جاتا ہے۔"
        },
        {
            id: 106,
            text: "ہر عمل میں اخلاص برقرار رکھو، بغیر اخلاص کے کوئی عمل قابل قبول نہیں۔"
        },
        {
            id: 107,
            text: "عذاب قبر برحق ہے جو قیامت تک جاری رہتا ہے۔"
        },
        {
            id: 108,
            text: "نیک اعمال والے بندے کی قبر میں جنت کی کھڑکی کھول دی جاتی ہے۔ بد اعمال والے بندے کی قبر میں دوزخ کی کھڑکی کھول دی جاتی ہے۔ یہ سب عالم برزخ میں ہوتا ہے۔"
        },
        {
            id: 109,
            text: "عرش کے اوپر سے تحت الثریٰ تک عوالم کو تین حصوں میں تقسیم کیا گیا ہے۔"
        },
        {
            id: 110,
            text: "عارف کا ایک مرتبہ کلمہ پڑھنا، زاہد عمر بھر کلمہ پڑھنے پر بھی برابری نہیں کر سکتا۔"
        },
        {
            id: 111,
            text: "کلمہ طیبہ کے ذکر میں مفہوم کو مد نظر رکھنا ضروری ہے۔ بغیر سمجھے بوجھے عمل کرنے سے صحیح فائدہ حاصل نہیں ہوتا ۔"
        },
        {
            id: 112,
            text: "گھٹلیوں کو کون پھاڑتا ہے۔؟ گھٹلیوں کو پھاڑ کر نرم کونپل باہر نکالنے والا مولا کیا تمہیں چھپر پھاڑ کر نہیں دے سکتا ۔ ۔ ؟ <span class=\"malfooz-ayat\">﴿فَالِقُ الْحَبِّ وَالنَّوٰى﴾</span> (القرآن)"
        },
        {
            id: 113,
            text: "تم کاروبار کرتے ہو کاروبار میں برکت دینے والا <span class=\"allah-name\">اللہ</span> ہے۔"
        },
        {
            id: 114,
            text: "ہم دکان کرتے ہیں ، خود سے کہاں سے کرتے ہیں۔۔؟ <span class=\"allah-name\">اللہ</span> کے کرانے سے کرتے ہیں۔"
        },
        {
            id: 115,
            text: "دھان ، پانی ، ہواؤں کی صورتوں میں <span class=\"allah-name\">اللہ</span> ہی فائدہ دیتا ہے۔"
        },
        {
            id: 116,
            text: "<span class=\"allah-name\">اللہ</span> کے طالب کو <span class=\"allah-name\">اللہ</span> ملنا چاہئے ۔"
        },
        {
            id: 117,
            text: "<span class=\"allah-name\">اللہ</span> جو دیتا ہے کون دے سکتا ہے۔"
        },
        {
            id: 118,
            text: "کرامتوں کے طلبگار نہیں رہنا بلکہ طلب حق میں رہنا چاہیئے۔"
        },
        {
            id: 119,
            text: "<span class=\"allah-name\">اللہ</span> کا رکھنے والا اگر غیر کا طالب ہو تو اس سے زیادہ ذلیل اور کون ہو سکتا ہے۔"
        },
        {
            id: 120,
            text: "کسی بھی ذریعے سے <span class=\"allah-name\">اللہ</span> جو دیتا ہے اس پر راضی رہنا چاہیئے ۔"
        },
        {
            id: 121,
            text: "تم ذکر کرتے ہو تو دیکھنے والوں کی نظر میں تم کاروبار کرنے والے ہو، نوکری کرنے والے ہو، اسباب کو استعمال کر رہے ہو لیکن تم اندر سے <span class=\"allah-name\">اللہ</span> والے ہو۔"
        },
        {
            id: 122,
            text: "سبب کے طور پر کسی مخلوق کو استعمال کر رہے ہو تو وہ برا نہیں ہے ، بلکہ عین شریعت ہے۔ اسباب چاہے کتنے بھی ہوں دینے والا صرف <span class=\"allah-name\">اللہ</span> ہے۔"
        },
        {
            id: 123,
            text: "انسان کے اندر زمین ، پہاڑ ، دریا ، جماد و نبات سب ہے گویا ایک عالم اصغر ہے۔ اس میں مکہ اور مدینہ بھی ہے۔"
        },
        {
            id: 124,
            text: "متبرک راتوں میں جاگنا اس لئے ہے کہ <span class=\"allah-name\">اللہ</span> کو راضی کیا جائے ۔"
        },
        {
            id: 125,
            text: "بندہ اگر چاہتا ہے تو اہل ایمان کی صحبت میں رہ کر ایمان کے ایک ایک درجے پر ترقی کر سکتا ہے۔"
        },
        {
            id: 126,
            text: "بندے کو کم از کم ایسا درجہ تو حاصل ہو کہ اسے یہ احساس ہو جائے کہ میرے لئے صرف اور صرف <span class=\"allah-name\">اللہ</span> کافی ہے، مجھے کسی کی ضرورت نہیں۔"
        },
        {
            id: 127,
            text: "اگر مگر ہمارے اندر سے ختم ہو کر یہ کیفیت حاصل ہو کہ <span class=\"allah-name\">اللہ</span> میرے لئے کافی ہے۔ <span class=\"malfooz-ayat\">حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيْلُ</span>"
        },
        {
            id: 128,
            text: "ہر دم آخرت کی فکر کرو。"
        },
        {
            id: 129,
            text: "جو لوگوں سے اچھے اخلاق سے پیش آتا ہے اسے اجر ملتا ہے۔ میٹھی گفتگو کرنے سے بھی اجر ملتا ہے۔"
        },
        {
            id: 130,
            text: "آخرت میں ایک ایک نیکی کو بندہ تڑپ جائے گا۔"
        },
        {
            id: 131,
            text: "یوں تو عام طور پر لوگ <span class=\"allah-name\">اللہ</span> سے اس لئے نہیں ڈرتے کہ <span class=\"allah-name\">اللہ</span> نظر نہیں آرہا ہے۔ <span class=\"allah-name\">اللہ</span> کی ذات سے ڈرنا مومن کی زندگی کا ایک حصہ ہونا چاہئے ۔"
        },
        {
            id: 132,
            text: "جو متقی نہیں اس کو سوائے نقصان کے کچھ بھی نہیں ۔"
        },
        {
            id: 133,
            text: "کائنات کی حرکت <span class=\"allah-name\">اللہ</span> کے حرکت دینے سے ہے۔"
        },
        {
            id: 134,
            text: "ہماری زندگی کا ہر ہر پہلو اسی کے کرم سے ہے۔"
        },
        {
            id: 135,
            text: "ہمارے گناہ اسقدر ہیں کہ ہم کو اٹھا کر اس کی رحمت سے دور پھینک دیں۔ <span class=\"malfooz-ayat\">أَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ</span>"
        },
        {
            id: 136,
            text: "<span class=\"allah-name\">اللہ</span> اگر ہم سے ناراض ہوگا تو کیا ہوگا۔۔؟ اس کے محبوبین کے گروہ سے ہم نکل جائیں گے۔"
        },
        {
            id: 137,
            text: "<span class=\"allah-name\">اللہ</span> کی حفاظت کے دائرے میں ہیں ہم، اس لئے کوئی چیز ہمیں نقصان نہیں پہنچارہی ہے۔"
        },
        {
            id: 138,
            text: "سچی توبہ اور گناہوں سے بخشے جانے کی یہ علامت ہے کہ اس (بندے) کے دل میں گناہوں سے نفرت پیدا ہوتی ہے۔"
        },
        {
            id: 139,
            text: "ہم لوگ غفلت میں ہیں ، سستی کر رہے ہیں، عذاب الہی اس کو کہتے ہیں۔"
        },
        {
            id: 140,
            text: "عذاب الہی سے بچنے کے لئے <span class=\"allah-name\">اللہ</span> کی خشیت، <span class=\"allah-name\">اللہ</span> کا ڈر ہونا چاہئے ۔"
        },
        {
            id: 141,
            text: "جو دنیا میں ڈر والی زندگی بسر کیا وہ آخرت میں سکون میں رہے گا اور جو دنیا میں بے ڈرے بسر کرے وہ آخرت میں خسارے میں رہے گا۔"
        },
        {
            id: 142,
            text: "<span class=\"allah-name\">اللہ</span> والوں کے حالات کو دیکھنا اور پھر اپنا محاسبہ کرنا۔"
        },
        {
            id: 143,
            text: "<span class=\"allah-name\">اللہ</span> تعالی امت <span class=\"prophet-name\">محمدیہ</span> ﷺ کو بخشنے کے جو انتظامات کئے ہیں ، ان میں شب برات ، شب قدر، جمعہ کی شب اور ہر شب کا آخری وقت وغیرہ ہیں۔ اس کی قدر کرنا چاہئے۔"
        },
        {
            id: 144,
            text: "لوگ جاگتے ہوئے ہوٹلوں میں وقت ضائع کرتے ہیں، اس سے کیا فائدہ ؟ اس سے بہتر ہے سوجائیں۔"
        },
        {
            id: 145,
            text: "جاگنے سے مراد جاگ کر عبادت کرنا ہے۔"
        },
        {
            id: 146,
            text: "بندے کے کسی کام کا <span class=\"allah-name\">اللہ</span> ذمہ دار نہیں <span class=\"malfooz-ayat\">﴿لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ﴾</span>"
        },
        {
            id: 147,
            text: "اس کم مدت چھوٹی دنیا کی چھوٹی خواہش کی خاطر آخرت کو برباد مت کرو۔"
        },
        {
            id: 148,
            text: "کوشش کرنا کہ ہم <span class=\"allah-name\">اللہ</span> کے ان پسندیدہ بندوں میں شامل رہیں جن کے اندر ہمیشہ ذکر وفکر جاری وساری رہتا ہے۔"
        },
        {
            id: 149,
            text: "<span class=\"allah-name\">اللہ</span> کی معیت کا احساس ملائکہ کو بھی نہیں ہے۔ یہ <span class=\"allah-name\">اللہ</span> کی مہربانی ہے کہ انسان میں یہ احساس کی کیفیت رکھی ہے۔"
        },
        {
            id: 150,
            text: "توحید ہمارا سلوک ہے، توحید بندے کا مقام ہے اور بندے کی شان ہے۔"
        },
        {
            id: 151,
            text: "توحید یعنی <span class=\"allah-name\">اللہ</span> کو ایک ماننا۔ وحدہ سے توحید ہے۔ ایک قرار دینا، ایک کے ساتھ رہو جانا، یہ بندے کی شان ہے۔"
        },
        {
            id: 152,
            text: "سب میں رہ کر سب سے الگ تھلگ رہنا، جب بھی بلاوا (موت) آئے لبیک کہنا۔ (یعنی اس طرح موت اور آخرت کے لئے تیار رہنا چاہئے)"
        },
        {
            id: 153,
            text: "ہم اہل طریق ہیں، پوری زندگی شریعت و طریقت پر چلنا چاہئے۔"
        },
        {
            id: 154,
            text: "<span class=\"allah-name\">اللہ</span> کسی کو دے کر سنبھالتا ہے کسی کو نہ دے کر سنبھالتا ہے، یہ <span class=\"allah-name\">اللہ</span> کی مشیتیں ہیں۔"
        },
        {
            id: 155,
            text: "ہم اہل باطن ہیں ، <span class=\"allah-name\">اللہ</span> والوں کے ساتھ ہیں۔ جس طرح اہل شرع کی ذمہ داریاں ہیں ہم پر اس کے علاوہ باطن کی بھی ذمہ داریاں ہیں۔"
        },
        {
            id: 156,
            text: "ہمیشہ اپنے باطن کو توحید ذکر وفکر میں مصروف رکھنا چاہئے ۔"
        },
        {
            id: 157,
            text: "جتنی شغل کی بساوٹ آئے گی اتنا ہی باطنی بیماریوں سے چھٹکارا ملے گا۔"
        },
        {
            id: 158,
            text: "<span class=\"allah-name\">اللہ</span> سے <span class=\"allah-name\">اللہ</span> کو مانگو، یہی سب سے بڑی دعا ہے۔"
        },
        {
            id: 159,
            text: "خدا کو پاؤ، اپنے میں (انفس میں) پا کر خدا کے بندے رہو، اس کے سچے بندے بنو، خدا تو وہ ہے جو ازل سے موجود ہے۔"
        },
        {
            id: 160,
            text: "مخلوق تو خود بھکاری (محتاج) ہے اس سے کیا مانگتے ہو۔ جو داتا ہے، کسی سے لیتا نہیں ہے، اس سے مانگو۔"
        },
        {
            id: 161,
            text: "جسم کا قبلہ کعبہ ہے اور قلب کا قبلہ <span class=\"allah-name\">اللہ</span> ہے، جسم کو کعبے کی طرف اور قلب کو حق تعالیٰ کی طرف کرنا چاہیئے ۔"
        },
        {
            id: 162,
            text: "جسم کعبے کی طرف اور قلب بازاروں میں، گھر میں کہیں اور ہے تو ایسی نماز پڑھنا مسخرہ پن ہے۔"
        },
        {
            id: 163,
            text: "تکبر انسان کو پورا ڈبو دیتا ہے۔"
        },
        {
            id: 164,
            text: "کسی بندے کے اس دنیا سے جانے سے کام نہیں رکتا، نظام <span class=\"allah-name\">اللہ</span> کا ہے۔"
        },
        {
            id: 165,
            text: "ربوبیت <span class=\"allah-name\">اللہ</span> کی ، فاعل وہ ، رازق وہ، اس لئے صرف <span class=\"allah-name\">اللہ</span> ہی پر بھروسہ کرو۔"
        },
        {
            id: 166,
            text: "<span class=\"allah-name\">اللہ</span> تعالی کی نشانیاں ہمارے ساتھ اس قدر موجود ہیں کہ <span class=\"allah-name\">اللہ</span> تعالیٰ کے ہمارے ساتھ موجود ہونے کا ہمیں یقین دلاتے ہیں۔"
        },
        {
            id: 167,
            text: "<span class=\"allah-name\">اللہ</span> تعالٰی ہماری ہر چھوٹی بڑی ضرورت کو پورا کرتے ہوئے ہمارے ساتھ ہے۔"
        },
        {
            id: 168,
            text: "ہر حرف کی شکل میں سیاہی ظاہر ہے ہم صرف حروف کی شکل میں سیاہی کو چھو سکتے ہیں، اسی طرح ہر صورت میں حق تعالی جلوہ گر ہیں۔"
        },
        {
            id: 169,
            text: "لوگ صورتوں میں اٹک کر رہ جاتے ہیں، اور جو صورت سے گذرا وہ حق کو پالیا۔"
        },
        {
            id: 170,
            text: "صورت کو قائم رکھنے والا کون ہے، یہ وجود کس کا ہے، یہ دیکھو غور کرو۔<br><span class=\"poetry-lines\">آئینہ خانہ بنا عالم صورت بیدم<br>لطف نظاره جاناناں مبارک باشد</span>"
        },
        {
            id: 171,
            text: "سچا مرید وہ ہے جو اپنے شیخ کی صورت میں بھی حق کو پائے۔"
        },
        {
            id: 172,
            text: "اہل <span class=\"allah-name\">اللہ</span> جو دیکھتے ہیں بصیرت سے دیکھتے ہیں، بصیرت سے حق کا مشاہدہ کرتے ہیں۔"
        },
        {
            id: 173,
            text: "<span class=\"malfooz-ayat\">أَنْ تَعْبُدَ اللّٰهَ كَأَنَّكَ تَرَاهُ</span> کے مصداق حق تعالیٰ کے جلوؤں کے شہود کے ساتھ عبادت کرتے ہیں۔"
        },
        {
            id: 174,
            text: "لوگ موت سے ڈرتے ہیں حالانکہ موت بہت پیاری چیز ہے، موت کے ساتھ حق تعالٰی کے وصال سے مالا مال ہونے کا موقع ملتا ہے۔ <span class=\"malfooz-ayat\">اَلْمَوْتُ جِسْرٌ يُوْصِلُ الْحَبِيْبَ إِلَى الْحَبِيْبِ</span> (موت ایک پل ہے جو ایک دوست کو دوسرے دوست سے ملاتا ہے)۔"
        },
        {
            id: 175,
            text: "ہماری اصلیت معدومیت ہے، ہم خود سے کچھ نہیں ۔ بلکہ حق تعالی کی عطا سے سب کچھ ہے۔"
        },
        {
            id: 176,
            text: "اگر ہم <span class=\"allah-name\">اللہ</span> کے ذکر و فکر سے غافل ہیں تو نفس کے ساتھ ہیں۔"
        },
        {
            id: 177,
            text: "اگر <span class=\"allah-name\">اللہ</span> کی مرضیات اور احکام سے غافل ہیں تو شیطان کے ساتھ ہیں۔"
        },
        {
            id: 178,
            text: "اگر گناہوں میں زندگی بسر ہو رہی ہے تو پکے شیطان کے دوست ہیں، سچی توبہ کرنا چاہیے۔"
        },
        {
            id: 179,
            text: "یہ <span class=\"prophet-name\">محمد</span> رسول <span class=\"allah-name\">اللہ</span> ﷺ کا احسان ہے کہ ہم کلمہ پڑھنے والے ہیں۔"
        },
        {
            id: 180,
            text: "کلمہ کا مطلب یہ ہے کہ جو کلمے کو پایا، سمجھا گویا وہ اپنے رب کو پایا، دنیا و آخرت کو پالیا۔"
        },
        {
            id: 181,
            text: "کلمے کے واسطے سے اس کا تعلق اپنے رب سے گہرا ہو جاتا ہے۔"
        },
        {
            id: 182,
            text: "کلمہ کی تعلیم صحیح معنوں میں جو حاصل کرتا ہے اسی آن وہ <span class=\"allah-name\">اللہ</span> والا بن جاتا ہے۔"
        },
        {
            id: 183,
            text: "<span class=\"allah-name\">اللہ</span> والا بنا یہ حضور اکرم ﷺ کا فیضان ہے۔"
        },
        {
            id: 184,
            text: "<span class=\"allah-name\">اللہ</span> تعالی امت کے اولیاء و علماء ربانیین کے ذریعے حضور اکرم ﷺ کے فیضان کو امت میں جاری کئے ہوئے ہیں۔"
        },
        {
            id: 185,
            text: "اولیاء کا فیضان جو ہم کو ملتا ہے دراصل وہ حضور ﷺ کا ہی فیضان ہے۔"
        },
        {
            id: 186,
            text: "پوری کائنات حضور ﷺ کے صدقے سے، حضور ﷺ کے نور سے تخلیق پائی ہے اور <span class=\"allah-name\">اللہ</span> تعالی اس تعلق سے قرآن مجید میں اشارہ فرمائے ہیں <span class=\"malfooz-ayat\">﴿وَمَآ أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِيْنَ﴾</span> (انبياء : 107)"
        },
        {
            id: 187,
            text: "آپ ﷺ <span class=\"allah-name\">اللہ</span> کی جانب سے، <span class=\"allah-name\">اللہ</span> کے بنانے سے کائنات کے لئے رحمت ہیں۔"
        },
        {
            id: 188,
            text: "آپ ﷺ کے ذریعے سے <span class=\"allah-name\">اللہ</span> نے کائنات کو قائم کیا، کائنات میں ہر ایک کو جو کچھ بھی ملتا ہے، تو آپ ﷺ کے وسیلے اور صدقے سے ملتا ہے۔"
        },
        {
            id: 189,
            text: "حضور ﷺ کائنات کی وہ واحد شخصیت ہیں کہ آپ کی حیات طیبہ کا ہر ہر پہلو احادیث و تاریخ میں درج و محفوظ ہیں۔"
        },
        {
            id: 190,
            text: "ہم کو یہ احساس رکھنا چاہئے کہ ہم <span class=\"prophet-name\">محمد</span> رسول <span class=\"allah-name\">اللہ</span> ﷺ کے نور سے ہیں۔ قرآن میں ارشاد ہے <span class=\"malfooz-ayat\">﴿وَاعْلَمُوْٓا أَنَّ فِيْكُمْ رَسُوْلَ اللّٰهِ﴾</span> (الحجرات: 07) (اور جان لو کہ تم میں <span class=\"allah-name\">اللہ</span> کے رسول ہیں)"
        },
        {
            id: 191,
            text: "<span class=\"allah-name\">اللہ</span> تعالیٰ نے آپ ﷺ کو اپنا ہی مظہر بنایا ہے۔ <span class=\"allah-name\">اللہ</span> ظاہر ہے اور حضور اکرم مظہر ہیں۔"
        },
        {
            id: 192,
            text: "جہاں جہاں <span class=\"allah-name\">اللہ</span> ظاہر ہے وہاں وہاں حضور اکرم ﷺ <span class=\"allah-name\">اللہ</span> کے مظہر ہیں جس کو فہم ملا ادراک کر سکتا ہے۔"
        },
        {
            id: 193,
            text: "ایمان سچا رہا، حضور ﷺ سے محبت اور پیروی سچی رہی تو ، قبر میں ہم حضور ﷺ کو پہچان لیں گے۔"
        },
        {
            id: 194,
            text: "اچھی طرح یاد رکھو! قبر برحق ہے، قبر کا عذاب برحق ہے، <span class=\"allah-name\">اللہ</span> کے نافرمان نہ بنو، تو عذاب سے محفوظ رہو گے۔"
        },
        {
            id: 195,
            text: "<span class=\"allah-name\">اللہ</span> کی نافرمانی اس کی بہت بڑی ناشکری ہے، <span class=\"allah-name\">اللہ</span> میٹھی نیند یا تو فجر کی نماز قضاء کر کے بہت بڑی ناشکری کرتے ہو۔"
        },
        {
            id: 196,
            text: "ناشکری والا جانور سانپ ہے، اس لئے ناشکری والا ہر عمل سانپ کی شکل میں قبر میں تم پر مسلط کر دیا جائے گا اسی لئے نمازیں قضاء مت کرو، حق تعالیٰ کی ناشکری مت کرو۔"
        },
        {
            id: 197,
            text: "جانے انجانے میں جو کچھ غلطیاں اور ناشکری ہوئی ہے اس سے سچے دل سے توبہ کرو۔"
        },
        {
            id: 198,
            text: "جھوٹ، غیبت نمیمت ، ماں باپ کی نافرمانی جیسے سارے گناہوں سے توبہ کرو۔"
        },
        {
            id: 199,
            text: "ہر چھوٹے ، بڑے گناہ سے بچو تو قبر جنت کا باغ بن جائے گا ورنہ دوزخ کا گڑھا ہو جائے گی۔"
        },
        {
            id: 200,
            text: "ایمان کو مضبوط اور پختہ بنانے کے لئے ، (<span class=\"allah-name\">اللہ</span> و رسول کی معرفت) پہچان والوں کے ساتھ رہنا چاہئے ۔"
        },
        {
            id: 201,
            text: "اپنے پیروں کی صحبت اختیار کرنی چاہئے تا کہ <span class=\"allah-name\">اللہ</span> رسول کی پہچان ملے ۔ اور <span class=\"allah-name\">اللہ</span> کے پسندیدہ بندے بن جائیں۔"
        },
        {
            id: 202,
            text: "<span class=\"allah-name\">اللہ</span> والوں کی صحبت سے یہی نعمت ملتی ہے کہ صحبت میں رہنے والا بھی <span class=\"allah-name\">اللہ</span> والا بن جاتا ہے۔"
        },
        {
            id: 203,
            text: "رسول <span class=\"allah-name\">اللہ</span> ﷺ تو ہر وقت ہمارے لئے مغفرت مانگ ہی رہے ہیں، کتنے پیارے رسول ہیں ، احساس کرو۔"
        },
        {
            id: 204,
            text: "ایمان اس وقت تک کامل نہیں ہوتا جب تک کہ <span class=\"allah-name\">اللہ</span> پر مکمل بھروسہ اور یقین حاصل نہ ہو جائے ۔"
        },
        {
            id: 205,
            text: "پروردگار عالم بندے کی جان سے بھی بڑھ کر اس کے قریب ہے، کبھی بندے سے دور نہیں ہوتا ۔ <span class=\"malfooz-ayat\">﴿نَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيْدِ﴾</span> (سورة ق : ١٦)"
        },
        {
            id: 206,
            text: "رب کے بندے کو رب پر اتنا اعتماد ہونا کہ جیسے صحابہ کرام رضی <span class=\"allah-name\">اللہ</span> تعالیٰ عنہم کہتے تھے <span class=\"malfooz-ayat\">حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيْلُ</span>"
        },
        {
            id: 207,
            text: "مومن کبھی پریشان نہیں ہوتا ، اسے فطری طور پر پریشانی آبھی گئی تو ایمان کو بحال کر کے پریشانی سے آزاد ہو جاتا ہے، اس لئے <span class=\"allah-name\">اللہ</span> کہتا ہے <span class=\"malfooz-ayat\">﴿أَلَيْسَ اللّٰهُ بِكَافٍ عَبْدَهٗ﴾</span> (الزمر: ۳۶)"
        },
        {
            id: 208,
            text: "حق تعالیٰ فرماتے ہیں <span class=\"malfooz-ayat\">﴿يَآ أَيُّهَا الَّذِيْنَ اٰمَنُوا اتَّقُوا اللّٰهَ وَكُوْنُوْا مَعَ الصَّادِقِيْنَ﴾</span> (التوبة : ۱۱۹) (اے ایمان والو !! <span class=\"allah-name\">اللہ</span> سے ڈرو اور سچوں کے ساتھ ہو جاؤ) اس لئے کہ ایمان میں جو سچے ہیں ان کی صحبت سے آپ کے اندر بھی ایمان آجائے گا، <span class=\"allah-name\">اللہ</span> پر بھروسہ کیسا کرنا سمجھ میں آجائے گا۔"
        },
        {
            id: 209,
            text: "نمازیں اس وقت قبول ہوتی ہیں جب ہمارا یقین <span class=\"allah-name\">اللہ</span> تعالیٰ کے تعلق سے درست ہو جائے۔"
        },
        {
            id: 210,
            text: "ایمان (تحقیقی) کا حاصل کرنا ہر مسلمان کی اولین ذمہ داری ہے۔"
        },
        {
            id: 211,
            text: "موت کے وقت ایمان کے سوا کوئی کامیابی کا ذریعہ ہی نہیں۔"
        },
        {
            id: 212,
            text: "قبر کی زندگی میں بھی ایمان ہی کام آتا ہے۔"
        },
        {
            id: 213,
            text: "حشر میں حضور ﷺ جو شفاعت کرتے ہیں، جس کے دل میں ذرہ برابر بھی ایمان ہو، اس کی مغفرت کی التجاء کرتے ہیں۔"
        },
        {
            id: 214,
            text: "بہت سے لوگ مرتے وقت بے ایمان مرتے ہیں، <span class=\"allah-name\">اللہ</span> ہم سب کی حفاظت کرے۔"
        },
        {
            id: 215,
            text: "<span class=\"allah-name\">اللہ</span> کی ذات پر اتنا اعتماد ہونا کہ کوئی بھی مخلوق ہمارے دل میں <span class=\"allah-name\">اللہ</span> سے بڑھ کر نہیں ہونا چاہئے۔"
        },
        {
            id: 216,
            text: "شیطان یہ چاہتا ہے کہ تم <span class=\"allah-name\">اللہ</span> سے غافل رہو، <span class=\"allah-name\">اللہ</span> یہ چاہتا ہے کہ بندہ ہمیشہ میرے ساتھ رہے۔"
        },
        {
            id: 217,
            text: "<span class=\"allah-name\">اللہ</span> فرماتا ہے کہ جب بھی بندہ میرا ذکر کرتا ہے میں اس کے ساتھ ہو جاتا ہوں ، تو جب بندہ <span class=\"allah-name\">اللہ</span> کے ذکر میں رہتا ہے تو <span class=\"allah-name\">اللہ</span> کے ساتھ ہونے (<span class=\"allah-name\">اللہ</span> کی معیت) کی نعمت ملتی ہے۔"
        },
        {
            id: 218,
            text: "ہمارے سامنے دنیا سے بڑھ کر آخرت کی زندگی ہے، موت کبھی بھی آجائے گی مگر اہم بات یہ ہے کہ ہم موت کے لئے کتنے تیار ہیں۔"
        },
        {
            id: 219,
            text: "اگر تم کوئی گناہ نہیں کر رہے ہو، <span class=\"allah-name\">اللہ</span> کے ذکر میں لگے رہتے ہو، <span class=\"allah-name\">اللہ</span> کی معیت کے احساس میں رہتے ہو، تو سمجھ لو کہ تم <span class=\"allah-name\">اللہ</span> کی حفاظت میں ہو، اسی لئے <span class=\"allah-name\">اللہ</span> والے فرماتے ہیں، اہل <span class=\"allah-name\">اللہ</span> محفوظ ہوتے ہیں۔"
        },
        {
            id: 220,
            text: "مرید کو صحبت شیخ کی بے انتہا ضرورت ہوتی ہے۔"
        },
        {
            id: 221,
            text: "شیخ اور خلفاء سے جب بھی ، جہاں جہاں بھی تعلیم ملتی ہے، وہاں وہاں شریک ہو کر حاصل کرنا اور اپنے ایمان کو تازہ رکھنا چاہئے۔"
        },
        {
            id: 222,
            text: "اپنے ایمان کو تازہ کرتے رہنا چاہئے ، حضور ﷺ صحابہ سے فرماتے ہیں <span class=\"malfooz-ayat\">جَدِّدُوْا إِيْمَانَكُمْ</span> (تم اپنے ایمان کو تازہ کرو)۔"
        },
        {
            id: 223,
            text: "گھریلو ذمہ داریوں کی وجہ سے ہمیشہ، ہر کوئی پیر کی صحبت میں نہیں رہ سکتے اس لئے کم سے کم ہفتہ واری حلقوں میں پابندی سے شریک ہونا چاہئے ۔"
        },
        {
            id: 224,
            text: "حلقوں میں شریک ہونے سے بھی پیرانِ سلاسل کا فیض جاری ہوتا ہے۔"
        },
        {
            id: 225,
            text: "حلقوں میں جو بھی بیان کرنے والا بیان کرتا ہے اس سے اپنے ایمان میں کچھ نہ کچھ تازگی ملتی ہے۔"
        },
        {
            id: 226,
            text: "اہل طریق کو چاہئے کہ تہجد گزار بنیں، تمام اہل <span class=\"allah-name\">اللہ</span> تہجد کے پابند ہوتے ہیں۔"
        },
        {
            id: 227,
            text: "اسمارٹ فون کا صحیح استعمال کرو، بد نظری سے بچو، یہ حرام ہے، بد نظری نظر کا زنا ہے۔"
        },
        {
            id: 228,
            text: "جو <span class=\"allah-name\">اللہ</span> والوں کی عادتیں ہیں، ان عادتوں کی ہم پیروی کریں تو ہم بھی ان کے ساتھ ہو جائیں گے۔"
        },
        {
            id: 229,
            text: "ہمیشہ قلب میں <span class=\"allah-name\">اللہ</span> کی یاد کو قائم کرنے کی بھر پور کوشش کرو。"
        },
        {
            id: 230,
            text: "پاس انفاس کا ہمیشہ خیال رکھو، زندگی اگر ذکر پر گزرے گی تو موت بھی ذکر پر آئے گی۔"
        },
        {
            id: 231,
            text: "جیسی موت ہوتی ہے ویسے ہی قبر میں کیفیت و احوال ہوں گے۔"
        },
        {
            id: 232,
            text: "ذکر پاس انفاس، ذکر فعلی، ذکر وصفی، جو بھی ذکر ملا ہوا ہے وہ ذکر میں قائم رہنا اور آگے بڑھنے کے لئے مزید تعلیم حاصل کرنے کی کوشش کرنا، یہ سب سالکین کا کام ہے۔"
        },
        {
            id: 233,
            text: "آج کل کی جو پیری مریدی ہے، تعویذ ، فلیتوں کے کام ہیں، اس کے سوا کچھ بھی نہیں۔ ہمارا سلوک، ہماری طریقت ایسی نہیں ہے۔"
        },
        {
            id: 234,
            text: "ہمارا مقصود صرف <span class=\"allah-name\">اللہ</span> تعالیٰ ہے، حق کو پانا ، <span class=\"allah-name\">اللہ</span> صرف بولنا نہیں بلکہ <span class=\"allah-name\">اللہ</span> <span class=\"allah-name\">اللہ</span> یوں کرو کہ رب کو پانا چاہئے، خود کو کم کرنا چاہئے ۔<br><span class=\"poetry-lines\"><span class=\"allah-name\">اللہ</span> <span class=\"allah-name\">اللہ</span> بولنا آتا ہے<br><span class=\"allah-name\">اللہ</span> <span class=\"allah-name\">اللہ</span> بولنے سے رب ملے</span>"
        },
        {
            id: 235,
            text: "خود سے گزرنا <span class=\"malfooz-ayat\">﴿وَاذْكُرِ اسْمَ رَبِّكَ وَتَبَتَّلْ إِلَيْهِ تَبْتِيْلًا﴾</span> (تم اپنے رب کا نام ایسا ذکر کرو کہ سب سے ٹوٹ کر، حتیٰ کہ خود سے بھی ٹوٹ کر، رب سے جڑ جاؤ) پوری کائنات سے ٹوٹ کر، رب سے جڑے رہنا یہ \"تبتولیت\" ہے۔"
        },
        {
            id: 236,
            text: "ذکر میں رہنا حضور ﷺ کا اسوہ حسنہ ہے، اہل <span class=\"allah-name\">اللہ</span> کا طریقہ ہے۔"
        },
        {
            id: 237,
            text: "حضور اکرم ﷺ کے تعلق سے ام المومنین عائشہ صدیقہ رضی <span class=\"allah-name\">اللہ</span> عنہا فرماتی ہیں حضور کا ایک ایک لمحہ <span class=\"allah-name\">اللہ</span> کے ذکر میں گذرتا تھا، ذکر الہی میں غرق رہتے تھے، ظاہر و باطن میں <span class=\"allah-name\">اللہ</span> ہی <span class=\"allah-name\">اللہ</span> کی کیفیت رہتی تھی۔ دادا سرکار فرماتے ہیں:<br><span class=\"poetry-lines\">اب تو ہم ہر آن غوثی رہتے ہیں دو شان میں<br>محوِ حق میں، صحو شکلِ احمدِ مختار میں</span>"
        },
        {
            id: 238,
            text: "باطن <span class=\"allah-name\">اللہ</span> میں گم رہے، خود سے گذر کر حق کو پانے میں رہے، اور ظاہر مصطفیٰ کی شریعت پر قائم ، سرکار دو عالم ﷺ کے احکامات کی پوری پوری پابندی، ہر سنت کی پیروی ہماری جان بننا چاہئے ۔"
        },
        {
            id: 239,
            text: "حضور اکرم ﷺ سے ہم کو محبت ہے، حضور ﷺ ہی سے ہم کو <span class=\"allah-name\">اللہ</span> ملا، قرآن ملا، سب کچھ ملا ہے تو حضور ﷺ کے وسیلے سے، بلکہ ہم ہیں تو حضور ﷺ ہی کے نور سے۔"
        },
        {
            id: 240,
            text: "حضور ﷺ کے نور سے کائنات بنی ہے، تو کائنات میں ہم بھی ایک فرد ہیں، حضور ﷺ کا نور ہم میں موجود ہے۔"
        },
        {
            id: 241,
            text: "ساری کائنات کا <span class=\"allah-name\">اللہ</span> رب ہے اور ساری کائنات کے لئے مصطفیٰ ﷺ رحمت ہیں ۔ <span class=\"malfooz-ayat\">﴿وَمَآ أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِيْنَ﴾</span>"
        },
        {
            id: 242,
            text: "یہ تصدق ہے مصطفیٰ ﷺ کا یہ کائنات قائم ہے، <span class=\"allah-name\">اللہ</span> تعالیٰ حضور ﷺ کے ذریعے کائنات کو قائم رکھا ہوا ہے۔"
        },
        {
            id: 243,
            text: "پوری کائنات میں سب سے پہلی مخلوق حضور ﷺ کا نور ہے، تو آپ ﷺ بشری صورت میں تشریف لا کر ہم سب پر بڑا احسان فرمائے ہیں کہ ہمارے رسول بنے۔"
        },
        {
            id: 244,
            text: "سارے رسول آئے مصطفیٰ ﷺ کی آمد کی خبر دینے کے لئے ، ہر نبی اپنی اپنی امتوں کو خوشخبری دئے کہ ایک نبی آخر الزماں آنے والے ہیں (اگر تم لوگ ان کو پاؤ تو) ان پر ایمان لانا۔"
        },
        {
            id: 245,
            text: "جو شخص بھی نور ہدایت پاتا ہے، وہ مصطفیٰ ﷺ کا نور ہے اس لئے امت کے علماء ربانیین اور اہل <span class=\"allah-name\">اللہ</span> بھی آپ کے نور کے مظاہر ہیں۔"
        },
        {
            id: 246,
            text: "جو مرشد ، جو شیخ اپنے مریدین کو <span class=\"allah-name\">اللہ</span> سے جوڑتا ہے، یہ جوڑنے کا کام مرشد کا اپنا ذاتی نہیں ہوتا ، وہ فیضانِ مصطفیٰ ﷺ ہے بندہ رب سے جڑتا ہے۔"
        },
        {
            id: 247,
            text: "جتنے بھی پیرانِ سلاسل ہیں، جو سچے ہیں، وہ بندوں کو رب سے جوڑتے ہیں اور بندوں کو خود (اپنی ذات) سے جوڑنے والے پیر نہیں ہوتے ۔"
        },
        {
            id: 248,
            text: "<span class=\"malfooz-ayat\">﴿وَاتَّبِعْ سَبِيْلَ مَنْ أَنَابَ إِلَيَّ﴾</span> <span class=\"malfooz-note\">(لقمان: ۱۵)</span> (ان لوگوں کے راستے کی پیروی کرو جو میری طرف پلٹے ہیں) یہ <span class=\"allah-name\">اللہ</span> کا ارشاد ہے، بزرگان دین کے ارشادات (جو تحت قرآن وسنت ہیں) کی پیروی کرنا گویا مصطفیٰ ﷺ کی پیروی کرنا ہے۔"
        },
        {
            id: 249,
            text: "پیر کی محبت، <span class=\"allah-name\">اللہ</span> والوں کی محبت ، دراصل رسول <span class=\"allah-name\">اللہ</span> کی محبت ہے، کیونکہ کہ فیضان رسول ﷺ ان سے جاری ہوتا ہے اور وہ <span class=\"allah-name\">اللہ</span> کی محبت ہے۔"
        },
        {
            id: 250,
            text: "جب سرکار دو جہاں ﷺ یہ ارشاد فرمائے <span class=\"malfooz-ayat\">أَنْتَ مَعَ مَنْ أَحْبَبْتَ</span> (قیامت کے دن تم جس سے محبت کرتے ہو ان کے ساتھ ہو گے)۔ حضرت انس رضی <span class=\"allah-name\">اللہ</span> عنہ فرماتے ہیں کہ میں نے رسول <span class=\"allah-name\">اللہ</span> ﷺ کا یہ ارشاد سنا تو مجھے بے انتہا خوشی ہوئی۔"
        },
        {
            id: 251,
            text: "<span class=\"allah-name\">اللہ</span> و رسول ﷺ کی محبت، <span class=\"allah-name\">اللہ</span> والوں کی محبت، یہ محبتیں کبھی رائیگاں نہیں جائیں گی اور ان محبتوں کے علاوہ جتنی محبتیں ہیں <span class=\"malfooz-ayat\">﴿الْأَخِلَّآءُ يَوْمَئِذٍ بَعْضُهُمْ لِبَعْضٍ عَدُوٌّ إِلَّا الْمُتَّقِيْنَ﴾</span> <span class=\"malfooz-note\">(زخرف: 67)</span> کے مصداق ہیں، یعنی دنیا کے لئے جتنی دوستیاں ہیں یہ سب قیامت کے دن دشمن بن جائیں گی، سوائے متقی لوگوں کے۔"
        },
        {
            id: 252,
            text: "تقوی کی بنیاد پر آپس میں جو دوستی قائم رہے گی ، قبر میں، حشر میں، ہر جگہ فائدہ دینے والی ہے۔"
        },
        {
            id: 253,
            text: "ہم کو <span class=\"allah-name\">اللہ</span> والوں سے دوستی رکھنی چاہئے ، شیطان اور نفس کی پیروی سے ہم کو ہمیشہ بچے رہنا چاہئے ، اس کے لئے میں جو طریقے بتایا ہوں، ہر سالک کا کام ہے کہ اس کی پیروی کرے، موت اور قبر کو کثرت سے یاد کرے۔"
        },
        {
            id: 254,
            text: "رب پر اعتماد کرنے والے بن جاؤ ، رب پر اعتماد قوی ہونے کے لئے جس قدر شیخ کی صحبت کی ضرورت ہے اس سے بڑھ کر اور کوئی چیز نہیں۔"
        },
        {
            id: 255,
            text: "<span class=\"allah-name\">اللہ</span> تعالیٰ ہم سب کو اپنے حبیب ﷺ کے صدقے میں سچے اور پکے مومنوں میں شامل کرے اور قیامت کے روز حشر میں ہر جگہ اپنے پیروں کے ساتھ جمع ہونے والوں میں ہم کو شامل کرے، شیطان اور نفس کے ہتھکنڈوں سے <span class=\"allah-name\">اللہ</span> ہم سب کی حفاظت کرے۔<br><span class=\"malfooz-ayat\">اٰمِيْنَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ</span>"
        }
    ];
    window.AWRAAD_MALFOOZAT_LIST = malfoozatList;

    function toArabicNum(num) {
        const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        return num.toString().split('').map(digit => arabicNumbers[digit]).join('');
    }

    function initDailyMalfooz() {
        if (!malfoozatList.length) return;

        const epochDays = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
        const todaysIndex = epochDays % malfoozatList.length;
        
        const todaysMalfoozData = malfoozatList[todaysIndex];
        const todaysMalfoozText = todaysMalfoozData.text;
        const actualMalfoozNumber = todaysMalfoozData.id;

        const arabicMalfoozNumber = toArabicNum(actualMalfoozNumber);

        if (!document.getElementById('daily-malfooz-global-styles')) {
            const styleEl = document.createElement('style');
            styleEl.id = 'daily-malfooz-global-styles';
            styleEl.innerHTML = `
                .daily-malfooz-container {
                    background-color: var(--auto-card-bg, #fdf5e6);
                    border: 2px solid var(--auto-border, #F2D384);
                    border-radius: 8px;
                    padding: 15px 20px;
                    margin: 20px auto;
                    max-width: 800px;
                    text-align: center;
                    box-shadow: 0 3px 6px rgba(0,0,0,0.08);
                }
                .daily-malfooz-title {
                    font-family: 'Amiri', serif;
                    font-size: 24px;
                    font-weight: bold;
                    color: var(--auto-card-text, #F2D384);
                    margin-bottom: 8px;
                }
                .daily-malfooz-text {
                    font-family: 'Amiri', serif;
                    font-size: 22px;
                    line-height: 1.8;
                    color: var(--user-text-color, var(--auto-text, #1a365d));
                }
            `;
            document.head.appendChild(styleEl);
        }

        function createDailyMalfoozCard() {
            const wrapper = document.createElement('div');
            wrapper.className = 'daily-malfooz-container print-none no-smart-break';
            wrapper.setAttribute('dir', 'rtl');
            wrapper.innerHTML = `
                <div class="daily-malfooz-title">
                    ✨ مَلْفُوْظَاتِ شَيْخ #${arabicMalfoozNumber} ✨
                </div>
                <div id="dailyMalfoozText" class="daily-malfooz-text">${todaysMalfoozText}</div>
                <button type="button" class="malfooz-bm-btn" data-malfooz-bm-id="${actualMalfoozNumber}" data-malfooz-bm-ar="${arabicMalfoozNumber}">
                    ${window.AWRAAD_SVG.starSm}<span>Bookmark</span>
                </button>
            `;
            return wrapper;
        }

        const existingElements = document.querySelectorAll('#dailyMalfoozText, .daily-malfooz-text');
        existingElements.forEach(function(el) {
            el.innerHTML = todaysMalfoozText;
        });

        if (existingElements.length === 0) {
            if (document.getElementById('injected-daily-malfooz')) return;

            const card = createDailyMalfoozCard();
            card.id = 'injected-daily-malfooz';

            const screenHeader = document.querySelector('.screen-header');
            const continuousInner = document.querySelector('.continuous-inner');
            const injectedNavbar = document.getElementById('injected-app-navbar');

            if (screenHeader && screenHeader.parentNode) {
                screenHeader.insertAdjacentElement('afterend', card);
            } else if (continuousInner) {
                continuousInner.insertAdjacentElement('afterbegin', card);
            } else if (injectedNavbar && injectedNavbar.parentNode) {
                injectedNavbar.insertAdjacentElement('afterend', card);
            } else {
                document.body.insertAdjacentElement('afterbegin', card);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDailyMalfooz);
    } else {
        initDailyMalfooz();
    }
})();

// =========================================================
// PART 4: CENTRALIZED NAVBAR & LAZY TASBEEH COUNTER
// =========================================================
(function() {
    window.tasbeehSessionActive = false;
    window.isTasbeehSessionLive = function() {
        if (!window.tasbeehSessionActive) return false;
        const m = document.getElementById('tasbeehModal');
        const minBar = document.getElementById('tasbeehMinimized');
        const modalOpen = Boolean(m && m.classList.contains('show'));
        const miniOpen = Boolean(minBar && minBar.style.display !== 'none');
        if (!modalOpen && !miniOpen) {
            window.tasbeehSessionActive = false;
            return false;
        }
        return true;
    };
    const TRAP_DEPTH = 7;
    let pendingNavAction = null;
    let pendingNavUrl = null;
    let tasbeehInitialized = false;
    let navWarningInitialized = false;



    function ensureNavWarningModal() {
        if (navWarningInitialized && document.getElementById('navWarningModal')) return;
        navWarningInitialized = true;

        const navWarningHTML = `
        <div id="navWarningModal" class="tasbeeh-modal print-none">
            <div class="tasbeeh-content" style="max-width: 350px; padding: 25px 20px;">
                <h3 style="margin-top:0; color:#c0392b;">⚠️ Warning</h3>
                <p style="font-size: 18px; margin-bottom: 20px; line-height: 1.6; font-family: 'Amiri', Arial, sans-serif; color: var(--text-color, #1a365d);">
                    Tasbeeh Counter <strong style="color:#1e7e34;">Active</strong> hai.<br>Page tabdeel karne se yeh <strong>stop</strong> ho jayega.<br><br>Kya aap waqai doosre page par jana chahte hain?
                </p>
                <div style="display: flex; gap: 15px; justify-content: center;">
                    <button id="navWarnCancelBtn" style="background: #1a365d; color: white; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 16px;">Cancel</button>
                    <button id="navWarnProceedBtn" style="background: #c0392b; color: white; border: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 16px;">Proceed</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', navWarningHTML);

        const navWarningModal = document.getElementById('navWarningModal');
        const navWarnCancelBtn = document.getElementById('navWarnCancelBtn');
        const navWarnProceedBtn = document.getElementById('navWarnProceedBtn');

        if (navWarnCancelBtn) {
            navWarnCancelBtn.addEventListener('click', () => {
                navWarningModal.classList.remove('show');
                pendingNavAction = null;
                pendingNavUrl = null;
            });
        }

        if (navWarnProceedBtn) {
            navWarnProceedBtn.addEventListener('click', () => {
                navWarningModal.classList.remove('show');

                if (window.tasbeehPauseAuto) {
                    window.tasbeehPauseAuto();
                }
                window.tasbeehSessionActive = false;

                if (pendingNavUrl) {
                    const _tLvl = (history.state && typeof history.state.tasbeehTrap === 'number') ? history.state.tasbeehTrap : 0;
                    if (_tLvl > 0) { window.__awSuppressTasbeehPopUntil = Date.now() + 400; history.go(-_tLvl); }

                    setTimeout(() => {
                        let currentPath = window.location.pathname.split('/').pop().toLowerCase();
                        if (currentPath === '' || currentPath === '/') currentPath = 'index.html';

                        let linkPathFull = pendingNavUrl.split('#')[0].toLowerCase();
                        let linkPath = linkPathFull.split('/').pop();
                        let isSamePage = (linkPath === '' || linkPath === currentPath);

                        if (isSamePage && pendingNavUrl.includes('#')) {
                            history.replaceState(null, null, '#' + pendingNavUrl.split('#')[1]);
                            if (typeof window.showActiveSection === 'function') window.showActiveSection();
                        } else {
                            window.location.href = pendingNavUrl;
                        }
                    }, 150);
                } else if (pendingNavAction === 'browser_back') {
                    history.go(-(TRAP_DEPTH + 1));
                }
            });
        }
    }

    function showNavWarning() {
        ensureNavWarningModal();
        const modal = document.getElementById('navWarningModal');
        if (modal) modal.classList.add('show');
    }

    let refreshTasbeehLayoutRef = null;

    window.__awEnsureTasbeehModal = ensureTasbeehModal;
    function ensureTasbeehModal() {
        if (tasbeehInitialized && document.getElementById('tasbeehModal')) return;
        tasbeehInitialized = true;

        const tasbeehHTML = `
        <div id="tasbeehModal" class="tasbeeh-modal print-none">
            <div id="tasbeehContentBox" class="tasbeeh-content">
                <div id="tasbeehDragHandle" class="tasbeeh-drag-handle" title="Drag to move">
                    <span class="tasbeeh-drag-title">
                        <span class="tasbeeh-grip-icon">⋮⋮</span>
                        <span id="tasbeehDragTitleText">Tasbeeh Counter</span>
                    </span>
                    <div class="tasbeeh-header-actions">
                        <button type="button" id="tasbeehZoomOutBtn" class="tasbeeh-icon-btn" title="Decrease Size (min 45%)">&minus;</button>
                        <button type="button" id="tasbeehZoomInBtn" class="tasbeeh-icon-btn" title="Increase Size (max 115%)">+</button>
                        <button type="button" id="minimizeTasbeehBtn" class="tasbeeh-icon-btn" title="Minimize">_</button>
                        <button type="button" id="closeTasbeehBtn" class="tasbeeh-icon-btn close-btn" title="Close">&times;</button>
                    </div>
                </div>

                <div id="tasbeehModeTabs" class="aw-tb-tabs" role="tablist">
                    <button type="button" id="tbTabCounter" class="aw-tb-tab-btn active" role="tab" aria-selected="true" data-tb-tab="counter">📿 Tasbeeh</button>
                    <button type="button" id="tbTabTimer" class="aw-tb-tab-btn" role="tab" aria-selected="false" data-tb-tab="timer">⏱️ Timer <span id="tbTimerTabBadge" class="aw-tb-tab-badge"></span></button>
                </div>

                <div id="tasbeehZoomIndicator" class="tasbeeh-zoom-indicator">100%</div>

                <div id="tasbeehPanelCounter" class="aw-tb-panel active">
                    <div class="tasbeeh-controls">
                        <select id="tasbeehTarget">
                            <option value="100">Target: 100</option>
                            <option value="custom">Custom</option>
                        </select>
                        <input type="number" id="tasbeehCustomTarget" placeholder="Target" min="1" style="display:none; width:80px;">
                    </div>

                    <div class="tasbeeh-controls">
                        <select id="tasbeehMode">
                            <option value="manual">Manual Mode</option>
                            <option value="auto">Auto Mode</option>
                        </select>

                        <select id="tasbeehInterval" style="display:none;">
                            <option value="custom" selected>Custom</option>
                        </select>
                        <input type="number" id="tasbeehCustomInterval" placeholder="Secs" min="1" style="display:none; width:70px;">
                    </div>

                    <div class="tasbeeh-count-display" id="tasbeehCount">0</div>

                    <div class="tasbeeh-progress-bg">
                        <div id="tasbeehProgressBar" class="tasbeeh-progress-bar"></div>
                    </div>

                    <button id="tasbeehMainBtn" class="tasbeeh-btn-large">TAP</button>

                    <div class="tasbeeh-controls">
                        <button id="tasbeehStartBtn" style="display:none; background-color:#1e7e34;">Start</button>
                        <button id="tasbeehPauseBtn" style="display:none; background-color:#c0392b;">Pause</button>
                        <button id="tasbeehResumeBtn" style="display:none; background-color:#D8B35C; color:#1E2227;">Resume</button>
                        <button id="tasbeehResetBtn">Reset</button>
                        <button id="tasbeehSoundBtn">Sound: ON</button>
                        <button id="tasbeehVibrateBtn">Vibrate: ON</button>
                    </div>
                </div>

                <div id="tasbeehPanelTimer" class="aw-tb-panel aw-tb-timer-panel">
                    <div class="aw-tb-timer-presets">
                        <button type="button" class="aw-tb-preset-btn" data-sec="60">1m</button>
                        <button type="button" class="aw-tb-preset-btn" data-sec="180">3m</button>
                        <button type="button" class="aw-tb-preset-btn" data-sec="300">5m</button>
                        <button type="button" class="aw-tb-preset-btn" data-sec="600">10m</button>
                        <button type="button" class="aw-tb-preset-btn" data-sec="900">15m</button>
                    </div>
                    <div class="timer-inputs aw-tb-timer-inputs">
                        <input type="number" id="tbTimerMin" class="zikr-minutes" placeholder="00" min="0" max="999">
                        <span class="timer-colon">:</span>
                        <input type="number" id="tbTimerSec" class="zikr-seconds" placeholder="00" min="0" max="59">
                    </div>
                    <div id="tbTimerDisplay" class="zikr-display aw-tb-timer-display">00:00</div>
                    <div class="aw-tb-timer-status" id="tbTimerStatus">3x Allah audio on start &amp; finish</div>
                    <div class="timer-buttons aw-tb-timer-actions">
                        <button type="button" id="tbTimerStartBtn" class="btn-start zikr-startBtn aw-tb-timer-primary">Start</button>
                        <button type="button" id="tbTimerResetBtn" class="btn-reset zikr-resetBtn aw-tb-timer-secondary">Reset</button>
                    </div>
                </div>
            </div>
        </div>
        <div id="tasbeehMinimized" class="tasbeeh-minimized print-none" style="display:none;" title="Drag ya Tap karke open karein">
            <span class="menu-icon" style="font-size:20px;">📿</span>
            <span id="minimizedCount">0 / 100</span>
            <span id="minimizedTimerBadge" class="aw-min-timer-badge" style="display:none;"></span>
            <button id="maximizeTasbeehBtn">⛶</button>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', tasbeehHTML);
        if (window.__awZikrTimer && typeof window.__awZikrTimer.bindUI === 'function') {
            window.__awZikrTimer.bindUI();
        }

        const tasbeehModal = document.getElementById('tasbeehModal');
        const tasbeehContent = document.getElementById('tasbeehContentBox');
        const dragHandle = document.getElementById('tasbeehDragHandle');
        const zoomIndicator = document.getElementById('tasbeehZoomIndicator');
        const closeTasbeehBtn = document.getElementById('closeTasbeehBtn');
        const targetSelect = document.getElementById('tasbeehTarget');
        const customTargetInput = document.getElementById('tasbeehCustomTarget');
        const modeSelect = document.getElementById('tasbeehMode');
        const intervalSelect = document.getElementById('tasbeehInterval');
        const customIntervalInput = document.getElementById('tasbeehCustomInterval');
        const countDisplay = document.getElementById('tasbeehCount');
        const progressBar = document.getElementById('tasbeehProgressBar');
        const mainTapBtn = document.getElementById('tasbeehMainBtn');
        const startBtn = document.getElementById('tasbeehStartBtn');
        const pauseBtn = document.getElementById('tasbeehPauseBtn');
        const resumeBtn = document.getElementById('tasbeehResumeBtn');
        const resetBtn = document.getElementById('tasbeehResetBtn');
        const soundBtn = document.getElementById('tasbeehSoundBtn');
        const vibrateBtn = document.getElementById('tasbeehVibrateBtn');
        const minimizeTasbeehBtn = document.getElementById('minimizeTasbeehBtn');
        const tasbeehMinimized = document.getElementById('tasbeehMinimized');

        const MIN_SCALE = 0.45;
        const MAX_SCALE = 1.15;
        const DEFAULT_SCALE = 0.50;

        let count = parseInt(localStorage.getItem('tasbeeh_count')) || 0;
        let target = parseInt(localStorage.getItem('tasbeeh_target')) || 100;
        if (!localStorage.getItem('tasbeeh_default45_v1')) {
            localStorage.setItem('tasbeeh_default45_v1', '1');
            localStorage.setItem('tasbeeh_scale', String(DEFAULT_SCALE));
            localStorage.removeItem('tasbeeh_pos');
        }
        let currentScale = parseFloat(localStorage.getItem('tasbeeh_scale'));
        if (isNaN(currentScale) || currentScale < MIN_SCALE || currentScale > MAX_SCALE) {
            currentScale = DEFAULT_SCALE;
        }
        let currentLeft = 0;
        let currentTop = 0;
        let hasCustomPos = false;
        let isDragging = false;
        let isPinching = false;
        let lastPinchEndTime = 0;
        let zoomBadgeTimer = null;

        if (targetSelect) {
            targetSelect.value = target === 100 ? "100" : "custom";
            if (target !== 100) {
                customTargetInput.style.display = 'inline-block';
                customTargetInput.value = target;
            }
        }
        if (countDisplay) countDisplay.innerText = count;
        let autoTimer = null;
        let soundEnabled = true;
        let vibrateEnabled = localStorage.getItem('tasbeeh_vibrate') !== 'false';
        let beepPlayed = false;
        let audioCtx = null;
        if (vibrateBtn) vibrateBtn.innerHTML = vibrateEnabled ? 'Vibrate: ON' : 'Vibrate: OFF';

        function triggerHaptic(pattern) {
            if (!vibrateEnabled) return;
            try {
                if (navigator && typeof navigator.vibrate === 'function') {
                    navigator.vibrate(pattern);
                }
            } catch (e) {}
        }

        function unlockAudio() {
            if (!audioCtx) {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                audioCtx = new AudioContext();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
        }

        function updateProgress() {
            let percentage = (count / target) * 100;
            if (percentage > 100) percentage = 100;
            progressBar.style.width = percentage + "%";
            const minimizedCount = document.getElementById('minimizedCount');
            if (minimizedCount) minimizedCount.innerText = count + " / " + target;
        }

        function showZoomBadge(scaleVal) {
            if (!zoomIndicator) return;
            zoomIndicator.textContent = Math.round(scaleVal * 100) + '%';
            zoomIndicator.classList.add('visible');
            if (zoomBadgeTimer) clearTimeout(zoomBadgeTimer);
            zoomBadgeTimer = setTimeout(() => {
                zoomIndicator.classList.remove('visible');
            }, 700);
        }

        function getMaxAllowedScale() {
            const baseW = tasbeehContent.offsetWidth || 320;
            return Math.min(MAX_SCALE, Math.max(MIN_SCALE, (window.innerWidth - 12) / baseW));
        }

        function getTopBarClearance() {
            const topEl = document.querySelector('#awraadTopBar, .awraad-top-bar, header.aw-top-bar, .top-bar');
            if (topEl) {
                const r = topEl.getBoundingClientRect();
                if (r && r.height > 24 && r.bottom > 24 && r.bottom < 140) {
                    return Math.max(54, Math.round(r.bottom) + 6);
                }
            }
            return 58;
        }

        function getDockBottomClearance() {
            const dockEl = document.querySelector('#awraadBottomDock, .awraad-bottom-dock, nav.bottom-dock');
            if (dockEl) {
                const r = dockEl.getBoundingClientRect();
                if (r && r.height > 28 && r.top > 100 && r.top < window.innerHeight) {
                    return Math.max(70, Math.round(window.innerHeight - r.top) + 10);
                }
            }
            return 76;
        }

        function clampScaledPosition(left, top, scale) {
            const baseW = tasbeehContent.offsetWidth || 320;
            const baseH = tasbeehContent.offsetHeight || 400;
            const visW = baseW * scale;
            const visH = baseH * scale;
            const topClear = getTopBarClearance();
            const bottomClear = getDockBottomClearance();
            const maxLeft = Math.max(6, window.innerWidth - visW - 6);
            const maxTop = Math.max(topClear, window.innerHeight - visH - bottomClear);
            return {
                left: Math.min(Math.max(6, left), maxLeft),
                top: Math.min(Math.max(topClear, top), maxTop)
            };
        }

        function clampPillPosition(pillEl, left, top) {
            if (pillEl) {
                pillEl.classList.add('aw-pill-positioned');
                pillEl.style.setProperty('bottom', 'auto', 'important');
                pillEl.style.setProperty('right', 'auto', 'important');
                pillEl.style.setProperty('height', 'auto', 'important');
            }
            const rect = pillEl ? pillEl.getBoundingClientRect() : null;
            const w = (rect && rect.width > 40) ? rect.width : 168;
            const h = (rect && rect.height >= 40) ? rect.height : 48;
            const topClear = getTopBarClearance();
            const bottomClear = getDockBottomClearance();
            const maxLeft = Math.max(8, window.innerWidth - w - 8);
            const maxTop = Math.max(topClear, window.innerHeight - h - bottomClear);
            return {
                left: Math.min(Math.max(8, left), maxLeft),
                top: Math.min(Math.max(topClear, top), maxTop)
            };
        }

        function enforceMinimizedPillBounds() {
            const pillEl = document.getElementById('tasbeehMinimized');
            if (!pillEl || pillEl.style.display === 'none') return;
            const rect = pillEl.getBoundingClientRect();
            if (!rect || rect.width <= 0) return;
            const curL = Number.isFinite(parseFloat(pillEl.style.left)) ? parseFloat(pillEl.style.left) : rect.left;
            const curT = Number.isFinite(parseFloat(pillEl.style.top)) ? parseFloat(pillEl.style.top) : rect.top;
            const clamped = clampPillPosition(pillEl, curL, curT);
            pillEl.style.left = Math.round(clamped.left) + 'px';
            pillEl.style.top = Math.round(clamped.top) + 'px';
        }

        function updateBackdropMode() {
            // Tasbeeh is always exempt from Main Screen Scroll Lock so users can scroll Awraad while Tasbeeh is open
            tasbeehModal.classList.add('tasbeeh-compact');
            const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
            tasbeehModal.classList.toggle('tasbeeh-aot-active', aotOn);
        }

        function applyTasbeehTransform(left, top, scale) {
            if (tasbeehModal && tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) {
                tasbeehContent.style.animation = '';
                tasbeehContent.style.left = '';
                tasbeehContent.style.top = '';
                tasbeehContent.style.right = '';
                tasbeehContent.style.bottom = '';
                tasbeehContent.style.transform = '';
                return;
            }
            const safeInScale = (typeof scale === 'number' && Number.isFinite(scale)) ? scale : 0.50;
            const clampedScale = Math.min(getMaxAllowedScale(), Math.max(MIN_SCALE, safeInScale));
            const pos = clampScaledPosition(left, top, clampedScale);
            currentScale = clampedScale;
            currentLeft = pos.left;
            currentTop = pos.top;

            tasbeehContent.style.animation = 'none';
            tasbeehContent.style.right = 'auto';
            tasbeehContent.style.bottom = 'auto';
            tasbeehContent.style.left = Math.round(currentLeft) + 'px';
            tasbeehContent.style.top = Math.round(currentTop) + 'px';
            tasbeehContent.style.transform = `scale(${currentScale.toFixed(4)})`;
            updateBackdropMode();
        }

        function saveTasbeehGeometry() {
            localStorage.setItem('tasbeeh_scale', currentScale.toFixed(3));
            if (hasCustomPos || currentScale < 0.95) {
                localStorage.setItem('tasbeeh_pos', JSON.stringify({
                    left: Math.round(currentLeft),
                    top: Math.round(currentTop)
                }));
            }
        }

        function applyCurrentTasbeehLayoutNow() {
            if (!tasbeehModal || !tasbeehContent) return;
            if (tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) {
                tasbeehContent.style.animation = '';
                tasbeehContent.style.left = '';
                tasbeehContent.style.top = '';
                tasbeehContent.style.right = '';
                tasbeehContent.style.bottom = '';
                tasbeehContent.style.transform = '';
                return;
            }
            const maxAllowed = getMaxAllowedScale();
            if (!Number.isFinite(currentScale) || currentScale <= 0) currentScale = 0.50;
            if (currentScale > maxAllowed) currentScale = maxAllowed;

            let savedPos = null;
            try {
                savedPos = JSON.parse(localStorage.getItem('tasbeeh_pos') || 'null');
            } catch (e) {}

            const baseW = tasbeehContent.offsetWidth || 320;
            const baseH = tasbeehContent.offsetHeight || 400;
            const defaultLeft = currentScale <= 0.65
                ? Math.max(8, Math.round(window.innerWidth - (baseW * currentScale) - 8))
                : Math.round((window.innerWidth - baseW * currentScale) / 2);
            const defaultTop = currentScale <= 0.65
                ? Math.max(getTopBarClearance(), Math.round(window.innerHeight - (baseH * currentScale) - getDockBottomClearance()))
                : Math.round((window.innerHeight - baseH * currentScale) / 2);

            if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
                hasCustomPos = true;
                applyTasbeehTransform(savedPos.left, savedPos.top, currentScale);
            } else {
                hasCustomPos = false;
                applyTasbeehTransform(defaultLeft, defaultTop, currentScale);
            }
        }

        function initTasbeehLayout() {
            // Apply synchronously on frame 0 so restoring from minimized pill never flashes off-screen/cut
            applyCurrentTasbeehLayoutNow();
            requestAnimationFrame(applyCurrentTasbeehLayoutNow);
        }

        refreshTasbeehLayoutRef = initTasbeehLayout;

        // Guard minimized pill bounds whenever it becomes visible (prevents old saved pos or default CSS from touching Dockbar)
        const pillWatchEl = document.getElementById('tasbeehMinimized');
        if (pillWatchEl && !pillWatchEl.dataset.awPillBoundsWired) {
            pillWatchEl.dataset.awPillBoundsWired = '1';
            try {
                new MutationObserver(() => {
                    if (pillWatchEl.style.display !== 'none') {
                        requestAnimationFrame(enforceMinimizedPillBounds);
                    }
                }).observe(pillWatchEl, { attributes: true, attributeFilter: ['style'] });
            } catch (e) {}
            window.addEventListener('resize', enforceMinimizedPillBounds, { passive: true });
        }

        const zoomOutBtn = document.getElementById('tasbeehZoomOutBtn');
        const zoomInBtn = document.getElementById('tasbeehZoomInBtn');
        function syncDockOpenBodyClass() {
            const isDockOpen = Boolean(tasbeehModal && tasbeehModal.classList.contains('show') && tasbeehModal.classList.contains('aw-tasbeeh-dock-full'));
            document.body.classList.toggle('aw-tasbeeh-dock-open', isDockOpen);
            if (!isDockOpen && typeof window.awraadShowAutoScrollForTasbeeh === 'function') {
                window.awraadShowAutoScrollForTasbeeh(false);
            }
        }
        window.awraadSyncTasbeehDockState = syncDockOpenBodyClass;

        function placeDetachedAboveDockRight(scaleVal) {
            const safeScale = (typeof scaleVal === 'number' && Number.isFinite(scaleVal) && scaleVal >= MIN_SCALE && scaleVal <= MAX_SCALE)
                ? scaleVal
                : 0.50;
            tasbeehContent.style.animation = 'none';
            tasbeehContent.style.right = 'auto';
            tasbeehContent.style.bottom = 'auto';
            tasbeehContent.style.left = '0px';
            tasbeehContent.style.top = '0px';
            tasbeehContent.style.transform = 'scale(1)';
            void tasbeehContent.offsetWidth;
            const baseW = tasbeehContent.offsetWidth || 320;
            const baseH = tasbeehContent.offsetHeight || 400;
            const targetLeft = Math.max(8, Math.round(window.innerWidth - (baseW * safeScale) - 8));
            const targetTop = Math.max(getTopBarClearance(), Math.round(window.innerHeight - (baseH * safeScale) - getDockBottomClearance()));
            applyTasbeehTransform(targetLeft, targetTop, safeScale);
        }

        function detachTasbeehFromDock() {
            if (!tasbeehModal || !tasbeehContent) return false;
            if (!tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) return false;
            tasbeehModal.classList.remove('aw-tasbeeh-dock-full');
            syncDockOpenBodyClass();
            const detachScale = 0.50;
            hasCustomPos = true;
            placeDetachedAboveDockRight(detachScale);
            showZoomBadge(currentScale);
            saveTasbeehGeometry();
            requestAnimationFrame(() => {
                if (!tasbeehModal || !tasbeehModal.classList.contains('show') || tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) return;
                placeDetachedAboveDockRight(detachScale);
                saveTasbeehGeometry();
            });
            return true;
        }

        // Detach to 50% above Dockbar right side when dragging or tapping the grip header in Dockbar mode
        if (dragHandle && !dragHandle.dataset.awDockDetachWired) {
            dragHandle.dataset.awDockDetachWired = '1';
            let dockDragActive = false;
            let dockMoved = false;
            let dStartX = 0, dStartY = 0, dInitL = 0, dInitT = 0;
            dragHandle.addEventListener('pointerdown', (e) => {
                if (!tasbeehModal || !tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) return;
                if (e.target && e.target.closest && e.target.closest('button')) return;
                e.stopImmediatePropagation();
                dockDragActive = true;
                dockMoved = false;
                dStartX = e.clientX;
                dStartY = e.clientY;
                try { dragHandle.setPointerCapture(e.pointerId); } catch (err) {}
            }, true);
            dragHandle.addEventListener('pointermove', (e) => {
                if (!dockDragActive) return;
                e.stopImmediatePropagation();
                const dx = e.clientX - dStartX;
                const dy = e.clientY - dStartY;
                if (!dockMoved && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                    dockMoved = true;
                    detachTasbeehFromDock();
                    dInitL = currentLeft;
                    dInitT = currentTop;
                    dStartX = e.clientX;
                    dStartY = e.clientY;
                } else if (dockMoved) {
                    applyTasbeehTransform(dInitL + (e.clientX - dStartX), dInitT + (e.clientY - dStartY), currentScale);
                }
            }, true);
            const finishDockDrag = (e) => {
                if (!dockDragActive) return;
                e.stopImmediatePropagation();
                dockDragActive = false;
                try { dragHandle.releasePointerCapture(e.pointerId); } catch (err) {}
                if (!dockMoved) {
                    detachTasbeehFromDock();
                } else {
                    saveTasbeehGeometry();
                }
            };
            dragHandle.addEventListener('pointerup', finishDockDrag, true);
            dragHandle.addEventListener('pointercancel', finishDockDrag, true);
        }

        function stepTasbeehScale(delta) {
            if (tasbeehModal && tasbeehModal.classList.contains('aw-tasbeeh-dock-full')) {
                detachTasbeehFromDock();
                return;
            }
            hasCustomPos = true;
            const targetScale = Math.min(getMaxAllowedScale(), Math.max(MIN_SCALE, +(currentScale + delta).toFixed(2)));
            applyTasbeehTransform(currentLeft, currentTop, targetScale);
            showZoomBadge(currentScale);
            saveTasbeehGeometry();
            syncNativeOverlayIfRunning();
        }
        if (zoomOutBtn) zoomOutBtn.addEventListener('click', (e) => { e.stopPropagation(); stepTasbeehScale(-0.10); });
        if (zoomInBtn) zoomInBtn.addEventListener('click', (e) => { e.stopPropagation(); stepTasbeehScale(0.10); });

        function getNativeOverlayPlugin() {
            try {
                return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay) || null;
            } catch (e) { return null; }
        }
        if (!localStorage.getItem('tasbeeh_overlay_default_45_v2')) {
            localStorage.setItem('tasbeeh_overlay_scale_pct', '45');
            localStorage.setItem('tasbeeh_overlay_default_45_v2', '1');
        }
        let autoHandedOffToOverlay = false;
        function getActiveIntervalSec() {
            let sec = 1;
            if (intervalSelect && intervalSelect.value !== 'custom') {
                sec = Math.round((parseInt(intervalSelect.value, 10) || 1000) / 1000);
            } else {
                sec = parseInt(customIntervalInput && customIntervalInput.value, 10);
            }
            return (!sec || sec < 1) ? 1 : sec;
        }
        function buildOverlayPayload() {
            /* AW_OVERLAY_AUTO_PAYLOAD_V1 */
            const sec = getActiveIntervalSec();
            const autoOn = Boolean(autoTimer || autoHandedOffToOverlay);
            const th = (typeof window.awGetTasbeehOverlayTheme === "function") ? window.awGetTasbeehOverlayTheme() : {};
            const tSt = (window.__awZikrTimer && typeof window.__awZikrTimer.getState === "function")
                ? window.__awZikrTimer.getState()
                : { activeTab: "counter", timerRunning: false, timerEndTimeMs: 0, timerRemainingSec: 0, timerLastPresetSec: 300 };
            return Object.assign({
                count: count, target: target, mode: autoOn ? "auto" : (modeSelect ? modeSelect.value : "manual"),
                autoRunning: autoOn,
                intervalSec: sec, scalePct: Math.min(115, Math.max(45, parseInt(localStorage.getItem('tasbeeh_overlay_scale_pct') || '45', 10) || 45)),
                soundEnabled: soundEnabled, vibrateEnabled: vibrateEnabled,
                activeTab: tSt.activeTab, timerRunning: tSt.timerRunning,
                timerEndTimeMs: tSt.timerEndTimeMs, timerRemainingSec: tSt.timerRemainingSec,
                timerLastPresetSec: tSt.timerLastPresetSec
            }, th);
        }
        function syncNativeOverlayIfRunning() {
            const plg = getNativeOverlayPlugin();
            if (!plg || typeof plg.updateOverlay !== 'function') return;
            if (localStorage.getItem('app_tasbeeh_always_on_top') !== 'true') return;
            try { plg.updateOverlay(buildOverlayPayload()).catch(() => {}); } catch (e) {}
        }
        window.awraadSyncTasbeehOverlay = syncNativeOverlayIfRunning;
        function pullStateFromNativeOverlay() {
            const plg = getNativeOverlayPlugin();
            if (!plg || typeof plg.getState !== 'function') return;
            const _prevOverlayTs = window.__awraadLastOverlaySyncTs || 0;
            return plg.getState().then((st) => {
                if (!st || typeof st.count !== 'number') return;
                if (st.updatedAt && st.updatedAt > (window.__awraadLastOverlaySyncTs || 0)) {
                    window.__awraadLastOverlaySyncTs = st.updatedAt;
                    count = st.count;
                    if (typeof st.target === 'number' && st.target >= 1) target = st.target;
                    if (window.__awZikrTimer && typeof window.__awZikrTimer.applyExternalState === 'function') { window.__awZikrTimer.applyExternalState(st); }
                    localStorage.setItem('tasbeeh_count', count);
                    localStorage.setItem('tasbeeh_target', target);
                    if (countDisplay) countDisplay.innerText = count;
                    if (typeof st.scalePct === 'number' && st.scalePct >= 45 && st.scalePct <= 115) {
                        localStorage.setItem('tasbeeh_overlay_scale_pct', String(Math.round(st.scalePct)));
                    }
                    updateProgress();
                }
            }).catch(() => {                /* AW_OVERLAY_AUTO_RESUME_V1 */
                const _hadOverlaySession = Boolean(autoHandedOffToOverlay || st.overlayRunning || (st.updatedAt && st.updatedAt > _prevOverlayTs));
                if (_hadOverlaySession) {
                    if (typeof st.autoRunning === 'boolean') {
                        if (st.autoRunning && count < target) {
                            autoHandedOffToOverlay = false;
                            if (modeSelect && modeSelect.value !== 'auto') {
                                modeSelect.value = 'auto';
                                if (intervalSelect) intervalSelect.style.display = 'inline-block';
                                if (customIntervalInput) customIntervalInput.style.display = (intervalSelect && intervalSelect.value === 'custom') ? 'inline-block' : 'none';
                                if (mainTapBtn) mainTapBtn.style.display = 'none';
                            }
                            if (!autoTimer) startAuto();
                        } else {
                            autoHandedOffToOverlay = false;
                            if (count >= target) beepPlayed = true;
                            if (autoTimer || (modeSelect && modeSelect.value === 'auto')) pauseAuto();
                        }
                    } else if (autoHandedOffToOverlay) {
                        autoHandedOffToOverlay = false;
                        if (count < target && !autoTimer) startAuto();
                    }
                }
            });
        }
        window.awraadSyncTasbeehAot = function() {
            updateBackdropMode();
            const plg = getNativeOverlayPlugin();
            if (!plg) return;
            const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
            if (!aotOn && typeof plg.hideOverlay === 'function') {
                try { plg.hideOverlay().catch(() => {}); } catch (e) {}
            } else if (aotOn && tasbeehModal && tasbeehModal.classList.contains('show')) {
                syncNativeOverlayIfRunning();
            }
        };
        document.addEventListener('visibilitychange', () => {
            /* AW_OVERLAY_VISIBILITY_HANDOFF_V1 */
            const plg = getNativeOverlayPlugin();
            if (!plg) return;
            const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
            const tasbeehActiveVis = (tasbeehModal && tasbeehModal.classList.contains('show')) ||
                                     (tasbeehMinimized && tasbeehMinimized.style.display !== 'none');
            if (document.visibilityState === 'hidden') {
                if (aotOn && tasbeehActiveVis && typeof plg.showOverlay === 'function') {
                    const wasAuto = Boolean(autoTimer || autoHandedOffToOverlay);
                    const payload = buildOverlayPayload();
                    payload.autoRunning = wasAuto;
                    if (wasAuto) {
                        payload.mode = 'auto';
                        if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
                        autoHandedOffToOverlay = true;
                    }
                    try {
                        plg.showOverlay(payload).then((res) => {
                            if (res && res.shown === false && wasAuto) {
                                autoHandedOffToOverlay = false;
                                if (document.visibilityState === 'visible' && count < target && !autoTimer) startAuto();
                            }
                        }).catch(() => {
                            if (wasAuto && document.visibilityState === 'visible' && count < target && !autoTimer) {
                                autoHandedOffToOverlay = false;
                                startAuto();
                            }
                        });
                    } catch (e) {}
                }
            } else if (document.visibilityState === 'visible') {
                const hideNow = () => {
                    if (typeof plg.hideOverlay === 'function') {
                        try { plg.hideOverlay().catch(() => {}); } catch (e) {}
                    }
                };
                const p = pullStateFromNativeOverlay();
                if (p && typeof p.then === 'function') {
                    p.then(hideNow, hideNow);
                } else {
                    hideNow();
                }
            }
        });

        // 1. Two-Finger Pinch Zoom-In / Zoom-Out Resizing (anywhere on Tasbeeh Window)
        if (tasbeehContent) {
            let pinchStartDist = 0;
            let pinchStartScale = 1;
            let pinchLocalX = 0;
            let pinchLocalY = 0;

            function getTouchDistance(t1, t2) {
                return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
            }

            tasbeehContent.addEventListener('touchstart', (e) => {
                if (e.touches.length === 2) {
                    isPinching = true;
                    isDragging = false;
                    hasCustomPos = true;

                    const t1 = e.touches[0];
                    const t2 = e.touches[1];
                    pinchStartDist = Math.max(10, getTouchDistance(t1, t2));
                    pinchStartScale = currentScale;

                    const midX = (t1.clientX + t2.clientX) / 2;
                    const midY = (t1.clientY + t2.clientY) / 2;
                    pinchLocalX = (midX - currentLeft) / pinchStartScale;
                    pinchLocalY = (midY - currentTop) / pinchStartScale;

                    showZoomBadge(currentScale);
                    e.preventDefault();
                }
            }, { passive: false });

            tasbeehContent.addEventListener('touchmove', (e) => {
                if (!isPinching || e.touches.length < 2) return;
                e.preventDefault();

                const t1 = e.touches[0];
                const t2 = e.touches[1];
                const newDist = getTouchDistance(t1, t2);
                const ratio = newDist / pinchStartDist;
                const targetScale = Math.min(getMaxAllowedScale(), Math.max(MIN_SCALE, pinchStartScale * ratio));

                const midX = (t1.clientX + t2.clientX) / 2;
                const midY = (t1.clientY + t2.clientY) / 2;
                const newLeft = midX - pinchLocalX * targetScale;
                const newTop = midY - pinchLocalY * targetScale;

                applyTasbeehTransform(newLeft, newTop, targetScale);
                showZoomBadge(currentScale);
            }, { passive: false });

            function endPinch(e) {
                if (!isPinching) return;
                if (!e.touches || e.touches.length < 2) {
                    isPinching = false;
                    lastPinchEndTime = Date.now();
                    saveTasbeehGeometry();
                }
            }

            tasbeehContent.addEventListener('touchend', endPinch);
            tasbeehContent.addEventListener('touchcancel', endPinch);

            // Trackpad / Ctrl+Wheel zoom support on desktop
            tasbeehContent.addEventListener('wheel', (e) => {
                if (!e.ctrlKey) return;
                e.preventDefault();
                hasCustomPos = true;
                const delta = e.deltaY < 0 ? 0.06 : -0.06;
                const targetScale = Math.min(getMaxAllowedScale(), Math.max(MIN_SCALE, currentScale + delta));
                const localX = (e.clientX - currentLeft) / currentScale;
                const localY = (e.clientY - currentTop) / currentScale;
                applyTasbeehTransform(e.clientX - localX * targetScale, e.clientY - localY * targetScale, targetScale);
                showZoomBadge(currentScale);
                saveTasbeehGeometry();
            }, { passive: false });
        }

        // 2. Smooth 1-Finger Touch + Mouse Dragging for Tasbeeh Window (via Header Handle)
        if (dragHandle && tasbeehContent) {
            let dragOffsetX = 0;
            let dragOffsetY = 0;

            dragHandle.addEventListener('pointerdown', (e) => {
                if (isPinching || e.target.closest('button')) return;
                isDragging = true;
                dragOffsetX = e.clientX - currentLeft;
                dragOffsetY = e.clientY - currentTop;
                try { dragHandle.setPointerCapture(e.pointerId); } catch (err) {}
                e.preventDefault();
            });

            dragHandle.addEventListener('pointermove', (e) => {
                if (!isDragging || isPinching) return;
                hasCustomPos = true;
                applyTasbeehTransform(e.clientX - dragOffsetX, e.clientY - dragOffsetY, currentScale);
            });

            function finishDrag(e) {
                if (!isDragging) return;
                isDragging = false;
                try { dragHandle.releasePointerCapture(e.pointerId); } catch (err) {}
                saveTasbeehGeometry();
            }

            dragHandle.addEventListener('pointerup', finishDrag);
            dragHandle.addEventListener('pointercancel', finishDrag);
        }

        // 3. Smooth Touch + Mouse Dragging for Minimized Pill (Tap = Open, Drag = Move)
        if (tasbeehMinimized) {
            let pillDragging = false;
            let pillMoved = false;
            let pillStartX = 0;
            let pillStartY = 0;
            let pillOffsetX = 0;
            let pillOffsetY = 0;

            tasbeehMinimized.addEventListener('pointerdown', (e) => {
                pillDragging = true;
                pillMoved = false;
                pillStartX = e.clientX;
                pillStartY = e.clientY;
                const rect = tasbeehMinimized.getBoundingClientRect();
                pillOffsetX = e.clientX - rect.left;
                pillOffsetY = e.clientY - rect.top;
                try { tasbeehMinimized.setPointerCapture(e.pointerId); } catch (err) {}
            });

            tasbeehMinimized.addEventListener('pointermove', (e) => {
                if (!pillDragging) return;
                if (!pillMoved && (Math.abs(e.clientX - pillStartX) > 6 || Math.abs(e.clientY - pillStartY) > 6)) {
                    pillMoved = true;
                    tasbeehMinimized.style.right = 'auto';
                    tasbeehMinimized.style.bottom = 'auto';
                }
                if (pillMoved) {
                    const pos = clampPillPosition(tasbeehMinimized, e.clientX - pillOffsetX, e.clientY - pillOffsetY);
                    tasbeehMinimized.style.left = pos.left + 'px';
                    tasbeehMinimized.style.top = pos.top + 'px';
                }
            });

            function finishPillDrag(e) {
                if (!pillDragging) return;
                pillDragging = false;
                try { tasbeehMinimized.releasePointerCapture(e.pointerId); } catch (err) {}
                if (!pillMoved) {
                    tasbeehMinimized.style.display = 'none';
                    tasbeehModal.classList.add('show');
                    initTasbeehLayout();
                }
            }

            tasbeehMinimized.addEventListener('pointerup', finishPillDrag);
            tasbeehMinimized.addEventListener('pointercancel', finishPillDrag);
        }

        // Keep floating Tasbeeh inside screen on rotate / resize
        window.addEventListener('resize', () => {
            if (tasbeehModal.classList.contains('show')) {
                applyTasbeehTransform(currentLeft, currentTop, currentScale);
            }
        });

        function activateTasbeehGuard() {
            if (!window.tasbeehSessionActive) {
                window.tasbeehSessionActive = true;
                for (let i = 1; i <= TRAP_DEPTH; i++) {
                    try {
                        history.pushState({tasbeehTrap: i}, null, '#t-' + i);
                    } catch(e) {}
                }
        function deactivateTasbeehGuard() {
            window.tasbeehSessionActive = false;
            try {
                if (history.state && typeof history.state.tasbeehTrap === 'number' && history.state.tasbeehTrap > 0) {
                    const steps = history.state.tasbeehTrap;
                    const keepY = window.scrollY || window.pageYOffset || 0;
                    window.__awSuppressTasbeehPopUntil = Date.now() + 450;
                    history.go(-steps);
                    setTimeout(() => {
                        if (Math.abs((window.scrollY || window.pageYOffset || 0) - keepY) > 10) {
                            window.scrollTo(0, keepY);
                        }
                    }, 90);
                }
            } catch (e) {}
        }
        window.awraadDeactivateTasbeehGuard = deactivateTasbeehGuard;
            }
        }

        function resetCount() {
            pauseAuto();
            stopTasbeehAllah();
            count = 0;
            localStorage.setItem('tasbeeh_count', count);
            beepPlayed = false;
            countDisplay.innerText = count;
            updateProgress();
            syncNativeOverlayIfRunning();

            if (modeSelect.value === 'auto') {
                startBtn.style.display = 'inline-block';
                resumeBtn.style.display = 'none';
                pauseBtn.style.display = 'none';
            }
        }

        updateProgress();

        if (minimizeTasbeehBtn) {
            minimizeTasbeehBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                tasbeehModal.classList.remove('show', 'aw-tasbeeh-dock-full'); if (typeof window.awraadSyncTasbeehDockState === 'function') window.awraadSyncTasbeehDockState();
                tasbeehMinimized.style.display = 'flex';
            });
        }

        closeTasbeehBtn.addEventListener('click', (e) => {
            /* AW_CLOSE_DEACTIVATE_GUARD_V1 */
            e.stopPropagation();
            tasbeehModal.classList.remove('show', 'aw-tasbeeh-dock-full');
            if (tasbeehMinimized) tasbeehMinimized.style.display = 'none';
            if (typeof window.awraadSyncTasbeehDockState === 'function') window.awraadSyncTasbeehDockState();
            autoHandedOffToOverlay = false;
            pauseAuto();
            stopTasbeehAllah();
            deactivateTasbeehGuard();
            const plg = getNativeOverlayPlugin();
            if (plg && typeof plg.hideOverlay === 'function') {
                try { plg.hideOverlay().catch(() => {}); } catch (err) {}
            }
        });

        tasbeehModal.addEventListener('click', (e) => {
            if (e.target === tasbeehModal && (tasbeehModal.classList.contains('aw-tasbeeh-dock-full') || !tasbeehModal.classList.contains('tasbeeh-compact'))) {
                tasbeehModal.classList.remove('show', 'aw-tasbeeh-dock-full'); if (typeof window.awraadSyncTasbeehDockState === 'function') window.awraadSyncTasbeehDockState();
                /* AW_BACKDROP_DEACTIVATE_GUARD_V1 */
                if (tasbeehMinimized && count > 0) {
                    tasbeehMinimized.style.display = 'flex';
                } else {
                    autoHandedOffToOverlay = false;
                    pauseAuto();
                    deactivateTasbeehGuard();
                }
            }
        });

        targetSelect.addEventListener('change', () => {
            if (targetSelect.value === 'custom') {
                customTargetInput.style.display = 'inline-block';
                target = parseInt(customTargetInput.value) || 1;
            } else {
                customTargetInput.style.display = 'none';
                target = parseInt(targetSelect.value);
            }
            if (count < target) beepPlayed = false;
            localStorage.setItem('tasbeeh_target', target);
            updateProgress();
            syncNativeOverlayIfRunning();
        });

        customTargetInput.addEventListener('input', () => {
            target = parseInt(customTargetInput.value) || 1;
            if (count < target) beepPlayed = false;
            localStorage.setItem('tasbeeh_target', target);
            updateProgress();
            syncNativeOverlayIfRunning();
        });

        modeSelect.addEventListener('change', () => {
            pauseAuto();
            if (modeSelect.value === 'auto') {
                intervalSelect.style.display = 'inline-block';
                if (intervalSelect.value === 'custom') customIntervalInput.style.display = 'inline-block';
                startBtn.style.display = 'inline-block';
                resumeBtn.style.display = 'none';
                pauseBtn.style.display = 'none';
                mainTapBtn.style.display = 'none';
            } else {
                intervalSelect.style.display = 'none';
                customIntervalInput.style.display = 'none';
                startBtn.style.display = 'none';
                resumeBtn.style.display = 'none';
                pauseBtn.style.display = 'none';
                mainTapBtn.style.display = 'block';
            }
        });

        intervalSelect.addEventListener('change', () => {
            if (intervalSelect.value === 'custom') {
                customIntervalInput.style.display = 'inline-block';
            } else {
                customIntervalInput.style.display = 'none';
            }
            if (autoTimer) {
                pauseAuto();
                startAuto();
            }
        });

        soundBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            soundBtn.innerHTML = soundEnabled ? 'Sound: ON' : 'Sound: OFF';
        });

        if (vibrateBtn) {
            vibrateBtn.addEventListener('click', () => {
                vibrateEnabled = !vibrateEnabled;
                localStorage.setItem('tasbeeh_vibrate', vibrateEnabled ? 'true' : 'false');
                vibrateBtn.innerHTML = vibrateEnabled ? 'Vibrate: ON' : 'Vibrate: OFF';
                if (vibrateEnabled) triggerHaptic(22);
            });
        }

        let tasbeehAllahBuffer = null;
        let tasbeehAllahDecodePromise = null;
        let tasbeehAllahSources = [];
        let tasbeehAllahHtmlAudio = null;
        let tasbeehAllahHtmlLeft = 0;
        let tasbeehAllahPlayToken = 0;

        function preloadTasbeehAllah() {
            if (tasbeehAllahBuffer) return Promise.resolve(tasbeehAllahBuffer);
            if (tasbeehAllahDecodePromise) return tasbeehAllahDecodePromise;
            try { unlockAudio(); } catch (e) {}
            if (!audioCtx || typeof fetch !== 'function') return Promise.resolve(null);
            tasbeehAllahDecodePromise = fetch('./allah.mp3')
                .then((res) => {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.arrayBuffer();
                })
                .then((buf) => new Promise((resolve, reject) => audioCtx.decodeAudioData(buf.slice(0), resolve, reject)))
                .then((decoded) => {
                    tasbeehAllahBuffer = decoded;
                    return decoded;
                })
                .catch(() => {
                    tasbeehAllahDecodePromise = null;
                    return null;
                });
            return tasbeehAllahDecodePromise;
        }

        function ensureTasbeehHtmlAudio() {
            if (!tasbeehAllahHtmlAudio) {
                tasbeehAllahHtmlAudio = new Audio('./allah.mp3');
                tasbeehAllahHtmlAudio.preload = 'auto';
                tasbeehAllahHtmlAudio.addEventListener('ended', () => {
                    const tok = tasbeehAllahHtmlAudio._awraadTok;
                    if (tok !== tasbeehAllahPlayToken) return;
                    if (tasbeehAllahHtmlLeft > 0) {
                        tasbeehAllahHtmlLeft--;
                        setTimeout(() => {
                            if (tasbeehAllahHtmlAudio._awraadTok !== tasbeehAllahPlayToken) return;
                            tasbeehAllahHtmlAudio.currentTime = 0;
                            const p = tasbeehAllahHtmlAudio.play();
                            if (p && typeof p.catch === 'function') p.catch(() => {});
                        }, 220);
                    }
                });
            }
            return tasbeehAllahHtmlAudio;
        }

        function stopTasbeehAllah() {
            tasbeehAllahPlayToken++;
            tasbeehAllahSources.forEach((src) => {
                try { src.stop(0); } catch (e) {}
                try { src.disconnect(); } catch (e) {}
            });
            tasbeehAllahSources = [];
            tasbeehAllahHtmlLeft = 0;
            if (tasbeehAllahHtmlAudio) {
                try {
                    tasbeehAllahHtmlAudio.pause();
                    tasbeehAllahHtmlAudio.currentTime = 0;
                } catch (e) {}
            }
        }

        function playTasbeehAllahHtml(times, tok) {
            try {
                const a = ensureTasbeehHtmlAudio();
                a._awraadTok = tok;
                a.muted = false;
                a.currentTime = 0;
                tasbeehAllahHtmlLeft = Math.max(0, times - 1);
                const p = a.play();
                if (p && typeof p.catch === 'function') p.catch(() => { tasbeehAllahHtmlLeft = 0; });
            } catch (e) {}
        }

        // Auto Mode = 3 times, Manual Mode = 1 time (strictly using ./allah.mp3)
        function playTasbeehAllah(repeatCount) {
            if (!soundEnabled) return;
            const times = Math.max(1, parseInt(repeatCount, 10) || 1);
            stopTasbeehAllah();
            const tok = tasbeehAllahPlayToken;
            try { unlockAudio(); } catch (e) {}

            if (audioCtx) {
                preloadTasbeehAllah().then((buf) => {
                    if (tok !== tasbeehAllahPlayToken) return;
                    if (!buf) {
                        playTasbeehAllahHtml(times, tok);
                        return;
                    }
                    const scheduleAll = () => {
                        if (tok !== tasbeehAllahPlayToken) return;
                        const now = audioCtx.currentTime + 0.04;
                        const gap = 0.25;
                        const dur = buf.duration || 0;
                        for (let i = 0; i < times; i++) {
                            const src = audioCtx.createBufferSource();
                            src.buffer = buf;
                            src.connect(audioCtx.destination);
                            src.start(now + i * (dur + gap));
                            tasbeehAllahSources.push(src);
                        }
                    };
                    if (audioCtx.state === 'suspended') {
                        audioCtx.resume().then(scheduleAll).catch(() => playTasbeehAllahHtml(times, tok));
                    } else {
                        scheduleAll();
                    }
                }).catch(() => playTasbeehAllahHtml(times, tok));
            } else {
                playTasbeehAllahHtml(times, tok);
            }
        }

        function unlockTasbeehAllahOnGesture() {
            try { unlockAudio(); } catch (e) {}
            preloadTasbeehAllah();
            try {
                const a = ensureTasbeehHtmlAudio();
                if (!a._awraadUnlocked) {
                    const prevMuted = a.muted;
                    a.muted = true;
                    const p = a.play();
                    if (p && typeof p.then === 'function') {
                        p.then(() => {
                            a.pause();
                            a.currentTime = 0;
                            a.muted = prevMuted;
                            a._awraadUnlocked = true;
                        }).catch(() => { a.muted = prevMuted; });
                    }
                }
            } catch (e) {}
        }

        function incrementCount(isManualTap) {
            if (count < target) {
                count++;
                localStorage.setItem('tasbeeh_count', count);
                countDisplay.innerText = count;
                updateProgress();
                syncNativeOverlayIfRunning();
                if (count === target) {
                    const isAutoTrigger = (modeSelect && modeSelect.value === 'auto') && !isManualTap;
                    pauseAuto();
                    triggerHaptic([80, 60, 120, 60, 180]);
                    if (!beepPlayed) {
                        beepPlayed = true;
                        playTasbeehAllah(isAutoTrigger ? 3 : 1);
                    }
                } else if (isManualTap) {
                    if (count % 33 === 0) {
                        triggerHaptic([35, 35, 35]);
                    } else {
                        triggerHaptic(18);
                    }
                }
            }
        }

        mainTapBtn.addEventListener('click', () => {
            if (isPinching || (Date.now() - lastPinchEndTime) < 260) return;
            unlockTasbeehAllahOnGesture();
            activateTasbeehGuard();
            if (count < target) incrementCount(true);
        });

        function startAuto() {
            /* AW_AUTO_FLAG_SYNC_V1 */
            autoHandedOffToOverlay = false;
            unlockTasbeehAllahOnGesture();
            if (count >= target) return;
            if (autoTimer) clearInterval(autoTimer);
            let interval = intervalSelect.value === 'custom' ? parseInt(customIntervalInput.value) * 1000 : parseInt(intervalSelect.value);
            if (!interval || interval < 1000) interval = 1000;

            activateTasbeehGuard();

            startBtn.style.display = 'none';
            resumeBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-block';

            autoTimer = setInterval(incrementCount, interval);
        }

        function pauseAuto() {
            autoHandedOffToOverlay = false;
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
            if (modeSelect.value === 'auto') {
                startBtn.style.display = 'none';
                resumeBtn.style.display = 'inline-block';
                pauseBtn.style.display = 'none';
            }
        }

        window.tasbeehPauseAuto = pauseAuto;

        startBtn.addEventListener('click', startAuto);
        resumeBtn.addEventListener('click', startAuto);
        pauseBtn.addEventListener('click', pauseAuto);
        resetBtn.addEventListener('click', resetCount);
    }

    function initNavbarSystem() {
        document.querySelectorAll('.app-navbar, #awraadDrawerBackdrop, #awraadSideDrawer').forEach(el => el.remove());

        const pathLower = window.location.pathname.toLowerCase();
        const isIndex = pathLower.endsWith('index.html') || pathLower.endsWith('/') || pathLower === '';
        const isShajara = pathLower.endsWith('shajara_e_alaviyya.html');
        const indexPath = isIndex ? '#main-menu' : './index.html#main-menu';
        const shajaraBase = isShajara ? '' : './Shajara_e_Alaviyya.html';
        const I = window.AWRAAD_SVG;

        const gregTodayStr = new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

        const navbarHTML = `
        <div id="injected-app-navbar" class="app-navbar print-none" dir="ltr">
            <div class="nav-left">
                <button type="button" id="openDrawerBtn" class="nav-btn" title="Open Menu" aria-label="Open Menu">${I.menu}</button>
            </div>
            <div id="navHijriDate" class="nav-hijri-date" dir="rtl"></div>
            <div class="nav-right">
                <button type="button" id="navSearchBtn" class="nav-btn" title="Quick Search" aria-label="Quick Search">${I.search}</button>
                ${isIndex ? '' : `<button type="button" id="navBookmarkBtn" class="nav-btn" title="Bookmark Page" aria-label="Bookmark Page">${I.star}</button>`}
                <button type="button" id="darkModeToggleNav" class="nav-btn" title="Toggle Dark/Light Mode" aria-label="Toggle Theme">${I.moon}</button>
            </div>
        </div>

        <div id="awraadDrawerBackdrop" class="drawer-backdrop print-none"></div>
        <aside id="awraadSideDrawer" class="side-drawer print-none" dir="ltr" aria-label="Navigation Menu">
            <div class="drawer-header">
                <div class="drawer-header-top">
                    <div class="drawer-logo-badge">
                        <img id="drawerBrandLogo" src="./icon-192.png" alt="Awraad">
                    </div>
                    <div class="drawer-brand-text">
                        <div class="drawer-brand-en">Awraad e Alaviya Nooriya</div>
                        <div class="drawer-brand-ar" dir="rtl">أَوْرَادُ الْعَلَوِيَّةِ النُّوْرِيَّةِ</div>
                    </div>
                    <button type="button" id="closeDrawerBtn" class="drawer-close-btn" title="Close Menu" aria-label="Close Menu">${I.close}</button>
                </div>
                <div class="drawer-date-strip">
                    <span class="drawer-greg-date">${gregTodayStr}</span>
                    <span id="drawerHijriDate" class="drawer-hijri-date" dir="rtl"></span>
                </div>
            </div>
            <div id="drawerPrayerDetailsLine" class="drawer-pt-sticky-bar" dir="ltr"></div>

            <div class="drawer-body">
                <div class="drawer-group-label">Navigation</div>
                <a href="${indexPath}" class="drawer-item drawer-close-on-click">
                    <span class="drawer-item-icon">${I.home}</span>
                    <span class="drawer-item-label">Home</span>
                </a>
                <a href="#" id="openQuickSearchDrawerBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.search}</span>
                    <span class="drawer-item-label">Quick Search</span>
                </a>
                <a href="#" id="addCurrentBookmarkBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.bookmarkPlus}</span>
                    <span class="drawer-item-label">Add to Bookmark</span>
                </a>
                <a href="#" id="openBookmarksBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.star}</span>
                    <span class="drawer-item-label">Bookmarks &amp; Favorites</span>
                    <span id="drawerBookmarkCount" class="drawer-badge-pill">0</span>
                </a>

                <hr class="drawer-divider">
                <div class="drawer-group-label">Awraad &amp; Sections</div>

                <button type="button" class="drawer-submenu-toggle" data-target="submenu-dalail">
                    <span class="drawer-item-icon">${I.book}</span>
                    <span class="drawer-item-label">Dalail-ul-Khairat</span>
                    <span class="drawer-chevron">${I.chevronDown}</span>
                </button>
                <div id="submenu-dalail" class="drawer-submenu">
                    <a href="./Daily.html" class="drawer-close-on-click">Daily Awraad</a>
                    <a href="./Dua_Iftitah.html" class="drawer-close-on-click">Dua e Iftitah</a>
                    <a href="./Dua_Bada_Dalail-ul-Khairaat.html" class="drawer-close-on-click">Dua e Bada Dalail</a>
                    <a href="./Tareeqa_Faatiha.html" class="drawer-close-on-click">Tareeqa e Faatiha</a>
                    <a href="./Asma_ul_Husna.html" class="drawer-close-on-click">Asma ul Husna</a>
                    <a href="./Asma_Un_Nabi.html" class="drawer-close-on-click">Asma un Nabi ﷺ</a>
                    <a href="./Monday_Hizb1.html" class="drawer-close-on-click">Hizb 1 — Monday</a>
                    <a href="./Tuesday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 2 — Tuesday</a>
                    <a href="./Wednesday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 3 — Wednesday</a>
                    <a href="./Thursday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 4 — Thursday</a>
                    <a href="./Friday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 5 — Friday</a>
                    <a href="./Saturday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 6 — Saturday</a>
                    <a href="./Sunday_Hizb_Locked.html" class="drawer-close-on-click">Hizb 7 — Sunday</a>
                    <a href="./Monday_Hizb8.html" class="drawer-close-on-click">Hizb 8 — Monday</a>
                    <a href="./Dua_Yuqrau_Aqeeb_Alaviyya.html" class="drawer-close-on-click">Dua e Aqeeb Alaviya</a>
                </div>

                <a href="./Bashair_ul_Khairaat.html#bashair-salaat" class="drawer-item drawer-close-on-click">
                    <span class="drawer-item-icon">${I.star}</span>
                    <span class="drawer-item-label">Bashair-ul-Khairat</span>
                </a>

                <button type="button" class="drawer-submenu-toggle" data-target="submenu-usboo">
                    <span class="drawer-item-icon">${I.calendar}</span>
                    <span class="drawer-item-label">Usboo-e-Shareef</span>
                    <span class="drawer-chevron">${I.chevronDown}</span>
                </button>
                <div id="submenu-usboo" class="drawer-submenu">
                    <a href="./Usboo_e_Shareef.html#day-sunday" class="drawer-close-on-click">Sunday — Yaum ul Ahad</a>
                    <a href="./Usboo_e_Shareef.html#day-monday" class="drawer-close-on-click">Monday — Yaum ul Isnain</a>
                    <a href="./Usboo_e_Shareef.html#day-tuesday" class="drawer-close-on-click">Tuesday — Yaum us Sulasa</a>
                    <a href="./Usboo_e_Shareef.html#day-wednesday" class="drawer-close-on-click">Wednesday — Yaum ul Arbia</a>
                    <a href="./Usboo_e_Shareef.html#day-thursday" class="drawer-close-on-click">Thursday — Yaum ul Khamees</a>
                    <a href="./Usboo_e_Shareef.html#day-friday" class="drawer-close-on-click">Friday — Yaum ul Jumuah</a>
                    <a href="./Usboo_e_Shareef.html#day-saturday" class="drawer-close-on-click">Saturday — Yaum us Sabt</a>
                </div>

                <button type="button" class="drawer-submenu-toggle" data-target="submenu-shajara">
                    <span class="drawer-item-icon">${I.scroll}</span>
                    <span class="drawer-item-label">Shajara-e-Shareef</span>
                    <span class="drawer-chevron">${I.chevronDown}</span>
                </button>
                <div id="submenu-shajara" class="drawer-submenu">
                    <a href="${shajaraBase}#qadriya" class="drawer-close-on-click">Silsila e Qadriya</a>
                    <a href="${shajaraBase}#chishtiyya" class="drawer-close-on-click">Silsila e Chishtiya</a>
                    <a href="${shajaraBase}#akbariya" class="drawer-close-on-click">Silsila e Akbariya</a>
                    <a href="${shajaraBase}#asnaad" class="drawer-close-on-click">Asnad e Dalail-ul-Khairat</a>
                    <a href="${shajaraBase}#har-namaz" class="drawer-close-on-click">Har Namaaz</a>
                    <a href="${shajaraBase}#fajr-maghrib" class="drawer-close-on-click">Fajr / Maghrib</a>
                    <a href="${shajaraBase}#rozana" class="drawer-close-on-click">Rozana</a>
                    <a href="${shajaraBase}#haftawari" class="drawer-close-on-click">Haftwaar</a>
                    <a href="${shajaraBase}#irshadaat" class="drawer-close-on-click">Irshadaat baraye Mureed</a>
                    <a href="${shajaraBase}#khidmat" class="drawer-close-on-click">Hidayaat e Murshid</a>
                    <a href="${shajaraBase}#salaam" class="drawer-close-on-click">Salaam</a>
                </div>

                <button type="button" class="drawer-submenu-toggle" data-target="submenu-qaseeda">
                    <span class="drawer-item-icon">${I.book}</span>
                    <span class="drawer-item-label">Qaseeda</span>
                    <span class="drawer-chevron">${I.chevronDown}</span>
                </button>
                <div id="submenu-qaseeda" class="drawer-submenu">
                    <a href="./Qaseeda_e_Burda.html" class="drawer-close-on-click">Qaseeda e Burda Shareef</a>
                    <a href="./Qaseeda_e_Ghousia.html" class="drawer-close-on-click">Qaseeda e Ghousia</a>
                </div>

                <hr class="drawer-divider">
                <div class="drawer-group-label">Guidance &amp; References</div>

                <a href="./Tajweed_Explanation.html" class="drawer-item drawer-close-on-click">
                    <span class="drawer-item-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".7" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".7" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".7" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".7" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/></svg></span>
                    <span class="drawer-item-label">Tajweed Color Guide</span>
                </a>

                <button type="button" class="drawer-submenu-toggle" data-target="submenu-muqaddima">
                    <span class="drawer-item-icon">${I.scroll}</span>
                    <span class="drawer-item-label">Muqaddima</span>
                    <span class="drawer-chevron">${I.chevronDown}</span>
                </button>
                <div id="submenu-muqaddima" class="drawer-submenu">
                    <a href="./index.html#menu-intro" class="drawer-close-on-click">Muqaddima e Awraad (Ibtidaee Kalimaat)</a>
                    <a href="./index.html#dalail-intro" class="drawer-close-on-click">Muqaddima Dalail-ul-Khairat</a>
                    <a href="./Bashair_ul_Khairaat.html#bashair-fazael" class="drawer-close-on-click">Fazail Bashair-ul-Khairat</a>
                    <a href="./Bashair_ul_Khairaat.html#bashair-ehtiyat" class="drawer-close-on-click">Bashair-ul-Khairat ki Ihtiyatein</a>
                    <a href="${shajaraBase}#main-intro" class="drawer-close-on-click">Shajara — Ibtidaee Kalimaat</a>
                    <a href="${shajaraBase}#fazeelat-tareeqa" class="drawer-close-on-click">Shajara — Tareeqa aur Fazeelat</a>
                </div>

                <hr class="drawer-divider">
                <div class="drawer-group-label">Majalis &amp; Tools</div>

                <a href="#" id="openLiveSessionBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.video}</span>
                    <span class="drawer-item-label">Live Session (Meet)</span>
                </a>
                <a href="#" id="openEventsCalendarBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.calendar}</span>
                    <span class="drawer-item-label">Calendar &amp; Urs Alerts</span>
                </a>
                <a href="#" id="openTasbeehBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.beads}</span>
                    <span class="drawer-item-label">Tasbeeh Counter</span>
                </a>
                <a href="#" id="openAutoScrollBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.autoscroll}</span>
                    <span class="drawer-item-label">Auto-Scroll Reading</span>
                </a>
                <a href="#" id="openPrayerTimesBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.mosque}</span>
                    <span class="drawer-item-label">Prayer Times</span>
                </a>

                <hr class="drawer-divider">
                <div class="drawer-group-label">Settings &amp; Preferences</div>
                <a href="#" id="openSettingsBtn" class="drawer-item">
                    <span class="drawer-item-icon">${I.settings}</span>
                    <span class="drawer-item-label">Display &amp; Font Settings</span>
                </a>

                <hr class="drawer-divider">
                <div class="drawer-group-label">About App</div>
                <a href="#" id="openAboutAppBtn" class="drawer-item">
                    <span class="drawer-item-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></span>
                    <span class="drawer-item-label">About App &amp; Features</span>
                </a>
                <a href="#" id="openShareAppBtn" class="drawer-item">
                    <span class="drawer-item-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></span>
                    <span class="drawer-item-label">Share App</span>
                </a>
            </div>
        </aside>
        `;

        if (!document.getElementById('awraad-navbar-top-fix')) {
            const topFixStyle = document.createElement('style');
            topFixStyle.id = 'awraad-navbar-top-fix';
            topFixStyle.textContent = `
                @media screen {
                    html, body {
                        margin-top: 0 !important;
                        padding-top: 0 !important;
                    }
                    #injected-app-navbar.app-navbar {
                        position: sticky !important;
                        top: 0 !important;
                        left: 0 !important;
                        right: 0 !important;
                        width: 100% !important;
                        margin-top: 0 !important;
                        box-sizing: border-box !important;
                    }
                    #readingProgressTrack.reading-progress-track {
                        position: fixed !important;
                        top: 0 !important;
                        left: 0 !important;
                        right: 0 !important;
                        width: 100% !important;
                        height: 3px !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        background: transparent !important;
                        pointer-events: none !important;
                        z-index: 9500 !important;
                    }
                }
            `;
            document.head.appendChild(topFixStyle);
        }

        document.body.insertAdjacentHTML('afterbegin', navbarHTML);

        // Logo fallback inside drawer header
        const drawerLogo = document.getElementById('drawerBrandLogo');
        if (drawerLogo) {
            const logoFb = ['./icon.png', './icon.jpg', './apple-touch-icon.png', '../icon-192.png'];
            let fbI = 0;
            drawerLogo.addEventListener('error', () => {
                if (fbI < logoFb.length) drawerLogo.src = logoFb[fbI++];
                else if (drawerLogo.parentElement) drawerLogo.parentElement.style.display = 'none';
            });
        }

        const openDrawerBtn = document.getElementById('openDrawerBtn');
        const closeDrawerBtn = document.getElementById('closeDrawerBtn');
        const drawerBackdrop = document.getElementById('awraadDrawerBackdrop');
        const sideDrawer = document.getElementById('awraadSideDrawer');

        function closeAllSubmenus() {
            document.querySelectorAll('.drawer-submenu.open').forEach(sub => sub.classList.remove('open'));
            document.querySelectorAll('.drawer-submenu-toggle.active').forEach(btn => btn.classList.remove('active'));
        }

        function openDrawer() {
            if (typeof window.awraadCloseShortcutRail === 'function') {
                window.awraadCloseShortcutRail();
            }
            if (!sideDrawer || !drawerBackdrop) return;
            const navEl = document.getElementById('injected-app-navbar');
            if (navEl) { navEl.classList.remove('navbar-hidden'); navEl.style.transform = 'none'; }
            const navHijri = document.getElementById('navHijriDate');
            const drHijri = document.getElementById('drawerHijriDate');
            if (navHijri && drHijri && navHijri.textContent) {
                drHijri.textContent = navHijri.textContent;
            }
            if (typeof window.awraadRefreshBookmarkBadge === 'function') {
                window.awraadRefreshBookmarkBadge();
            }
            /* AW_DRAWER_CLEAR_INERT_V1 */
            try { sideDrawer.inert = false; } catch (e) {}
            sideDrawer.removeAttribute('aria-hidden');
            sideDrawer.removeAttribute('data-aw-inert');
            drawerBackdrop.classList.add('open');
            sideDrawer.classList.add('open');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        }

        function closeDrawer() {
            if (drawerBackdrop) drawerBackdrop.classList.remove('open');
            if (sideDrawer) sideDrawer.classList.remove('open');
            closeAllSubmenus();
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        }

        window.awraadOpenDrawer = openDrawer;
        window.awraadCloseDrawer = closeDrawer;

        if (openDrawerBtn) openDrawerBtn.addEventListener('click', (e) => { e.stopPropagation(); openDrawer(); });
        if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
        if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

        // Smooth swipe-left to close drawer
        if (sideDrawer) {
            let touchStartX = 0;
            let touchStartY = 0;
            sideDrawer.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                }
            }, { passive: true });
            sideDrawer.addEventListener('touchend', (e) => {
                if (!e.changedTouches || !e.changedTouches.length) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
                if (dx < -60 && dy < 70) closeDrawer();
            }, { passive: true });
        }

        const submenuToggles = document.querySelectorAll('#awraadSideDrawer .drawer-submenu-toggle');
        submenuToggles.forEach(function(toggleBtn) {
            toggleBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const targetSubmenu = document.getElementById(toggleBtn.getAttribute('data-target'));
                if (!targetSubmenu) return;
                const isCurrentlyOpen = targetSubmenu.classList.contains('open');
                closeAllSubmenus();
                if (!isCurrentlyOpen) {
                    /* AW_SUBMENU_CLEAR_INERT_V1 */
                    try { targetSubmenu.inert = false; } catch (e) {}
                    targetSubmenu.removeAttribute('aria-hidden');
                    targetSubmenu.removeAttribute('data-aw-inert');
                    targetSubmenu.classList.add('open');
                    toggleBtn.classList.add('active');
                }
            });
        });

                /* === AW_DRAWER_NAV_BULLETPROOF_V2_START === */
        document.querySelectorAll('#awraadSideDrawer .drawer-close-on-click').forEach(function(item) {
            item.addEventListener('click', function(e) {
                if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
                    closeDrawer();
                    return;
                }
                const href = (item.getAttribute('href') || '').trim();
                if (!href || href === '#' || href.startsWith('javascript:')) {
                    closeDrawer();
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                try {
                    if (typeof window.awraadFlushReadingProgress === 'function') {
                        window.awraadFlushReadingProgress();
                    }
                } catch (err) {}
                closeDrawer();
                const curFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
                const hashIdx = href.indexOf('#');
                const rawPath = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
                const rawHash = hashIdx >= 0 ? href.slice(hashIdx + 1) : '';
                const targetFile = (rawPath.split('/').pop() || '').toLowerCase();
                const isSamePage = (targetFile === '' || targetFile === curFile);
                if (isSamePage && rawHash) {
                    const targetHash = '#' + rawHash;
                    if (window.location.hash !== targetHash) {
                        try { history.pushState(null, null, targetHash); } catch (err) { window.location.hash = targetHash; }
                    }
                    if (typeof window.showActiveSection === 'function') {
                        window.showActiveSection();
                    } else {
                        const targetEl = document.getElementById(rawHash);
                        if (targetEl) {
                            document.querySelectorAll('.hizb-section, .index-section, .shijra-section').forEach(function(sec) {
                                sec.classList.toggle('active', sec === targetEl);
                            });
                        }
                    }
                    requestAnimationFrame(function() {
                        setTimeout(function() { window.scrollTo(0, 0); }, 40);
                    });
                } else {
                    window.location.href = href;
                }
            });
        });
/* === AW_DRAWER_NAV_BULLETPROOF_V2_END === */

        // UNIVERSAL GLOBAL LINK INTERCEPTOR
        const ignoredLinkIds = new Set([
            'openTasbeehBtn', 'openPrayerTimesBtn', 'openSettingsBtn',
            'openLiveSessionBtn', 'openEventsCalendarBtn', 'openBookmarksBtn', 'addCurrentBookmarkBtn',
            'openQuickSearchDrawerBtn', 'openAutoScrollBtn', 'langToggleBtn'
        ]);
        document.body.addEventListener('click', function(e) {
            let link = e.target.closest('a');
            if (!link) return;

            let href = link.getAttribute('href');
            if (!href || href === '#' || href.startsWith('javascript:')) return;
            if (ignoredLinkIds.has(link.id)) return;

            if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
                e.preventDefault();
                e.stopPropagation();
                pendingNavUrl = href;
                pendingNavAction = null;
                showNavWarning();
            }
        }, true);

        // Open Tasbeeh lazily on click
        const openTasbeehBtn = document.getElementById('openTasbeehBtn');
        if (openTasbeehBtn) {
            openTasbeehBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeDrawer();
                ensureTasbeehModal();
                const modal = document.getElementById('tasbeehModal');
                const minBar = document.getElementById('tasbeehMinimized');
                if (minBar) minBar.style.display = 'none';
                if (modal) modal.classList.add('show');
                if (typeof refreshTasbeehLayoutRef === 'function') refreshTasbeehLayoutRef();
            });
        }

        // Dark mode toggle with crisp SVG Sun/Moon icons
        const navDarkModeBtn = document.getElementById('darkModeToggleNav');
        const body = document.body;

        function setDarkModeIcon(isDark) {
            const btn = document.getElementById('darkModeToggleNav');
            if (btn) btn.innerHTML = isDark ? I.sun : I.moon;
        }
        window.awraadSetDarkModeIcon = setDarkModeIcon;

        if (localStorage.getItem('theme') === 'dark' || body.classList.contains('dark-mode')) {
            body.classList.add('dark-mode');
            document.documentElement.classList.add('dark-mode');
            setDarkModeIcon(true);
        } else {
            setDarkModeIcon(false);
        }

        if (navDarkModeBtn) {
            navDarkModeBtn.addEventListener('click', function() {
                body.classList.toggle('dark-mode');
                const isDarkNow = body.classList.contains('dark-mode');
                document.documentElement.classList.toggle('dark-mode', isDarkNow);
                localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');
                setDarkModeIcon(isDarkNow);
                if (typeof window.clearCustomColorsForDarkToggle === 'function') {
                    window.clearCustomColorsForDarkToggle();
                }
            });
        }

        // Popstate trap for active Tasbeeh session
        window.addEventListener('popstate', function(e) {
            if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
                let currentLevel = 0;
                if (e.state && e.state.tasbeehTrap) {
                    currentLevel = e.state.tasbeehTrap;
                }
                let needed = TRAP_DEPTH - currentLevel;
                for (let i = 1; i <= needed; i++) {
                    try {
                        history.pushState({tasbeehTrap: currentLevel + i}, null, '#t-' + (currentLevel + i));
                    } catch(err) {}
                }
                pendingNavAction = 'browser_back';
                pendingNavUrl = null;
                showNavWarning();
            }
        });

        window.addEventListener('beforeunload', function(e) {
            if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
                e.preventDefault();
                e.returnValue = 'Tasbeeh is active. Are you sure you want to exit?';
                return e.returnValue;
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavbarSystem);
    } else {
        initNavbarSystem();
    }
})();

// ==========================================
// PART 5: FAST LAZY TAJWEED RULES PROCESSING (PER-SECTION + CHUNKED)
// ==========================================
(function() {
    try {
        // Pre-compile all regular expressions ONCE (huge speedup on mobile)
        /* AW_TJ_ENGINE_MASTER_V2 */
        // Strictly NEVER cross ###PROTECT_N### (.no-tajweed / .wasl-wrapper / badges) or Ayah/Waqf stops
        var sepPlus = "((?:<[^>]+>|\\s|\\u200C|\\u200D)+)";
        var sepStar = "((?:<[^>]+>|\\s|\\u200C|\\u200D)*)";
        // Match EITHER Noon Saakin (نْ / نۢ — strictly ONLY Noon itself, never grabbing preceding letter or unvoweled Urdu نبی)
        // OR Letter + Tanween (including optional silent Alif/Yaa and optional literal Iqlaab Meem ۢ)
        var tanweenNoonRegex = "((?:\\u0646[\\u0652\\u06E1\\u06E2]+)|(?:[\\u0621-\\u064A\\u06CC\\u06A9](?:[\\u064B-\\u065F\\u0670]*[\\u0627\\u0649\\u06CC])?[\\u064B-\\u065F\\u0670]*[\\u064B\\u064C\\u064D]\\u06E2?[\\u0627\\u0649\\u06CC]?\\u06E2?))";

        var unwrapAllahRegex = /<span[^>]*class="allah-name"[^>]*>([\s\S]*?)<\/span>/g;
        var unwrapProphetRegex = /<span[^>]*class="prophet-name"[^>]*>([\s\S]*?)<\/span>/g;
        var allahRegex = /(اَللّٰهُمَّ|اللّٰهُمَّ|اَللَّهُمَّ|اللَّهُمَّ|لِلّٰهِ|لِلَّهِ|اَللّٰه[َُِ]?|اللّٰه[َُِ]?|اَللَّه[َُِ]?|اللَّه[َُِ]?)/g;
        /* AW_TJ_PROPHET_SHADDA_V1 */ var prophetRegex = /(مُحَم(?:َّ|َّ)د[ًٌٍَُِ]?ا?)/g;

        /* AW_TJ_IDGHAM_YAA_V1 */ var idghamGhunnahRegex = new RegExp(tanweenNoonRegex + sepPlus + "([ي\\u06CCنمو])([\\u064B-\\u065F\\u0670]*)", "g");
        var idghamNoGhunnahRegex = new RegExp(tanweenNoonRegex + sepPlus + "([لر])([\\u064B-\\u065F\\u0670]*)", "g");
        var meemRegex = new RegExp("(\\u0645[\\u0652\\u06E1])" + sepPlus + "(\\u0645)([\\u064B-\\u065F\\u0670]*)", "g");
        var ikhfaShafawiRegex = new RegExp("(\\u0645[\\u0652\\u06E1])" + sepStar + "(ب)([\\u064B-\\u065F\\u0670]*)", "g");
        var ikhfaRegex = new RegExp(tanweenNoonRegex + sepStar + "([تثجدذزسشصضطظفقكک])([\\u064B-\\u065F\\u0670]*)", "g");
        var iqlaabRegex = new RegExp(tanweenNoonRegex + sepStar + "(ب)([\\u064B-\\u065F\\u0670]*)", "g");

        /* AW_TJ_MADD_CAND_V2: Strictly NO ###PROTECT_N### and NO star/ayah stop crossing */
        var maddCandidateRegex = /([\u0621-\u064A\u06CC\u06A9][\u064B-\u0652]*)((?:<[^>]+>|[\u200C\u200D])*)((?:[\u0627\u0648\u064A\u0649\u06CC\u0622]\u0652?|\u0670[\u0653\u06E4]?[اى\u06CC]?))([اى\u06CC]?)((?:[\u0653\u06E4]?))((?:<[^>]+>|\s|[\u200C\u200D])*)((?:[ءأإئؤآ\u0674][\u064B-\u065F\u0670]*)|(?:ا[\u064B-\u065F\u0670]+))/g;
        var maddLazimRegex = /([\u0621-\u064A\u06CC\u06A9][\u064B-\u0652]*)((?:<[^>]+>|[\u200C\u200D])*)((?:[\u0627\u0648\u064A\u0649\u06CC\u0622]\u0652?|\u0670[\u0653\u06E4]?[اى\u06CC]?))([اى\u06CC]?)((?:[\u0653\u06E4]?))((?:<[^>]+>|[\u200C\u200D])*)([\u0621-\u064A\u06CC\u06A9][\u064B-\u065F\u0670]*\u0651[\u064B-\u065F\u0670]*)/g;
        var silaTawilahRegex = /([\u0621-\u064A][\u064B-\u0652]*)((?:<[^>]+>|[\u200C\u200D])*)(\u0647[\u0656\u0657\u06E5\u06E6]+[\u0653\u06E4]?)((?:<[^>]+>|\s|[\u200C\u200D])+)((?:[ءأإئؤآ\u0674][\u064B-\u065F\u0670]*)|(?:ا[\u064B-\u065F\u0670]+))/g;

        var maddAlifRegex = /(\u0622[\u064B-\u065F\u0670]*)/g;
        /* AW_TJ_MADD_MARK_V1 */ var maddMarkRegex = /([\u0621-\u064A\u06CC\u06A9][\u064B-\u065F\u0670]*[\u0653\u06E4]+)/g;
        var maddSilaRegex = /(\u0647[\u0656\u0657\u06E5\u06E6]+[\u0653\u06E4]?)/g;
        var ghunnahMeemRegex = /(\u0645[\u064B-\u065F\u0670]*\u0651[\u064B-\u065F\u0670]*)/g;
        var ghunnahNoonRegex = /(\u0646[\u064B-\u065F\u0670]*\u0651[\u064B-\u065F\u0670]*)/g;

        var raRegex = /(?:([\u0621-\u064A])((?:<[^>]+>)*)([\u064B-\u065F\u0670]*))?((?:<[^>]+>|[\u200C\u200D]|\s)*)(\u0631)((?:<[^>]+>)*)([\u064B-\u065F\u0670]*)/g;
        var mustaliyahRegex = /([خصضغطظق])((?:<[^>]+>)*)([\u064B-\u065F\u0670]*)/g;
        var qalqalahSukoonRegex = /([قطبجد])((?:<[^>]+>|[\u200C\u200D])*)([\u0652\u06DF])/g;
        var qalqalahWaqfRegex = /([قطبجد])((?:<[^>]+>|[\u200C\u200D])*)([\u064B-\u065F\u0670]*)((?:<[^>]+>|\s|\*)*(?:۝|❀|<span[^>]*class="waqf-mark"[^>]*>))/g;

        var arabicCheckRegex = /[\u0621-\u064A]/;
        var stripTagsProtectRegex = /###PROTECT_\d+###|<[^>]+>/g;

        // Helper: detect if bare Alif + harakaat at start of nextWord is Hamzat-ul-Wasl (e.g. اَللّٰه, اَلْ..., اَلَّذِی)
        function isBareAlifWasl(nextWord, offset, fullStr, matchLen) {
            if (!nextWord || nextWord.charAt(0) !== '\u0627') return false;
            var tail = fullStr.slice(offset + matchLen, offset + matchLen + 14).replace(/<[^>]+>/g, '');
            if (/^ل[\u0652\u06E1\u0651]/.test(tail) || /^للّ?ٰ?ه/.test(tail) || /^[تثدذرزسشصضطظن]\u0651/.test(tail)) return true;
            return false;
        }

        // Helper: detect silent Alif of "أَنَا" / "وَأَنَا" (Rule 7 — no Madd-e-Munfasil in Wasl)
        function isSilentAnaa(p1, maddChar, offset, fullStr) {
            if (maddChar !== '\u0627') return false;
            var p1Clean = p1.replace(/[\u064B-\u065F\u0670]/g, '');
            if (p1Clean !== 'ن') return false;
            var before = fullStr.slice(Math.max(0, offset - 10), offset).replace(/<[^>]+>/g, '').replace(/[\u064B-\u065F\u0670]/g, '');
            return /(?:^|[\s\*۝])(?:و)?[أا]$/.test(before);
        }

        function checkValidMadd(p1, maddLetterStr) {
            var hasFatha = p1.indexOf('\u064E') !== -1;
            var hasDamma = p1.indexOf('\u064F') !== -1;
            var hasKasra = p1.indexOf('\u0650') !== -1;
            var hasSukoon = p1.indexOf('\u0652') !== -1 || p1.indexOf('\u06DF') !== -1;
            var hasTanween = /[\u064B\u064C\u064D]/.test(p1);

            if (maddLetterStr.indexOf('\u0670') !== -1 || maddLetterStr.indexOf('\u0622') !== -1) return true;
            if (hasTanween || hasSukoon) return false;

            if (maddLetterStr.indexOf('\u0627') !== -1) {
                return !(hasDamma || hasKasra);
            } else if (maddLetterStr.indexOf('\u0648') !== -1) {
                return !(hasFatha || hasKasra);
            } else if (maddLetterStr.indexOf('\u064A') !== -1 || maddLetterStr.indexOf('\u0649') !== -1 || maddLetterStr.indexOf('\u06CC') !== -1) { /* AW_TJ_VALID_MADD_YAA_V1 */
                return !(hasFatha || hasDamma);
            }
            return false;
        }

        /* AW_DOM_WORDLOCK_V1 */
        function lockAwraadUnbreakablePhrases(rootEl) {
            if (!rootEl || !rootEl.querySelectorAll) return;
            var anchors = rootEl.querySelectorAll(".wasl-wrapper, .tajweed-iqlab-meem");
            if (!anchors.length) return;
            var wsRe = /[\s\u00A0]+/;
            var arRe = /[\u0621-\u064A\u06CC\u06A9]/;

            function isInlineBoundaryContainer(el) {
                return el === rootEl || (el && el.classList && (el.classList.contains("ruled-text") || el.classList.contains("dua-entry")));
            }
            function getContainer(el) {
                var cur = el;
                while (cur && cur !== rootEl) {
                    if (cur.classList && cur.classList.contains("ruled-text")) return cur;
                    cur = cur.parentNode;
                }
                return rootEl;
            }
            function getTopChildIn(container, node) {
                var cur = node;
                while (cur && cur.parentNode && cur.parentNode !== container) {
                    cur = cur.parentNode;
                }
                return (cur && cur.parentNode === container) ? cur : null;
            }
            function nodeHasArabic(n) {
                return n && arRe.test(n.textContent || "");
            }
            function isWhitespaceOnly(n) {
                return n && n.nodeType === 3 && !/[^\s\u00A0]/.test(n.nodeValue || "");
            }
            function isHardStop(n) {
                if (!n) return true;
                if (n.nodeType === 1 && n.tagName === "BR") return true;
                if (n.nodeType === 1 && n.classList && (n.classList.contains("ayat-sym") || n.classList.contains("rub-hizb-stack") || n.classList.contains("bashair-ref"))) return true;
                return false;
            }

            function extendBackwardOneWord(container, startNode) {
                // Step left across leading whitespace, then include the preceding complete word
                var cur = startNode.previousSibling;
                var first = startNode;
                // If startNode already has non-space text immediately before it inside same TextNode? No, startNode is a child of container.
                var skippedSpace = false;
                while (cur) {
                    if (isHardStop(cur)) break;
                    if (cur.nodeType === 3) {
                        var v = cur.nodeValue || "";
                        if (!v.length) { cur = cur.previousSibling; continue; }
                        if (!/[^\s\u00A0]/.test(v)) {
                            if (!skippedSpace) { skippedSpace = true; first = cur; cur = cur.previousSibling; continue; }
                            break;
                        }
                        // TextNode ends with whitespace and we have not yet crossed the single word gap
                        var trimmedEnd = v.replace(/[\s\u00A0]+$/, "");
                        var hadTrailingWs = trimmedEnd.length < v.length;
                        if (hadTrailingWs && skippedSpace) {
                            // We already skipped a space node; stop after this trailing space
                            break;
                        }
                        if (hadTrailingWs) skippedSpace = true;
                        // Find last whitespace before the preceding word inside trimmedEnd
                        var m = trimmedEnd.match(/[\s\u00A0]+(?=[^\s\u00A0]+$)/);
                        if (m) {
                            var splitPos = m.index + m[0].length;
                            if (splitPos > 0) {
                                var rightPart = cur.splitText(splitPos);
                                first = rightPart;
                                break;
                            }
                        }
                        first = cur;
                        cur = cur.previousSibling;
                        continue;
                    }
                    // Element sibling (e.g. .prophet-name or .tajweed-*)
                    var txt = cur.textContent || "";
                    if (/^[\s\u00A0]*$/.test(txt)) {
                        if (!skippedSpace) { skippedSpace = true; first = cur; cur = cur.previousSibling; continue; }
                        break;
                    }
                    first = cur;
                    // Keep stepping left ONLY while attached to same word (no space before this element)
                    var prev = cur.previousSibling;
                    if (prev && prev.nodeType === 3 && /[\s\u00A0]$/.test(prev.nodeValue || "")) break;
                    if (prev && isWhitespaceOnly(prev)) break;
                    cur = prev;
                }
                return first;
            }

            function extendToCurrentWordStart(startNode) {
                var cur = startNode.previousSibling;
                var first = startNode;
                while (cur) {
                    if (isHardStop(cur)) break;
                    if (cur.nodeType === 3) {
                        var v = cur.nodeValue || "";
                        if (!v.length) { cur = cur.previousSibling; continue; }
                        if (/[\s\u00A0]$/.test(v)) break;
                        var m = v.match(/[\s\u00A0]+(?=[^\s\u00A0]+$)/);
                        if (m) {
                            var splitPos = m.index + m[0].length;
                            first = cur.splitText(splitPos);
                            break;
                        }
                        first = cur;
                        cur = cur.previousSibling;
                        continue;
                    }
                    if (/[\s\u00A0]$/.test(cur.textContent || "")) break;
                    first = cur;
                    cur = cur.previousSibling;
                }
                return first;
            }

            function extendForward(endNode, allowCrossOneSpace) {
                var cur = endNode.nextSibling;
                var last = endNode;
                var crossedSpace = false;
                var consumedWordAfterSpace = false;
                while (cur) {
                    if (isHardStop(cur)) break;
                    if (cur.nodeType === 3) {
                        var v = cur.nodeValue || "";
                        if (!v.length) { cur = cur.nextSibling; continue; }
                        var leadWsM = v.match(/^[\s\u00A0]+/);
                        if (leadWsM) {
                            if (!allowCrossOneSpace || crossedSpace) break;
                            // Only cross this space if an Arabic word follows it
                            var rest = v.slice(leadWsM[0].length);
                            if (!rest.length) {
                                if (!cur.nextSibling || isHardStop(cur.nextSibling) || !nodeHasArabic(cur.nextSibling)) break;
                                crossedSpace = true;
                                last = cur;
                                cur = cur.nextSibling;
                                continue;
                            }
                            if (!arRe.test(rest.charAt(0))) break;
                            crossedSpace = true;
                            var nextWsM = rest.match(/[\s\u00A0]/);
                            if (nextWsM) {
                                cur.splitText(leadWsM[0].length + nextWsM.index);
                                last = cur;
                                break;
                            }
                            last = cur;
                            consumedWordAfterSpace = true;
                            cur = cur.nextSibling;
                            continue;
                        }
                        // Attached text (no leading space)
                        var wsIdx = v.search(wsRe);
                        if (wsIdx !== -1) {
                            if (wsIdx > 0) {
                                cur.splitText(wsIdx);
                                last = cur;
                            }
                            break;
                        }
                        last = cur;
                        if (crossedSpace) consumedWordAfterSpace = true;
                        cur = cur.nextSibling;
                        continue;
                    }
                    // Element sibling
                    var etxt = cur.textContent || "";
                    if (/^[\s\u00A0]+$/.test(etxt)) {
                        if (!allowCrossOneSpace || crossedSpace) break;
                        crossedSpace = true;
                        last = cur;
                        cur = cur.nextSibling;
                        continue;
                    }
                    if (crossedSpace && /^[\s\u00A0]/.test(etxt)) break;
                    last = cur;
                    if (crossedSpace) consumedWordAfterSpace = true;
                    if (/[\s\u00A0]$/.test(etxt)) break;
                    cur = cur.nextSibling;
                }
                return last;
            }

            for (var a = 0; a < anchors.length; a++) {
                var anchor = anchors[a];
                if (!anchor || !anchor.isConnected) continue;
                if (anchor.closest(".word-lock, .bashair-nowrap, .name-card, .names-grid, .asma-nabi-grid")) continue;

                var isWasl = anchor.classList.contains("wasl-wrapper");
                var isEndIqlab = anchor.classList.contains("aw-iqlab-meem-end");
                var container = getContainer(anchor);
                var topChild = getTopChildIn(container, anchor);
                if (!topChild) continue;

                var firstNode = isWasl ? extendBackwardOneWord(container, topChild) : extendToCurrentWordStart(topChild);
                // For Wasl: if immediately attached to next letters (e.g. انِلَّذِيْ), stop after that word; if space follows (Saturday L31), cross 1 space to lock next word too
                var waslNeedsCrossSpace = false;
                if (isWasl) {
                    var ns = topChild.nextSibling;
                    if (ns && ns.nodeType === 3 && /^[\s\u00A0]/.test(ns.nodeValue || "")) waslNeedsCrossSpace = true;
                }
                var lastNode = extendForward(topChild, isEndIqlab || waslNeedsCrossSpace);

                // Avoid wrapping an existing .word-lock inside another
                var lockSpan = document.createElement("span");
                lockSpan.className = "word-lock tajweed-force-fix";
                container.insertBefore(lockSpan, firstNode);
                var move = firstNode;
                while (move) {
                    var nextMove = (move === lastNode) ? null : move.nextSibling;
                    lockSpan.appendChild(move);
                    move = nextMove;
                }
            }
        }

        function processSingleEntry(entry) {
            if (!entry || entry.dataset.tajweedDone === '1') return;
            entry.dataset.tajweedDone = '1';

            var htmlContent = entry.innerHTML;

            // Auto-Color sacred names
            htmlContent = htmlContent.replace(unwrapAllahRegex, '$1');
            htmlContent = htmlContent.replace(unwrapProphetRegex, '$1');
            htmlContent = htmlContent.replace(allahRegex, '<span class="allah-name">$1</span>');
            htmlContent = htmlContent.replace(prophetRegex, '<span class="prophet-name">$1</span>');

            entry.innerHTML = htmlContent;

            // Protect excluded nodes
            /* AW_QASEEDA_FULL_TAJWEED_NO3MADD_V866_ENTRY */
            if (entry && entry.classList && entry.classList.contains('qaseeda-bayt-card')) {
                var qMisras = entry.querySelectorAll('.qaseeda-misra');
                if (qMisras.length > 0) {
                    entry.dataset.tajweedDone = '1';
                    for (var qmi = 0; qmi < qMisras.length; qmi++) {
                        if (qMisras[qmi].dataset.tajweedDone !== '1') processSingleEntry(qMisras[qmi]);
                    }
                    return;
                }
            }
            var isQaseedaNo3Madd = Boolean(document.body && (document.body.classList.contains('qaseeda-page') || document.body.classList.contains('qaseeda-burda-page') || document.body.classList.contains('qaseeda-ghousia-page')));
            var protectedItems = [];
            var protectNodes = [];
            var nodeList = entry.querySelectorAll('.no-tajweed, .repeat-badge, .dua-note, .wasl-wrapper, .bashair-ref, .rub-el-hizb, .rub-hizb-stack');

            for (var n = 0; n < nodeList.length; n++) { protectNodes.push(nodeList[n]); }
            if (protectNodes.length > 1) {
                protectNodes.sort(function(a, b) { return (b.compareDocumentPosition(a) & 16) ? -1 : 1; });
            }

            for (var pIdx = 0; pIdx < protectNodes.length; pIdx++) {
                var el = protectNodes[pIdx];
                if (!el.parentNode) continue;
                var marker = '###PROTECT_' + protectedItems.length + '###';
                protectedItems.push(el.outerHTML);
                el.parentNode.replaceChild(document.createTextNode(marker), el);
            }

            htmlContent = entry.innerHTML;

            // Fast path: if no unprotected Arabic letters remain (e.g. pure .no-tajweed Urdu entries), skip heavy Tajweed regexes!
            var unprotectedText = htmlContent.replace(stripTagsProtectRegex, '');
            if (arabicCheckRegex.test(unprotectedText)) {
                htmlContent = htmlContent.replace(idghamGhunnahRegex, function(match, p1, sep, p2, p3) {
                    var finalHarakaat = p3; if (finalHarakaat.indexOf('\u0651') === -1) { finalHarakaat = '\u0651' + finalHarakaat; }
                    return '<span class="tajweed-idgham tajweed-ghunnah">' + p1 + '</span>' + sep + '<span class="tajweed-idgham tajweed-ghunnah">' + p2 + finalHarakaat + '</span>';
                });

                htmlContent = htmlContent.replace(idghamNoGhunnahRegex, function(match, p1, sep, p2, p3) {
                    var finalHarakaat = p3; if (finalHarakaat.indexOf('\u0651') === -1) { finalHarakaat = '\u0651' + finalHarakaat; }
                    return '<span class="tajweed-idgham tajweed-idgham-no-ghunnah">' + p1 + '</span>' + sep + '<span class="tajweed-idgham tajweed-idgham-no-ghunnah">' + p2 + finalHarakaat + '</span>';
                });

                htmlContent = htmlContent.replace(meemRegex, function(match, p1, sep, p2, p3) {
                    var finalHarakaat = p3; if (finalHarakaat.indexOf('\u0651') === -1) { finalHarakaat = '\u0651' + finalHarakaat; }
                    return '<span class="tajweed-idgham tajweed-ghunnah">' + p1 + '</span>' + sep + '<span class="tajweed-idgham tajweed-ghunnah">' + p2 + finalHarakaat + '</span>';
                });

                htmlContent = htmlContent.replace(ikhfaShafawiRegex, function(match, p1, sep, p2, p3) {
                    return (sep === "") ? '<span class="tajweed-ikhfa tajweed-ghunnah">' + p1 + p2 + p3 + '</span>' : '<span class="tajweed-ikhfa tajweed-ghunnah">' + p1 + '</span>' + sep + '<span class="tajweed-ikhfa tajweed-ghunnah">' + p2 + p3 + '</span>';
                });

                htmlContent = htmlContent.replace(ikhfaRegex, function(match, p1, sep, p2, p3) {
                    return (sep === "") ? '<span class="tajweed-ikhfa tajweed-ghunnah">' + p1 + p2 + p3 + '</span>' : '<span class="tajweed-ikhfa tajweed-ghunnah">' + p1 + '</span>' + sep + '<span class="tajweed-ikhfa tajweed-ghunnah">' + p2 + p3 + '</span>';
                });

                /* AW_IQLAB_PURE_INLINE_V2 */
                htmlContent = htmlContent.replace(iqlaabRegex, function(match, p1, sep, p2, p3, offset, fullStr) {
                    var cleanP1 = p1.replace(/\u06E2/g, '');
                    if (sep === "") {
                        // Mid-word Iqlaab (e.g. أَنْبِيَآئِكَ, يَنْبَغِيْ): cleanP1 is strictly نْ, p2+p3 is بِ.
                        // Preserve cursive join BEFORE نْ (if preceded by dual-joining letter) AND AFTER بِ!
                        var prevChunk = fullStr.slice(Math.max(0, offset - 8), offset).replace(/<[^>]+>/g, '').replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '');
                        var prevBase = prevChunk.length ? prevChunk.charAt(prevChunk.length - 1) : '';
                        var joinBefore = /[\u0626\u0628\u062A-\u062E\u0633-\u063A\u0641-\u0647\u064A\u06CC\u06A9]/.test(prevBase);
                        var _p1First = cleanP1.replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '').charAt(0); var zwjPre = (joinBefore && _p1First && _p1First !== '\u0621') ? '\u200D' : '';

                        var afterChar = fullStr.charAt(offset + match.length);
                        var joinAfter = /[\u0622-\u064A\u06CC\u06A9]/.test(afterChar);
                        var zwjPost = joinAfter ? '\u200D' : '';

                        var meemMid = '<span class="tajweed-iqlab-meem aw-iqlab-meem-mid" aria-hidden="true">\u200C\u06E2</span>';
                        return zwjPre + '<span class="tajweed-iqlab tajweed-ghunnah aw-iqlab-mid-host">' + zwjPre + cleanP1 + p2 + p3 + zwjPost + meemMid + '</span>' + zwjPost;
                    } else {
                        // Cross-word Iqlaab (e.g. مُتَعَاقِبَةً بِتَعَاقُبِ, سَابِقٌ بِالْخَیْرٰتِ, مِنْ بَيْنِ):
                        var prevChunkE = fullStr.slice(Math.max(0, offset - 8), offset).replace(/<[^>]+>/g, '').replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '');
                        var prevBaseE = prevChunkE.length ? prevChunkE.charAt(prevChunkE.length - 1) : '';
                        var joinBeforeE = /[\u0626\u0628\u062A-\u062E\u0633-\u063A\u0641-\u0647\u064A\u06CC\u06A9]/.test(prevBaseE);
                        var _p1FirstE = cleanP1.replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '').charAt(0); var zwjPreE = (joinBeforeE && _p1FirstE && _p1FirstE !== '\u0621') ? '\u200D' : '';

                        var afterCharE = fullStr.charAt(offset + match.length);
                        var joinAfterE = /[\u0622-\u064A\u06CC\u06A9]/.test(afterCharE);
                        var zwjPostE = joinAfterE ? '\u200D' : '';

                        var meemEnd = '<span class="tajweed-iqlab-meem aw-iqlab-meem-end" aria-hidden="true">\u200C\u06E2</span>';
                        return zwjPreE + '<span class="tajweed-iqlab tajweed-ghunnah aw-iqlab-end-host">' + zwjPreE + cleanP1 + meemEnd + '</span>' + sep + '<span class="tajweed-iqlab tajweed-ghunnah">' + p2 + p3 + zwjPostE + '</span>' + zwjPostE;
                    }
                });

                /* AW_QASEEDA_SKIP_3MADD_V866 */
                if (!isQaseedaNo3Madd) {
                htmlContent = htmlContent.replace(maddCandidateRegex, function(match, p1, tags1, maddChar, zaaedChar, existingMadd, sep, nextWord, offset, fullStr) {
                    var isYaaNidaAllah = (/^[\u064A\u06CC][\u064E\u0670]?$/.test(p1) && (maddChar === '\u0627' || maddChar === '\u0622' || maddChar.indexOf('\u0670') !== -1) && /^للّ?ٰ?ه/.test(fullStr.slice(offset + match.length, offset + match.length + 12).replace(/<[^>]+>/g, '')));
                    if (!isYaaNidaAllah && isBareAlifWasl(nextWord, offset, fullStr, match.length)) return match;
                    if (sep && /\s/.test(sep) && isSilentAnaa(p1, maddChar, offset, fullStr)) return match;
                    var isHamzatulWasl = false;
                    if (maddChar.indexOf('\u0627') !== -1) {
                        var p1Clean = p1.replace(/[\u064B-\u065F\u0670\u0652\u06DF\u0653\u06E4]/g, '');
                        var isBaKasra = (p1Clean === 'ب' && p1.indexOf('\u0650') !== -1);
                        var isLamKasra = (p1Clean === 'ل' && p1.indexOf('\u0650') !== -1);
                        if ((p1Clean === 'و' || p1Clean === 'ف' || p1Clean === 'ك' || isBaKasra || isLamKasra || p1Clean === 'أ' || p1Clean === 'لّ') && nextWord.indexOf('\u0651') !== -1) { isHamzatulWasl = true; }
                        if (p1.indexOf('\u0653') !== -1 || p1.indexOf('\u06E4') !== -1) { isHamzatulWasl = true; }
                    }
                    if (checkValidMadd(p1, maddChar) && !isHamzatulWasl) {
                        /* AW_TJ_NO_DBL_MADD_V1 */ var finalMaddMark = (existingMadd || maddChar.indexOf('\u0653') !== -1 || maddChar.indexOf('\u06E4') !== -1) ? existingMadd : (maddChar.indexOf('\u0622') === -1 ? '\u0653' : '');
                        if (tags1.indexOf('<') === -1) {
                            return '<span class="tajweed-madd">' + p1 + tags1 + maddChar + finalMaddMark + '</span>' + zaaedChar + sep + (isYaaNidaAllah ? nextWord : '<span class="tajweed-madd">' + nextWord + '</span>');
                        } else {
                            return p1 + tags1 + '<span class="tajweed-madd">' + maddChar + finalMaddMark + '</span>' + zaaedChar + sep + (isYaaNidaAllah ? nextWord : '<span class="tajweed-madd">' + nextWord + '</span>');
                        }
                    }
                    return match;
                });

                htmlContent = htmlContent.replace(maddLazimRegex, function(match, p1, tags1, maddChar, zaaedChar, existingMadd, sep, nextWord) {
                    var isHamzatulWasl = false;
                    if (maddChar.indexOf('\u0627') !== -1) {
                        var p1Clean = p1.replace(/[\u064B-\u065F\u0670\u0652\u06DF\u0653\u06E4]/g, '');
                        var isBaKasra = (p1Clean === 'ب' && p1.indexOf('\u0650') !== -1);
                        var isLamKasra = (p1Clean === 'ل' && p1.indexOf('\u0650') !== -1);
                        if ((p1Clean === 'و' || p1Clean === 'ف' || p1Clean === 'ك' || isBaKasra || isLamKasra || p1Clean === 'أ' || p1Clean === 'لّ') && nextWord.indexOf('\u0651') !== -1) { isHamzatulWasl = true; }
                        if (p1.indexOf('\u0653') !== -1 || p1.indexOf('\u06E4') !== -1) { isHamzatulWasl = true; }
                    }
                    if (checkValidMadd(p1, maddChar) && !isHamzatulWasl) {
                        /* AW_TJ_NO_DBL_MADD_LAZIM_V1 */ var finalMaddMark = (existingMadd || maddChar.indexOf('\u0653') !== -1 || maddChar.indexOf('\u06E4') !== -1) ? existingMadd : (maddChar.indexOf('\u0622') === -1 ? '\u0653' : '');
                        if (tags1.indexOf('<') === -1) {
                            return '<span class="tajweed-madd">' + p1 + tags1 + maddChar + finalMaddMark + '</span>' + zaaedChar + sep + nextWord;
                        } else {
                            return p1 + tags1 + '<span class="tajweed-madd">' + maddChar + finalMaddMark + '</span>' + zaaedChar + sep + nextWord;
                        }
                    }
                    return match;
                });
                }

                htmlContent = htmlContent.replace(silaTawilahRegex, function(match, p1, tags1, p2, p3, p4, offset, fullStr) {
                    if (isBareAlifWasl(p4, offset, fullStr, match.length)) return match;
                    var finalP2 = (p2.indexOf('\u0653') !== -1 || p2.indexOf('\u06E4') !== -1) ? p2 : p2 + '\u0653';
                    if (tags1.indexOf('<') === -1) { return '<span class="tajweed-madd">' + p1 + tags1 + finalP2 + '</span>' + p3 + '<span class="tajweed-madd">' + p4 + '</span>'; }
                    else { return p1 + tags1 + '<span class="tajweed-madd">' + finalP2 + '</span>' + p3 + '<span class="tajweed-madd">' + p4 + '</span>'; }
                });

                /* AW_TJ_NO_NESTED_MADD_V1 */
                /* AW_QASEEDA_MARK_3MADD_GUARD_V866 */
                var isQaseedaExcludedMaddAt = function(fullStr, endPos) {
                    if (!isQaseedaNo3Madd) return false;
                    var after = fullStr.slice(endPos).replace(/<[^>]+>/g, "");
                    if (/^[\u064B-\u065F\u0670\u0627\u0649\u06CC\s\u200C\u200D]*[\u0621\u0623\u0625\u0626\u0624\u0622\u0674]/.test(after)) return true;
                    if (/^[\u064B-\u065F\u0670\u200C\u200D]*[\u0621-\u064A\u06CC\u06A9][\u064B-\u0650\u0670]*[\u0651\u0652\u06DF\u06E1]/.test(after)) return true;
                    return false;
                };
                htmlContent = htmlContent.replace(/(<span class="tajweed-madd">[\s\S]*?<\/span>)|(\u0622[\u064B-\u065F\u0670]*)/g, function(m, existingSpan, alifMadd, offset, fullStr) {
                    if (existingSpan) return existingSpan;
                    if (isQaseedaExcludedMaddAt(fullStr, offset + m.length)) return alifMadd;
                    return '<span class="tajweed-madd">' + alifMadd + '</span>';
                });
                htmlContent = htmlContent.replace(/(<span class="tajweed-madd">[\s\S]*?<\/span>)|([\u0621-\u064A\u06CC\u06A9][\u064B-\u065F\u0670]*[\u0653\u06E4]+)/g, function(m, existingSpan, maddSeq, offset, fullStr) {
                    if (existingSpan) return existingSpan;
                    if (isQaseedaExcludedMaddAt(fullStr, offset + m.length)) return maddSeq;
                    return '<span class="tajweed-madd">' + maddSeq + '</span>';
                });
                htmlContent = htmlContent.replace(maddSilaRegex, '<span class="tajweed-madd">$1</span>');
                htmlContent = htmlContent.replace(ghunnahMeemRegex, '<span class="tajweed-ghunnah">$1</span>');
                htmlContent = htmlContent.replace(ghunnahNoonRegex, '<span class="tajweed-ghunnah">$1</span>');

                htmlContent = htmlContent.replace(raRegex, function(match, p1, t1, h1, sep, ra, t2, h2) {
                    p1 = p1 || ''; t1 = t1 || ''; h1 = h1 || ''; sep = sep || ''; t2 = t2 || ''; h2 = h2 || '';
                    var isPur = false; var isBaareek = false;
                    /* AW_TJ_RA_KHADA_V1 */
                    var hasFathaDamma = /[\u064E\u064F\u064B\u064C\u0670\u0657]/.test(h2);
                    var hasKasra = /[\u0650\u064D\u0656]/.test(h2);
                    var isSakin = /[\u0652\u06DF]/.test(h2) || (!hasFathaDamma && !hasKasra && h2 !== "");

                    if (hasFathaDamma) { isPur = true; } else if (hasKasra) { isBaareek = true; } else if (isSakin || h2 === "") {
                        if (/[\u064E\u064F\u064B\u064C\u0670\u0657]/.test(h1)) { isPur = true; } else if (/[\u0650\u064D\u0656]/.test(h1)) { isBaareek = true; } else { isPur = true; }
                    }
                    if (isPur) { return p1 + t1 + h1 + sep + '<span class="tajweed-ra-pur">' + ra + t2 + h2 + '</span>'; }
                    else if (isBaareek) { return p1 + t1 + h1 + sep + '<span class="tajweed-ra-baareek">' + ra + t2 + h2 + '</span>'; }
                    return match;
                });

                htmlContent = htmlContent.replace(mustaliyahRegex, function(match, letter, tags, harakaat) {
                    return '<span class="tajweed-mustaliyah">' + letter + tags + harakaat + '</span>';
                });

                htmlContent = htmlContent.replace(qalqalahSukoonRegex, function(match, letter, tags, sukoon) {
                    return '<span class="tajweed-qalqalah">' + letter + tags + sukoon + '</span>';
                });

                htmlContent = htmlContent.replace(qalqalahWaqfRegex, function(match, letter, tags, harakaat, waqfMarker) {
                    return '<span class="tajweed-qalqalah">' + letter + tags + harakaat + '</span>' + waqfMarker;
                });
            }

            // UNMASK
            for (var i = protectedItems.length - 1; i >= 0; i--) {
                htmlContent = htmlContent.replace('###PROTECT_' + i + '###', protectedItems[i]);
            }

            // IQLAAB & NOON-E-QUTNI WORD LOCK (DOM-Safe: Zero broken tags, 100% Safari/Android/Chrome/Firefox unbroken)
            entry.innerHTML = htmlContent;
            lockAwraadUnbreakablePhrases(entry);
        }

        function applyTajweedToContainer(rootNode, immediate) {
            var scope = rootNode || document;
            var pending = [];
            scope.querySelectorAll('.dua-entry').forEach(function(el) {
                if (el.dataset.tajweedDone === '1') return;
                if (el.classList.contains('repeat-heading') || el.classList.contains('fourteen-times-title') || el.classList.contains('asma-nabi-repeat-heading')) return;
                pending.push(el);
            });

            if (!pending.length) return;

            if (immediate || pending.length <= 6) {
                for (var i = 0; i < pending.length; i++) {
                    processSingleEntry(pending[i]);
                }
                return;
            }

            // Process first 5 visible entries immediately, then chunk remaining on animation frames so UI never freezes
            /* AW_BUDGET_TAJWEED_V1 */
            var idx = 0;
            var bootStart = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
            var firstBatch = Math.min(3, pending.length);
            for (; idx < firstBatch; idx++) {
                processSingleEntry(pending[idx]);
                var nowBoot = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                if (nowBoot - bootStart >= 10) { idx++; break; }
            }
            function processNextChunk() {
                var t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                var doneInFrame = 0;
                while (idx < pending.length) {
                    processSingleEntry(pending[idx++]);
                    doneInFrame++;
                    if (doneInFrame >= 3) break;
                    var tNow = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
                    if (tNow - t0 >= 7) break;
                }
                if (idx < pending.length) {
                    requestAnimationFrame(processNextChunk);
                } else {
                    try { window.dispatchEvent(new CustomEvent('awraad:tajweeddone')); } catch (err) {}
                }
            }
            if (idx < pending.length) {
                requestAnimationFrame(processNextChunk);
            } else {
                try { window.dispatchEvent(new CustomEvent('awraad:tajweeddone')); } catch (err) {}
            }
        }

        window.applyTajweedToContainer = applyTajweedToContainer;

        function applyTajweedOnBoot() {
            var sections = document.querySelectorAll('.hizb-section, .index-section, .shijra-section');
            if (sections.length > 0) {
                // Only process currently active section (hidden sections will be processed lazily when opened!)
                var activeSec = document.querySelector('.hizb-section.active, .index-section.active, .shijra-section.active');
                if (activeSec) {
                    applyTajweedToContainer(activeSec, false);
                }
                // Also process any standalone .dua-entry outside section wrappers
                document.querySelectorAll('.dua-entry').forEach(function(el) {
                    if (el.dataset.tajweedDone === '1') return;
                    if (!el.closest('.hizb-section, .index-section, .shijra-section')) {
                        processSingleEntry(el);
                    }
                });
            } else {
                applyTajweedToContainer(document, false);
            }
        }

        /* AW_LOCK_NON_DUA_WASL_V1 */
        function lockStandaloneWaslContainers() {
            try {
                document.querySelectorAll(".wasl-wrapper").forEach(function(w) {
                    if (w.closest(".dua-entry, .word-lock, .bashair-nowrap")) return;
                    var p = w.parentElement;
                    if (p) lockAwraadUnbreakablePhrases(p);
                });
            } catch (e) {}
        }
        /* AW_QASEEDA_TAJWEED_MODE_V2_START */
        function applyIqlaabOnlyOnBoot() {
            var entries = document.querySelectorAll(".dua-entry, #burdaStickyChorus");
            for (var i = 0; i < entries.length; i++) {
                var entry = entries[i];
                if (!entry || entry.dataset.awIqlaabDone === "1") continue;
                if (entry.classList && entry.classList.contains("no-tajweed")) continue;
                entry.dataset.awIqlaabDone = "1";
                var targets = entry.querySelectorAll(".qaseeda-misra, .ruled-text");
                var nodes = targets.length ? Array.prototype.slice.call(targets) : [entry];
                var anyChanged = false;
                for (var t = 0; t < nodes.length; t++) {
                    var node = nodes[t];
                    if (!node || (node.classList && node.classList.contains("no-tajweed"))) continue;
                    if (!/[\u0621-\u064A]/.test(node.textContent || "")) continue;
                    var protectedItems = [];
                    var protectList = node.querySelectorAll(".no-tajweed, .repeat-badge, .dua-note, .wasl-wrapper, .bashair-ref, .rub-el-hizb, .rub-hizb-stack, .ayat-sym");
                    var protectNodes = [];
                    for (var pn = 0; pn < protectList.length; pn++) protectNodes.push(protectList[pn]);
                    if (protectNodes.length > 1) {
                        protectNodes.sort(function(a, b) { return (b.compareDocumentPosition(a) & 16) ? -1 : 1; });
                    }
                    for (var pi = 0; pi < protectNodes.length; pi++) {
                        var pel = protectNodes[pi];
                        if (!pel.parentNode) continue;
                        var mk = "###IQ_PROT_" + protectedItems.length + "###";
                        protectedItems.push(pel.outerHTML);
                        pel.parentNode.replaceChild(document.createTextNode(mk), pel);
                    }
                    var origHtml = node.innerHTML;
                    iqlaabRegex.lastIndex = 0;
                    var nextHtml = origHtml.replace(iqlaabRegex, function(match, p1, sep, p2, p3, offset, fullStr) {
                        var cleanP1 = p1.replace(/\u06E2/g, "");
                        var prevChunk = fullStr.slice(Math.max(0, offset - 8), offset).replace(/<[^>]+>/g, "").replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, "");
                        var prevBase = prevChunk.length ? prevChunk.charAt(prevChunk.length - 1) : "";
                        var joinBefore = /[\u0626\u0628\u062A-\u062E\u0633-\u063A\u0641-\u0647\u064A\u06CC\u06A9]/.test(prevBase);
                        var _p1First = cleanP1.replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '').charAt(0); var zwjPre = (joinBefore && _p1First && _p1First !== '\u0621') ? '\u200D' : '';
                        var afterChar = fullStr.charAt(offset + match.length);
                        var joinAfter = /[\u0622-\u064A\u06CC\u06A9]/.test(afterChar);
                        var zwjPost = joinAfter ? "\u200D" : "";
                        if (sep === "") {
                            var meemMid = "<span class=\"tajweed-iqlab-meem aw-iqlab-meem-mid\" aria-hidden=\"true\">\u200C\u06E2</span>";
                            return zwjPre + "<span class=\"tajweed-iqlab tajweed-ghunnah aw-iqlab-mid-host\">" + zwjPre + cleanP1 + p2 + p3 + zwjPost + meemMid + "</span>" + zwjPost;
                        }
                        var meemEnd = "<span class=\"tajweed-iqlab-meem aw-iqlab-meem-end\" aria-hidden=\"true\">\u200C\u06E2</span>";
                        return zwjPre + "<span class=\"tajweed-iqlab tajweed-ghunnah aw-iqlab-end-host\">" + zwjPre + cleanP1 + meemEnd + "</span>" + sep + "<span class=\"tajweed-iqlab tajweed-ghunnah\">" + p2 + p3 + zwjPost + "</span>" + zwjPost;
                    });
                    for (var ri = protectedItems.length - 1; ri >= 0; ri--) {
                        nextHtml = nextHtml.split("###IQ_PROT_" + ri + "###").join(protectedItems[ri]);
                    }
                    if (nextHtml !== origHtml) {
                        node.innerHTML = nextHtml;
                        anyChanged = true;
                    }
                }
                if (anyChanged && typeof lockAwraadUnbreakablePhrases === "function") {
                    lockAwraadUnbreakablePhrases(entry);
                }
            }
        }
        function runTajweedWithPageMode() {
            /* AW_QASEEDA_FULL_MODE_V866 */
            var b = document.body;
            var isQaseeda = Boolean(b && (b.classList.contains("qaseeda-page") || b.classList.contains("qaseeda-burda-page") || b.classList.contains("qaseeda-ghousia-page")));
            var iqlabOnly = Boolean(b && !isQaseeda && b.classList.contains("aw-iqlab-only"));
            var skipAll = Boolean(b && !isQaseeda && b.classList.contains("no-tajweed"));
            if (iqlabOnly) {
                applyIqlaabOnlyOnBoot();
            } else if (!skipAll) {
                applyTajweedOnBoot();
            }
            lockStandaloneWaslContainers();
        }
        if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", runTajweedWithPageMode); }
        else { runTajweedWithPageMode(); }
        /* AW_QASEEDA_TAJWEED_MODE_V2_END */
    } catch (error) { console.error("Tajweed Execution Error: ", error); }
})();

// ==========================================
// PART 6: UI & DYNAMIC PRINT PAGINATION (PRINT-ONLY, ZERO SCREEN LAG)
// ==========================================
(function () {
  const body = document.body;

  if (localStorage.getItem('theme') === 'dark') {
      body.classList.add('dark-mode');
  }

  function applySmartPrintPagination() {
      // Ensure all sections have Tajweed applied before printing
      if (typeof window.applyTajweedToContainer === 'function') {
          window.applyTajweedToContainer(document, true);
      }

      document.querySelectorAll('.smart-page-break').forEach(function(el) { el.remove(); });
      var pageHeight = 980;
      var thresholdSection = pageHeight * 0.50;
      var thresholdDurood = pageHeight * 0.85;

      function getDocOffsetTop(elem) {
          var box = elem.getBoundingClientRect();
          var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          return box.top + scrollTop;
      }

      var container = document.querySelector('.continuous-inner');
      if (!container) return;
      var currentPageTop = getDocOffsetTop(container);
      var reachedFatiha = false;
      var elements = Array.from(document.querySelectorAll('.section-group, .fatiha-dua-wrapper, .dua-entry'));

      elements.forEach(function(el) {
          if (el.offsetHeight === 0 || el.closest('.no-smart-break')) return;

          if (!reachedFatiha) {
              if (el.classList.contains('fatiha-dua-wrapper') || el.textContent.indexOf('فَاتِحَةُ الْأَوْرَادِ') !== -1) {
                  reachedFatiha = true;
                  currentPageTop = getDocOffsetTop(el);
              }
              return;
          }

          var elTop = getDocOffsetTop(el);
          var posOnPage = elTop - currentPageTop;

          while (posOnPage >= pageHeight) {
              currentPageTop += pageHeight;
              posOnPage = elTop - currentPageTop;
          }

          if (posOnPage < 50) return;

          var elHeight = el.offsetHeight;
          var shouldBreak = false;
          var isSection = el.classList.contains('section-group') || el.classList.contains('section-heading');

          if (isSection && posOnPage > thresholdSection && posOnPage < (pageHeight - 20)) { shouldBreak = true; }
          var isDuroodSegment = el.classList.contains('dua-entry') && !isSection;
          if (isDuroodSegment && posOnPage > thresholdDurood && (posOnPage + elHeight) > pageHeight) { shouldBreak = true; }

          if (shouldBreak) {
              var breakDiv = document.createElement('div');
              breakDiv.className = 'smart-page-break';
              el.parentNode.insertBefore(breakDiv, el);
              currentPageTop = getDocOffsetTop(el);
          }
      });
  }

  // Only run heavy print pagination when actually printing (removed slow 800ms window.load reflow)
  window.addEventListener('beforeprint', applySmartPrintPagination);
})();

// ==========================================
// PART 7: GLOBAL ZIKR TIMER (INTEGRATED IN TASBEEH TABS + CROSS-PAGE BACKGROUND + 3X ALLAH.MP3)
// ==========================================
(function() {
    const AUDIO_CANDIDATES = ['./allah.mp3'];
    const REPEAT_TIMES = 3;
    const STORAGE_KEY = 'awraad_zikr_timer_v2';
    let audioCtx = null;
    let decodedBuffer = null;
    let decodePromise = null;
    let activeSources = [];
    let htmlAudio = null, htmlPlaysLeft = 0, playToken = 0, webAudioDoneTimer = null, htmlGapTimer = null, htmlAudioDoneCb = null;
    let tickInterval = null, activeTab = 'counter', introPlaying = false, wasPaused = false;
    let state = { running: false, endTimeMs: 0, remainingSec: 0, lastPresetSec: 0 };

    function loadState() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            if (raw && typeof raw === 'object') {
                state.running = Boolean(raw.running);
                state.endTimeMs = Number(raw.endTimeMs) || 0;
                state.remainingSec = Math.max(0, Math.floor(Number(raw.remainingSec) || 0));
                state.lastPresetSec = Math.max(0, Math.floor(Number(raw.lastPresetSec) || 0));
                if (state.running) {
                    const rem = Math.ceil((state.endTimeMs - Date.now()) / 1000);
                    if (rem <= 0) {
                        state.running = false;
                        state.endTimeMs = 0;
                        state.remainingSec = 0;
                        saveState();
                    } else {
                        state.remainingSec = rem;
                    }
                }
            }
        } catch (e) {}
    }

    function saveState(skipOverlayPush) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
        if (!skipOverlayPush && typeof pushTimerToOverlay === 'function') pushTimerToOverlay();
    }

    function formatMMSS(sec) {
        const safe = Math.max(0, Math.floor(sec || 0));
        const m = Math.floor(safe / 60);
        const s = safe % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function ensureAudioContext() {
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            if (!audioCtx) audioCtx = new AC();
            if (audioCtx.state === 'suspended') {
                audioCtx.resume().catch(function() {});
            }
            return audioCtx;
        } catch (e) {
            return null;
        }
    }

    function preloadDecodedAudio() {
        if (decodedBuffer) return Promise.resolve(decodedBuffer);
        if (decodePromise) return decodePromise;
        const ctx = ensureAudioContext();
        if (!ctx || typeof fetch !== 'function') return Promise.resolve(null);

        function tryNext(idx) {
            if (idx >= AUDIO_CANDIDATES.length) return Promise.resolve(null);
            return fetch(AUDIO_CANDIDATES[idx])
                .then(function(res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.arrayBuffer();
                })
                .then(function(buf) {
                    return new Promise(function(resolve, reject) {
                        ctx.decodeAudioData(buf.slice(0), resolve, reject);
                    });
                })
                .then(function(audioBuf) {
                    decodedBuffer = audioBuf;
                    return audioBuf;
                })
                .catch(function() {
                    return tryNext(idx + 1);
                });
        }

        decodePromise = tryNext(0).then(function(b) {
            if (!b) decodePromise = null;
            return b;
        });
        return decodePromise;
    }

    function ensureHtmlAudio() {
        if (!htmlAudio) {
            htmlAudio = new Audio(AUDIO_CANDIDATES[0]);
            htmlAudio.preload = 'auto';
            htmlAudio.addEventListener('ended', function() {
                const tok = htmlAudio._awPlayToken;
                if (tok !== playToken) return;
                if (htmlPlaysLeft > 0) {
                    htmlPlaysLeft--;
                    htmlGapTimer = setTimeout(function() {
                        htmlGapTimer = null;
                        if (tok !== playToken) return;
                        htmlAudio.currentTime = 0;
                        const p = htmlAudio.play();
                        if (p && typeof p.catch === 'function') p.catch(function() {
                            if (tok !== playToken) return;
                            htmlPlaysLeft = 0; const cb = htmlAudioDoneCb; htmlAudioDoneCb = null;
                            if (typeof cb === 'function') cb();
                        });
                    }, 220);
                } else {
                    const cb = htmlAudioDoneCb; htmlAudioDoneCb = null;
                    if (typeof cb === 'function') cb();
                }
            });
        }
        return htmlAudio;
    }

    function unlockAudioOnTap() {
        ensureAudioContext();
        preloadDecodedAudio();
        try {
            const a = ensureHtmlAudio();
            if (!a._awraadUnlocked) {
                const prevMuted = a.muted;
                a.muted = true;
                const p = a.play();
                if (p && typeof p.then === 'function') {
                    p.then(function() {
                        a.pause();
                        a.currentTime = 0;
                        a.muted = prevMuted;
                        a._awraadUnlocked = true;
                    }).catch(function() {
                        a.muted = prevMuted;
                    });
                }
            }
        } catch (e) {}
    }

    function stopDuroodAudio() {
        playToken++;
        if (webAudioDoneTimer) { clearTimeout(webAudioDoneTimer); webAudioDoneTimer = null; }
        if (htmlGapTimer) { clearTimeout(htmlGapTimer); htmlGapTimer = null; }
        htmlAudioDoneCb = null;
        activeSources.forEach(function(src) { try { src.onended = null; src.stop(0); } catch (e) {} try { src.disconnect(); } catch (e) {} });
        activeSources = []; htmlPlaysLeft = 0;
        if (htmlAudio) { try { htmlAudio.pause(); htmlAudio.currentTime = 0; } catch (e) {} }
    }
    function playHtmlFallbackThreeTimes(tok, onComplete) {
        let done = false;
        const fin = function() { if (done || tok !== playToken) return; done = true; htmlAudioDoneCb = null; if (typeof onComplete === 'function') onComplete(); };
        try {
            const a = ensureHtmlAudio();
            a._awraadUnlocked = true; a._awPlayToken = tok; htmlAudioDoneCb = fin;
            a.muted = false; a.currentTime = 0; htmlPlaysLeft = REPEAT_TIMES - 1;
            const p = a.play();
            if (p && typeof p.catch === 'function') p.catch(function() { htmlPlaysLeft = 0; fin(); });
        } catch (e) { fin(); }
    }
    function playDuroodThreeTimes(onComplete, skipVibrate) {
        stopDuroodAudio();
        const tok = playToken; let done = false;
        const fin = function() { if (done || tok !== playToken) return; done = true; if (webAudioDoneTimer) { clearTimeout(webAudioDoneTimer); webAudioDoneTimer = null; } if (typeof onComplete === 'function') onComplete(); };
        if (!skipVibrate) { try { if (localStorage.getItem('tasbeeh_vibrate') !== 'false' && navigator && typeof navigator.vibrate === 'function') navigator.vibrate([180, 100, 180, 100, 220]); } catch (e) {} }
        const ctx = ensureAudioContext();
        if (ctx) {
            preloadDecodedAudio().then(function(buf) {
                if (tok !== playToken) return;
                if (!buf) { playHtmlFallbackThreeTimes(tok, fin); return; }
                const startPlay = function() {
                    if (tok !== playToken) return;
                    const now = ctx.currentTime + 0.05, gap = 0.25, dur = buf.duration || 0;
                    for (let i = 0; i < REPEAT_TIMES; i++) {
                        const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
                        if (i === REPEAT_TIMES - 1) src.onended = fin;
                        src.start(now + i * (dur + gap)); activeSources.push(src);
                    }
                    webAudioDoneTimer = setTimeout(fin, Math.max(800, Math.ceil(((REPEAT_TIMES * dur) + ((REPEAT_TIMES - 1) * gap) + 0.65) * 1000)));
                };
                if (ctx.state === 'suspended') ctx.resume().then(startPlay).catch(function() { playHtmlFallbackThreeTimes(tok, fin); });
                else startPlay();
            }).catch(function() { playHtmlFallbackThreeTimes(tok, fin); });
        } else { playHtmlFallbackThreeTimes(tok, fin); }
    }

    function getInputSeconds() {
        const minInp = document.getElementById('tbTimerMin');
        const secInp = document.getElementById('tbTimerSec');
        const m = Math.max(0, Math.min(999, parseInt(minInp && minInp.value, 10) || 0));
        const s = Math.max(0, Math.min(59, parseInt(secInp && secInp.value, 10) || 0));
        return (m * 60) + s;
    }

    function setInputSeconds(totalSec) {
        const minInp = document.getElementById('tbTimerMin');
        const secInp = document.getElementById('tbTimerSec');
        const safe = Math.max(0, Math.floor(totalSec || 0));
        const m = Math.floor(safe / 60);
        const s = safe % 60;
        if (minInp) minInp.value = safe > 0 ? String(m).padStart(2, '0') : '';
        if (secInp) secInp.value = safe > 0 ? String(s).padStart(2, '0') : '';
    }

    function syncUI(justCompleted) {
        const secToShow = state.running
            ? state.remainingSec
            : (state.remainingSec > 0 ? state.remainingSec : getInputSeconds());
        const text = formatMMSS(secToShow);

        const disp = document.getElementById('tbTimerDisplay');
        if (disp) {
            disp.textContent = text;
            disp.classList.toggle('is-running', state.running);
            disp.classList.toggle('is-done', Boolean(justCompleted));
        }

        const startBtn = document.getElementById('tbTimerStartBtn');
        if (startBtn) {
            startBtn.textContent = introPlaying ? 'Stop' : (state.running ? 'Pause' : (wasPaused && state.remainingSec > 0 ? 'Resume' : 'Start'));
            startBtn.classList.toggle('is-paused-mode', state.running || introPlaying);
        }
        const statusEl = document.getElementById('tbTimerStatus');
        if (statusEl) {
            if (justCompleted) statusEl.textContent = 'Completed • Playing 3x Allah audio';
            else if (introPlaying) statusEl.textContent = 'Starting • Playing 3x Allah audio...';
            else if (state.running) statusEl.textContent = 'Running in background • Safe to minimize';
            else if (wasPaused && state.remainingSec > 0) statusEl.textContent = 'Paused • Tap Resume to continue';
            else statusEl.textContent = '3x Allah audio on start & finish';
        }

        const tabBadge = document.getElementById('tbTimerTabBadge');
        if (tabBadge) {
            if (state.running || state.remainingSec > 0) {
                tabBadge.textContent = text;
                tabBadge.style.display = 'inline-flex';
            } else {
                tabBadge.textContent = '';
                tabBadge.style.display = 'none';
            }
        }

        const minBadge = document.getElementById('minimizedTimerBadge');
        if (minBadge) {
            if (state.running || state.remainingSec > 0) {
                minBadge.textContent = '⏱ ' + text;
                minBadge.style.display = 'inline-flex';
            } else {
                minBadge.textContent = '';
                minBadge.style.display = 'none';
            }
        }

        document.querySelectorAll('.aw-open-zikr-timer-btn').forEach(function(btn) {
            btn.textContent = state.running ? ('⏱️ Timer: ' + text) : '⏱️ Zikr Timer';
            btn.classList.toggle('is-running', state.running);
        });
    }

    function stopTick() {
        if (tickInterval) {
            clearInterval(tickInterval);
            tickInterval = null;
        }
    }

    function handleTick() {
        if (!state.running) {
            stopTick();
            return;
        }
        const rem = Math.max(0, Math.ceil((state.endTimeMs - Date.now()) / 1000));
        if (rem !== state.remainingSec) {
            state.remainingSec = rem;
            saveState();
        }
        if (rem <= 0) {
            state.running = false;
            wasPaused = false;
            state.endTimeMs = 0;
            state.remainingSec = 0;
            saveState();
            stopTick();
            syncUI(true);
            const plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
            if (document.hidden && plg && typeof plg.getState === 'function') {
                plg.getState().then(function(st) {
                    const handled = Boolean(st && (st.overlayRunning || (st.timerCompletedAt && (Date.now() - st.timerCompletedAt) < 15000)));
                    if (!handled) playDuroodThreeTimes();
                }).catch(function() { playDuroodThreeTimes(); });
            } else { playDuroodThreeTimes(); }
        } else {
            syncUI(false);
        }
    }

    function startTick() {
        stopTick();
        tickInterval = setInterval(handleTick, 350);
    }

    function startOrPause() {
        if (introPlaying) { introPlaying = false; stopDuroodAudio(); syncUI(false); return; }
        if (state.running) {
            unlockAudioOnTap();
            state.remainingSec = Math.max(0, Math.ceil((state.endTimeMs - Date.now()) / 1000));
            state.running = false; wasPaused = state.remainingSec > 0; state.endTimeMs = 0;
            stopTick(); saveState(); syncUI(false); return;
        }
        stopDuroodAudio();
        const inp = getInputSeconds();
        let sec = (wasPaused && state.remainingSec > 0) ? state.remainingSec : (inp > 0 ? inp : (state.remainingSec > 0 ? state.remainingSec : (state.lastPresetSec > 0 ? state.lastPresetSec : 60)));
        if (sec <= 0) sec = 60;
        setInputSeconds(sec);
        if (wasPaused) {
            unlockAudioOnTap(); wasPaused = false; state.lastPresetSec = sec; state.remainingSec = sec;
            state.endTimeMs = Date.now() + (sec * 1000); state.running = true; saveState(); startTick(); syncUI(false); return;
        }
        ensureAudioContext(); preloadDecodedAudio();
        state.lastPresetSec = sec; state.remainingSec = sec; state.endTimeMs = 0; state.running = false; introPlaying = true;
        saveState(); syncUI(false);
        const startSec = sec;
        playDuroodThreeTimes(function() {
            if (!introPlaying) return;
            introPlaying = false; wasPaused = false; state.remainingSec = startSec;
            state.endTimeMs = Date.now() + (startSec * 1000); state.running = true; saveState(); startTick(); syncUI(false);
        }, true);
    }
    function resetTimer() {
        introPlaying = false; wasPaused = false; stopTick(); stopDuroodAudio();
        state.running = false; state.endTimeMs = 0; state.remainingSec = 0;
        saveState(); setInputSeconds(0); syncUI(false);
    }

    function switchTab(tabName) {
        activeTab = (tabName === 'timer') ? 'timer' : 'counter';
        const btnCounter = document.getElementById('tbTabCounter');
        const btnTimer = document.getElementById('tbTabTimer');
        const panCounter = document.getElementById('tasbeehPanelCounter');
        const panTimer = document.getElementById('tasbeehPanelTimer');
        const titleEl = document.getElementById('tasbeehDragTitleText');
        const isTimer = activeTab === 'timer';

        if (btnCounter) { btnCounter.classList.toggle('active', !isTimer); btnCounter.setAttribute('aria-selected', String(!isTimer)); }
        if (btnTimer) { btnTimer.classList.toggle('active', isTimer); btnTimer.setAttribute('aria-selected', String(isTimer)); }
        if (panCounter) panCounter.classList.toggle('active', !isTimer);
        if (panTimer) panTimer.classList.toggle('active', isTimer);
        if (titleEl) titleEl.textContent = isTimer ? 'Zikr Timer' : 'Tasbeeh Counter';
        syncUI(false);

        // Keep detached window cleanly inside viewport bounds after tab height change
        const modal = document.getElementById('tasbeehModal');
        if (modal && modal.classList.contains('show') && !modal.classList.contains('aw-tasbeeh-dock-full')) {
            requestAnimationFrame(function() {
                if (typeof refreshTasbeehLayoutRef === 'function') refreshTasbeehLayoutRef();
            });
        }
    }

    function attachPanelSteppers(panel) {
        if (!panel) return;
        const specs = [
            { sel: '#tbTimerMin', min: 0, max: 999, wrap: false, label: 'Min' },
            { sel: '#tbTimerSec', min: 0, max: 59, wrap: true, label: 'Sec' }
        ];
        specs.forEach(function(spec) {
            const inp = panel.querySelector(spec.sel);
            if (!inp || inp.closest('.mobile-timer-stepper')) return;
            inp.setAttribute('inputmode', 'numeric');

            const box = document.createElement('div');
            box.className = 'mobile-timer-stepper aw-tb-stepper';

            const upBtn = document.createElement('button');
            upBtn.type = 'button';
            upBtn.className = 'mobile-timer-btn mobile-timer-up';
            upBtn.setAttribute('aria-label', 'Increase ' + spec.label);
            upBtn.innerHTML = '&#9650;';

            const downBtn = document.createElement('button');
            downBtn.type = 'button';
            downBtn.className = 'mobile-timer-btn mobile-timer-down';
            downBtn.setAttribute('aria-label', 'Decrease ' + spec.label);
            downBtn.innerHTML = '&#9660;';

            const unitLbl = document.createElement('span');
            unitLbl.className = 'mobile-timer-unit';
            unitLbl.textContent = spec.label;

            function stepValue(delta) {
                if (state.running) {
                    state.running = false;
                    state.endTimeMs = 0;
                    stopTick();
                }
                let cur = parseInt(inp.value, 10);
                if (isNaN(cur)) cur = 0;
                let next = cur + delta;
                if (spec.wrap) {
                    if (next > spec.max) next = spec.min;
                    if (next < spec.min) next = spec.max;
                } else {
                    next = Math.max(spec.min, Math.min(spec.max, next));
                }
                inp.value = String(next).padStart(2, '0');
                state.remainingSec = getInputSeconds();
                saveState();
                syncUI(false);
            }

            function bindHold(btn, delta) {
                let holdDelay = null;
                let holdRepeat = null;
                function stopHold() {
                    if (holdDelay) { clearTimeout(holdDelay); holdDelay = null; }
                    if (holdRepeat) { clearInterval(holdRepeat); holdRepeat = null; }
                }
                btn.addEventListener('pointerdown', function(ev) {
                    ev.preventDefault();
                    stepValue(delta);
                    stopHold();
                    holdDelay = setTimeout(function() {
                        holdRepeat = setInterval(function() { stepValue(delta); }, 110);
                    }, 360);
                });
                btn.addEventListener('pointerup', stopHold);
                btn.addEventListener('pointerleave', stopHold);
                btn.addEventListener('pointercancel', stopHold);
            }

            bindHold(upBtn, 1);
            bindHold(downBtn, -1);

            inp.addEventListener('input', function() {
                if (!state.running) {
                    state.remainingSec = getInputSeconds();
                    saveState();
                    syncUI(false);
                }
            });

            inp.parentNode.insertBefore(box, inp);
            box.appendChild(upBtn);
            box.appendChild(inp);
            box.appendChild(downBtn);
            box.appendChild(unitLbl);
        });
    }

    function bindUI() {
        const panel = document.getElementById('tasbeehPanelTimer');
        if (!panel || panel.dataset.awTimerBound === '1') {
            syncUI(false);
            return;
        }
        panel.dataset.awTimerBound = '1';
        attachPanelSteppers(panel);

        const tabsWrap = document.getElementById('tasbeehModeTabs');
        if (tabsWrap) {
            tabsWrap.addEventListener('click', function(ev) {
                const btn = ev.target && ev.target.closest ? ev.target.closest('.aw-tb-tab-btn') : null;
                if (!btn) return;
                switchTab(btn.getAttribute('data-tb-tab'));
            });
        }

        panel.querySelectorAll('.aw-tb-preset-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                unlockAudioOnTap();
                stopDuroodAudio();
                const sec = parseInt(btn.getAttribute('data-sec'), 10) || 60;
                state.running = false;
                state.endTimeMs = 0;
                stopTick();
                introPlaying = false; wasPaused = false; stopDuroodAudio();
                state.remainingSec = sec;
                state.lastPresetSec = sec;
                setInputSeconds(sec);
                saveState();
                syncUI(false);
            });
        });

        const startBtn = document.getElementById('tbTimerStartBtn');
        const resetBtn = document.getElementById('tbTimerResetBtn');
        if (startBtn) startBtn.addEventListener('click', startOrPause);
        if (resetBtn) resetBtn.addEventListener('click', resetTimer);

        if (state.remainingSec > 0) {
            setInputSeconds(state.remainingSec);
        }
        switchTab(activeTab);
        syncUI(false);
    }

    function openTasbeehOnTimerTab(presetSec) {
        if (typeof window.__awEnsureTasbeehModal === 'function') {
            window.__awEnsureTasbeehModal();
        }
        bindUI();
        if (typeof presetSec === 'number' && presetSec > 0 && !state.running) {
            state.remainingSec = presetSec;
            state.lastPresetSec = presetSec;
            setInputSeconds(presetSec);
            saveState();
        }
        switchTab('timer');

        const modal = document.getElementById('tasbeehModal');
        const box = document.getElementById('tasbeehContentBox');
        const minBar = document.getElementById('tasbeehMinimized');
        if (!modal) return;
        if (minBar) minBar.style.display = 'none';

        if (!modal.classList.contains('show')) {
            modal.classList.add('aw-tasbeeh-dock-full', 'show');
            if (box) {
                box.style.left = '';
                box.style.top = '';
                box.style.transform = '';
            }
            if (typeof window.awraadSyncTasbeehDockState === 'function') {
                window.awraadSyncTasbeehDockState();
            }
        }
        syncUI(false);
    }

    function getTimerBridgeState() {
        let rem = state.remainingSec, isRun = state.running, endMs = state.endTimeMs;
        if (isRun) {
            const d = Math.ceil((endMs - Date.now()) / 1000);
            if (d <= 0) { isRun = false; endMs = 0; rem = 0; } else { rem = d; }
        }
        return { activeTab: activeTab, timerRunning: isRun, timerEndTimeMs: endMs, timerRemainingSec: rem, timerLastPresetSec: state.lastPresetSec || 300 };
    }
    function pushTimerToOverlay() {
        if (typeof window.awraadSyncTasbeehOverlay === 'function') { window.awraadSyncTasbeehOverlay(); return; }
        try {
            const plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
            if (plg && typeof plg.updateOverlay === 'function') plg.updateOverlay(getTimerBridgeState()).catch(function() {});
        } catch (e) {}
    }
    function applyExternalState(st) {
        if (!st || typeof st !== 'object') return;
        if (typeof st.activeTab === 'string') activeTab = st.activeTab === 'timer' ? 'timer' : 'counter';
        if (typeof st.timerLastPresetSec === 'number' && st.timerLastPresetSec > 0) state.lastPresetSec = Math.floor(st.timerLastPresetSec);
        const inRun = Boolean(st.timerRunning), inEnd = Number(st.timerEndTimeMs) || 0, inRem = Math.max(0, Math.floor(Number(st.timerRemainingSec) || 0));
        introPlaying = false;
        if (inRun && inEnd > Date.now()) { wasPaused = false; state.running = true; state.endTimeMs = inEnd; state.remainingSec = Math.max(1, Math.ceil((inEnd - Date.now()) / 1000)); startTick(); }
        else { state.running = false; state.endTimeMs = 0; state.remainingSec = inRun ? 0 : inRem; wasPaused = (!inRun && inRem > 0); stopTick(); }
        saveState(true); setInputSeconds(state.remainingSec); switchTab(activeTab); syncUI(false);
    }
    window.__awZikrTimer = { bindUI: bindUI, switchTab: switchTab, openTimer: openTasbeehOnTimerTab, syncUI: syncUI, getState: getTimerBridgeState, applyExternalState: applyExternalState };
    window.awraadOpenTasbeehTimer = openTasbeehOnTimerTab;

    document.addEventListener('click', function(ev) {
        const btn = ev.target && ev.target.closest ? ev.target.closest('.aw-open-zikr-timer-btn') : null;
        if (!btn) return;
        ev.preventDefault();
        openTasbeehOnTimerTab();
    });

    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && state.running) handleTick();
    });

    function bootZikrTimer() {
        loadState();
        if (state.running) {
            startTick();
        }
        bindUI();
        syncUI(false);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootZikrTimer);
    } else {
        bootZikrTimer();
    }
})();

// ==========================================
// PART 8: FAST HASH NAVIGATION (INSTANT SECTION TOGGLE + LAZY TAJWEED)
// ==========================================
(function() {
    function showActiveSection() {
        var hash = window.location.hash;
        if (hash.startsWith('#t-')) return;

        var sections = document.querySelectorAll('.hizb-section, .index-section, .shijra-section');
        if (!sections.length) return;

        var activeSection = null;
        if (hash && !hash.startsWith('#t-')) {
            try {
                activeSection = document.querySelector(hash);
            } catch (err) {}
        }

        if (!activeSection) {
            activeSection = document.getElementById('main-menu') ||
                            document.getElementById('index-menu') ||
                            document.getElementById('default-view') ||
                            sections[0];
        }

        sections.forEach(function(section) {
            if (section === activeSection) {
                section.classList.add('active');
            } else if (section.classList.contains('active')) {
                section.classList.remove('active');
            }
        });

        var hasPendingResume = false;
        try {
            var rawR = localStorage.getItem('awraad_pending_resume_v3') || sessionStorage.getItem('awraad_resume_scroll_target');
            if (rawR) {
                var parsedR = JSON.parse(rawR);
                if (parsedR && (!parsedR.expiresAt || Date.now() < parsedR.expiresAt)) {
                    hasPendingResume = true;
                }
            }
        } catch (err) {}
        /* AW_KEEP_SCROLL_ON_UNWIND_V1 */
        if (!hasPendingResume && !(window.__awSuppressTasbeehPopUntil && Date.now() < window.__awSuppressTasbeehPopUntil)) {
            window.scrollTo(0, 0);
        }

        // Lazily apply Tajweed only to the newly opened section (after paint for instant switch!)
        if (activeSection && typeof window.applyTajweedToContainer === 'function') {
            requestAnimationFrame(function() {
                window.applyTajweedToContainer(activeSection, false);
            });
        }

        try {
            window.dispatchEvent(new CustomEvent('awraad:sectionchange', {
                detail: { id: activeSection ? (activeSection.id || '') : '' }
            }));
        } catch (err) {}
    }

    window.showActiveSection = showActiveSection;

    document.addEventListener('click', function (e) {
        var anchor = e.target.closest('a');
        if (!anchor) return;

        var href = anchor.getAttribute('href');
        if (!href || href === '#' || href.startsWith('javascript:')) return;

        if (anchor.id === 'openTasbeehBtn' || anchor.id === 'openPrayerTimesBtn' || anchor.id === 'openSettingsBtn' || anchor.id === 'openLiveSessionBtn' || anchor.id === 'openEventsCalendarBtn' || anchor.id === 'openBookmarksBtn' || anchor.id === 'addCurrentBookmarkBtn' || anchor.id === 'openQuickSearchDrawerBtn' || anchor.id === 'openAutoScrollBtn' || anchor.id === 'langToggleBtn') return;

        if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
            e.preventDefault();
            return;
        }

        let currentPath = window.location.pathname.split('/').pop().toLowerCase();
        if (currentPath === '' || currentPath === '/') currentPath = 'index.html';

        let linkPathFull = href.split('#')[0].toLowerCase();
        let linkPath = linkPathFull.split('/').pop();

        let isSamePage = (linkPath === '' || linkPath === currentPath);
        let hasHash = href.includes('#') && href.split('#')[1] !== '';

        if (isSamePage && hasHash) {
            e.preventDefault();
            try {
                if (typeof window.awraadFlushReadingProgress === 'function') {
                    window.awraadFlushReadingProgress();
                }
            } catch (err) {}
            var targetId = '#' + href.split('#')[1];
            if (window.location.hash !== targetId) {
                history.pushState(null, null, targetId);
            }
            showActiveSection();
        }
    });

    window.addEventListener('hashchange', function() {
        if (!window.location.hash.startsWith('#t-')) {
            showActiveSection();
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showActiveSection);
    } else {
        showActiveSection();
    }
})();

// ==========================================
// PART 9: LANGUAGE TOGGLE SYSTEM (URDU / ENGLISH)
// ==========================================
(function() {
    function initLangToggle() {
        const navbarRight = document.querySelector('.nav-right');
        
        // Bulletproof check for CX Explorer Android
        // Check if it's the Tajweed Explanation page via URL OR if language elements exist
        let currentUrl = window.location.href.toLowerCase();
        let isTajweedPage = currentUrl.indexOf('tajweed_coding_explanation') !== -1;
        let hasLangElements = document.querySelectorAll('.lang-ur, .lang-en').length > 0;
        
        if (!isTajweedPage && !hasLangElements) return; // Sirf Explanation page par chalay ga
        if (!navbarRight || document.getElementById('langToggleBtn')) return;

        const langBtn = document.createElement('button');
        langBtn.id = 'langToggleBtn';
        langBtn.className = 'nav-btn';
        langBtn.title = 'Switch Language (Urdu/English)';
        langBtn.innerText = 'EN / اردو';
        
        navbarRight.insertBefore(langBtn, navbarRight.firstChild);

        let currentLang = localStorage.getItem('guide_lang') || 'ur';
        setLanguage(currentLang);

        langBtn.addEventListener('click', function() {
            currentLang = currentLang === 'ur' ? 'en' : 'ur';
            localStorage.setItem('guide_lang', currentLang);
            setLanguage(currentLang);
        });

        function setLanguage(lang) {
            const urElements = document.querySelectorAll('.lang-ur');
            const enElements = document.querySelectorAll('.lang-en');
            
            if (lang === 'en') {
                urElements.forEach(el => el.style.display = 'none');
                enElements.forEach(el => el.style.display = 'block');
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.setAttribute('lang', 'en');
                langBtn.innerText = 'اردو';
            } else {
                enElements.forEach(el => el.style.display = 'none');
                urElements.forEach(el => el.style.display = 'block');
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.setAttribute('lang', 'ur');
                langBtn.innerText = 'English';
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLangToggle);
    } else {
        initLangToggle();
    }
})();
// ==========================================
// PART 10: LAZY DISPLAY SETTINGS SYSTEM (ON-DEMAND FONTS, BRIGHTNESS, TAJWEED TOGGLE, ADAPTIVE THEME, PALETTE, HIJRI CORRECTION)
// ==========================================
(function() {
    let wakeLockSentinel = null;
    let settingsModalInitialized = false;
    const loadedFonts = { "'Amiri', serif": true };

    const NOTO_NASTALIQ_URL = "./local-fonts.css";
    const GULZAR_URL = "./local-fonts.css";
    const NOTO_NASKH_URL = "./local-fonts.css";

    const FONT_STYLESHEETS = {
        "'Amiri Quran', serif": "./local-fonts.css",
        "'Scheherazade New', serif": "./local-fonts.css",
        "'Lateef', serif": "./local-fonts.css",
        "'Noto Naskh Arabic', serif": NOTO_NASKH_URL,
        "'Aref Ruqaa', serif": "./local-fonts.css",
        "'Harmattan', sans-serif": "./local-fonts.css",
        "'Reem Kufi', sans-serif": "./local-fonts.css",
        "'Mirza', serif": "./local-fonts.css",
        "'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Munsif Noori Kasheeda', 'Jameel Noori Nastaleeq Kasheeda', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Faiz Lahori Nastaleeq', 'Jameel Noori Nastaleeq', 'Gulzar', 'Noto Nastaliq Urdu', serif": [GULZAR_URL, NOTO_NASTALIQ_URL],
        "'Mehr Nastaliq Web', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'AlQalam Taj Nastaleeq', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Alvi Nastaleeq', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Noto Nastaliq Urdu', serif": NOTO_NASTALIQ_URL,
        "'Gulzar', serif": GULZAR_URL,
        "'Nafees Web Naskh', 'Noto Naskh Arabic', serif": NOTO_NASKH_URL
    };

    const URDU_STYLE_CLASSES = [
        'urdu-style-siasat',
        'urdu-style-munsif',
        'urdu-style-faiz',
        'urdu-style-mehr',
        'urdu-style-nafees'
    ];

    /* === AW_ARABIC_CALLIGRAPHY_FONTS_V882_LIST_START === */
    const ARABIC_STYLE_CLASSES = [
        'arabic-style-naskh',
        'arabic-style-muhaqqaq',
        'arabic-style-thuluth',
        'arabic-style-ruqaa',
        'arabic-style-kufi',
        'arabic-style-nastaliq'
    ];

    const ALLOWED_ARABIC_FONTS = new Set([
        "'Amiri', serif",
        "'Amiri Quran', serif",
        "'Noto Naskh Arabic', serif",
        "'Scheherazade New', serif",
        "'Amiri Quran', 'Mirza', serif",
        "'Mirza', serif",
        "'Aref Ruqaa', serif",
        "'Reem Kufi', serif",
        "'Gulzar', serif",
        "'Harmattan', serif",
        "'Lateef', serif"
    ]);

    function getArabicStyleClass(fontVal) {
        if (!fontVal) return '';
        if (fontVal === "'Amiri Quran', 'Mirza', serif") return 'arabic-style-muhaqqaq';
        if (fontVal === "'Noto Naskh Arabic', serif") return 'arabic-style-naskh';
        if (fontVal === "'Mirza', serif") return 'arabic-style-thuluth';
        if (fontVal === "'Aref Ruqaa', serif") return 'arabic-style-ruqaa';
        if (fontVal === "'Reem Kufi', serif") return 'arabic-style-kufi';
        if (fontVal === "'Gulzar', serif") return 'arabic-style-nastaliq';
        return '';
    }
    /* === AW_ARABIC_CALLIGRAPHY_FONTS_V882_LIST_END === */

    function normalizeArabicFontValue(fontVal) {
        if (!fontVal || !ALLOWED_ARABIC_FONTS.has(fontVal)) return null;
        return fontVal === "'Amiri', serif" ? null : fontVal;
    }

    function normalizeUrduFontValue(fontVal) {
        if (!fontVal) return null;
        if (fontVal === "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif") {
            return "'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif";
        }
        return fontVal;
    }

    function getUrduStyleClass(fontVal) {
        if (!fontVal) return '';
        if (fontVal.includes('Siasat')) return 'urdu-style-siasat';
        if (fontVal.includes('Munsif')) return 'urdu-style-munsif';
        if (fontVal.includes('Faiz')) return 'urdu-style-faiz';
        if (fontVal.includes('Mehr')) return 'urdu-style-mehr';
        if (fontVal.includes('Nafees')) return 'urdu-style-nafees';
        return '';
    }

    function ensureFontLoaded(fontFamily) {
        if (!fontFamily || loadedFonts[fontFamily]) return;
        /* AW_LOCAL_FONT_LINK_GUARD_V2 */
        if (document.querySelector('link[rel="stylesheet"][href*="local-fonts.css"]')) {
            const _e = FONT_STYLESHEETS[fontFamily];
            const _u = Array.isArray(_e) ? _e : [_e];
            if (_u.every(function (x) { return !x || String(x).indexOf('local-fonts.css') !== -1; })) {
                loadedFonts[fontFamily] = true;
                return;
            }
        }
        const entry = FONT_STYLESHEETS[fontFamily];
        if (!entry) return;
        loadedFonts[fontFamily] = true;
        const urls = Array.isArray(entry) ? entry : [entry];
        urls.forEach((url) => {
            if (loadedFonts[url]) return;
            loadedFonts[url] = true;
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = url;
            document.head.appendChild(link);
        });
    }
    window.awraadEnsureFontLoaded = ensureFontLoaded;

    const COLOR_PALETTES = [
        { primary: '#F44336', shades: ['#FFEBEE','#FFCDD2','#EF9A9A','#E57373','#EF5350','#F44336','#E53935','#D32F2F','#C62828','#B71C1C'] },
        { primary: '#E91E63', shades: ['#FCE4EC','#F8BBD0','#F48FB1','#F06292','#EC407A','#E91E63','#D81B60','#C2185B','#AD1457','#880E4F'] },
        { primary: '#9C27B0', shades: ['#F3E5F5','#E1BEE7','#CE93D8','#BA68C8','#AB47BC','#9C27B0','#8E24AA','#7B1FA2','#6A1B9A','#4A148C'] },
        { primary: '#673AB7', shades: ['#EDE7F6','#D1C4E9','#B39DDB','#9575CD','#7E57C2','#673AB7','#5E35B1','#512DA8','#4527A0','#311B92'] },
        { primary: '#3F51B5', shades: ['#E8EAF6','#C5CAE9','#9FA8DA','#7986CB','#5C6BC0','#3F51B5','#3949AB','#303F9F','#283593','#1A237E'] },
        { primary: '#2196F3', shades: ['#E3F2FD','#BBDEFB','#90CAF9','#64B5F6','#42A5F5','#2196F3','#1E88E5','#1976D2','#1565C0','#0D47A1'] },
        { primary: '#03A9F4', shades: ['#E1F5FE','#B3E5FC','#81D4FA','#4FC3F7','#29B6F6','#03A9F4','#039BE5','#0288D1','#0277BD','#01579B'] },
        { primary: '#00BCD4', shades: ['#E0F7FA','#B2EBF2','#80DEEA','#4DD0E1','#26C6DA','#00BCD4','#00ACC1','#0097A7','#00838F','#006064'] },
        { primary: '#009688', shades: ['#E0F2F1','#B2DFDB','#80CBC4','#4DB6AC','#26A69A','#009688','#00897B','#00796B','#00695C','#004D40'] },
        { primary: '#4CAF50', shades: ['#E8F5E9','#C8E6C9','#A5D6A7','#81C784','#66BB6A','#4CAF50','#43A047','#388E3C','#2E7D32','#1B5E20'] },
        { primary: '#8BC34A', shades: ['#F1F8E9','#DCEDC8','#C5E1A5','#AED581','#9CCC65','#8BC34A','#7CB342','#689F38','#558B2F','#33691E'] },
        { primary: '#CDDC39', shades: ['#F9FBE7','#F0F4C3','#E6EE9C','#DCE775','#D4E157','#CDDC39','#C0CA33','#AFB42B','#9E9D24','#827717'] },
        { primary: '#FFEB3B', shades: ['#FFFDE7','#FFF9C4','#FFF59D','#FFF176','#FFEE58','#FFEB3B','#FDD835','#FBC02D','#F9A825','#F57F17'] },
        { primary: '#FFC107', shades: ['#FFF8E1','#FFECB3','#FFE082','#FFD54F','#FFCA28','#FFC107','#FFB300','#FFA000','#FF8F00','#FF6F00'] },
        { primary: '#FF9800', shades: ['#FFF3E0','#FFE0B2','#FFCC80','#FFB74D','#FFA726','#FF9800','#FB8C00','#F57C00','#EF6C00','#E65100'] },
        { primary: '#FF5722', shades: ['#FBE9E7','#FFCCBC','#FFAB91','#FF8A65','#FF7043','#FF5722','#F4511E','#E64A19','#D84315','#BF360C'] },
        { primary: '#795548', shades: ['#EFEBE9','#D7CCC8','#BCAAA4','#A1887F','#8D6E63','#795548','#6D4C41','#5D4037','#4E342E','#3E2723'] },
        { primary: '#9E9E9E', shades: ['#FFFFFF','#FAF4E5','#F5F5F5','#E0E0E0','#BDBDBD','#9E9E9E','#757575','#424242','#1E1E1E','#000000'] },
        { primary: '#607D8B', shades: ['#ECEFF1','#CFD8DC','#B0BEC5','#90A4AE','#78909C','#607D8B','#546E7A','#455A64','#37474F','#263238'] }
    ];

    function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        return {
            r: parseInt(clean.substring(0, 2), 16),
            g: parseInt(clean.substring(2, 4), 16),
            b: parseInt(clean.substring(4, 6), 16)
        };
    }

    function rgbToHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h = 0, s = 0, l = (max + min) / 2;
        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h *= 60;
        }
        return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
    }

    function getRelativeLuminance(r, g, b) {
        const toLin = (c) => {
            const v = c / 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        };
        return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
    }

    function computeAdaptiveTheme(bgHex) {
        const { r, g, b } = hexToRgb(bgHex);
        const { h, s, l } = rgbToHsl(r, g, b);
        const lum = getRelativeLuminance(r, g, b);
        const isDarkBg = lum < 0.28;
        const isNeutral = s < 10;

        if (!isDarkBg) {
            const cardL = l > 94 ? l - 4 : Math.min(l + 6, 98);
            const navL = Math.max(l - 5, 76);
            const borderL = Math.max(l - 34, 28);
            return {
                isDarkBg: false,
                text: isNeutral ? '#111111' : `hsl(${h}, ${Math.min(s, 45)}%, 14%)`,
                cardBg: isNeutral ? `hsl(0, 0%, ${cardL}%)` : `hsl(${h}, ${Math.min(s, 42)}%, ${cardL}%)`,
                cardText: isNeutral ? '#1a365d' : `hsl(${h}, ${Math.min(s, 65)}%, 18%)`,
                cardSubtext: isNeutral ? '#555555' : `hsl(${h}, ${Math.min(s, 38)}%, 34%)`,
                cardHoverBg: isNeutral ? '#1a365d' : `hsl(${h}, ${Math.min(s + 10, 68)}%, 30%)`,
                cardHoverText: '#ffffff',
                border: isNeutral ? '#F2D384' : `hsl(${h}, ${Math.min(s + 10, 65)}%, ${borderL}%)`,
                ruledBorder: isNeutral ? 'rgba(120, 130, 145, 0.45)' : `hsla(${h}, ${Math.min(s, 45)}%, ${borderL}%, 0.45)`,
                navBg: isNeutral ? `hsl(0, 0%, ${navL}%)` : `hsl(${h}, ${Math.min(s, 35)}%, ${navL}%)`,
                tableHeadBg: isNeutral ? '#1a365d' : `hsl(${h}, ${Math.min(s + 5, 60)}%, 26%)`,
                tableHeadText: '#ffffff'
            };
        } else {
            const cardL = Math.min(l + 9, 34);
            const navL = Math.max(l - 4, 8);
            const borderL = Math.min(l + 32, 74);
            return {
                isDarkBg: true,
                text: isNeutral ? '#f5f6fa' : `hsl(${h}, ${Math.min(s, 25)}%, 95%)`,
                cardBg: isNeutral ? `hsl(0, 0%, ${cardL}%)` : `hsl(${h}, ${Math.min(s, 38)}%, ${cardL}%)`,
                cardText: isNeutral ? '#ffffff' : `hsl(${h}, ${Math.min(s, 32)}%, 96%)`,
                cardSubtext: isNeutral ? '#c8ccd4' : `hsl(${h}, ${Math.min(s, 30)}%, 78%)`,
                cardHoverBg: isNeutral ? '#F2D384' : `hsl(${h}, ${Math.min(s + 12, 70)}%, ${Math.min(l + 26, 68)}%)`,
                cardHoverText: '#111111',
                border: isNeutral ? '#F2D384' : `hsl(${h}, ${Math.min(s + 15, 70)}%, ${borderL}%)`,
                ruledBorder: isNeutral ? 'rgba(220, 225, 235, 0.30)' : `hsla(${h}, ${Math.min(s, 45)}%, ${borderL}%, 0.38)`,
                navBg: isNeutral ? `hsl(0, 0%, ${navL}%)` : `hsl(${h}, ${Math.min(s, 35)}%, ${navL}%)`,
                tableHeadBg: isNeutral ? '#2d3748' : `hsl(${h}, ${Math.min(s + 8, 55)}%, ${Math.min(l + 16, 40)}%)`,
                tableHeadText: '#ffffff'
            };
        }
    }

    function getContrastMarkColor(hex) {
        const { r, g, b } = hexToRgb(hex);
        return getRelativeLuminance(r, g, b) > 0.28 ? '#1a365d' : '#ffffff';
    }

    async function updateWakeLock(enabled) {
        if (!('wakeLock' in navigator)) return;
        try {
            if (enabled) {
                if (!wakeLockSentinel) {
                    wakeLockSentinel = await navigator.wakeLock.request('screen');
                    wakeLockSentinel.addEventListener('release', () => {
                        wakeLockSentinel = null;
                    });
                }
            } else if (wakeLockSentinel) {
                await wakeLockSentinel.release();
                wakeLockSentinel = null;
            }
        } catch (err) {}
    }

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && localStorage.getItem('app_keep_awake') === 'true') {
            updateWakeLock(true);
        }
    });

    function applyBrightness(val) {
        const bValue = parseFloat(val);
        let brightnessOverlay = document.getElementById('brightnessOverlay');
        if (isNaN(bValue) || bValue === 1) {
            if (brightnessOverlay) brightnessOverlay.style.backgroundColor = 'rgba(0,0,0,0)';
            return;
        }
        if (!brightnessOverlay) {
            brightnessOverlay = document.createElement('div');
            brightnessOverlay.id = 'brightnessOverlay';
            brightnessOverlay.style.cssText = 'position: fixed; inset: 0; pointer-events: none; z-index: 9999999; transition: background-color 0.1s;';
            document.body.appendChild(brightnessOverlay);
        }
        if (bValue < 1) {
            brightnessOverlay.style.backgroundColor = `rgba(0, 0, 0, ${1 - bValue})`;
        } else {
            brightnessOverlay.style.backgroundColor = `rgba(255, 255, 255, ${(bValue - 1) * 0.4})`;
        }
    }

    var __awApplyDispRaf = 0;
    function applySavedDisplaySettings() {
        /* AW_FAST_APPLY_DISPLAY_V2 */
        var _sm = document.getElementById('settingsModal');
        if (_sm && _sm.classList.contains('show')) {
            if (__awApplyDispRaf) cancelAnimationFrame(__awApplyDispRaf);
            __awApplyDispRaf = requestAnimationFrame(function () {
                __awApplyDispRaf = 0;
                __awApplySavedDisplaySettingsCore();
            });
            return;
        }
        __awApplySavedDisplaySettingsCore();
    }
    function __awApplySavedDisplaySettingsCore() {
        const root = document.documentElement;
        const body = document.body;
        if (!body) return;

        const savedBrightness = localStorage.getItem('app_brightness') || '1';
        applyBrightness(savedBrightness);

        const savedBg = localStorage.getItem('app_custom_bg');
        const savedText = localStorage.getItem('app_custom_text');
        const savedArabicSize = localStorage.getItem('app_arabic_font_size') || localStorage.getItem('app_font_size');
        const savedUrduSize = localStorage.getItem('app_urdu_font_size');
        const savedArabicFont = normalizeArabicFontValue(localStorage.getItem('app_arabic_font') || localStorage.getItem('app_content_font'));
        const savedUrduFont = normalizeUrduFontValue(localStorage.getItem('app_urdu_font'));
        const savedAppFont = normalizeUrduFontValue(localStorage.getItem('app_ui_font'));
        const tajweedEnabled = localStorage.getItem('app_tajweed_colors') !== 'false';

        const isDarkTheme = localStorage.getItem('theme') === 'dark';
        body.classList.toggle('dark-mode', isDarkTheme);
        root.classList.toggle('dark-mode', isDarkTheme);
        if (typeof window.awraadSetDarkModeIcon === 'function') {
            window.awraadSetDarkModeIcon(isDarkTheme);
        }

        body.classList.toggle('tajweed-colors-off', !tajweedEnabled);
        root.classList.toggle('tajweed-colors-off', !tajweedEnabled);

        const autoVars = [
            '--user-bg-color', '--auto-text', '--auto-card-bg', '--auto-card-text',
            '--auto-card-subtext', '--auto-card-hover-bg', '--auto-card-hover-text',
            '--auto-border', '--auto-ruled-border', '--auto-nav-bg',
            '--auto-table-head-bg', '--auto-table-head-text'
        ];

        if (savedBg) {
            const theme = computeAdaptiveTheme(savedBg);
            root.style.backgroundColor = savedBg;
            root.style.setProperty('--user-bg-color', savedBg);
            root.style.setProperty('--auto-text', theme.text);
            root.style.setProperty('--auto-card-bg', theme.cardBg);
            root.style.setProperty('--auto-card-text', theme.cardText);
            root.style.setProperty('--auto-card-subtext', theme.cardSubtext);
            root.style.setProperty('--auto-card-hover-bg', theme.cardHoverBg);
            root.style.setProperty('--auto-card-hover-text', theme.cardHoverText);
            root.style.setProperty('--auto-border', theme.border);
            root.style.setProperty('--auto-ruled-border', theme.ruledBorder);
            root.style.setProperty('--auto-nav-bg', theme.navBg);
            root.style.setProperty('--auto-table-head-bg', theme.tableHeadBg);
            root.style.setProperty('--auto-table-head-text', theme.tableHeadText);
            body.classList.add('custom-bg-active');
            body.classList.toggle('custom-bg-dark', theme.isDarkBg);
            root.classList.add('custom-bg-active');
            root.classList.toggle('custom-bg-dark', theme.isDarkBg);

            let preloadLock = document.getElementById('awraad-preload-lock');
            if (!preloadLock && document.head) {
                preloadLock = document.createElement('style');
                preloadLock.id = 'awraad-preload-lock';
                document.head.appendChild(preloadLock);
            }
            if (preloadLock) {
                preloadLock.textContent =
                    '@media screen{' +
                    'html,body,.continuous-frame,.continuous-inner{background:' + savedBg + ' !important;background-color:' + savedBg + ' !important;}' +
                    '.app-navbar{background-color:' + theme.navBg + ' !important;border-bottom-color:' + theme.border + ' !important;}' +
                    '.nav-card,.sub-nav-card,.daily-malfooz-container,.malfooz-card,.shijra-table,.name-card,.timer-card{background-color:' + theme.cardBg + ' !important;border-color:' + theme.border + ' !important;}' +
                    '}';
            }
        } else {
            autoVars.forEach(v => root.style.removeProperty(v));
            body.classList.remove('custom-bg-active', 'custom-bg-dark');
            root.classList.remove('custom-bg-active', 'custom-bg-dark');
            root.style.backgroundColor = isDarkTheme ? '#121212' : '#faf5e8';

            const preloadLock = document.getElementById('awraad-preload-lock');
            if (preloadLock) {
                if (isDarkTheme) {
                    preloadLock.textContent =
                        '@media screen{' +
                        'html,body{background:#121212 !important;background-color:#121212 !important;color:#f5f6fa !important;}' +
                        '.continuous-frame,.continuous-inner{background:#1e1e1e !important;background-color:#1e1e1e !important;}' +
                        '.app-navbar{background-color:#2a2a2a !important;}' +
                        '}';
                } else {
                    preloadLock.remove();
                }
            }
        }

        if (savedText) {
            root.style.setProperty('--user-text-color', savedText);
            body.classList.add('custom-text-active');
            root.classList.add('custom-text-active');
        } else {
            root.style.removeProperty('--user-text-color');
            body.classList.remove('custom-text-active');
            root.classList.remove('custom-text-active');
        }

        if (savedArabicSize) {
            root.style.setProperty('--user-arabic-size', savedArabicSize + 'px');
            body.classList.add('custom-arabic-size-active');
            root.classList.add('custom-arabic-size-active');
        } else {
            root.style.removeProperty('--user-arabic-size');
            body.classList.remove('custom-arabic-size-active');
            root.classList.remove('custom-arabic-size-active');
        }

        if (savedUrduSize) {
            root.style.setProperty('--user-urdu-size', savedUrduSize + 'px');
            body.classList.add('custom-urdu-size-active');
            root.classList.add('custom-urdu-size-active');
        } else {
            root.style.removeProperty('--user-urdu-size');
            body.classList.remove('custom-urdu-size-active');
            root.classList.remove('custom-urdu-size-active');
        }

        const savedLineHeight = localStorage.getItem('app_line_height');
        if (savedLineHeight) {
            const lhVal = parseFloat(savedLineHeight);
            if (!isNaN(lhVal) && lhVal >= 1.6 && lhVal <= 4.5) {
                root.style.setProperty('--user-line-height', String(lhVal));
                root.style.setProperty('--user-urdu-line-height', String(Math.max(1.75, +(lhVal * 0.72).toFixed(2))));
                body.classList.add('custom-line-height-active');
                root.classList.add('custom-line-height-active');
            }
        } else {
            root.style.removeProperty('--user-line-height');
            root.style.removeProperty('--user-urdu-line-height');
            body.classList.remove('custom-line-height-active');
            root.classList.remove('custom-line-height-active');
        }

        if (savedArabicFont) {
            ensureFontLoaded(savedArabicFont);
            root.style.setProperty('--user-arabic-font', savedArabicFont);
            body.classList.add('custom-arabic-font-active');
            root.classList.add('custom-arabic-font-active');
        } else {
            root.style.removeProperty('--user-arabic-font');
            body.classList.remove('custom-arabic-font-active');
            root.classList.remove('custom-arabic-font-active');
        }
        /* === AW_ARABIC_STYLE_APPLY_V882_START === */
        ARABIC_STYLE_CLASSES.forEach((cls) => {
            body.classList.remove(cls);
            root.classList.remove(cls);
        });
        const arStyleCls = getArabicStyleClass(savedArabicFont);
        if (arStyleCls) {
            body.classList.add(arStyleCls);
            root.classList.add(arStyleCls);
        }
        /* === AW_ARABIC_STYLE_APPLY_V882_END === */
        /* AW_SYNC_ARABIC_MARKS_HOOK_V1 */
        if (typeof window.awSyncArabicMarkOffsets === 'function') {
            window.awSyncArabicMarkOffsets(savedArabicFont);
        }

        URDU_STYLE_CLASSES.forEach((cls) => {
            body.classList.remove(cls);
            root.classList.remove(cls);
        });

        if (savedUrduFont) {
            ensureFontLoaded(savedUrduFont);
            root.style.setProperty('--user-urdu-font', savedUrduFont);
            body.classList.add('custom-urdu-font-active');
            root.classList.add('custom-urdu-font-active');
            const isNastaliq = savedUrduFont.includes('Nastaliq') || savedUrduFont.includes('Nastaleeq') || savedUrduFont.includes('Gulzar');
            body.classList.toggle('urdu-nastaliq-active', isNastaliq);
            root.classList.toggle('urdu-nastaliq-active', isNastaliq);
            const styleCls = getUrduStyleClass(savedUrduFont);
            if (styleCls) {
                body.classList.add(styleCls);
                root.classList.add(styleCls);
            }
        } else {
            root.style.removeProperty('--user-urdu-font');
            body.classList.remove('custom-urdu-font-active', 'urdu-nastaliq-active');
            root.classList.remove('custom-urdu-font-active', 'urdu-nastaliq-active');
        }

        if (savedAppFont) {
            ensureFontLoaded(savedAppFont);
            root.style.setProperty('--user-app-font', savedAppFont);
            body.classList.add('custom-app-font-active');
            root.classList.add('custom-app-font-active');
        } else {
            root.style.removeProperty('--user-app-font');
            body.classList.remove('custom-app-font-active');
            root.classList.remove('custom-app-font-active');
        }
    }

    window.clearCustomColorsForDarkToggle = function() {
        localStorage.removeItem('app_custom_bg');
        localStorage.removeItem('app_custom_text');
        applySavedDisplaySettings();
    };

    let syncSettingsUIRef = null;

    function buildSettingsModalOnce() {
        if (settingsModalInitialized && document.getElementById('settingsModal')) return;
        settingsModalInitialized = true;

        const arabicFontOptionsHTML = `
            <option value="'Amiri', serif">Amiri (Default)</option>
            <option value="'Amiri Quran', serif">Amiri Quran (Mushaf)</option>
            <option value="'Noto Naskh Arabic', serif">Naskh (Noto Naskh Arabic)</option>
            <option value="'Scheherazade New', serif">Naskh Classic (Scheherazade New)</option>
            <option value="'Amiri Quran', 'Mirza', serif">Muhaqqaq (Calligraphy Style)</option>
            <option value="'Mirza', serif">Thuluth / Classical (Mirza)</option>
            <option value="'Aref Ruqaa', serif">Ruqaa (Aref Ruqaa Calligraphy)</option>
            <option value="'Reem Kufi', serif">Kufi (Reem Kufi Calligraphy)</option>
            <option value="'Gulzar', serif">Nastaliq (Gulzar Calligraphy)</option>
            <option value="'Harmattan', serif">Maghribi Naskh (Harmattan)</option>
            <option value="'Lateef', serif">Lateef (Indo-Pak Naskh)</option>
        `;

        const urduFontOptionsHTML = `
            <option value="'Amiri', serif">Amiri (Default)</option>
            <option value="'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif">Siasat Daily (Noori Nastaleeq)</option>
            <option value="'Munsif Noori Kasheeda', 'Jameel Noori Nastaleeq Kasheeda', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif">Munsif Daily (Kasheeda Nastaleeq)</option>
            <option value="'Faiz Lahori Nastaleeq', 'Jameel Noori Nastaleeq', 'Gulzar', 'Noto Nastaliq Urdu', serif">Faiz Lahori Nastaleeq (Classic News)</option>
            <option value="'Mehr Nastaliq Web', 'Noto Nastaliq Urdu', serif">Mehr Nastaliq Web (Modern Daily)</option>
            <option value="'AlQalam Taj Nastaleeq', 'Noto Nastaliq Urdu', serif">AlQalam Taj Nastaleeq (Book Style)</option>
            <option value="'Alvi Nastaleeq', 'Noto Nastaliq Urdu', serif">Alvi Nastaleeq</option>
            <option value="'Gulzar', serif">Gulzar Nastaleeq (Headline / Epaper)</option>
        `;

        const appFontOptionsHTML = `
            <option value="'Amiri', serif">Amiri (Default)</option>
            <option value="'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif">Siasat Daily (Noori Nastaleeq)</option>
            <option value="'Munsif Noori Kasheeda', 'Jameel Noori Nastaleeq Kasheeda', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif">Munsif Daily (Kasheeda Nastaleeq)</option>
            <option value="'Mehr Nastaliq Web', 'Noto Nastaliq Urdu', serif">Mehr Nastaliq Web</option>
            <option value="'Gulzar', serif">Gulzar Nastaleeq</option>
            <option value="'Noto Nastaliq Urdu', serif">Noto Nastaliq Urdu</option>
            <option value="'Scheherazade New', serif">Scheherazade New</option>
            <option value="'Noto Naskh Arabic', serif">Noto Naskh Arabic</option>
            <option value="'Lateef', serif">Lateef (Indo-Pak)</option>
            <option value="Arial, sans-serif">System Simple</option>
        `;

        const settingsHTML = `
        <div id="settingsModal" class="settings-modal print-none">
            <div class="settings-card">
                <div class="settings-header">
                    <span>Settings</span>
                    <button type="button" id="closeSettingsBtn" class="settings-close-btn" title="Close">&times;</button>
                </div>
                <div class="settings-body">
                    <div class="settings-toggle-stack">
                        <div class="settings-awake-row">
                            <label class="awake-toggle">
                                <input type="checkbox" id="keepAwakeCheckbox">
                                <span class="awake-track" id="keepAwakeLabel">OFF</span>
                            </label>
                            <span class="settings-label-lg">Keep Awake</span>
                        </div>
                        <div class="settings-awake-row">
                            <label class="awake-toggle">
                                <input type="checkbox" id="tajweedToggleCheckbox" checked>
                                <span class="awake-track" id="tajweedToggleLabel">ON</span>
                            </label>
                            <span class="settings-label-lg">Tajweed Colors</span>
                        </div>
                        <div class="settings-awake-row">
                            <label class="awake-toggle">
                                <input type="checkbox" id="alwaysOnTopCheckbox">
                                <span class="awake-track" id="alwaysOnTopLabel">OFF</span>
                            </label>
                            <span class="settings-label-lg">Always-on-Top Overlay</span>
                        </div>
                        <div id="aotPermissionHintRow" class="settings-aot-hint" style="display:none;">
                            <span id="aotPermissionStatusText">Android system overlay permission</span>
                            <button type="button" id="aotRequestPermBtn" class="settings-aot-perm-btn">Grant Permission</button>
                        </div>
                        <div class="settings-awake-row">
                            <label class="awake-toggle">
                                <input type="checkbox" id="scrollBtnToggleCheckbox" checked>
                                <span class="awake-track" id="scrollBtnToggleLabel">ON</span>
                            </label>
                            <span class="settings-label-lg">Optional Scroll Button</span>
                        </div>
                    </div>

                    <hr class="settings-divider">

                    <div class="settings-colors-row">
                        <div class="color-picker-item" id="bgColorRow">
                            <span class="color-picker-label">Change<br>Background</span>
                            <button type="button" id="bgColorBtn" class="color-wheel-wrap" title="Pick Background Color"></button>
                        </div>
                        <div class="color-picker-item" id="textColorRow">
                            <span class="color-picker-label">Change Text<br>Color</span>
                            <button type="button" id="textColorBtn" class="color-wheel-wrap" title="Pick Text Color"></button>
                        </div>
                    </div>

                    <button type="button" id="resetDefaultColorsBtn" class="settings-default-btn">Set to Default Colors</button>

                    <hr class="settings-divider">

                    <div class="settings-section-title">
                        <span>Preview</span>
                    </div>
                    <div id="settingsPreviewBox" class="settings-preview-box">
                        <div class="preview-arabic-line">بِسْمِ <span class="allah-name">اللّٰهِ</span> ال<span class="tajweed-ra-pur">رَّ</span>حْمٰنِ ال<span class="tajweed-ra-pur">رَّ</span>حِيْمِ</div>
                        <div class="preview-arabic-line">إِ<span class="tajweed-ghunnah">نَّ</span> <span class="allah-name">اللّٰهَ</span> وَمَ<span class="tajweed-madd">لٰٓئِ</span>كَتَهٗ يُ<span class="tajweed-mustaliyah">صَ</span>لُّوْنَ عَلَى <span class="tajweed-ghunnah">النَّ</span>بِيِّ</div>
                        <div id="previewUrduLine" class="preview-urdu-line">اردو: <span class="allah-name">اللہ</span> کی مدد لینے والے کا <span class="allah-name">اللہ</span> خاص مددگار بن جاتا ہے</div>
                    </div>

                    <div class="settings-section-title">
                        <span>Arabic Font Size</span>
                        <span id="arabicFontSizeValueLabel">26px</span>
                    </div>
                    <input type="range" id="arabicFontSizeSlider" class="settings-range-slider" min="16" max="44" step="1" value="26">

                    <div class="settings-section-title" style="margin-top: 14px;">
                        <span>Urdu Font Size</span>
                        <span id="urduFontSizeValueLabel">22px</span>
                    </div>
                    <input type="range" id="urduFontSizeSlider" class="settings-range-slider" min="14" max="38" step="1" value="22">

                    <div class="settings-section-title" style="margin-top: 14px;">
                        <span>Line Spacing</span>
                        <span id="lineHeightValueLabel">Default</span>
                    </div>
                    <input type="range" id="lineHeightSlider" class="settings-range-slider" min="1.8" max="4.2" step="0.1" value="3.2">

                    <div class="settings-section-title" style="margin-top: 16px;">
                        <span>Brightness</span>
                        <span id="brightnessValueLabel">100%</span>
                    </div>
                    <div class="settings-brightness-row">
                        <span class="settings-brightness-icon">${window.AWRAAD_SVG.sunLow}</span>
                        <input type="range" id="brightnessSlider" class="settings-range-slider" min="0.4" max="1.5" step="0.05" value="1" title="Adjust Brightness">
                        <span class="settings-brightness-icon">${window.AWRAAD_SVG.sun}</span>
                    </div>

                    <hr class="settings-divider">

                    <div class="settings-font-row">
                        <span class="settings-label-lg" style="font-size:15px;">Arabic Font</span>
                        <select id="arabicFontSelect" class="settings-font-select">${arabicFontOptionsHTML}</select>
                    </div>
                    <div class="settings-font-row">
                        <span class="settings-label-lg" style="font-size:15px;">Urdu Font</span>
                        <select id="urduFontSelect" class="settings-font-select">${urduFontOptionsHTML}</select>
                    </div>
                    <div class="settings-font-row">
                        <span class="settings-label-lg" style="font-size:15px;">App Font</span>
                        <select id="appFontSelect" class="settings-font-select">${appFontOptionsHTML}</select>
                    </div>

                    <hr class="settings-divider">

                    <div id="openHijriCorrectionRow" class="settings-nav-row">
                        <span class="settings-label-lg" style="font-size:15px;">Hijri Calendar Correction</span>
                        <div class="settings-nav-right">
                            <span id="hijriCorrectionBadge" class="settings-nav-badge">-1</span>
                            <span class="settings-nav-arrow">›</span>
                        </div>
                    </div>

                    <div class="settings-awake-row" style="margin-top: 12px;">
                        <label class="awake-toggle">
                            <input type="checkbox" id="hijriMaghribCheckbox" checked>
                            <span class="awake-track" id="hijriMaghribLabel">ON</span>
                        </label>
                        <span class="settings-label-lg" style="font-size:15px;">Change hijri day after maghrib time</span>
                    </div>

                    <hr class="settings-divider">

                    <div class="settings-reset-all-wrap">
                        <button type="button" id="resetAllSettingsBtn" class="settings-reset-all-btn">
                            ${window.AWRAAD_SVG.refreshSm}<span>Default Settings (Reset All)</span>
                        </button>
                        <div class="settings-reset-all-hint">
                            Fonts, Font Size, Background, Text Color, Dark Mode, Brightness, Tajweed aur Hijri sab installation wale default look par wapas aa jayenge.
                        </div>
                        <div id="resetAllDoneMsg" class="settings-reset-done-msg"></div>
                    </div>
                </div>
            </div>
        </div>

        <div id="colorPaletteModal" class="palette-modal print-none">
            <div class="palette-card">
                <div class="palette-main">
                    <div id="palettePrimaries" class="palette-primaries"></div>
                    <div id="paletteShades" class="palette-shades"></div>
                </div>
                <div class="palette-footer">
                    <button type="button" id="paletteCancelBtn" class="palette-action-btn">Cancel</button>
                    <button type="button" id="paletteOkBtn" class="palette-action-btn">OK</button>
                </div>
            </div>
        </div>

        <div id="hijriStepperModal" class="hijri-stepper-modal print-none">
            <div class="hijri-stepper-box">
                <button type="button" id="hijriMinusBtn" class="hijri-step-btn" title="Decrease Day">-</button>
                <span id="hijriStepperValue" class="hijri-step-value">-1</span>
                <button type="button" id="hijriPlusBtn" class="hijri-step-btn" title="Increase Day">+</button>
            </div>
        </div>

        <div id="resetAllConfirmModal" class="reset-confirm-modal print-none">
            <div class="reset-confirm-card">
                <div class="reset-confirm-title">🔄 Default Settings</div>
                <div class="reset-confirm-text">
                    Kya aap sabhi settings (Font Style, Font Size, Background, Text Color, Dark Mode, Brightness, Tajweed Colors aur Hijri Correction) ko bilkul installation wale default look par reset karna chahte hain?
                </div>
                <div class="reset-confirm-actions">
                    <button type="button" id="resetConfirmCancelBtn" class="reset-confirm-cancel">Cancel</button>
                    <button type="button" id="resetConfirmProceedBtn" class="reset-confirm-ok">Reset All</button>
                </div>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', settingsHTML);

        const settingsModal = document.getElementById('settingsModal');
        const closeSettingsBtn = document.getElementById('closeSettingsBtn');
        const keepAwakeCheckbox = document.getElementById('keepAwakeCheckbox');
        const keepAwakeLabel = document.getElementById('keepAwakeLabel');
        const tajweedToggleCheckbox = document.getElementById('tajweedToggleCheckbox');
        const tajweedToggleLabel = document.getElementById('tajweedToggleLabel');
        const alwaysOnTopCheckbox = document.getElementById('alwaysOnTopCheckbox');
        const alwaysOnTopLabel = document.getElementById('alwaysOnTopLabel');
        const aotPermissionHintRow = document.getElementById('aotPermissionHintRow');
        const aotPermissionStatusText = document.getElementById('aotPermissionStatusText');
        const aotRequestPermBtn = document.getElementById('aotRequestPermBtn');
        const scrollBtnToggleCheckbox = document.getElementById('scrollBtnToggleCheckbox');
        const scrollBtnToggleLabel = document.getElementById('scrollBtnToggleLabel');
        const bgColorRow = document.getElementById('bgColorRow');
        const textColorRow = document.getElementById('textColorRow');
        const resetDefaultColorsBtn = document.getElementById('resetDefaultColorsBtn');
        const previewBox = document.getElementById('settingsPreviewBox');
        const arabicFontSizeSlider = document.getElementById('arabicFontSizeSlider');
        const arabicFontSizeValueLabel = document.getElementById('arabicFontSizeValueLabel');
        const urduFontSizeSlider = document.getElementById('urduFontSizeSlider');
        const urduFontSizeValueLabel = document.getElementById('urduFontSizeValueLabel');
        const lineHeightSlider = document.getElementById('lineHeightSlider');
        const lineHeightValueLabel = document.getElementById('lineHeightValueLabel');
        const brightnessSlider = document.getElementById('brightnessSlider');
        const brightnessValueLabel = document.getElementById('brightnessValueLabel');
        const arabicFontSelect = document.getElementById('arabicFontSelect');
        const urduFontSelect = document.getElementById('urduFontSelect');
        const appFontSelect = document.getElementById('appFontSelect');
        const previewUrduLine = document.getElementById('previewUrduLine');

        const paletteModal = document.getElementById('colorPaletteModal');
        const palettePrimaries = document.getElementById('palettePrimaries');
        const paletteShades = document.getElementById('paletteShades');
        const paletteCancelBtn = document.getElementById('paletteCancelBtn');
        const paletteOkBtn = document.getElementById('paletteOkBtn');

        const openHijriRow = document.getElementById('openHijriCorrectionRow');
        const hijriStepperModal = document.getElementById('hijriStepperModal');
        const hijriMinusBtn = document.getElementById('hijriMinusBtn');
        const hijriPlusBtn = document.getElementById('hijriPlusBtn');
        const hijriMaghribCheckbox = document.getElementById('hijriMaghribCheckbox');

        let activePaletteTarget = null;
        let activeFamilyIndex = 0;
        let pendingColorHex = null;

        function renderPrimaryDots() {
            palettePrimaries.innerHTML = '';
            COLOR_PALETTES.forEach((fam, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'palette-primary-dot' + (idx === activeFamilyIndex ? ' active' : '');
                dot.style.backgroundColor = fam.primary;
                dot.addEventListener('click', () => {
                    activeFamilyIndex = idx;
                    renderPrimaryDots();
                    renderShades();
                    paletteShades.scrollTop = 0;
                });
                palettePrimaries.appendChild(dot);
            });
        }

        function renderShades() {
            paletteShades.innerHTML = '';
            const shades = COLOR_PALETTES[activeFamilyIndex].shades;
            shades.forEach((hex) => {
                const bar = document.createElement('button');
                bar.type = 'button';
                const isSelected = pendingColorHex && pendingColorHex.toUpperCase() === hex.toUpperCase();
                bar.className = 'palette-shade-bar' + (isSelected ? ' selected' : '');
                bar.style.backgroundColor = hex;
                if (isSelected) {
                    bar.innerHTML = `<span style="color:${getContrastMarkColor(hex)} !important;">✓</span>`;
                }
                bar.addEventListener('click', () => {
                    pendingColorHex = hex;
                    renderShades();
                });
                paletteShades.appendChild(bar);
            });
        }

        function openColorPalette(targetType) {
            activePaletteTarget = targetType;
            const isDark = document.body.classList.contains('dark-mode');
            const currentHex = targetType === 'bg'
                ? (localStorage.getItem('app_custom_bg') || (isDark ? '#1E1E1E' : '#FAF4E5'))
                : (localStorage.getItem('app_custom_text') || (isDark ? '#F5F6FA' : '#000000'));

            pendingColorHex = currentHex;
            activeFamilyIndex = 0;

            for (let i = 0; i < COLOR_PALETTES.length; i++) {
                const found = COLOR_PALETTES[i].shades.some(s => s.toUpperCase() === currentHex.toUpperCase());
                if (found) {
                    activeFamilyIndex = i;
                    break;
                }
            }

            renderPrimaryDots();
            renderShades();
            paletteModal.classList.add('show');
        }

        bgColorRow.addEventListener('click', () => openColorPalette('bg'));
        textColorRow.addEventListener('click', () => openColorPalette('text'));

        paletteCancelBtn.addEventListener('click', () => paletteModal.classList.remove('show'));
        paletteModal.addEventListener('click', (e) => {
            if (e.target === paletteModal) paletteModal.classList.remove('show');
        });

        paletteOkBtn.addEventListener('click', () => {
            if (pendingColorHex && activePaletteTarget) {
                if (activePaletteTarget === 'bg') {
                    localStorage.setItem('app_custom_bg', pendingColorHex);
                } else {
                    localStorage.setItem('app_custom_text', pendingColorHex);
                }
                applySavedDisplaySettings();
                syncSettingsUI();
            }
            paletteModal.classList.remove('show');
        });

        function syncSettingsUI() {
            const isDark = document.body.classList.contains('dark-mode');
            const savedBg = localStorage.getItem('app_custom_bg');
            const savedText = localStorage.getItem('app_custom_text');
            const bg = savedBg || (isDark ? '#1e1e1e' : '#faf4e5');
            const adaptive = savedBg ? computeAdaptiveTheme(savedBg) : null;
            const text = savedText || (adaptive ? adaptive.text : (isDark ? '#f5f6fa' : '#050505'));
            const border = adaptive ? adaptive.border : 'rgba(242, 211, 132, 0.55)';
            const arabicSize = localStorage.getItem('app_arabic_font_size') || localStorage.getItem('app_font_size') || '26';
            const urduSize = localStorage.getItem('app_urdu_font_size') || '22';
            const arabicFont = normalizeArabicFontValue(localStorage.getItem('app_arabic_font') || localStorage.getItem('app_content_font')) || "'Amiri', serif";
            const urduFont = normalizeUrduFontValue(localStorage.getItem('app_urdu_font')) || "'Amiri', serif";
            const appFont = normalizeUrduFontValue(localStorage.getItem('app_ui_font')) || "'Amiri', serif";
            const awake = localStorage.getItem('app_keep_awake') === 'true';
            const tajweedOn = localStorage.getItem('app_tajweed_colors') !== 'false';

            arabicFontSizeSlider.value = arabicSize;
            arabicFontSizeValueLabel.textContent = arabicSize + 'px';
            urduFontSizeSlider.value = urduSize;
            urduFontSizeValueLabel.textContent = urduSize + 'px';

            const savedLH = localStorage.getItem('app_line_height');
            if (lineHeightSlider) lineHeightSlider.value = savedLH || '3.2';
            if (lineHeightValueLabel) lineHeightValueLabel.textContent = savedLH ? (parseFloat(savedLH).toFixed(1) + 'x') : 'Default';

            const savedBrightness = localStorage.getItem('app_brightness') || '1';
            if (brightnessSlider) brightnessSlider.value = savedBrightness;
            if (brightnessValueLabel) {
                brightnessValueLabel.textContent = Math.round(parseFloat(savedBrightness) * 100) + '%';
            }
            arabicFontSelect.value = arabicFont;
            if (!arabicFontSelect.value) arabicFontSelect.value = "'Amiri', serif";
            urduFontSelect.value = urduFont;
            if (!urduFontSelect.value) urduFontSelect.value = "'Amiri', serif";
            appFontSelect.value = appFont;
            if (!appFontSelect.value) appFontSelect.value = "'Amiri', serif";

            keepAwakeCheckbox.checked = awake;
            keepAwakeLabel.textContent = awake ? 'ON' : 'OFF';

            tajweedToggleCheckbox.checked = tajweedOn;
            tajweedToggleLabel.textContent = tajweedOn ? 'ON' : 'OFF';

            const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
            if (alwaysOnTopCheckbox) alwaysOnTopCheckbox.checked = aotOn;
            if (alwaysOnTopLabel) alwaysOnTopLabel.textContent = aotOn ? 'ON' : 'OFF';
            if (typeof window.awraadRefreshAotPermissionUI === 'function') {
                /* AW_AOT_IPC_THROTTLE_V2 */
                var _nowAot = Date.now();
                if (!window.__awLastAotCheckTs || (_nowAot - window.__awLastAotCheckTs) > 2500) {
                    window.__awLastAotCheckTs = _nowAot;
                    window.awraadRefreshAotPermissionUI();
                }
            }

            const scrollBtnOn = localStorage.getItem('app_scroll_btn_enabled') !== 'false';
            if (scrollBtnToggleCheckbox) scrollBtnToggleCheckbox.checked = scrollBtnOn;
            if (scrollBtnToggleLabel) scrollBtnToggleLabel.textContent = scrollBtnOn ? 'ON' : 'OFF';

            previewBox.style.setProperty('--preview-bg', bg);
            previewBox.style.setProperty('--preview-text', text);
            previewBox.style.setProperty('--preview-border', border);
            previewBox.style.fontSize = arabicSize + 'px';
            previewBox.style.fontFamily = arabicFont;
            /* === AW_ARABIC_STYLE_PREVIEW_V882_START === */
            ARABIC_STYLE_CLASSES.forEach((cls) => previewBox.classList.remove(cls));
            const previewArCls = getArabicStyleClass(arabicFont);
            if (previewArCls) previewBox.classList.add(previewArCls);
            /* === AW_ARABIC_STYLE_PREVIEW_V882_END === */
            const lhPreview = localStorage.getItem('app_line_height');
            previewBox.querySelectorAll('.preview-arabic-line').forEach((ln) => {
                ln.style.lineHeight = lhPreview ? String(Math.min(3.4, parseFloat(lhPreview))) : '';
            });
            if (previewUrduLine) {
                previewUrduLine.style.fontFamily = urduFont;
                previewUrduLine.style.fontSize = urduSize + 'px';
                previewUrduLine.style.lineHeight = lhPreview ? String(Math.max(1.75, +(parseFloat(lhPreview) * 0.72).toFixed(2))) : '';
                URDU_STYLE_CLASSES.forEach((cls) => previewUrduLine.classList.remove(cls));
                const urduPresetCls = getUrduStyleClass(urduFont);
                if (urduPresetCls) previewUrduLine.classList.add(urduPresetCls);
            }

            const hijriOffset = localStorage.getItem('app_hijri_manual_offset') !== null
                ? parseInt(localStorage.getItem('app_hijri_manual_offset'), 10)
                : parseInt(localStorage.getItem('app_auto_hijri_offset') || '-1', 10);
            const hijriAfterMaghrib = localStorage.getItem('app_hijri_after_maghrib') !== 'false';

            const badgeEl = document.getElementById('hijriCorrectionBadge');
            const stepValEl = document.getElementById('hijriStepperValue');
            const maghribChk = document.getElementById('hijriMaghribCheckbox');
            const maghribLbl = document.getElementById('hijriMaghribLabel');

            const formattedOffset = hijriOffset > 0 ? `+${hijriOffset}` : `${hijriOffset}`;
            if (badgeEl) badgeEl.textContent = formattedOffset;
            if (stepValEl) stepValEl.textContent = formattedOffset;
            if (maghribChk) maghribChk.checked = hijriAfterMaghrib;
            if (maghribLbl) maghribLbl.textContent = hijriAfterMaghrib ? 'ON' : 'OFF';
        }

        syncSettingsUIRef = syncSettingsUI;

        closeSettingsBtn.addEventListener('click', () => {
            settingsModal.classList.remove('show');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        });
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.classList.remove('show');
                if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
            }
        });

        keepAwakeCheckbox.addEventListener('change', () => {
            const enabled = keepAwakeCheckbox.checked;
            keepAwakeLabel.textContent = enabled ? 'ON' : 'OFF';
            localStorage.setItem('app_keep_awake', enabled ? 'true' : 'false');
            updateWakeLock(enabled);
        });

        tajweedToggleCheckbox.addEventListener('change', () => {
            const enabled = tajweedToggleCheckbox.checked;
            tajweedToggleLabel.textContent = enabled ? 'ON' : 'OFF';
            localStorage.setItem('app_tajweed_colors', enabled ? 'true' : 'false');
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        function refreshAotPermissionUI() {
            if (!aotPermissionHintRow) return;
            const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
            const plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
            if (!aotOn) {
                aotPermissionHintRow.style.display = 'none';
                return;
            }
            if (plg && typeof plg.checkPermission === 'function') {
                aotPermissionHintRow.style.display = 'flex';
                plg.checkPermission().then((res) => {
                    if (res && res.granted) {
                        if (aotPermissionStatusText) aotPermissionStatusText.textContent = '✅ System Overlay Permission Granted (Active over apps)';
                        if (aotRequestPermBtn) aotRequestPermBtn.style.display = 'none';
                    } else {
                        if (aotPermissionStatusText) aotPermissionStatusText.textContent = '⚠️ Allow "Display over other apps" for system overlay';
                        if (aotRequestPermBtn) aotRequestPermBtn.style.display = 'inline-block';
                    }
                }).catch(() => {});
            } else {
                aotPermissionHintRow.style.display = 'flex';
                if (aotPermissionStatusText) aotPermissionStatusText.textContent = '✅ In-app Always-on-Top active (System overlay works in Android APK)';
                if (aotRequestPermBtn) aotRequestPermBtn.style.display = 'none';
            }
        }
        window.awraadRefreshAotPermissionUI = refreshAotPermissionUI;

        if (alwaysOnTopCheckbox) {
            alwaysOnTopCheckbox.addEventListener('change', () => {
                const enabled = alwaysOnTopCheckbox.checked;
                if (alwaysOnTopLabel) alwaysOnTopLabel.textContent = enabled ? 'ON' : 'OFF';
                localStorage.setItem('app_tasbeeh_always_on_top', enabled ? 'true' : 'false');
                document.body.classList.toggle('awraad-aot-enabled', enabled);
                if (typeof window.awraadSyncTasbeehAot === 'function') window.awraadSyncTasbeehAot();
                const plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
                if (enabled && plg && typeof plg.checkPermission === 'function') {
                    plg.checkPermission().then((res) => {
                        if (!res || !res.granted) {
                            if (typeof plg.requestPermission === 'function') plg.requestPermission().catch(() => {});
                        }
                        refreshAotPermissionUI();
                    }).catch(() => refreshAotPermissionUI());
                } else {
                    refreshAotPermissionUI();
                }
            });
        }
        if (aotRequestPermBtn) {
            aotRequestPermBtn.addEventListener('click', () => {
                const plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
                if (plg && typeof plg.requestPermission === 'function') {
                    plg.requestPermission().catch(() => {});
                }
            });
        }
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') refreshAotPermissionUI();
        });

        if (scrollBtnToggleCheckbox) {
            scrollBtnToggleCheckbox.addEventListener('change', () => {
                const enabled = scrollBtnToggleCheckbox.checked;
                if (scrollBtnToggleLabel) scrollBtnToggleLabel.textContent = enabled ? 'ON' : 'OFF';
                if (typeof window.awraadSetScrollButtonEnabled === 'function') {
                    window.awraadSetScrollButtonEnabled(enabled);
                } else {
                    localStorage.setItem('app_scroll_btn_enabled', enabled ? 'true' : 'false');
                }
            });
        }

        resetDefaultColorsBtn.addEventListener('click', () => {
            localStorage.removeItem('app_custom_bg');
            localStorage.removeItem('app_custom_text');
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        arabicFontSizeSlider.addEventListener('input', () => {
            localStorage.removeItem('app_font_size');
            localStorage.setItem('app_arabic_font_size', arabicFontSizeSlider.value);
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        urduFontSizeSlider.addEventListener('input', () => {
            localStorage.setItem('app_urdu_font_size', urduFontSizeSlider.value);
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        if (lineHeightSlider) {
            lineHeightSlider.addEventListener('input', () => {
                localStorage.setItem('app_line_height', lineHeightSlider.value);
                applySavedDisplaySettings();
                syncSettingsUI();
            });
        }

        if (brightnessSlider) {
            brightnessSlider.addEventListener('input', () => {
                localStorage.setItem('app_brightness', brightnessSlider.value);
                applyBrightness(brightnessSlider.value);
                if (brightnessValueLabel) {
                    brightnessValueLabel.textContent = Math.round(parseFloat(brightnessSlider.value) * 100) + '%';
                }
            });
        }

        arabicFontSelect.addEventListener('change', () => {
            localStorage.removeItem('app_content_font');
            if (arabicFontSelect.value === "'Amiri', serif") {
                localStorage.removeItem('app_arabic_font');
            } else {
                ensureFontLoaded(arabicFontSelect.value);
                localStorage.setItem('app_arabic_font', arabicFontSelect.value);
            }
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        urduFontSelect.addEventListener('change', () => {
            if (urduFontSelect.value === "'Amiri', serif") {
                localStorage.removeItem('app_urdu_font');
            } else {
                ensureFontLoaded(urduFontSelect.value);
                localStorage.setItem('app_urdu_font', urduFontSelect.value);
            }
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        appFontSelect.addEventListener('change', () => {
            if (appFontSelect.value === "'Amiri', serif") {
                localStorage.removeItem('app_ui_font');
            } else {
                ensureFontLoaded(appFontSelect.value);
                localStorage.setItem('app_ui_font', appFontSelect.value);
            }
            applySavedDisplaySettings();
            syncSettingsUI();
        });

        function changeHijriOffset(delta) {
            const current = localStorage.getItem('app_hijri_manual_offset') !== null
                ? parseInt(localStorage.getItem('app_hijri_manual_offset'), 10)
                : parseInt(localStorage.getItem('app_auto_hijri_offset') || '-1', 10);
            const next = Math.max(-5, Math.min(5, current + delta));
            localStorage.setItem('app_hijri_manual_offset', String(next));
            syncSettingsUI();
            if (typeof window.refreshNavbarHijriDate === 'function') {
                window.refreshNavbarHijriDate();
            }
        }

        if (openHijriRow && hijriStepperModal) {
            openHijriRow.addEventListener('click', () => {
                syncSettingsUI();
                hijriStepperModal.classList.add('show');
            });
            hijriStepperModal.addEventListener('click', (e) => {
                if (e.target === hijriStepperModal) hijriStepperModal.classList.remove('show');
            });
        }
        if (hijriMinusBtn) hijriMinusBtn.addEventListener('click', () => changeHijriOffset(-1));
        if (hijriPlusBtn) hijriPlusBtn.addEventListener('click', () => changeHijriOffset(1));

        if (hijriMaghribCheckbox) {
            hijriMaghribCheckbox.addEventListener('change', () => {
                const enabled = hijriMaghribCheckbox.checked;
                localStorage.setItem('app_hijri_after_maghrib', enabled ? 'true' : 'false');
                syncSettingsUI();
                if (typeof window.refreshNavbarHijriDate === 'function') {
                    window.refreshNavbarHijriDate();
                }
            });
        }

        const resetAllSettingsBtn = document.getElementById('resetAllSettingsBtn');
        const resetAllConfirmModal = document.getElementById('resetAllConfirmModal');
        const resetConfirmCancelBtn = document.getElementById('resetConfirmCancelBtn');
        const resetConfirmProceedBtn = document.getElementById('resetConfirmProceedBtn');
        const resetAllDoneMsg = document.getElementById('resetAllDoneMsg');
        let resetMsgTimer = null;

        function restoreAllDefaultSettings() {
            const keysToReset = [
                'theme',
                'app_custom_bg',
                'app_custom_text',
                'app_arabic_font',
                'app_content_font',
                'app_urdu_font',
                'app_ui_font',
                'app_arabic_font_size',
                'app_urdu_font_size',
                'app_font_size',
                'app_line_height',
                'app_brightness',
                'app_tajweed_colors',
                'app_keep_awake',
                'app_hijri_manual_offset',
                'app_hijri_after_maghrib',
                'tasbeeh_pos',
                'tasbeeh_scale',
                'tasbeeh_default45_v1',
                'app_tasbeeh_always_on_top',
                'app_scroll_btn_enabled',
                'app_autoscroll_speed_v2',
                'app_autoscroll_speed',
                'app_urs_notif_enabled',
                'app_urs_notif_time'
            ];
            keysToReset.forEach((k) => localStorage.removeItem(k));

            updateWakeLock(false);
            applySavedDisplaySettings();
            syncSettingsUI();

            if (typeof window.refreshNavbarHijriDate === 'function') {
                window.refreshNavbarHijriDate();
            }
            if (typeof window.rescheduleUrsNotifications === 'function') {
                window.rescheduleUrsNotifications(false);
            }

            if (resetAllDoneMsg) {
                resetAllDoneMsg.setAttribute('dir', 'auto'); resetAllDoneMsg.textContent = (typeof window.awT === 'function') ? window.awT('✅ Default Settings apply ho gayi hain!') : '✅ Default Settings apply ho gayi hain!';
                if (resetMsgTimer) clearTimeout(resetMsgTimer);
                resetMsgTimer = setTimeout(() => {
                    resetAllDoneMsg.textContent = '';
                }, 3000);
            }
        }

        window.restoreAllDefaultSettings = restoreAllDefaultSettings;

        if (resetAllSettingsBtn && resetAllConfirmModal) {
            resetAllSettingsBtn.addEventListener('click', () => {
                resetAllConfirmModal.classList.add('show');
            });
            resetAllConfirmModal.addEventListener('click', (e) => {
                if (e.target === resetAllConfirmModal) resetAllConfirmModal.classList.remove('show');
            });
        }
        if (resetConfirmCancelBtn && resetAllConfirmModal) {
            resetConfirmCancelBtn.addEventListener('click', () => {
                resetAllConfirmModal.classList.remove('show');
            });
        }
        if (resetConfirmProceedBtn && resetAllConfirmModal) {
            resetConfirmProceedBtn.addEventListener('click', () => {
                resetAllConfirmModal.classList.remove('show');
                restoreAllDefaultSettings();
            });
        }
    }

    function tagUrduNoTajweedElements() {
        const urduCharRegex = /[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1-\u06C3\u06CC\u06D2]/;
        document.querySelectorAll('.no-tajweed').forEach(function(el) {
            if (el.closest && el.closest('.dua-entry, .ruled-text')) return;
            if (el.classList.contains('urdu-auto-text') || el.closest('.malfooz-ayat')) return;
            if (urduCharRegex.test(el.textContent || '')) {
                el.classList.add('urdu-auto-text');
            }
        });
    }

    function bootSettingsSystem() {
        tagUrduNoTajweedElements();
        applySavedDisplaySettings();
        if (localStorage.getItem('app_keep_awake') === 'true') {
            updateWakeLock(true);
        }

        // Re-sync instantly on Back/Forward navigation (bfcache) or cross-tab updates
        window.addEventListener('pageshow', applySavedDisplaySettings);
        window.addEventListener('storage', applySavedDisplaySettings);

        // Lazy-build Settings modal only when user taps Settings in 3-dots menu
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('#openSettingsBtn');
            if (!btn) return;
            e.preventDefault();
            buildSettingsModalOnce();
            if (syncSettingsUIRef) syncSettingsUIRef();
            const modal = document.getElementById('settingsModal');
            if (modal) modal.classList.add('show');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootSettingsSystem);
    } else {
        bootSettingsSystem();
    }
})();

// ==========================================
// PART 11: AUTO LOCATION-BASED HIJRI DATE (CACHED GPS + MAGHRIB ROLLOVER + MANUAL CORRECTION)
// ==========================================
(function() {
    const HIJRI_MONTHS_UR = [
        'محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی',
        'جمادی الاول', 'جمادی الثانی', 'رجب', 'شعبان',
        'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'
    ];

    const DEG2RAD = Math.PI / 180;
    const RAD2DEG = 180 / Math.PI;
    const COORDS_TTL_MS = 24 * 60 * 60 * 1000;

    function getOffsetFromTimezone(tz) {
        if (!tz) return -1;
        const zone = tz.toLowerCase();
        const zeroOffsetZones = [
            'asia/riyadh', 'asia/jeddah', 'asia/mecca',
            'asia/dubai', 'asia/abu_dhabi', 'asia/qatar', 'asia/doha',
            'asia/kuwait', 'asia/bahrain', 'asia/muscat', 'asia/aden', 'asia/baghdad'
        ];
        if (zeroOffsetZones.some(z => zone.includes(z))) {
            return 0;
        }
        return -1;
    }

    function getOffsetFromCoords(lat, lon) {
        if (lat >= 15.5 && lat <= 32.5 && lon >= 34.5 && lon <= 56.5) {
            return 0;
        }
        return -1;
    }

    function getMaghribMinutesFromCoords(date, lat, lon) {
        const startOfYear = new Date(date.getFullYear(), 0, 0);
        const dayOfYear = Math.floor((date - startOfYear) / 86400000);

        const gamma = (2 * Math.PI / 365) * (dayOfYear - 1);
        const eqTime = 229.18 * (
            0.000075 +
            0.001868 * Math.cos(gamma) -
            0.032077 * Math.sin(gamma) -
            0.014615 * Math.cos(2 * gamma) -
            0.040849 * Math.sin(2 * gamma)
        );

        const decl =
            0.006918 -
            0.399912 * Math.cos(gamma) +
            0.070257 * Math.sin(gamma) -
            0.006758 * Math.cos(2 * gamma) +
            0.000907 * Math.sin(2 * gamma) -
            0.002697 * Math.cos(3 * gamma) +
            0.00148 * Math.sin(3 * gamma);

        const zenithCos = Math.cos(90.833 * DEG2RAD);
        const latRad = lat * DEG2RAD;
        const cosHa = (zenithCos / (Math.cos(latRad) * Math.cos(decl))) - Math.tan(latRad) * Math.tan(decl);

        if (cosHa >= 1 || cosHa <= -1) {
            return 18 * 60;
        }

        const ha = Math.acos(cosHa) * RAD2DEG;
        const utcSunsetMinutes = 720 - 4 * (lon + ha) - eqTime;
        const tzOffsetMinutes = -date.getTimezoneOffset();
        const localSunsetMinutes = utcSunsetMinutes + tzOffsetMinutes;

        return Math.round(localSunsetMinutes + 3);
    }

    function getFallbackMaghribMinutes(date, tz) {
        const month = date.getMonth();
        const zone = (tz || '').toLowerCase();

        const seasonalMinutes = [17 * 60 + 45, 18 * 60 + 5, 18 * 60 + 25, 18 * 60 + 40, 18 * 60 + 55, 19 * 60 + 10, 19 * 60 + 5, 18 * 60 + 45, 18 * 60 + 15, 17 * 60 + 50, 17 * 60 + 30, 17 * 60 + 30];
        let baseMins = seasonalMinutes[month] || (18 * 60);

        if (zone.includes('kolkata') || zone.includes('calcutta') || zone.includes('india')) {
            const indiaMins = [17 * 60 + 55, 18 * 60 + 12, 18 * 60 + 25, 18 * 60 + 35, 18 * 60 + 48, 18 * 60 + 55, 18 * 60 + 50, 18 * 60 + 30, 18 * 60 + 5, 17 * 60 + 45, 17 * 60 + 35, 17 * 60 + 42];
            baseMins = indiaMins[month];
        }
        return baseMins;
    }

    function getEffectiveGregorianDate(regionOffset, coords, tz) {
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();

        const maghribMinutes = coords
            ? getMaghribMinutesFromCoords(now, coords.lat, coords.lon)
            : getFallbackMaghribMinutes(now, tz);

        const afterMaghribOffset = currentMinutes >= maghribMinutes ? 1 : 0;
        const effective = new Date(now);
        effective.setDate(effective.getDate() + regionOffset + afterMaghribOffset);
        return effective;
    }

    function toArabicDigits(str) {
        const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        return String(str).replace(/\d/g, (d) => digits[d]);
    }

    function formatHijriFromDate(targetDate) {
        try {
            const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric'
            }).formatToParts(targetDate);

            const day = parts.find(p => p.type === 'day')?.value || '';
            const monthNum = parseInt(parts.find(p => p.type === 'month')?.value, 10);
            const year = parts.find(p => p.type === 'year')?.value || '';
            const monthName = HIJRI_MONTHS_UR[monthNum - 1] || '';

            if (day && monthName && year) {
                return `${toArabicDigits(day)} ${monthName} ${toArabicDigits(year)}ھ`;
            }
        } catch (err) {}
        return '';
    }

    // Shared GPS helper: calls GPS at most once per 24 hours
    window.awraadRequestLocationOnce = function(callback) {
        try {
            const savedCoords = JSON.parse(localStorage.getItem('app_hijri_coords') || 'null');
            const savedTs = parseInt(localStorage.getItem('app_hijri_coords_ts') || '0', 10);
            if (savedCoords && typeof savedCoords.lat === 'number' && typeof savedCoords.lon === 'number' && (Date.now() - savedTs) < COORDS_TTL_MS) {
                if (callback) callback(savedCoords);
                return;
            }
        } catch (e) {}

        if (navigator.geolocation && typeof navigator.geolocation.getCurrentPosition === 'function') {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
                    localStorage.setItem('app_hijri_coords', JSON.stringify(coords));
                    localStorage.setItem('app_hijri_coords_ts', String(Date.now()));
                    if (callback) callback(coords);
                },
                () => {
                    localStorage.setItem('app_hijri_coords_ts', String(Date.now()));
                },
                { timeout: 4000, maximumAge: COORDS_TTL_MS }
            );
        }
    };

    function initAutoLocationHijriDate() {
        const el = document.getElementById('navHijriDate');
        if (!el) return;

        const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        let currentOffset = getOffsetFromTimezone(detectedTz);
        let currentCoords = null;

        const cachedOffset = localStorage.getItem('app_auto_hijri_offset');
        const cachedTz = localStorage.getItem('app_auto_hijri_tz');
        if (cachedOffset !== null && cachedTz === detectedTz) {
            currentOffset = parseInt(cachedOffset, 10);
        } else {
            localStorage.setItem('app_auto_hijri_offset', String(currentOffset));
            localStorage.setItem('app_auto_hijri_tz', detectedTz);
        }

        try {
            const savedCoords = JSON.parse(localStorage.getItem('app_hijri_coords') || 'null');
            if (savedCoords && typeof savedCoords.lat === 'number' && typeof savedCoords.lon === 'number') {
                currentCoords = savedCoords;
            }
        } catch (e) {}

        function renderDate() {
            const manualSaved = localStorage.getItem('app_hijri_manual_offset');
            const activeOffset = manualSaved !== null ? parseInt(manualSaved, 10) : currentOffset;
            const useMaghrib = localStorage.getItem('app_hijri_after_maghrib') !== 'false';

            let effDate;
            if (useMaghrib) {
                effDate = getEffectiveGregorianDate(activeOffset, currentCoords, detectedTz);
            } else {
                effDate = new Date();
                effDate.setDate(effDate.getDate() + activeOffset);
            }

            const text = formatHijriFromDate(effDate);
            if (text) {
                el.textContent = text;
                const drHijri = document.getElementById('drawerHijriDate');
                if (drHijri) drHijri.textContent = text;
            }
            if (typeof window.refreshEventsCalendarView === 'function') {
                window.refreshEventsCalendarView();
            }
        }

        window.refreshNavbarHijriDate = renderDate;

        renderDate();
        setInterval(renderDate, 60000);

        // Defer GPS check slightly so it never blocks first render
        setTimeout(() => {
            window.awraadRequestLocationOnce((coords) => {
                currentCoords = coords;
                const coordOffset = getOffsetFromCoords(coords.lat, coords.lon);
                if (coordOffset !== currentOffset) {
                    currentOffset = coordOffset;
                    localStorage.setItem('app_auto_hijri_offset', String(currentOffset));
                }
                renderDate();
            });
        }, 1200);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAutoLocationHijriDate);
    } else {
        initAutoLocationHijriDate();
    }
})();

// ==========================================
// PART 12: LAZY PRAYER TIMES SYSTEM (METHODS, PRECAUTIONS, ASR & HIGH-LATITUDE)
// ==========================================
(function() {
    const D2R = Math.PI / 180;
    const R2D = 180 / Math.PI;
    let prayerModalInitialized = false;
    let renderPrayerTimesRef = null;

    const CALCULATION_METHODS = [
        { id: 'karachi', name: 'University of Islamic Sciences, Karachi', fajr: 18, isha: 18, maghribOffset: 0 },
        { id: 'turkey', name: 'Religious Turkey', fajr: 18, isha: 17, maghribOffset: 0 },
        { id: 'isna', name: 'Islamic Society of North America (ISNA)', fajr: 15, isha: 15, maghribOffset: 0 },
        { id: 'mwl', name: 'Muslim World League (MWL)', fajr: 18, isha: 17, maghribOffset: 0 },
        { id: 'egypt', name: 'Egyptian General Authority of Survey', fajr: 19.5, isha: 17.5, maghribOffset: 0 },
        { id: 'makkah', name: 'Umm al-Qura, Makkah', fajr: 18.5, isha: 90, ishaIsMinutes: true, maghribOffset: 0 },
        { id: 'tehran', name: 'Institute of Geophysics, University of Tehran', fajr: 17.7, isha: 14, maghribOffset: 0 },
        { id: 'jafari', name: 'ITNA to Ashari, Jafari', fajr: 16, isha: 14, maghribOffset: 0 },
        { id: 'uoif', name: 'Union of Islamic Organizations of France UOIF', fajr: 12, isha: 12, maghribOffset: 0 },
        { id: 'bis', name: 'Egypt (BIS)', fajr: 18.5, isha: 17, maghribOffset: 0 },
        { id: 'cautious', name: 'Cautious Calendar', fajr: 18, isha: 18, maghribOffset: 3 },
        { id: 'jakim', name: 'JAKIM (Malaysia Islamic Association)', fajr: 20, isha: 18, maghribOffset: 0 },
        { id: 'kemenag', name: 'SIHAT / Kemenag (Indonesian Religious Affairs)', fajr: 20, isha: 18, maghribOffset: 0 },
        { id: 'muis', name: 'MUIS (Singapore Muslim Union)', fajr: 20, isha: 18, maghribOffset: 0 },
        { id: 'fixed_isha', name: 'Fixed Isha', fajr: 18, isha: 90, ishaIsMinutes: true, maghribOffset: 0 },
        { id: 'personal', name: 'Personal', fajr: 18, isha: 18, maghribOffset: 0 }
    ];

    const HIGH_LAT_METHODS = [
        { id: 'angle', name: 'Angle Based Method' },
        { id: 'midnight', name: 'Midnight' },
        { id: 'one_seventh', name: '1/7 of Night' },
        { id: 'none', name: 'None' }
    ];

    function getDefaultCoordsByTimezone(tz) {
        const z = (tz || '').toLowerCase();
        if (z.includes('riyadh') || z.includes('jeddah') || z.includes('mecca')) {
            return { lat: 21.4225, lon: 39.8262, label: 'Makkah (Auto)' };
        }
        if (z.includes('dubai') || z.includes('abu_dhabi')) {
            return { lat: 25.2048, lon: 55.2708, label: 'Dubai (Auto)' };
        }
        if (z.includes('karachi') || z.includes('islamabad') || z.includes('lahore')) {
            return { lat: 24.8607, lon: 67.0011, label: 'Karachi (Auto)' };
        }
        if (z.includes('dhaka')) {
            return { lat: 23.8103, lon: 90.4125, label: 'Dhaka (Auto)' };
        }
        return { lat: 17.3850, lon: 78.4867, label: 'Hyderabad (Default)' };
    }

    function julianDay(date) {
        const y = date.getFullYear();
        const m = date.getMonth() + 1;
        const d = date.getDate();
        let yr = y, mo = m;
        if (mo <= 2) { yr -= 1; mo += 12; }
        const A = Math.floor(yr / 100);
        const B = 2 - A + Math.floor(A / 4);
        return Math.floor(365.25 * (yr + 4716)) + Math.floor(30.6001 * (mo + 1)) + d + B - 1524.5;
    }

    function sunPosition(jd) {
        const D = jd - 2451545.0;
        const g = (357.529 + 0.98560028 * D) % 360;
        const q = (280.459 + 0.98564736 * D) % 360;
        const L = (q + 1.915 * Math.sin(g * D2R) + 0.020 * Math.sin(2 * g * D2R)) % 360;
        const e = 23.439 - 0.00000036 * D;
        const RA = Math.atan2(Math.cos(e * D2R) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D / 15;
        const decl = Math.asin(Math.sin(e * D2R) * Math.sin(L * D2R)) * R2D;
        const EqT = q / 15 - ((RA % 24) + 24) % 24;
        const eqNormalized = EqT > 12 ? EqT - 24 : (EqT < -12 ? EqT + 24 : EqT);
        return { decl, eqTime: eqNormalized };
    }

    function hourAngleForAngle(angleDeg, latDeg, declDeg) {
        const cosH = (Math.cos(angleDeg * D2R) - Math.sin(latDeg * D2R) * Math.sin(declDeg * D2R)) /
                     (Math.cos(latDeg * D2R) * Math.cos(declDeg * D2R));
        if (cosH < -1 || cosH > 1) return null;
        return Math.acos(cosH) * R2D / 15;
    }

    function asrHourAngle(shadowFactor, latDeg, declDeg) {
        const latR = latDeg * D2R;
        const declR = declDeg * D2R;
        const cotA = shadowFactor + Math.tan(Math.abs(latR - declR));
        const sunAltR = Math.atan(1 / cotA);
        const cosH = (Math.sin(sunAltR) - Math.sin(latR) * Math.sin(declR)) /
                     (Math.cos(latR) * Math.cos(declR));
        if (cosH < -1 || cosH > 1) return null;
        return Math.acos(cosH) * R2D / 15;
    }

    function formatUtcHoursTo12Hr(hoursFloat, tzOffsetHours, precautionMins) {
        if (typeof hoursFloat !== 'number' || isNaN(hoursFloat)) return '--:--';
        let localHrs = (hoursFloat + tzOffsetHours) % 24;
        if (localHrs < 0) localHrs += 24;

        let totalMins = Math.round(localHrs * 60 + (precautionMins || 0));
        totalMins = ((totalMins % 1440) + 1440) % 1440;

        const h24 = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        const period = h24 >= 12 ? 'PM' : 'AM';
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;

        return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
    }

    function utcHoursToLocalMinutes(utcHours, tzOffsetHours, precautionMins) {
        if (utcHours === null || !Number.isFinite(utcHours)) return null;
        const localHours = ((utcHours + tzOffsetHours) % 24 + 24) % 24;
        const totalMins = Math.round(localHours * 60) + (precautionMins || 0);
        return ((totalMins % 1440) + 1440) % 1440;
    }

    function syncSunThemeCache(date, sunriseMin, maghribMin, sunriseLabel, maghribLabel) {
        try {
            const now = new Date();
            if (
                date.getFullYear() !== now.getFullYear() ||
                date.getMonth() !== now.getMonth() ||
                date.getDate() !== now.getDate()
            ) return;
            if (typeof sunriseMin !== 'number' || typeof maghribMin !== 'number' || sunriseMin >= maghribMin) return;

            const dayKey = now.getFullYear() + '-' +
                String(now.getMonth() + 1).padStart(2, '0') + '-' +
                String(now.getDate()).padStart(2, '0');
            const payload = { dayKey, sunriseMin, maghribMin, sunriseLabel, maghribLabel };
            const prevRaw = localStorage.getItem('awraad_sun_theme_times_v1');
            const nextRaw = JSON.stringify(payload);
            if (prevRaw !== nextRaw) {
                localStorage.setItem('awraad_sun_theme_times_v1', nextRaw);
                setTimeout(() => {
                    if (typeof window.awApplyModernPaletteNow === 'function') {
                        window.awApplyModernPaletteNow();
                    }
                }, 0);
            }
        } catch (e) {}
    }

    function calculatePrayerTimes(date, lat, lon, cfg) {
        const jd = julianDay(date) - lon / 360;
        const { decl, eqTime } = sunPosition(jd);
        const dhuhrUtc = 12 - eqTime - lon / 15;

        const methodObj = CALCULATION_METHODS.find(m => m.id === cfg.methodId) || CALCULATION_METHODS[0];
        const sunriseHa = hourAngleForAngle(90.833, lat, decl);
        const sunsetHa = hourAngleForAngle(90.833, lat, decl);

        const fajrHa = hourAngleForAngle(90 + methodObj.fajr, lat, decl);
        let fajrUtc = fajrHa !== null ? dhuhrUtc - fajrHa : null;
        const sunriseUtc = sunriseHa !== null ? dhuhrUtc - sunriseHa : null;
        const sunsetUtc = sunsetHa !== null ? dhuhrUtc + sunsetHa : null;
        const maghribUtc = sunsetUtc !== null ? sunsetUtc + ((methodObj.maghribOffset || 0) / 60) : null;

        let ishaUtc = null;
        if (methodObj.ishaIsMinutes) {
            ishaUtc = maghribUtc !== null ? maghribUtc + (methodObj.isha / 60) : null;
        } else {
            const ishaHa = hourAngleForAngle(90 + methodObj.isha, lat, decl);
            ishaUtc = ishaHa !== null ? dhuhrUtc + ishaHa : null;
        }

        if (sunriseUtc !== null && maghribUtc !== null && cfg.highLat !== 'none') {
            const nightDuration = ((sunriseUtc - maghribUtc) % 24 + 24) % 24;

            if (fajrUtc === null) {
                if (cfg.highLat === 'midnight') fajrUtc = sunriseUtc - nightDuration / 2;
                else if (cfg.highLat === 'one_seventh') fajrUtc = sunriseUtc - nightDuration / 7;
                else fajrUtc = sunriseUtc - (methodObj.fajr / 60) * nightDuration;
            }
            if (ishaUtc === null) {
                if (cfg.highLat === 'midnight') ishaUtc = maghribUtc + nightDuration / 2;
                else if (cfg.highLat === 'one_seventh') ishaUtc = maghribUtc + nightDuration / 7;
                else {
                    const ishaAngleVal = methodObj.ishaIsMinutes ? 15 : methodObj.isha;
                    ishaUtc = maghribUtc + (ishaAngleVal / 60) * nightDuration;
                }
            }
        }

        const shadowFactor = cfg.asrMadhab === 'hanafi' ? 2 : 1;
        const asrHa = asrHourAngle(shadowFactor, lat, decl);
        const asrUtc = asrHa !== null ? dhuhrUtc + asrHa : null;

        let shariDayDur = (fajrUtc !== null && sunsetUtc !== null) ? (sunsetUtc - fajrUtc) : null;
        if (shariDayDur !== null && shariDayDur <= 0) shariDayDur += 24;

        const ishraaqUtc = sunriseUtc !== null ? sunriseUtc + (20 / 60) : null;
        const dahwaUtc = (fajrUtc !== null && shariDayDur !== null)
            ? fajrUtc + (shariDayDur / 2)
            : dhuhrUtc;
        const zuhrUtc = dhuhrUtc + (2 / 60);

        const tzOffsetHours = -date.getTimezoneOffset() / 60;
        const p = cfg.precautions;

        const fajrStr = formatUtcHoursTo12Hr(fajrUtc, tzOffsetHours, p.fajr);
        const sunriseStr = formatUtcHoursTo12Hr(sunriseUtc, tzOffsetHours, p.sunrise);
        const ishraaqStr = formatUtcHoursTo12Hr(ishraaqUtc, tzOffsetHours, p.sunrise);
        const dahwaStr = formatUtcHoursTo12Hr(dahwaUtc, tzOffsetHours, 0);
        const zuhrStr = formatUtcHoursTo12Hr(zuhrUtc, tzOffsetHours, p.dhuhr);
        const asrStr = formatUtcHoursTo12Hr(asrUtc, tzOffsetHours, p.asr);
        const preMaghribMakroohUtc = sunsetUtc !== null ? sunsetUtc - (20 / 60) : null;
        const ghuroobStr = formatUtcHoursTo12Hr(preMaghribMakroohUtc, tzOffsetHours, 0);
        const maghribStr = formatUtcHoursTo12Hr(maghribUtc, tzOffsetHours, p.maghrib);
        const ishaStr = formatUtcHoursTo12Hr(ishaUtc, tzOffsetHours, p.isha);

        const fajrMin = utcHoursToLocalMinutes(fajrUtc, tzOffsetHours, p.fajr);
        const sunriseMin = utcHoursToLocalMinutes(sunriseUtc, tzOffsetHours, p.sunrise);
        const ishraaqMin = utcHoursToLocalMinutes(ishraaqUtc, tzOffsetHours, p.sunrise);
        const dahwaMin = utcHoursToLocalMinutes(dahwaUtc, tzOffsetHours, 0);
        const zuhrMin = utcHoursToLocalMinutes(zuhrUtc, tzOffsetHours, p.dhuhr);
        const asrMin = utcHoursToLocalMinutes(asrUtc, tzOffsetHours, p.asr);
        const ghuroobMin = utcHoursToLocalMinutes(preMaghribMakroohUtc, tzOffsetHours, 0);
        const maghribMin = utcHoursToLocalMinutes(maghribUtc, tzOffsetHours, p.maghrib);
        const ishaMin = utcHoursToLocalMinutes(ishaUtc, tzOffsetHours, p.isha);

        syncSunThemeCache(date, sunriseMin, maghribMin, sunriseStr, maghribStr);

        const items = [
            { id: 'fajr', elId: 'ptFajr', name: 'Fajr', time: fajrStr, mins: fajrMin, isMakrooh: false },
            { id: 'sunrise', elId: 'ptSunrise', name: 'Sunrise', time: sunriseStr, mins: sunriseMin, isMakrooh: true },
            { id: 'ishraaq', elId: 'ptIshraaq', name: 'Ishraaq & Chasht', time: ishraaqStr, mins: ishraaqMin, isMakrooh: false },
            { id: 'dahwa', elId: 'ptZahwa', name: 'Dahwa-e-Kubra', time: dahwaStr, mins: dahwaMin, isMakrooh: true },
            { id: 'zuhr', elId: 'ptDhuhr', name: 'Zuhr', time: zuhrStr, mins: zuhrMin, isMakrooh: false },
            { id: 'asr', elId: 'ptAsr', name: 'Asr', time: asrStr, mins: asrMin, isMakrooh: false },
            { id: 'ghuroob', elId: 'ptGhuroob', name: 'Makrooh Time', time: ghuroobStr, mins: ghuroobMin, isMakrooh: true },
            { id: 'maghrib', elId: 'ptMaghrib', name: 'Maghrib', time: maghribStr, mins: maghribMin, isMakrooh: false },
            { id: 'isha', elId: 'ptIsha', name: 'Isha', time: ishaStr, mins: ishaMin, isMakrooh: false }
        ];

        const out = {
            fajr: fajrStr,
            sunrise: sunriseStr,
            ishraaq: ishraaqStr,
            dahwa: dahwaStr,
            zahwa: dahwaStr,
            zuhr: zuhrStr,
            dhuhr: zuhrStr,
            asr: asrStr,
            ghuroob: ghuroobStr,
            maghrib: maghribStr,
            isha: ishaStr,
            sunriseMin,
            maghribMin,
            items
        };

        try {
            const now = new Date();
            if (
                date.getFullYear() === now.getFullYear() &&
                date.getMonth() === now.getMonth() &&
                date.getDate() === now.getDate()
            ) {
                window.__awLastPrayerTimesObj = out;
                setTimeout(() => {
                    if (typeof window.awRenderUnifiedPrayerUI === 'function') {
                        window.awRenderUnifiedPrayerUI(out);
                    }
                }, 0);
            }
        } catch (e) {}

        return out;
    }

    function loadPrayerConfig() {
        const defaultPrecautions = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 7, isha: 0 };
        let precautions = { ...defaultPrecautions };
        try {
            const savedP = JSON.parse(localStorage.getItem('app_pt_precautions') || 'null');
            if (savedP && typeof savedP === 'object') {
                precautions = { ...defaultPrecautions, ...savedP };
            }
        } catch (e) {}

        const savedMadhab = localStorage.getItem('app_madhab');
        const asrMadhab = savedMadhab === 'shafi' ? 'shafi' : 'hanafi';

        return {
            methodId: localStorage.getItem('app_pt_method') || 'karachi',
            highLat: localStorage.getItem('app_pt_highlat') || 'angle',
            asrMadhab,
            precautions
        };
    }

    function buildPrayerModalOnce() {
        if (prayerModalInitialized && document.getElementById('prayerTimesModal')) return;
        prayerModalInitialized = true;

        const modalHTML = `
        <div id="prayerTimesModal" class="prayer-modal print-none">
            <div class="prayer-card">
                <div class="prayer-header">
                    <span>Prayer Times</span>
                    <button type="button" id="closePrayerTimesBtn" class="prayer-close-btn" title="Close">&times;</button>
                </div>
                <div class="prayer-body">
                    <div id="prayerLocationLabel" class="prayer-meta-info"></div>

                    <div id="ptLiveStatusCard" class="aw-pt-live-banner">
                        <div class="aw-pt-live-top">
                            <span id="ptLiveCurrentBadge" class="aw-pt-live-pill">Loading...</span>
                        </div>
                        <div class="aw-pt-live-bottom">
                            <span id="ptLiveNextLabel" class="aw-pt-live-next">Next: --</span>
                            <span id="ptLiveRemLabel" class="aw-pt-live-rem">Remaining: --</span>
                        </div>
                    </div>

                    <div class="prayer-times-list">
                        <div class="prayer-row" data-pt-id="fajr"><span class="prayer-name-wrap"><span class="prayer-name">Fajr</span><span class="aw-pt-badge"></span></span><span id="ptFajr" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="sunrise"><span class="prayer-name-wrap"><span class="prayer-name">Sunrise</span><span class="aw-pt-badge"></span></span><span id="ptSunrise" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="ishraaq"><span class="prayer-name-wrap"><span class="prayer-name">Ishraaq &amp; Chasht</span><span class="aw-pt-badge"></span></span><span id="ptIshraaq" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="dahwa"><span class="prayer-name-wrap"><span class="prayer-name">Dahwa-e-Kubra</span><span class="aw-pt-badge"></span></span><span id="ptZahwa" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="zuhr"><span class="prayer-name-wrap"><span class="prayer-name">Zuhr</span><span class="aw-pt-badge"></span></span><span id="ptDhuhr" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="asr"><span class="prayer-name-wrap"><span class="prayer-name">Asr</span><span class="aw-pt-badge"></span></span><span id="ptAsr" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="ghuroob"><span class="prayer-name-wrap"><span class="prayer-name">Makrooh Time</span><span class="aw-pt-badge"></span></span><span id="ptGhuroob" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="maghrib"><span class="prayer-name-wrap"><span class="prayer-name">Maghrib</span><span class="aw-pt-badge"></span></span><span id="ptMaghrib" class="prayer-time-val">--:--</span></div>
                        <div class="prayer-row" data-pt-id="isha"><span class="prayer-name-wrap"><span class="prayer-name">Isha</span><span class="aw-pt-badge"></span></span><span id="ptIsha" class="prayer-time-val">--:--</span></div>
                    </div>

                    <div class="pt-section-label">Calculation Method</div>
                    <div class="pt-settings-box">
                        <div id="openPtMethodRow" class="pt-option-row">
                            <div class="pt-option-text">
                                <span class="pt-option-title">Calculation Method</span>
                                <span id="ptMethodSub" class="pt-option-sub">University of Islamic Sciences, Karachi</span>
                            </div>
                            <span class="pt-option-chevron">›</span>
                        </div>
                        <div id="openPtPrecautionsRow" class="pt-option-row">
                            <div class="pt-option-text">
                                <span class="pt-option-title">Precautions</span>
                                <span id="ptPrecautionsSub" class="pt-option-sub">0,0,0,0,7,0</span>
                            </div>
                            <span class="pt-option-chevron">›</span>
                        </div>
                        <div id="openPtAsrRow" class="pt-option-row">
                            <div class="pt-option-text">
                                <span class="pt-option-title">Asr Calculation</span>
                                <span id="ptAsrSub" class="pt-option-sub">Hanafi</span>
                            </div>
                            <span class="pt-option-chevron">›</span>
                        </div>
                        <div id="openPtHighLatRow" class="pt-option-row">
                            <div class="pt-option-text">
                                <span class="pt-option-title">High-Latitude Calculation</span>
                                <span id="ptHighLatSub" class="pt-option-sub">Angle Based Method</span>
                            </div>
                            <span class="pt-option-chevron">›</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div id="ptMethodModal" class="pt-submodal print-none">
            <div class="pt-subcard">
                <div class="pt-subhead">Calculation Method</div>
                <div id="ptMethodList" class="pt-checklist"></div>
                <div class="pt-subfooter">
                    <button type="button" id="ptMethodCancel" class="pt-dialog-btn">CANCEL</button>
                    <button type="button" id="ptMethodOk" class="pt-dialog-btn">OK</button>
                </div>
            </div>
        </div>

        <div id="ptPrecautionsModal" class="pt-submodal print-none">
            <div class="pt-subcard" style="max-width: 340px;">
                <div class="pt-subhead">Precautions</div>
                <div class="precautions-grid">
                    <div class="precaution-cell">
                        <span class="precaution-label">Fajr</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="fajr" data-d="-1">-</button>
                            <span id="pValFajr" class="precaution-val">0</span>
                            <button type="button" class="precaution-mini-btn" data-p="fajr" data-d="1">+</button>
                        </div>
                    </div>
                    <div class="precaution-cell">
                        <span class="precaution-label">Sunrise</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="sunrise" data-d="-1">-</button>
                            <span id="pValSunrise" class="precaution-val">0</span>
                            <button type="button" class="precaution-mini-btn" data-p="sunrise" data-d="1">+</button>
                        </div>
                    </div>
                    <div class="precaution-cell">
                        <span class="precaution-label">Zuhr</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="dhuhr" data-d="-1">-</button>
                            <span id="pValDhuhr" class="precaution-val">0</span>
                            <button type="button" class="precaution-mini-btn" data-p="dhuhr" data-d="1">+</button>
                        </div>
                    </div>
                    <div class="precaution-cell">
                        <span class="precaution-label">Asr</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="asr" data-d="-1">-</button>
                            <span id="pValAsr" class="precaution-val">0</span>
                            <button type="button" class="precaution-mini-btn" data-p="asr" data-d="1">+</button>
                        </div>
                    </div>
                    <div class="precaution-cell">
                        <span class="precaution-label">Maghrib</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="maghrib" data-d="-1">-</button>
                            <span id="pValMaghrib" class="precaution-val">7</span>
                            <button type="button" class="precaution-mini-btn" data-p="maghrib" data-d="1">+</button>
                        </div>
                    </div>
                    <div class="precaution-cell">
                        <span class="precaution-label">Isha</span>
                        <div class="precaution-step-controls">
                            <button type="button" class="precaution-mini-btn" data-p="isha" data-d="-1">-</button>
                            <span id="pValIsha" class="precaution-val">0</span>
                            <button type="button" class="precaution-mini-btn" data-p="isha" data-d="1">+</button>
                        </div>
                    </div>
                </div>
                <div class="pt-subfooter">
                    <button type="button" id="ptPrecCancel" class="pt-dialog-btn">CANCEL</button>
                    <button type="button" id="ptPrecOk" class="pt-dialog-btn">OK</button>
                </div>
            </div>
        </div>

        <div id="ptAsrModal" class="pt-submodal print-none">
            <div class="pt-subcard" style="max-width: 320px;">
                <div class="pt-subhead">Asr Calculation</div>
                <div id="ptAsrList" class="pt-checklist"></div>
                <div class="pt-subfooter">
                    <button type="button" id="ptAsrCancel" class="pt-dialog-btn">CANCEL</button>
                    <button type="button" id="ptAsrOk" class="pt-dialog-btn">OK</button>
                </div>
            </div>
        </div>

        <div id="ptHighLatModal" class="pt-submodal print-none">
            <div class="pt-subcard" style="max-width: 330px;">
                <div class="pt-subhead">High-Latitude Calculation</div>
                <div id="ptHighLatList" class="pt-checklist"></div>
                <div class="pt-subfooter">
                    <button type="button" id="ptHighLatCancel" class="pt-dialog-btn">CANCEL</button>
                    <button type="button" id="ptHighLatOk" class="pt-dialog-btn">OK</button>
                </div>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const prayerModal = document.getElementById('prayerTimesModal');
        const closeBtn = document.getElementById('closePrayerTimesBtn');
        const locLabel = document.getElementById('prayerLocationLabel');

        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        let coords = getDefaultCoordsByTimezone(tz);

        function loadLatestCoords() {
            try {
                const savedCoords = JSON.parse(localStorage.getItem('app_hijri_coords') || 'null');
                if (savedCoords && typeof savedCoords.lat === 'number' && typeof savedCoords.lon === 'number') {
                    coords = { lat: savedCoords.lat, lon: savedCoords.lon, label: 'Current Location (GPS)' };
                }
            } catch (e) {}
        }

        function renderPrayerTimes() {
            loadLatestCoords();
            const cfg = loadPrayerConfig();
            const methodObj = CALCULATION_METHODS.find(m => m.id === cfg.methodId) || CALCULATION_METHODS[0];
            const highLatObj = HIGH_LAT_METHODS.find(h => h.id === cfg.highLat) || HIGH_LAT_METHODS[0];
            const p = cfg.precautions;

            document.getElementById('ptMethodSub').textContent = methodObj.name;
            document.getElementById('ptPrecautionsSub').textContent =
                `${p.fajr},${p.sunrise},${p.dhuhr},${p.asr},${p.maghrib},${p.isha}`;
            document.getElementById('ptAsrSub').textContent = cfg.asrMadhab === 'hanafi' ? 'Hanafi' : 'Shafi';
            document.getElementById('ptHighLatSub').textContent = highLatObj.name;

            locLabel.textContent = `${coords.label} • ${cfg.asrMadhab === 'hanafi' ? 'Hanafi' : 'Shafi'}`;

            const t = calculatePrayerTimes(new Date(), coords.lat, coords.lon, cfg);
            document.getElementById('ptFajr').textContent = t.fajr;
            document.getElementById('ptSunrise').textContent = t.sunrise;
            document.getElementById('ptDhuhr').textContent = t.dhuhr;
            document.getElementById('ptAsr').textContent = t.asr;
            document.getElementById('ptMaghrib').textContent = t.maghrib;
            document.getElementById('ptIsha').textContent = t.isha;
        /* AW_UNIFIED_PT_RENDER_CALL_V2 */
        if (typeof window.awRenderUnifiedPrayerUI === 'function') window.awRenderUnifiedPrayerUI(t);
        }

        renderPrayerTimesRef = renderPrayerTimes;

        closeBtn.addEventListener('click', () => {
            prayerModal.classList.remove('show');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        });
        prayerModal.addEventListener('click', (e) => {
            if (e.target === prayerModal) {
                prayerModal.classList.remove('show');
                if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
            }
        });

        // 1. Calculation Method Picker
        const methodModal = document.getElementById('ptMethodModal');
        const methodListEl = document.getElementById('ptMethodList');
        let tempMethodId = 'karachi';

        function renderMethodList() {
            methodListEl.innerHTML = '';
            CALCULATION_METHODS.forEach((m) => {
                const checked = m.id === tempMethodId;
                const row = document.createElement('div');
                row.className = 'pt-check-item' + (checked ? ' checked' : '');
                row.innerHTML = `<span class="pt-check-box">${checked ? '✓' : ''}</span><span>${m.name}</span>`;
                row.addEventListener('click', () => {
                    tempMethodId = m.id;
                    renderMethodList();
                });
                methodListEl.appendChild(row);
            });
        }

        document.getElementById('openPtMethodRow').addEventListener('click', () => {
            tempMethodId = loadPrayerConfig().methodId;
            renderMethodList();
            methodModal.classList.add('show');
        });
        methodModal.addEventListener('click', (e) => {
            if (e.target === methodModal) methodModal.classList.remove('show');
        });
        document.getElementById('ptMethodCancel').addEventListener('click', () => methodModal.classList.remove('show'));
        document.getElementById('ptMethodOk').addEventListener('click', () => {
            localStorage.setItem('app_pt_method', tempMethodId);
            methodModal.classList.remove('show');
            renderPrayerTimes();
            renderDrawerPrayerDetailsLine();
        });

        // 2. Precautions Picker
        const precModal = document.getElementById('ptPrecautionsModal');
        let tempPrec = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 7, isha: 0 };

        function syncPrecVals() {
            document.getElementById('pValFajr').textContent = tempPrec.fajr;
            document.getElementById('pValSunrise').textContent = tempPrec.sunrise;
            document.getElementById('pValDhuhr').textContent = tempPrec.dhuhr;
            document.getElementById('pValAsr').textContent = tempPrec.asr;
            document.getElementById('pValMaghrib').textContent = tempPrec.maghrib;
            document.getElementById('pValIsha').textContent = tempPrec.isha;
        }

        document.getElementById('openPtPrecautionsRow').addEventListener('click', () => {
            tempPrec = { ...loadPrayerConfig().precautions };
            syncPrecVals();
            precModal.classList.add('show');
        });
        precModal.addEventListener('click', (e) => {
            if (e.target === precModal) precModal.classList.remove('show');
        });
        precModal.querySelectorAll('.precaution-mini-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-p');
                const delta = parseInt(btn.getAttribute('data-d'), 10);
                tempPrec[key] = Math.max(-30, Math.min(30, (tempPrec[key] || 0) + delta));
                syncPrecVals();
            });
        });
        document.getElementById('ptPrecCancel').addEventListener('click', () => precModal.classList.remove('show'));
        document.getElementById('ptPrecOk').addEventListener('click', () => {
            localStorage.setItem('app_pt_precautions', JSON.stringify(tempPrec));
            precModal.classList.remove('show');
            renderPrayerTimes();
            renderDrawerPrayerDetailsLine();
        });

        // 3. Asr Calculation Picker
        const asrModal = document.getElementById('ptAsrModal');
        const asrListEl = document.getElementById('ptAsrList');
        let tempAsr = 'hanafi';
        const ASR_OPTIONS = [
            { id: 'hanafi', name: 'Hanafi' },
            { id: 'shafi', name: 'Shafi' }
        ];

        function renderAsrList() {
            asrListEl.innerHTML = '';
            ASR_OPTIONS.forEach((opt) => {
                const checked = opt.id === tempAsr;
                const row = document.createElement('div');
                row.className = 'pt-check-item' + (checked ? ' checked' : '');
                row.innerHTML = `<span class="pt-check-box">${checked ? '✓' : ''}</span><span>${opt.name}</span>`;
                row.addEventListener('click', () => {
                    tempAsr = opt.id;
                    renderAsrList();
                });
                asrListEl.appendChild(row);
            });
        }

        document.getElementById('openPtAsrRow').addEventListener('click', () => {
            tempAsr = loadPrayerConfig().asrMadhab;
            renderAsrList();
            asrModal.classList.add('show');
        });
        asrModal.addEventListener('click', (e) => {
            if (e.target === asrModal) asrModal.classList.remove('show');
        });
        document.getElementById('ptAsrCancel').addEventListener('click', () => asrModal.classList.remove('show'));
        document.getElementById('ptAsrOk').addEventListener('click', () => {
            localStorage.setItem('app_madhab', tempAsr);
            asrModal.classList.remove('show');
            renderPrayerTimes();
            renderDrawerPrayerDetailsLine();
        });

        // 4. High-Latitude Calculation Picker
        const highLatModal = document.getElementById('ptHighLatModal');
        const highLatListEl = document.getElementById('ptHighLatList');
        let tempHighLat = 'angle';

        function renderHighLatList() {
            highLatListEl.innerHTML = '';
            HIGH_LAT_METHODS.forEach((opt) => {
                const checked = opt.id === tempHighLat;
                const row = document.createElement('div');
                row.className = 'pt-check-item' + (checked ? ' checked' : '');
                row.innerHTML = `<span class="pt-check-box">${checked ? '✓' : ''}</span><span>${opt.name}</span>`;
                row.addEventListener('click', () => {
                    tempHighLat = opt.id;
                    renderHighLatList();
                });
                highLatListEl.appendChild(row);
            });
        }

        document.getElementById('openPtHighLatRow').addEventListener('click', () => {
            tempHighLat = loadPrayerConfig().highLat;
            renderHighLatList();
            highLatModal.classList.add('show');
        });
        highLatModal.addEventListener('click', (e) => {
            if (e.target === highLatModal) highLatModal.classList.remove('show');
        });
        document.getElementById('ptHighLatCancel').addEventListener('click', () => highLatModal.classList.remove('show'));
        document.getElementById('ptHighLatOk').addEventListener('click', () => {
            localStorage.setItem('app_pt_highlat', tempHighLat);
            highLatModal.classList.remove('show');
            renderPrayerTimes();
            renderDrawerPrayerDetailsLine();
        });
    }

    function parseTime12HrToDate(timeStr, baseDate) {
        const m = String(timeStr || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
        if (!m) return null;
        let h = parseInt(m[1], 10);
        const min = parseInt(m[2], 10);
        const ap = m[3].toUpperCase();
        if (ap === 'AM' && h === 12) h = 0;
        else if (ap === 'PM' && h !== 12) h += 12;
        return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), h, min, 0, 0);
    }

    function formatDurationHm(diffMs) {
        const totalMins = Math.max(0, Math.ceil(diffMs / 60000));
        const hrs = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        if (hrs > 0) return hrs + 'h ' + mins + 'm';
        return mins + 'm';
    }

    function renderDrawerPrayerDetailsLine() {
        if (typeof window.awRenderUnifiedPrayerUI === 'function' && window.awRenderUnifiedPrayerUI()) return;
        const el = document.getElementById('drawerPrayerDetailsLine');
        if (!el) return;
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        let coords = getDefaultCoordsByTimezone(tz);
        try {
            const savedCoords = JSON.parse(localStorage.getItem('app_hijri_coords') || 'null');
            if (savedCoords && typeof savedCoords.lat === 'number' && typeof savedCoords.lon === 'number') {
                coords = { lat: savedCoords.lat, lon: savedCoords.lon, label: 'GPS' };
            }
        } catch (e) {}
        const cfg = loadPrayerConfig();
        const now = new Date();
        const t = calculatePrayerTimes(now, coords.lat, coords.lon, cfg);

        const waqts = [
            { name: 'Fajr', timeStr: t.fajr, dt: parseTime12HrToDate(t.fajr, now) },
            { name: 'Sunrise', timeStr: t.sunrise, dt: parseTime12HrToDate(t.sunrise, now) },
            { name: 'Dhuhr', timeStr: t.dhuhr, dt: parseTime12HrToDate(t.dhuhr, now) },
            { name: 'Asr', timeStr: t.asr, dt: parseTime12HrToDate(t.asr, now) },
            { name: 'Maghrib', timeStr: t.maghrib, dt: parseTime12HrToDate(t.maghrib, now) },
            { name: 'Isha', timeStr: t.isha, dt: parseTime12HrToDate(t.isha, now) }
        ];

        let nextWaqt = null;
        for (let i = 0; i < waqts.length; i++) {
            if (waqts[i].dt && waqts[i].dt.getTime() > now.getTime()) {
                nextWaqt = waqts[i];
                break;
            }
        }
        if (!nextWaqt) {
            const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
            const tTom = calculatePrayerTimes(tomorrow, coords.lat, coords.lon, cfg);
            nextWaqt = { name: 'Fajr', timeStr: tTom.fajr, dt: parseTime12HrToDate(tTom.fajr, tomorrow) };
        }

        const remText = nextWaqt && nextWaqt.dt ? formatDurationHm(nextWaqt.dt.getTime() - now.getTime()) : '--';

        const waqtMarqueeText =
            'Fajr ' + t.fajr + ' • ' +
            'Dhuhr ' + t.dhuhr + ' • ' +
            'Asr ' + t.asr + ' • ' +
            'Maghrib ' + t.maghrib + ' • ' +
            'Isha ' + t.isha;

        el.innerHTML =
            '<strong>Prayer Times:</strong> ' +
            '<div class="drawer-pt-waqt-row drawer-pt-marquee" dir="ltr">' +
                '<div class="drawer-pt-marquee-track">' +
                    '<span class="drawer-pt-marquee-seg">' + waqtMarqueeText + ' &nbsp;&nbsp;•&nbsp;&nbsp; </span>' +
                    '<span class="drawer-pt-marquee-seg" aria-hidden="true">' + waqtMarqueeText + ' &nbsp;&nbsp;•&nbsp;&nbsp; </span>' +
                '</div>' +
            '</div>' +
            '<div class="drawer-pt-next-line">' +
                '<span>Next: <span class="drawer-pt-next-val">' + nextWaqt.name + ' (' + nextWaqt.timeStr + ')</span></span>' +
                '<span>Remaining: <span class="drawer-pt-rem-val">' + remText + '</span></span>' +
            '</div>';
    }

    window.awraadRenderDrawerPrayerDetails = renderDrawerPrayerDetailsLine;

    function bootPrayerTimes() {
        renderDrawerPrayerDetailsLine();
        setInterval(renderDrawerPrayerDetailsLine, 15000);

        document.addEventListener('click', (e) => {
            if (e.target.closest('#drawerPrayerDetailsLine')) {
                e.preventDefault();
                buildPrayerModalOnce();
                if (renderPrayerTimesRef) renderPrayerTimesRef();
                const prayerModal = document.getElementById('prayerTimesModal');
                if (prayerModal) prayerModal.classList.add('show');
                if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
                return;
            }
            const openBtn = e.target.closest('#openPrayerTimesBtn');
            if (!openBtn) return;
            e.preventDefault();
            buildPrayerModalOnce();
            if (renderPrayerTimesRef) renderPrayerTimesRef();
            const prayerModal = document.getElementById('prayerTimesModal');
            if (prayerModal) prayerModal.classList.add('show');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();

            if (typeof window.awraadRequestLocationOnce === 'function') {
                window.awraadRequestLocationOnce(() => {
                    renderDrawerPrayerDetailsLine();
                    if (prayerModal && prayerModal.classList.contains('show') && renderPrayerTimesRef) {
                        renderPrayerTimesRef();
                    }
                });
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootPrayerTimes);
    } else {
        bootPrayerTimes();
    }


    /* AW_UNIFIED_PRAYER_SYNC_V2_START */
    let awDrawerFlowIdx = -1;
    let awDrawerFlowTimer = null;
    let awDrawerFlowKey = '';
    let awDrawerLastCurId = '';
    const AW_DRAWER_FLOW_HOLD_MS = 10000;

    function awResolveCurrentCoords() {
        try {
            const keys = ['app_pt_coords', 'app_hijri_coords', 'awraad_gps_coords'];
            for (let i = 0; i < keys.length; i++) {
                const raw = localStorage.getItem(keys[i]);
                if (!raw) continue;
                const parsed = JSON.parse(raw);
                const lat = parsed && (typeof parsed.lat === 'number' ? parsed.lat : parsed.latitude);
                const lon = parsed && (typeof parsed.lon === 'number' ? parsed.lon : parsed.longitude);
                if (typeof lat === 'number' && typeof lon === 'number' && Number.isFinite(lat) && Number.isFinite(lon)) {
                    return { lat, lon };
                }
            }
        } catch (e) {}
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
            return getDefaultCoordsByTimezone(tz);
        } catch (e) {}
        return { lat: 17.3850, lon: 78.4867 };
    }

    function awComputeTodayPrayerObj() {
        try {
            const coords = awResolveCurrentCoords();
            if (!coords) return null;
            return calculatePrayerTimes(new Date(), coords.lat, coords.lon, loadPrayerConfig());
        } catch (e) {
            return null;
        }
    }

    function awFormatRemDuration(diffMins) {
        const m = Math.max(0, Math.round(diffMins));
        if (m < 1) return '< 1m';
        const hrs = Math.floor(m / 60);
        const rem = m % 60;
        if (hrs > 0 && rem > 0) return hrs + 'h ' + rem + 'm';
        if (hrs > 0) return hrs + 'h';
        return rem + 'm';
    }

    function awGetActivePrayerWindow(timesObj, now) {
        const items = (timesObj && Array.isArray(timesObj.items))
            ? timesObj.items.filter(it => typeof it.mins === 'number' && Number.isFinite(it.mins))
            : [];
        if (!items.length) return null;

        const nowMins = now.getHours() * 60 + now.getMinutes();

        let current = items[items.length - 1];
        for (let i = items.length - 1; i >= 0; i--) {
            if (nowMins >= items[i].mins) {
                current = items[i];
                break;
            }
        }

        let next = null;
        let remMins = 0;
        for (let i = 0; i < items.length; i++) {
            if (items[i].mins > nowMins) {
                next = items[i];
                remMins = items[i].mins - nowMins;
                break;
            }
        }
        if (!next) {
            next = items[0];
            remMins = (1440 - nowMins) + next.mins;
        }

        return {
            current,
            next,
            remainingText: awFormatRemDuration(remMins)
        };
    }

    function awEscHtml(s) {
        return String(s || '').replace(/[&<>"']/g, function(ch) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
        });
    }

    function awTranslateLabel(lbl) {
        if (typeof window.awT === 'function') {
            try { return window.awT(lbl); } catch (e) {}
        }
        return lbl;
    }

    function awStopDrawerFlowTimer() {
        if (awDrawerFlowTimer) {
            clearInterval(awDrawerFlowTimer);
            awDrawerFlowTimer = null;
        }
    }

    function awAdvanceDrawerPrayerSlide() {
        if (document.hidden) return;
        const flow = document.querySelector('#awraadSideDrawer .drawer-pt-step-flow');
        if (!flow) return;
        const slides = flow.querySelectorAll('.aw-pt-flow-slide');
        if (slides.length < 2) return;

        const prevIdx = (awDrawerFlowIdx >= 0 && awDrawerFlowIdx < slides.length) ? awDrawerFlowIdx : 0;
        const nextIdx = (prevIdx + 1) % slides.length;
        awDrawerFlowIdx = nextIdx;

        const prevSlide = slides[prevIdx];
        const nextSlide = slides[nextIdx];

        for (let i = 0; i < slides.length; i++) {
            if (i !== prevIdx && i !== nextIdx) {
                slides[i].classList.remove('is-visible', 'is-leaving', 'is-enter');
            }
        }

        nextSlide.classList.remove('is-visible', 'is-leaving');
        nextSlide.classList.add('is-enter');
        void nextSlide.offsetWidth;

        prevSlide.classList.remove('is-visible', 'is-enter');
        prevSlide.classList.add('is-leaving');

        nextSlide.classList.remove('is-enter');
        nextSlide.classList.add('is-visible');

        setTimeout(function() {
            if (!prevSlide.classList.contains('is-visible')) {
                prevSlide.classList.remove('is-leaving');
            }
        }, 720);
    }

    function awStartDrawerFlowTimer(resetNow) {
        if (resetNow) awStopDrawerFlowTimer();
        if (!awDrawerFlowTimer) {
            awDrawerFlowTimer = setInterval(awAdvanceDrawerPrayerSlide, AW_DRAWER_FLOW_HOLD_MS);
        }
    }

    function awResetDrawerFlowToActive() {
        const flow = document.querySelector('#awraadSideDrawer .drawer-pt-step-flow');
        if (!flow) return;
        const slides = flow.querySelectorAll('.aw-pt-flow-slide');
        if (!slides.length) return;
        let targetIdx = 0;
        for (let i = 0; i < slides.length; i++) {
            if (slides[i].getAttribute('data-pt-active') === '1') {
                targetIdx = i;
                break;
            }
        }
        awDrawerFlowIdx = targetIdx;
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove('is-visible', 'is-leaving', 'is-enter');
            if (i === targetIdx) slides[i].classList.add('is-visible');
        }
        awStartDrawerFlowTimer(true);
    }

    function awRenderUnifiedPrayerUI(passedTimes) {
        const timesObj = (passedTimes && Array.isArray(passedTimes.items))
            ? passedTimes
            : (window.__awLastPrayerTimesObj && Array.isArray(window.__awLastPrayerTimesObj.items)
                ? window.__awLastPrayerTimesObj
                : awComputeTodayPrayerObj());
        if (!timesObj || !Array.isArray(timesObj.items)) return false;

        window.__awLastPrayerTimesObj = timesObj;
        const now = new Date();
        const state = awGetActivePrayerWindow(timesObj, now);
        if (!state) return false;

        const cur = state.current;
        const nxt = state.next;
        const curNameDisplay = awTranslateLabel(cur.name);
        const nxtNameDisplay = awTranslateLabel(nxt.name);
        const statusText = cur.isMakrooh
            ? (cur.id === 'ghuroob' ? (curNameDisplay + ' (Now)') : ('Makrooh Waqt: ' + curNameDisplay))
            : ('Now: ' + curNameDisplay);
        const nextText = 'Next: ' + nxtNameDisplay + ' (' + nxt.time + ')';
        const remText = 'Remaining: ' + state.remainingText;

        // 1. Update Prayer Times Pop-up (All 9 Uniform Rows + Active/Makrooh Highlight + Live Banner)
        const modal = document.getElementById('prayerTimesModal');
        if (modal) {
            for (let i = 0; i < timesObj.items.length; i++) {
                const it = timesObj.items[i];
                const valEl = document.getElementById(it.elId);
                if (valEl) valEl.textContent = it.time || '--:--';
                const row = modal.querySelector('.prayer-row[data-pt-id="' + it.id + '"]');
                if (row) {
                    const isActive = (cur && cur.id === it.id);
                    row.classList.toggle('aw-pt-now', isActive && !it.isMakrooh);
                    row.classList.toggle('aw-pt-makrooh', isActive && it.isMakrooh);
                    const badge = row.querySelector('.aw-pt-badge');
                    if (badge) {
                        badge.textContent = isActive ? (it.isMakrooh ? (it.id === 'ghuroob' ? 'NOW' : 'MAKROOH') : 'NOW') : '';
                    }
                }
            }

            const liveCard = document.getElementById('ptLiveStatusCard');
            const liveBadge = document.getElementById('ptLiveCurrentBadge');
            const liveNext = document.getElementById('ptLiveNextLabel');
            const liveRem = document.getElementById('ptLiveRemLabel');
            if (liveCard) liveCard.classList.toggle('is-makrooh', Boolean(cur.isMakrooh));
            if (liveBadge) liveBadge.textContent = statusText;
            if (liveNext) liveNext.textContent = nextText;
            if (liveRem) liveRem.textContent = remText;
        }

        // 2. Update Menu Drawer Sticky Prayer Bar (10-Second Stepped Benchmark Float for all 9 Awqaat)
        const drawerBar = document.querySelector('#awraadSideDrawer .drawer-pt-sticky-bar');
        if (drawerBar) {
            const pillCls = cur.isMakrooh ? 'drawer-pt-status-pill is-makrooh' : 'drawer-pt-status-pill is-now';
            const nextFlowKey = timesObj.items.map(function(it) {
                return it.id + '|' + awTranslateLabel(it.name) + '|' + it.time + '|' + (cur.id === it.id ? '1' : '0');
            }).join(';');

            let flowEl = drawerBar.querySelector('.drawer-pt-step-flow');
            if (!flowEl) {
                drawerBar.innerHTML =
                    '<div class="drawer-pt-head-row">' +
                        '<span class="drawer-pt-title" data-i18n-orig="Prayer Times:">' + awEscHtml(awTranslateLabel('Prayer Times:')) + '</span>' +
                        '<span class="' + pillCls + '">' + awEscHtml(statusText) + '</span>' +
                    '</div>' +
                    '<div class="drawer-pt-waqt-row drawer-pt-step-flow"></div>' +
                    '<div class="drawer-pt-next-row">' +
                        '<span class="drawer-pt-next-txt">' + awEscHtml(nextText) + '</span>' +
                        '<span class="drawer-pt-rem-txt">' + awEscHtml(remText) + '</span>' +
                    '</div>';
                flowEl = drawerBar.querySelector('.drawer-pt-step-flow');
                awDrawerFlowKey = '';
            } else {
                const titleEl = drawerBar.querySelector('.drawer-pt-title');
                const pillEl = drawerBar.querySelector('.drawer-pt-status-pill');
                const nextEl = drawerBar.querySelector('.drawer-pt-next-txt');
                const remEl = drawerBar.querySelector('.drawer-pt-rem-txt');
                if (titleEl) titleEl.textContent = awTranslateLabel('Prayer Times:');
                if (pillEl) {
                    pillEl.className = pillCls;
                    pillEl.textContent = statusText;
                }
                if (nextEl) nextEl.textContent = nextText;
                if (remEl) remEl.textContent = remText;
            }

            if (flowEl && nextFlowKey !== awDrawerFlowKey) {
                const curIdx = Math.max(0, timesObj.items.findIndex(function(it) { return it.id === cur.id; }));
                const shouldSnapToActive = (awDrawerFlowIdx < 0 || awDrawerFlowIdx >= timesObj.items.length || awDrawerLastCurId !== cur.id);
                if (shouldSnapToActive) awDrawerFlowIdx = curIdx;
                awDrawerLastCurId = cur.id;
                awDrawerFlowKey = nextFlowKey;

                flowEl.innerHTML = timesObj.items.map(function(it, idx) {
                    const isAct = (cur && cur.id === it.id);
                    const stateCls = isAct ? (it.isMakrooh ? ' is-makrooh' : ' is-now') : '';
                    const visCls = (idx === awDrawerFlowIdx) ? ' is-visible' : '';
                    const badgeTxt = isAct ? (it.isMakrooh ? (it.id === 'ghuroob' ? 'NOW' : 'MAKROOH') : 'NOW') : '';
                    const badgeHtml = badgeTxt ? ('<span class="aw-pt-flow-badge">' + awEscHtml(badgeTxt) + '</span>') : '';
                    return '<div class="aw-pt-flow-slide' + stateCls + visCls + '" data-pt-id="' + awEscHtml(it.id) + '" data-pt-active="' + (isAct ? '1' : '0') + '">' +
                        '<span class="aw-pt-flow-left">' +
                            '<span class="aw-pt-flow-name">' + awEscHtml(awTranslateLabel(it.name)) + '</span>' +
                            badgeHtml +
                        '</span>' +
                        '<span class="aw-pt-flow-time">' + awEscHtml(it.time) + '</span>' +
                    '</div>';
                }).join('');

                awStartDrawerFlowTimer(shouldSnapToActive);
            } else {
                awStartDrawerFlowTimer(false);
            }
            return true;
        }
        return Boolean(modal);
    }

    function awRefreshSunThemeTimesNow() {
        const obj = awComputeTodayPrayerObj();
        if (obj) awRenderUnifiedPrayerUI(obj);
    }

    window.awRefreshSunThemeTimes = awRefreshSunThemeTimesNow;
    window.awRenderUnifiedPrayerUI = awRenderUnifiedPrayerUI;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(awRefreshSunThemeTimesNow, 40);
            setTimeout(awRefreshSunThemeTimesNow, 350);
        });
    } else {
        setTimeout(awRefreshSunThemeTimesNow, 40);
    }

    setInterval(function() { awRenderUnifiedPrayerUI(); }, 30000);
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) awRefreshSunThemeTimesNow();
    });
    window.addEventListener('focus', awRefreshSunThemeTimesNow);
    document.addEventListener('click', function(e) {
        const menuHit = e.target && e.target.closest ? e.target.closest('#menuToggleBtn') : null;
        if (menuHit) {
            setTimeout(function() {
                awRefreshSunThemeTimesNow();
                awResetDrawerFlowToActive();
            }, 60);
            return;
        }
        const t = e.target && e.target.closest
            ? e.target.closest('#openPrayerTimesBtn, [data-trigger="openPrayerTimesBtn"], .aw-lang-pill, #ptMethodOk, #ptPrecOk, #ptAsrOk, #ptHighLatOk')
            : null;
        if (t) {
            setTimeout(awRefreshSunThemeTimesNow, 60);
            setTimeout(awRefreshSunThemeTimesNow, 260);
        }
    }, true);
    /* AW_UNIFIED_PRAYER_SYNC_V2_END */
})();
// ==========================================
// PART 13: DOUBLE-TAP BACK TO EXIT & MODAL BACK HANDLER (PURE JS + CSS)
// ==========================================
(function() {
    const EXIT_WINDOW_MS = 2000;
    let exitResetTimer = null;
    let lastCapacitorBackTime = 0;

    function isMainMenuRoot() {
        const path = (window.location.pathname || '').toLowerCase();
        const isRootPage = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';
        const hash = (window.location.hash || '').toLowerCase();
        const isRootHash = hash === '' || hash === '#' || hash === '#main-menu';
        return isRootPage && isRootHash;
    }

    function showExitToast(message) {
        let toast = document.getElementById('awraadExitToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'awraadExitToast';
            toast.className = 'exit-toast print-none';
            document.body.appendChild(toast);
        }
        toast.setAttribute('dir', 'auto');
        toast.textContent = /* AW_EXIT_TOAST_I18N_V1 */ ((typeof window.awT === 'function') ? window.awT(message || 'App band karne ke liye dobara tap karein') : (message || 'App band karne ke liye dobara tap karein'));
        // Restart animation cleanly
        toast.classList.remove('show');
        void toast.offsetWidth;
        toast.classList.add('show');
    }

    function hideExitToast() {
        const toast = document.getElementById('awraadExitToast');
        if (toast) toast.classList.remove('show');
    }

    function closeTopOpenModal() {
        const selectors = [
            '#awExitConfirmModal.show',
            '#navWarningModal.show',
            '#resetAllConfirmModal.show',
            '.hijri-stepper-modal.show',
            '.pt-submodal.show',
            '.palette-modal.show',
            '#awDockAwraadModal.show',
            '#quickSearchModal.show',
            '#bookmarksModal.show',
            '.settings-modal.show',
            '.events-modal.show',
            '.prayer-modal.show',
            '#autoScrollBar.show'
        ];
        for (let i = 0; i < selectors.length; i++) {
            const el = document.querySelector(selectors[i]);
            if (el) {
                el.classList.remove('show');
                if (selectors[i].indexOf('autoScrollBar') !== -1 && typeof window.awraadStopAutoScroll === 'function') {
                    window.awraadStopAutoScroll();
                }
                if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
                return true;
            }
        }
        const shortcutRail = document.getElementById('awraadShortcutRail');
        if (shortcutRail && shortcutRail.classList.contains('open')) {
            if (typeof window.awraadCloseShortcutRail === 'function') window.awraadCloseShortcutRail();
            return true;
        }
        const tbModal = document.getElementById('tasbeehModal');
        if (tbModal && tbModal.classList.contains('show') && tbModal.classList.contains('aw-tasbeeh-dock-full')) {
            tbModal.classList.remove('show', 'aw-tasbeeh-dock-full');
            if (typeof window.awraadSyncTasbeehDockState === 'function') window.awraadSyncTasbeehDockState();
            const cntEl = document.getElementById('tasbeehCount');
            const minBar = document.getElementById('tasbeehMinimized');
            if (minBar && cntEl && parseInt(cntEl.textContent || '0', 10) > 0) {
                minBar.style.display = 'flex';
            }
            return true;
        }
        const sideDrawer = document.getElementById('awraadSideDrawer');
        if (sideDrawer && sideDrawer.classList.contains('open')) {
            if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
            return true;
        }
        return false;
    }

    // Native Android MainActivity OnBackPressedCallback bridge (100% reliable Double-Tap Back to Exit)
    window.awraadHandleNativeBack = function() {
        try {
            // 1. Close open side drawer / shortcut rail / full dock Tasbeeh / top modal first
            const sideDrawer = document.getElementById('awraadSideDrawer');
            if (sideDrawer && sideDrawer.classList.contains('open')) {
                if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
                else sideDrawer.classList.remove('open');
                return 'HANDLED';
            }
            const shortcutRail = document.getElementById('awraadShortcutRail');
            if (shortcutRail && shortcutRail.classList.contains('open')) {
                if (typeof window.awraadCloseShortcutRail === 'function') window.awraadCloseShortcutRail();
                else shortcutRail.classList.remove('open');
                return 'HANDLED';
            }
            const dockTasbeeh = document.getElementById('tasbeehModal');
            if (dockTasbeeh && dockTasbeeh.classList.contains('show') && dockTasbeeh.classList.contains('aw-tasbeeh-dock-full')) {
                const closeTb = document.getElementById('closeTasbeehBtn');
                if (closeTb) closeTb.click();
                else dockTasbeeh.classList.remove('show', 'aw-tasbeeh-dock-full');
                return 'HANDLED';
            }
            if (closeTopOpenModal()) return 'HANDLED';

            const path = (window.location.pathname || '').toLowerCase();
            const isRootPage = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';
            const hash = (window.location.hash || '').toLowerCase();

            // 2. If active Tasbeeh session inside a section, let Tasbeeh warning guard handle it
            if ((window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) && !isMainMenuRoot()) {
                window.history.back();
                return 'HANDLED';
            }

            // 3. Sub-section hash on index.html (e.g. #dalail, #shajara) -> single Back returns to Main Page
            if (isRootPage && hash && hash !== '#' && hash !== '#main-menu' && hash !== '#top') {
                try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
                try {
                    history.replaceState(null, '', window.location.pathname + '#main-menu');
                    if (typeof window.showActiveSection === 'function') {
                        window.showActiveSection();
                    } else {
                        window.location.replace(window.location.pathname + '#main-menu');
                    }
                } catch (e) {
                    window.location.hash = '#main-menu';
                }
                return 'HANDLED';
            }

            // 4. Inside any other section page -> single Back goes to previous page step-by-step until Main Page
            if (!isMainMenuRoot()) {
                try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
                return 'GO_BACK';
            }

            // 5. On Main Page -> 1st Back tap shows Roman English toast, 2nd tap within window exits app
            const now = Date.now();
            if (now - lastCapacitorBackTime < EXIT_WINDOW_MS) {
                hideExitToast();
                lastCapacitorBackTime = 0;
                return 'EXIT';
            }
            lastCapacitorBackTime = now;
            showExitToast('App band karne ke liye dobara tap karein');
            if (exitResetTimer) clearTimeout(exitResetTimer);
            exitResetTimer = setTimeout(hideExitToast, EXIT_WINDOW_MS);
            return 'HANDLED';
        } catch (err) {
            return 'FALLBACK';
        }
    };

    function armExitGuard() {
        if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) return;
        if (!isMainMenuRoot()) return;

        try {
            if (history.state && history.state.awraadExitGuard) return;

            if (!history.state || !history.state.awraadExitBase) {
                history.replaceState({ awraadExitBase: true }, '', window.location.href);
            }
            history.pushState({ awraadExitGuard: true }, '', window.location.href);
        } catch (err) {}
    }

    // 1. Native Capacitor App Plugin listener (agar future mein @capacitor/app install ho to automatically use hoga)
    let usingCapacitorPlugin = false;
    function setupCapacitorBackListener() {
        try {
            const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
            if (capApp && typeof capApp.addListener === 'function') {
                usingCapacitorPlugin = true;
                capApp.addListener('backButton', function(data) {
                    if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) {
                        window.history.back();
                        return;
                    }
                    if (closeTopOpenModal()) return;

                    if (!isMainMenuRoot()) {
                        try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (err) {}
                        if (data && data.canGoBack) window.history.back();
                        else window.location.replace('./index.html');
                        return;
                    }
                    if (false && data && data.canGoBack) {
                        try {
                            if (typeof window.awraadFlushReadingProgress === 'function') {
                                window.awraadFlushReadingProgress();
                            }
                        } catch (err) {}
                        window.history.back();
                        return;
                    }

                    const now = Date.now();
                    if (now - lastCapacitorBackTime < EXIT_WINDOW_MS) {
                        hideExitToast();
                        if (typeof capApp.exitApp === 'function') {
                            capApp.exitApp();
                        }
                    } else {
                        lastCapacitorBackTime = now;
                        showExitToast('App band karne ke liye dobara tap karein');
                        if (exitResetTimer) clearTimeout(exitResetTimer);
                        exitResetTimer = setTimeout(hideExitToast, EXIT_WINDOW_MS);
                    }
                });
            }
        } catch (err) {}
    }

    // 2. Pure JavaScript History Guard (Capacitor WebView without plugins + Mobile Browser / PWA)
    function initBackGuardSystem() {
        setupCapacitorBackListener();
        if (usingCapacitorPlugin) return;

        armExitGuard();

        // First user tap/scroll par ensure karein ke guard armed ho (Chrome History Intervention safety)
        const onFirstGesture = () => {
            if (!exitResetTimer && isMainMenuRoot()) {
                armExitGuard();
            }
        };
        document.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });

        window.addEventListener('pageshow', () => {
            if (!exitResetTimer && isMainMenuRoot()) {
                armExitGuard();
            }
        });

        window.addEventListener('popstate', (e) => {
            /* AW_SUPPRESS_TRAP_POP_V1 */
            if (window.__awSuppressTasbeehPopUntil && Date.now() < window.__awSuppressTasbeehPopUntil) return;
            // Tasbeeh active hone par Part 4 ka Tasbeeh Guard priority lega
            if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) return;

            // Agar koi popup/modal/menu khula ho to pehle usay band karein aur guard wapas lagayein
            if (closeTopOpenModal()) {
                if (exitResetTimer) {
                    clearTimeout(exitResetTimer);
                    exitResetTimer = null;
                }
                hideExitToast();
                if (isMainMenuRoot()) {
                    armExitGuard();
                }
                return;
            }

            // Agar user Main Menu ke guard state se peeche base state par aaya hai -> 1st Back tap!
            if (isMainMenuRoot() && e.state && e.state.awraadExitBase) {
                showExitToast('App band karne ke liye dobara tap karein');

                if (exitResetTimer) clearTimeout(exitResetTimer);
                // 2 second ke andar 2nd Back tap hoga to base state se seedha app close ho jayega.
                // Agar 2 second mein tap nahi kiya to toast hat kar guard dobara arm ho jayega.
                exitResetTimer = setTimeout(() => {
                    exitResetTimer = null;
                    hideExitToast();
                    if (!(window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) && isMainMenuRoot()) {
                        armExitGuard();
                    }
                }, EXIT_WINDOW_MS);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBackGuardSystem);
    } else {
        initBackGuardSystem();
    }
})();
// ==========================================
// PART 14: AUTO RESPONSIVE TABLE WRAPPER (ZERO PAGE OVERFLOW)
// ==========================================
(function() {
    function wrapResponsiveTables() {
        document.querySelectorAll('.shijra-table').forEach(function(tbl) {
            if (tbl.parentElement && tbl.parentElement.classList.contains('table-scroll-wrap')) return;
            var wrap = document.createElement('div');
            wrap.className = 'table-scroll-wrap';
            tbl.parentNode.insertBefore(wrap, tbl);
            wrap.appendChild(tbl);
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wrapResponsiveTables);
    } else {
        wrapResponsiveTables();
    }
})();
// ==========================================
// PART 15: FULL-SCREEN ADAPTIVE ROYAL EMERALD LAUNCH SPLASH (v8.44)
// ==========================================
(function() {
    const SPLASH_DURATION_MS = 10000;
    const SPLASH_KEY = 'awraad_splash_shown';

    function removePendingCover() {
        document.documentElement.classList.remove('awraad-splash-pending');
        const st = document.getElementById('awraad-splash-preload-style');
        if (st && st.parentNode) st.parentNode.removeChild(st);
    }

    function isNativeSplashActive() {
        try {
            return Boolean(
                window.AwraadNativeSplash ||
                (navigator.userAgent && navigator.userAgent.indexOf('AwraadNativeSplashV1') !== -1)
            );
        } catch (e) { return false; }
    }

    function showLaunchSplash() {
        if (isNativeSplashActive()) {
            try { sessionStorage.setItem(SPLASH_KEY, '1'); } catch (e) {}
            removePendingCover();
            return;
        }
        try {
            if (sessionStorage.getItem(SPLASH_KEY)) {
                removePendingCover();
                return;
            }
            sessionStorage.setItem(SPLASH_KEY, '1');
        } catch (err) {}

        if (document.getElementById('awraadSplashScreen') || !document.body) {
            removePendingCover();
            return;
        }

        const splash = document.createElement('div');
        splash.id = 'awraadSplashScreen';
        splash.className = 'aw-royal-splash-v840 print-none';
        splash.setAttribute('role', 'presentation');
        splash.setAttribute('aria-label', 'Awraad e Alaviya Nooriya');

        document.documentElement.classList.add('awraad-splash-open');
        document.body.classList.add('awraad-splash-open');
        document.body.appendChild(splash);

        requestAnimationFrame(() => {
            requestAnimationFrame(removePendingCover);
        });

        let dismissed = false;
        let holdTimer = null;
        function dismissSplash() {
            if (dismissed) return;
            dismissed = true;
            clearTimeout(holdTimer);
            removePendingCover();
            splash.classList.add('splash-hide');
            document.documentElement.classList.remove('awraad-splash-open');
            document.body.classList.remove('awraad-splash-open');
            setTimeout(() => {
                if (splash.parentNode) splash.parentNode.removeChild(splash);
            }, 460);
        }

        splash.addEventListener('click', dismissSplash, { passive: true });
        holdTimer = setTimeout(dismissSplash, SPLASH_DURATION_MS);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showLaunchSplash);
    } else {
        showLaunchSplash();
    }
})();
// ==========================================
// PART 16: LIVE SESSION (GOOGLE MEET), DUAL HIJRI CALENDAR, SHAJARA MASHAYKHEEN URS & INDIVIDUAL URDU NOTIFICATIONS
// ==========================================
(function() {
    const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const RRULE_DAYS = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

    const HIJRI_MONTHS_UR = [
        'محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی',
        'جمادی الاول', 'جمادی الثانی', 'رجب', 'شعبان',
        'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'
    ];
    const HIJRI_MONTHS_EN = [
        'Muharram', 'Safar', 'Rabi-ul-Awwal', 'Rabi-us-Sani',
        'Jumada-ul-Awwal', 'Jumada-us-Sani', 'Rajab', 'Shaban',
        'Ramadan', 'Shawwal', 'Zil-Qadah', 'Zil-Hijjah'
    ];
    const URS_CACHE_KEY = 'awraad_shajara_urs_cache_v2';
    const URS_NOTIF_ENABLED_KEY = 'app_urs_notif_enabled';
    const URS_NOTIF_TIME_KEY = 'app_urs_notif_time'; // 'morning' | 'maghrib' | 'both'
    const URS_NOTIF_CHANNEL_ID = 'awraad_urs_channel';
    const URS_NOTIF_ID_MORNING_BASE = 50000;
    const URS_NOTIF_ID_MAGHRIB_BASE = 60000;
    const URS_NOTIF_ID_MAX = 69999;

    const FALLBACK_CONFIG = {
        autoLoadShajaraUrs: true,
        liveSession: {
            id: "weekly-tuesday-session",
            title: "Weekly Online Session - Tafseer Ul Quran [ONLY For Ladies]",
            titleUr: "",
            host: "Conducted by: Hazrath Qibla",
            sessionMode: "Session Mode: Online [Google Meet]",
            description: "",
            meetUrl: "",
            isRecurringWeekly: true,
            intervalWeeks: 1,
            dayOfWeek: 2,
            startHour: 11,
            startMinute: 0,
            durationMinutes: 60,
            showEndTime: true,
            timezoneLabel: "IST",
            location: "Online [Google Meet]",
            customStartISO: ""
        },
        liveSessions: [
            {
                id: "weekly-tuesday-session",
                title: "Weekly Online Session - Tafseer Ul Quran [ONLY For Ladies]",
                titleUr: "",
                host: "Conducted by: Hazrath Qibla",
                sessionMode: "Session Mode: Online [Google Meet]",
                description: "",
                meetUrl: "",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 2,
                startHour: 11,
                startMinute: 0,
                durationMinutes: 60,
                showEndTime: true,
                timezoneLabel: "IST",
                location: "Online [Google Meet]",
                customStartISO: ""
            },
            {
                id: "weekly-sunday-halqa",
                title: "Halqa e Zikr o Taalemaat",
                titleUr: "حلقۂ ذکر و تعلیمات",
                host: "",
                sessionMode: "",
                description: "",
                meetUrl: "",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 0,
                startHour: 16,
                startMinute: 40,
                durationMinutes: 60,
                showEndTime: false,
                timezoneLabel: "IST",
                location: "Khankhaa e Alaviya Nooriya, Saadaat Nagar",
                customStartISO: ""
            },
            {
                id: "weekly-saturday-taleemaat",
                title: "Khusoosi Taleemaat Session [For Ahle Silsila]",
                titleUr: "",
                host: "Conducted by: Sajjaad e Sahab",
                sessionMode: "",
                description: "",
                meetUrl: "",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 6,
                startHour: 7,
                startMinute: 0,
                durationMinutes: 60,
                showEndTime: false,
                timezoneLabel: "IST",
                location: "Khankha e Alaviya Nooriya",
                customStartISO: ""
            },
            {
                id: "biweekly-saturday-ladies",
                title: "Khusoosi Taaleemaat Session [ONLY For Ladies of Ahle Silsila]",
                titleUr: "",
                host: "Conducted by: Abid Mulsaab",
                sessionMode: "",
                description: "",
                meetUrl: "",
                isRecurringWeekly: true,
                intervalWeeks: 2,
                anchorDate: "2026-11-28",
                dayOfWeek: 6,
                startHour: 18,
                startMinute: 15,
                durationMinutes: 60,
                showEndTime: false,
                customTimeLabel: "After Maghrib",
                timezoneLabel: "IST",
                location: "",
                customStartISO: ""
            }
        ],
        googleCalendarEmbedUrl: "",
        events: [
            {
                id: "weekly-tuesday-session",
                title: "Weekly Online Session - Tafseer Ul Quran [ONLY For Ladies]",
                titleUr: "",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 2,
                startHour: 11,
                startMinute: 0,
                durationMinutes: 60,
                location: "Online [Google Meet]",
                description: "Conducted by: Hazrath Qibla • Session Mode: Online [Google Meet] • 11:00 AM to 12:00 PM IST (60 mins)",
                meetUrl: ""
            },
            {
                id: "weekly-sunday-halqa",
                title: "Halqa e Zikr o Taalemaat",
                titleUr: "حلقۂ ذکر و تعلیمات",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 0,
                startHour: 16,
                startMinute: 40,
                durationMinutes: 60,
                location: "Khankhaa e Alaviya Nooriya, Saadaat Nagar",
                description: "Every Sunday @ 4:40 PM — Halqa e Zikr o Taalemaat @ Khankhaa e Alaviya Nooriya, Saadaat Nagar.",
                meetUrl: ""
            },
            {
                id: "weekly-saturday-taleemaat",
                title: "Khusoosi Taleemaat Session [For Ahle Silsila]",
                titleUr: "",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 6,
                startHour: 7,
                startMinute: 0,
                durationMinutes: 60,
                location: "Khankha e Alaviya Nooriya",
                description: "Conducted by: Sajjaad e Sahab • Every Saturday @ 7:00 AM @ Khankha e Alaviya Nooriya.",
                meetUrl: ""
            },
            {
                id: "biweekly-saturday-ladies",
                title: "Khusoosi Taaleemaat Session [ONLY For Ladies of Ahle Silsila]",
                titleUr: "",
                isRecurringWeekly: true,
                intervalWeeks: 2,
                anchorDate: "2026-11-28",
                dayOfWeek: 6,
                startHour: 18,
                startMinute: 15,
                durationMinutes: 60,
                customTimeLabel: "After Maghrib",
                location: "",
                description: "Conducted by: Abid Mulsaab • Every Alternate Saturday — After Maghrib.",
                meetUrl: ""
            },
            {
                id: "thursday-khatm",
                title: "Shab-e-Jumu'ah Awraad & Durood Gathering",
                titleUr: "شبِ جمعہ محفلِ درود و اوراد",
                isRecurringWeekly: true,
                intervalWeeks: 1,
                dayOfWeek: 4,
                startHour: 21,
                startMinute: 0,
                durationMinutes: 45,
                location: "Online / Home",
                description: "Shab-e-Jumu'ah mein Dalail-ul-Khairat aur khas Durood Shareef ka ihtimam.",
                meetUrl: ""
            }
        ],
        monthlyHijriEvents: [
            {
                id: "monthly-gyarhween-fatiha",
                title: "Har Chaand ki 11 Taareeq - Gyaarwii ki Faatiha Ka Ihtemaam Kare",
                titleUr: "ہر چاند کی ۱۱ تاریخ — گیارہویں کی فاتحہ کا اہتمام کریں",
                hijriDay: 11,
                description: "Har Chaand ki 11 Taareeq ko Gyaarwii ki Faatiha aur Isaal-e-Sawab ka ihtemaam karein."
            }
        ],
        hijriEvents: [
            {
                id: "urs-ghaus-e-azam",
                type: "urs",
                title: "Urs-e-Ghaus-e-Azam (R.A.) — Gyarhween Shareef",
                titleUr: "عرسِ غوثِ اعظم حضرت شیخ عبدالقادر جیلانی رضی اللہ عنہ",
                hijriDay: 11,
                hijriMonth: 4,
                silsila: "Silsila e Qadriya",
                silsilaUr: "سلسلہ قادریہ",
                wisaalYear: "561ھ",
                location: "بغداد شریف",
                description: "Gyarhween Shareef — Fatiha, Khatm-e-Qadriya aur Isaal-e-Sawab.",
                shajaraHash: "#qadriya"
            },
            {
                id: "urs-khwaja-gharib-nawaz",
                type: "urs",
                title: "Urs-e-Khwaja Gharib Nawaz (R.A.) — Chhati Shareef",
                titleUr: "عرسِ حضرت خواجہ معین الدین چشتی اجمیری رحمۃ اللہ علیہ",
                hijriDay: 6,
                hijriMonth: 7,
                silsila: "Silsila e Chishtiya",
                silsilaUr: "سلسلہ چشتیہ",
                wisaalYear: "633ھ",
                location: "اجمیر شریف",
                description: "Chhati Shareef — Khatm-e-Khwajgan aur Fatiha Khwani.",
                shajaraHash: "#chishtiyya"
            }
        ]
    };

    let eventsModalBuilt = false;
    let configLoadAttempted = false;
    let shajaraFetchStarted = false;
    let shajaraUrsExtracted = [];
    let countdownTimer = null;
    let calViewYear = new Date().getFullYear();
    let calViewMonth = new Date().getMonth();
    let selectedCalDay = new Date().getDate();
    let currentCalSubtab = 'list';
    let useGoogleEmbedMode = false;
    let ursFilterMonth = 0;
    let ursSearchQuery = '';
    let cachedHijriLookup = null;
    let cachedHijriLookupKey = '';
    let notifListenerBound = false;
    let lastNotifStatusText = '';
    let lastNotifScheduleKey = '';

    let hijriFmt = null;
    try {
        hijriFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
            day: 'numeric',
            month: 'numeric',
            year: 'numeric'
        });
    } catch (e) {}

    function toArabicDigits(str) {
        const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
        return String(str === null || str === undefined ? '' : str).replace(/\d/g, (d) => digits[d]);
    }

    function toAsciiDigits(str) {
        return String(str || '')
            .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
            .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06F0));
    }

    function normalizeArabicText(str) {
        return toAsciiDigits(str)
            .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
            .replace(/[أإآٱ]/g, 'ا')
            .replace(/[ىيی]/g, 'ی')
            .replace(/[كک]/g, 'ک')
            .replace(/[ةهہ]/g, 'ہ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Strip leading "اِلٰہِيْ بحرمت" / "إِلٰهِيْ بِحُرْمَةِ" so notifications show pure Mashaykh name
    const LEADING_ILAHI_RE = /^\s*(?:(?:[اأإآ][\u064B-\u065F\u0670]*ل[\u064B-\u065F\u0670]*[ہهھ][\u064B-\u065F\u0670]*[یيے][\u064B-\u065F\u0670]*)\s+)?(?:ب[\u064B-\u065F\u0670]*ح[\u064B-\u065F\u0670]*ر[\u064B-\u065F\u0670]*م[\u064B-\u065F\u0670]*[تة][\u064B-\u065F\u0670]*\s+)/u;

    function cleanMashaykhNameForNotification(rawName) {
        if (!rawName) return '';
        let cleaned = String(rawName).replace(/\s+/g, ' ').trim();
        cleaned = cleaned.replace(LEADING_ILAHI_RE, '').trim();
        cleaned = cleaned.replace(/^عرسِ?\s*مبارک\s*[:\-—]?\s*/u, '').trim();
        return cleaned || String(rawName).trim();
    }

    function mapSilsilaToUrdu(labelEn) {
        const s = String(labelEn || '').toLowerCase();
        if (s.includes('qadriya') || s.includes('قادریہ')) return 'سلسلہ قادریہ';
        if (s.includes('chisht') || s.includes('چشتیہ')) return 'سلسلہ چشتیہ';
        if (s.includes('akbar') || s.includes('اکبریہ')) return 'سلسلہ اکبریہ';
        if (s.includes('asnaad') || s.includes('asnad') || s.includes('دلائل')) return 'اسنادِ دلائل الخیرات';
        return labelEn && /[\u0600-\u06FF]/.test(labelEn) ? labelEn : 'شجرہ علویہ';
    }

    function formatSilsilaRefsUrdu(u) {
        const refs = Array.isArray(u.silsilaRefs) && u.silsilaRefs.length
            ? u.silsilaRefs
            : [{
                labelUr: u.silsilaUr || mapSilsilaToUrdu(u.silsila),
                numberAr: u.silsilaNumber ? toArabicDigits(u.silsilaNumber) : ''
            }];

        if (refs.length === 1) {
            const r = refs[0];
            const urName = r.labelUr || mapSilsilaToUrdu(r.label || u.silsila);
            const numAr = r.numberAr || (r.number ? toArabicDigits(r.number) : '');
            return numAr ? `${urName} — نمبر: ${numAr}` : urName;
        }
        return refs.map((r) => {
            const urName = r.labelUr || mapSilsilaToUrdu(r.label || '');
            const numAr = r.numberAr || (r.number ? toArabicDigits(r.number) : '');
            return numAr ? `${urName} (نمبر: ${numAr})` : urName;
        }).join(' • ');
    }

    // Option 1: Mukammal Urdu Notification Payload (Arabic-Indic Figures)
    function buildUrsNotificationPayload(u) {
        const hijriDayAr = toArabicDigits(u.hijriDay);
        const hijriMonthUr = HIJRI_MONTHS_UR[u.hijriMonth - 1] || '';
        const cleanName = cleanMashaykhNameForNotification(u.titleUr || u.title || '');
        const silsilaPart = formatSilsilaRefsUrdu(u);
        const wisaalAr = u.wisaalYear ? toArabicDigits(u.wisaalYear) : '';

        const metaParts = [];
        if (silsilaPart) metaParts.push(`📜 ${silsilaPart}`);
        if (wisaalAr) metaParts.push(`وصال: ${wisaalAr}`);
        if (u.location) metaParts.push(`مزار: ${u.location}`);

        const title = `🌙 عرسِ مبارک و یومِ وصال — ${hijriDayAr} ${hijriMonthUr}`;
        const line1 = cleanName;
        const line2 = metaParts.join(' | ');
        const line3 = '🤲 فاتحہ خوانی اور ایصالِ ثواب کا اہتمام فرمائیں۔';
        const fullBody = [line1, line2, line3].filter(Boolean).join('\n');

        return {
            title,
            body: fullBody,
            largeBody: fullBody,
            summaryText: silsilaPart || 'عرسِ مبارک',
            line1,
            line2,
            line3
        };
    }

    function getActiveConfig() {
        const external = window.AWRAAD_EVENTS_CONFIG;
        if (external && typeof external === 'object') {
            return {
                autoLoadShajaraUrs: external.autoLoadShajaraUrs !== false,
                liveSession: Object.assign({}, FALLBACK_CONFIG.liveSession, external.liveSession || {}),
                liveSessions: Array.isArray(external.liveSessions) ? external.liveSessions : null,
                googleCalendarEmbedUrl: external.googleCalendarEmbedUrl || "",
                events: Array.isArray(external.events) ? external.events : FALLBACK_CONFIG.events,
                monthlyHijriEvents: Array.isArray(external.monthlyHijriEvents) ? external.monthlyHijriEvents : FALLBACK_CONFIG.monthlyHijriEvents,
                hijriEvents: Array.isArray(external.hijriEvents) ? external.hijriEvents : FALLBACK_CONFIG.hijriEvents
            };
        }
        return FALLBACK_CONFIG;
    }

    function getActiveHijriOffset() {
        const manual = localStorage.getItem('app_hijri_manual_offset');
        if (manual !== null && !isNaN(parseInt(manual, 10))) {
            return parseInt(manual, 10);
        }
        const auto = localStorage.getItem('app_auto_hijri_offset');
        if (auto !== null && !isNaN(parseInt(auto, 10))) {
            return parseInt(auto, 10);
        }
        return -1;
    }

    function getHijriPartsForGregorianDate(dateObj, applyOffset) {
        if (!hijriFmt) return null;
        try {
            const offset = applyOffset === false ? 0 : getActiveHijriOffset();
            const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(), 12, 0, 0);
            if (offset) d.setDate(d.getDate() + offset);
            const parts = hijriFmt.formatToParts(d);
            const day = parseInt(parts.find(p => p.type === 'day')?.value, 10);
            const month = parseInt(parts.find(p => p.type === 'month')?.value, 10);
            const year = parseInt(parts.find(p => p.type === 'year')?.value, 10);
            if (!day || !month || !year) return null;
            return {
                day,
                month,
                year,
                monthNameUr: HIJRI_MONTHS_UR[month - 1] || '',
                monthNameEn: HIJRI_MONTHS_EN[month - 1] || '',
                formattedUr: `${toArabicDigits(day)} ${HIJRI_MONTHS_UR[month - 1] || ''} ${toArabicDigits(year)}ھ`,
                shortUr: `${toArabicDigits(day)} ${HIJRI_MONTHS_UR[month - 1] || ''}`,
                shortEn: `${day} ${HIJRI_MONTHS_EN[month - 1] || ''}`
            };
        } catch (err) {
            return null;
        }
    }

    function getHijriYearLookup() {
        const today = new Date();
        const key = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}_${getActiveHijriOffset()}`;
        if (cachedHijriLookup && cachedHijriLookupKey === key) {
            return cachedHijriLookup;
        }
        const map = {};
        const monthMaxDay = {};
        const base = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0, 0);
        for (let i = 0; i < 366; i++) {
            const d = new Date(base.getTime());
            d.setDate(base.getDate() + i);
            const hp = getHijriPartsForGregorianDate(d, true);
            if (!hp) continue;
            const mk = `${hp.month}-${hp.day}`;
            if (!map[mk]) {
                map[mk] = { date: d, daysAway: i, hijri: hp };
            }
            if (!monthMaxDay[hp.month] || hp.day > monthMaxDay[hp.month].day) {
                monthMaxDay[hp.month] = { day: hp.day, date: d, daysAway: i, hijri: hp };
            }
        }
        cachedHijriLookup = { map, monthMaxDay };
        cachedHijriLookupKey = key;
        return cachedHijriLookup;
    }

    function findNextGregorianForHijri(hijriMonth, hijriDay) {
        const lookup = getHijriYearLookup();
        const exact = lookup.map[`${hijriMonth}-${hijriDay}`];
        if (exact) return exact;
        if (hijriDay >= 30 && lookup.map[`${hijriMonth}-29`]) {
            return lookup.map[`${hijriMonth}-29`];
        }
        if (lookup.monthMaxDay[hijriMonth]) {
            return lookup.monthMaxDay[hijriMonth];
        }
        return null;
    }

    // Smart Hijri Date Parser for Shajara Tables (Arabic, Urdu & English formats)
    const HIJRI_MONTH_PATTERNS = [
        { month: 4, re: /ربیع\s*(?:ال)?ثانی|ربیع\s*(?:ال)?اخر|rabi\s*[-]?\s*(?:us|al|ul)?\s*[-]?\s*(?:sani|thani|akhir|2)/i },
        { month: 3, re: /ربیع\s*(?:ال)?اول|rabi\s*[-]?\s*(?:ul|al)?\s*[-]?\s*(?:awwal|awal|1)/i },
        { month: 6, re: /جمادی\s*(?:ال)?ثانی|جمادی\s*(?:ال)?اخر|جماد\s*(?:ال)?ثانی|جماد\s*(?:ال)?اخر|jumada\s*[-]?\s*(?:us|al|ul)?\s*[-]?\s*(?:sani|thani|akhir|2)|jamadi\s*[-]?\s*(?:us|al|ul)?\s*[-]?\s*(?:sani|thani|akhir|2)/i },
        { month: 5, re: /جمادی\s*(?:ال)?اول|جماد\s*(?:ال)?اول|jumada\s*[-]?\s*(?:ul|al)?\s*[-]?\s*(?:awwal|awal|ula|1)|jamadi\s*[-]?\s*(?:ul|al)?\s*[-]?\s*(?:awwal|awal|ula|1)/i },
        { month: 12, re: /ذو\s*الحج|ذوالحج|ذی\s*الحج|ذیالحج|ذیحج|dhul\s*[-]?\s*hijj?a?h?|zil\s*[-]?\s*hijj?a?h?|zul\s*[-]?\s*hijj?a?h?|zilhaj/i },
        { month: 11, re: /ذو\s*القعد|ذوالقعد|ذی\s*القعد|ذیالقعد|ذیقعد|ذی\s*قعد|dhul\s*[-]?\s*qad?a?h?|zil\s*[-]?\s*qad?a?h?|zul\s*[-]?\s*qad?a?h?|zilqad/i },
        { month: 1, re: /محرم|muharram|moharram/i },
        { month: 2, re: /صفر|safar/i },
        { month: 7, re: /رجب|rajab/i },
        { month: 8, re: /شعبان|sha'?a?ban/i },
        { month: 9, re: /رمضان|ramad?z?an/i },
        { month: 10, re: /شوال|shaww?al/i }
    ];

    function parseHijriDateFromText(rawText, allowNumericSlash) {
        if (!rawText) return null;
        const norm = normalizeArabicText(rawText);
        if (!norm) return null;

        let matchedMonth = 0;
        let monthMatchIndex = -1;
        for (let i = 0; i < HIJRI_MONTH_PATTERNS.length; i++) {
            const m = norm.match(HIJRI_MONTH_PATTERNS[i].re);
            if (m) {
                matchedMonth = HIJRI_MONTH_PATTERNS[i].month;
                monthMatchIndex = m.index;
                break;
            }
        }

        let day = 0;
        let yearStr = '';

        if (matchedMonth) {
            const beforeMonth = norm.slice(0, monthMatchIndex);
            const afterMonth = norm.slice(monthMatchIndex);
            const numsBefore = (beforeMonth.match(/\d+/g) || []).map(Number);
            const numsAll = (norm.match(/\d+/g) || []).map(Number);

            for (let i = numsBefore.length - 1; i >= 0; i--) {
                if (numsBefore[i] >= 1 && numsBefore[i] <= 30) {
                    day = numsBefore[i];
                    break;
                }
            }
            if (!day) {
                for (let i = 0; i < numsAll.length; i++) {
                    if (numsAll[i] >= 1 && numsAll[i] <= 30) {
                        day = numsAll[i];
                        break;
                    }
                }
            }
            if (!day) {
                if (/یکم|پہلی|اول/.test(beforeMonth)) day = 1;
                else if (/اخر|سلخ/.test(beforeMonth)) day = 29;
            }

            const yearMatch = afterMonth.match(/\b(\d{2,4})\s*(?:ھ|ہ|ہجری|ah)?/i) || norm.match(/\b(\d{3,4})\b/);
            if (yearMatch) {
                const yrNum = parseInt(yearMatch[1], 10);
                if (yrNum >= 32 && yrNum <= 1600) {
                    yearStr = `${toArabicDigits(yrNum)}ھ`;
                }
            }
        } else if (allowNumericSlash) {
            const slash = norm.match(/\b(\d{1,2})\s*[\/\-]\s*(\d{1,2})(?:\s*[\/\-]\s*(\d{2,4}))?\b/);
            if (slash) {
                const dNum = parseInt(slash[1], 10);
                const mNum = parseInt(slash[2], 10);
                if (dNum >= 1 && dNum <= 30 && mNum >= 1 && mNum <= 12) {
                    day = dNum;
                    matchedMonth = mNum;
                    if (slash[3]) {
                        const yNum = parseInt(slash[3], 10);
                        if (yNum >= 32 && yNum <= 1600) yearStr = `${toArabicDigits(yNum)}ھ`;
                    }
                }
            }
        }

        if (matchedMonth >= 1 && matchedMonth <= 12 && day >= 1 && day <= 30) {
            return { hijriDay: day, hijriMonth: matchedMonth, wisaalYear: yearStr };
        }
        return null;
    }

    function detectSilsilaInfo(tableEl) {
        const sec = tableEl.closest('.shijra-section, section, [id]');
        const secId = sec ? (sec.id || '').toLowerCase() : '';
        if (secId.includes('qadriya')) return { label: 'Silsila e Qadriya', labelUr: 'سلسلہ قادریہ', hash: '#qadriya' };
        if (secId.includes('chisht')) return { label: 'Silsila e Chishtiya', labelUr: 'سلسلہ چشتیہ', hash: '#chishtiyya' };
        if (secId.includes('akbar')) return { label: 'Silsila e Akbariya', labelUr: 'سلسلہ اکبریہ', hash: '#akbariya' };
        if (secId.includes('asnaad') || secId.includes('asnad')) return { label: 'Asnad e Dalail-ul-Khairat', labelUr: 'اسنادِ دلائل الخیرات', hash: '#asnaad' };

        if (sec) {
            const heading = sec.querySelector('.section-heading, .title-main, h1, h2');
            if (heading) {
                const txt = (heading.textContent || '').replace(/\s+/g, ' ').trim();
                if (txt) {
                    return {
                        label: txt.slice(0, 42),
                        labelUr: mapSilsilaToUrdu(txt),
                        hash: secId ? ('#' + secId) : '#qadriya'
                    };
                }
            }
        }
        return { label: 'Shajara e Alaviyya', labelUr: 'شجرہ علویہ', hash: '#qadriya' };
    }

    function extractUrsFromDocument(doc) {
        if (!doc) return [];
        const tables = doc.querySelectorAll('.shijra-table');
        if (!tables.length) return [];

        const found = [];
        tables.forEach((tbl, tIdx) => {
            const silsilaInfo = detectSilsilaInfo(tbl);
            const rows = Array.from(tbl.querySelectorAll('tr'));
            if (rows.length < 2) return;

            let numIdx = 0;
            let nameIdx = 1;
            let dateIdx = 2;
            const headerCells = Array.from(rows[0].querySelectorAll('th'));
            if (headerCells.length >= 2) {
                headerCells.forEach((th, idx) => {
                    const hNorm = normalizeArabicText(th.textContent || '').toLowerCase();
                    if (/نمبر|شمار|عدد|^no\.?$|^sr\.?$|^#$|number/.test(hNorm)) numIdx = idx;
                    else if (/نام|بزرگ|مشائخ|اسم|name|shaykh/.test(hNorm)) nameIdx = idx;
                    else if (/عرس|وصال|تاریخ|وفات|urs|wisaal|date/.test(hNorm)) dateIdx = idx;
                });
            }

            let dataRowSeq = 0;
            rows.forEach((tr, rIdx) => {
                const tds = Array.from(tr.querySelectorAll('td'));
                if (tds.length < 2) return;
                dataRowSeq++;

                // Extract Silsila serial number from Column 1 (or detected numIdx)
                let serialNum = '';
                if (tds[numIdx]) {
                    const numAscii = toAsciiDigits(tds[numIdx].textContent || '').trim();
                    const mNum = numAscii.match(/\d+/);
                    if (mNum) serialNum = mNum[0];
                }
                if (!serialNum) serialNum = String(dataRowSeq);
                const serialNumAr = toArabicDigits(serialNum);

                let parsedDate = null;
                let detectedDateCol = -1;

                if (tds[dateIdx]) {
                    parsedDate = parseHijriDateFromText(tds[dateIdx].textContent || '', true);
                    if (parsedDate) detectedDateCol = dateIdx;
                }
                if (!parsedDate) {
                    for (let c = 0; c < tds.length; c++) {
                        const tryParsed = parseHijriDateFromText(tds[c].textContent || '', false);
                        if (tryParsed) {
                            parsedDate = tryParsed;
                            detectedDateCol = c;
                            break;
                        }
                    }
                }
                if (!parsedDate) return;

                let nameText = '';
                if (tds[nameIdx] && nameIdx !== detectedDateCol) {
                    nameText = (tds[nameIdx].textContent || '').replace(/\s+/g, ' ').trim();
                }
                if (!nameText) {
                    let best = '';
                    tds.forEach((td, c) => {
                        if (c === detectedDateCol || c === numIdx) return;
                        const txt = (td.textContent || '').replace(/\s+/g, ' ').trim();
                        if (txt.length > best.length) best = txt;
                    });
                    nameText = best;
                }
                if (!nameText || nameText.length < 2) return;

                let yearStr = parsedDate.wisaalYear || '';
                let locationStr = '';
                tds.forEach((td, c) => {
                    if (c === detectedDateCol || c === nameIdx || c === numIdx) return;
                    const txt = (td.textContent || '').replace(/\s+/g, ' ').trim();
                    if (!txt) return;
                    const ascii = toAsciiDigits(txt);
                    if (!yearStr && /^\d{2,4}\s*(?:ھ|ہ|ہجری|ah)?$/i.test(ascii)) {
                        const yNum = parseInt(ascii, 10);
                        if (yNum >= 32 && yNum <= 1600) yearStr = `${toArabicDigits(yNum)}ھ`;
                    } else if (!locationStr && txt.length >= 2) {
                        locationStr = txt;
                    }
                });

                found.push({
                    id: `shajara-urs-${tIdx}-${rIdx}`,
                    type: 'urs',
                    source: 'shajara',
                    title: `Urs: ${cleanMashaykhNameForNotification(nameText)}`,
                    titleUr: nameText,
                    hijriDay: parsedDate.hijriDay,
                    hijriMonth: parsedDate.hijriMonth,
                    silsila: silsilaInfo.label,
                    silsilaUr: silsilaInfo.labelUr,
                    silsilaNumber: serialNum,
                    silsilaNumberAr: serialNumAr,
                    silsilaRefs: [{
                        label: silsilaInfo.label,
                        labelUr: silsilaInfo.labelUr,
                        number: serialNum,
                        numberAr: serialNumAr,
                        hash: silsilaInfo.hash
                    }],
                    wisaalYear: yearStr,
                    location: locationStr,
                    description: `${silsilaInfo.labelUr} — نمبر: ${serialNumAr}`,
                    shajaraHash: silsilaInfo.hash
                });
            });
        });

        return found;
    }

    function loadCachedShajaraUrs() {
        try {
            const raw = localStorage.getItem(URS_CACHE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        } catch (e) {}
        return [];
    }

    function saveCachedShajaraUrs(list) {
        try {
            if (Array.isArray(list) && list.length > 0) {
                localStorage.setItem(URS_CACHE_KEY, JSON.stringify(list));
            }
        } catch (e) {}
    }

    function ensureShajaraUrsLoaded(onUpdate) {
        const cfg = getActiveConfig();
        if (!cfg.autoLoadShajaraUrs) return;

        if (document.querySelectorAll('.shijra-table').length > 0) {
            const extracted = extractUrsFromDocument(document);
            if (extracted.length > 0) {
                shajaraUrsExtracted = extracted;
                saveCachedShajaraUrs(extracted);
            }
            if (typeof onUpdate === 'function') onUpdate();
            return;
        }

        if (!shajaraUrsExtracted.length) {
            shajaraUrsExtracted = loadCachedShajaraUrs();
        }

        if (shajaraFetchStarted) return;
        shajaraFetchStarted = true;

        const paths = ['./Shajara_e_Alaviyya.html', '../Shajara_e_Alaviyya.html'];
        function tryFetch(idx) {
            if (idx >= paths.length) return;
            fetch(paths[idx])
                .then((res) => {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.text();
                })
                .then((htmlText) => {
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(htmlText, 'text/html');
                    const extracted = extractUrsFromDocument(doc);
                    if (extracted.length > 0) {
                        shajaraUrsExtracted = extracted;
                        saveCachedShajaraUrs(extracted);
                        if (typeof onUpdate === 'function') onUpdate();
                    }
                })
                .catch(() => tryFetch(idx + 1));
        }
        tryFetch(0);
    }

    function getAllHijriUrsEvents() {
        const cfg = getActiveConfig();
        const combined = [];
        const seenMap = {};

        function addItem(item) {
            if (!item || !item.hijriMonth || !item.hijriDay) return;
            const cleanedForKey = cleanMashaykhNameForNotification(item.titleUr || item.title || '');
            const normName = normalizeArabicText(cleanedForKey)
                .replace(/عرس|غوث اعظم|مبارک|حضرت|الشیخ|شیخ|خواجہ|سیدنا|سید|شاہ|مولانا|امام|خلیفہ رسول اللہ|رضی اللہ عنہ|رحمۃ اللہ علیہ|قدس سرہ/g, '')
                .replace(/\s+/g, '')
                .slice(0, 22);
            const dedupeKey = `${item.hijriMonth}-${item.hijriDay}-${normName || normalizeArabicText(item.title || '').slice(0, 22)}`;

            const itemSilsilaUr = item.silsilaUr || mapSilsilaToUrdu(item.silsila);
            const itemRefs = Array.isArray(item.silsilaRefs) && item.silsilaRefs.length
                ? item.silsilaRefs.map(r => Object.assign({}, r))
                : [{
                    label: item.silsila || 'Shajara e Alaviyya',
                    labelUr: itemSilsilaUr,
                    number: item.silsilaNumber ? String(item.silsilaNumber) : '',
                    numberAr: item.silsilaNumber ? toArabicDigits(item.silsilaNumber) : '',
                    hash: item.shajaraHash || '#qadriya'
                }];

            if (seenMap[dedupeKey]) {
                const existing = seenMap[dedupeKey];
                itemRefs.forEach((nr) => {
                    const alreadyHas = existing.silsilaRefs.some((er) => er.labelUr === nr.labelUr);
                    if (!alreadyHas) {
                        existing.silsilaRefs.push(nr);
                    } else if (nr.numberAr) {
                        const matchRef = existing.silsilaRefs.find((er) => er.labelUr === nr.labelUr);
                        if (matchRef && !matchRef.numberAr) {
                            matchRef.number = nr.number;
                            matchRef.numberAr = nr.numberAr;
                        }
                    }
                });
                if (item.silsila && existing.silsila && !existing.silsila.includes(item.silsila)) {
                    existing.silsila += ` • ${item.silsila}`;
                }
                if (!existing.wisaalYear && item.wisaalYear) existing.wisaalYear = item.wisaalYear;
                if (!existing.location && item.location) existing.location = item.location;
                return;
            }
            const clone = Object.assign({}, item, {
                silsilaUr: itemSilsilaUr,
                silsilaRefs: itemRefs
            });
            seenMap[dedupeKey] = clone;
            combined.push(clone);
        }

        if (cfg.autoLoadShajaraUrs && shajaraUrsExtracted.length) {
            shajaraUrsExtracted.forEach(addItem);
        }
        if (Array.isArray(cfg.hijriEvents)) {
            cfg.hijriEvents.forEach(addItem);
        }

        return combined;
    }

    // ==========================================
    // INDIVIDUAL URS & YOUM-E-WISAAL NOTIFICATION ENGINE (CAPACITOR NATIVE + WEB FALLBACK)
    // ==========================================
    function getLocalNotificationsPlugin() {
        try {
            return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications) || null;
        } catch (e) {
            return null;
        }
    }

    function isUrsNotifEnabled() {
        return localStorage.getItem(URS_NOTIF_ENABLED_KEY) !== 'false';
    }

    function getUrsNotifTimeMode() {
        const val = localStorage.getItem(URS_NOTIF_TIME_KEY);
        if (val === 'maghrib' || val === 'both' || val === 'morning') return val;
        return 'morning';
    }

    function updateNotifStatusUI(msg) {
        lastNotifStatusText = msg || '';
        const el = document.getElementById('ursNotifStatusText');
        if (el) el.textContent = lastNotifStatusText;
    }

    function bindNotificationTapListener() {
        if (notifListenerBound) return;
        const LN = getLocalNotificationsPlugin();
        if (!LN || typeof LN.addListener !== 'function') return;
        notifListenerBound = true;

        try {
            LN.addListener('localNotificationActionPerformed', (action) => {
                const extra = action && action.notification && action.notification.extra;
                if (extra && extra.shajaraHash) {
                    const dest = getShajaraLink(extra.shajaraHash);
                    if (dest.startsWith('#')) {
                        if (window.location.hash !== dest) {
                            history.pushState(null, null, dest);
                        }
                        if (typeof window.showActiveSection === 'function') {
                            window.showActiveSection();
                        }
                    } else {
                        window.location.href = dest;
                    }
                }
            });
        } catch (e) {}
    }

    async function ensureNotificationChannel(LN) {
        if (!LN || typeof LN.createChannel !== 'function') return;
        try {
            await LN.createChannel({
                id: URS_NOTIF_CHANNEL_ID,
                name: 'Urs-e-Mubarak & Youm-e-Wisaal',
                description: 'Shajara Mashaykheen Urs aur Fatiha ki yaad-dihani',
                importance: 4,
                visibility: 1,
                vibration: true
            });
        } catch (e) {}
    }

    async function cancelExistingUrsNotifications(LN) {
        if (!LN || typeof LN.getPending !== 'function' || typeof LN.cancel !== 'function') return;
        try {
            const pending = await LN.getPending();
            const list = (pending && Array.isArray(pending.notifications)) ? pending.notifications : [];
            const toCancel = list
                .filter((n) => n && typeof n.id === 'number' && n.id >= URS_NOTIF_ID_MORNING_BASE && n.id <= URS_NOTIF_ID_MAX)
                .map((n) => ({ id: n.id }));
            if (toCancel.length) {
                await LN.cancel({ notifications: toCancel });
            }
        } catch (e) {}
    }

    function fireWebTodayUrsNotificationsIfNeeded(ursList) {
        if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
        const today = new Date();
        const todayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
        if (localStorage.getItem('awraad_web_urs_notified_day') === todayKey) return;

        const todayHijri = getHijriPartsForGregorianDate(today, true);
        const todaysUrs = getUrsEventsForHijriDate(ursList, todayHijri);
        if (!todaysUrs.length) return;

        localStorage.setItem('awraad_web_urs_notified_day', todayKey);
        todaysUrs.forEach((u, idx) => {
            const payload = buildUrsNotificationPayload(u);
            setTimeout(() => {
                try {
                    const n = new Notification(payload.title, {
                        body: payload.body,
                        icon: './icon-192.png',
                        tag: `awraad-urs-${u.hijriMonth}-${u.hijriDay}-${idx}`
                    });
                    n.onclick = () => {
                        window.focus();
                        window.location.href = getShajaraLink(u.shajaraHash);
                    };
                } catch (e) {}
            }, idx * 800);
        });
    }

    async function scheduleAllUrsNotifications(interactive) {
        const enabled = isUrsNotifEnabled();
        const timeMode = getUrsNotifTimeMode();
        const LN = getLocalNotificationsPlugin();
        const ursList = getAllHijriUrsEvents();

        if (!enabled) {
            if (LN) await cancelExistingUrsNotifications(LN);
            lastNotifScheduleKey = '';
            updateNotifStatusUI('🔕 Urs Notifications OFF hain.');
            return;
        }

        if (!ursList.length) {
            updateNotifStatusUI('⏳ Shajara Urs data sync ho raha hai...');
            return;
        }

        // Native Android Capacitor LocalNotifications
        if (LN) {
            bindNotificationTapListener();
            try {
                let perm = await LN.checkPermissions();
                if (!perm || perm.display !== 'granted') {
                    if (interactive) {
                        perm = await LN.requestPermissions();
                    } else {
                        updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('🔔 Notifications chalu karne ke liye toggle ya Test par tap karein.') : '🔔 Notifications chalu karne ke liye toggle ya Test par tap karein.');
                        return;
                    }
                }
                if (!perm || perm.display !== 'granted') {
                    updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('⚠️ Notification permission deny hai — Phone Settings se allow karein.') : '⚠️ Notification permission deny hai — Phone Settings se allow karein.');
                    return;
                }

                const now = new Date();
                const schedKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}_${getActiveHijriOffset()}_${timeMode}_${ursList.length}`;
                if (!interactive && lastNotifScheduleKey === schedKey) return;

                await ensureNotificationChannel(LN);
                await cancelExistingUrsNotifications(LN);

                // Collect upcoming Mashaykheen Urs within next 60 days (each Mashaykh gets separate individual notification!)
                const upcoming = [];
                ursList.forEach((u) => {
                    const match = findNextGregorianForHijri(u.hijriMonth, u.hijriDay);
                    if (match && match.daysAway <= 60) {
                        upcoming.push({ u, match });
                    }
                });
                upcoming.sort((a, b) => a.match.daysAway - b.match.daysAway);

                const notifications = [];
                const sameDayCounterMorning = {};
                const sameDayCounterMaghrib = {};
                let morningSeq = 0;
                let maghribSeq = 0;

                upcoming.forEach(({ u, match }) => {
                    if (notifications.length >= 60) return;
                    const payload = buildUrsNotificationPayload(u);
                    const gDate = match.date;
                    const dayKey = `${gDate.getFullYear()}-${gDate.getMonth()}-${gDate.getDate()}`;

                    // 1. Morning 7:00 AM notification on the Urs day
                    if (timeMode === 'morning' || timeMode === 'both') {
                        const offsetSec = (sameDayCounterMorning[dayKey] || 0) * 3;
                        sameDayCounterMorning[dayKey] = (sameDayCounterMorning[dayKey] || 0) + 1;
                        const fireAt = new Date(gDate.getFullYear(), gDate.getMonth(), gDate.getDate(), 7, 0, offsetSec);
                        if (fireAt.getTime() > Date.now() + 5000) {
                            notifications.push({
                                id: URS_NOTIF_ID_MORNING_BASE + (morningSeq++),
                                title: payload.title,
                                body: payload.body,
                                largeBody: payload.largeBody,
                                summaryText: payload.summaryText,
                                channelId: URS_NOTIF_CHANNEL_ID,
                                schedule: { at: fireAt, allowWhileIdle: true },
                                extra: { type: 'urs', shajaraHash: u.shajaraHash || '#qadriya' }
                            });
                        }
                    }

                    // 2. Maghrib (Shab-e-Urs 6:30 PM on previous Gregorian evening when new Hijri day begins)
                    if (timeMode === 'maghrib' || timeMode === 'both') {
                        const prevEve = new Date(gDate.getFullYear(), gDate.getMonth(), gDate.getDate() - 1, 18, 30, 0);
                        const offsetSec = (sameDayCounterMaghrib[dayKey] || 0) * 3;
                        sameDayCounterMaghrib[dayKey] = (sameDayCounterMaghrib[dayKey] || 0) + 1;
                        prevEve.setSeconds(offsetSec);
                        if (prevEve.getTime() > Date.now() + 5000) {
                            notifications.push({
                                id: URS_NOTIF_ID_MAGHRIB_BASE + (maghribSeq++),
                                title: payload.title,
                                body: payload.body,
                                largeBody: payload.largeBody,
                                summaryText: payload.summaryText,
                                channelId: URS_NOTIF_CHANNEL_ID,
                                schedule: { at: prevEve, allowWhileIdle: true },
                                extra: { type: 'urs', shajaraHash: u.shajaraHash || '#qadriya' }
                            });
                        }
                    }
                });

                if (notifications.length) {
                    try {
                        await LN.schedule({ notifications });
                    } catch (exactErr) {
                        // Android 14 fallback if exact alarm permission is not manually enabled
                        const fallbackList = notifications.map((n) => Object.assign({}, n, {
                            schedule: { at: n.schedule.at }
                        }));
                        await LN.schedule({ notifications: fallbackList });
                    }
                }

                lastNotifScheduleKey = schedKey;
                const timeText = timeMode === 'both' ? 'Maghrib & Subah 7 AM' : (timeMode === 'maghrib' ? 'Maghrib 6:30 PM' : 'Subah 7:00 AM');
                updateNotifStatusUI(`✅ ${notifications.length} alag-alag Mashaykh Urs alerts scheduled (${timeText})`);
            } catch (err) {
                updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('⚠️ Notification schedule error — app restart karke try karein.') : '⚠️ Notification schedule error — app restart karke try karein.');
            }
            return;
        }

        // Web / PWA fallback
        if (typeof Notification !== 'undefined') {
            if (Notification.permission === 'default' && interactive) {
                try { await Notification.requestPermission(); } catch (e) {}
            }
            if (Notification.permission === 'granted') {
                fireWebTodayUrsNotificationsIfNeeded(ursList);
                updateNotifStatusUI('✅ Web/PWA Alerts ON (Full background alerts Android APK mein chalti hain)');
            } else if (Notification.permission === 'denied') {
                updateNotifStatusUI('⚠️ Browser notifications blocked hain. Test dabakar preview dekh sakte hain.');
            } else {
                updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('🔔 Alerts active karne ke liye Test ya Toggle par tap karein.') : '🔔 Alerts active karne ke liye Test ya Toggle par tap karein.');
            }
        } else {
            updateNotifStatusUI('ℹ️ Full background Urs alerts Android APK mein automatically chalte hain.');
        }
    }

    async function sendTestUrsNotification() {
        const ursList = getAllHijriUrsEvents();
        let sampleUrs = null;
        if (ursList.length) {
            const sorted = ursList
                .map((u) => ({ u, m: findNextGregorianForHijri(u.hijriMonth, u.hijriDay) }))
                .filter((x) => x.m)
                .sort((a, b) => a.m.daysAway - b.m.daysAway);
            sampleUrs = sorted.length ? sorted[0].u : ursList[0];
        } else {
            sampleUrs = FALLBACK_CONFIG.hijriEvents[0];
        }

        const payload = buildUrsNotificationPayload(sampleUrs);

        // Show visual Urdu preview box inside modal so user immediately sees exact Option 1 formatting
        const previewSlot = document.getElementById('ursNotifPreviewSlot');
        if (previewSlot) {
            previewSlot.innerHTML = `
                <div class="urs-notif-preview-toast">
                    <div class="urs-notif-preview-title">${escapeHtml(payload.title)}</div>
                    <div><strong>${escapeHtml(payload.line1)}</strong></div>
                    ${payload.line2 ? `<div>${escapeHtml(payload.line2)}</div>` : ''}
                    <div>${escapeHtml(payload.line3)}</div>
                </div>
            `;
        }

        const LN = getLocalNotificationsPlugin();
        if (LN) {
            try {
                let perm = await LN.checkPermissions();
                if (!perm || perm.display !== 'granted') {
                    perm = await LN.requestPermissions();
                }
                if (perm && perm.display === 'granted') {
                    await ensureNotificationChannel(LN);
                    const testObj = {
                        id: 69990,
                        title: payload.title,
                        body: payload.body,
                        largeBody: payload.largeBody,
                        summaryText: payload.summaryText,
                        channelId: URS_NOTIF_CHANNEL_ID,
                        schedule: { at: new Date(Date.now() + 2000), allowWhileIdle: true },
                        extra: { type: 'urs', shajaraHash: sampleUrs.shajaraHash || '#qadriya' }
                    };
                    try {
                        await LN.schedule({ notifications: [testObj] });
                    } catch (e2) {
                        testObj.schedule = { at: new Date(Date.now() + 2000) };
                        await LN.schedule({ notifications: [testObj] });
                    }
                    updateNotifStatusUI('🔔 Test notification 2 second mein notification bar par aayegi!');
                    scheduleAllUrsNotifications(true);
                    return;
                } else {
                    updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('⚠️ Phone notification permission allow karein.') : '⚠️ Phone notification permission allow karein.');
                    return;
                }
            } catch (err) {}
        }

        if (typeof Notification !== 'undefined') {
            try {
                let perm = Notification.permission;
                if (perm === 'default') perm = await Notification.requestPermission();
                if (perm === 'granted') {
                    new Notification(payload.title, {
                        body: payload.body,
                        icon: './icon-192.png'
                    });
                    updateNotifStatusUI('🔔 Test notification bhej di gayi hai!');
                    return;
                }
            } catch (e) {}
        }
        updateNotifStatusUI((typeof window.awT === 'function') ? window.awT('📋 Upar exact Urdu notification preview show kar diya gaya hai.') : '📋 Upar exact Urdu notification preview show kar diya gaya hai.');
    }

    window.rescheduleUrsNotifications = scheduleAllUrsNotifications;

    function isPlaceholderMeetUrl(url) {
        if (!url || typeof url !== 'string') return true;
        const clean = url.trim().toLowerCase();
        return !clean || clean.includes('your-meeting-code') || !clean.startsWith('http');
    }

    function format12Hour(hour, minute) {
        const h24 = parseInt(hour, 10) || 0;
        const m = parseInt(minute, 10) || 0;
        const period = h24 >= 12 ? 'PM' : 'AM';
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        return `${h12}:${String(m).padStart(2, '0')} ${period}`;
    }

    function formatGCalUtcDate(dateObj) {
        return dateObj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    }

    function formatGCalAllDay(dateObj) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}${m}${d}`;
    }

    function parseAnchorNoon(ymd) {
        if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return null;
        const p = ymd.split('-').map(Number);
        return new Date(p[0], p[1] - 1, p[2], 12, 0, 0, 0);
    }

    function getNextOccurrence(item, nowRef) {
        const now = nowRef || new Date();
        const durationMs = (parseInt(item.durationMinutes, 10) || 60) * 60000;

        if (item.isRecurringWeekly && typeof item.dayOfWeek === 'number') {
            const targetDay = ((item.dayOfWeek % 7) + 7) % 7;
            const startH = parseInt(item.startHour, 10) || 0;
            const startM = parseInt(item.startMinute, 10) || 0;
            const intervalWeeks = Math.max(1, parseInt(item.intervalWeeks, 10) || 1);

            const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), startH, startM, 0, 0);
            let diffDays = targetDay - candidate.getDay();
            if (diffDays < 0) diffDays += 7;
            candidate.setDate(candidate.getDate() + diffDays);

            if (now.getTime() > candidate.getTime() + durationMs) {
                candidate.setDate(candidate.getDate() + 7);
            }

            if (intervalWeeks > 1 && item.anchorDate) {
                const anchorNoon = parseAnchorNoon(item.anchorDate);
                if (anchorNoon) {
                    const candNoon = new Date(candidate.getFullYear(), candidate.getMonth(), candidate.getDate(), 12, 0, 0, 0);
                    let diffWeeks = Math.round((candNoon.getTime() - anchorNoon.getTime()) / (7 * 86400000));
                    let guard = 0;
                    while (((diffWeeks % intervalWeeks) + intervalWeeks) % intervalWeeks !== 0 && guard < 12) {
                        candidate.setDate(candidate.getDate() + 7);
                        diffWeeks += 1;
                        guard++;
                    }
                }
            }

            const end = new Date(candidate.getTime() + durationMs);
            const isLive = now.getTime() >= candidate.getTime() && now.getTime() <= end.getTime();
            return { start: candidate, end, isLive, isPast: false };
        }

        let start = null;
        if (item.customStartISO) {
            const parsed = new Date(item.customStartISO);
            if (!isNaN(parsed.getTime())) start = parsed;
        } else if (item.date && /^\d{4}-\d{2}-\d{2}$/.test(item.date)) {
            const parts = item.date.split('-').map(Number);
            start = new Date(parts[0], parts[1] - 1, parts[2], parseInt(item.startHour, 10) || 0, parseInt(item.startMinute, 10) || 0, 0, 0);
        }

        if (!start) {
            start = new Date(now.getTime() + 3600000);
        }
        const end = new Date(start.getTime() + durationMs);
        const isLive = now.getTime() >= start.getTime() && now.getTime() <= end.getTime();
        const isPast = now.getTime() > end.getTime();
        return { start, end, isLive, isPast };
    }

    function buildGoogleCalendarUrl(item, fallbackMeetUrl) {
        const occ = getNextOccurrence(item, new Date());
        const meetLink = item.meetUrl || fallbackMeetUrl || '';
        const detailsParts = [];
        if (item.host) detailsParts.push(item.host);
        if (item.sessionMode) detailsParts.push(item.sessionMode);
        if (item.customTimeLabel) detailsParts.push('Time: ' + item.customTimeLabel);
        if (item.description) detailsParts.push(item.description);
        if (meetLink && !isPlaceholderMeetUrl(meetLink)) {
            detailsParts.push('Google Meet Link: ' + meetLink);
        }

        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: item.title || 'Awraad e Alaviya Nooriya Event',
            dates: `${formatGCalUtcDate(occ.start)}/${formatGCalUtcDate(occ.end)}`,
            details: detailsParts.join('\n\n'),
            location: item.location || (meetLink && !isPlaceholderMeetUrl(meetLink) ? meetLink : '')
        });

        if (item.isRecurringWeekly && typeof item.dayOfWeek === 'number') {
            const dowCode = RRULE_DAYS[((item.dayOfWeek % 7) + 7) % 7];
            const intervalWeeks = Math.max(1, parseInt(item.intervalWeeks, 10) || 1);
            params.set('recur', intervalWeeks > 1
                ? `RRULE:FREQ=WEEKLY;INTERVAL=${intervalWeeks};BYDAY=${dowCode}`
                : `RRULE:FREQ=WEEKLY;BYDAY=${dowCode}`);
        }

        return 'https://calendar.google.com/calendar/render?' + params.toString();
    }

    function buildUrsGoogleCalendarUrl(ursItem, gregDateObj) {
        const startDay = new Date(gregDateObj.getFullYear(), gregDateObj.getMonth(), gregDateObj.getDate());
        const nextDay = new Date(startDay.getTime());
        nextDay.setDate(startDay.getDate() + 1);

        const payload = buildUrsNotificationPayload(ursItem);
        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: payload.title,
            dates: `${formatGCalAllDay(startDay)}/${formatGCalAllDay(nextDay)}`,
            details: payload.body,
            location: ursItem.location || 'Awraad e Alaviya Nooriya'
        });

        return 'https://calendar.google.com/calendar/render?' + params.toString();
    }

    function getRegularEventsForDay(events, year, month, day) {
        const dObj = new Date(year, month, day, 12, 0, 0, 0);
        const dow = dObj.getDay();
        const ymd = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return events.filter((ev) => {
            if (ev.isRecurringWeekly && typeof ev.dayOfWeek === 'number') {
                if (((ev.dayOfWeek % 7) + 7) % 7 !== dow) return false;
                const intervalWeeks = Math.max(1, parseInt(ev.intervalWeeks, 10) || 1);
                if (intervalWeeks > 1 && ev.anchorDate) {
                    const anchorNoon = parseAnchorNoon(ev.anchorDate);
                    if (anchorNoon) {
                        const diffWeeks = Math.round((dObj.getTime() - anchorNoon.getTime()) / (7 * 86400000));
                        return ((diffWeeks % intervalWeeks) + intervalWeeks) % intervalWeeks === 0;
                    }
                }
                return true;
            }
            if (ev.date === ymd) return true;
            if (ev.customStartISO) {
                const parsed = new Date(ev.customStartISO);
                if (!isNaN(parsed.getTime())) {
                    return parsed.getFullYear() === year && parsed.getMonth() === month && parsed.getDate() === day;
                }
            }
            return false;
        });
    }

    function getMonthlyHijriEventsForDate(monthlyList, hijriParts) {
        if (!hijriParts || !Array.isArray(monthlyList) || !monthlyList.length) return [];
        return monthlyList.filter((m) => parseInt(m.hijriDay, 10) === hijriParts.day);
    }

    function findNextGregorianForMonthlyHijriDay(hijriDay) {
        const targetDay = parseInt(hijriDay, 10);
        if (!targetDay || targetDay < 1 || targetDay > 30) return null;
        const lookup = getHijriYearLookup();
        let best = null;
        Object.keys(lookup.map).forEach((k) => {
            const entry = lookup.map[k];
            if (entry && entry.hijri && entry.hijri.day === targetDay) {
                if (!best || entry.daysAway < best.daysAway) {
                    best = entry;
                }
            }
        });
        return best;
    }

    function buildMonthlyHijriGCalUrl(mItem, gregDateObj, hijriParts) {
        const startDay = new Date(gregDateObj.getFullYear(), gregDateObj.getMonth(), gregDateObj.getDate());
        const nextDay = new Date(startDay.getTime());
        nextDay.setDate(startDay.getDate() + 1);
        const detailsParts = [];
        if (mItem.titleUr) detailsParts.push(mItem.titleUr);
        if (mItem.description) detailsParts.push(mItem.description);
        if (hijriParts && hijriParts.formattedUr) detailsParts.push('Hijri Date: ' + hijriParts.formattedUr);
        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: mItem.title || 'Gyaarwii ki Faatiha',
            dates: `${formatGCalAllDay(startDay)}/${formatGCalAllDay(nextDay)}`,
            details: detailsParts.join('\n\n'),
            location: mItem.location || 'Awraad e Alaviya Nooriya'
        });
        return 'https://calendar.google.com/calendar/render?' + params.toString();
    }

    function getUrsEventsForHijriDate(ursList, hijriParts) {
        if (!hijriParts) return [];
        return ursList.filter((u) => u.hijriMonth === hijriParts.month && u.hijriDay === hijriParts.day);
    }

    function getShajaraLink(hash) {
        const isShajara = window.location.pathname.toLowerCase().endsWith('Shajara_e_Alaviyya.html');
        const targetHash = hash || '#qadriya';
        return isShajara ? targetHash : ('./Shajara_e_Alaviyya.html' + targetHash);
    }

    function loadExternalEventsConfigOnce(onReady) {
        if (window.AWRAAD_EVENTS_CONFIG || configLoadAttempted) {
            if (onReady) onReady();
            return;
        }
        configLoadAttempted = true;
        const script = document.createElement('script');
        script.src = './events-config.js';
        script.async = true;
        script.onload = () => { if (onReady) onReady(); };
        script.onerror = () => { if (onReady) onReady(); };
        (document.head || document.body).appendChild(script);
    }

    function getLiveSessionsList(cfg) {
        if (Array.isArray(cfg.liveSessions) && cfg.liveSessions.length) {
            return cfg.liveSessions;
        }
        return cfg.liveSession ? [cfg.liveSession] : [];
    }

    function renderLiveSessionPane() {
        const pane = document.getElementById('eventsPaneLive');
        if (!pane) return;

        const cfg = getActiveConfig();
        const sessions = getLiveSessionsList(cfg);
        const now = new Date();

        const cardsHtml = sessions.map((s, idx) => {
            const occ = getNextOccurrence(s, now);
            const hijriOcc = getHijriPartsForGregorianDate(occ.start, true);
            const meetUrl = (s.meetUrl || '').trim();
            const hasMeet = !isPlaceholderMeetUrl(meetUrl);
            const intervalWeeks = Math.max(1, parseInt(s.intervalWeeks, 10) || 1);
            const dayPrefix = intervalWeeks === 2 ? 'Every Alternate' : 'Every';
            const dayName = DAY_NAMES[((s.dayOfWeek % 7) + 7) % 7];

            let timeDisplay = '';
            if (s.customTimeLabel) {
                timeDisplay = s.customTimeLabel;
            } else {
                const startStr = format12Hour(s.startHour, s.startMinute);
                const endStr = format12Hour(occ.end.getHours(), occ.end.getMinutes());
                const timePart = s.showEndTime === false
                    ? `${startStr} ${s.timezoneLabel || ''}`.trim()
                    : `${startStr} to ${endStr} ${s.timezoneLabel || ''}`.trim();
                const durationPart = s.showEndTime === false
                    ? ''
                    : ` (${parseInt(s.durationMinutes, 10) || 60} mins)`;
                timeDisplay = `${timePart}${durationPart}`;
            }

            const scheduleText = s.isRecurringWeekly
                ? `${dayPrefix} ${dayName} • ${timeDisplay}`
                : `${occ.start.toLocaleDateString()} • ${timeDisplay}`;

            const calUrl = buildGoogleCalendarUrl(
                Object.assign({ location: s.location || '' }, s),
                hasMeet ? meetUrl : ''
            );

            return `
                <div class="live-session-box" data-live-card-idx="${idx}">
                    <div class="live-status-badge ${occ.isLive ? 'live-now' : 'upcoming'}" data-live-badge="${idx}">
                        ${occ.isLive ? '🔴 LIVE NOW' : '🟢 UPCOMING SESSION'}
                    </div>
                    <div class="live-title-en">${escapeHtml(s.title)}</div>
                    ${s.titleUr ? `<div class="live-title-ur" dir="rtl">${escapeHtml(s.titleUr)}</div>` : ''}
                    <div class="live-meta-line">
                        ${s.host ? `<strong>${escapeHtml(s.host)}</strong><br>` : ''}
                        ${s.sessionMode ? `${escapeHtml(s.sessionMode)}<br>` : ''}
                        ${s.location && (!s.sessionMode || !s.sessionMode.includes(s.location)) ? `📍 ${escapeHtml(s.location)}<br>` : ''}
                        🗓️ ${escapeHtml(scheduleText)}
                        ${hijriOcc ? `<br><span class="event-hijri-pill" style="margin-top:5px;">🌙 ${escapeHtml(hijriOcc.formattedUr)}</span>` : ''}
                    </div>

                    <div class="live-countdown-grid">
                        <div class="live-cd-box"><span class="live-cd-num" data-cd="d-${idx}">00</span><span class="live-cd-lbl">Days</span></div>
                        <div class="live-cd-box"><span class="live-cd-num" data-cd="h-${idx}">00</span><span class="live-cd-lbl">Hours</span></div>
                        <div class="live-cd-box"><span class="live-cd-num" data-cd="m-${idx}">00</span><span class="live-cd-lbl">Mins</span></div>
                        <div class="live-cd-box"><span class="live-cd-num" data-cd="s-${idx}">00</span><span class="live-cd-lbl">Secs</span></div>
                    </div>

                    <div class="live-action-stack">
                        ${hasMeet ? `
                            <a class="live-join-btn" href="${escapeHtml(meetUrl)}" target="_blank" rel="noopener noreferrer">
                                ${window.AWRAAD_SVG.video}<span>Join Google Meet</span>
                            </a>
                        ` : ''}
                        <div class="live-secondary-row">
                            ${hasMeet ? `<button type="button" class="live-sec-btn" data-copy-meet="${escapeHtml(meetUrl)}">${window.AWRAAD_SVG.copySm}<span>Copy Link</span></button>` : ''}
                            <a class="live-sec-btn" href="${escapeHtml(calUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add Reminder</span></a>
                        </div>
                    </div>

                    ${s.description ? `<div class="live-meta-line" style="margin-top:12px; margin-bottom:0;">${escapeHtml(s.description)}</div>` : ''}
                </div>
            `;
        }).join('');

        pane.innerHTML = `<div class="events-list-stack">${cardsHtml}</div>`;

        pane.querySelectorAll('[data-copy-meet]').forEach((copyBtn) => {
            copyBtn.addEventListener('click', () => {
                const urlToCopy = copyBtn.getAttribute('data-copy-meet') || '';
                if (!urlToCopy) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(urlToCopy).then(() => {
                        copyBtn.innerHTML = '<span>✓ Link Copied!</span>';
                        setTimeout(() => { copyBtn.innerHTML = window.AWRAAD_SVG.copySm + '<span>Copy Link</span>'; }, 1800);
                    }).catch(() => {
                        prompt((typeof window.awT === 'function') ? window.awT('Google Meet Link copy karein:') : 'Google Meet Link copy karein:', urlToCopy);
                    });
                } else {
                    prompt((typeof window.awT === 'function') ? window.awT('Google Meet Link copy karein:') : 'Google Meet Link copy karein:', urlToCopy);
                }
            });
        });

        updateCountdownNumbers();
    }

    function updateCountdownNumbers() {
        const pane = document.getElementById('eventsPaneLive');
        if (!pane) return;

        const cfg = getActiveConfig();
        const sessions = getLiveSessionsList(cfg);
        const now = new Date();

        sessions.forEach((s, idx) => {
            const dEl = pane.querySelector(`[data-cd="d-${idx}"]`);
            const hEl = pane.querySelector(`[data-cd="h-${idx}"]`);
            const mEl = pane.querySelector(`[data-cd="m-${idx}"]`);
            const sEl = pane.querySelector(`[data-cd="s-${idx}"]`);
            const badgeEl = pane.querySelector(`[data-live-badge="${idx}"]`);
            if (!dEl || !hEl || !mEl || !sEl) return;

            const occ = getNextOccurrence(s, now);

            if (badgeEl) {
                badgeEl.className = 'live-status-badge ' + (occ.isLive ? 'live-now' : 'upcoming');
                badgeEl.textContent = occ.isLive ? '🔴 LIVE NOW' : '🟢 UPCOMING SESSION';
            }

            let diffMs = occ.start.getTime() - Date.now();
            if (occ.isLive || diffMs <= 0) {
                dEl.textContent = '00';
                hEl.textContent = '00';
                mEl.textContent = '00';
                sEl.textContent = '00';
                return;
            }

            const totalSecs = Math.floor(diffMs / 1000);
            const days = Math.floor(totalSecs / 86400);
            const hours = Math.floor((totalSecs % 86400) / 3600);
            const mins = Math.floor((totalSecs % 3600) / 60);
            const secs = totalSecs % 60;

            dEl.textContent = String(days).padStart(2, '0');
            hEl.textContent = String(hours).padStart(2, '0');
            mEl.textContent = String(mins).padStart(2, '0');
            sEl.textContent = String(secs).padStart(2, '0');
        });
    }

    function renderUrsNotificationBar() {
        const slot = document.getElementById('ursNotifBarSlot');
        if (!slot) return;

        const enabled = isUrsNotifEnabled();
        const timeMode = getUrsNotifTimeMode();

        slot.innerHTML = `
            <div class="urs-notif-bar">
                <div class="urs-notif-top">
                    <span class="urs-notif-title">${window.AWRAAD_SVG.bellSm}<span>Urs &amp; Youm-e-Wisaal Alerts</span></span>
                    <label class="urs-mini-switch" title="Enable / Disable Urs Notifications">
                        <input type="checkbox" id="ursNotifToggleChk" ${enabled ? 'checked' : ''}>
                        <span class="urs-mini-slider"></span>
                    </label>
                </div>
                <div class="urs-notif-controls" style="${enabled ? '' : 'opacity:0.5; pointer-events:none;'}">
                    <select id="ursNotifTimeSelect" class="urs-notif-time-select">
                        <option value="morning" ${timeMode === 'morning' ? 'selected' : ''}>⏰ Subah 7:00 AM</option>
                        <option value="maghrib" ${timeMode === 'maghrib' ? 'selected' : ''}>🌇 Maghrib 6:30 PM (Shab-e-Urs)</option>
                        <option value="both" ${timeMode === 'both' ? 'selected' : ''}>🔔 Dono (Maghrib & Subah 7 AM)</option>
                    </select>
                    <button type="button" id="ursNotifTestBtn" class="urs-notif-test-btn">${window.AWRAAD_SVG.bellSm} Test</button>
                </div>
                <div id="ursNotifStatusText" class="urs-notif-status">${escapeHtml(lastNotifStatusText || (enabled ? 'Har Mashaykh ka alag Urdu notification (Silsila + Arabic نمبر ke saath)' : '🔕 Urs Notifications OFF hain.'))}</div>
                <div id="ursNotifPreviewSlot"></div>
            </div>
        `;

        const chk = document.getElementById('ursNotifToggleChk');
        const sel = document.getElementById('ursNotifTimeSelect');
        const testBtn = document.getElementById('ursNotifTestBtn');

        if (chk) {
            chk.addEventListener('change', () => {
                localStorage.setItem(URS_NOTIF_ENABLED_KEY, chk.checked ? 'true' : 'false');
                lastNotifScheduleKey = '';
                renderUrsNotificationBar();
                scheduleAllUrsNotifications(true);
            });
        }
        if (sel) {
            sel.addEventListener('change', () => {
                localStorage.setItem(URS_NOTIF_TIME_KEY, sel.value);
                lastNotifScheduleKey = '';
                scheduleAllUrsNotifications(true);
            });
        }
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                sendTestUrsNotification();
            });
        }
    }

    function renderTodayUrsBanner() {
        const bannerSlot = document.getElementById('todayUrsBannerSlot');
        if (!bannerSlot) return;

        const todayHijri = getHijriPartsForGregorianDate(new Date(), true);
        const ursList = getAllHijriUrsEvents();
        const todaysUrs = getUrsEventsForHijriDate(ursList, todayHijri);

        if (!todaysUrs.length) {
            bannerSlot.innerHTML = '';
            return;
        }

        const namesHtml = todaysUrs.map((u) => {
            const cleanName = cleanMashaykhNameForNotification(u.titleUr || u.title);
            const silsilaUr = formatSilsilaRefsUrdu(u);
            return `<div>🌟 ${escapeHtml(cleanName)}${silsilaUr ? ` <span style="font-size:13.5px; opacity:0.88;">(${escapeHtml(silsilaUr)})</span>` : ''}</div>`;
        }).join('');
        bannerSlot.innerHTML = `
            <div class="today-urs-banner">
                <div class="today-urs-head">✨ آج عرسِ مبارک و یومِ وصال (${escapeHtml(todayHijri.shortUr)}) ✨</div>
                <div class="today-urs-names">${namesHtml}</div>
            </div>
        `;
    }

    function renderUrsCardHtml(u, matchInfo) {
        const gregDate = matchInfo ? matchInfo.date : new Date();
        const daysAway = matchInfo ? matchInfo.daysAway : 0;
        const hijriUr = `${toArabicDigits(u.hijriDay)} ${HIJRI_MONTHS_UR[u.hijriMonth - 1] || ''}`;
        const hijriEn = `${u.hijriDay} ${HIJRI_MONTHS_EN[u.hijriMonth - 1] || ''}`;
        const gregText = gregDate.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        const badgeClass = daysAway === 0 ? 'event-item-badge today-badge' : 'event-item-badge urs-badge';
        const badgeLabel = daysAway === 0 ? 'Today!' : (daysAway === 1 ? 'Tomorrow' : `In ${daysAway}d`);
        const gcalUrl = buildUrsGoogleCalendarUrl(u, gregDate);
        const shajaraHref = getShajaraLink(u.shajaraHash);
        const silsilaUrLine = formatSilsilaRefsUrdu(u);
        const wisaalAr = u.wisaalYear ? toArabicDigits(u.wisaalYear) : '';

        return `
            <div class="event-item-card urs-card">
                <div class="event-item-top">
                    <span class="event-hijri-pill"><span>🌙 ${escapeHtml(hijriUr)}</span><span class="hijri-en-sub">(${escapeHtml(hijriEn)})</span></span>
                    <span class="${badgeClass}">${escapeHtml(badgeLabel)}</span>
                </div>
                ${u.titleUr ? `<div class="event-item-ur" dir="rtl">${escapeHtml(u.titleUr)}</div>` : ''}
                ${silsilaUrLine ? `<div class="urs-silsila-line" dir="rtl">📜 ${escapeHtml(silsilaUrLine)}</div>` : ''}
                <div class="event-item-meta">
                    ${window.AWRAAD_SVG.calendarSm} ${escapeHtml(gregText)}${wisaalAr ? ` &nbsp;•&nbsp; ${window.AWRAAD_SVG.clockSm} ${escapeHtml(wisaalAr)}` : ''}${u.location ? ` &nbsp;•&nbsp; ${window.AWRAAD_SVG.pinSm} ${escapeHtml(u.location)}` : ''}
                </div>
                <div class="event-item-actions">
                    <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                    <a class="event-mini-btn shajara-btn" href="${escapeHtml(shajaraHref)}">${window.AWRAAD_SVG.scrollSm}<span>Shajara</span></a>
                </div>
            </div>
        `;
    }

    function renderUpcomingEventsView() {
        const container = document.getElementById('calSubContent');
        if (!container) return;

        const cfg = getActiveConfig();
        const now = new Date();
        const timeline = [];

        cfg.events.forEach((ev) => {
            const occ = getNextOccurrence(ev, now);
            const hijri = getHijriPartsForGregorianDate(occ.start, true);
            const diffDays = Math.max(0, Math.floor((new Date(occ.start.getFullYear(), occ.start.getMonth(), occ.start.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000));
            timeline.push({
                kind: 'regular',
                sortTs: occ.start.getTime(),
                daysAway: diffDays,
                ev,
                occ,
                hijri
            });
        });

        if (Array.isArray(cfg.monthlyHijriEvents)) {
            cfg.monthlyHijriEvents.forEach((mItem) => {
                const match = findNextGregorianForMonthlyHijriDay(mItem.hijriDay);
                if (!match) return;
                timeline.push({
                    kind: 'monthlyHijri',
                    sortTs: match.date.getTime(),
                    daysAway: match.daysAway,
                    mItem,
                    match
                });
            });
        }

        const ursList = getAllHijriUrsEvents();
        ursList.forEach((u) => {
            const match = findNextGregorianForHijri(u.hijriMonth, u.hijriDay);
            if (!match) return;
            timeline.push({
                kind: 'urs',
                sortTs: match.date.getTime(),
                daysAway: match.daysAway,
                urs: u,
                match
            });
        });

        timeline.sort((a, b) => a.sortTs - b.sortTs);

        if (!timeline.length) {
            container.innerHTML = `<div class="live-setup-note">Abhi koi event list mein nahi hai. <code>events-config.js</code> mein events add karein.</div>`;
            return;
        }

        const visibleItems = timeline.slice(0, 28);
        const cardsHtml = visibleItems.map((item) => {
            if (item.kind === 'urs') {
                return renderUrsCardHtml(item.urs, item.match);
            }

            if (item.kind === 'monthlyHijri') {
                const { mItem, match } = item;
                const gregText = match.date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
                const badgeLabel = match.daysAway === 0 ? 'Today!' : `Every ${mItem.hijriDay}th (Hijri)`;
                const gcalUrl = buildMonthlyHijriGCalUrl(mItem, match.date, match.hijri);
                return `
                    <div class="event-item-card">
                        <div class="event-item-top">
                            <div class="event-item-title">${escapeHtml(mItem.title)}</div>
                            <span class="event-item-badge ${match.daysAway === 0 ? 'today-badge' : ''}">${escapeHtml(badgeLabel)}</span>
                        </div>
                        ${mItem.titleUr ? `<div class="event-item-ur" dir="rtl">${escapeHtml(mItem.titleUr)}</div>` : ''}
                        <span class="event-hijri-pill">🌙 ${escapeHtml(match.hijri.formattedUr)}</span>
                        <div class="event-item-meta">
                            ${window.AWRAAD_SVG.calendarSm} Next: ${escapeHtml(gregText)}
                        </div>
                        ${mItem.description ? `<div class="event-item-desc">${escapeHtml(mItem.description)}</div>` : ''}
                        <div class="event-item-actions">
                            <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                        </div>
                    </div>
                `;
            }

            const { ev, occ, hijri } = item;
            const evMeet = (ev.meetUrl || (ev.id === 'weekly-tuesday-session' ? cfg.liveSession.meetUrl : '') || '').trim();
            const hasMeet = !isPlaceholderMeetUrl(evMeet);
            const gcalUrl = buildGoogleCalendarUrl(ev, evMeet);
            const intervalWeeks = Math.max(1, parseInt(ev.intervalWeeks, 10) || 1);
            const badgeText = ev.isRecurringWeekly
                ? `${intervalWeeks === 2 ? 'Alt' : 'Every'} ${DAY_NAMES[((ev.dayOfWeek % 7) + 7) % 7].slice(0, 3)}`
                : occ.start.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
            const timeLabel = ev.customTimeLabel || format12Hour(ev.startHour, ev.startMinute);
            const dateTimeLine = ev.isRecurringWeekly
                ? `Next: ${occ.start.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })} • ${timeLabel}`
                : `${occ.start.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} • ${timeLabel}`;

            return `
                <div class="event-item-card">
                    <div class="event-item-top">
                        <div class="event-item-title">${escapeHtml(ev.title)}</div>
                        <span class="event-item-badge">${escapeHtml(badgeText)}</span>
                    </div>
                    ${ev.titleUr ? `<div class="event-item-ur" dir="rtl">${escapeHtml(ev.titleUr)}</div>` : ''}
                    ${hijri ? `<span class="event-hijri-pill">🌙 ${escapeHtml(hijri.formattedUr)}</span>` : ''}
                    <div class="event-item-meta">
                        ${window.AWRAAD_SVG.clockSm} ${escapeHtml(dateTimeLine)}${ev.location ? ` &nbsp;•&nbsp; ${window.AWRAAD_SVG.pinSm} ${escapeHtml(ev.location)}` : ''}
                    </div>
                    ${ev.description ? `<div class="event-item-desc">${escapeHtml(ev.description)}</div>` : ''}
                    <div class="event-item-actions">
                        <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                        ${hasMeet ? `<a class="event-mini-btn meet-btn" href="${escapeHtml(evMeet)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.videoSm}<span>Join Meet</span></a>` : ''}
                    </div>
                </div>
            `;
        }).join('');

        const moreHtml = timeline.length > 28
            ? `<button type="button" id="jumpToAllUrsBtn" class="cal-mode-toggle-btn" style="margin-top:10px; margin-bottom:0;">📜 View All ${ursList.length} Shajara Mashaykheen Urs →</button>`
            : '';

        container.innerHTML = `<div class="events-list-stack">${cardsHtml}</div>${moreHtml}`;

        const jumpBtn = document.getElementById('jumpToAllUrsBtn');
        if (jumpBtn) {
            jumpBtn.addEventListener('click', () => {
                currentCalSubtab = 'urs';
                renderCalendarPane();
            });
        }
    }

    function renderMonthlyCalendarView() {
        const container = document.getElementById('calSubContent');
        if (!container) return;

        const cfg = getActiveConfig();
        const embedUrl = (cfg.googleCalendarEmbedUrl || '').trim();
        const hasEmbed = embedUrl && embedUrl.startsWith('https://calendar.google.com/');

        if (hasEmbed && useGoogleEmbedMode) {
            container.innerHTML = `
                <button type="button" id="toggleCalModeBtn" class="cal-mode-toggle-btn">🌙 Switch to Hijri & Shajara Urs Calendar</button>
                <iframe class="gcal-iframe-frame" src="${escapeHtml(embedUrl)}" frameborder="0" scrolling="no" loading="lazy"></iframe>
            `;
            const tBtn = document.getElementById('toggleCalModeBtn');
            if (tBtn) {
                tBtn.addEventListener('click', () => {
                    useGoogleEmbedMode = false;
                    renderMonthlyCalendarView();
                });
            }
            return;
        }

        const ursList = getAllHijriUrsEvents();
        const firstDayOfMonth = new Date(calViewYear, calViewMonth, 1).getDay();
        const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
        const today = new Date();
        const isCurrentMonth = today.getFullYear() === calViewYear && today.getMonth() === calViewMonth;

        const startHijri = getHijriPartsForGregorianDate(new Date(calViewYear, calViewMonth, 1), true);
        const endHijri = getHijriPartsForGregorianDate(new Date(calViewYear, calViewMonth, daysInMonth), true);
        let hijriHeaderStr = '';
        if (startHijri && endHijri) {
            if (startHijri.month === endHijri.month && startHijri.year === endHijri.year) {
                hijriHeaderStr = `${startHijri.monthNameUr} ${toArabicDigits(startHijri.year)}ھ`;
            } else if (startHijri.year === endHijri.year) {
                hijriHeaderStr = `${startHijri.monthNameUr} — ${endHijri.monthNameUr} ${toArabicDigits(startHijri.year)}ھ`;
            } else {
                hijriHeaderStr = `${startHijri.monthNameUr} ${toArabicDigits(startHijri.year)}ھ — ${endHijri.monthNameUr} ${toArabicDigits(endHijri.year)}ھ`;
            }
        }

        if (selectedCalDay > daysInMonth) selectedCalDay = daysInMonth;

        let cellsHtml = '';
        for (let b = 0; b < firstDayOfMonth; b++) {
            cellsHtml += `<div class="cal-day-cell" style="cursor:default;"></div>`;
        }
        for (let d = 1; d <= daysInMonth; d++) {
            const gDate = new Date(calViewYear, calViewMonth, d);
            const hParts = getHijriPartsForGregorianDate(gDate, true);
            const dayRegEvents = getRegularEventsForDay(cfg.events, calViewYear, calViewMonth, d);
            const dayMonthlyHijri = getMonthlyHijriEventsForDate(cfg.monthlyHijriEvents, hParts);
            const dayUrsEvents = getUrsEventsForHijriDate(ursList, hParts);
            const hasAnyEv = dayRegEvents.length > 0 || dayMonthlyHijri.length > 0;

            const classes = ['cal-day-cell'];
            if (isCurrentMonth && today.getDate() === d) classes.push('today');
            if (hasAnyEv) classes.push('has-event');
            if (dayUrsEvents.length) classes.push('has-urs');
            if (selectedCalDay === d) classes.push('selected-day');

            cellsHtml += `
                <div class="${classes.join(' ')}" data-cal-day="${d}">
                    <span class="cal-greg-num">${d}</span>
                    <span class="cal-hijri-num">${hParts ? toArabicDigits(hParts.day) : ''}</span>
                    <span class="cal-dots-row">
                        ${hasAnyEv ? '<span class="cal-day-dot"></span>' : ''}
                        ${dayUrsEvents.length ? '<span class="cal-day-dot urs-dot"></span>' : ''}
                    </span>
                </div>
            `;
        }

        const selGregDate = new Date(calViewYear, calViewMonth, selectedCalDay);
        const selHijri = getHijriPartsForGregorianDate(selGregDate, true);
        const selReg = getRegularEventsForDay(cfg.events, calViewYear, calViewMonth, selectedCalDay);
        const selMonthlyHijri = getMonthlyHijriEventsForDate(cfg.monthlyHijriEvents, selHijri);
        const selUrs = getUrsEventsForHijriDate(ursList, selHijri);

        let detailItemsHtml = '';
        selMonthlyHijri.forEach((mItem) => {
            const gcalUrl = buildMonthlyHijriGCalUrl(mItem, selGregDate, selHijri);
            detailItemsHtml += `
                <div class="cal-detail-item">
                    <strong>🌙 ${escapeHtml(mItem.title)}</strong><br>
                    ${mItem.titleUr ? `<div class="cal-detail-ur" dir="rtl">${escapeHtml(mItem.titleUr)}</div>` : ''}
                    ${mItem.description ? `<span>${escapeHtml(mItem.description)}</span><br>` : ''}
                    <div class="event-item-actions" style="margin-top:6px;">
                        <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                    </div>
                </div>
            `;
        });

        selUrs.forEach((u) => {
            const gcalUrl = buildUrsGoogleCalendarUrl(u, selGregDate);
            const shajaraHref = getShajaraLink(u.shajaraHash);
            const silsilaUrLine = formatSilsilaRefsUrdu(u);
            const wisaalAr = u.wisaalYear ? toArabicDigits(u.wisaalYear) : '';
            detailItemsHtml += `
                <div class="cal-detail-item urs-detail">
                    <div class="cal-detail-ur" dir="rtl">🌟 عرسِ مبارک: ${escapeHtml(cleanMashaykhNameForNotification(u.titleUr || u.title))}</div>
                    ${silsilaUrLine ? `<div class="urs-silsila-line" dir="rtl" style="font-size:14px;">📜 ${escapeHtml(silsilaUrLine)}</div>` : ''}
                    <div style="font-size:11.5px; margin-bottom:6px;">
                        ${wisaalAr ? `🕰️ ${escapeHtml(wisaalAr)}` : ''}
                        ${u.location ? `${wisaalAr ? ' • ' : ''}📍 ${escapeHtml(u.location)}` : ''}
                    </div>
                    <div class="event-item-actions">
                        <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                        <a class="event-mini-btn shajara-btn" href="${escapeHtml(shajaraHref)}">${window.AWRAAD_SVG.scrollSm}<span>Shajara</span></a>
                    </div>
                </div>
            `;
        });

        selReg.forEach((ev) => {
            const evMeet = (ev.meetUrl || (ev.id === 'weekly-tuesday-session' ? cfg.liveSession.meetUrl : '') || '').trim();
            const gcalUrl = buildGoogleCalendarUrl(ev, evMeet);
            const timeLabel = ev.customTimeLabel || format12Hour(ev.startHour, ev.startMinute);
            detailItemsHtml += `
                <div class="cal-detail-item">
                    <strong>${escapeHtml(ev.title)}</strong> (${escapeHtml(timeLabel)})<br>
                    ${ev.description ? `<span>${escapeHtml(ev.description)}</span><br>` : ''}
                    <div class="event-item-actions" style="margin-top:6px;">
                        <a class="event-mini-btn" href="${escapeHtml(gcalUrl)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.calendarSm}<span>Add to Calendar</span></a>
                        ${!isPlaceholderMeetUrl(evMeet) ? `<a class="event-mini-btn meet-btn" href="${escapeHtml(evMeet)}" target="_blank" rel="noopener noreferrer">${window.AWRAAD_SVG.videoSm}<span>Join Meet</span></a>` : ''}
                    </div>
                </div>
            `;
        });

        if (!detailItemsHtml) {
            detailItemsHtml = `<div>Is tareekh ko koi event ya Urs darj nahi hai. Highlighted dates par tap karke tafseel dekhein.</div>`;
        }

        const embedToggleHtml = hasEmbed
            ? `<button type="button" id="toggleCalModeBtn" class="cal-mode-toggle-btn">🌐 Switch to Google Calendar Embed</button>`
            : '';

        container.innerHTML = `
            ${embedToggleHtml}
            <div class="cal-grid-wrap">
                <div class="cal-month-bar">
                    <button type="button" id="calPrevMonthBtn" class="cal-nav-arrow">◀</button>
                    <div class="cal-month-stack">
                        <div class="cal-month-title">${MONTH_NAMES[calViewMonth]} ${calViewYear}</div>
                        ${hijriHeaderStr ? `<div class="cal-hijri-month-sub" dir="rtl">${escapeHtml(hijriHeaderStr)}</div>` : ''}
                    </div>
                    <button type="button" id="calNextMonthBtn" class="cal-nav-arrow">▶</button>
                </div>
                <div class="cal-weekdays">
                    <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                </div>
                <div class="cal-days-grid">${cellsHtml}</div>
                <div class="cal-legend-row">
                    <span class="cal-legend-item"><span class="cal-legend-swatch ev"></span> Session / Event / 11th</span>
                    <span class="cal-legend-item"><span class="cal-legend-swatch urs"></span> Mashaykh Urs (Hijri)</span>
                </div>
                <div class="cal-day-detail">
                    <div class="cal-selected-date-head">
                        <span>${DAY_NAMES[selGregDate.getDay()]}, ${selectedCalDay} ${MONTH_NAMES[calViewMonth].slice(0, 3)} ${calViewYear}</span>
                        ${selHijri ? `<span class="cal-selected-hijri" dir="rtl">🌙 ${escapeHtml(selHijri.formattedUr)}</span>` : ''}
                    </div>
                    ${detailItemsHtml}
                </div>
            </div>
        `;

        const tBtn = document.getElementById('toggleCalModeBtn');
        if (tBtn) {
            tBtn.addEventListener('click', () => {
                useGoogleEmbedMode = true;
                renderMonthlyCalendarView();
            });
        }

        const prevBtn = document.getElementById('calPrevMonthBtn');
        const nextBtn = document.getElementById('calNextMonthBtn');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                calViewMonth--;
                if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
                selectedCalDay = 1;
                renderMonthlyCalendarView();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                calViewMonth++;
                if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
                selectedCalDay = 1;
                renderMonthlyCalendarView();
            });
        }
        container.querySelectorAll('.cal-day-cell[data-cal-day]').forEach((cell) => {
            cell.addEventListener('click', () => {
                selectedCalDay = parseInt(cell.getAttribute('data-cal-day'), 10);
                renderMonthlyCalendarView();
            });
        });
    }

    function renderShajaraUrsDirectoryView() {
        const container = document.getElementById('calSubContent');
        if (!container) return;

        const allUrs = getAllHijriUrsEvents();
        const monthOpts = [`<option value="0">All Hijri Months (${allUrs.length})</option>`]
            .concat(HIJRI_MONTHS_EN.map((mEn, idx) => {
                const mNum = idx + 1;
                const cnt = allUrs.filter(u => u.hijriMonth === mNum).length;
                return `<option value="${mNum}">${mNum}. ${mEn} — ${HIJRI_MONTHS_UR[idx]} (${cnt})</option>`;
            })).join('');

        let filtered = allUrs.map((u) => ({
            u,
            match: findNextGregorianForHijri(u.hijriMonth, u.hijriDay)
        }));

        if (ursFilterMonth > 0) {
            filtered = filtered.filter(({ u }) => u.hijriMonth === ursFilterMonth);
            filtered.sort((a, b) => a.u.hijriDay - b.u.hijriDay);
        } else {
            filtered.sort((a, b) => (a.match ? a.match.daysAway : 999) - (b.match ? b.match.daysAway : 999));
        }

        if (ursSearchQuery.trim()) {
            const q = normalizeArabicText(ursSearchQuery).toLowerCase();
            filtered = filtered.filter(({ u }) => {
                const hay = normalizeArabicText(`${u.titleUr || ''} ${u.title || ''} ${u.silsila || ''} ${u.silsilaUr || ''} ${u.silsilaNumber || ''} ${u.location || ''}`).toLowerCase();
                return hay.includes(q);
            });
        }

        const cardsHtml = filtered.length
            ? filtered.map(({ u, match }) => renderUrsCardHtml(u, match)).join('')
            : `<div class="live-setup-note">Koi matching Urs nahi mila. Doosra Hijri mahina ya naam try karein.</div>`;

        const sourceNote = shajaraUrsExtracted.length > 0
            ? `Auto-synced ${shajaraUrsExtracted.length} dates from Shajara`
            : `Tip: Shajara_e_Alaviyya.html open karte hi sabhi Urs auto-sync ho jayenge`;

        container.innerHTML = `
            <div class="urs-filter-bar">
                <select id="ursMonthSelect" class="urs-month-select">${monthOpts}</select>
                <input type="text" id="ursSearchInput" class="urs-search-input" placeholder="Search Shaykh / No..." value="${escapeHtml(ursSearchQuery)}">
            </div>
            <div class="urs-count-bar">
                <span>Showing <strong>${filtered.length}</strong> Urs</span>
                <span>${escapeHtml(sourceNote)}</span>
            </div>
            <div class="events-list-stack">${cardsHtml}</div>
        `;

        const sel = document.getElementById('ursMonthSelect');
        const inp = document.getElementById('ursSearchInput');
        if (sel) {
            sel.value = String(ursFilterMonth);
            sel.addEventListener('change', () => {
                ursFilterMonth = parseInt(sel.value, 10) || 0;
                renderShajaraUrsDirectoryView();
            });
        }
        if (inp) {
            inp.addEventListener('input', () => {
                const pos = inp.selectionStart;
                ursSearchQuery = inp.value;
                renderShajaraUrsDirectoryView();
                const newInp = document.getElementById('ursSearchInput');
                if (newInp) {
                    newInp.focus();
                    try { newInp.setSelectionRange(pos, pos); } catch (e) {}
                }
            });
        }
    }

    function renderCalendarPane() {
        renderTodayUrsBanner();
        renderUrsNotificationBar();

        const listBtn = document.getElementById('calSubListBtn');
        const gridBtn = document.getElementById('calSubGridBtn');
        const ursBtn = document.getElementById('calSubUrsBtn');
        if (listBtn) listBtn.classList.toggle('active', currentCalSubtab === 'list');
        if (gridBtn) gridBtn.classList.toggle('active', currentCalSubtab === 'grid');
        if (ursBtn) ursBtn.classList.toggle('active', currentCalSubtab === 'urs');

        if (currentCalSubtab === 'grid') {
            renderMonthlyCalendarView();
        } else if (currentCalSubtab === 'urs') {
            renderShajaraUrsDirectoryView();
        } else {
            renderUpcomingEventsView();
        }
    }

    function switchEventsTab(tabName) {
        const liveTabBtn = document.getElementById('eventsTabLiveBtn');
        const calTabBtn = document.getElementById('eventsTabCalBtn');
        const livePane = document.getElementById('eventsPaneLive');
        const calPane = document.getElementById('eventsPaneCal');

        const isLiveTab = tabName === 'live';
        if (liveTabBtn) liveTabBtn.classList.toggle('active', isLiveTab);
        if (calTabBtn) calTabBtn.classList.toggle('active', !isLiveTab);
        if (livePane) livePane.classList.toggle('active', isLiveTab);
        if (calPane) calPane.classList.toggle('active', !isLiveTab);

        if (isLiveTab) {
            renderLiveSessionPane();
        } else {
            renderCalendarPane();
        }
    }

    function stopCountdown() {
        if (countdownTimer) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }
    }

    function startCountdown() {
        stopCountdown();
        updateCountdownNumbers();
        countdownTimer = setInterval(updateCountdownNumbers, 1000);
    }

    function buildEventsModalOnce() {
        if (eventsModalBuilt && document.getElementById('eventsModal')) return;
        eventsModalBuilt = true;

        const html = `
        <div id="eventsModal" class="events-modal print-none">
            <div class="events-card">
                <div class="events-header">
                    <span>Live Session, Calendar & Urs</span>
                    <button type="button" id="closeEventsModalBtn" class="events-close-btn" title="Close">&times;</button>
                </div>
                <div class="events-tabs">
                    <button type="button" id="eventsTabLiveBtn" class="events-tab-btn active">${window.AWRAAD_SVG.videoSm} Live Session</button>
                    <button type="button" id="eventsTabCalBtn" class="events-tab-btn">${window.AWRAAD_SVG.calendarSm} Calendar &amp; Urs</button>
                </div>
                <div class="events-body">
                    <div id="eventsPaneLive" class="events-pane active"></div>
                    <div id="eventsPaneCal" class="events-pane">
                        <div id="todayUrsBannerSlot"></div>
                        <div id="ursNotifBarSlot"></div>
                        <div class="cal-subtabs">
                            <button type="button" id="calSubListBtn" class="cal-subtab-btn active">Upcoming</button>
                            <button type="button" id="calSubGridBtn" class="cal-subtab-btn">Hijri Calendar</button>
                            <button type="button" id="calSubUrsBtn" class="cal-subtab-btn">Shajara Urs</button>
                        </div>
                        <div id="calSubContent"></div>
                    </div>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', html);

        const modal = document.getElementById('eventsModal');
        const closeBtn = document.getElementById('closeEventsModalBtn');
        const liveTabBtn = document.getElementById('eventsTabLiveBtn');
        const calTabBtn = document.getElementById('eventsTabCalBtn');
        const subListBtn = document.getElementById('calSubListBtn');
        const subGridBtn = document.getElementById('calSubGridBtn');
        const subUrsBtn = document.getElementById('calSubUrsBtn');

        function closeModal() {
            modal.classList.remove('show');
            stopCountdown();
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
        }

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        liveTabBtn.addEventListener('click', () => switchEventsTab('live'));
        calTabBtn.addEventListener('click', () => switchEventsTab('calendar'));

        subListBtn.addEventListener('click', () => {
            currentCalSubtab = 'list';
            renderCalendarPane();
        });
        subGridBtn.addEventListener('click', () => {
            currentCalSubtab = 'grid';
            renderCalendarPane();
        });
        subUrsBtn.addEventListener('click', () => {
            currentCalSubtab = 'urs';
            renderCalendarPane();
        });
    }

    function refreshIfModalOpen() {
        cachedHijriLookup = null;
        lastNotifScheduleKey = '';
        scheduleAllUrsNotifications(false);

        const modal = document.getElementById('eventsModal');
        if (!modal || !modal.classList.contains('show')) return;
        const calPane = document.getElementById('eventsPaneCal');
        if (calPane && calPane.classList.contains('active')) {
            renderCalendarPane();
        } else {
            renderLiveSessionPane();
        }
    }

    window.refreshEventsCalendarView = refreshIfModalOpen;
    window.awraadGetAllUrsEvents = getAllHijriUrsEvents;
    window.awraadEnsureUrsLoaded = ensureShajaraUrsLoaded;

    function openEventsModal(initialTab) {
        buildEventsModalOnce();
        const modal = document.getElementById('eventsModal');
        const dropdown = document.querySelector('.dropdown-content');
        if (dropdown) dropdown.classList.remove('show');

        loadExternalEventsConfigOnce(() => {
            ensureShajaraUrsLoaded(() => {
                refreshIfModalOpen();
            });
            switchEventsTab(initialTab);
            if (modal) modal.classList.add('show');
            if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
            startCountdown();
            if (initialTab === 'calendar') {
                scheduleAllUrsNotifications(false);
            }
        });
    }

    function bootEventsSystem() {
        bindNotificationTapListener();

        if (document.querySelectorAll('.shijra-table').length > 0) {
            const extracted = extractUrsFromDocument(document);
            if (extracted.length > 0) {
                shajaraUrsExtracted = extracted;
                saveCachedShajaraUrs(extracted);
            }
        }

        // Background sync Shajara Urs + schedule native Android individual Mashaykh notifications
        // Deferred past the launch splash screen so system permission/scheduling never interrupts splash
        setTimeout(() => {
            loadExternalEventsConfigOnce(() => {
                ensureShajaraUrsLoaded(() => {
                    scheduleAllUrsNotifications(false);
                });
                scheduleAllUrsNotifications(false);
            });
        }, 11500);

        document.addEventListener('click', (e) => {
            const liveBtn = e.target.closest('#openLiveSessionBtn');
            if (liveBtn) {
                e.preventDefault();
                openEventsModal('live');
                return;
            }
            const calBtn = e.target.closest('#openEventsCalendarBtn');
            if (calBtn) {
                e.preventDefault();
                openEventsModal('calendar');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootEventsSystem);
    } else {
        bootEventsSystem();
    }
})();
// ==========================================
// PART 17: ULTRA-FAST UNIVERSAL READING UX SUITE (SINGLE IMMEDIATE LAST VISITED + ZERO-LAG)
// ==========================================
(function() {
    const LAST_VISITED_KEY = 'app_last_visited_v4';
    const AUTO_SECTION_REGISTRY_KEY = 'app_auto_section_registry_v1';
    const PENDING_RESUME_KEY = 'awraad_pending_resume_v3';
    const LAST_TRIGGER_SESSION_KEY = 'awraad_last_sub_trigger_v4';
    const BOOKMARKS_KEY = 'app_bookmarks_v1';
    const PAGES_DIR_KEY = 'app_pages_directory_v1';
    const AUTOSCROLL_SPEED_KEY = 'app_autoscroll_speed';
    const END_THRESHOLD_PCT = 92;
    const RESUME_TTL_MS = 20000;

    // One-time cleanup of all legacy multi-record Continue Reading keys so zero old data lingers
    const LEGACY_KEYS_TO_PURGE = [
        'app_main_continue_section_v1',
        'app_main_continue_section_v2',
        'app_main_continue_section_v3',
        'app_subindex_continue_map_v1',
        'app_subindex_continue_map_v2',
        'app_subindex_continue_map_v3',
        'app_subsection_progress_map_v1',
        'app_subsection_progress_map_v2',
        'app_subsection_progress_map_v3',
        'app_last_read_v1',
        'app_last_read_position'
    ];

    function purgeLegacyContinueStorage() {
        try {
            for (let i = 0; i < LEGACY_KEYS_TO_PURGE.length; i++) {
                localStorage.removeItem(LEGACY_KEYS_TO_PURGE[i]);
            }
            sessionStorage.removeItem('awraad_last_sub_trigger_v2');
            sessionStorage.removeItem('awraad_last_sub_trigger_v3');
            sessionStorage.removeItem('awraad_resume_scroll_target');
        } catch (e) {}
    }

    // Lightweight built-in group hints only for multi-file books (all future sections auto-discovered from Main Menu!)
    const BUILTIN_GROUP_HINTS = [
        { key: 'shajara', label: 'Shajara e Shareef', labelUr: 'شجرہ شریف', href: './Shajara_e_Alaviyya.html#qadriya', patterns: ['shajara', 'shijra', 'silsila', 'asnaad', 'asnad', 'qadriya', 'chisht', 'akbar', 'rozana', 'fajr-maghrib', 'har-namaz', 'haftawari'] },
        { key: 'dalail', label: 'Dalail-ul-Khairat', labelUr: 'دلائل الخیرات', href: './Monday_Hizb1.html', patterns: ['dalail', 'monday_hizb', 'tuesday_hizb', 'wednesday_hizb', 'thursday_hizb', 'friday_hizb', 'saturday_hizb', 'sunday_hizb', 'hizb_', 'iftitah', 'bada_dalail', 'aqeeb', 'asma_ul_husna', 'asma_un_nabi'] },
        { key: 'bashair', label: 'Bashair-ul-Khairaat', labelUr: 'بشائر الخیرات', href: './Bashair_ul_Khairaat.html', patterns: ['bashair'] },
        { key: 'usboo', label: 'Usboo e Shareef', labelUr: 'اُسبوع شریف', href: './Usboo_e_Shareef.html', patterns: ['usboo', 'usbu'] }
    ];

    const DEFAULT_PAGES_DIRECTORY = [
        { title: 'Home', titleUr: 'فہرستِ اورادِ علویہ نوریہ', href: './index.html#main-menu', tag: 'Menu' },
        { title: 'Shajara e Shareef', titleUr: 'شجرہ شریف و اوراد', href: './Shajara_e_Alaviyya.html#qadriya', tag: 'Shajara' },
        { title: 'Dalail-ul-Khairat — Hizb 1', titleUr: 'الحزب الاول فی یوم الاثنین', href: './Monday_Hizb1.html', tag: 'Dalail' },
        { title: 'Dalail-ul-Khairat — Hizb 8', titleUr: 'الحزب الثامن فی یوم الاثنین', href: './Monday_Hizb8.html', tag: 'Dalail' },
        { title: 'Bashair-ul-Khairaat', titleUr: 'بشائر الخیرات', href: './Bashair_ul_Khairaat.html', tag: 'Bashair' },
        { title: 'Usboo e Shareef', titleUr: 'اُسبوع شریف', href: './Usboo_e_Shareef.html', tag: 'Usboo' },
        { title: 'Dua-e-Iftitah', titleUr: 'دعائے افتتاح', href: './Dua_Iftitah.html', tag: 'Dua' },
        { title: 'Dua Bad e Dalail-ul-Khairat', titleUr: 'دعاء بعد دلائل الخیرات', href: './Dua_Bada_Dalail-ul-Khairaat.html', tag: 'Dua' },
        { title: 'Tareeqa Faatiha', titleUr: 'طریقۂ فاتحہ', href: './Tareeqa_Faatiha.html', tag: 'Fatiha' },
        { title: 'Asma-ul-Husna', titleUr: 'أسماءُ اللّٰہِ الْحُسْنٰی', href: './Asma_ul_Husna.html', tag: 'Asma' },
        { title: 'Asma-un-Nabi', titleUr: 'أسماءُ النَّبِیِّ ﷺ', href: './Asma_Un_Nabi.html', tag: 'Asma' },
        { title: 'Dua Al Aqeeb Awraad Alaviyya', titleUr: 'دعاء عقیب اورادِ علویہ', href: './Dua_Yuqrau_Aqeeb_Alaviyya.html', tag: 'Dua' }
    ];

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function safeDecode(str) {
        try { return decodeURIComponent(String(str || '')); } catch (e) { return String(str || ''); }
    }

    function normalizeFileName(rawPath) {
        const clean = safeDecode(rawPath || '').split('?')[0].split('#')[0];
        const base = clean.substring(clean.lastIndexOf('/') + 1).trim().toLowerCase();
        return base || 'index.html';
    }

    function normalizeSearchText(str) {
        return String(str || '')
            .replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
            .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06F0))
            .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
            .replace(/[أإآٱ]/g, 'ا')
            .replace(/[ىيی]/g, 'ی')
            .replace(/[كک]/g, 'ک')
            .replace(/[ةهہ]/g, 'ہ')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    // Fast visibility check (uses cheap offsetParent/offsetHeight before expensive getComputedStyle)
    function isElementVisible(el) {
        if (!el || el.nodeType !== 1) return false;
        if (el.offsetHeight === 0 && el.offsetWidth === 0) return false;
        if (el.offsetParent === null && el !== document.body && el !== document.documentElement) {
            const st = window.getComputedStyle(el);
            if (!st || st.display === 'none' || st.visibility === 'hidden') return false;
        }
        return true;
    }

    function getCurrentFileName() {
        const path = window.location.pathname || '';
        const file = safeDecode(path.substring(path.lastIndexOf('/') + 1)).split('?')[0].split('#')[0];
        return file || 'index.html';
    }

    function getCleanHash() {
        const h = window.location.hash || '';
        return h.startsWith('#t-') ? '' : h;
    }

    function isMenuElementId(idStr) {
        const id = String(idStr || '').toLowerCase();
        if (!id) return false;
        return id === 'main-menu' || id === 'index-menu' || id === 'sub-menu' || id === 'default-view' ||
            id.endsWith('-menu') || id.endsWith('_menu') || id.startsWith('menu-') || id.startsWith('menu_') ||
            id.includes('sub-index') || id.includes('sub_index');
    }

    function getNavbarHeight() {
        const nav = document.getElementById('injected-app-navbar');
        if (nav && nav.offsetHeight > 0) return nav.offsetHeight;
        return 52;
    }

    function isChromeOrExcludedNode(el) {
        if (!el) return true;
        return Boolean(el.closest(
            '#injected-app-navbar, #awraadSideDrawer, #awraadDrawerBackdrop, #awraadShortcutRail, #awraadShortcutBackdrop, #awraadShortcutFlyout, #injected-daily-malfooz, ' +
            '.daily-malfooz-container, #settingsModal, #prayerTimesModal, #eventsModal, #tasbeehModal, ' +
            '#bookmarksModal, #quickSearchModal, .ux-modal, .continue-reading-card, .floating-reading-fab-group, ' +
            '#autoScrollBar, #awraadSplashScreen, .screen-header, .print-none'
        ));
    }

    function hasVisibleMenuCards(root) {
        const scope = root || document;
        const grids = scope.querySelectorAll('.index-nav-grid, .shijra-grid, .menu-grid, .days-grid');
        for (let i = 0; i < grids.length; i++) {
            if (!isChromeOrExcludedNode(grids[i]) && isElementVisible(grids[i])) return true;
        }
        const cards = scope.querySelectorAll('.nav-card, .sub-nav-card');
        let visCards = 0;
        for (let i = 0; i < cards.length; i++) {
            if (!isChromeOrExcludedNode(cards[i]) && isElementVisible(cards[i])) {
                visCards++;
                if (visCards >= 2) return true;
            }
        }
        return false;
    }

    function hasVisibleReadingContent(root) {
        const scope = root || document;
        const knownNodes = scope.querySelectorAll('.dua-entry, .ruled-text, .urdu-text, .shijra-table, .malfooz-card, .note-card, .qaseeda-line, .verse');
        for (let i = 0; i < knownNodes.length; i++) {
            if (!isChromeOrExcludedNode(knownNodes[i]) && isElementVisible(knownNodes[i])) {
                return true;
            }
        }
        const textNodes = scope.querySelectorAll('.continuous-inner p, .continuous-inner li, .continuous-inner blockquote, main p, article p');
        let charCount = 0;
        for (let i = 0; i < textNodes.length; i++) {
            const el = textNodes[i];
            if (isChromeOrExcludedNode(el) || el.closest('.index-nav-grid, .shijra-grid, .nav-card, .sub-nav-card')) continue;
            if (!isElementVisible(el)) continue;
            charCount += (el.textContent || '').trim().length;
            if (charCount >= 80) return true;
        }
        return false;
    }

    // Cached DOM state — invalidated only on section change / hash change / resize (ZERO per-scroll DOM scanning!)
    let cachedBlocksScope = null;
    let cachedReadingBlocks = null;
    let cachedViewState = null; // { isMain, isSubIndex, activeSecEl }
    let cachedMaxScrollY = 0;
    let lastSavedSignature = '';

    function invalidateLayoutCaches() {
        cachedBlocksScope = null;
        cachedReadingBlocks = null;
        cachedViewState = null;
        cachedMaxScrollY = Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
    }

    function getActiveContentSectionEl() {
        const h = getCleanHash();
        if (h && h.length > 1) {
            try {
                const byHash = document.querySelector(h);
                if (byHash && !isMenuElementId(byHash.id) && isElementVisible(byHash) && !hasVisibleMenuCards(byHash)) {
                    return byHash;
                }
            } catch (err) {}
        }

        const known = document.querySelectorAll('.hizb-section.active, .shijra-section.active, .index-section.active, .day-section.active, .usboo-section.active, .content-section.active, .chapter-section.active, .note-section.active');
        for (let i = 0; i < known.length; i++) {
            const el = known[i];
            if (!isMenuElementId(el.id) && isElementVisible(el) && !hasVisibleMenuCards(el)) {
                return el;
            }
        }

        // Fallback for inline-JS switched sub-sections (display:block/none without hash or standard class)
        const nodes = document.querySelectorAll('.dua-entry, .ruled-text, .shijra-table, .malfooz-card, .note-card, .qaseeda-line, .verse, .continuous-inner p');
        let contentNode = null;
        for (let i = 0; i < nodes.length; i++) {
            if (!isChromeOrExcludedNode(nodes[i]) && !nodes[i].closest('.index-nav-grid, .shijra-grid, .nav-card, .sub-nav-card') && isElementVisible(nodes[i])) {
                contentNode = nodes[i];
                break;
            }
        }

        if (contentNode) {
            let cur = contentNode.parentElement;
            while (cur && cur !== document.body && cur !== document.documentElement) {
                if (cur.id && !isMenuElementId(cur.id) && !cur.classList.contains('continuous-inner') && !cur.classList.contains('continuous-frame')) {
                    const parent = cur.parentElement;
                    if (parent) {
                        const sibs = parent.children;
                        for (let s = 0; s < sibs.length; s++) {
                            const ch = sibs[s];
                            if (ch !== cur && ch.nodeType === 1 && !ch.classList.contains('print-none') && ch.offsetHeight === 0 && ch.offsetWidth === 0) {
                                return cur;
                            }
                        }
                    }
                }
                cur = cur.parentElement;
            }
        }

        return null;
    }

    function getVisibleReadingBlocks(forceRefresh) {
        const scope = getActiveContentSectionEl() || document.querySelector('.continuous-inner') || document.body;
        if (!scope) return [];

        if (!forceRefresh && cachedReadingBlocks && cachedBlocksScope === scope) {
            return cachedReadingBlocks;
        }

        // Fast O(N) primary selector for standard reading blocks (no O(N^2) nesting checks!)
        let list = Array.from(scope.querySelectorAll('.dua-entry, .shijra-table tr, .malfooz-card, .note-card, .qaseeda-line, .verse'));
        list = list.filter((el) => !isChromeOrExcludedNode(el) && isElementVisible(el));

        // Fallback for future plain HTML notes / articles / ruled-text pages
        if (!list.length) {
            list = Array.from(scope.querySelectorAll('.ruled-text, article, blockquote, p, li, h2, h3')).filter((el) => {
                if (isChromeOrExcludedNode(el)) return false;
                if (el.closest('.index-nav-grid, .shijra-grid, .menu-grid, .days-grid, .nav-card, .sub-nav-card')) return false;
                return isElementVisible(el);
            });
        }

        cachedBlocksScope = scope;
        cachedReadingBlocks = list;
        return list;
    }

    function getMenuCardsList() {
        const raw = document.querySelectorAll('.index-nav-grid a, .index-nav-grid button, .index-nav-grid .nav-card, .index-nav-grid .sub-nav-card, .shijra-grid a, .shijra-grid .nav-card, .menu-grid a, .menu-grid button, .nav-card, .sub-nav-card');
        const list = [];
        for (let i = 0; i < raw.length; i++) {
            const el = raw[i];
            if (!isChromeOrExcludedNode(el) && list.indexOf(el) === -1) list.push(el);
        }
        return list;
    }

    function extractCardTitle(cardEl) {
        if (!cardEl) return '';
        const txt = (cardEl.innerText || cardEl.textContent || '')
            .split(/\r?\n/)
            .map((s) => s.replace(/\s+/g, ' ').trim())
            .filter(Boolean)
            .slice(0, 2)
            .join(' — ');
        return txt.slice(0, 72);
    }

    // -----------------------------------------
    // AUTO-DISCOVERED SECTION REGISTRY (ZERO HARDCODING FOR FUTURE SECTIONS)
    // -----------------------------------------
    function loadSectionRegistry() {
        try {
            const parsed = JSON.parse(localStorage.getItem(AUTO_SECTION_REGISTRY_KEY) || '{}');
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function saveSectionRegistry(reg) {
        try {
            localStorage.setItem(AUTO_SECTION_REGISTRY_KEY, JSON.stringify(reg));
        } catch (e) {}
    }

    function detectBuiltInGroupKey(hayLower) {
        for (let i = 0; i < BUILTIN_GROUP_HINTS.length; i++) {
            const cat = BUILTIN_GROUP_HINTS[i];
            if (cat.patterns.some((p) => hayLower.includes(p))) {
                return cat.key;
            }
        }
        return null;
    }

    function harvestSectionRegistryFromIndex() {
        const f = normalizeFileName(getCurrentFileName());
        if (f !== 'index.html' && f !== '') return;

        const mainMenu = document.getElementById('main-menu');
        if (!mainMenu) return;

        const reg = loadSectionRegistry();
        reg.sections = reg.sections || {};
        reg.fileToSection = reg.fileToSection || {};

        const mainCards = mainMenu.querySelectorAll('.nav-card[href], .sub-nav-card[href], a[href]');
        mainCards.forEach((a) => {
            if (isChromeOrExcludedNode(a)) return;
            const rawHref = (a.getAttribute('href') || '').trim();
            if (!rawHref || rawHref === '#' || rawHref.startsWith('javascript:')) return;

            const subEl = a.querySelector('.urdu-sub, .sub-title, small');
            const labelUr = subEl ? (subEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            const rawText = (a.textContent || '').replace(labelUr, '').replace(/\s+/g, ' ').trim();
            const label = rawText || labelUr || rawHref;

            let normHref = rawHref;
            if (normHref.startsWith('#')) normHref = './index.html' + normHref;
            else if (!normHref.startsWith('./') && !normHref.startsWith('http')) normHref = './' + normHref;

            let secKey = '';
            if (rawHref.startsWith('#')) {
                const hashId = rawHref.slice(1).toLowerCase();
                if (!hashId || hashId === 'main-menu') return;
                secKey = detectBuiltInGroupKey(hashId) || ('sec_' + hashId.replace(/[^a-z0-9]+/g, '_'));

                const subMenuEl = document.getElementById(rawHref.slice(1));
                if (subMenuEl) {
                    subMenuEl.querySelectorAll('a[href]').forEach((childA) => {
                        const chHref = (childA.getAttribute('href') || '').trim();
                        if (!chHref || chHref.startsWith('#') || chHref.startsWith('javascript:')) return;
                        const childFile = normalizeFileName(chHref);
                        if (childFile && childFile !== 'index.html') {
                            reg.fileToSection[childFile] = secKey;
                        }
                    });
                }
            } else {
                const targetFile = normalizeFileName(normHref);
                if (!targetFile || targetFile === 'index.html') return;
                secKey = detectBuiltInGroupKey(targetFile) || ('sec_' + targetFile.replace(/\.html$/i, '').replace(/[^a-z0-9]+/g, '_'));
                reg.fileToSection[targetFile] = secKey;
            }

            reg.sections[secKey] = {
                key: secKey,
                label: label.slice(0, 64),
                labelUr: (labelUr || label).slice(0, 64),
                href: normHref
            };
        });
        saveSectionRegistry(reg);
    }

    let lastSubTrigger = null;
    function saveLastSubTrigger(triggerObj) {
        lastSubTrigger = triggerObj;
        try {
            if (triggerObj) sessionStorage.setItem(LAST_TRIGGER_SESSION_KEY, JSON.stringify(triggerObj));
            else sessionStorage.removeItem(LAST_TRIGGER_SESSION_KEY);
        } catch (e) {}
    }

    function loadLastSubTriggerForCurrentFile() {
        const currFile = normalizeFileName(getCurrentFileName());
        if (lastSubTrigger && lastSubTrigger.file === currFile) return lastSubTrigger;
        try {
            const parsed = JSON.parse(sessionStorage.getItem(LAST_TRIGGER_SESSION_KEY) || 'null');
            if (parsed && parsed.file === currFile) {
                lastSubTrigger = parsed;
                return parsed;
            }
        } catch (e) {}
        return null;
    }

    function getCurrentPageHref() {
        let hash = getCleanHash();
        if (hash && isMenuElementId(hash.slice(1))) hash = '';
        if (!hash) {
            const activeSec = getActiveContentSectionEl();
            if (activeSec && activeSec.id) hash = '#' + activeSec.id;
        }
        return './' + getCurrentFileName() + hash;
    }

    function isMainIndexPage() {
        const f = normalizeFileName(getCurrentFileName());
        const h = (window.location.hash || '').toLowerCase();
        return (f === '' || f === 'index.html') && (h === '' || h === '#' || h === '#main-menu');
    }

    function computeIsSubIndexView() {
        if (isMainIndexPage()) return false;
        const f = normalizeFileName(getCurrentFileName());
        const h = (window.location.hash || '').toLowerCase();
        if (f === 'index.html' && h && h !== '#main-menu') return true;
        if (h && isMenuElementId(h.slice(1))) return true;

        const activeIdxSec = document.querySelector('.index-section.active:not(#main-menu), #index-menu.active, #sub-menu.active');
        if (activeIdxSec && isElementVisible(activeIdxSec)) {
            if (isMenuElementId(activeIdxSec.id) || (hasVisibleMenuCards(activeIdxSec) && !hasVisibleReadingContent(activeIdxSec))) {
                return true;
            }
        }

        if (hasVisibleMenuCards(document) && !hasVisibleReadingContent(document)) {
            return true;
        }
        return false;
    }

    function isSubIndexView(forceFresh) {
        if (!forceFresh && cachedViewState) return cachedViewState.isSubIndex;
        const sub = computeIsSubIndexView();
        cachedViewState = { isMain: isMainIndexPage(), isSubIndex: sub };
        return sub;
    }

    function detectParentSectionKey(hrefOrFile) {
        const raw = String(hrefOrFile || (getCurrentFileName() + getCleanHash()));
        const hay = safeDecode(raw).toLowerCase();
        if (hay === 'index.html' || hay === './index.html' || hay === 'index.html#main-menu' || hay === './index.html#main-menu' || hay === '#main-menu') {
            return null;
        }

        const fileOnly = normalizeFileName(hay);
        const reg = loadSectionRegistry();

        if (fileOnly && fileOnly !== 'index.html' && reg.fileToSection && reg.fileToSection[fileOnly]) {
            return reg.fileToSection[fileOnly];
        }

        const builtIn = detectBuiltInGroupKey(hay);
        if (builtIn) return builtIn;

        if (fileOnly && fileOnly !== 'index.html') {
            return 'sec_' + fileOnly.replace(/\.html$/i, '').replace(/[^a-z0-9]+/g, '_');
        }
        const hashOnly = hay.includes('#') ? hay.split('#')[1].replace(/[^a-z0-9]+/g, '_') : '';
        if (hashOnly && hashOnly !== 'main_menu') {
            return 'sec_' + hashOnly;
        }
        return null;
    }

    function getSectionCatalogEntry(key, fallbackHref, fallbackLabel) {
        if (!key) return null;
        const reg = loadSectionRegistry();
        if (reg.sections && reg.sections[key]) return reg.sections[key];
        const found = BUILTIN_GROUP_HINTS.find((c) => c.key === key);
        if (found) return found;

        const cleanName = fallbackLabel ||
            key.replace(/^sec_/, '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        return {
            key: key,
            label: cleanName,
            labelUr: cleanName,
            href: fallbackHref || getCurrentPageHref()
        };
    }

    function getCurrentSubSectionTitle() {
        const trig = loadLastSubTriggerForCurrentFile();
        const activeSec = getActiveContentSectionEl();
        if (activeSec) {
            const hEl = activeSec.querySelector('.title-main, .section-heading, .hizb-title, h1, h2');
            if (hEl && isElementVisible(hEl)) {
                const t = (hEl.textContent || '').replace(/\s+/g, ' ').trim();
                if (t && t.length > 1) return t.slice(0, 72);
            }
        }
        if (trig && trig.cardTitle) return trig.cardTitle;
        const docHeading = document.querySelector('.title-main, .section-heading, h1, h2');
        if (docHeading && !isChromeOrExcludedNode(docHeading) && isElementVisible(docHeading)) {
            const t = (docHeading.textContent || '').replace(/\s+/g, ' ').trim();
            if (t && t.length > 1) return t.slice(0, 72);
        }
        if (document.title && document.title.trim()) return document.title.trim();
        return getCurrentFileName().replace(/\.html$/i, '').replace(/[_-]+/g, ' ');
    }

    function getCurrentScrollY() {
        return Math.max(
            0,
            Math.round(
                window.scrollY ||
                window.pageYOffset ||
                document.documentElement.scrollTop ||
                document.body.scrollTop ||
                0
            )
        );
    }

    function getMaxScrollableY() {
        const fresh = Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
        cachedMaxScrollY = fresh;
        return fresh;
    }

    function getScrollPercentageFloat() {
        const maxY = getMaxScrollableY();
        if (maxY <= 20) return 0;
        const y = getCurrentScrollY();
        return Math.min(100, Math.max(0, (y / maxY) * 100));
    }

    function getScrollPercentage() {
        return Math.round(getScrollPercentageFloat());
    }

    // O(log N) Binary Search Anchor Capture (takes < 0.2ms even on 500-block pages!)
    function captureReadingAnchor() {
        const blocks = getVisibleReadingBlocks(false);
        if (!blocks.length) return null;

        const readingLine = getNavbarHeight() + 20;
        let lo = 0;
        let hi = blocks.length - 1;
        let chosenIdx = blocks.length - 1;

        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const rect = blocks[mid].getBoundingClientRect();
            if (rect.bottom > readingLine) {
                chosenIdx = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }

        const chosenEl = blocks[chosenIdx];
        const rect = chosenEl.getBoundingClientRect();
        const blockH = Math.max(1, rect.height);
        const offsetPx = Math.max(0, readingLine - rect.top);
        const offsetRatio = Math.min(0.95, Math.max(0, +(offsetPx / blockH).toFixed(4)));
        const snippet = normalizeSearchText(chosenEl.textContent || '').slice(0, 48);

        return {
            anchorIndex: chosenIdx,
            anchorId: chosenEl.id || '',
            anchorSnippet: snippet,
            anchorOffsetRatio: offsetRatio
        };
    }

    function resolveTargetScrollY(data) {
        const navH = getNavbarHeight();
        const blocks = getVisibleReadingBlocks(true);

        if (blocks.length && (typeof data.anchorIndex === 'number' || data.anchorId || data.anchorSnippet)) {
            let targetEl = null;

            if (data.anchorId) {
                const byId = document.getElementById(data.anchorId);
                if (byId && isElementVisible(byId)) targetEl = byId;
            }

            if (!targetEl && typeof data.anchorIndex === 'number' && data.anchorIndex >= 0 && data.anchorIndex < blocks.length) {
                const cand = blocks[data.anchorIndex];
                if (!data.anchorSnippet || normalizeSearchText(cand.textContent || '').slice(0, 48) === data.anchorSnippet) {
                    targetEl = cand;
                }
            }

            if (!targetEl && data.anchorSnippet && data.anchorSnippet.length >= 6) {
                for (let i = 0; i < blocks.length; i++) {
                    if (normalizeSearchText(blocks[i].textContent || '').slice(0, 48) === data.anchorSnippet) {
                        targetEl = blocks[i];
                        break;
                    }
                }
            }

            if (!targetEl && typeof data.anchorIndex === 'number' && data.anchorIndex >= 0 && data.anchorIndex < blocks.length) {
                targetEl = blocks[data.anchorIndex];
            }

            if (targetEl) {
                const rect = targetEl.getBoundingClientRect();
                const docTop = rect.top + getCurrentScrollY();
                const ratio = (typeof data.anchorOffsetRatio === 'number' && data.anchorOffsetRatio >= 0 && data.anchorOffsetRatio < 1)
                    ? data.anchorOffsetRatio
                    : 0;
                const extraOffset = Math.round(ratio * rect.height);
                const computed = Math.max(0, Math.round(docTop - navH - 16 + extraOffset));
                if (computed > 0) return computed;
            }
        }

        const pctVal = (typeof data.pctFloat === 'number' && data.pctFloat > 0)
            ? data.pctFloat
            : (parseFloat(data.pct) || 0);
        const maxY = getMaxScrollableY();
        if (pctVal > 0 && maxY > 40) {
            return Math.min(maxY, Math.max(0, Math.round((pctVal / 100) * maxY)));
        }
        return Math.max(0, parseInt(data.scrollY, 10) || 0);
    }

    function showQuickToast(msg) {
        let toast = document.getElementById('awraadExitToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'awraadExitToast';
            toast.className = 'exit-toast print-none';
            document.body.appendChild(toast);
        }
        toast.setAttribute('dir', 'auto');
        toast.textContent = /* AW_QUICK_TOAST_I18N_V853 */ ((typeof window.awT === 'function') ? window.awT(msg) : msg);
        toast.classList.remove('show');
        void toast.offsetWidth;
        toast.classList.add('show');
        clearTimeout(toast._uxTimer);
        toast._uxTimer = setTimeout(() => toast.classList.remove('show'), 1900);
    }

    function clearPendingResume() {
        try { localStorage.removeItem(PENDING_RESUME_KEY); } catch (e) {}
    }

    function loadPendingResume() {
        try {
            const raw = localStorage.getItem(PENDING_RESUME_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || !data.href) return null;
            if (data.expiresAt && Date.now() > data.expiresAt) {
                clearPendingResume();
                return null;
            }
            return data;
        } catch (e) {
            return null;
        }
    }

    function navigateWithScroll(href, scrollY, resumeMeta) {
        const targetScroll = (typeof scrollY === 'number' && scrollY > 0) ? Math.round(scrollY) : 0;
        const meta = resumeMeta || {};
        const shouldStore = targetScroll > 0 || (parseFloat(meta.pct) || 0) > 0 || meta.anchorSnippet || meta.sectionId ||
            (typeof meta.triggerCardIndex === 'number' && meta.triggerCardIndex >= 0);

        if (shouldStore) {
            const pendingObj = {
                href: String(href || ''),
                file: normalizeFileName(href),
                sectionId: meta.sectionId || '',
                triggerCardIndex: typeof meta.triggerCardIndex === 'number' ? meta.triggerCardIndex : -1,
                triggerCardText: meta.triggerCardText || '',
                triggerCardHref: meta.triggerCardHref || '',
                triggerCardOnclick: meta.triggerCardOnclick || '',
                anchorIndex: typeof meta.anchorIndex === 'number' ? meta.anchorIndex : -1,
                anchorId: meta.anchorId || '',
                anchorSnippet: meta.anchorSnippet || '',
                anchorOffsetRatio: typeof meta.anchorOffsetRatio === 'number' ? meta.anchorOffsetRatio : 0,
                scrollY: targetScroll,
                pct: parseInt(meta.pct, 10) || 0,
                pctFloat: typeof meta.pctFloat === 'number' ? meta.pctFloat : (parseFloat(meta.pct) || 0),
                ts: Date.now(),
                expiresAt: Date.now() + RESUME_TTL_MS
            };
            try { localStorage.setItem(PENDING_RESUME_KEY, JSON.stringify(pendingObj)); } catch (e) {}
        } else {
            clearPendingResume();
        }

        const currFile = normalizeFileName(getCurrentFileName());
        const parts = String(href || '').split('#');
        const targetFile = parts[0] ? normalizeFileName(parts[0]) : currFile;
        const targetHash = parts[1] ? ('#' + parts[1]) : '';

        if (targetFile === currFile) {
            if (targetHash && window.location.hash !== targetHash) {
                history.pushState(null, null, targetHash);
                if (typeof window.showActiveSection === 'function') window.showActiveSection();
            }
            tryRestorePendingScroll();
        } else {
            window.location.href = href;
        }
    }

    function findMatchingSubMenuCard(data) {
        const cards = getMenuCardsList();
        if (!cards.length) return null;

        if (data.triggerCardHref) {
            const wantHref = safeDecode(data.triggerCardHref).toLowerCase();
            const found = cards.find((c) => safeDecode(c.getAttribute('href') || '').toLowerCase() === wantHref);
            if (found) return found;
        }
        if (data.triggerCardOnclick) {
            const found = cards.find((c) => (c.getAttribute('onclick') || '') === data.triggerCardOnclick);
            if (found) return found;
        }
        if (data.sectionId) {
            const sidLower = data.sectionId.toLowerCase();
            const found = cards.find((c) => {
                const h = safeDecode(c.getAttribute('href') || '').toLowerCase();
                const oc = (c.getAttribute('onclick') || '').toLowerCase();
                return h.endsWith('#' + sidLower) || oc.includes("'" + sidLower + "'") || oc.includes('"' + sidLower + '"');
            });
            if (found) return found;
        }
        if (data.triggerCardText) {
            const wantTxt = normalizeSearchText(data.triggerCardText);
            const found = cards.find((c) => normalizeSearchText(extractCardTitle(c)) === wantTxt);
            if (found) return found;
        }
        if (typeof data.triggerCardIndex === 'number' && data.triggerCardIndex >= 0 && data.triggerCardIndex < cards.length) {
            return cards[data.triggerCardIndex];
        }
        return null;
    }

    function ensureTargetSubSectionOpened(data) {
        if (!data) return false;

        const hrefHash = (data.href && data.href.includes('#')) ? data.href.split('#')[1] : '';
        const targetId = data.sectionId || hrefHash || '';

        if (targetId && !isMenuElementId(targetId)) {
            const wantHash = '#' + targetId;
            if (window.location.hash.toLowerCase() !== wantHash.toLowerCase()) {
                try { history.replaceState(null, null, wantHash); } catch (e) {}
            }
            if (typeof window.showActiveSection === 'function') {
                window.showActiveSection();
            }
        }

        if (isSubIndexView(true)) {
            const cardEl = findMatchingSubMenuCard(data);
            if (cardEl) {
                saveLastSubTrigger({
                    file: normalizeFileName(getCurrentFileName()),
                    cardHref: cardEl.getAttribute('href') || '',
                    cardOnclick: cardEl.getAttribute('onclick') || '',
                    cardIndex: data.triggerCardIndex,
                    cardTitle: data.triggerCardText || extractCardTitle(cardEl),
                    sectionId: targetId
                });
                cardEl.click();
            }
        }

        if (targetId && !isMenuElementId(targetId)) {
            const targetEl = document.getElementById(targetId);
            if (targetEl && !isElementVisible(targetEl)) {
                document.querySelectorAll('.hizb-section, .shijra-section, .index-section, #index-menu, #sub-menu').forEach((m) => {
                    if (m !== targetEl && m.parentElement === targetEl.parentElement) {
                        m.classList.remove('active');
                        if (!hasVisibleMenuCards(m)) m.style.display = 'none';
                    }
                });
                const parent = targetEl.parentElement;
                if (parent) {
                    Array.from(parent.children).forEach((sib) => {
                        if (sib !== targetEl && sib.nodeType === 1 && (sib.classList.contains('hizb-section') || sib.classList.contains('shijra-section') || sib.classList.contains('index-section') || hasVisibleMenuCards(sib))) {
                            sib.classList.remove('active');
                            sib.style.display = 'none';
                        }
                    });
                }
                targetEl.style.display = 'block';
                targetEl.classList.add('active');
                if (typeof window.applyTajweedToContainer === 'function') {
                    window.applyTajweedToContainer(targetEl, false);
                }
            }
        }

        invalidateLayoutCaches();
        return !isSubIndexView(true);
    }

    let resumeRestoreActive = false;
    let userInteractedSinceLoad = false;
    let activeResumeData = null;
    let resumeTimers = [];

    function cancelActiveResumeTimers() {
        for (let i = 0; i < resumeTimers.length; i++) clearTimeout(resumeTimers[i]);
        resumeTimers = [];
        resumeRestoreActive = false;
        activeResumeData = null;
    }

    function markUserInteraction() {
        userInteractedSinceLoad = true;
        if (resumeRestoreActive) {
            cancelActiveResumeTimers();
            clearPendingResume();
        }
    }

    function applyPendingResumeNow() {
        if (!resumeRestoreActive || !activeResumeData || userInteractedSinceLoad) return;
        if (isSubIndexView(true)) {
            ensureTargetSubSectionOpened(activeResumeData);
            if (isSubIndexView(true)) return;
        }
        const targetY = resolveTargetScrollY(activeResumeData);
        if (targetY > 0 && Math.abs(getCurrentScrollY() - targetY) > 6) {
            window.scrollTo(0, targetY);
        }
    }

    function tryRestorePendingScroll() {
        const data = loadPendingResume();
        if (!data) {
            resumeRestoreActive = false;
            return;
        }

        const currFileOnly = normalizeFileName(getCurrentFileName());
        const targetFileOnly = data.file || normalizeFileName(data.href);
        if (targetFileOnly !== currFileOnly) return;

        try {
            if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
        } catch (e) {}

        cancelActiveResumeTimers();
        userInteractedSinceLoad = false;
        resumeRestoreActive = true;
        activeResumeData = data;

        if (data.triggerCardText || data.triggerCardIndex >= 0 || data.sectionId) {
            saveLastSubTrigger({
                file: currFileOnly,
                cardHref: data.triggerCardHref || '',
                cardOnclick: data.triggerCardOnclick || '',
                cardIndex: typeof data.triggerCardIndex === 'number' ? data.triggerCardIndex : -1,
                cardTitle: data.triggerCardText || '',
                sectionId: data.sectionId || ''
            });
        }

        ensureTargetSubSectionOpened(data);
        applyPendingResumeNow();
        [70, 220, 480, 900, 1350].forEach((ms) => {
            resumeTimers.push(setTimeout(applyPendingResumeNow, ms));
        });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                if (resumeRestoreActive && !userInteractedSinceLoad) applyPendingResumeNow();
            }).catch(() => {});
        }

        resumeTimers.push(setTimeout(() => {
            if (resumeRestoreActive && !userInteractedSinceLoad) applyPendingResumeNow();
            cancelActiveResumeTimers();
            clearPendingResume();
            refreshContinueViews();
        }, 1650));
    }

    // -----------------------------------------
    // A. SINGLE IMMEDIATE LAST VISITED STORAGE (ONLY 1 RECORD — OLD RECORDS OVERWRITTEN/DELETED!)
    // -----------------------------------------
    function loadLastVisited() {
        try {
            const raw = localStorage.getItem(LAST_VISITED_KEY);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || !data.href) return null;
            return data;
        } catch (e) {
            return null;
        }
    }

    function saveLastVisited(entryObj) {
        try {
            if (!entryObj) {
                localStorage.removeItem(LAST_VISITED_KEY);
                lastSavedSignature = '';
                return;
            }
            const sig = `${entryObj.uniqueKey}|${entryObj.pct}|${entryObj.anchorIndex}|${Math.round((entryObj.scrollY || 0) / 10)}`;
            if (sig === lastSavedSignature) return;
            localStorage.setItem(LAST_VISITED_KEY, JSON.stringify(entryObj));
            lastSavedSignature = sig;
        } catch (e) {}
    }

    function clearLastVisited() {
        saveLastVisited(null);
    }

    function getNormalizedPageKey(href, extraId) {
        let base = safeDecode(href || getCurrentPageHref()).toLowerCase().replace(/^\.\//, '');
        if (!base.includes('#') && extraId) {
            base += '#' + String(extraId).toLowerCase();
        }
        return base;
    }

    function getActiveSubSectionDescriptor() {
        const activeSec = getActiveContentSectionEl();
        const trig = loadLastSubTriggerForCurrentFile();
        let sectionId = (activeSec && activeSec.id) ? activeSec.id : '';
        if (!sectionId) {
            const h = getCleanHash();
            if (h && h.length > 1 && !isMenuElementId(h.slice(1))) {
                sectionId = h.slice(1);
            } else if (trig && trig.sectionId) {
                sectionId = trig.sectionId;
            }
        }
        if (!sectionId) {
            const visIdx = document.querySelector('.index-section.active');
            if (visIdx && visIdx.id && !isMenuElementId(visIdx.id) && isElementVisible(visIdx) && !hasVisibleMenuCards(visIdx)) {
                sectionId = visIdx.id;
            }
        }
        const href = './' + getCurrentFileName() + (sectionId ? ('#' + sectionId) : '');
        const uniqueKey = sectionId
            ? getNormalizedPageKey(href)
            : getNormalizedPageKey(href, (trig && typeof trig.cardIndex === 'number' && trig.cardIndex >= 0) ? ('card_' + trig.cardIndex) : '');

        return {
            href,
            file: normalizeFileName(getCurrentFileName()),
            sectionId,
            uniqueKey,
            triggerCardIndex: (trig && typeof trig.cardIndex === 'number') ? trig.cardIndex : -1,
            triggerCardText: (trig && trig.cardTitle) ? trig.cardTitle : '',
            triggerCardHref: (trig && trig.cardHref) ? trig.cardHref : '',
            triggerCardOnclick: (trig && trig.cardOnclick) ? trig.cardOnclick : ''
        };
    }

    let progressTimer = null;
    function syncSubSectionReadingProgress(forceWrite) {
        if (isMainIndexPage() || isSubIndexView(Boolean(forceWrite))) return;
        if (resumeRestoreActive && !userInteractedSinceLoad) return;

        const secKey = detectParentSectionKey();
        if (!secKey) return;

        const desc = getActiveSubSectionDescriptor();
        const pctFloat = getScrollPercentageFloat();
        const pct = Math.round(pctFloat);
        const currY = getCurrentScrollY();
        const existing = loadLastVisited();
        const sameAsSaved = Boolean(existing && (
            existing.uniqueKey === desc.uniqueKey ||
            getNormalizedPageKey(existing.href) === getNormalizedPageKey(desc.href)
        ));

        // Reached the end of this sub-section -> clear Continue Reading record cleanly
        if (pct >= END_THRESHOLD_PCT) {
            if (sameAsSaved) clearLastVisited();
            return;
        }

        // If user re-opened the SAME sub-section at top (scrollY ~ 0) without scrolling yet, preserve its saved progress
        if (sameAsSaved && !userInteractedSinceLoad && currY <= 20 && ((existing.scrollY || 0) > 20 || (existing.pct || 0) > 0)) {
            return;
        }

        // Rule 3: If user opened a NEW/DIFFERENT sub-section, immediately replace previous Last Visited record (even at 0%)
        // If user is on the SAME sub-section and has scrolled, update its latest reading position
        if (!sameAsSaved || userInteractedSinceLoad || forceWrite || pct > 0 || currY > 15) {
            const cat = getSectionCatalogEntry(secKey, desc.href, getCurrentSubSectionTitle());
            const anchor = captureReadingAnchor() || {};
            const payload = {
                sectionKey: secKey,
                sectionLabel: cat ? cat.label : getCurrentSubSectionTitle(),
                sectionLabelUr: cat ? cat.labelUr : getCurrentSubSectionTitle(),
                uniqueKey: desc.uniqueKey,
                href: desc.href,
                file: desc.file,
                sectionId: desc.sectionId,
                triggerCardIndex: desc.triggerCardIndex,
                triggerCardText: desc.triggerCardText,
                triggerCardHref: desc.triggerCardHref,
                triggerCardOnclick: desc.triggerCardOnclick,
                anchorIndex: typeof anchor.anchorIndex === 'number' ? anchor.anchorIndex : -1,
                anchorId: anchor.anchorId || '',
                anchorSnippet: anchor.anchorSnippet || '',
                anchorOffsetRatio: typeof anchor.anchorOffsetRatio === 'number' ? anchor.anchorOffsetRatio : 0,
                subTitle: getCurrentSubSectionTitle(),
                scrollY: currY,
                pct: pct,
                pctFloat: +pctFloat.toFixed(2),
                ts: Date.now()
            };
            // Single record only: completely overwrites/deletes any previous Last Visited record
            saveLastVisited(payload);
        }
    }

    // Idle debounce (450ms after scroll stops) so ZERO heavy work happens while finger is scrolling!
    function scheduleSyncReadingProgress() {
        /* AW_IDLE_PROGRESS_SYNC_V1 */
        if (progressTimer) clearTimeout(progressTimer);
        progressTimer = setTimeout(() => {
            progressTimer = null;
            if (typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(() => syncSubSectionReadingProgress(false), { timeout: 1200 });
            } else {
                syncSubSectionReadingProgress(false);
            }
        }, 900);
    }

    // Centralized flush API called by ALL navigation methods (Navbar Back/Forward, Phone Back, Hash Switch, Sidebar)
    window.awraadFlushReadingProgress = function() {
        if (progressTimer) {
            clearTimeout(progressTimer);
            progressTimer = null;
        }
        lastSavedSignature = '';
        syncSubSectionReadingProgress(true);
    };

    function buildMainIndexContinueSectionCard() {
        const last = loadLastVisited();
        if (!last || !last.href) return null;

        const pct = Math.min(99, Math.max(0, parseInt(last.pct, 10) || 0));

        const cat = getSectionCatalogEntry(last.sectionKey, last.href, last.sectionLabel);
        const sectionTitle = (cat && cat.label) || last.sectionLabel || last.subTitle || 'Last Visited';
        const subTitle = last.subTitle || sectionTitle;
        const sameTitle = normalizeSearchText(subTitle) === normalizeSearchText(sectionTitle) ||
            (cat && normalizeSearchText(subTitle) === normalizeSearchText(cat.labelUr));
        const detailText = sameTitle
            ? `Continue from ${pct}%`
            : `Continue: ${subTitle} (${pct}%)`;

        const I = window.AWRAAD_SVG;
        const wrap = document.createElement('div');
        wrap.id = 'mainIndexContinueSection';
        wrap.className = 'continue-reading-card main-continue-section-card print-none no-smart-break';
        wrap.innerHTML = `
            <div class="continue-icon-circle">${I.play}</div>
            <div class="continue-meta">
                <div class="continue-kicker">Continue Reading • Last Visited</div>
                <div class="continue-page-title" dir="auto">${escapeHtml(sectionTitle)}</div>
                <div class="bookmark-item-meta" dir="auto" style="margin-top:2px;">${escapeHtml(detailText)}</div>
                <div class="continue-progress-row">
                    <div class="continue-progress-bar-bg">
                        <div class="continue-progress-bar-fill" style="width:${Math.max(4, pct)}%;"></div>
                    </div>
                    <span class="continue-pct-label">${pct}%</span>
                </div>
            </div>
            <button type="button" id="clearMainContinueBtn" class="continue-dismiss-btn" title="Clear" aria-label="Clear">&times;</button>
        `;

        wrap.addEventListener('click', (e) => {
            if (e.target.closest('#clearMainContinueBtn')) {
                e.stopPropagation();
                clearLastVisited();
                refreshContinueViews();
                showQuickToast('Continue Reading clear ho gayi');
                return;
            }
            navigateWithScroll(last.href, last.scrollY || 0, last);
        });

        return wrap;
    }

    function buildSubSectionPageContinueCard() {
        if (resumeRestoreActive) return null;

        const saved = loadLastVisited();
        if (!saved || !saved.href) return null;

        const desc = getActiveSubSectionDescriptor();
        const isSameSubSection = (saved.uniqueKey === desc.uniqueKey) ||
            (getNormalizedPageKey(saved.href) === getNormalizedPageKey(desc.href));
        if (!isSameSubSection) return null;

        const pct = Math.min(99, Math.max(0, parseInt(saved.pct, 10) || 0));
        const targetY = resolveTargetScrollY(saved);
        if (pct <= 0 || pct >= END_THRESHOLD_PCT || targetY <= 25) return null;
        if (getCurrentScrollY() >= targetY - 35) return null;

        const I = window.AWRAAD_SVG;
        const card = document.createElement('div');
        card.id = 'continueReadingCard';
        card.className = 'continue-reading-card subsection-continue-card print-none no-smart-break';
        card.innerHTML = `
            <div class="continue-icon-circle">${I.play}</div>
            <div class="continue-meta">
                <div class="continue-kicker">Continue Reading</div>
                <div class="continue-page-title" dir="auto">${escapeHtml(saved.subTitle || getCurrentSubSectionTitle())}</div>
                <div class="continue-progress-row">
                    <div class="continue-progress-bar-bg">
                        <div class="continue-progress-bar-fill" style="width:${Math.max(4, pct)}%;"></div>
                    </div>
                    <span class="continue-pct-label">${pct}%</span>
                </div>
            </div>
            <button type="button" class="continue-dismiss-btn subsection-continue-dismiss" title="Clear" aria-label="Clear">&times;</button>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.closest('.subsection-continue-dismiss')) {
                e.stopPropagation();
                clearLastVisited();
                card.remove();
                showQuickToast('Continue Reading clear ho gayi');
                return;
            }
            userInteractedSinceLoad = true;
            cancelActiveResumeTimers();
            card.remove();
            const freshY = resolveTargetScrollY(saved);
            window.scrollTo({ top: freshY, left: 0, behavior: document.documentElement.classList.contains('aw-prepaint') ? 'instant' : 'smooth' });
        });

        return card;
    }

    function refreshContinueViews() {
        document.querySelectorAll('#mainIndexContinueSection, #continueReadingCard, .section-resume-banner, .subindex-continue-card, .subsection-continue-card').forEach((el) => el.remove());

        if (isMainIndexPage()) {
            const mainCard = buildMainIndexContinueSectionCard();
            if (mainCard) {
                const navGrid = document.querySelector('#main-menu .index-nav-grid, .index-nav-grid');
                const dailyMalfooz = document.getElementById('injected-daily-malfooz') || document.querySelector('.daily-malfooz-container');
                if (navGrid && navGrid.parentNode) {
                    navGrid.parentNode.insertBefore(mainCard, navGrid);
                } else if (dailyMalfooz && dailyMalfooz.parentNode) {
                    dailyMalfooz.insertAdjacentElement('afterend', mainCard);
                }
            }
            return;
        }

        if (isSubIndexView(true)) return;

        const subCard = buildSubSectionPageContinueCard();
        if (!subCard) return;

        const activeSec = getActiveContentSectionEl();
        if (activeSec) {
            const secTitle = activeSec.querySelector('.title-box, .section-heading, .hizb-title, h1, h2');
            if (secTitle && secTitle.parentNode) {
                secTitle.insertAdjacentElement('afterend', subCard);
            } else {
                activeSec.insertAdjacentElement('afterbegin', subCard);
            }
            return;
        }

        const anchor = document.querySelector('.continuous-inner .title-box, .continuous-inner .screen-header, .screen-header');
        if (anchor && anchor.parentNode) {
            anchor.insertAdjacentElement('afterend', subCard);
        }
    }

    // -----------------------------------------
    // B. BOOKMARKS / FAVORITES
    // -----------------------------------------
    function loadBookmarks() {
        try {
            const arr = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
            return Array.isArray(arr) ? arr : [];
        } catch (e) {
            return [];
        }
    }

    function saveBookmarks(list) {
        try {
            localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
        } catch (e) {}
        refreshBookmarkIndicators();
    }

    function getCurrentPageBookmarkId() {
        return 'page:' + getCurrentPageHref().toLowerCase();
    }

    function refreshBookmarkIndicators() {
        const list = loadBookmarks();
        const badge = document.getElementById('drawerBookmarkCount');
        if (badge) badge.textContent = String(list.length);

        const navBmBtn = document.getElementById('navBookmarkBtn');
        if (navBmBtn) {
            const isSaved = list.some((b) => b.id === getCurrentPageBookmarkId());
            navBmBtn.classList.toggle('bookmarked', isSaved);
            navBmBtn.title = isSaved ? 'Remove Bookmark' : 'Bookmark Page';
        }

        document.querySelectorAll('.malfooz-bm-btn[data-malfooz-bm-id]').forEach((btn) => {
            const mid = 'malfooz:' + btn.getAttribute('data-malfooz-bm-id');
            const isSaved = list.some((b) => b.id === mid);
            btn.classList.toggle('saved', isSaved);
            const sp = btn.querySelector('span');
            if (sp) sp.textContent = isSaved ? 'Bookmarked' : 'Bookmark';
        });

        /* AW_ADD_BOOKMARK_V870 */
        const isCurSaved = list.some((b) => b.id === getCurrentPageBookmarkId());
        const tFn = (typeof window.awT === 'function') ? window.awT : (s) => s;
        const drAddBtn = document.getElementById('addCurrentBookmarkBtn');
        if (drAddBtn) {
            drAddBtn.classList.toggle('is-bookmarked', isCurSaved);
            const drLbl = drAddBtn.querySelector('.drawer-item-label');
            const drOrig = isCurSaved ? 'Bookmarked' : 'Add to Bookmark';
            if (drLbl) {
                drLbl.setAttribute('data-i18n-orig', drOrig);
                drLbl.textContent = tFn(drOrig);
            }
            drAddBtn.title = tFn(isCurSaved ? 'Remove Bookmark' : 'Add to Bookmark');
        }
        const railAddBtn = document.getElementById('railAddBookmarkBtn');
        if (railAddBtn) {
            railAddBtn.classList.toggle('is-bookmarked', isCurSaved);
            const rLbl = railAddBtn.querySelector('.shortcut-rail-lbl');
            const rOrig = isCurSaved ? 'Bookmarked' : 'Bookmark';
            if (rLbl) {
                rLbl.setAttribute('data-i18n-orig', rOrig);
                rLbl.textContent = tFn(rOrig);
            }
            railAddBtn.title = tFn(isCurSaved ? 'Remove Bookmark' : 'Add to Bookmark');
        }
        const railBadgeEl = document.getElementById('railBookmarkBadge');
        if (railBadgeEl) {
            if (list.length > 0) {
                railBadgeEl.textContent = list.length > 99 ? '99+' : String(list.length);
                railBadgeEl.classList.add('has-count');
            } else {
                railBadgeEl.textContent = '';
                railBadgeEl.classList.remove('has-count');
            }
        }
    }
    window.awraadRefreshBookmarkBadge = refreshBookmarkIndicators;

    function toggleCurrentPageBookmark() {
        const id = getCurrentPageBookmarkId();
        const list = loadBookmarks();
        const idx = list.findIndex((b) => b.id === id);
        if (idx !== -1) {
            list.splice(idx, 1);
            saveBookmarks(list);
            showQuickToast('Bookmark hata diya gaya');
        } else {
            list.unshift({
                id,
                type: 'page',
                href: getCurrentPageHref(),
                title: getCurrentSubSectionTitle(),
                scrollY: Math.round(window.scrollY || 0),
                pct: getScrollPercentage(),
                ts: Date.now()
            });
            saveBookmarks(list);
            showQuickToast('★ Page Bookmark ho gaya!');
        }
    }

    window.awraadToggleCurrentPageBookmark = toggleCurrentPageBookmark;
    if (!window.__AW_ADD_BMK_WIRED_V870__) {
        window.__AW_ADD_BMK_WIRED_V870__ = true;
        document.addEventListener('click', function (e) {
            const addBtn = e.target && e.target.closest ? e.target.closest('#addCurrentBookmarkBtn') : null;
            if (!addBtn) return;
            e.preventDefault();
            e.stopPropagation();
            if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
            if (typeof window.awraadCloseShortcutRail === 'function') window.awraadCloseShortcutRail();
            const mm = document.getElementById('main-menu');
            const onHomeRoot = Boolean(mm && (mm.classList.contains('active') || window.getComputedStyle(mm).display !== 'none'));
            if (onHomeRoot) {
                const msg = (typeof window.awT === 'function') ? window.awT('Pehle koi Awraad, Hizb ya Qaseeda page kholein') : 'Pehle koi Awraad, Hizb ya Qaseeda page kholein';
                showQuickToast(msg);
                return;
            }
            toggleCurrentPageBookmark();
        });
    }

    function toggleMalfoozBookmark(malfoozId, arabicNum, plainText) {
        const id = 'malfooz:' + String(malfoozId);
        const list = loadBookmarks();
        const idx = list.findIndex((b) => b.id === id);
        if (idx !== -1) {
            list.splice(idx, 1);
            saveBookmarks(list);
            showQuickToast('Malfooz bookmark hata diya gaya');
        } else {
            list.unshift({
                id,
                type: 'malfooz',
                malfoozId: String(malfoozId),
                title: `مَلْفُوْظَاتِ شَيْخ #${arabicNum || malfoozId}`,
                snippet: String(plainText || '').replace(/\s+/g, ' ').trim().slice(0, 220),
                ts: Date.now()
            });
            saveBookmarks(list);
            showQuickToast('★ Malfooz Bookmark ho gaya!');
        }
    }

    let bookmarksModalBuilt = false;
    function openBookmarksModal() {
        if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
        if (!bookmarksModalBuilt && !document.getElementById('bookmarksModal')) {
            bookmarksModalBuilt = true;
            const I = window.AWRAAD_SVG;
            document.body.insertAdjacentHTML('beforeend', `
                <div id="bookmarksModal" class="ux-modal print-none">
                    <div class="ux-modal-card">
                        <div class="ux-modal-header">
                            <span class="ux-modal-header-title">${I.star}<span>Bookmarks &amp; Favorites</span></span>
                            <button type="button" id="closeBookmarksBtn" class="ux-modal-close" title="Close">&times;</button>
                        </div>
                        <div id="bookmarksModalBody" class="ux-modal-body"></div>
                    </div>
                </div>
            `);
            const modal = document.getElementById('bookmarksModal');
            document.getElementById('closeBookmarksBtn').addEventListener('click', () => modal.classList.remove('show'));
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('show');
            });
        }
        renderBookmarksModalBody();
        const modal = document.getElementById('bookmarksModal');
        if (modal) modal.classList.add('show');
    }

    function renderBookmarksModalBody() {
        const body = document.getElementById('bookmarksModalBody');
        if (!body) return;
        const list = loadBookmarks();
        const I = window.AWRAAD_SVG;

        if (!list.length) {
            body.innerHTML = `
                <div class="bookmark-empty-state">
                    <div style="margin-bottom:8px; color:var(--aw-accent-gold, #D6BA73);">${I.star}</div>
                    Abhi koi Bookmark save nahi hai.<br>
                    Kisi bhi Dua, Hizb, Shajara ya Qaseeda page par Menu ya Hide Bar se <strong>Add to Bookmark</strong> tap karke save kar sakte hain.
                </div>
            `;
            return;
        }

        body.innerHTML = list.map((b, i) => `
            <div class="bookmark-item-card" data-bm-index="${i}">
                <div class="bookmark-item-main" data-bm-open="${i}">
                    <div class="bookmark-item-title" dir="auto">${escapeHtml(b.title)}</div>
                    ${b.snippet ? `<div class="bookmark-item-snippet" dir="rtl">${escapeHtml(b.snippet)}</div>` : ''}
                    <div class="bookmark-item-meta">
                        ${b.type === 'malfooz' ? 'Malfooz-e-Shaykh' : `Saved at ${b.pct || 0}% reading position`}
                    </div>
                </div>
                <button type="button" class="bookmark-delete-btn" data-bm-del="${i}" title="Remove">${I.trashSm}</button>
            </div>
        `).join('');

        body.querySelectorAll('[data-bm-open]').forEach((el) => {
            el.addEventListener('click', () => {
                const idx = parseInt(el.getAttribute('data-bm-open'), 10);
                const item = loadBookmarks()[idx];
                if (!item) return;
                const modal = document.getElementById('bookmarksModal');
                if (modal) modal.classList.remove('show');
                if (item.type === 'page' && item.href) {
                    navigateWithScroll(item.href, item.scrollY || 0);
                }
            });
        });

        body.querySelectorAll('[data-bm-del]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(btn.getAttribute('data-bm-del'), 10);
                const cur = loadBookmarks();
                cur.splice(idx, 1);
                saveBookmarks(cur);
                renderBookmarksModalBody();
            });
        });
    }

    // -----------------------------------------
    // C. OPTIONAL SCROLL BUTTON & HANDS-FREE AUTO-SCROLL (0.1x TO 10x, DEFAULT 1x)
    // -----------------------------------------
    const SCROLL_BTN_KEY = 'app_scroll_btn_enabled';
    const AUTOSCROLL_SPEED_V2_KEY = 'app_autoscroll_speed_v2';
    const SCROLL_SPEED_STEPS = [0.5, 0.75, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10];
    const DEFAULT_SCROLL_SPEED = 1;

    function normalizeScrollSpeed(val) {
        const n = parseFloat(val);
        if (isNaN(n)) return DEFAULT_SCROLL_SPEED;
        let best = SCROLL_SPEED_STEPS[0];
        let bestDiff = Math.abs(n - best);
        for (let i = 1; i < SCROLL_SPEED_STEPS.length; i++) {
            const d = Math.abs(n - SCROLL_SPEED_STEPS[i]);
            if (d < bestDiff) {
                bestDiff = d;
                best = SCROLL_SPEED_STEPS[i];
            }
        }
        return best;
    }

    function isScrollButtonEnabled() {
        return localStorage.getItem(SCROLL_BTN_KEY) !== 'false';
    }

    let autoScrollBarBuilt = false;
    let autoScrollRunning = false;
    let autoScrollPaused = false;
    let autoScrollRaf = null;
    let autoScrollLastTs = 0;
    let autoScrollCarry = 0;
    let autoScrollSpeed = normalizeScrollSpeed(localStorage.getItem(AUTOSCROLL_SPEED_V2_KEY) || String(DEFAULT_SCROLL_SPEED));

    function setScrollSpeed(newSpeed) {
        autoScrollSpeed = normalizeScrollSpeed(newSpeed);
        localStorage.setItem(AUTOSCROLL_SPEED_V2_KEY, String(autoScrollSpeed));
        localStorage.setItem(AUTOSCROLL_SPEED_KEY, String(autoScrollSpeed));
        syncAutoScrollUI();
    }

    function stepScrollSpeed(delta) {
        const idx = SCROLL_SPEED_STEPS.indexOf(autoScrollSpeed);
        const curIdx = idx === -1 ? SCROLL_SPEED_STEPS.indexOf(DEFAULT_SCROLL_SPEED) : idx;
        const nextIdx = Math.min(SCROLL_SPEED_STEPS.length - 1, Math.max(0, curIdx + delta));
        setScrollSpeed(SCROLL_SPEED_STEPS[nextIdx]);
    }

    function syncAutoScrollUI() {
        const enabled = isScrollButtonEnabled();
        const playBtn = document.getElementById('autoScrollPlayPauseBtn');
        const speedSel = document.getElementById('autoScrollSpeedSelect');
        const fabBtn = document.getElementById('fabAutoScrollBtn');
        const bar = document.getElementById('autoScrollBar');
        const I = window.AWRAAD_SVG;

        if (playBtn) {
            playBtn.innerHTML = autoScrollRunning ? I.pause : I.play;
            playBtn.title = autoScrollRunning ? 'Pause' : (autoScrollPaused ? 'Resume' : 'Start');
            playBtn.setAttribute('aria-label', playBtn.title);
        }
        if (speedSel && speedSel.value !== String(autoScrollSpeed)) {
            speedSel.value = String(autoScrollSpeed);
        }
        if (fabBtn) {
            fabBtn.style.display = enabled ? 'inline-flex' : 'none';
            fabBtn.classList.toggle('visible', enabled);
            fabBtn.classList.toggle('fab-active', enabled && autoScrollRunning);
        }
        if (!enabled && bar) {
            bar.classList.remove('show');
        }
    }

    let autoScrollMaxY = 0;
    let autoScrollMaxCheckTs = 0;
    let autoScrollTouchPaused = false;
    let autoScrollTouchWired = false;
    let autoScrollExactY = 0;

    function wireAutoScrollTouchPause() {
        if (autoScrollTouchWired) return;
        autoScrollTouchWired = true;
        window.addEventListener('touchstart', () => { autoScrollTouchPaused = true; }, { passive: true });
        const resumeTouch = () => {
            autoScrollTouchPaused = false;
            autoScrollExactY = window.scrollY || window.pageYOffset || 0;
            autoScrollLastTs = 0;
        };
        window.addEventListener('touchend', resumeTouch, { passive: true });
        window.addEventListener('touchcancel', resumeTouch, { passive: true });
    }

    function refreshAutoScrollMaxY(nowTs) {
        autoScrollMaxY = Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
        cachedMaxScrollY = autoScrollMaxY;
        autoScrollMaxCheckTs = nowTs || performance.now();
    }

    function stopAutoScroll(markPaused) {
        autoScrollRunning = false;
        autoScrollPaused = Boolean(markPaused);
        document.documentElement.removeAttribute('data-aw-scrolling');
        if (autoScrollRaf) {
            cancelAnimationFrame(autoScrollRaf);
            autoScrollRaf = null;
        }
        autoScrollLastTs = 0;
        autoScrollCarry = 0;
        syncAutoScrollUI();
        if (typeof scheduleSyncReadingProgress === 'function') {
            scheduleSyncReadingProgress();
        }
    }
    window.awraadStopAutoScroll = function() { stopAutoScroll(false); };

    function autoScrollStep(ts) {
        if (!autoScrollRunning || !isScrollButtonEnabled()) {
            stopAutoScroll(false);
            return;
        }
        if (!autoScrollLastTs) autoScrollLastTs = ts;
        const dtSec = Math.min(0.05, Math.max(0, (ts - autoScrollLastTs) / 1000));
        autoScrollLastTs = ts;

        if (!autoScrollTouchPaused && dtSec > 0) {
                /* AW_REPEAT_AUTOPAUSE_HOOK_V2_START */
                if (window.__awRepeatPauseStep && window.__awRepeatPauseStep(dtSec)) {
                    autoScrollRaf = requestAnimationFrame(autoScrollStep);
                    return;
                }
                /* AW_REPEAT_AUTOPAUSE_HOOK_V2_END */
            const pxPerSec = 32 * autoScrollSpeed;
            autoScrollExactY += pxPerSec * dtSec;
            const curY = window.scrollY || window.pageYOffset || 0;
            // Re-sync if user scrolled manually via wheel/scrollbar
            if (Math.abs(autoScrollExactY - curY) > 40) {
                autoScrollExactY = curY;
            }
            const targetInt = Math.floor(autoScrollExactY);
            if (targetInt >= curY + 1) {
                if (targetInt >= autoScrollMaxY - 64 || (ts - autoScrollMaxCheckTs) > 3000) {
                    refreshAutoScrollMaxY(ts);
                }
                if (curY >= autoScrollMaxY - 2) {
                    stopAutoScroll(false);
                    showQuickToast('Page mukammal ho gaya');
                    return;
                }
                window.scrollTo({ top: Math.min(targetInt, autoScrollMaxY), left: 0, behavior: 'instant' });
            }
        }
        autoScrollRaf = requestAnimationFrame(autoScrollStep);
    }

    function startAutoScroll() {
        if (!isScrollButtonEnabled()) {
            showQuickToast('Optional Scroll Button OFF hai — Settings mein ON karein');
            return;
        }
        if (autoScrollRunning) return;
        wireAutoScrollTouchPause();
        autoScrollRunning = true;
        autoScrollPaused = false;
        autoScrollLastTs = 0;
        autoScrollCarry = 0;
        autoScrollExactY = window.scrollY || window.pageYOffset || 0;
        refreshAutoScrollMaxY(performance.now());
        document.documentElement.setAttribute('data-aw-scrolling', '1');
        syncAutoScrollUI();
        autoScrollRaf = requestAnimationFrame(autoScrollStep);
    }

    window.awraadSetScrollButtonEnabled = function(enabled) {
        const on = Boolean(enabled);
        localStorage.setItem(SCROLL_BTN_KEY, on ? 'true' : 'false');
        if (!on) stopAutoScroll(false);
        syncAutoScrollUI();
    };

    function openAutoScrollBar(autoStart) {
        if (!isScrollButtonEnabled()) {
            showQuickToast('Optional Scroll Button OFF hai — Settings mein ON karein');
            return;
        }
        if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
        if (!autoScrollBarBuilt && !document.getElementById('autoScrollBar')) {
            autoScrollBarBuilt = true;
            const I = window.AWRAAD_SVG;
            const optsHtml = SCROLL_SPEED_STEPS.map((s) =>
                `<option value="${s}"${s === autoScrollSpeed ? ' selected' : ''}>${s}x</option>`
            ).join('');
            document.body.insertAdjacentHTML('beforeend', `
                <div id="autoScrollBar" class="autoscroll-bar print-none" role="region" aria-label="Auto Scroll Controls">
                    <button type="button" id="autoScrollPlayPauseBtn" class="autoscroll-btn play-primary" title="Start">${I.play}</button>
                    <button type="button" id="autoScrollSlowerBtn" class="autoscroll-btn" title="Slower">&minus;</button>
                    <select id="autoScrollSpeedSelect" class="autoscroll-speed-select" aria-label="Scroll Speed">${optsHtml}</select>
                    <button type="button" id="autoScrollFasterBtn" class="autoscroll-btn" title="Faster">+</button>
                    <button type="button" id="autoScrollCloseBtn" class="autoscroll-btn" title="Close">${I.close}</button>
                </div>
            `);

            document.getElementById('autoScrollPlayPauseBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                if (autoScrollRunning) stopAutoScroll(true);
                else startAutoScroll();
            });
            document.getElementById('autoScrollSlowerBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                stepScrollSpeed(-1);
            });
            document.getElementById('autoScrollFasterBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                stepScrollSpeed(1);
            });
            document.getElementById('autoScrollSpeedSelect').addEventListener('change', (e) => {
                e.stopPropagation();
                setScrollSpeed(e.target.value);
            });
            document.getElementById('autoScrollCloseBtn').addEventListener('click', (e) => {
                e.stopPropagation();
                stopAutoScroll(false);
                const bar = document.getElementById('autoScrollBar');
                if (bar) bar.classList.remove('show');
            });

            window.addEventListener('touchstart', (e) => {
                if (autoScrollRunning && !e.target.closest('#autoScrollBar, #fabAutoScrollBtn, #tasbeehModal, #tasbeehMinimized')) {
                    stopAutoScroll(true);
                }
            }, { passive: true });
        }

        const bar = document.getElementById('autoScrollBar');
        if (bar) bar.classList.add('show');
        syncAutoScrollUI();
        if (autoStart) startAutoScroll();
    }

    // -----------------------------------------
    // D. QUICK SEARCH MODAL
    // -----------------------------------------
    let searchModalBuilt = false;
    let activeSearchFilter = 'all';

    function harvestIndexDirectoryIfOnIndex() {
        const cards = document.querySelectorAll('.nav-card[href], .sub-nav-card[href]');
        if (!cards.length) return;
        const map = {};
        DEFAULT_PAGES_DIRECTORY.forEach((p) => { map[p.href.toLowerCase()] = p; });
        cards.forEach((a) => {
            let href = a.getAttribute('href') || '';
            if (!href || href === '#' || href.startsWith('javascript:')) return;
            if (!href.startsWith('./') && !href.startsWith('#') && !href.startsWith('http')) {
                href = './' + href;
            }
            if (href.startsWith('#')) href = './' + getCurrentFileName() + href;
            const subEl = a.querySelector('.urdu-sub');
            const subTxt = subEl ? (subEl.textContent || '').trim() : '';
            const fullTxt = (a.textContent || '').replace(subTxt, '').replace(/\s+/g, ' ').trim();
            map[href.toLowerCase()] = {
                title: fullTxt || href,
                titleUr: subTxt,
                href: href,
                tag: 'Page'
            };
        });
        try {
            localStorage.setItem(PAGES_DIR_KEY, JSON.stringify(Object.values(map)));
        } catch (e) {}
    }

    function getSearchPagesDirectory() {
        try {
            const cached = JSON.parse(localStorage.getItem(PAGES_DIR_KEY) || 'null');
            if (Array.isArray(cached) && cached.length) return cached;
        } catch (e) {}
        return DEFAULT_PAGES_DIRECTORY;
    }

    function renderSearchResults(rawQuery) {
        const listEl = document.getElementById('quickSearchResults');
        if (!listEl) return;
        const q = normalizeSearchText(rawQuery);
        const results = [];

        if (activeSearchFilter === 'all' || activeSearchFilter === 'pages') {
            const pages = getSearchPagesDirectory();
            pages.forEach((p) => {
                const hay = normalizeSearchText(`${p.title} ${p.titleUr || ''} ${p.tag || ''} ${p.href}`);
                if (!q || hay.includes(q)) {
                    results.push({
                        kind: 'page',
                        title: p.title,
                        subUr: p.titleUr || '',
                        tag: p.tag || 'Page',
                        href: p.href
                    });
                }
            });
        }

        if (q.length >= 2 && (activeSearchFilter === 'all' || activeSearchFilter === 'thispage')) {
            const activeSec = document.querySelector('.hizb-section.active, .index-section.active, .shijra-section.active');
            const scope = activeSec || document;
            const nodes = scope.querySelectorAll('.section-heading, .dua-entry, .malfooz-card, .shijra-table tr');
            let pageHits = 0;
            for (let i = 0; i < nodes.length && pageHits < 10; i++) {
                const el = nodes[i];
                if (el.offsetParent === null) continue;
                const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
                if (!txt || txt.length < 3) continue;
                if (normalizeSearchText(txt).includes(q)) {
                    pageHits++;
                    results.push({
                        kind: 'dom',
                        title: 'Match on this page',
                        subUr: txt.slice(0, 140) + (txt.length > 140 ? '…' : ''),
                        tag: 'This Page',
                        domNode: el
                    });
                }
            }
        }

        if (q.length >= 1 && (activeSearchFilter === 'all' || activeSearchFilter === 'urs')) {
            const ursList = typeof window.awraadGetAllUrsEvents === 'function' ? window.awraadGetAllUrsEvents() : [];
            let ursHits = 0;
            for (let i = 0; i < ursList.length && ursHits < 15; i++) {
                const u = ursList[i];
                const hay = normalizeSearchText(`${u.titleUr || ''} ${u.title || ''} ${u.silsila || ''} ${u.silsilaUr || ''} ${u.silsilaNumber || ''} ${u.location || ''}`);
                if (hay.includes(q)) {
                    ursHits++;
                    const numBadge = u.silsilaNumberAr ? ` • نمبر: ${u.silsilaNumberAr}` : '';
                    results.push({
                        kind: 'urs',
                        title: `${u.silsilaUr || u.silsila || 'Shajara'}${numBadge}`,
                        subUr: u.titleUr || u.title,
                        tag: 'Urs',
                        href: './Shajara_e_Alaviyya.html' + (u.shajaraHash || '#qadriya')
                    });
                }
            }
        }

        if (q.length >= 1 && (activeSearchFilter === 'all' || activeSearchFilter === 'malfooz')) {
            const malfList = Array.isArray(window.AWRAAD_MALFOOZAT_LIST) ? window.AWRAAD_MALFOOZAT_LIST : [];
            const numQuery = q.replace(/^#/, '');
            const isNumOnly = /^\d+$/.test(numQuery);
            let mHits = 0;
            for (let i = 0; i < malfList.length && mHits < 15; i++) {
                const m = malfList[i];
                const plain = String(m.text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                const matched = isNumOnly
                    ? String(m.id) === numQuery
                    : (normalizeSearchText(plain).includes(q) || String(m.id) === numQuery);
                if (matched) {
                    mHits++;
                    results.push({
                        kind: 'malfooz',
                        title: `Malfooz #${m.id}`,
                        subUr: plain.slice(0, 180) + (plain.length > 180 ? '…' : ''),
                        tag: 'Malfooz',
                        malfoozId: m.id,
                        plainText: plain
                    });
                }
            }
        }

        if (!results.length) {
            listEl.innerHTML = `<div class="bookmark-empty-state" dir="auto">${(typeof window.awT === 'function') ? window.awT('Koi result nahi mila. Dua, Hizb, Shaykh ka naam ya Malfooz number (masalan 25) type karein.') : 'Koi result nahi mila. Dua, Hizb, Shaykh ka naam ya Malfooz number (masalan 25) type karein.'}</div>`;
            return;
        }

        listEl.innerHTML = results.slice(0, 35).map((r, idx) => `
            <div class="search-result-item" data-sr-idx="${idx}">
                <div class="search-result-head">
                    <span class="search-result-title">${escapeHtml(r.title)}</span>
                    <span class="search-result-tag">${escapeHtml(r.tag)}</span>
                </div>
                ${r.subUr ? `<div class="search-result-ur" dir="rtl">${escapeHtml(r.subUr)}</div>` : ''}
            </div>
        `).join('');

        const shown = results.slice(0, 35);
        listEl.querySelectorAll('.search-result-item').forEach((el) => {
            el.addEventListener('click', () => {
                const idx = parseInt(el.getAttribute('data-sr-idx'), 10);
                const r = shown[idx];
                if (!r) return;
                const modal = document.getElementById('quickSearchModal');
                if (r.kind === 'dom' && r.domNode) {
                    if (modal) modal.classList.remove('show');
                    r.domNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    r.domNode.classList.remove('search-jump-highlight');
                    void r.domNode.offsetWidth;
                    r.domNode.classList.add('search-jump-highlight');
                } else if (r.kind === 'malfooz') {
                    toggleMalfoozBookmark(r.malfoozId, r.malfoozId, r.plainText);
                } else if (r.href) {
                    if (modal) modal.classList.remove('show');
                    navigateWithScroll(r.href, 0);
                }
            });
        });
    }

    function openQuickSearchModal() {
        if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
        if (typeof window.awraadEnsureUrsLoaded === 'function') window.awraadEnsureUrsLoaded();

        if (!searchModalBuilt && !document.getElementById('quickSearchModal')) {
            searchModalBuilt = true;
            const I = window.AWRAAD_SVG;
            document.body.insertAdjacentHTML('beforeend', `
                <div id="quickSearchModal" class="ux-modal print-none">
                    <div class="ux-modal-card">
                        <div class="ux-modal-header">
                            <span class="ux-modal-header-title">${I.search}<span>Quick Search</span></span>
                            <button type="button" id="closeQuickSearchBtn" class="ux-modal-close" title="Close">&times;</button>
                        </div>
                        <div class="ux-modal-body">
                            <div class="search-input-wrap">
                                ${I.search}
                                <input type="text" id="quickSearchInput" class="search-input-field" placeholder="Search Dua, Hizb, Shaykh, Malfooz #...">
                                <button type="button" id="quickSearchClearBtn" class="search-clear-btn" title="Clear">&times;</button>
                            </div>
                            <div class="search-filter-chips">
                                <button type="button" class="search-chip active" data-sf="all">All</button>
                                <button type="button" class="search-chip" data-sf="pages">Pages &amp; Duas</button>
                                <button type="button" class="search-chip" data-sf="urs">Shajara Urs</button>
                                <button type="button" class="search-chip" data-sf="malfooz">Malfoozat</button>
                                <button type="button" class="search-chip" data-sf="thispage">This Page</button>
                            </div>
                            <div id="quickSearchResults"></div>
                        </div>
                    </div>
                </div>
            `);

            const modal = document.getElementById('quickSearchModal');
            const input = document.getElementById('quickSearchInput');
            const clearBtn = document.getElementById('quickSearchClearBtn');

            document.getElementById('closeQuickSearchBtn').addEventListener('click', () => modal.classList.remove('show'));
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.classList.remove('show');
            });
            input.addEventListener('input', () => renderSearchResults(input.value));
            clearBtn.addEventListener('click', () => {
                input.value = '';
                renderSearchResults('');
                input.focus();
            });
            modal.querySelectorAll('.search-chip').forEach((chip) => {
                chip.addEventListener('click', () => {
                    activeSearchFilter = chip.getAttribute('data-sf') || 'all';
                    modal.querySelectorAll('.search-chip').forEach((c) => c.classList.toggle('active', c === chip));
                    renderSearchResults(input.value);
                });
            });
        }

        const modal = document.getElementById('quickSearchModal');
        const input = document.getElementById('quickSearchInput');
        if (modal) modal.classList.add('show');
        renderSearchResults(input ? input.value : '');
        setTimeout(() => { if (input) input.focus(); }, 120);
    }

    // -----------------------------------------
    // E. PROGRESS BAR + FLOATING SCROLL-TO-TOP / AUTO-SCROLL FABS (ZERO-LAG SCROLL LOOP)
    // -----------------------------------------
    function initReadingChrome() {
        const I = window.AWRAAD_SVG;

        if (!document.getElementById('readingProgressTrack')) {
            document.body.insertAdjacentHTML('afterbegin', `
                <div id="readingProgressTrack" class="reading-progress-track print-none">
                    <div id="readingProgressFill" class="reading-progress-fill"></div>
                </div>
            `);
        }

        if (!document.getElementById('floatingReadingFabs')) {
            document.body.insertAdjacentHTML('beforeend', `
                <div id="floatingReadingFabs" class="floating-reading-fab-group print-none">
                    ${isMainIndexPage() ? '' : `<button type="button" id="fabAutoScrollBtn" class="floating-fab-btn visible" title="Hands-Free Auto-Scroll" aria-label="Auto Scroll">${I.autoscroll}</button>`}
                    <button type="button" id="scrollToTopBtn" class="floating-fab-btn" title="Back to Top" aria-label="Back to Top">${I.up}</button>
                </div>
            `);
        }

        const progressFill = document.getElementById('readingProgressFill');
        const scrollTopBtn = document.getElementById('scrollToTopBtn');
        const fabAutoScroll = document.getElementById('fabAutoScrollBtn');
        const navbar = document.getElementById('injected-app-navbar');

        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => {
                stopAutoScroll();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
        if (fabAutoScroll) {
            fabAutoScroll.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!isScrollButtonEnabled()) return;
                const bar = document.getElementById('autoScrollBar');
                if (bar && bar.classList.contains('show')) {
                    if (autoScrollRunning) stopAutoScroll(true);
                    else startAutoScroll();
                } else {
                    openAutoScrollBar(true);
                }
            });
            syncAutoScrollUI();
        }

        let rafTicking = false;
        let lastTopBtnVisible = false;
        let lastPctRendered = -1;
        let lastAutoProgressSyncTs = 0;

        function onScrollFrame() {
            rafTicking = false;
            const currY = getCurrentScrollY();
            if (cachedMaxScrollY <= 0) {
                cachedMaxScrollY = Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight);
            }
            const pct = cachedMaxScrollY > 20 ? Math.min(100, Math.max(0, (currY / cachedMaxScrollY) * 100)) : 0;
            const roundedPct = Math.round(pct);

            if (progressFill && roundedPct !== lastPctRendered) {
                lastPctRendered = roundedPct;
                progressFill.style.transform = 'scaleX(' + (roundedPct / 100).toFixed(3) + ')';
            }
            const showTop = currY > 360;
            if (scrollTopBtn && showTop !== lastTopBtnVisible) {
                lastTopBtnVisible = showTop;
                scrollTopBtn.classList.toggle('visible', showTop);
            }
            if (!autoScrollRunning && navbar && navbar.classList.contains('navbar-hidden')) {
                navbar.classList.remove('navbar-hidden');
            }

            // During active auto-scroll, skip frequent localStorage/layout progress writes (saved cleanly on stop/pause)
            if (!autoScrollRunning && (!resumeRestoreActive || userInteractedSinceLoad)) {
                scheduleSyncReadingProgress();
            } else if (autoScrollRunning && (!resumeRestoreActive || userInteractedSinceLoad)) {
                const nowTs = performance.now();
                if (nowTs - lastAutoProgressSyncTs > 4500) {
                    lastAutoProgressSyncTs = nowTs;
                    scheduleSyncReadingProgress();
                }
            }
        }

        window.addEventListener('scroll', () => {
            if (!rafTicking) {
                rafTicking = true;
                requestAnimationFrame(onScrollFrame);
            }
        }, { passive: true });
    }

    // -----------------------------------------
    // F. BOOT PART 17 & WIRE ALL CLICK HANDLERS
    // -----------------------------------------
    function bootReadingUXSuite() {
        purgeLegacyContinueStorage();
        harvestSectionRegistryFromIndex();
        harvestIndexDirectoryIfOnIndex();
        invalidateLayoutCaches();

        initReadingChrome();
        tryRestorePendingScroll();
        if (!isMainIndexPage() && !isSubIndexView(true) && !resumeRestoreActive) {
            syncSubSectionReadingProgress(false);
        }
        refreshContinueViews();
        refreshBookmarkIndicators();

        document.querySelectorAll('.malfooz-card').forEach((card, i) => {
            if (card.querySelector('.malfooz-bm-btn')) return;
            const numEl = card.querySelector('.malfooz-num');
            const txtEl = card.querySelector('.malfooz-text');
            if (!txtEl) return;
            const numRaw = numEl ? (numEl.textContent || '').trim() : String(i + 1);
            const numAscii = normalizeSearchText(numRaw).replace(/[^\d]/g, '') || String(i + 1);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'malfooz-bm-btn';
            btn.setAttribute('data-malfooz-bm-id', numAscii);
            btn.setAttribute('data-malfooz-bm-ar', numRaw);
            btn.innerHTML = `${window.AWRAAD_SVG.starSm}<span>Bookmark</span>`;
            txtEl.appendChild(btn);
        });
        refreshBookmarkIndicators();

        window.addEventListener('load', () => {
            invalidateLayoutCaches();
            if (resumeRestoreActive && !userInteractedSinceLoad) {
                applyPendingResumeNow();
            }
        });

        window.addEventListener('resize', () => {
            invalidateLayoutCaches();
        }, { passive: true });

        window.addEventListener('awraad:tajweeddone', () => {
            invalidateLayoutCaches();
            if (resumeRestoreActive && !userInteractedSinceLoad) {
                applyPendingResumeNow();
            }
        });

        // Capture clicks on any Sub-Index Menu card (works for href links and inline JS onclick switchers)
        document.addEventListener('click', (e) => {
            if (isMainIndexPage()) return;
            const cards = getMenuCardsList();
            if (!cards.length) return;
            const clickedCard = cards.find((c) => c === e.target || c.contains(e.target));
            if (clickedCard && isElementVisible(clickedCard)) {
                const idx = cards.indexOf(clickedCard);
                const cHref = clickedCard.getAttribute('href') || '';
                const cOnclick = clickedCard.getAttribute('onclick') || '';
                const cTitle = extractCardTitle(clickedCard);
                const fileNow = normalizeFileName(getCurrentFileName());
                saveLastSubTrigger({
                    file: fileNow,
                    cardHref: cHref,
                    cardOnclick: cOnclick,
                    cardIndex: idx,
                    cardTitle: cTitle,
                    sectionId: (cHref.includes('#') ? cHref.split('#')[1] : '')
                });
                setTimeout(() => {
                    invalidateLayoutCaches();
                    if (!isSubIndexView(true)) {
                        const activeSec = getActiveContentSectionEl();
                        const curTrig = loadLastSubTriggerForCurrentFile();
                        if (activeSec && activeSec.id && curTrig) {
                            curTrig.sectionId = activeSec.id;
                            saveLastSubTrigger(curTrig);
                        }
                        userInteractedSinceLoad = false;
                        refreshBookmarkIndicators();
                        refreshContinueViews();
                    }
                }, 140);
            }
        }, true);

        function onSectionSwitched() {
            setTimeout(() => {
                invalidateLayoutCaches();
                if (!isMainIndexPage() && !isSubIndexView(true) && !resumeRestoreActive) {
                    syncSubSectionReadingProgress(false);
                }
                refreshBookmarkIndicators();
                refreshContinueViews();
            }, 120);
        }

        window.addEventListener('awraad:sectionchange', onSectionSwitched);

        window.addEventListener('hashchange', () => {
            onSectionSwitched();
        });

        window.addEventListener('touchstart', markUserInteraction, { passive: true });
        window.addEventListener('pointerdown', (e) => {
            if (!e.target.closest('#awraadExitToast')) markUserInteraction();
        }, { passive: true });
        window.addEventListener('wheel', markUserInteraction, { passive: true });
        window.addEventListener('keydown', (e) => {
            if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', 'Home', 'End', ' '].includes(e.key)) {
                markUserInteraction();
            }
        }, { passive: true });

        window.addEventListener('touchend', () => {
            if (userInteractedSinceLoad && !isMainIndexPage()) {
                scheduleSyncReadingProgress();
            }
        }, { passive: true });

        document.addEventListener('click', (e) => {
            if (e.target.closest('a[href], button, .nav-btn, .drawer-item')) {
                if (!isMainIndexPage() && !isSubIndexView(false) && (!resumeRestoreActive || userInteractedSinceLoad)) {
                    syncSubSectionReadingProgress(true);
                }
            }
        }, true);

        window.addEventListener('pageshow', (e) => {
            invalidateLayoutCaches();
            if (e.persisted || loadPendingResume()) {
                tryRestorePendingScroll();
            }
            refreshBookmarkIndicators();
            refreshContinueViews();
        });

        window.addEventListener('focus', () => {
            if (isMainIndexPage() || isSubIndexView(true)) {
                refreshContinueViews();
            }
        });

        window.addEventListener('pagehide', () => {
            if (!isMainIndexPage() && !isSubIndexView(false)) {
                syncSubSectionReadingProgress(true);
            }
        });

        window.addEventListener('beforeunload', () => {
            if (!isMainIndexPage() && !isSubIndexView(false)) {
                syncSubSectionReadingProgress(true);
            }
        });

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden' && !isMainIndexPage() && !isSubIndexView(false)) {
                syncSubSectionReadingProgress(true);
            } else if (document.visibilityState === 'visible') {
                refreshBookmarkIndicators();
                refreshContinueViews();
            }
        });

        document.addEventListener('click', (e) => {
            if (e.target.closest('#navBookmarkBtn')) {
                e.preventDefault();
                toggleCurrentPageBookmark();
                return;
            }
            if (e.target.closest('#openBookmarksBtn')) {
                e.preventDefault();
                openBookmarksModal();
                return;
            }
            if (e.target.closest('#navSearchBtn') || e.target.closest('#openQuickSearchDrawerBtn')) {
                e.preventDefault();
                openQuickSearchModal();
                return;
            }
            if (e.target.closest('#openAutoScrollBtn')) {
                e.preventDefault();
                openAutoScrollBar(false);
                return;
            }
            const mBmBtn = e.target.closest('.malfooz-bm-btn[data-malfooz-bm-id]');
            if (mBmBtn) {
                e.preventDefault();
                const mid = mBmBtn.getAttribute('data-malfooz-bm-id');
                const mar = mBmBtn.getAttribute('data-malfooz-bm-ar') || mid;
                const container = mBmBtn.closest('.daily-malfooz-container, .malfooz-card');
                const txtNode = container ? container.querySelector('#dailyMalfoozText, .daily-malfooz-text, .malfooz-text') : null;
                let plain = txtNode ? txtNode.textContent : '';
                plain = plain.replace(/Bookmarked|Bookmark/g, '').trim();
                toggleMalfoozBookmark(mid, mar, plain);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootReadingUXSuite);
    } else {
        bootReadingUXSuite();
    }
})();

// ==========================================
// PART 18: LEFT-TO-RIGHT SWIPE SIDEBAR SHORTCUT ICON RAIL (LAZY + ZERO-LAG)
// ==========================================
(function() {
    let railBuilt = false;
    let railOpen = false;
    let activeFlyoutKey = null;

    function injectRailStylesOnce() {
        if (document.getElementById('awraad-shortcut-rail-styles')) return;
        const st = document.createElement('style');
        st.id = 'awraad-shortcut-rail-styles';
        st.textContent = `
            .shortcut-rail-backdrop {
                position: fixed;
                inset: 0;
                background: rgba(15, 23, 42, 0.22);
                z-index: 9990;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.2s ease;
            }
            .shortcut-rail-backdrop.open {
                opacity: 1;
                pointer-events: auto;
            }
            .shortcut-icon-rail {
                position: fixed;
                left: 0;
                top: 56px;
                max-height: calc(100vh - 70px);
                width: 64px;
                z-index: 9995;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
                padding: 8px 5px;
                background: var(--auto-card-bg, #fdf5e6);
                border: 2px solid var(--auto-border, #F2D384);
                border-left: none;
                border-radius: 0 16px 16px 0;
                box-shadow: 4px 8px 24px rgba(0, 0, 0, 0.22);
                overflow-y: auto;
                overscroll-behavior: contain;
                scrollbar-width: none;
                transform: translateX(-115%);
                transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
                box-sizing: border-box;
                direction: ltr;
            }
            .shortcut-icon-rail::-webkit-scrollbar { display: none; }
            .shortcut-icon-rail.open {
                transform: translateX(0);
            }
            .shortcut-rail-btn {
                position: relative;
                width: 52px;
                min-height: 46px;
                padding: 5px 2px 4px;
                margin: 0;
                border: 1px solid transparent;
                border-radius: 10px;
                background: transparent;
                color: var(--auto-card-text, #1a365d);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 2px;
                text-decoration: none;
                cursor: pointer;
                flex-shrink: 0;
                box-sizing: border-box;
                transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease, transform 0.12s ease;
                -webkit-tap-highlight-color: transparent;
            }
            .shortcut-rail-btn .svg-ic {
                width: 20px;
                height: 20px;
                stroke: currentColor;
                fill: none;
                stroke-width: 2;
                stroke-linecap: round;
                stroke-linejoin: round;
            }
            .shortcut-rail-lbl {
                font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
                font-size: 9px;
                font-weight: 700;
                line-height: 1.1;
                letter-spacing: 0.1px;
                max-width: 50px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                color: inherit;
            }
            .shortcut-rail-btn:active,
            .shortcut-rail-btn.active {
                background: #1a365d;
                color: #fdf5e6;
                border-color: #F2D384;
            }
            .shortcut-rail-sep {
                width: 34px;
                height: 1px;
                background: rgba(242, 211, 132, 0.45);
                margin: 2px 0;
                flex-shrink: 0;
            }
            .shortcut-rail-sub-dot {
                position: absolute;
                right: 4px;
                top: 5px;
                font-size: 8px;
                line-height: 1;
                color: #F2D384;
                font-weight: 900;
            }
            .shortcut-rail-btn.active .shortcut-rail-sub-dot {
                color: #F2D384;
            }
            .shortcut-rail-badge {
                position: absolute;
                right: 3px;
                top: 2px;
                min-width: 15px;
                height: 15px;
                padding: 0 3px;
                border-radius: 999px;
                background: #F2D384;
                color: #111111;
                font-family: system-ui, -apple-system, sans-serif;
                font-size: 9px;
                font-weight: 800;
                line-height: 15px;
                text-align: center;
                display: none;
                box-sizing: border-box;
            }
            .shortcut-rail-badge.has-count { display: inline-block; }

            .shortcut-flyout-card {
                position: fixed;
                left: 72px;
                top: 110px;
                z-index: 9998;
                width: fit-content;
                min-width: 185px;
                max-width: calc(100vw - 84px);
                background: var(--auto-card-bg, #fdf5e6);
                border: 2px solid var(--auto-border, #F2D384);
                border-radius: 12px;
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
                padding: 8px;
                display: none;
                flex-direction: column;
                gap: 4px;
                direction: ltr;
                box-sizing: border-box;
                animation: awraadFlyoutIn 0.16s ease-out;
            }
            .shortcut-flyout-card.open { display: flex; }
            @keyframes awraadFlyoutIn {
                from { opacity: 0; transform: translateX(-8px) scale(0.97); }
                to { opacity: 1; transform: translateX(0) scale(1); }
            }
            .shortcut-flyout-title {
                font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
                font-size: 11px;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.45px;
                color: #F2D384;
                padding: 4px 8px 6px;
                border-bottom: 1px solid rgba(242, 211, 132, 0.4);
                margin-bottom: 2px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
            }
            .shortcut-flyout-link {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                padding: 8px 10px;
                border-radius: 8px;
                text-decoration: none;
                font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
                font-size: 13px;
                font-weight: 600;
                color: var(--auto-card-text, #1a365d);
                background: rgba(242, 211, 132, 0.08);
                border: 1px solid transparent;
                transition: background-color 0.14s ease, color 0.14s ease;
            }
            .shortcut-flyout-link:active,
            .shortcut-flyout-link:hover {
                background: #1a365d;
                color: #ffffff;
                border-color: #F2D384;
            }

            /* Dark mode & Custom Dark Background overrides */
            body.dark-mode .shortcut-icon-rail,
            body.custom-bg-dark .shortcut-icon-rail,
            body.dark-mode .shortcut-flyout-card,
            body.custom-bg-dark .shortcut-flyout-card {
                background: var(--auto-card-bg, #1f242d);
                border-color: var(--auto-border, #F2D384);
                box-shadow: 4px 10px 28px rgba(0, 0, 0, 0.52);
            }
            body.dark-mode .shortcut-rail-btn,
            body.custom-bg-dark .shortcut-rail-btn {
                color: var(--auto-card-text, #f5f6fa);
            }
            body.dark-mode .shortcut-rail-btn:active,
            body.dark-mode .shortcut-rail-btn.active,
            body.custom-bg-dark .shortcut-rail-btn:active,
            body.custom-bg-dark .shortcut-rail-btn.active {
                background: #F2D384;
                color: #111111;
                border-color: #F2D384;
            }
            body.dark-mode .shortcut-flyout-title,
            body.custom-bg-dark .shortcut-flyout-title {
                color: #F2D384;
            }
            body.dark-mode .shortcut-flyout-link,
            body.custom-bg-dark .shortcut-flyout-link {
                color: var(--auto-card-text, #f5f6fa);
                background: rgba(255, 255, 255, 0.06);
            }
            body.dark-mode .shortcut-flyout-link:active,
            body.dark-mode .shortcut-flyout-link:hover,
            body.custom-bg-dark .shortcut-flyout-link:active,
            body.custom-bg-dark .shortcut-flyout-link:hover {
                background: #F2D384;
                color: #111111;
            }
            @media print {
                .shortcut-rail-backdrop,
                .shortcut-icon-rail,
                .shortcut-flyout-card {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(st);
    }

    /* AW_HIDEBAR_CUSTOM_V869_GROUPS */
    function getSubmenuGroups() {
        const pathLower = window.location.pathname.toLowerCase();
        const isShajara = pathLower.endsWith('shajara_e_alaviyya.html');
        const shajaraBase = isShajara ? '' : './Shajara_e_Alaviyya.html';
        const isUsboo = pathLower.endsWith('usboo_e_shareef.html');
        const usbooBase = isUsboo ? '' : './Usboo_e_Shareef.html';
        return {
            dalail: {
                title: 'Dalail-ul-Khairat',
                items: [
                    { label: 'Daily Awraad', href: './Daily.html' },
                    { label: 'Dua e Iftitah', href: './Dua_Iftitah.html' },
                    { label: 'Dua e Bada Dalail', href: './Dua_Bada_Dalail-ul-Khairaat.html' },
                    { label: 'Tareeqa e Faatiha', href: './Tareeqa_Faatiha.html' },
                    { label: 'Asma ul Husna', href: './Asma_ul_Husna.html' },
                    { label: 'Asma un Nabi ﷺ', href: './Asma_Un_Nabi.html' },
                    { label: 'Hizb 1 — Monday', href: './Monday_Hizb1.html' },
                    { label: 'Hizb 2 — Tuesday', href: './Tuesday_Hizb_Locked.html' },
                    { label: 'Hizb 3 — Wednesday', href: './Wednesday_Hizb_Locked.html' },
                    { label: 'Hizb 4 — Thursday', href: './Thursday_Hizb_Locked.html' },
                    { label: 'Hizb 5 — Friday', href: './Friday_Hizb_Locked.html' },
                    { label: 'Hizb 6 — Saturday', href: './Saturday_Hizb_Locked.html' },
                    { label: 'Hizb 7 — Sunday', href: './Sunday_Hizb_Locked.html' },
                    { label: 'Hizb 8 — Monday', href: './Monday_Hizb8.html' },
                    { label: 'Dua e Aqeeb Alaviya', href: './Dua_Yuqrau_Aqeeb_Alaviyya.html' }
                ]
            },
            usboo: {
                title: 'Usboo-e-Shareef',
                items: [
                    { label: 'Sunday — Yaum ul Ahad', href: usbooBase + '#day-sunday' },
                    { label: 'Monday — Yaum ul Isnain', href: usbooBase + '#day-monday' },
                    { label: 'Tuesday — Yaum us Sulasa', href: usbooBase + '#day-tuesday' },
                    { label: 'Wednesday — Yaum ul Arbia', href: usbooBase + '#day-wednesday' },
                    { label: 'Thursday — Yaum ul Khamees', href: usbooBase + '#day-thursday' },
                    { label: 'Friday — Yaum ul Jumuah', href: usbooBase + '#day-friday' },
                    { label: 'Saturday — Yaum us Sabt', href: usbooBase + '#day-saturday' }
                ]
            },
            shajara: {
                title: 'Shajara-e-Shareef',
                items: [
                    { label: 'Silsila e Qadriya', href: shajaraBase + '#qadriya' },
                    { label: 'Silsila e Chishtiya', href: shajaraBase + '#chishtiyya' },
                    { label: 'Silsila e Akbariya', href: shajaraBase + '#akbariya' },
                    { label: 'Asnad e Dalail-ul-Khairat', href: shajaraBase + '#asnaad' }
                ]
            },
            /* AW_HIDEBAR_QASEEDA_V884_GROUP */
            qaseeda: {
                title: 'Qaseeda Shareef',
                items: [
                    { label: 'Qaseeda-e-Burda Shareef', href: './Qaseeda_e_Burda.html' },
                    { label: 'Qaseeda-e-Ghousia Shareef', href: './Qaseeda_e_Ghousia.html' }
                ]
            }
        };
    }

    function closeFlyout() {
        activeFlyoutKey = null;
        const flyout = document.getElementById('awraadShortcutFlyout');
        if (flyout) flyout.classList.remove('open');
        document.querySelectorAll('#awraadShortcutRail .shortcut-rail-btn.active').forEach((b) => b.classList.remove('active'));
    }

    function closeShortcutRail() {
        railOpen = false;
        closeFlyout();
        const rail = document.getElementById('awraadShortcutRail');
        const backdrop = document.getElementById('awraadShortcutBackdrop');
        if (rail) rail.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
    }

    function openFlyoutFor(groupKey, anchorBtn) {
        const groups = getSubmenuGroups();
        const grp = groups[groupKey];
        const flyout = document.getElementById('awraadShortcutFlyout');
        if (!grp || !flyout) return;

        if (activeFlyoutKey === groupKey && flyout.classList.contains('open')) {
            closeFlyout();
            return;
        }

        closeFlyout();
        activeFlyoutKey = groupKey;
        if (anchorBtn) anchorBtn.classList.add('active');

        flyout.innerHTML =
            `<div class="shortcut-flyout-title"><span>${grp.title}</span></div>` +
            grp.items.map((it) =>
                `<a href="${it.href}" class="shortcut-flyout-link"><span>${it.label}</span><span style="opacity:0.65;">›</span></a>`
            ).join('');

        const navEl = document.getElementById('injected-app-navbar');
        const navBottom = navEl ? Math.max(54, Math.ceil(navEl.getBoundingClientRect().bottom)) : 58;
        const dockEl = document.querySelector('.awraad-bottom-dock');
        const dockH = (dockEl && dockEl.offsetHeight > 0) ? Math.ceil(dockEl.getBoundingClientRect().height) : 74;
        const minTop = navBottom + 6;
        const availH = Math.max(180, window.innerHeight - minTop - dockH - 12);

        flyout.style.maxHeight = availH + 'px';
        flyout.scrollTop = 0;
        flyout.classList.add('open');

        // Position flyout cleanly beside the selected icon button (clamped between Top Navbar & Bottom Dockbar)
        requestAnimationFrame(() => {
            const btnRect = anchorBtn ? anchorBtn.getBoundingClientRect() : { top: minTop };
            const flyH = Math.min(flyout.offsetHeight || 190, availH);
            const maxTop = Math.max(minTop, window.innerHeight - dockH - flyH - 10);
            const targetTop = Math.min(maxTop, Math.max(minTop, btnRect.top - 8));
            flyout.style.top = targetTop + 'px';
        });
    }

    function triggerSidebarButton(btnId) {
        closeShortcutRail();
        const targetBtn = document.getElementById(btnId);
        if (targetBtn) {
            targetBtn.click();
        }
    }

    function syncRailBookmarkBadge() {
        if (typeof window.awraadRefreshBookmarkBadge === 'function') {
            window.awraadRefreshBookmarkBadge();
        }
        const srcBadge = document.getElementById('drawerBookmarkCount');
        const railBadge = document.getElementById('railBookmarkBadge');
        if (!railBadge) return;
        const countNum = srcBadge ? (parseInt(srcBadge.textContent, 10) || 0) : 0;
        if (countNum > 0) {
            railBadge.textContent = countNum > 99 ? '99+' : String(countNum);
            railBadge.classList.add('has-count');
        } else {
            railBadge.textContent = '';
            railBadge.classList.remove('has-count');
        }
    }

    /* AW_HIDEBAR_CUSTOM_V869_RAIL */
    function buildShortcutRailOnce() {
        if (railBuilt && document.getElementById('awraadShortcutRail')) return;
        railBuilt = true;
        injectRailStylesOnce();

        const pathLower = window.location.pathname.toLowerCase();
        const isIndex = pathLower.endsWith('index.html') || pathLower.endsWith('/') || pathLower === '';
        const indexPath = isIndex ? '#main-menu' : './index.html#main-menu';
        const isBashair = pathLower.endsWith('bashair_ul_khairaat.html');
        const bashairHref = isBashair ? '#bashair-salaat' : './Bashair_ul_Khairaat.html#bashair-salaat';
        const I = window.AWRAAD_SVG;
        const bashairSvg = '<svg class="svg-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 0 2 22V6.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5A2.5 2.5 0 0 1 22 22V6.5z"/></svg>';
        const qaseedaSvg = '<svg class="svg-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>';

        const html = `
            <div id="awraadShortcutBackdrop" class="shortcut-rail-backdrop print-none"></div>
            <nav id="awraadShortcutRail" class="shortcut-icon-rail print-none" dir="ltr" aria-label="Quick Sidebar Shortcuts">
                <a href="${indexPath}" class="shortcut-rail-btn" data-rail-nav="home" title="Home" aria-label="Home">
                    ${I.home}<span class="shortcut-rail-lbl">Home</span>
                </a>
                <button type="button" id="railAddBookmarkBtn" class="shortcut-rail-btn" data-rail-trigger="addCurrentBookmarkBtn" title="Add to Bookmark" aria-label="Add to Bookmark">
                    ${I.bookmarkPlus}<span class="shortcut-rail-lbl">Bookmark</span>
                </button>
                <button type="button" class="shortcut-rail-btn" data-rail-trigger="openBookmarksBtn" title="Bookmarks & Favorites" aria-label="Bookmarks">
                    ${I.star}<span id="railBookmarkBadge" class="shortcut-rail-badge"></span><span class="shortcut-rail-lbl">Saved</span>
                </button>
                <div class="shortcut-rail-sep"></div>
                <button type="button" class="shortcut-rail-btn" data-rail-flyout="dalail" title="Dalail-ul-Khairat" aria-label="Dalail-ul-Khairat">
                    <span class="shortcut-rail-sub-dot">▸</span>${I.book}<span class="shortcut-rail-lbl">Dalail</span>
                </button>
                <a href="${bashairHref}" class="shortcut-rail-btn" data-rail-nav="bashair" title="Bashair-ul-Khairat" aria-label="Bashair-ul-Khairat">
                    ${bashairSvg}<span class="shortcut-rail-lbl">Bashair</span>
                </a>
                <button type="button" class="shortcut-rail-btn" data-rail-flyout="usboo" title="Usboo-e-Shareef" aria-label="Usboo-e-Shareef">
                    <span class="shortcut-rail-sub-dot">▸</span>${I.calendar}<span class="shortcut-rail-lbl">Usboo</span>
                </button>
                <button type="button" class="shortcut-rail-btn" data-rail-flyout="shajara" title="Shajara-e-Shareef" aria-label="Shajara-e-Shareef">
                    <span class="shortcut-rail-sub-dot">▸</span>${I.scroll}<span class="shortcut-rail-lbl">Shajara</span>
                </button>
                <button type="button" class="shortcut-rail-btn" data-rail-flyout="qaseeda" title="Qaseeda Shareef" aria-label="Qaseeda Shareef">
                    <span class="shortcut-rail-sub-dot">▸</span>${qaseedaSvg}<span class="shortcut-rail-lbl">Qaseeda</span>
                </button>
                <div class="shortcut-rail-sep"></div>
                <button type="button" class="shortcut-rail-btn" data-rail-trigger="openAutoScrollBtn" title="Auto-Scroll Reading" aria-label="Auto-Scroll">
                    ${I.autoscroll}<span class="shortcut-rail-lbl">Scroll</span>
                </button>
            </nav>
            <div id="awraadShortcutFlyout" class="shortcut-flyout-card print-none" dir="ltr" role="menu"></div>
        `;
        document.body.insertAdjacentHTML('beforeend', html);

        const backdrop = document.getElementById('awraadShortcutBackdrop');
        const rail = document.getElementById('awraadShortcutRail');
        const flyout = document.getElementById('awraadShortcutFlyout');

        if (backdrop) {
            backdrop.addEventListener('click', closeShortcutRail);
        }

        if (rail) {
            rail.addEventListener('click', (e) => {
                const fullBtn = e.target.closest('[data-rail-full-drawer]');
                if (fullBtn) {
                    e.preventDefault();
                    closeShortcutRail();
                    if (typeof window.awraadOpenDrawer === 'function') window.awraadOpenDrawer();
                    return;
                }

                const flyBtn = e.target.closest('[data-rail-flyout]');
                if (flyBtn) {
                    e.preventDefault();
                    openFlyoutFor(flyBtn.getAttribute('data-rail-flyout'), flyBtn);
                    return;
                }

                const trigBtn = e.target.closest('[data-rail-trigger]');
                if (trigBtn) {
                    e.preventDefault();
                    triggerSidebarButton(trigBtn.getAttribute('data-rail-trigger'));
                    return;
                }

                const navLink = e.target.closest('a[data-rail-nav]');
                if (navLink) {
                    try {
                        if (typeof window.awraadFlushReadingProgress === 'function') {
                            window.awraadFlushReadingProgress();
                        }
                    } catch (err) {}
                    closeShortcutRail();
                }
            });
        }

        if (flyout) {
            flyout.addEventListener('click', (e) => {
                const link = e.target.closest('a.shortcut-flyout-link');
                if (link) {
                    try {
                        if (typeof window.awraadFlushReadingProgress === 'function') {
                            window.awraadFlushReadingProgress();
                        }
                    } catch (err) {}
                    closeShortcutRail();
                }
            });
        }
    }

    function openShortcutRail() {
        buildShortcutRailOnce();
        syncRailBookmarkBadge();
        const rail = document.getElementById('awraadShortcutRail');
        const backdrop = document.getElementById('awraadShortcutBackdrop');
        if (!rail || !backdrop) return;
        const navEl = document.getElementById('injected-app-navbar');
        const navBottom = navEl ? Math.max(48, Math.round(navEl.getBoundingClientRect().bottom)) : 54;
        rail.style.top = (navBottom + 4) + 'px';
        const dockEl = document.querySelector('.awraad-bottom-dock');
        const dockH = (dockEl && dockEl.offsetHeight > 0) ? Math.ceil(dockEl.getBoundingClientRect().height) : 74;
        rail.style.maxHeight = `calc(100vh - ${navBottom + dockH + 16}px)`;

        railOpen = true;
        backdrop.classList.add('open');
        // Force a frame so first-time lazy DOM creation animates smoothly from left
        requestAnimationFrame(() => {
            rail.classList.add('open');
        });
    }

    window.awraadOpenShortcutRail = openShortcutRail;
    window.awraadCloseShortcutRail = closeShortcutRail;

    function isAnyBlockingOverlayOpen() {
        if (document.getElementById('awraadSplashScreen')) return true;
        const sideDrawer = document.getElementById('awraadSideDrawer');
        if (sideDrawer && sideDrawer.classList.contains('open')) return true;
        return Boolean(document.querySelector(
            '#navWarningModal.show, #resetAllConfirmModal.show, .hijri-stepper-modal.show, ' +
            '.pt-submodal.show, .palette-modal.show, #quickSearchModal.show, #bookmarksModal.show, ' +
            '.settings-modal.show, .events-modal.show, .prayer-modal.show, #tasbeehModal.show:not(.tasbeeh-compact)'
        ));
    }

    function isExcludedSwipeStartTarget(target) {
        if (!target || target.nodeType !== 1) return false;
        if (target.closest('input, textarea, select, [contenteditable="true"], #tasbeehModal, #tasbeehMinimized, #autoScrollBar, #injected-app-navbar')) {
            return true;
        }
        const tblWrap = target.closest('.table-scroll-wrap');
        if (tblWrap && tblWrap.scrollWidth > tblWrap.clientWidth + 8) {
            return true;
        }
        return false;
    }

    function initLeftToRightSwipeListener() {
        let startX = 0;
        let startY = 0;
        let startTime = 0;
        let tracking = false;
        let multiTouch = false;

        window.addEventListener('touchstart', (e) => {
            if (!e.touches || e.touches.length !== 1) {
                multiTouch = true;
                tracking = false;
                return;
            }
            multiTouch = false;
            const t = e.touches[0];

            // When rail is already open, allow right-to-left swipe anywhere to dismiss it
            if (railOpen) {
                startX = t.clientX;
                startY = t.clientY;
                startTime = Date.now();
                tracking = true;
                return;
            }

            if (isAnyBlockingOverlayOpen() || isExcludedSwipeStartTarget(e.target)) {
                tracking = false;
                return;
            }

            startX = t.clientX;
            startY = t.clientY;
            startTime = Date.now();
            tracking = true;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 1) {
                multiTouch = true;
                tracking = false;
            }
        }, { passive: true });

        window.addEventListener('touchend', (e) => {
            if (!tracking || multiTouch || !e.changedTouches || !e.changedTouches.length) {
                tracking = false;
                return;
            }
            tracking = false;

            const elapsed = Date.now() - startTime;
            if (elapsed > 650) return;

            const t = e.changedTouches[0];
            const dx = t.clientX - startX;
            const dy = Math.abs(t.clientY - startY);

            if (railOpen) {
                // Right-to-Left swipe closes the shortcut rail smoothly
                if (dx <= -42 && Math.abs(dx) > dy * 1.35) {
                    closeShortcutRail();
                }
                return;
            }

            // Left-to-Right horizontal swipe opens the Sidebar Shortcut Icon Rail
            if (dx >= 58 && dy < 56 && dx > dy * 1.45) {
                openShortcutRail();
            }
        }, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLeftToRightSwipeListener);
    } else {
        initLeftToRightSwipeListener();
    }
})();

// ==========================================
// PART 19: LIGHTWEIGHT GOOGLE ANALYTICS (ANDROID APK + iPHONE PWA)
// ==========================================
(function() {
    const GA_MEASUREMENT_ID = "G-D26FJ05YQZ";
    const IGNORE_KEY = "awraad_admin_ignore";
    if (!GA_MEASUREMENT_ID || !GA_MEASUREMENT_ID.startsWith("G-")) return;

    function isNativeCapacitorApp() {
        try {
            return Boolean(
                window.Capacitor &&
                typeof window.Capacitor.isNativePlatform === "function" &&
                window.Capacitor.isNativePlatform()
            );
        } catch (e) {
            return false;
        }
    }

    function checkAdminOptFlag() {
        try {
            const href = String(window.location && window.location.href || "");
            const explicitDisable = /[?#&]admin_optout=0(?:&|#|$)/i.test(href);
            const explicitEnable = /[?#&]admin_optout=1(?:&|#|$)/i.test(href);

            if (explicitDisable) {
                localStorage.removeItem(IGNORE_KEY);
                if (window.name === "AWR_ADMIN_IGNORE") window.name = "";
                return false;
            }

            if (explicitEnable || isNativeCapacitorApp()) {
                localStorage.setItem(IGNORE_KEY, "1");
                window.name = "AWR_ADMIN_IGNORE";
            }

            return localStorage.getItem(IGNORE_KEY) === "1" || window.name === "AWR_ADMIN_IGNORE";
        } catch (e) {
            return window.name === "AWR_ADMIN_IGNORE" || isNativeCapacitorApp();
        }
    }

    function initAwraadAnalytics() {
        try {
            if (checkAdminOptFlag()) return;
            if (typeof navigator !== "undefined" && navigator.onLine === false) return;
            if (window.__awraadGaLoaded) return;
            window.__awraadGaLoaded = true;

            const isStandalonePwa = Boolean((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true);
            const appMode = isNativeCapacitorApp() ? "android_apk" : (isStandalonePwa ? "iphone_or_pwa" : "web_browser");

            window.dataLayer = window.dataLayer || [];
            function gtag(){ window.dataLayer.push(arguments); }
            window.gtag = gtag;

            gtag("js", new Date());
            gtag("config", GA_MEASUREMENT_ID, {
                app_mode: appMode,
                anonymize_ip: true
            });

            const s = document.createElement("script");
            s.async = true;
            s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
            (document.head || document.body).appendChild(s);
        } catch (e) {}
    }

    if (document.readyState === "complete") {
        setTimeout(initAwraadAnalytics, 1500);
    } else {
        window.addEventListener("load", function() {
            setTimeout(initAwraadAnalytics, 1500);
        });
    }
})();
// ==========================================
// PART 20: UNIFIED MOBILE MAIN-SCREEN SCROLL LOCK ENGINE (TASBEEH EXEMPT)
// ==========================================
(function() {
    let isLocked = false;
    let lockedScrollY = 0;
    let touchStartY = 0;

    // Pop-ups & Menus that MUST lock Main Screen scrolling (Tasbeeh is strictly EXEMPT)
    const LOCK_TARGETS = [
        '#awraadSideDrawer.open',
        '#awraadShortcutRail.open',
        '#eventsModal.show',
        '#prayerTimesModal.show',
        '#settingsModal.show',
        '.pt-submodal.show',
        '.palette-modal.show',
        '.hijri-stepper-modal.show',
        '#resetAllConfirmModal.show',
        '#bookmarksModal.show',
        '#quickSearchModal.show',
        '#navWarningModal.show'
    ];

    // Inner containers allowed to scroll smoothly while Main Screen is locked
    const SCROLLABLE_INNER_SELECTOR =
        '#awraadSideDrawer .drawer-body, ' +
        '#awraadShortcutRail, ' +
        '#eventsModal .events-body, ' +
        '#prayerTimesModal .prayer-card, ' +
        '#settingsModal .settings-body, ' +
        '#settingsModal .settings-card, ' +
        '.pt-submodal .pt-checklist, ' +
        '.palette-modal .palette-shades, ' +
        '.palette-modal .palette-primaries, ' +
        '#awDockAwraadModal .aw-dock-popup-body, ' +
        '.ux-modal .ux-modal-body';

    function shouldLockMainScreen() {
        for (let i = 0; i < LOCK_TARGETS.length; i++) {
            if (document.querySelector(LOCK_TARGETS[i])) return true;
        }
        return false;
    }

    /* AW_DYNAMIC_TOUCHLOCK_V1 */
    let lockTouchAttached = false;
    function onLockedTouchStart(e) {
        if (e.touches && e.touches.length === 1) {
            touchStartY = e.touches[0].clientY;
        }
    }
    function onLockedTouchMove(e) {
        if (!isLocked) return;
        if (!e.touches || e.touches.length !== 1) return;
        const tgt = e.target;
        if (tgt && tgt.closest && tgt.closest('#tasbeehModal, #tasbeehMinimized')) return;
        const scrollBox = tgt && tgt.closest ? tgt.closest(SCROLLABLE_INNER_SELECTOR) : null;
        if (!scrollBox) {
            if (e.cancelable) e.preventDefault();
            return;
        }
        const maxScroll = scrollBox.scrollHeight - scrollBox.clientHeight;
        if (maxScroll <= 1) {
            if (e.cancelable) e.preventDefault();
            return;
        }
        const dy = e.touches[0].clientY - touchStartY;
        const atTop = scrollBox.scrollTop <= 0;
        const atBottom = scrollBox.scrollTop >= maxScroll - 1;
        if ((atTop && dy > 0) || (atBottom && dy < 0)) {
            if (e.cancelable) e.preventDefault();
        }
    }
    function attachLockedTouchListeners() {
        if (lockTouchAttached) return;
        lockTouchAttached = true;
        document.addEventListener('touchstart', onLockedTouchStart, { passive: true, capture: true });
        document.addEventListener('touchmove', onLockedTouchMove, { passive: false, capture: true });
    }
    function detachLockedTouchListeners() {
        if (!lockTouchAttached) return;
        lockTouchAttached = false;
        document.removeEventListener('touchstart', onLockedTouchStart, { capture: true });
        document.removeEventListener('touchmove', onLockedTouchMove, { capture: true });
    }
    function applyLock() {
        if (isLocked) return;
        lockedScrollY = Math.max(0, Math.round(window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0));
        isLocked = true;
        document.documentElement.classList.add('awraad-menu-scroll-lock');
        document.body.classList.add('awraad-menu-scroll-lock');
        document.body.style.top = (-lockedScrollY) + 'px';
        attachLockedTouchListeners();
    }
    function releaseLock() {
        if (!isLocked) return;
        isLocked = false;
        detachLockedTouchListeners();
        document.documentElement.classList.remove('awraad-menu-scroll-lock');
        document.body.classList.remove('awraad-menu-scroll-lock');
        document.body.style.top = '';
        window.scrollTo(0, lockedScrollY);
    }
    function syncScrollLock() {
        if (shouldLockMainScreen()) applyLock();
        else releaseLock();
    }
    window.awraadSyncScrollLock = syncScrollLock;
    let lockSyncRaf = 0;
    const LOCK_WATCH_ID_RE = /^(awraadSideDrawer|awraadShortcutRail|eventsModal|prayerTimesModal|settingsModal|resetAllConfirmModal|bookmarksModal|quickSearchModal|navWarningModal|awDockAwraadModal)$/;
    const LOCK_WATCH_CLS_RE = /\b(pt-submodal|palette-modal|hijri-stepper-modal)\b/;
    function scheduleSyncScrollLock() {
        if (lockSyncRaf) return;
        lockSyncRaf = requestAnimationFrame(() => {
            lockSyncRaf = 0;
            syncScrollLock();
        });
    }
    function bootUnifiedMobileState() {
        const aotOn = localStorage.getItem('app_tasbeeh_always_on_top') === 'true';
        document.body.classList.toggle('awraad-aot-enabled', aotOn);
        syncScrollLock();
        if (typeof MutationObserver !== 'undefined') {
            const mo = new MutationObserver((mutations) => {
                for (let i = 0; i < mutations.length; i++) {
                    const t = mutations[i].target;
                    if (!t || t.nodeType !== 1) continue;
                    if ((t.id && LOCK_WATCH_ID_RE.test(t.id)) || (typeof t.className === 'string' && LOCK_WATCH_CLS_RE.test(t.className))) {
                        scheduleSyncScrollLock();
                        return;
                    }
                }
            });
            mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootUnifiedMobileState);
    } else {
        bootUnifiedMobileState();
    }
})();

/* === AW_SMART_TAJWEED_AND_DYNAMIC_EXPLAIN_START === */
(function(){
  try {
    function applyTajweedState(enabled) {
      try {
        localStorage.setItem('app_tajweed_colors', enabled ? 'true' : 'false');
        document.documentElement.classList.toggle('tajweed-colors-off', !enabled);
        if (document.body) document.body.classList.toggle('tajweed-colors-off', !enabled);
        var cb = document.getElementById('tajweedColorsToggle') || document.querySelector('input[data-setting="tajweed"], input[id*="tajweed" i]');
        if (cb && cb.type === 'checkbox') cb.checked = !!enabled;
      } catch(e){}
    }

    // Intercept app_custom_bg changes so Modern UI -> Tajweed OFF, Custom BG -> Tajweed ON
    if (!window.__awSmartTjHooked && window.Storage && Storage.prototype) {
      window.__awSmartTjHooked = true;
      var origSet = Storage.prototype.setItem;
      var origRem = Storage.prototype.removeItem;
      Storage.prototype.setItem = function(k, v) {
        var r = origSet.apply(this, arguments);
        if (this === window.localStorage && k === 'app_custom_bg' && v) {
          applyTajweedState(true);
        }
        return r;
      };
      Storage.prototype.removeItem = function(k) {
        var r = origRem.apply(this, arguments);
        if (this === window.localStorage && k === 'app_custom_bg') {
          applyTajweedState(false);
        }
        return r;
      };
    }

    // Dynamic Tajweed Color & Name Sync (runs ONLY on Tajweed_Explanation & Bashair_ul_Khairaat)
    function rgbToNames(rgbStr) {
      var m = (rgbStr || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      if (!m) return { en: 'Theme Color', ur: 'موجودہ رنگ' };
      var r = +m[1], g = +m[2], b = +m[3];
      var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
      var l = (max + min) / 510;
      if (d < 22) {
        if (l < 0.25) return { en: 'Black', ur: 'سیاہ' };
        if (l > 0.82) return { en: 'White', ur: 'سفید' };
        return { en: 'Gray', ur: 'سرمئی' };
      }
      var h = 0;
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;

      if (h < 15 || h >= 345) return l > 0.62 ? { en: 'Pink', ur: 'گلابی' } : { en: 'Red', ur: 'سرخ' };
      if (h < 42) return l < 0.42 ? { en: 'Brown', ur: 'بھورا' } : { en: 'Orange', ur: 'نارنجی' };
      if (h < 68) return { en: 'Gold', ur: 'سنہری' };
      if (h < 165) return { en: 'Green', ur: 'سبز' };
      if (h < 198) return { en: 'Teal', ur: 'فیروزی' };
      if (h < 258) return { en: 'Blue', ur: 'نیلا' };
      if (h < 305) return { en: 'Purple', ur: 'جامنی' };
      return { en: 'Pink', ur: 'گلابی' };
    }

    function probeLiveTajweedColors() {
      var classes = [
        'tajweed-madd-lazim', 'tajweed-madd-muttasil', 'tajweed-madd-munfasil',
        'tajweed-madd-sila-qasirah', 'tajweed-madd', 'tajweed-ikhfa',
        'tajweed-ikhfa-shafawi', 'tajweed-idgham-ghunnah', 'tajweed-idgham-no-ghunnah',
        'tajweed-iqlab', 'tajweed-iqlab-meem', 'tajweed-ghunnah',
        'tajweed-qalqalah', 'tajweed-ra-pur', 'tajweed-ra-baareek', 'tajweed-mustaliyah'
      ];
      var root = document.documentElement, body = document.body;
      if (!body) return {};
      var hadR = root.classList.contains('tajweed-colors-off');
      var hadB = body.classList.contains('tajweed-colors-off');
      if (hadR) root.classList.remove('tajweed-colors-off');
      if (hadB) body.classList.remove('tajweed-colors-off');

      var box = document.createElement('div');
      box.style.cssText = 'position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;';
      var map = {};
      for (var i = 0; i < classes.length; i++) {
        var sp = document.createElement('span');
        sp.className = classes[i];
        sp.textContent = 'ا';
        box.appendChild(sp);
      }
      body.appendChild(box);
      for (var j = 0; j < classes.length; j++) {
        var cs = window.getComputedStyle(box.children[j]).color;
        map[classes[j]] = { rgb: cs, names: rgbToNames(cs) };
      }
      body.removeChild(box);

      if (hadR) root.classList.add('tajweed-colors-off');
      if (hadB) body.classList.add('tajweed-colors-off');
      return map;
    }

    function guessRuleClass(cardText, origColor) {
      var t = cardText || '';
      if (/مد\s*لازم|Madd\s*Lazim/i.test(t)) return 'tajweed-madd-lazim';
      if (/مد\s*متصل|Madd\s*Muttasil/i.test(t)) return 'tajweed-madd-muttasil';
      if (/مد\s*منفصل|Madd\s*Munfasil/i.test(t)) return 'tajweed-madd-munfasil';
      if (/مد\s*صلہ|Sila/i.test(t)) return 'tajweed-madd-sila-qasirah';
      if (/مد|Madd/i.test(t)) return 'tajweed-madd';
      if (/اخفاء\s*شفوی|Ikhfa\s*Shafawi/i.test(t)) return 'tajweed-ikhfa-shafawi';
      if (/اخفاء|Ikhfa/i.test(t)) return 'tajweed-ikhfa';
      if (/ادغام\s*بلا\s*غنہ|Without\s*Ghunnah/i.test(t)) return 'tajweed-idgham-no-ghunnah';
      if (/ادغام|Idgham/i.test(t)) return 'tajweed-idgham-ghunnah';
      if (/اقلاب|Iqlab/i.test(t)) return 'tajweed-iqlab';
      if (/غُنّ?ہ|Ghunnah/i.test(t)) return 'tajweed-ghunnah';
      if (/قلقلہ|Qalqal/i.test(t)) return 'tajweed-qalqalah';
      if (/را\s*باریک|Barik/i.test(t)) return 'tajweed-ra-baareek';
      if (/را\s*پُر|را\s*پر|Ra\s*Pur/i.test(t)) return 'tajweed-ra-pur';
      if (/مستعلیہ|Mustali/i.test(t)) return 'tajweed-mustaliyah';
      var c = (origColor || '').toLowerCase();
      if (c.indexOf('800080') !== -1) return 'tajweed-madd-lazim';
      if (c.indexOf('0000ff') !== -1) return 'tajweed-ikhfa-shafawi';
      if (c.indexOf('808080') !== -1) return 'tajweed-idgham-no-ghunnah';
      if (c.indexOf('ff1493') !== -1 || c.indexOf('e91e63') !== -1) return 'tajweed-ghunnah';
      if (c.indexOf('red') !== -1 || c.indexOf('ff0000') !== -1) return 'tajweed-madd';
      return 'tajweed-madd';
    }

    var EN_RE = /\b(Purple|Blue|Red|Green|Gray|Grey|Pink|Orange|Brown|Teal|Gold|Cyan|Black|White)\b/i;
    var UR_RE = /(جامنی|نیل[اے]|سرخ|لال|سبز|ہر[اے]|سرمئی|گلابی|نارنجی|بھور[اے]|فیروزی|سنہری)/;

    var lastLegendThemeKey = "";
    function getLegendThemeKey() {
      var r = document.documentElement, b = document.body;
      var has = function(c){ return (r && r.classList.contains(c)) || (b && b.classList.contains(c)); };
      return (has("dark-mode")?1:0) + "|" + (has("custom-bg-active")?1:0) + "|" + (has("custom-text-active")?1:0) + "|" + (has("hide-tajweed")?1:0) + "|" + (has("tajweed-colors-off")?1:0) + "|" + (has("tajweed-off")?1:0) + "|" + ((r && r.getAttribute("data-aw-palette")) || "");
    }
    function syncDynamicLegend() {
      /* AW_LEGEND_KEY_GUARD_V1 */
      var cards = document.querySelectorAll('.rule-card');
      var isBashair = /bashair/i.test(location.pathname || '') || document.title.indexOf('بشائر') !== -1;
      if (!cards.length && !isBashair) return;
      var curKey = getLegendThemeKey();
      if (curKey === lastLegendThemeKey) return;
      lastLegendThemeKey = curKey;

      var live = probeLiveTajweedColors();

      // 1. Tajweed_Explanation.html rule cards are handled exclusively by Single-Source Master Engine (awSyncThemeTajweedEngine)
      // 2. Update Bashair_ul_Khairaat.html Ihtiyaat color references
      if (isBashair) {
        var bSpans = document.querySelectorAll('.urdu-text span[style*="color"], .urdu-text span[data-tj-cls]');
        for (var k = 0; k < bSpans.length; k++) {
          var bs = bSpans[k];
          if (bs.getAttribute('data-lock-color') || bs.classList.contains('rub-el-hizb') || bs.classList.contains('rub-el-hizb-note')) continue;
          var btxt = (bs.textContent || '').trim();
          var bcls = bs.getAttribute('data-tj-cls');
          if (!bcls) {
            if (!UR_RE.test(btxt) && !EN_RE.test(btxt) && !/color\s*:\s*red/i.test(bs.getAttribute('style') || '')) continue;
            bcls = guessRuleClass(bs.parentElement ? bs.parentElement.textContent : btxt, bs.getAttribute('style'));
            bs.setAttribute('data-tj-cls', bcls);
          }
          var binfo = live[bcls] || live['tajweed-madd'];
          if (!binfo) continue;
          bs.style.setProperty('color', binfo.rgb, 'important');
          if (UR_RE.test(btxt)) bs.textContent = btxt.replace(UR_RE, binfo.names.ur);
          else if (EN_RE.test(btxt)) bs.textContent = btxt.replace(EN_RE, binfo.names.en);
        }
      }
    }

    var rafId = 0;
    function scheduleSync() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncDynamicLegend);
    }

    function initDynamicSync() {
      syncDynamicLegend();
      if (window.MutationObserver) {
        var mo = new MutationObserver(scheduleSync);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initDynamicSync);
    else initDynamicSync();
  } catch(e){}
})();
/* === AW_SMART_TAJWEED_AND_DYNAMIC_EXPLAIN_END === */

/* === AWRAAD_ZERO_LOOP_SPACING_AND_TAJWEED_V2_START === */
(function () {
  try {
    // PART 1: ONE-SHOT SPACING NORMALIZER (ZERO SUBTREE MUTATION OBSERVER!)
    var STAR_RE = /^[*٭✱✳✴]+$/;
    var END_SYM_RE = /[۝❀]/;
    var WAQF_SYM_RE = /[\u0615\u0617\u06D6-\u06DC\u06EA\u06EB]/;

    function getPrevTextNode(node, boundary) {
      var cur = node;
      while (cur && cur !== boundary) {
        if (cur.previousSibling) {
          cur = cur.previousSibling;
          while (cur && cur.nodeType === 1 && cur.lastChild) cur = cur.lastChild;
          if (cur && cur.nodeType === 3 && cur.nodeValue && cur.nodeValue.length) return cur;
        } else {
          cur = cur.parentNode;
        }
      }
      return null;
    }

    function getNextTextNode(node, boundary) {
      var cur = node;
      while (cur && cur !== boundary) {
        if (cur.nextSibling) {
          cur = cur.nextSibling;
          while (cur && cur.nodeType === 1 && cur.firstChild) cur = cur.firstChild;
          if (cur && cur.nodeType === 3 && cur.nodeValue && cur.nodeValue.length) return cur;
        } else {
          cur = cur.parentNode;
        }
      }
      return null;
    }

    function lockEndSymbolWithPrevWord(sym, boundary) {
      if (!sym || !sym.parentNode) return;
      var parent = sym.parentNode;
      var prevT = getPrevTextNode(sym, boundary || parent);
      if (prevT) {
        prevT.nodeValue = prevT.nodeValue.replace(/[\u2060]/g, '').replace(/\u00A0/g, ' ').replace(/[ \t\r\n]+$/, '');
      }
      if ((parent.classList && parent.classList.contains('aw-end-lock')) || (sym.closest && sym.closest('.aw-end-lock, .word-lock, .bashair-nowrap'))) {
        if (prevT && !/ $/.test(prevT.nodeValue)) prevT.nodeValue += ' ';
        return;
      }

      var trailingSpaces = [];
      var cur = sym.previousSibling;
      while (cur && cur.nodeType === 3 && /^[\s\u00A0\u2060]*$/.test(cur.nodeValue || '')) {
        trailingSpaces.push(cur);
        cur = cur.previousSibling;
      }

      var wordNodes = [];
      var sawWordContent = false;
      while (cur) {
        if (cur.nodeType === 3) {
          var val = (cur.nodeValue || '').replace(/\u2060/g, '').replace(/\u00A0/g, ' ');
          if (val !== cur.nodeValue) cur.nodeValue = val;
          if (!val) { cur = cur.previousSibling; continue; }
          var lastSpaceIdx = val.search(/\s[^\s]*$/);
          if (lastSpaceIdx !== -1) {
            var afterPart = val.slice(lastSpaceIdx + 1);
            var beforePart = val.slice(0, lastSpaceIdx + 1);
            if (afterPart.length > 0) {
              cur.nodeValue = beforePart;
              wordNodes.unshift(document.createTextNode(afterPart));
              sawWordContent = true;
            }
            break;
          } else {
            wordNodes.unshift(cur);
            sawWordContent = true;
            cur = cur.previousSibling;
          }
        } else if (cur.nodeType === 1) {
          if (cur.classList && (cur.classList.contains('ayat-sym') || cur.classList.contains('aw-end-lock') || cur.classList.contains('rub-el-hizb') || cur.classList.contains('rub-hizb-stack'))) {
            break;
          }
          var elText = (cur.textContent || '').replace(/\u2060/g, '').replace(/\u00A0/g, ' ');
          if (!elText.trim() || /\s/.test(elText.trim())) {
            break;
          }
          wordNodes.unshift(cur);
          sawWordContent = true;
          cur = cur.previousSibling;
        } else {
          break;
        }
      }

      for (var s = 0; s < trailingSpaces.length; s++) {
        if (trailingSpaces[s].parentNode) trailingSpaces[s].parentNode.removeChild(trailingSpaces[s]);
      }

      if (!sawWordContent || wordNodes.length === 0) {
        parent.insertBefore(document.createTextNode(' '), sym);
        return;
      }

      var lock = document.createElement('span');
      lock.className = 'aw-end-lock';
      parent.insertBefore(lock, sym);
      for (var w = 0; w < wordNodes.length; w++) {
        lock.appendChild(wordNodes[w]);
      }
      lock.appendChild(document.createTextNode(' '));
      lock.appendChild(sym);
    }

    function normalizeSpacingInContainer(container) {
      if (!container) return;
      var tjDone = container.dataset.tajweedDone === '1';
      if (container.dataset.awSpacingNorm === (tjDone ? '2' : '1')) return;
      container.dataset.awSpacingNorm = tjDone ? '2' : '1';

      var tw = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
      var tn;
      while ((tn = tw.nextNode())) {
        var par = tn.parentElement;
        if (par && par.closest && par.closest('.wasl-wrapper, .ayat-sym')) continue;
        var v = tn.nodeValue;
        if (!v) continue;
        var nv = v.replace(/\u2060/g, '').replace(/\u00A0/g, ' ').replace(/[ \t\r\n]{2,}/g, ' ');
        if (nv !== v) tn.nodeValue = nv;
      }

      var tw2 = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
      var prevEndedSpace = false;
      while ((tn = tw2.nextNode())) {
        var p2 = tn.parentElement;
        if (p2 && p2.closest && p2.closest('.word-lock, .wasl-wrapper, .aw-end-lock')) {
          prevEndedSpace = false;
          continue;
        }
        var txt = tn.nodeValue || '';
        if (!txt) continue;
        if (prevEndedSpace && /^ /.test(txt)) {
          txt = txt.replace(/^ +/, '');
          tn.nodeValue = txt;
        }
        if (txt.length) prevEndedSpace = / $/.test(txt);
      }

      var syms = container.querySelectorAll('.ayat-sym:not(.rub-waqf-top)');
      for (var i = 0; i < syms.length; i++) {
        var sym = syms[i];
        var stxt = (sym.textContent || '').trim();
        var prevT = getPrevTextNode(sym, container);
        var nextT = getNextTextNode(sym, container);

        if (STAR_RE.test(stxt)) {
          sym.classList.add('aw-sym-star');
          sym.classList.remove('aw-sym-end');
          if (prevT) {
            prevT.nodeValue = prevT.nodeValue.replace(/[\s\u00A0\u2060]+$/, ' ');
            if (!/ $/.test(prevT.nodeValue)) prevT.nodeValue += ' ';
          }
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
            if (!/^ /.test(nextT.nodeValue)) nextT.nodeValue = ' ' + nextT.nodeValue;
          }
        } else if (WAQF_SYM_RE.test(stxt)) {
          sym.classList.add('aw-sym-waqf');
          sym.classList.remove('aw-sym-star', 'aw-sym-end');
          lockEndSymbolWithPrevWord(sym, container);
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
            if (!/^ /.test(nextT.nodeValue)) nextT.nodeValue = ' ' + nextT.nodeValue;
          }
        } else if (END_SYM_RE.test(stxt)) {
          sym.classList.add('aw-sym-end');
          sym.classList.remove('aw-sym-star', 'aw-sym-waqf');
          lockEndSymbolWithPrevWord(sym, container);
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
          }
        }
      }
    }

    function wrapBareEndSymbols(rootEl) {
      if (!rootEl) return;
      var tw = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
      var toWrap = [], tn;
      while ((tn = tw.nextNode())) {
        if (!tn.nodeValue || !END_SYM_RE.test(tn.nodeValue)) continue;
        var pe = tn.parentElement;
        if (pe && pe.closest && pe.closest('.ayat-sym, .rub-el-hizb, .rub-hizb-stack, .rub-el-hizb-note, script, style, textarea, input, select, option, button')) continue;
        toWrap.push(tn);
      }
      for (var i = 0; i < toWrap.length; i++) {
        var node = toWrap[i];
        if (!node.parentNode) continue;
        var parts = node.nodeValue.split(/([۝❀]+)/);
        if (parts.length < 2) continue;
        var frag = document.createDocumentFragment();
        for (var j = 0; j < parts.length; j++) {
          var seg = parts[j];
          if (!seg) continue;
          if (END_SYM_RE.test(seg)) {
            var sp = document.createElement('span');
            sp.className = 'ayat-sym aw-sym-end';
            sp.textContent = seg;
            frag.appendChild(sp);
          } else {
            frag.appendChild(document.createTextNode(seg));
          }
        }
        node.parentNode.replaceChild(frag, node);
      }
    }

    function normalizeAllAyatSymbols() {
      var root = document.querySelector('.continuous-inner') || document.body;
      if (!root) return;
      wrapBareEndSymbols(root);
      /* AW_WRAP_BARE_WAQF_V1 */
      (function wrapBareWaqfSymbols(scope) {
        if (!scope || !document.createTreeWalker) return;
        var twW = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
        var hitsW = [];
        var tnW;
        while ((tnW = twW.nextNode())) {
          if (!tnW.nodeValue || !WAQF_SYM_RE.test(tnW.nodeValue)) continue;
          var peW = tnW.parentElement;
          if (peW && peW.closest && peW.closest('.aw-sym-waqf, .rub-waqf-top, .waqf-mark, .rub-el-hizb, .rub-hizb-stack, script, style, textarea, input, select, option, button')) continue;
          hitsW.push(tnW);
        }
        for (var wi = 0; wi < hitsW.length; wi++) {
          var nW = hitsW[wi];
          if (!nW.parentNode) continue;
          var partsW = nW.nodeValue.split(/([\u0615\u0617\u06D6-\u06DC\u06EA\u06EB]+)/);
          if (partsW.length < 2) continue;
          var fragW = document.createDocumentFragment();
          for (var wj = 0; wj < partsW.length; wj++) {
            var segW = partsW[wj];
            if (!segW) continue;
            if (WAQF_SYM_RE.test(segW)) {
              var spW = document.createElement('span');
              spW.className = 'ayat-sym aw-sym-waqf no-tajweed';
              spW.textContent = segW;
              fragW.appendChild(spW);
            } else {
              fragW.appendChild(document.createTextNode(segW));
            }
          }
          nW.parentNode.replaceChild(fragW, nW);
        }
      })(root);
      var syms = root.querySelectorAll('.ayat-sym:not(.rub-waqf-top)');
      for (var i = 0; i < syms.length; i++) {
        var sym = syms[i];
        var stxt = (sym.textContent || '').trim();
        var boundary = (sym.closest && sym.closest('.dua-entry, .malfooz-text, .daily-malfooz-text, .quran-ayat, .azkaar-text, .durood-repeat-box, .fourteen-times-box, .burdah-green-block, .abyat-box, .sher-box, .salat-un-nabi-content, .muqaddima-urdu, .urdu-text, .rule-desc, .rule-examples, td, p, div')) || root;
        var prevT = getPrevTextNode(sym, boundary);
        var nextT = getNextTextNode(sym, boundary);
        if (STAR_RE.test(stxt)) {
          sym.classList.add('aw-sym-star');
          sym.classList.remove('aw-sym-end');
          if (prevT) {
            prevT.nodeValue = prevT.nodeValue.replace(/[\s\u00A0\u2060]+$/, ' ');
            if (!/ $/.test(prevT.nodeValue)) prevT.nodeValue += ' ';
          }
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
            if (!/^ /.test(nextT.nodeValue)) nextT.nodeValue = ' ' + nextT.nodeValue;
          }
        } else if (WAQF_SYM_RE.test(stxt)) {
          sym.classList.add('aw-sym-waqf');
          sym.classList.remove('aw-sym-star', 'aw-sym-end');
          lockEndSymbolWithPrevWord(sym, boundary);
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
            if (!/^ /.test(nextT.nodeValue)) nextT.nodeValue = ' ' + nextT.nodeValue;
          }
        } else if (END_SYM_RE.test(stxt)) {
          sym.classList.add('aw-sym-end');
          sym.classList.remove('aw-sym-star', 'aw-sym-waqf');
          lockEndSymbolWithPrevWord(sym, boundary);
          if (nextT && nextT.nodeValue.trim().length > 0) {
            nextT.nodeValue = nextT.nodeValue.replace(/^[\s\u00A0\u2060]+/, ' ');
          }
        }
      }
    }

    function runSpacingNormalizer() {
      var nodes = document.querySelectorAll('.dua-entry, .malfooz-text, .daily-malfooz-text, .quran-ayat, .azkaar-text, .durood-repeat-box, .fourteen-times-box, .burdah-green-block, .abyat-box, .sher-box, .salat-un-nabi-content, .muqaddima-urdu, .urdu-text, .rule-desc, .rule-examples');
      for (var i = 0; i < nodes.length; i++) {
        normalizeSpacingInContainer(nodes[i]);
      }
      normalizeAllAyatSymbols();
    }

    // PART 2: ZERO-LOOP THEME-AWARE TAJWEED & EXPLANATION SYNC
    function hexToRgb(h) {
      h = String(h || '').trim().replace('#', '');
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }

    function rgbToHsl(rgb) {
      var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
      var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
      if (d === 0) return [0, 0, l];
      var s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      var h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : (mx === g ? ((b - r) / d + 2) : ((r - g) / d + 4));
      return [(h * 60 + 360) % 360, s, l];
    }

    function relLum(rgb) {
      var a = [rgb[0], rgb[1], rgb[2]].map(function (c) {
        var v = c / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    }

    function contrastRatio(c1, c2) {
      var l1 = relLum(c1), l2 = relLum(c2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    function hueDiff(h1, h2) {
      var d = Math.abs(h1 - h2);
      return Math.min(d, 360 - d);
    }

    var EXACT_HEX_NAMES = {
      '#7B1FA2': { en: 'Purple', ur: 'جامنی' },
      '#8E24AA': { en: 'Purple', ur: 'جامنی' },
      '#4A148C': { en: 'Purple', ur: 'جامنی' },
      '#6A1B9A': { en: 'Purple', ur: 'جامنی' },
      '#E066FF': { en: 'Purple', ur: 'جامنی' },
      '#0D47A1': { en: 'Blue', ur: 'نیلا' },
      '#1A237E': { en: 'Blue', ur: 'نیلا' },
      '#64B5F6': { en: 'Blue', ur: 'نیلا' },
      '#82B1FF': { en: 'Blue', ur: 'نیلا' },
      '#455A64': { en: 'Gray', ur: 'سرمئی' },
      '#37474F': { en: 'Gray', ur: 'سرمئی' },
      '#424242': { en: 'Gray', ur: 'سرمئی' },
      '#263238': { en: 'Gray', ur: 'سرمئی' },
      '#1F2937': { en: 'Gray', ur: 'سرمئی' },
      '#B0BEC5': { en: 'Gray', ur: 'سرمئی' },
      '#CFD8DC': { en: 'Gray', ur: 'سرمئی' },
      '#E0E0E0': { en: 'Light Gray', ur: 'ہلکا سرمئی' },
      '#ECEFF1': { en: 'Light Gray', ur: 'ہلکا سرمئی' },
      '#F5F5F5': { en: 'White', ur: 'سفید' },
      '#FFFFFF': { en: 'White', ur: 'سفید' },
      '#BF360C': { en: 'Orange', ur: 'نارنجی' },
      '#FF8A65': { en: 'Orange', ur: 'نارنجی' },
      '#FFB74D': { en: 'Orange', ur: 'نارنجی' },
      '#C2185B': { en: 'Pink', ur: 'گلابی' },
      '#AD1457': { en: 'Pink', ur: 'گلابی' },
      '#880E4F': { en: 'Maroon', ur: 'گہرا گلابی' },
      '#FF66B2': { en: 'Pink', ur: 'گلابی' },
      '#FF80AB': { en: 'Pink', ur: 'گلابی' },
      '#FF6B81': { en: 'Pink', ur: 'گلابی' },
      '#FF7B89': { en: 'Pink', ur: 'گلابی' },
      '#FF8A80': { en: 'Coral Red', ur: 'ہلکا سرخ' },
      '#B71C1C': { en: 'Red', ur: 'سرخ' },
      '#8D5B00': { en: 'Brown', ur: 'بھورا' },
      '#5D4037': { en: 'Brown', ur: 'بھورا' },
      '#6D4C41': { en: 'Brown', ur: 'بھورا' },
      '#4E342E': { en: 'Brown', ur: 'بھورا' },
      '#FFD54F': { en: 'Gold', ur: 'سنہری' },
      '#00695C': { en: 'Teal', ur: 'فیروزی' },
      '#26E6D6': { en: 'Teal', ur: 'فیروزی' },
      '#64FFDA': { en: 'Teal', ur: 'فیروزی' },
      '#80DEEA': { en: 'Teal', ur: 'فیروزی' },
      '#146C2E': { en: 'Green', ur: 'سبز' },
      '#1B5E20': { en: 'Green', ur: 'سبز' },
      '#72F2A1': { en: 'Green', ur: 'سبز' },
      '#A5D6A7': { en: 'Green', ur: 'سبز' }
    };

    function hexToColorNames(hex) {
      var up = String(hex || '').trim().toUpperCase();
      if (EXACT_HEX_NAMES[up]) return EXACT_HEX_NAMES[up];
      var rgb = hexToRgb(up);
      if (!rgb) return { en: 'Theme Color', ur: 'موجودہ رنگ' };
      var hsl = rgbToHsl(rgb);
      var h = hsl[0], s = hsl[1], l = hsl[2];
      var chroma = Math.max(rgb[0], rgb[1], rgb[2]) - Math.min(rgb[0], rgb[1], rgb[2]);
      if (s < 0.22 || chroma < 32) {
        if (l < 0.16) return { en: 'Black', ur: 'سیاہ' };
        if (l > 0.90) return { en: 'White', ur: 'سفید' };
        return { en: 'Gray', ur: 'سرمئی' };
      }
      if (h < 14 || h >= 346) return l > 0.58 ? { en: 'Pink', ur: 'گلابی' } : { en: 'Red', ur: 'سرخ' };
      if (h < 38) return l < 0.34 ? { en: 'Brown', ur: 'بھورا' } : { en: 'Orange', ur: 'نارنجی' };
      if (h < 56) return l < 0.38 ? { en: 'Brown', ur: 'بھورا' } : { en: 'Gold', ur: 'سنہری' };
      if (h < 158) return { en: 'Green', ur: 'سبز' };
      if (h < 198) return { en: 'Teal', ur: 'فیروزی' };
      if (h < 258) return { en: 'Blue', ur: 'نیلا' };
      if (h < 312) return { en: 'Purple', ur: 'جامنی' };
      return { en: 'Pink', ur: 'گلابی' };
    }

    var POOL_LIGHT = {
      madd:       ['#7B1FA2', '#0D47A1', '#00695C', '#8E24AA', '#4A148C', '#1A237E'],
      ghunnah:    ['#0D47A1', '#00695C', '#6A1B9A', '#AD1457', '#1B5E20', '#4E342E'],
      noGhunnah:  ['#455A64', '#37474F', '#5D4037', '#263238', '#424242', '#1F2937'],
      iqlabMeem:  ['#BF360C', '#B71C1C', '#6A1B9A', '#0D47A1', '#1B5E20', '#4E342E'],
      qutni:      ['#C2185B', '#B71C1C', '#6A1B9A', '#0D47A1', '#00695C', '#BF360C'],
      qalqalah:   ['#8D5B00', '#6D4C41', '#1B5E20', '#0D47A1', '#6A1B9A', '#B71C1C'],
      mustaliyah: ['#AD1457', '#880E4F', '#6A1B9A', '#0D47A1', '#BF360C', '#00695C'],
      raPur:      ['#C2185B', '#B71C1C', '#6A1B9A', '#0D47A1', '#8D5B00', '#00695C'],
      raBaareek:  ['#00695C', '#1B5E20', '#0D47A1', '#6A1B9A', '#8D5B00', '#B71C1C'],
      allah:      ['#B71C1C', '#880E4F', '#6A1B9A', '#0D47A1', '#4E342E', '#1B5E20'],
      prophet:    ['#146C2E', '#00695C', '#0D47A1', '#6A1B9A', '#8D5B00', '#B71C1C']
    };

    var POOL_DARK = {
      madd:       ['#E066FF', '#82B1FF', '#64FFDA', '#FFD54F', '#FF80AB', '#FFFFFF'],
      ghunnah:    ['#64B5F6', '#64FFDA', '#FFD54F', '#E066FF', '#FF8A80', '#FFFFFF'],
      noGhunnah:  ['#CFD8DC', '#E0E0E0', '#B0BEC5', '#F5F5F5', '#ECEFF1', '#FFFFFF'],
      iqlabMeem:  ['#FFB74D', '#FF8A65', '#64FFDA', '#E066FF', '#82B1FF', '#FFFFFF'],
      qutni:      ['#FF80AB', '#FF8A80', '#FFD54F', '#64FFDA', '#82B1FF', '#FFFFFF'],
      qalqalah:   ['#FFD54F', '#A5D6A7', '#80DEEA', '#FF80AB', '#E066FF', '#FFFFFF'],
      mustaliyah: ['#FF66B2', '#FF80AB', '#FFD54F', '#64FFDA', '#82B1FF', '#FFFFFF'],
      raPur:      ['#FF6B81', '#FF80AB', '#FFD54F', '#64FFDA', '#82B1FF', '#FFFFFF'],
      raBaareek:  ['#26E6D6', '#80DEEA', '#FFD54F', '#E066FF', '#FF80AB', '#FFFFFF'],
      allah:      ['#FF7B89', '#FFD54F', '#64FFDA', '#82B1FF', '#E066FF', '#FFFFFF'],
      prophet:    ['#72F2A1', '#64FFDA', '#FFD54F', '#82B1FF', '#FF80AB', '#FFFFFF']
    };

    var ROLE_TO_VAR = {
      madd: '--aw-tj-madd',
      ghunnah: '--aw-tj-ghunnah',
      noGhunnah: '--aw-tj-no-ghunnah',
      iqlabMeem: '--aw-tj-iqlab-meem',
      qutni: '--aw-tj-qutni',
      qalqalah: '--aw-tj-qalqalah',
      mustaliyah: '--aw-tj-mustaliyah',
      raPur: '--aw-tj-ra-pur',
      raBaareek: '--aw-tj-ra-baareek',
      allah: '--aw-tj-allah',
      prophet: '--aw-tj-prophet'
    };

    function detectActiveBgState() {
      var b = document.body, r = document.documentElement;
      var savedBg = '';
      try { savedBg = localStorage.getItem('app_custom_bg') || ''; } catch (e) {}
      var hasCustom = !!(savedBg && (r.classList.contains('custom-bg-active') || (b && b.classList.contains('custom-bg-active'))));
      var isDark = r.classList.contains('dark-mode') || (b && b.classList.contains('dark-mode'));
      var palId = r.getAttribute('data-aw-palette') || '';
      if (hasCustom) {
        var c = hexToRgb(savedBg);
        if (c) return { key: 'C|' + savedBg, rgb: c };
      }
      if (b && b.classList.contains('awraad-modern-ui') && !hasCustom) {
        var grad = getComputedStyle(r).getPropertyValue('--aw-bg-gradient') || '';
        var hm = grad.match(/#[0-9a-fA-F]{6}/g);
        if (hm && hm.length) {
          var midHex = hm[Math.min(1, hm.length - 1)];
          var mid = hexToRgb(midHex);
          if (mid) return { key: 'M|' + palId + '|' + (isDark ? 'D' : 'L') + '|' + midHex, rgb: mid };
        }
        return { key: 'M|' + palId + '|' + (isDark ? 'D' : 'L'), rgb: isDark ? [14, 24, 34] : [242, 246, 240] };
      }
      return { key: 'O|' + (isDark ? 'D' : 'L'), rgb: isDark ? [30, 30, 30] : [250, 244, 229] };
    }

    function computeThemeTajweedPalette(bg) {
      var bhsl = rgbToHsl(bg);
      var isDark = relLum(bg) < 0.30;
      var chroma = Math.max(bg[0], bg[1], bg[2]) - Math.min(bg[0], bg[1], bg[2]);
      var isColored = (bhsl[1] >= 0.24 && bhsl[2] > 0.10 && bhsl[2] < 0.88 && chroma >= 32);
      var pool = isDark ? POOL_DARK : POOL_LIGHT;
      var out = {};
      Object.keys(pool).forEach(function (role) {
        var cands = pool[role];
        var best = cands[cands.length - 1], bestScore = -1;
        for (var i = 0; i < cands.length; i++) {
          var hx = cands[i], rgb = hexToRgb(hx);
          var ratio = contrastRatio(rgb, bg);
          var chsl = rgbToHsl(rgb);
          var clash = isColored && chsl[1] >= 0.16 && hueDiff(chsl[0], bhsl[0]) <= 38;
          if (ratio >= 4.5 && !clash) { best = hx; break; }
          var sc = ratio - (clash ? 4.0 : 0.0);
          if (sc > bestScore) { bestScore = sc; best = hx; }
        }
        out[role] = { hex: best, names: hexToColorNames(best) };
      });
      return out;
    }

    function mapExplanationCardRole(headerText) {
      var t = String(headerText || '');
      if (/مدِ?\s*لازم|Madd-?e-?Laa?zim/i.test(t)) return 'madd';
      if (/مدِ?\s*متصل|Madd-?e-?Muttasil/i.test(t)) return 'madd';
      if (/مدِ?\s*منفصل|Madd-?e-?Munfasil/i.test(t)) return 'madd';
      if (/مدِ?\s*صلہ|Madd-?e-?Sila/i.test(t)) return 'madd';
      if (/ادغام\s*بلا\s*غنہ|Idgham\s*Bila\s*Ghunnah/i.test(t)) return 'noGhunnah';
      if (/ادغام\s*مع\s*الغنہ|ادغامِ?\s*شفوی|Idgham/i.test(t)) return 'ghunnah';
      if (/اخفا|Ikhfa/i.test(t)) return 'ghunnah';
      if (/اقلاب|Iqlaa?b/i.test(t)) return 'iqlab';
      if (/نون\s*قطنی|Noon-?e-?Qutni/i.test(t)) return 'qutni';
      if (/قلقلہ|Qalqalah/i.test(t)) return 'qalqalah';
      if (/مستعلیہ|Musta'?liya/i.test(t)) return 'mustaliyah';
      if (/تفخیم|Tafkheem/i.test(t) && /راء|Raa/i.test(t)) return 'raPur';
      if (/ترقیق|Tarqeeq/i.test(t) && /راء|Raa/i.test(t)) return 'raBaareek';
      if (/جلالت|Lafz-?e-?Allah/i.test(t)) return 'allah';
      return null;
    }

    var EN_COLOR_RE = /\b(Purple|Blue|Red|Green|Gray|Grey|Pink|Orange|Brown|Teal|Gold\/Brown|Gold|Cyan|Black|White)\b/i;
    var UR_COLOR_RE = /(جامنی|نیل[اے]|سرخ|لال|سبز|ہر[اے]|سرمئی|گلابی|نارنجی|سنہری\s*بھورا|بھور[اے]|فیروزی|سنہری)/;

    var lastActiveTajweedPal = null;
    window.awGetActiveTajweedPalette = function () { return lastActiveTajweedPal; };

    function syncAllExplanationCards(pal) {
      if (!pal) return;
      // 1. Dynamic Color Name fields (Heading + Explanation) — strictly [data-tj-field="name"]
      var nameNodes = document.querySelectorAll('[data-tj-field="name"][data-tj-role]');
      for (var i = 0; i < nameNodes.length; i++) {
        var el = nameNodes[i];
        var role = el.getAttribute('data-tj-role');
        var info = pal[role];
        if (!info) continue;
        el.style.setProperty('color', info.hex, 'important');
        var fmt = el.getAttribute('data-tj-fmt') || 'en';
        if (fmt === 'ur-rang') {
          el.textContent = info.names.ur + ' رنگ (' + info.names.en + ')';
        } else if (fmt === 'ur-en') {
          el.textContent = info.names.ur + ' (' + info.names.en + ')';
        } else if (fmt === 'ur') {
          el.textContent = info.names.ur;
        } else {
          el.textContent = info.names.en;
        }
      }

      // 2. Dynamic Example fields — strictly [data-tj-field="example"]
      //    ONLY sets font color; NEVER touches Arabic example textContent (Noon-e-Qutni نِ 100% safe!)
      var exNodes = document.querySelectorAll('[data-tj-field="example"][data-tj-role]');
      for (var j = 0; j < exNodes.length; j++) {
        var ex = exNodes[j];
        var erole = ex.getAttribute('data-tj-role');
        var einfo = pal[erole];
        if (!einfo) continue;
        ex.style.setProperty('color', einfo.hex, 'important');
      }
    }

    var lastAppliedKey = '';
    var tjTimer = 0;

    function applyThemeTajweedEngine(force) {
      var st = detectActiveBgState();
      if (!force && st.key === lastAppliedKey) return;
      lastAppliedKey = st.key;
      var pal = computeThemeTajweedPalette(st.rgb);
      lastActiveTajweedPal = pal;
      var r = document.documentElement;
      Object.keys(ROLE_TO_VAR).forEach(function (role) {
        if (pal[role]) r.style.setProperty(ROLE_TO_VAR[role], pal[role].hex);
      });
      // Sync legacy --aw-sc-* vars to the exact same palette
      if (pal.allah) r.style.setProperty('--aw-sc-red', pal.allah.hex);
      if (pal.prophet) r.style.setProperty('--aw-sc-green', pal.prophet.hex);
      if (pal.madd) r.style.setProperty('--aw-sc-purple', pal.madd.hex);
      if (pal.ghunnah) r.style.setProperty('--aw-sc-blue', pal.ghunnah.hex);
      if (pal.noGhunnah) r.style.setProperty('--aw-sc-gray', pal.noGhunnah.hex);
      if (pal.qutni) r.style.setProperty('--aw-sc-pink', pal.qutni.hex);
      syncAllExplanationCards(pal);
    }

    function scheduleTajweedEngine(force) {
      clearTimeout(tjTimer);
      tjTimer = setTimeout(function () { applyThemeTajweedEngine(!!force); }, 35);
    }

    window.awSyncThemeTajweedEngine = function () { applyThemeTajweedEngine(true); };

    // Instant re-sync on palette/mode/custom-bg/old-theme actions
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#darkModeToggleNav, .aw-palette-chip, #awSegAuto, #awSegLight, #awSegDark, #paletteOkBtn, #resetDefaultColorsBtn, #resetConfirmProceedBtn')) {
        scheduleTajweedEngine(true);
        setTimeout(function () { applyThemeTajweedEngine(true); }, 180);
      }
    }, true);

    function bootAll() {
      applyThemeTajweedEngine(true);
      runSpacingNormalizer();
      setTimeout(runSpacingNormalizer, 450);
      setTimeout(runSpacingNormalizer, 1300);
      setTimeout(function () { applyThemeTajweedEngine(false); }, 350);
      // ONLY observe class & data-aw-palette (NEVER 'style'!) -> mathematically zero loop
      if (typeof MutationObserver !== 'undefined') {
        var moAttr = new MutationObserver(function () { scheduleTajweedEngine(false); });
        moAttr.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-aw-palette'] });
        if (document.body) {
          moAttr.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-aw-palette'] });
        }
      }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAll);
    else bootAll();
    window.addEventListener('pageshow', function () {
      scheduleTajweedEngine(true);
      setTimeout(runSpacingNormalizer, 120);
    });
  } catch (e) {}
})();
/* === AWRAAD_ZERO_LOOP_SPACING_AND_TAJWEED_V2_END === */

/* === AW_MENUBAR_DELEGATED_RESCUE_V2_START === */
(function() {
  document.addEventListener("click", function(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var openBtn = t.closest("#openDrawerBtn");
    if (openBtn) {
      var dr = document.getElementById("awraadSideDrawer");
      if (dr && !dr.classList.contains("open") && typeof window.awraadOpenDrawer === "function") {
        e.preventDefault();
        window.awraadOpenDrawer();
      }
      return;
    }
    var railHome = t.closest("#awraadShortcutRail [data-rail-nav=\"home\"]");
    if (railHome) {
      if (window.isTasbeehSessionLive ? window.isTasbeehSessionLive() : window.tasbeehSessionActive) return;
      var href = (railHome.getAttribute("href") || "").trim();
      if (!href) return;
      e.preventDefault();
      if (typeof window.awraadCloseShortcutRail === "function") window.awraadCloseShortcutRail();
      var curFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
      var hashIdx = href.indexOf("#");
      var rawPath = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
      var rawHash = hashIdx >= 0 ? href.slice(hashIdx + 1) : "";
      var targetFile = (rawPath.split("/").pop() || "").toLowerCase();
      if ((targetFile === "" || targetFile === curFile) && rawHash) {
        var th = "#" + rawHash;
        if (window.location.hash !== th) {
          try { history.pushState(null, null, th); } catch (err) { window.location.hash = th; }
        }
        if (typeof window.showActiveSection === "function") window.showActiveSection();
        requestAnimationFrame(function() { setTimeout(function() { window.scrollTo(0, 0); }, 40); });
      } else {
        window.location.href = href;
      }
    }
  });
})();
/* === AW_MENUBAR_DELEGATED_RESCUE_V2_END === */

// === AWRAAD_QASEEDA_STICKY_SYNC_V1_START ===
(function(){
  var stickyObserver=null;

  function getTopNavBottom(){
    var nav=document.getElementById('injected-app-navbar')||document.querySelector('.app-navbar');
    if(!nav) return 54;
    var nr=nav.getBoundingClientRect();
    if(nr.height>10 && nr.bottom<280) return Math.ceil(nr.bottom);
    return 54;
  }

  function getStickyChorusHeight(){
    var ch=document.getElementById('burdaStickyChorus');
    if(!ch) return 0;
    var r=ch.getBoundingClientRect();
    return (r && r.height>10 && r.height<320) ? Math.ceil(r.height) : 0;
  }

  function getFaslScrollOffset(){
    return getTopNavBottom() + getStickyChorusHeight() + 12;
  }

  function setupStickySentinel(navB){
    var ch=document.getElementById('burdaStickyChorus');
    if(!ch || !ch.parentNode) return;
    var sentinel=document.getElementById('burdaStickySentinel');
    if(!sentinel){
      sentinel=document.createElement('div');
      sentinel.id='burdaStickySentinel';
      sentinel.setAttribute('aria-hidden','true');
      ch.parentNode.insertBefore(sentinel, ch);
    }
    if(stickyObserver){ try{ stickyObserver.disconnect(); }catch(e){} stickyObserver=null; }
    if(typeof IntersectionObserver!=='undefined'){
      stickyObserver=new IntersectionObserver(function(entries){
        if(!entries || !entries.length) return;
        var entry=entries[0];
        var stuck=!entry.isIntersecting && entry.boundingClientRect.top <= (navB + 4);
        ch.classList.toggle('aw-chorus-stuck', stuck);
      }, { rootMargin: '-' + navB + 'px 0px 0px 0px', threshold: [0, 1] });
      stickyObserver.observe(sentinel);
    }
  }

  function syncNavOffset(){
    var r=document.documentElement;
    if(document.body && document.body.classList.contains('qaseeda-burda-page')){
      r.classList.add('qaseeda-burda-html');
    }
    r.style.removeProperty('--aw-qaseeda-uniform-fs');
    r.style.removeProperty('--aw-qaseeda-dock-h');
    var navB=getTopNavBottom();
    var chH=getStickyChorusHeight();
    r.style.setProperty('--aw-qaseeda-nav-h', navB+'px');
    r.style.setProperty('--aw-qaseeda-scroll-offset', (navB + chH + 14)+'px');
    setupStickySentinel(navB);
  }

  function scrollToQaseedaFasl(targetEl, pillEl){
    if(!targetEl) return;
    syncNavOffset();
    var offset=getFaslScrollOffset();
    var curY=window.pageYOffset||document.documentElement.scrollTop||0;
    var destY=Math.max(0, curY + targetEl.getBoundingClientRect().top - offset);
    try{ window.scrollTo({ top: destY, behavior: 'smooth' }); }
    catch(e){ window.scrollTo(0, destY); }

    setTimeout(function(){
      var off2=getFaslScrollOffset();
      var rect2=targetEl.getBoundingClientRect();
      if(Math.abs(rect2.top - off2) > 20){
        var y2=Math.max(0, (window.pageYOffset||document.documentElement.scrollTop||0) + rect2.top - off2);
        window.scrollTo(0, y2);
      }
    }, 460);

    if(pillEl){
      var prev=document.querySelector('.qaseeda-fasl-nav .qaseeda-fasl-pill.aw-fasl-active');
      if(prev) prev.classList.remove('aw-fasl-active');
      pillEl.classList.add('aw-fasl-active');
    }
    targetEl.classList.remove('aw-fasl-target-flash');
    void targetEl.offsetWidth;
    targetEl.classList.add('aw-fasl-target-flash');
  }

  function wireFaslPillLinks(){
    if(window.__AW_QASEEDA_FASL_WIRED__) return;
    window.__AW_QASEEDA_FASL_WIRED__=true;
    window.addEventListener('click', function(ev){
      var pill=ev.target && ev.target.closest ? ev.target.closest('.qaseeda-fasl-nav a.qaseeda-fasl-pill[href^="#"]') : null;
      if(!pill) return;
      var href=pill.getAttribute('href')||'';
      var id=href.slice(1).trim();
      if(!id) return;
      var targetEl=document.getElementById(id);
      if(!targetEl) return;
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      scrollToQaseedaFasl(targetEl, pill);
    }, true);
  }

  function boot(){
    if(!document.body||!document.body.classList.contains('qaseeda-page')) return;
    wireFaslPillLinks();
    syncNavOffset();
    setTimeout(syncNavOffset, 300);
    if(window.location.hash && /^#(fasl-d+|burda-khatima)$/.test(window.location.hash)){
      var hashId=window.location.hash.slice(1);
      setTimeout(function(){
        var el=document.getElementById(hashId);
        var pill=document.querySelector('.qaseeda-fasl-nav a[href="#'+hashId+'"]');
        if(el) scrollToQaseedaFasl(el, pill);
      }, 360);
    }
  }

  window.awRefitQaseedaNow=syncNavOffset;
  window.__awFlushQaseedaRefitIfNeeded=syncNavOffset;

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
  window.addEventListener('resize',syncNavOffset);
  window.addEventListener('load',syncNavOffset);
})();
// === AWRAAD_QASEEDA_STICKY_SYNC_V1_END ===

// === AW_FONT_LOCKED_MARKS_ENGINE_V1_START ===
(function () {
  'use strict';
  if (window.__AW_FONT_LOCKED_MARKS_ENGINE_V1__) return;
  window.__AW_FONT_LOCKED_MARKS_ENGINE_V1__ = true;

  var BASE_FONT = "'Amiri', serif";
  var BASE_IQLAB_TOP_EM = 0.20;
  var BASE_QUTNI_BOTTOM_EM = 0.04;
  var CACHE_KEY = 'aw_font_mark_offsets_v1';
  var syncSeq = 0;

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function writeCache(map) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(map)); } catch (e) {}
  }

  function applyVars(iqlabTop, qutniBottom) {
    var root = document.documentElement;
    if (!root) return;
    root.style.setProperty('--aw-iqlab-top', iqlabTop);
    root.style.setProperty('--aw-qutni-bottom', qutniBottom);
  }

  function primaryFamilyName(fontStack) {
    var raw = String(fontStack || '').split(',')[0].trim();
    return raw.replace(/^['"]|['"]$/g, '');
  }

  function measureInlineBoxEm(fontStack) {
    if (!document.body) return null;
    var wrap = document.createElement('div');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText =
      'position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none;' +
      'font-size:100px;line-height:3;font-weight:700;font-style:normal;' +
      'direction:rtl;white-space:nowrap;margin:0;padding:0;border:0;';

    var host = document.createElement('span');
    host.style.cssText = 'display:inline;position:relative;margin:0;padding:0;border:0;font-family:' + fontStack + ';';
    host.appendChild(document.createTextNode('\u0646\u064D'));

    // 0x0 overflow:hidden inline-block aligns its bottom edge to exact typographic baseline (CSS 2.1 10.8.1)
    var base = document.createElement('span');
    base.style.cssText =
      'display:inline-block;width:0;height:0;font-size:0;line-height:0;' +
      'vertical-align:baseline;overflow:hidden;margin:0;padding:0;border:0;';
    host.appendChild(base);
    wrap.appendChild(host);
    document.body.appendChild(wrap);

    var hRect = host.getBoundingClientRect();
    var bRect = base.getBoundingClientRect();
    document.body.removeChild(wrap);

    if (!hRect || hRect.height <= 20) return null;
    var baseY = bRect.bottom;
    var ascentEm = (baseY - hRect.top) / 100;
    var descentEm = (hRect.bottom - baseY) / 100;
    if (!isFinite(ascentEm) || !isFinite(descentEm) || ascentEm < 0.4 || ascentEm > 4.5 || descentEm < 0.05 || descentEm > 3.5) {
      return null;
    }
    return { ascent: ascentEm, descent: descentEm };
  }

  function computeAndApply(fontStack, seqId) {
    if (seqId !== syncSeq || !document.body) return;
    var amiriM = measureInlineBoxEm(BASE_FONT);
    var curM = measureInlineBoxEm(fontStack);
    if (!amiriM || !curM) return;

    var deltaAsc = curM.ascent - amiriM.ascent;
    var deltaDesc = curM.descent - amiriM.descent;
    var iqlabTop = (BASE_IQLAB_TOP_EM + deltaAsc).toFixed(3) + 'em';
    var qutniBottom = (BASE_QUTNI_BOTTOM_EM + deltaDesc).toFixed(3) + 'em';

    applyVars(iqlabTop, qutniBottom);
    var cache = readCache();
    cache[fontStack] = { iqlabTop: iqlabTop, qutniBottom: qutniBottom };
    writeCache(cache);
  }

  window.awSyncArabicMarkOffsets = function (fontStack) {
    var seqId = ++syncSeq;
    var active = fontStack;
    if (!active) {
      try {
        active = localStorage.getItem('app_arabic_font') || localStorage.getItem('app_content_font') || '';
      } catch (e) { active = ''; }
    }
    if (!active || active === 'default' || active === BASE_FONT) {
      applyVars(BASE_IQLAB_TOP_EM.toFixed(2) + 'em', BASE_QUTNI_BOTTOM_EM.toFixed(2) + 'em');
      return;
    }

    // 1. Instant apply from cache if available
    var cache = readCache();
    if (cache[active] && cache[active].iqlabTop && cache[active].qutniBottom) {
      applyVars(cache[active].iqlabTop, cache[active].qutniBottom);
    }

    // 2. Ensure both Amiri and selected Arabic font are loaded, then lock exact baseline delta
    var fam = primaryFamilyName(active);
    var loadPromises = [];
    if (document.fonts && typeof document.fonts.load === 'function') {
      loadPromises.push(document.fonts.load('700 48px "Amiri"', '\u0646\u064D').catch(function () {}));
      if (fam) {
        loadPromises.push(document.fonts.load('400 48px "' + fam + '"', '\u0646\u064D').catch(function () {}));
        loadPromises.push(document.fonts.load('700 48px "' + fam + '"', '\u0646\u064D').catch(function () {}));
      }
    }

    var runMeasure = function () {
      requestAnimationFrame(function () {
        computeAndApply(active, seqId);
      });
    };

    if (loadPromises.length) {
      Promise.race([
        Promise.all(loadPromises),
        new Promise(function (res) { setTimeout(res, 700); })
      ]).then(runMeasure);
    } else {
      runMeasure();
    }
  };

  function bootMarkSync() {
    window.awSyncArabicMarkOffsets();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.awSyncArabicMarkOffsets();
      }).catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMarkSync);
  } else {
    bootMarkSync();
  }
  window.addEventListener('load', function () {
    setTimeout(function () { window.awSyncArabicMarkOffsets(); }, 120);
  });
})();
// === AW_FONT_LOCKED_MARKS_ENGINE_V1_END ===

/* === AW_SMART_REPEAT_AUTOPAUSE_V2_START === */
(function () {
  'use strict';
  if (window.__AW_SMART_REPEAT_AUTOPAUSE_V3__) return;
  window.__AW_SMART_REPEAT_AUTOPAUSE_V3__ = true;

  var DEFAULT_BASE_PX_PER_SEC = 42;
  var measuredBasePxPerSec = DEFAULT_BASE_PX_PER_SEC;
  var calStartY = null;
  var calAccSec = 0;
  var lastHeartbeatTs = 0;
  var isUserTouching = false;

  var activePause = null; // { el, count, totalPx, remainingPx }
  var completedMap = new WeakMap();
  var stripEl = null;
  var stripTextEl = null;
  var stripSkipBtn = null;
  var stripBarFillEl = null;
  var watchdogTimer = null;
  var dimTimer = null;
  var barObserverAttached = false;

  var DIGIT_MAP = {
    '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9',
    '۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'
  };

  function normDigits(str) {
    return String(str || '').replace(/[٠-٩۰-۹]/g, function (d) { return DIGIT_MAP[d] || d; });
  }

  function getActiveScrollBarEl() {
    var mainBar = document.getElementById('autoScrollBar');
    if (mainBar) return mainBar;
    return document.querySelector('.unav-scroll-bar') || null;
  }

  function isScrollBarOpen(bar) {
    if (!bar) return false;
    return bar.classList.contains('show') || bar.classList.contains('is-open');
  }

  function wakeHudBar() {
    document.documentElement.classList.remove('aw-as-dimmed');
    clearTimeout(dimTimer);
    if (!activePause && document.documentElement.getAttribute('data-aw-scrolling') === '1') {
      dimTimer = setTimeout(function () {
        if (!activePause && document.documentElement.getAttribute('data-aw-scrolling') === '1') {
          document.documentElement.classList.add('aw-as-dimmed');
        }
      }, 2500);
    }
  }

  function syncUnifiedHudState() {
    var bar = getActiveScrollBarEl();
    var openNow = isScrollBarOpen(bar);
    var root = document.documentElement;
    root.classList.toggle('aw-as-bar-open', openNow);
    root.classList.toggle('aw-as-repeat-paused', Boolean(activePause));

    if (bar && !barObserverAttached && typeof MutationObserver !== 'undefined') {
      barObserverAttached = true;
      new MutationObserver(function () {
        var nowOpen = isScrollBarOpen(bar);
        root.classList.toggle('aw-as-bar-open', nowOpen);
        if (!nowOpen) {
          root.classList.remove('aw-as-dimmed');
          clearTimeout(dimTimer);
          if (activePause) clearActivePause(false);
        } else {
          wakeHudBar();
        }
      }).observe(bar, { attributes: true, attributeFilter: ['class'] });

      bar.addEventListener('pointerdown', wakeHudBar, { passive: true });
      bar.addEventListener('touchstart', wakeHudBar, { passive: true });
    }

    if (!openNow) {
      root.classList.remove('aw-as-dimmed');
      clearTimeout(dimTimer);
    }
  }

  function getSelectedScrollSpeed() {
    try {
      var sel = document.querySelector('#autoScrollBar .autoscroll-speed-select, #autoScrollSpeedSelect, .autoscroll-speed-select');
      if (sel && sel.value) {
        var v = parseFloat(sel.value);
        if (Number.isFinite(v) && v >= 0.1 && v <= 20) return v;
      }
      var unavBadge = document.querySelector('.unav-speed-badge');
      if (unavBadge && unavBadge.textContent) {
        var uv = parseFloat(unavBadge.textContent);
        if (Number.isFinite(uv) && uv >= 0.1 && uv <= 20) return uv;
      }
      var lsVal = parseFloat(
        localStorage.getItem('app_autoscroll_speed_v2') ||
        localStorage.getItem('app_autoscroll_speed') ||
        localStorage.getItem('awraad_scroll_speed') ||
        '1'
      );
      if (Number.isFinite(lsVal) && lsVal >= 0.1 && lsVal <= 20) return lsVal;
    } catch (e) {}
    return 1;
  }

  function parseRepeatCountFromText(rawText, allowBareNumber) {
    if (!rawText) return 0;
    var s = normDigits(rawText).replace(/\u0640/g, '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/\s+/g, ' ').trim();
    if (!s) return 0;

    var m1 = s.match(/(\d{1,4})\s*(?:times?|×|x\b|martabaa?h?|baar\b|bar\b|dafa[h]?|مرتبہ|مرتبه|بار|دفعہ|دفعه|مرات|مرة)/i);
    if (m1) {
      var n1 = parseInt(m1[1], 10);
      if (n1 >= 2 && n1 <= 10000) return n1;
    }

    var m2 = s.match(/(?:×|\bx|repeat)\s*(\d{1,4})\b/i);
    if (m2) {
      var n2 = parseInt(m2[1], 10);
      if (n2 >= 2 && n2 <= 10000) return n2;
    }

    var wordPairs = [
      [/(?:ایک\s*سو|سو)\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 100],
      [/اکتالیس\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 41],
      [/چونتیس\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 34],
      [/تینتیس\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 33],
      [/چودہ\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 14],
      [/گیارہ\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 11],
      [/دس\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 10],
      [/سات\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 7],
      [/پانچ\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 5],
      [/تین\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 3],
      [/دو\s*(?:بار|مرتبہ|مرتبه|دفعہ|دفعه)/, 2],
      [/ثلاثا/, 3],
      [/سبعا/, 7],
      [/عشرا/, 10]
    ];
    for (var i = 0; i < wordPairs.length; i++) {
      if (wordPairs[i][0].test(s)) return wordPairs[i][1];
    }

    if (allowBareNumber) {
      var m3 = s.match(/^\(?(\d{1,4})\)?$/);
      if (m3) {
        var n3 = parseInt(m3[1], 10);
        if (n3 >= 2 && n3 <= 10000) return n3;
      }
      var m4 = s.match(/\b(\d{1,4})\b/);
      if (m4) {
        var n4 = parseInt(m4[1], 10);
        if (n4 >= 2 && n4 <= 10000) return n4;
      }
    }
    return 0;
  }

  function detectRepeatCountForEl(el) {
    if (!el || el.nodeType !== 1) return 0;

    if (el.tagName === 'TR') {
      var tbl = el.closest('table');
      if (!tbl || tbl.classList.contains('shajara-names-table') || !tbl.classList.contains('wazaif-table')) return 0;
      var cells = el.children;
      if (!cells || cells.length < 2) return 0;
      if (cells.length >= 3) {
        var cLast = parseRepeatCountFromText(cells[cells.length - 1].textContent, true);
        if (cLast >= 2) return cLast;
      }
      for (var ci = 0; ci < cells.length; ci++) {
        var cAny = parseRepeatCountFromText(cells[ci].textContent, false);
        if (cAny >= 2) return cAny;
      }
      return 0;
    }

    var badge = el.querySelector('.repeat-badge');
    if (badge) {
      var bc = parseRepeatCountFromText(badge.textContent, true);
      if (bc >= 2) return bc;
    }

    if (el.classList.contains('fourteen-times-box')) return 14;

    var notes = el.querySelectorAll('.dua-note, .repeat-note, .urdu-note, .urdu-text, small');
    for (var ni = 0; ni < notes.length; ni++) {
      var nc = parseRepeatCountFromText(notes[ni].textContent, false);
      if (nc >= 2) return nc;
    }

    var selfCount = parseRepeatCountFromText(el.textContent, false);
    if (selfCount >= 2) return selfCount;

    var prev = el.previousElementSibling;
    if (prev && (prev.classList.contains('dua-note') || prev.classList.contains('repeat-badge') || prev.classList.contains('repeat-note'))) {
      var pc = parseRepeatCountFromText(prev.textContent, prev.classList.contains('repeat-badge'));
      if (pc >= 2) return pc;
    }

    return 0;
  }

  function isVisibleReadingNode(el) {
    if (!el || !el.isConnected) return false;
    if (el.offsetParent === null) return false;
    if (el.closest('#injected-app-navbar, #awraadSideDrawer, #settingsModal, #prayerTimesModal, #eventsModal, #bookmarksModal, #quickSearchModal, #tasbeehModal, #awDockAwraadModal, .print-none')) {
      return false;
    }
    var r = el.getBoundingClientRect();
    return r.height > 18 && r.width > 40;
  }

  function collectVisibleRepeatSegments() {
    var raw = document.querySelectorAll(
      '.fourteen-times-box, .durood-repeat-box, .dua-entry, .shijra-table.wazaif-table tbody tr'
    );
    var matched = [];
    for (var i = 0; i < raw.length; i++) {
      var el = raw[i];
      if (!isVisibleReadingNode(el)) continue;
      var outerBox = el.parentElement && el.parentElement.closest('.fourteen-times-box, .durood-repeat-box, .dua-entry');
      if (outerBox && detectRepeatCountForEl(outerBox) >= 2) continue;

      var count = detectRepeatCountForEl(el);
      if (count >= 2) {
        matched.push({ el: el, count: count });
      }
    }
    return matched;
  }

  function getReadingViewportBounds() {
    var topSafe = 60;
    try {
      var nav = document.getElementById('injected-app-navbar');
      if (nav) {
        var nr = nav.getBoundingClientRect();
        if (nr.height > 0 && nr.bottom > 0) topSafe = Math.max(topSafe, Math.round(nr.bottom));
      }
      var stickyChorus = document.getElementById('burdaStickyChorus');
      if (stickyChorus && stickyChorus.offsetParent !== null) {
        var sr = stickyChorus.getBoundingClientRect();
        if (sr.height > 0 && sr.bottom > topSafe && sr.top <= topSafe + 20) {
          topSafe = Math.round(sr.bottom);
        }
      }
    } catch (e) {}

    // Bottom Dock is auto-hidden while Auto-Scroll is open -> extra reading viewport space!
    var bottomReserve = 92;
    try {
      var bar = getActiveScrollBarEl();
      if (bar && isScrollBarOpen(bar)) {
        var br = bar.getBoundingClientRect();
        if (br.top > window.innerHeight * 0.5 && br.height > 0) {
          bottomReserve = Math.min(120, Math.max(76, Math.round(window.innerHeight - br.top + 14)));
        }
      }
    } catch (e) {}

    var bottomSafe = Math.max(topSafe + 170, (window.innerHeight || 720) - bottomReserve);
    return { top: topSafe + 10, bottom: bottomSafe };
  }

  function countArabicWords(el) {
    try {
      var clone = el.cloneNode(true);
      var drop = clone.querySelectorAll('.repeat-badge, .dua-note, .repeat-note, .bashair-ref, .urdu-text, .translation, .malfooz-bm-btn');
      for (var i = 0; i < drop.length; i++) {
        if (drop[i].parentNode) drop[i].parentNode.removeChild(drop[i]);
      }
      var txt = (clone.textContent || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').trim();
      var words = txt.match(/[\u0621-\u064A\u0671-\u06D3]+/g);
      return words ? words.length : 0;
    } catch (e) {
      return 0;
    }
  }

  function computeSinglePassPx(el) {
    var rect = el.getBoundingClientRect();
    var h = Math.max(48, rect.height || 80);

    try {
      var extras = el.querySelectorAll('.repeat-badge, .dua-note, .repeat-note');
      var extraH = 0;
      for (var i = 0; i < extras.length; i++) {
        var er = extras[i].getBoundingClientRect();
        if (er.height > 0 && er.height < h * 0.45) extraH += er.height;
      }
      h = Math.max(48, h - extraH * 0.65);
    } catch (e) {}

    var arWords = countArabicWords(el);
    var base = Math.max(18, measuredBasePxPerSec || DEFAULT_BASE_PX_PER_SEC);
    var wordFloorPx = arWords > 0 ? (arWords * base * 0.36) : 0;
    var minOnePassPx = base * 1.6;
    return Math.max(h, Math.min(h * 1.45, wordFloorPx), minOnePassPx);
  }

  function formatSecMMSS(sec) {
    var s = Math.max(1, Math.ceil(sec));
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return mins + ':' + (rem < 10 ? '0' : '') + rem;
  }

  function ensureInlineRepeatStrip() {
    // Remove any legacy standalone pop-up pill if present
    var legacy = document.getElementById('awRepeatPausePill');
    if (legacy && legacy.parentNode) legacy.parentNode.removeChild(legacy);

    var bar = getActiveScrollBarEl();
    if (!bar) return null;

    if (stripEl && stripEl.isConnected && stripEl.parentNode === bar) return stripEl;

    stripEl = document.getElementById('awInlineRepeatStrip');
    if (!stripEl) {
      stripEl = document.createElement('div');
      stripEl.id = 'awInlineRepeatStrip';
      stripEl.className = 'aw-inline-repeat-strip';
      stripEl.setAttribute('dir', 'ltr');
      stripEl.innerHTML =
        '<div class="aw-rp-progress-track"><div id="awRepeatPauseFill" class="aw-rp-progress-fill"></div></div>' +
        '<div class="aw-rp-row">' +
          '<span class="aw-rp-left">' +
            '<span class="aw-rp-dot" aria-hidden="true"></span>' +
            '<span id="awRepeatPauseText" class="aw-rp-text">Repeating...</span>' +
          '</span>' +
          '<button type="button" id="awRepeatSkipBtn" class="aw-rp-skip-btn">Skip ⏭</button>' +
        '</div>';
    }

    if (stripEl.parentNode !== bar) {
      bar.insertBefore(stripEl, bar.firstChild);
    }

    stripTextEl = document.getElementById('awRepeatPauseText');
    stripSkipBtn = document.getElementById('awRepeatSkipBtn');
    stripBarFillEl = document.getElementById('awRepeatPauseFill');

    if (stripSkipBtn && !stripSkipBtn.dataset.awSkipWired) {
      stripSkipBtn.dataset.awSkipWired = '1';
      stripSkipBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        skipActiveRepeatPause();
      });
    }
    return stripEl;
  }

  function updatePauseStripUI() {
    if (!activePause) return;
    var bar = getActiveScrollBarEl();
    ensureInlineRepeatStrip();

    var speed = getSelectedScrollSpeed();
    var pxPerSec = Math.max(8, (measuredBasePxPerSec || DEFAULT_BASE_PX_PER_SEC) * speed);
    var remSec = activePause.remainingPx / pxPerSec;
    var doneFrac = Math.max(0, Math.min(1, (activePause.totalPx - activePause.remainingPx) / Math.max(1, activePause.totalPx)));
    var extraReps = Math.max(1, activePause.count - 1);
    var curRep = Math.min(activePause.count, 1 + Math.floor(doneFrac * extraReps));

    if (stripTextEl) {
      stripTextEl.textContent = '⏸ ' + curRep + '/' + activePause.count + ' (' + activePause.count + '×) • ' + formatSecMMSS(remSec);
    }
    if (stripBarFillEl) {
      stripBarFillEl.style.width = (doneFrac * 100).toFixed(1) + '%';
    }
    if (bar) {
      bar.classList.add('aw-as-has-repeat');
    }
    document.documentElement.classList.add('aw-as-repeat-paused');
    document.documentElement.classList.remove('aw-as-dimmed');
    clearTimeout(dimTimer);
  }

  function clearActivePause(markDone) {
    if (activePause) {
      if (activePause.el) {
        activePause.el.classList.remove('aw-repeat-pausing');
        if (markDone) completedMap.set(activePause.el, Date.now());
      }
      activePause = null;
    }
    var bar = getActiveScrollBarEl();
    if (bar) bar.classList.remove('aw-as-has-repeat');
    document.documentElement.classList.remove('aw-as-repeat-paused');
    wakeHudBar();
  }

  function skipActiveRepeatPause() {
    clearActivePause(true);
    calStartY = null;
    calAccSec = 0;
  }

  function resetAllRepeatPauseState() {
    clearActivePause(false);
    completedMap = new WeakMap();
    calStartY = null;
    calAccSec = 0;
  }

  function ensureWatchdog() {
    if (watchdogTimer) return;
    watchdogTimer = setInterval(function () {
      syncUnifiedHudState();
      if (!activePause) return;
      var now = performance.now();
      var bar = getActiveScrollBarEl();
      if (document.hidden || (bar && !isScrollBarOpen(bar)) || (!isUserTouching && (now - lastHeartbeatTs > 950))) {
        clearActivePause(false);
        return;
      }
      if (activePause.el && activePause.el.isConnected) {
        var bounds = getReadingViewportBounds();
        var r = activePause.el.getBoundingClientRect();
        if (r.bottom < bounds.top - 25 || r.top > window.innerHeight + 40) {
          clearActivePause(true);
          return;
        }
      }
      updatePauseStripUI();
    }, 180);
  }

  window.__awRepeatPauseStep = function (dtSec) {
    var dt = Number(dtSec);
    if (!Number.isFinite(dt) || dt <= 0) return false;
    if (dt > 0.35) dt = 0.016;

    var now = performance.now();
    lastHeartbeatTs = now;
    ensureWatchdog();

    var speed = getSelectedScrollSpeed();

    if (activePause) {
      if (!activePause.el || !activePause.el.isConnected) {
        clearActivePause(false);
        return false;
      }
      var boundsNow = getReadingViewportBounds();
      var curRect = activePause.el.getBoundingClientRect();
      if (curRect.bottom < boundsNow.top - 25 || curRect.top > window.innerHeight + 40) {
        clearActivePause(true);
        return false;
      }

      var pxPerSec = Math.max(8, (measuredBasePxPerSec || DEFAULT_BASE_PX_PER_SEC) * speed);
      activePause.remainingPx -= pxPerSec * dt;
      if (activePause.remainingPx <= 0) {
        clearActivePause(true);
        calStartY = null;
        calAccSec = 0;
        return false;
      }
      updatePauseStripUI();
      return true;
    }

    var curY = window.scrollY || window.pageYOffset || 0;
    if (calStartY === null || curY < calStartY) {
      calStartY = curY;
      calAccSec = 0;
    } else {
      calAccSec += dt;
      if (calAccSec >= 0.45) {
        var dy = curY - calStartY;
        if (dy > 4) {
          var sampleBase = dy / (calAccSec * Math.max(0.1, speed));
          if (sampleBase >= 12 && sampleBase <= 160) {
            measuredBasePxPerSec = measuredBasePxPerSec * 0.65 + sampleBase * 0.35;
          }
        }
        calStartY = curY;
        calAccSec = 0;
      }
    }

    var bounds = getReadingViewportBounds();
    var usableH = Math.max(120, bounds.bottom - bounds.top);
    var segments = collectVisibleRepeatSegments();

    for (var i = 0; i < segments.length; i++) {
      var item = segments[i];
      var el = item.el;
      var r = el.getBoundingClientRect();

      if (completedMap.has(el)) {
        if (r.top > window.innerHeight + 60) {
          completedMap.delete(el);
        }
        continue;
      }

      var shouldTrigger = false;
      if (r.height <= usableH) {
        var idealTop = bounds.top + Math.min(52, Math.max(12, (usableH - r.height) * 0.38));
        if (r.bottom <= bounds.bottom + 12 && r.top <= idealTop + 14 && r.top >= bounds.top - 22) {
          shouldTrigger = true;
        }
      } else {
        if (r.top <= bounds.top + 22 && r.top >= bounds.top - 36) {
          shouldTrigger = true;
        }
      }

      if (shouldTrigger) {
        var onePassPx = computeSinglePassPx(el);
        var totalPausePx = Math.max(onePassPx, (item.count - 1) * onePassPx);
        activePause = {
          el: el,
          count: item.count,
          totalPx: totalPausePx,
          remainingPx: totalPausePx
        };
        el.classList.add('aw-repeat-pausing');
        updatePauseStripUI();
        return true;
      }
    }

    return false;
  };

  window.__awRepeatPauseReset = resetAllRepeatPauseState;
  window.__awSkipRepeatPause = skipActiveRepeatPause;

  window.addEventListener('touchstart', function () { isUserTouching = true; }, { passive: true });
  window.addEventListener('touchend', function () { isUserTouching = false; calStartY = null; calAccSec = 0; }, { passive: true });
  window.addEventListener('touchcancel', function () { isUserTouching = false; calStartY = null; calAccSec = 0; }, { passive: true });

  document.addEventListener('change', function (e) {
    if (e.target && e.target.closest && e.target.closest('#autoScrollBar, .unav-scroll-bar')) {
      wakeHudBar();
      if (activePause) setTimeout(updatePauseStripUI, 20);
    }
  }, true);

  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('#openAutoScrollBtn, #fabAutoScrollBtn, #autoScrollPlayBtn, #autoScrollCloseBtn, .unav-btn-play')) {
      setTimeout(function () {
        syncUnifiedHudState();
        if (document.documentElement.getAttribute('data-aw-scrolling') !== '1') {
          clearActivePause(false);
        } else {
          wakeHudBar();
        }
      }, 45);
    } else if (e.target.closest('#autoScrollBar, .unav-scroll-bar')) {
      wakeHudBar();
      if (activePause) setTimeout(updatePauseStripUI, 30);
    }
  }, true);

  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(function () {
      syncUnifiedHudState();
      if (document.documentElement.getAttribute('data-aw-scrolling') !== '1') {
        document.documentElement.classList.remove('aw-as-dimmed');
        clearTimeout(dimTimer);
        if (activePause) clearActivePause(false);
      } else {
        wakeHudBar();
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-aw-scrolling'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(syncUnifiedHudState, 80); });
  } else {
    setTimeout(syncUnifiedHudState, 80);
  }

  window.addEventListener('hashchange', resetAllRepeatPauseState);
  window.addEventListener('pagehide', resetAllRepeatPauseState);
})();
/* === AW_SMART_REPEAT_AUTOPAUSE_V2_END === */

/* === AW_UNIVERSAL_SYMBOLS_WAQF_LOCK_V883_START === */
(function () {
  'use strict';
  if (window.__AW_UNIVERSAL_SYMBOLS_WAQF_LOCK_V883__) return;
  window.__AW_UNIVERSAL_SYMBOLS_WAQF_LOCK_V883__ = true;

  var REF_BRACKET_RE = /(\[[^\]]*[\u0660-\u06690-9]+[^\]]*:[^\]]*\])/g;
  var REF_TEST_RE = /\[[^\]]*[\u0660-\u06690-9]+[^\]]*:[^\]]*\]/;
  var RUB_CHAR_RE = /(\u06DE)/g;

  function isLockStopEl(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === 'BR' || tag === 'DIV' || tag === 'P' || tag === 'HR' || tag === 'TABLE') return true;
    var cl = el.classList;
    if (!cl) return false;
    return (
      cl.contains('ayat-sym') ||
      cl.contains('aw-end-lock') ||
      cl.contains('aw-waqf-lock') ||
      cl.contains('rub-el-hizb') ||
      cl.contains('rub-hizb-stack') ||
      cl.contains('waqf-mark') ||
      cl.contains('bashair-ref')
    );
  }

  function glueSymbolToPrecedingWord(sym) {
    if (!sym || !sym.parentNode) return;
    if (sym.closest && sym.closest('.aw-end-lock, .aw-waqf-lock')) {
      var existing = sym.closest('.aw-end-lock, .aw-waqf-lock');
      if (existing) existing.classList.add('aw-waqf-lock');
      return;
    }
    var parent = sym.parentNode;
    if (!parent || parent.nodeType !== 1) return;

    // 1. Remove trailing spaces immediately before sym (never stretchable under justify)
    var prev = sym.previousSibling;
    while (prev && prev.nodeType === 3 && /^[\s\u00A0\u2060]*$/.test(prev.nodeValue || '')) {
      var toRm = prev;
      prev = prev.previousSibling;
      if (toRm.parentNode) toRm.parentNode.removeChild(toRm);
    }
    if (prev && prev.nodeType === 3 && prev.nodeValue) {
      prev.nodeValue = prev.nodeValue.replace(/[\s\u00A0\u2060]+$/, '');
    }

    // 2. Collect all nodes forming the single complete word immediately before sym
    var wordNodes = [];
    var cur = sym.previousSibling;
    while (cur) {
      if (cur.nodeType === 3) {
        var val = cur.nodeValue || '';
        if (!val) { cur = cur.previousSibling; continue; }
        var mSpace = val.match(/[\s\u00A0]([^\s\u00A0]*)$/);
        if (mSpace) {
          var tail = mSpace[1];
          var cutIdx = val.length - tail.length;
          cur.nodeValue = val.slice(0, cutIdx);
          if (tail.length > 0) {
            var tailNode = document.createTextNode(tail);
            parent.insertBefore(tailNode, cur.nextSibling);
            wordNodes.unshift(tailNode);
          }
          break;
        } else {
          wordNodes.unshift(cur);
          cur = cur.previousSibling;
        }
      } else if (cur.nodeType === 1) {
        if (isLockStopEl(cur)) break;
        var elTxt = (cur.textContent || '').replace(/\u2060/g, '').replace(/\u00A0/g, ' ');
        if (!elTxt.trim() || /\s/.test(elTxt.trim())) break;
        wordNodes.unshift(cur);
        cur = cur.previousSibling;
      } else {
        break;
      }
    }

    if (!wordNodes.length) return;

    // 3. Wrap [completePrecedingWord + sym] atomically so sym NEVER wraps alone or drifts
    var lockSpan = document.createElement('span');
    lockSpan.className = 'aw-end-lock aw-waqf-lock';
    parent.insertBefore(lockSpan, wordNodes[0]);
    for (var i = 0; i < wordNodes.length; i++) {
      lockSpan.appendChild(wordNodes[i]);
    }
    lockSpan.appendChild(sym);

    // 4. Ensure a clean single breakable space AFTER the locked group if followed by more text
    var nxt = lockSpan.nextSibling;
    if (nxt) {
      if (nxt.nodeType === 3) {
        if (nxt.nodeValue && nxt.nodeValue.trim().length > 0 && !/^\s/.test(nxt.nodeValue)) {
          nxt.nodeValue = ' ' + nxt.nodeValue;
        }
      } else if (nxt.nodeType === 1 && nxt.tagName !== 'BR') {
        parent.insertBefore(document.createTextNode(' '), nxt);
      }
    }
  }

  function wrapBareRefsAndRub(root) {
    if (!root || !document.createTreeWalker) return;
    var scopes = root.querySelectorAll('.dua-entry, .ruled-text, .quran-ayat, .azkaar-text');
    for (var s = 0; s < scopes.length; s++) {
      var scope = scopes[s];
      var tw = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
      var refHits = [];
      var rubHits = [];
      var tn;
      while ((tn = tw.nextNode())) {
        var v = tn.nodeValue;
        if (!v) continue;
        var pe = tn.parentElement;
        if (pe && pe.closest && pe.closest('script, style, textarea, input, select, option, button')) continue;
        if (v.indexOf('[') !== -1 && REF_TEST_RE.test(v)) {
          if (!pe || !pe.closest || !pe.closest('.bashair-ref, .ayah-ref, .quran-ref, .surah-ref')) {
            refHits.push(tn);
          }
        }
        if (v.indexOf('\u06DE') !== -1) {
          if (!pe || !pe.closest || !pe.closest('.rub-el-hizb, .rub-hizb-stack')) {
            rubHits.push(tn);
          }
        }
      }
      for (var r = 0; r < refHits.length; r++) {
        var rn = refHits[r];
        if (!rn.parentNode) continue;
        var parts = rn.nodeValue.split(REF_BRACKET_RE);
        if (parts.length < 2) continue;
        var frag = document.createDocumentFragment();
        for (var j = 0; j < parts.length; j++) {
          var seg = parts[j];
          if (!seg) continue;
          if (REF_TEST_RE.test(seg)) {
            var sp = document.createElement('span');
            sp.className = 'bashair-ref no-tajweed';
            sp.textContent = seg;
            frag.appendChild(sp);
          } else {
            frag.appendChild(document.createTextNode(seg));
          }
        }
        rn.parentNode.replaceChild(frag, rn);
      }
      for (var u = 0; u < rubHits.length; u++) {
        var un = rubHits[u];
        if (!un.parentNode) continue;
        var uParts = un.nodeValue.split(RUB_CHAR_RE);
        if (uParts.length < 2) continue;
        var uFrag = document.createDocumentFragment();
        for (var k = 0; k < uParts.length; k++) {
          var uSeg = uParts[k];
          if (!uSeg) continue;
          if (uSeg === '\u06DE') {
            var rsp = document.createElement('span');
            rsp.className = 'rub-el-hizb no-tajweed';
            rsp.setAttribute('data-lock-color', 'silver');
            rsp.textContent = '\u06DE';
            uFrag.appendChild(rsp);
          } else {
            uFrag.appendChild(document.createTextNode(uSeg));
          }
        }
        un.parentNode.replaceChild(uFrag, un);
      }
    }
  }

  function runUniversalSymbolWaqfLock() {
    var root = document.querySelector('.continuous-inner') || document.body;
    if (!root) return;

    wrapBareRefsAndRub(root);

    // Glue ALL inline waqf marks (.aw-sym-waqf, .waqf-mark) & stacked waqf+Rub-ul-Hizb (.rub-hizb-stack) to their preceding word
    var marks = root.querySelectorAll('.ayat-sym.aw-sym-waqf, .waqf-mark, .rub-hizb-stack');
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (m.classList.contains('rub-waqf-top')) continue;
      glueSymbolToPrecedingWord(m);
    }
  }

  function bootV883() {
    runUniversalSymbolWaqfLock();
    setTimeout(runUniversalSymbolWaqfLock, 160);
    setTimeout(runUniversalSymbolWaqfLock, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV883);
  } else {
    bootV883();
  }
})();
/* === AW_UNIVERSAL_SYMBOLS_WAQF_LOCK_V883_END === */
