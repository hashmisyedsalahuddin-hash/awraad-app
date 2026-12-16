(function () {
  var d = document.documentElement;
  var ls = null;
  try { ls = window.localStorage; } catch (e) {}

  // 1. Immediate boot & atomic pre-paint lock (keeps theme gradient visible at 0ms, hides unstyled/unshifted content)
  d.classList.add('aw-booting', 'aw-prepaint');
  try { var _lg = (ls && ls.getItem('awraad_app_lang')) || 'en'; if (['en','roman','ur','ml','hi'].indexOf(_lg) !== -1) d.setAttribute('data-aw-lang', _lg); } catch (e) {}

  // Inject 0ms atomic pre-paint + hash-section lock style BEFORE external CSS finishes
  var head = document.head || d;
  if (head && !document.getElementById('aw-prepaint-boot-css')) {
    var st = document.createElement('style');
    st.id = 'aw-prepaint-boot-css';
    var hashRule = '';
    try {
      var rawHash = (window.location && window.location.hash) ? window.location.hash.slice(1) : '';
      if (rawHash && /^[A-Za-z][A-Za-z0-9_-]{1,64}$/.test(rawHash) && rawHash !== 'top') {
        hashRule =
          'html.aw-prepaint .index-section,html.aw-prepaint .hizb-section,html.aw-prepaint .shijra-section{display:none!important}' +
          'html.aw-prepaint #' + rawHash + '{display:block!important}';
      }
    } catch (e) {}
    st.textContent =
      '@media screen{' +
      'html.aw-booting,html.aw-booting *,html.aw-booting *::before,html.aw-booting *::after{transition:none!important;animation:none!important}' +
      'html.aw-prepaint .continuous-frame,html.aw-prepaint #injected-app-navbar,html.aw-prepaint .awraad-bottom-dock,html.aw-prepaint .floating-reading-fab-group,html.aw-prepaint .autoscroll-bar{visibility:hidden!important;opacity:0!important}' +
      hashRule +
      '}';
    head.appendChild(st);
  }

  // Prevent browser auto scroll-bounce on hash/reload before layout & resume lock finish
  try {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  } catch (e) {}

  // 2. Restore Instant Theme Palette Snapshot at 0ms (zero white/dark flash)
  var s = null;
  try { s = JSON.parse((ls && ls.getItem('awraad_instant_boot_v1')) || 'null'); } catch (e) {}
  var hasCustomBg = !!(ls && ls.getItem('app_custom_bg'));
  var isDarkPref = !!(ls && ls.getItem('theme') === 'dark');

  /* AWRAAD_BOOT_AUTO66_GUARD_V1 */
  var _bootAutoOn = true;
  if (ls) {
    var _dynFlag = ls.getItem('awraad_dynamic_bg_enabled');
    var _ovUntilBoot = parseInt(ls.getItem('awraad_nav_override_until_v1') || '0', 10);
    if (_ovUntilBoot > 0 && Date.now() >= _ovUntilBoot) {
      _bootAutoOn = true;
    } else if (_dynFlag === 'false' || _dynFlag === '0' || _dynFlag === 'off') {
      _bootAutoOn = false;
    }
  }
  var _nowBoot = new Date();
  var _nowMinBoot = _nowBoot.getHours() * 60 + _nowBoot.getMinutes();
  var _srMinBoot = 360, _mgMinBoot = 1080;
  try {
    var _sunBoot = JSON.parse((ls && ls.getItem('awraad_sun_theme_times_v1')) || 'null');
    if (_sunBoot && typeof _sunBoot.sunriseMin === 'number' && typeof _sunBoot.maghribMin === 'number' && _sunBoot.sunriseMin < _sunBoot.maghribMin) {
      _srMinBoot = _sunBoot.sunriseMin;
      _mgMinBoot = _sunBoot.maghribMin;
    }
  } catch (e) {}
  var _autoDarkNow = !(_nowMinBoot >= _srMinBoot && _nowMinBoot < _mgMinBoot);
  var _staleBootSnap = !!(s && s.tokens && !hasCustomBg && _bootAutoOn && (!!s.dark !== _autoDarkNow));
  if (_staleBootSnap) {
    d.classList.toggle('dark-mode', _autoDarkNow);
    if (document.body) {
      document.body.classList.add('awraad-modern-ui');
      document.body.classList.toggle('dark-mode', _autoDarkNow);
    }
  } else if (s && s.tokens) {
    var dk = !!s.dark;
    d.classList.toggle('dark-mode', dk);
    if (s.id) d.setAttribute('data-aw-palette', s.id);
    if (s.hue) d.setAttribute('data-aw-hue', s.hue);
    for (var k in s.tokens) {
      if (Object.prototype.hasOwnProperty.call(s.tokens, k)) {
        if (k === '--aw-surface-card' && String(s.tokens[k]).indexOf('0.16') !== -1) continue;
        d.style.setProperty(k, s.tokens[k]);
      }
    }
    if (s.sc) {
      for (var sk in s.sc) {
        if (Object.prototype.hasOwnProperty.call(s.sc, sk)) d.style.setProperty(sk, s.sc[sk]);
      }
    }
    if (s.tokens['--aw-bg-gradient'] && !hasCustomBg) {
      d.style.background = s.tokens['--aw-bg-gradient'];
    }
    var syncBody = function (b) {
      if (!b) return;
      b.classList.add('awraad-modern-ui');
      b.classList.toggle('dark-mode', dk);
      if (s.id) b.setAttribute('data-aw-palette', s.id);
      if (s.hue) b.setAttribute('data-aw-hue', s.hue);
    };
    if (document.body) {
      syncBody(document.body);
    } else if (typeof MutationObserver !== 'undefined') {
      var bodyObs = new MutationObserver(function () {
        if (document.body) {
          syncBody(document.body);
          bodyObs.disconnect();
        }
      });
      bodyObs.observe(d, { childList: true });
    }
  } else if (isDarkPref) {
    d.classList.add('dark-mode');
  }

  // 3. Synchronously Restore ALL Font Families, Font Sizes, Line Height & Custom Colors at 0ms (Zero Font Flash)
  if (ls) {
    try {
      var arSz = ls.getItem('app_arabic_font_size') || ls.getItem('app_font_size');
      if (arSz && /^\d+(\.\d+)?$/.test(arSz)) {
        d.style.setProperty('--user-arabic-size', arSz + 'px');
        d.classList.add('custom-arabic-size-active');
      }
      var urSz = ls.getItem('app_urdu_font_size');
      if (urSz && /^\d+(\.\d+)?$/.test(urSz)) {
        d.style.setProperty('--user-urdu-size', urSz + 'px');
        d.classList.add('custom-urdu-size-active');
      }
      var lh = ls.getItem('app_line_height');
      if (lh && /^\d+(\.\d+)?$/.test(lh)) {
        d.style.setProperty('--user-line-height', String(lh));
        d.style.setProperty('--user-urdu-line-height', String(Math.max(1.75, +lh)));
        d.classList.add('custom-line-height-active');
      }
      var arFont = ls.getItem('app_arabic_font') || ls.getItem('app_content_font');
      if (arFont && arFont !== 'default') {
        d.style.setProperty('--user-arabic-font', arFont);
        d.classList.add('custom-arabic-font-active');
      }
      var rawUrFont = ls.getItem('app_urdu_font');
      var urFont = rawUrFont === "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif"
        ? "'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif"
        : rawUrFont;
      if (urFont && urFont !== 'default') {
        d.style.setProperty('--user-urdu-font', urFont);
        d.classList.add('custom-urdu-font-active');
      }
      var rawAppFont = ls.getItem('app_ui_font');
      var appFont = rawAppFont === "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif"
        ? "'Siasat Noori Nastaleeq', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif"
        : rawAppFont;
      if (appFont && appFont !== 'default') {
        d.style.setProperty('--user-app-font', appFont);
        d.classList.add('custom-app-font-active');
      }

      var cTxt = ls.getItem('app_custom_text');
      if (cTxt && /^#[0-9a-fA-F]{3,8}$/.test(cTxt)) {
        d.style.setProperty('--user-text-color', cTxt);
        d.classList.add('custom-text-active');
      }
      var cBg = ls.getItem('app_custom_bg');
      if (cBg && /^#[0-9a-fA-F]{3,8}$/.test(cBg)) {
        d.style.setProperty('--user-bg-color', cBg);
        d.style.background = cBg;
        d.classList.add('custom-bg-active');
      }

      // Restore cached font snapshot attributes/classes/vars
      var snap = null;
      try { snap = JSON.parse(ls.getItem('awraad_font_boot_v1') || 'null'); } catch (e) {}
      if (snap && typeof snap === 'object') {
        if (snap.vars) {
          for (var vk in snap.vars) {
            if (Object.prototype.hasOwnProperty.call(snap.vars, vk) && !d.style.getPropertyValue(vk)) {
              d.style.setProperty(vk, snap.vars[vk]);
            }
          }
        }
        if (snap.attrs) {
          for (var ak in snap.attrs) {
            if (Object.prototype.hasOwnProperty.call(snap.attrs, ak)) d.setAttribute(ak, snap.attrs[ak]);
          }
        }
        if (snap.classes && snap.classes.length) {
          for (var ci = 0; ci < snap.classes.length; ci++) d.classList.add(snap.classes[ci]);
        }
      }

      // Smart Tajweed Default Boot
      if (!ls.getItem('aw_tj_smart_default_v1')) {
        ls.setItem('app_tajweed_colors', hasCustomBg ? 'true' : 'false');
        ls.setItem('aw_tj_smart_default_v1', '1');
      }
      var tjPref = ls.getItem('app_tajweed_colors');
      var tjOff = (tjPref === null) ? !hasCustomBg : (tjPref === 'false');
      d.classList.toggle('tajweed-colors-off', tjOff);

      // Sacred Name Color Boot
      var sacredOn = ls.getItem('awraad_sacred_name_color') === 'on';
      d.classList.toggle('aw-sacred-off', !sacredOn);

      var saveSnap = function () {
        try {
          var out = { vars: {}, attrs: {}, classes: [] };
          var stList = d.style;
          for (var i = 0; i < stList.length; i++) {
            var prop = stList[i];
            if (prop && prop.indexOf('--') === 0 && /font|size|line|urdu|arabic|naskh|nastaliq/i.test(prop)) {
              out.vars[prop] = stList.getPropertyValue(prop).trim();
            }
          }
          for (var j = 0; j < d.attributes.length; j++) {
            var at = d.attributes[j];
            if (at && /^data-.*(font|size|line|urdu|arabic)/i.test(at.name)) {
              out.attrs[at.name] = at.value;
            }
          }
          d.classList.forEach(function (cl) {
            if (cl !== 'tajweed-colors-off' && /font|urdu|arabic|nastaliq|naskh|gulzar|amiri/i.test(cl)) {
              out.classes.push(cl);
            }
          });
          ls.setItem('awraad_font_boot_v1', JSON.stringify(out));
        } catch (e) {}
      };
      window.addEventListener('pagehide', saveSnap);
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') saveSnap();
      });
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { setTimeout(saveSnap, 500); });
      } else {
        setTimeout(saveSnap, 500);
      }
    } catch (e) {}
  }

  // 4. Atomic Reveal: wait for DOMContentLoaded (deferred scripts + navbar/banner/section switch done)
  //    AND bundled local fonts (capped at 160ms) + 1 rAF so ZERO flash, ZERO font jump, ZERO position shift occurs.
  var revealed = false;
  function revealNow() {
    if (revealed) return;
    revealed = true;
    d.classList.remove('aw-prepaint');
    requestAnimationFrame(function () {
      d.classList.remove('aw-booting');
    });
  }
  window.__awRevealPage = revealNow;

  function scheduleAtomicReveal() {
    var fontPromise = (document.fonts && document.fonts.ready)
      ? Promise.race([
          document.fonts.ready,
          new Promise(function (res) { setTimeout(res, 160); })
        ])
      : Promise.resolve();

    fontPromise.then(function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(revealNow);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleAtomicReveal, { once: true });
  } else {
    scheduleAtomicReveal();
  }

  // Hard failsafe: page can NEVER stay hidden even on slow/older WebViews
  setTimeout(revealNow, 260);
})();

