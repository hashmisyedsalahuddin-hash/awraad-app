(function(){
var d=document.documentElement;d.classList.add('aw-booting');
var s=null;try{s=JSON.parse(localStorage.getItem('awraad_instant_boot_v1')||'null')}catch(e){}
if(s&&s.tokens){
var dk=!!s.dark;d.classList.toggle('dark-mode',dk);
if(s.id)d.setAttribute('data-aw-palette',s.id);
if(s.hue)d.setAttribute('data-aw-hue',s.hue);
for(var k in s.tokens)if(s.tokens.hasOwnProperty(k))d.style.setProperty(k,s.tokens[k]);
if(s.sc)for(var k in s.sc)if(s.sc.hasOwnProperty(k))d.style.setProperty(k,s.sc[k]);
if(s.tokens['--aw-bg-gradient']&&!localStorage.getItem('app_custom_bg'))d.style.background=s.tokens['--aw-bg-gradient'];
var sb=function(b){if(!b)return;b.classList.add('awraad-modern-ui');b.classList.toggle('dark-mode',dk);if(s.id)b.setAttribute('data-aw-palette',s.id);if(s.hue)b.setAttribute('data-aw-hue',s.hue)};
if(document.body)sb(document.body);
else if(typeof MutationObserver!=='undefined'){var o=new MutationObserver(function(){if(document.body){sb(document.body);o.disconnect()}});o.observe(d,{childList:true})}
}
var fn=function(){requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.remove('aw-booting')})})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn);else fn();
})();
/* === AW_FONT_BOOT_START === */
(function(){
  try {
    var d = document.documentElement;
    var ls = window.localStorage;
    if (!ls) return;
    var arSz = ls.getItem('app_arabic_font_size') || ls.getItem('app_font_size');
    if (arSz && /^\d+(\.\d+)?$/.test(arSz)) d.style.setProperty('--user-arabic-size', arSz + 'px');
    var urSz = ls.getItem('app_urdu_font_size');
    if (urSz && /^\d+(\.\d+)?$/.test(urSz)) d.style.setProperty('--user-urdu-size', urSz + 'px');
    var lh = ls.getItem('app_line_height');
    if (lh && /^\d+(\.\d+)?$/.test(lh)) {
      d.style.setProperty('--user-line-height', String(lh));
      d.style.setProperty('--user-urdu-line-height', String(Math.max(1.75, +lh)));
    }
    if (ls.getItem('app_tajweed_colors') === 'false') d.classList.add('tajweed-colors-off');
    var cTxt = ls.getItem('app_custom_text');
    if (cTxt && /^#[0-9a-fA-F]{3,8}$/.test(cTxt)) d.style.setProperty('--user-text-color', cTxt);
    var cBg = ls.getItem('app_custom_bg');
    if (cBg && /^#[0-9a-fA-F]{3,8}$/.test(cBg)) d.style.setProperty('--user-bg-color', cBg);

    var snap = null;
    try { snap = JSON.parse(ls.getItem('awraad_font_boot_v1') || 'null'); } catch(e){}
    if (snap && typeof snap === 'object') {
      if (snap.vars) {
        for (var k in snap.vars) {
          if (Object.prototype.hasOwnProperty.call(snap.vars, k) && !d.style.getPropertyValue(k)) {
            d.style.setProperty(k, snap.vars[k]);
          }
        }
      }
      if (snap.attrs) {
        for (var a in snap.attrs) {
          if (Object.prototype.hasOwnProperty.call(snap.attrs, a)) d.setAttribute(a, snap.attrs[a]);
        }
      }
      if (snap.classes && snap.classes.length) {
        for (var i = 0; i < snap.classes.length; i++) d.classList.add(snap.classes[i]);
      }
    }

    var saveSnap = function() {
      try {
        var out = { vars: {}, attrs: {}, classes: [] };
        var st = d.style;
        for (var i = 0; i < st.length; i++) {
          var prop = st[i];
          if (prop && prop.indexOf('--') === 0 && /font|size|line|urdu|arabic|naskh|nastaliq/i.test(prop)) {
            out.vars[prop] = st.getPropertyValue(prop).trim();
          }
        }
        for (var j = 0; j < d.attributes.length; j++) {
          var at = d.attributes[j];
          if (at && /^data-.*(font|size|line|urdu|arabic)/i.test(at.name)) {
            out.attrs[at.name] = at.value;
          }
        }
        d.classList.forEach(function(cl) {
          if (cl !== 'tajweed-colors-off' && /font|urdu|arabic|nastaliq|naskh|gulzar|amiri/i.test(cl)) {
            out.classes.push(cl);
          }
        });
        ls.setItem('awraad_font_boot_v1', JSON.stringify(out));
      } catch(e){}
    };
    window.addEventListener('pagehide', saveSnap);
    document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') saveSnap(); });
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function(){ setTimeout(saveSnap, 500); });
    } else {
      setTimeout(saveSnap, 500);
    }
  } catch(e){}
})();
/* === AW_FONT_BOOT_END === */
/* === AW_SMART_TAJWEED_BOOT_START === */
(function(){
  try {
    var d = document.documentElement;
    var ls = window.localStorage;
    if (!ls) return;
    var hasCustomBg = !!ls.getItem('app_custom_bg');
    if (!ls.getItem('aw_tj_smart_default_v1')) {
      ls.setItem('app_tajweed_colors', hasCustomBg ? 'true' : 'false');
      ls.setItem('aw_tj_smart_default_v1', '1');
    }
    var tjPref = ls.getItem('app_tajweed_colors');
    var tjOff = (tjPref === null) ? !hasCustomBg : (tjPref === 'false');
    d.classList.toggle('tajweed-colors-off', tjOff);
  } catch(e){}
})();
/* === AW_SMART_TAJWEED_BOOT_END === */
/* === AW_SACRED_TAJWEED_BOOT_SYNC_V1_START === */
(function () {
  try {
    var d = document.documentElement;
    var ls = window.localStorage;
    if (!ls) return;
    var sacredOff = ls.getItem('awraad_sacred_name_color') !== 'on';
    var hasCustomBg = !!ls.getItem('app_custom_bg');
    var tjPref = ls.getItem('app_tajweed_colors');
    var tjOff = (tjPref === null) ? !hasCustomBg : (tjPref === 'false');
    d.classList.toggle('aw-sacred-off', sacredOff);
    d.classList.toggle('tajweed-colors-off', tjOff);
    var syncBody = function (b) {
      if (!b) return;
      b.classList.toggle('aw-sacred-off', sacredOff);
      b.classList.toggle('tajweed-colors-off', tjOff);
    };
    if (document.body) {
      syncBody(document.body);
    } else if (typeof MutationObserver !== 'undefined') {
      var mo = new MutationObserver(function () {
        if (document.body) {
          syncBody(document.body);
          mo.disconnect();
        }
      });
      mo.observe(d, { childList: true });
    }
  } catch (e) {}
})();
/* === AW_SACRED_TAJWEED_BOOT_SYNC_V1_END === */