/* === AW_PREPAINT_FAILSAFE_V1_START === */
(function () {
  function awReleasePrepaintFailsafe() {
    try {
      var root = document.documentElement;
      if (!root) return;
      if (root.classList.contains("aw-prepaint")) root.classList.remove("aw-prepaint");
      if (root.classList.contains("aw-booting")) root.classList.remove("aw-booting");
    } catch (e) {}
  }
  setTimeout(awReleasePrepaintFailsafe, 1400);
  window.addEventListener("load", function () {
    setTimeout(awReleasePrepaintFailsafe, 300);
  }, { once: true });
  window.addEventListener("pageshow", function (ev) {
    if (ev && ev.persisted) awReleasePrepaintFailsafe();
  });
})();
/* === AW_PREPAINT_FAILSAFE_V1_END === */

/* === AW_ANDROID_NAV_INSET_BOOT_V1_START === */
(function () {
  try {
    var ls = window.localStorage;
    var navIns = ls && ls.getItem('aw_android_nav_inset');
    if (navIns && /^\d{1,2}$/.test(navIns) && parseInt(navIns, 10) > 0) {
      var d = document.documentElement;
      d.style.setProperty('--aw-android-nav-inset', navIns + 'px');
      d.classList.add('aw-android-nav-visible');
    }
  } catch (e) {}
})();
/* === AW_ANDROID_NAV_INSET_BOOT_V1_END === */

/* === AW_FONT_LOCKED_MARKS_BOOT_V1_START === */
(function () {
  try {
    var ls = window.localStorage;
    if (!ls) return;
    var arFont = ls.getItem('app_arabic_font') || ls.getItem('app_content_font') || '';
    if (!arFont || arFont === 'default' || arFont === "'Amiri', serif") {
      document.documentElement.style.setProperty('--aw-iqlab-top', '0.20em');
      document.documentElement.style.setProperty('--aw-qutni-bottom', '0.04em');
      return;
    }
    var cache = JSON.parse(ls.getItem('aw_font_mark_offsets_v1') || '{}');
    var rec = cache && cache[arFont];
    if (rec && typeof rec.iqlabTop === 'string' && typeof rec.qutniBottom === 'string') {
      document.documentElement.style.setProperty('--aw-iqlab-top', rec.iqlabTop);
      document.documentElement.style.setProperty('--aw-qutni-bottom', rec.qutniBottom);
    }
  } catch (e) {}
})();
/* === AW_FONT_LOCKED_MARKS_BOOT_V1_END === */

/* === AW_ROYAL_SPLASH_BOOT_V844_START === */
(function () {
  try {
    var root = document.documentElement;
    var isNativeSplash = Boolean(
      window.AwraadNativeSplash ||
      (navigator.userAgent && navigator.userAgent.indexOf('AwraadNativeSplashV1') !== -1)
    );
    if (isNativeSplash || sessionStorage.getItem('awraad_splash_shown')) {
      root.classList.remove('awraad-splash-pending');
      var oldSt = document.getElementById('awraad-splash-preload-style');
      if (oldSt && oldSt.parentNode) oldSt.parentNode.removeChild(oldSt);
      if (isNativeSplash) {
        try { sessionStorage.setItem('awraad_splash_shown', '1'); } catch (e) {}
      }
      return;
    }
    root.classList.add('awraad-splash-pending');
    var pre = document.getElementById('awraad-splash-preload-style');
    if (pre && pre.parentNode) pre.parentNode.removeChild(pre);
    setTimeout(function () { root.classList.remove('awraad-splash-pending'); }, 11000);
  } catch (e) {}
})();
/* === AW_ROYAL_SPLASH_BOOT_V844_END === */

/* === AW_ARABIC_CALLIGRAPHY_BOOT_V882_START === */
(function () {
  try {
    var ls = window.localStorage;
    if (!ls) return;
    var af = ls.getItem('app_arabic_font') || ls.getItem('app_content_font') || '';
    var d = document.documentElement;
    var map = {
      "'Amiri Quran', 'Mirza', serif": 'arabic-style-muhaqqaq',
      "'Noto Naskh Arabic', serif": 'arabic-style-naskh',
      "'Mirza', serif": 'arabic-style-thuluth',
      "'Aref Ruqaa', serif": 'arabic-style-ruqaa',
      "'Reem Kufi', serif": 'arabic-style-kufi',
      "'Gulzar', serif": 'arabic-style-nastaliq'
    };
    var cls = map[af];
    if (cls) d.classList.add(cls);
  } catch (e) {}
})();
/* === AW_ARABIC_CALLIGRAPHY_BOOT_V882_END === */
