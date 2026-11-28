/* === AWRAAD_SMART_CONTRAST_START === */
(function(){
var _st={rgb:[18,22,38],dark:true,fam:'neutral'},_ver=1,_raf=0;
var SK='script,style,noscript,svg,button,input,select,textarea,option,.aw-palette-chip,.aw-palette-strip,.aw-theme-seg,nav,.bottom-dock,.navbar,.top-nav,.scroll-btn,.fab,.toast';
function pRgb(s){if(!s)return null;var m=String(s).match(/#([0-9a-f]{3}|[0-9a-f]{6})/i);if(m){var h=m[1];if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}m=String(s).match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return m?[+m[1],+m[2],+m[3]]:null}
function toHsl(c){var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0,l=(mx+mn)/2,s=d?d/(l>.5?2-mx-mn:mx+mn):0;if(d)h=mx===r?((g-b)/d+(g<b?6:0))*60:(mx===g?((b-r)/d+2)*60:((r-g)/d+4)*60);return[h,s,l]}
function lum(c){var a=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function cr(a,b){var l1=lum(a),l2=lum(b);return(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)}
function fam(z){var h=z[0],s=z[1],l=z[2];if(s<.16||l<.08||l>.94)return'neutral';if(h>=252||h<=24)return'red-purple';if(h<72)return'amber-gold';if(h<=172)return'green';return'blue-teal'}
function bl(f,b,a){return[Math.round(f[0]*a+b[0]*(1-a)),Math.round(f[1]*a+b[1]*(1-a)),Math.round(f[2]*a+b[2]*(1-a))]}
function pLg(bi){if(!bi||bi.indexOf('linear-gradient')===-1||bi.indexOf('repeating-linear')!==-1)return null;var re=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/g,m,r=0,g=0,b=0,as=0,n=0;while((m=re.exec(bi))!==null){var a=m[4]===undefined?1:parseFloat(m[4]);if(a>=.2){r+=+m[1];g+=+m[2];b+=+m[3];as+=a;n++}}return n?[Math.round(r/n),Math.round(g/n),Math.round(b/n),as/n]:null}
function pMet(fh,bf,dk){var h=fh[0];if(dk){if(bf==='red-purple')return h>=252&&h<305?'#F6C98E':(h>=305&&h<342?'#EEF5FC':'#F8E18E');if(bf==='green')return h<125?'#EEF5FC':'#F8E18E';if(bf==='blue-teal')return h<210?'#F8E18E':'#EEF5FC';if(bf==='amber-gold')return h<45?'#EEF5FC':'#A8EEFF';return'#F8E18E'}if(bf==='red-purple')return h>=252&&h<305?'#0B5E36':(h>=305&&h<342?'#0E2D63':'#6B3B00');if(bf==='green')return h<125?'#0E2D63':'#6B3B00';if(bf==='blue-teal')return h<210?'#6B3B00':'#7A1628';if(bf==='amber-gold')return h<45?'#0E2D63':'#0B5E36';return'#142030'}
function scan(rst){
if(!document.body||document.body.classList.contains('custom-text-active'))return;
if(rst){var pr=document.querySelectorAll('[data-aw-sc="1"]');for(var p=0;p<pr.length;p++){var o=pr[p],oc=o.getAttribute('data-aw-oc'),ot=o.getAttribute('data-aw-ot');if(oc)o.style.color=oc;else o.style.removeProperty('color');if(ot)o.style.textShadow=ot;else o.style.removeProperty('text-shadow');o.removeAttribute('data-aw-sc')}}
var pD=document.body.classList.contains('dark-mode')||document.documentElement.classList.contains('dark-mode');
var base=pD?(_st.dark?_st.rgb:[18,22,38]):(!_st.dark?_st.rgb:[248,246,240]);
var bc=typeof Map!=='undefined'?new Map():null;
function gBg(nd){if(!nd||nd===document.documentElement)return base;if(bc&&bc.has(nd))return bc.get(nd);var c=(nd===document.body)?base.slice():gBg(nd.parentElement).slice(),cs=getComputedStyle(nd),m=cs.backgroundColor.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);if(m){var a=m[4]===undefined?1:parseFloat(m[4]);if(a>=.08&&nd!==document.body)c=bl([+m[1],+m[2],+m[3]],c,a)}if(!nd.classList||!nd.classList.contains('ruled-text')){var gc=pLg(cs.backgroundImage);if(gc)c=bl(gc,c,gc[3])}if(bc)bc.set(nd,c);return c}
var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:function(n){if(n.nodeType===1){if(n.matches&&n.matches(SK))return NodeFilter.FILTER_REJECT;if(n.hidden||(n.style&&n.style.display==='none'))return NodeFilter.FILTER_REJECT;if(n!==document.body&&n.offsetParent===null&&getComputedStyle(n).position!=='fixed')return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_SKIP}return(n.nodeValue&&n.nodeValue.trim())?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}},false);
var fx=[],tn;
while((tn=tw.nextNode())){var el=tn.parentElement;if(!el||el._awScV===_ver)continue;el._awScV=_ver;var cs=getComputedStyle(el);if(cs.visibility==='hidden')continue;var fg=pRgb(cs.color);if(!fg)continue;var eb=gBg(el),eh=toHsl(eb),ed=lum(eb)<.34,ef=fam(eh),fh=toHsl(fg),ff=fam(fh),dh=Math.min(Math.abs(fh[0]-eh[0]),360-Math.abs(fh[0]-eh[0])),rt=cr(fg,eb);if(((ef!=='neutral'&&ff!=='neutral')&&(ff===ef||dh<=50))||(fh[1]>=.16&&rt<5.4)||rt<4.5){fx.push([el,ff==='neutral'?(ed?'#FFFDF7':'#0B141A'):pMet(fh,ef,ed),ed])}}
for(var k=0;k<fx.length;k++){var it=fx[k],t=it[0];if(!t.hasAttribute('data-aw-oc')){t.setAttribute('data-aw-oc',t.style.color||'');t.setAttribute('data-aw-ot',t.style.textShadow||'')}t.style.setProperty('color',it[1],'important');t.style.setProperty('text-shadow',it[2]?'0 1px 2px rgba(0,0,0,0.85)':'none','important');t.setAttribute('data-aw-sc','1')}
}
function kick(){if(_raf)return;_raf=requestAnimationFrame(function(){_raf=0;scan(false)})}
window.awApplySmartContrast=function(pal,mode){
if(!pal)return;var dk=(mode==='night'),rgb=pRgb(dk?pal.swatchNight:pal.swatchDay)||pRgb(pal[mode]&&pal[mode]['--aw-bg-gradient'])||(dk?[18,22,38]:[248,246,240]),f=fam(toHsl(rgb));
_st={rgb:rgb,dark:dk,fam:f};var r=document.documentElement;r.setAttribute('data-aw-hue',f);if(document.body)document.body.setAttribute('data-aw-hue',f);
var mp=(dk?{'red-purple':['#F8E18E','#72F2A1','#F6C98E'],'green':['#FF949E','#F8E18E','#D4C2FF'],'blue-teal':['#FFA09E','#84F5B4','#F8E18E'],'amber-gold':['#9CEBFF','#84F5B4','#EEF5FC'],'neutral':['#FF8A95','#72F2A1','#D0BAFF']}:{'red-purple':['#6B3B00','#0B5E36','#0E2D63'],'green':['#A61626','#6B3B00','#541880'],'blue-teal':['#A61626','#0B5E36','#6B3B00'],'amber-gold':['#0E2D63','#0B5E36','#541880'],'neutral':['#B71C1C','#146C2E','#5E1789']})[f];
var sc={'--aw-sc-red':mp[0],'--aw-sc-green':mp[1],'--aw-sc-purple':mp[2]};
r.style.setProperty('--aw-sc-red',mp[0]);r.style.setProperty('--aw-sc-green',mp[1]);r.style.setProperty('--aw-sc-purple',mp[2]);
var tk=pal[mode]||{};if(tk['--aw-bg-gradient']&&!localStorage.getItem('app_custom_bg'))r.style.background=tk['--aw-bg-gradient'];else r.style.removeProperty('background');
try{localStorage.setItem('awraad_instant_boot_v1',JSON.stringify({id:pal.id,dark:dk,hue:f,tokens:tk,sc:sc}))}catch(e){}
_ver++;if(document.body)scan(true);
};
document.addEventListener('DOMContentLoaded',function(){scan(false)});
window.addEventListener('pageshow',kick);
document.addEventListener('click',kick,true);
if(typeof MutationObserver!=='undefined'){var ob=new MutationObserver(kick),go=function(){if(document.body)ob.observe(document.body,{childList:true,subtree:true})};if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
})();
/* === AWRAAD_SMART_CONTRAST_END === */

/* =========================================================================
   AWRAAD E ALAVIYA NOORIYA — MODERN UI TEMPLATE ENGINE
   8 Coordinated Day/Night Palettes + 6 AM/6 PM Switch + Bottom Dock + Categorized Settings
   ========================================================================= */
(function () {
    'use strict';

    if (window.__AWRAAD_MODERN_UI_LOADED__) return;
    window.__AWRAAD_MODERN_UI_LOADED__ = true;

    var STORAGE_DYNAMIC = 'awraad_dynamic_bg_enabled';
    var STORAGE_MANUAL_MODE = 'awraad_manual_mode';
    var STORAGE_MANUAL_PALETTE = 'awraad_manual_palette_idx';
    var STORAGE_DAILY_MAP = 'awraad_daily_palette_map_v1';

    var PALETTES = [
        {
            id: 'imperial-emerald',
            name: 'Imperial Emerald & Ivory',
            swatchDay: '#E7EFE5',
            swatchNight: '#0B3A2E',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8FAF4 0%, #EEF4EA 52%, #E2ECE0 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(212, 175, 55, 0.14) 0%, transparent 52%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.86)',
                '--aw-surface-modal': 'rgba(249, 252, 248, 0.97)',
                '--aw-border-subtle': 'rgba(13, 67, 52, 0.14)',
                '--aw-border-gold': 'rgba(186, 146, 42, 0.50)',
                '--aw-text-primary': '#0F2A22',
                '--aw-text-secondary': '#3B584E',
                '--aw-text-muted': '#5B746B',
                '--aw-text-arabic': '#093226',
                '--aw-accent-gold': '#A77E1D',
                '--aw-pill-bg': 'rgba(14, 90, 68, 0.09)',
                '--aw-control-bg': 'rgba(13, 67, 52, 0.06)',
                '--aw-dock-bg': 'rgba(251, 253, 250, 0.93)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(10, 46, 36, 0.16), inset 0 1px 0 rgba(255,255,255,0.88)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #072820 0%, #0D3C30 42%, #0A252B 78%, #071920 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 6%, rgba(45, 196, 149, 0.24) 0%, rgba(212, 175, 55, 0.10) 34%, transparent 66%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 88% 85%, rgba(212, 175, 55, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(19, 69, 55, 0.76), rgba(10, 39, 36, 0.84))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(12, 46, 38, 0.97), rgba(9, 28, 34, 0.98))',
                '--aw-border-subtle': 'rgba(167, 243, 208, 0.16)',
                '--aw-border-gold': 'rgba(218, 182, 74, 0.56)',
                '--aw-text-primary': '#F3FAF6',
                '--aw-text-secondary': '#C5DFD5',
                '--aw-text-muted': '#96B8AC',
                '--aw-text-arabic': '#FDF5DB',
                '--aw-accent-gold': '#EED078',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.07)',
                '--aw-dock-bg': 'rgba(8, 34, 29, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'royal-sapphire',
            name: 'Royal Sapphire & Alabaster',
            swatchDay: '#EBF1F8',
            swatchNight: '#102A4C',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8FAFD 0%, #EDF3FA 52%, #E2ECF7 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 10%, rgba(255, 255, 255, 0.85) 0%, transparent 60%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 84% 88%, rgba(196, 160, 62, 0.13) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(249, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(22, 54, 96, 0.14)',
                '--aw-border-gold': 'rgba(182, 144, 44, 0.48)',
                '--aw-text-primary': '#10243C',
                '--aw-text-secondary': '#3B5370',
                '--aw-text-muted': '#5D7491',
                '--aw-text-arabic': '#0D2A4A',
                '--aw-accent-gold': '#A37B1C',
                '--aw-pill-bg': 'rgba(20, 60, 108, 0.08)',
                '--aw-control-bg': 'rgba(20, 60, 108, 0.06)',
                '--aw-dock-bg': 'rgba(250, 252, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(14, 38, 72, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #091B33 0%, #113058 45%, #0D2640 78%, #071525 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 20% 8%, rgba(96, 165, 250, 0.25) 0%, rgba(212, 175, 55, 0.11) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(226, 190, 92, 0.18) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(21, 56, 98, 0.76), rgba(11, 30, 56, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(14, 37, 68, 0.97), rgba(8, 22, 42, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.17)',
                '--aw-border-gold': 'rgba(222, 186, 82, 0.56)',
                '--aw-text-primary': '#F3F7FD',
                '--aw-text-secondary': '#C8D9EE',
                '--aw-text-muted': '#96B0CE',
                '--aw-text-arabic': '#FDF5DE',
                '--aw-accent-gold': '#F0D37E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(10, 26, 48, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'sandalwood-bronze',
            name: 'Sandalwood Parchment & Bronze',
            swatchDay: '#F4ECDD',
            swatchNight: '#332216',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FCF8F0 0%, #F5ECDC 52%, #ECE0CA 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 252, 245, 0.82) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 85% 90%, rgba(192, 145, 48, 0.16) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.88)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(98, 70, 32, 0.15)',
                '--aw-border-gold': 'rgba(184, 138, 40, 0.52)',
                '--aw-text-primary': '#2B1F12',
                '--aw-text-secondary': '#5E4B35',
                '--aw-text-muted': '#7D6850',
                '--aw-text-arabic': '#1E2D24',
                '--aw-accent-gold': '#9C7117',
                '--aw-pill-bg': 'rgba(168, 124, 34, 0.12)',
                '--aw-control-bg': 'rgba(110, 80, 38, 0.07)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 48, 16, 0.17), inset 0 1px 0 rgba(255,255,255,0.85)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #21160F 0%, #382517 44%, #261B16 78%, #16100D 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(232, 186, 98, 0.24) 0%, rgba(180, 120, 48, 0.12) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 84% 86%, rgba(212, 175, 55, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(64, 43, 28, 0.78), rgba(34, 23, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(46, 31, 21, 0.97), rgba(26, 18, 13, 0.98))',
                '--aw-border-subtle': 'rgba(246, 218, 165, 0.17)',
                '--aw-border-gold': 'rgba(226, 185, 84, 0.58)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D27C',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(30, 20, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 236, 195, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'celadon-pine',
            name: 'Celadon Silk & Deep Pine',
            swatchDay: '#E4F3ED',
            swatchNight: '#0B3532',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F3FBF8 0%, #E6F4EE 52%, #D9ECE5 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 255, 255, 0.84) 0%, transparent 60%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(18, 128, 102, 0.10) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.87)',
                '--aw-surface-modal': 'rgba(246, 252, 249, 0.97)',
                '--aw-border-subtle': 'rgba(12, 74, 64, 0.14)',
                '--aw-border-gold': 'rgba(182, 146, 44, 0.48)',
                '--aw-text-primary': '#0D2C28',
                '--aw-text-secondary': '#345B55',
                '--aw-text-muted': '#547872',
                '--aw-text-arabic': '#083630',
                '--aw-accent-gold': '#A37C1B',
                '--aw-pill-bg': 'rgba(14, 102, 86, 0.09)',
                '--aw-control-bg': 'rgba(14, 102, 86, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 251, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 52, 46, 0.16), inset 0 1px 0 rgba(255,255,255,0.88)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #062524 0%, #0C3F3B 45%, #092E32 78%, #061A1E 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 24% 8%, rgba(52, 211, 185, 0.22) 0%, rgba(212, 175, 55, 0.10) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 84% 86%, rgba(212, 175, 55, 0.19) 0%, transparent 54%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(16, 72, 68, 0.76), rgba(9, 40, 42, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(11, 48, 46, 0.97), rgba(7, 28, 32, 0.98))',
                '--aw-border-subtle': 'rgba(153, 246, 228, 0.16)',
                '--aw-border-gold': 'rgba(218, 182, 76, 0.56)',
                '--aw-text-primary': '#F1FBF9',
                '--aw-text-secondary': '#C0E2DC',
                '--aw-text-muted': '#8FB7B0',
                '--aw-text-arabic': '#FDF5DC',
                '--aw-accent-gold': '#EED078',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(7, 32, 33, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'pearl-velvet',
            name: 'Pearl Rose & Velvet Plum',
            swatchDay: '#F7EEF0',
            swatchNight: '#351526',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FDF8F9 0%, #F7ECEF 52%, #EFE1E6 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(206, 162, 68, 0.14) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.88)',
                '--aw-surface-modal': 'rgba(253, 249, 250, 0.97)',
                '--aw-border-subtle': 'rgba(98, 42, 64, 0.14)',
                '--aw-border-gold': 'rgba(186, 142, 48, 0.50)',
                '--aw-text-primary': '#2D1420',
                '--aw-text-secondary': '#5F3B4C',
                '--aw-text-muted': '#805E6E',
                '--aw-text-arabic': '#261422',
                '--aw-accent-gold': '#A4781F',
                '--aw-pill-bg': 'rgba(128, 48, 82, 0.09)',
                '--aw-control-bg': 'rgba(104, 42, 68, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 22, 46, 0.16), inset 0 1px 0 rgba(255,255,255,0.88)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #240D1B 0%, #3E182D 45%, #2A1426 78%, #180B16 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(244, 152, 184, 0.22) 0%, rgba(212, 175, 55, 0.12) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 85% 86%, rgba(226, 184, 96, 0.19) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(72, 28, 52, 0.78), rgba(38, 16, 32, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 20, 38, 0.97), rgba(28, 12, 24, 0.98))',
                '--aw-border-subtle': 'rgba(251, 207, 232, 0.17)',
                '--aw-border-gold': 'rgba(226, 184, 92, 0.56)',
                '--aw-text-primary': '#FDF5F8',
                '--aw-text-secondary': '#E2C6D3',
                '--aw-text-muted': '#B895A7',
                '--aw-text-arabic': '#FFF4DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 240, 246, 0.08)',
                '--aw-dock-bg': 'rgba(34, 13, 26, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 224, 236, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'warm-linen-teal',
            name: 'Warm Linen & Midnight Teal',
            swatchDay: '#F3EFE6',
            swatchNight: '#0C3240',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FAF8F2 0%, #F1EDE2 52%, #E8E3D5 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 250, 0.84) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(16, 98, 112, 0.10) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 254, 250, 0.88)',
                '--aw-surface-modal': 'rgba(252, 250, 245, 0.97)',
                '--aw-border-subtle': 'rgba(24, 72, 82, 0.14)',
                '--aw-border-gold': 'rgba(182, 142, 42, 0.50)',
                '--aw-text-primary': '#132A30',
                '--aw-text-secondary': '#3E5A62',
                '--aw-text-muted': '#617A81',
                '--aw-text-arabic': '#0D3036',
                '--aw-accent-gold': '#A37918',
                '--aw-pill-bg': 'rgba(16, 86, 102, 0.09)',
                '--aw-control-bg': 'rgba(16, 86, 102, 0.06)',
                '--aw-dock-bg': 'rgba(252, 250, 246, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 52, 62, 0.16), inset 0 1px 0 rgba(255,255,255,0.88)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #07222D 0%, #0E3C4C 45%, #0B2B3B 78%, #061721 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(56, 189, 212, 0.24) 0%, rgba(212, 175, 55, 0.11) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 85% 86%, rgba(212, 175, 55, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(18, 66, 84, 0.76), rgba(10, 38, 52, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(12, 46, 60, 0.97), rgba(8, 27, 38, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(222, 186, 82, 0.56)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2DEE6',
                '--aw-text-muted': '#8FB4C0',
                '--aw-text-arabic': '#FDF5DC',
                '--aw-accent-gold': '#F0D27C',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(8, 30, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'moonstone-indigo',
            name: 'Moonstone Mist & Indigo',
            swatchDay: '#ECEEF7',
            swatchNight: '#1D1D48',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8F9FD 0%, #ECEEF8 52%, #E2E5F3 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(202, 164, 62, 0.13) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(249, 250, 255, 0.97)',
                '--aw-border-subtle': 'rgba(42, 46, 98, 0.14)',
                '--aw-border-gold': 'rgba(182, 146, 46, 0.48)',
                '--aw-text-primary': '#1A1E3D',
                '--aw-text-secondary': '#454B72',
                '--aw-text-muted': '#676E94',
                '--aw-text-arabic': '#161D42',
                '--aw-accent-gold': '#A37B1D',
                '--aw-pill-bg': 'rgba(46, 52, 118, 0.08)',
                '--aw-control-bg': 'rgba(46, 52, 118, 0.06)',
                '--aw-dock-bg': 'rgba(250, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(28, 32, 78, 0.16), inset 0 1px 0 rgba(255,255,255,0.88)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #121230 0%, #222354 45%, #171B3E 78%, #0C0E24 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(129, 140, 248, 0.25) 0%, rgba(212, 175, 55, 0.11) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 85% 86%, rgba(224, 186, 86, 0.19) 0%, transparent 54%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(40, 42, 92, 0.78), rgba(20, 22, 52, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(28, 30, 68, 0.97), rgba(15, 17, 40, 0.98))',
                '--aw-border-subtle': 'rgba(199, 210, 254, 0.17)',
                '--aw-border-gold': 'rgba(222, 186, 82, 0.56)',
                '--aw-text-primary': '#F5F6FE',
                '--aw-text-secondary': '#CBD0EE',
                '--aw-text-muted': '#9BA2CA',
                '--aw-text-arabic': '#FDF5DE',
                '--aw-accent-gold': '#F0D37E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(18, 20, 46, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(224, 231, 255, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'champagne-onyx',
            name: 'Champagne Cream & Onyx',
            swatchDay: '#F6F2E8',
            swatchNight: '#1D2224',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FDFBF6 0%, #F5F0E4 52%, #ECE5D5 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 255, 252, 0.86) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(204, 162, 52, 0.16) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 254, 250, 0.89)',
                '--aw-surface-modal': 'rgba(253, 251, 246, 0.97)',
                '--aw-border-subtle': 'rgba(54, 58, 52, 0.14)',
                '--aw-border-gold': 'rgba(184, 144, 42, 0.54)',
                '--aw-text-primary': '#1E211F',
                '--aw-text-secondary': '#4C524E',
                '--aw-text-muted': '#6E7470',
                '--aw-text-arabic': '#122820',
                '--aw-accent-gold': '#9E7616',
                '--aw-pill-bg': 'rgba(176, 134, 34, 0.11)',
                '--aw-control-bg': 'rgba(42, 46, 44, 0.06)',
                '--aw-dock-bg': 'rgba(253, 251, 246, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(32, 34, 28, 0.16), inset 0 1px 0 rgba(255,255,255,0.9)',
                '--aw-gloss-opacity': '0.55'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #14181A 0%, #232A2C 45%, #192022 78%, #0E1214 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(226, 192, 96, 0.22) 0%, rgba(180, 196, 192, 0.10) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(212, 175, 55, 0.22) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(44, 51, 54, 0.78), rgba(24, 29, 31, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(32, 38, 40, 0.97), rgba(18, 22, 24, 0.98))',
                '--aw-border-subtle': 'rgba(229, 231, 235, 0.15)',
                '--aw-border-gold': 'rgba(226, 188, 84, 0.60)',
                '--aw-text-primary': '#F7F8F7',
                '--aw-text-secondary': '#CFD6D4',
                '--aw-text-muted': '#9BA5A3',
                '--aw-text-arabic': '#FFF5D9',
                '--aw-accent-gold': '#F2D47E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(20, 25, 27, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(255, 246, 214, 0.14)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'royal-cobalt-gold',
            name: 'Royal Cobalt & Gold',
            swatchDay: '#DCEBFF',
            swatchNight: '#091E4A',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F4F9FF 0%, #DCEBFF 52%, #B8D8FF 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(37, 99, 235, 0.28) 0%, rgba(255, 255, 255, 0.72) 42%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(212, 175, 55, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(248, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(13, 59, 140, 0.15)',
                '--aw-border-gold': 'rgba(186, 146, 42, 0.56)',
                '--aw-text-primary': '#0A1F4A',
                '--aw-text-secondary': '#23427A',
                '--aw-text-muted': '#4F6B9E',
                '--aw-text-arabic': '#07183B',
                '--aw-accent-gold': '#A37812',
                '--aw-pill-bg': 'rgba(13, 59, 140, 0.09)',
                '--aw-control-bg': 'rgba(13, 59, 140, 0.06)',
                '--aw-dock-bg': 'rgba(248, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(10, 34, 82, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                '--aw-gloss-opacity': '0.68'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #030B1E 0%, #091E4A 45%, #1759C4 82%, #0B2D6E 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 6%, rgba(96, 165, 250, 0.36) 0%, rgba(212, 175, 55, 0.14) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(245, 213, 118, 0.22) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(19, 58, 128, 0.78), rgba(7, 22, 56, 0.87))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(10, 31, 74, 0.97), rgba(5, 15, 38, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.19)',
                '--aw-border-gold': 'rgba(234, 194, 82, 0.64)',
                '--aw-text-primary': '#F5F8FF',
                '--aw-text-secondary': '#C8DCFA',
                '--aw-text-muted': '#96B0DC',
                '--aw-text-arabic': '#FFF6DC',
                '--aw-accent-gold': '#F5D576',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 18, 44, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.17)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'olive-forest-velvet',
            name: 'Olive & Forest Velvet',
            swatchDay: '#DFEBDA',
            swatchNight: '#2F421B',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F4F8F2 0%, #DFEBDA 52%, #C4DABC 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 255, 255, 0.82) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(184, 142, 42, 0.15) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 252, 0.88)',
                '--aw-surface-modal': 'rgba(248, 252, 246, 0.97)',
                '--aw-border-subtle': 'rgba(47, 66, 27, 0.15)',
                '--aw-border-gold': 'rgba(184, 144, 42, 0.52)',
                '--aw-text-primary': '#1A2610',
                '--aw-text-secondary': '#42572E',
                '--aw-text-muted': '#61784B',
                '--aw-text-arabic': '#13240C',
                '--aw-accent-gold': '#9C7316',
                '--aw-pill-bg': 'rgba(47, 66, 27, 0.09)',
                '--aw-control-bg': 'rgba(47, 66, 27, 0.06)',
                '--aw-dock-bg': 'rgba(249, 253, 247, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(24, 38, 12, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #04261B 0%, #17210D 45%, #2F421B 78%, #0A4F38 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(132, 189, 64, 0.22) 0%, rgba(212, 175, 55, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(232, 212, 138, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(44, 64, 24, 0.78), rgba(16, 32, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(28, 42, 16, 0.97), rgba(12, 24, 12, 0.98))',
                '--aw-border-subtle': 'rgba(217, 249, 157, 0.16)',
                '--aw-border-gold': 'rgba(226, 192, 86, 0.58)',
                '--aw-text-primary': '#F5FAF2',
                '--aw-text-secondary': '#CFE0C5',
                '--aw-text-muted': '#9DB591',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#F0D47E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(14, 26, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'amethyst-lavender-royal',
            name: 'Amethyst & Lavender Royal',
            swatchDay: '#ECE2FA',
            swatchNight: '#3B1766',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF6FF 0%, #ECE2FA 52%, #D9C7F5 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(196, 154, 62, 0.14) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 255, 0.88)',
                '--aw-surface-modal': 'rgba(251, 248, 255, 0.97)',
                '--aw-border-subtle': 'rgba(66, 26, 112, 0.14)',
                '--aw-border-gold': 'rgba(184, 144, 44, 0.50)',
                '--aw-text-primary': '#22103B',
                '--aw-text-secondary': '#4E3573',
                '--aw-text-muted': '#705894',
                '--aw-text-arabic': '#1B0B2E',
                '--aw-accent-gold': '#A1771A',
                '--aw-pill-bg': 'rgba(84, 26, 105, 0.09)',
                '--aw-control-bg': 'rgba(84, 26, 105, 0.06)',
                '--aw-dock-bg': 'rgba(251, 248, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(42, 16, 78, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #130824 0%, #2C0D38 48%, #62227D 85%, #1A0B2E 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(192, 132, 252, 0.25) 0%, rgba(212, 175, 55, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(233, 201, 123, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(66, 24, 96, 0.78), rgba(28, 11, 46, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(44, 16, 66, 0.97), rgba(20, 8, 34, 0.98))',
                '--aw-border-subtle': 'rgba(233, 213, 255, 0.17)',
                '--aw-border-gold': 'rgba(226, 188, 86, 0.58)',
                '--aw-text-primary': '#FAF5FF',
                '--aw-text-secondary': '#DEC9F2',
                '--aw-text-muted': '#B398CC',
                '--aw-text-arabic': '#FFF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(22, 9, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(243, 232, 255, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'peacock-teal-aqua',
            name: 'Peacock Teal & Seafoam',
            swatchDay: '#E2F4F7',
            swatchNight: '#0A4352',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F2FAFC 0%, #E2F4F7 52%, #CCE8EE 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(16, 122, 150, 0.12) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(246, 252, 254, 0.97)',
                '--aw-border-subtle': 'rgba(10, 67, 82, 0.14)',
                '--aw-border-gold': 'rgba(182, 146, 44, 0.50)',
                '--aw-text-primary': '#092630',
                '--aw-text-secondary': '#2E5663',
                '--aw-text-muted': '#517885',
                '--aw-text-arabic': '#052836',
                '--aw-accent-gold': '#A17918',
                '--aw-pill-bg': 'rgba(11, 79, 102, 0.09)',
                '--aw-control-bg': 'rgba(11, 79, 102, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 48, 62, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #041E26 0%, #0A4352 48%, #157A96 86%, #052836 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(56, 189, 248, 0.25) 0%, rgba(212, 175, 55, 0.11) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(240, 210, 124, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(14, 72, 92, 0.78), rgba(7, 38, 50, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(9, 50, 66, 0.97), rgba(5, 28, 38, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(222, 186, 82, 0.58)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2E2EC',
                '--aw-text-muted': '#8FB8C4',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#F2D47E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 28, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'madinah-cream-dome',
            name: 'Madinah Cream & Green Dome',
            swatchDay: '#EFE4CE',
            swatchNight: '#0B6E49',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF5EB 0%, #EFE4CE 55%, #D8C39E 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 253, 248, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(14, 90, 62, 0.12) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 248, 0.90)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(104, 78, 38, 0.15)',
                '--aw-border-gold': 'rgba(186, 142, 42, 0.55)',
                '--aw-text-primary': '#1E241E',
                '--aw-text-secondary': '#4B5749',
                '--aw-text-muted': '#6D7869',
                '--aw-text-arabic': '#093826',
                '--aw-accent-gold': '#9E7416',
                '--aw-pill-bg': 'rgba(14, 90, 62, 0.09)',
                '--aw-control-bg': 'rgba(14, 90, 62, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 242, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(68, 48, 18, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #042E1E 0%, #0B6E49 52%, #179667 88%, #04472E 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(52, 211, 153, 0.25) 0%, rgba(212, 175, 55, 0.14) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(243, 213, 120, 0.22) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(14, 86, 58, 0.80), rgba(6, 46, 32, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(8, 56, 38, 0.97), rgba(4, 34, 24, 0.98))',
                '--aw-border-subtle': 'rgba(167, 243, 208, 0.18)',
                '--aw-border-gold': 'rgba(234, 194, 82, 0.62)',
                '--aw-text-primary': '#FAF6EE',
                '--aw-text-secondary': '#CBE6D9',
                '--aw-text-muted': '#9AC2B0',
                '--aw-text-arabic': '#FFF7DF',
                '--aw-accent-gold': '#F5D576',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.17)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(5, 36, 25, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'camel-sand-espresso',
            name: 'Camel Sand & Espresso',
            swatchDay: '#EADBC3',
            swatchNight: '#3B2618',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF5EC 0%, #EADBC3 54%, #C69C63 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 252, 245, 0.84) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(168, 120, 42, 0.16) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(92, 60, 28, 0.15)',
                '--aw-border-gold': 'rgba(182, 136, 38, 0.54)',
                '--aw-text-primary': '#26180C',
                '--aw-text-secondary': '#593F28',
                '--aw-text-muted': '#7A5E44',
                '--aw-text-arabic': '#1C110B',
                '--aw-accent-gold': '#9A6E14',
                '--aw-pill-bg': 'rgba(168, 120, 42, 0.11)',
                '--aw-control-bg': 'rgba(92, 60, 28, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(62, 38, 14, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.86)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1A110B 0%, #3B2618 50%, #694326 86%, #1C110A 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(232, 186, 98, 0.24) 0%, rgba(180, 120, 48, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(243, 213, 120, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(72, 46, 28, 0.80), rgba(34, 21, 13, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(48, 31, 19, 0.97), rgba(24, 15, 10, 0.98))',
                '--aw-border-subtle': 'rgba(246, 218, 165, 0.17)',
                '--aw-border-gold': 'rgba(226, 185, 84, 0.60)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D27C',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(28, 18, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 236, 195, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'sapphire-silver-slate',
            name: 'Sapphire Silver & Slate',
            swatchDay: '#E6ECF5',
            swatchNight: '#153461',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F7F9FC 0%, #E6ECF5 52%, #CBD5E1 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.88) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(74, 111, 165, 0.14) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.90)',
                '--aw-surface-modal': 'rgba(248, 250, 252, 0.97)',
                '--aw-border-subtle': 'rgba(36, 50, 69, 0.15)',
                '--aw-border-gold': 'rgba(180, 144, 48, 0.50)',
                '--aw-text-primary': '#10161F',
                '--aw-text-secondary': '#334155',
                '--aw-text-muted': '#64748B',
                '--aw-text-arabic': '#07152B',
                '--aw-accent-gold': '#9E7618',
                '--aw-pill-bg': 'rgba(36, 50, 69, 0.08)',
                '--aw-control-bg': 'rgba(36, 50, 69, 0.06)',
                '--aw-dock-bg': 'rgba(248, 250, 252, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 22, 31, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                '--aw-gloss-opacity': '0.60'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #07152B 0%, #153461 50%, #4A6FA5 88%, #10161F 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(203, 213, 225, 0.28) 0%, rgba(96, 165, 250, 0.14) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(226, 232, 240, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(28, 56, 98, 0.80), rgba(14, 26, 48, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(20, 38, 68, 0.97), rgba(10, 18, 34, 0.98))',
                '--aw-border-subtle': 'rgba(203, 213, 225, 0.20)',
                '--aw-border-gold': 'rgba(222, 186, 86, 0.56)',
                '--aw-text-primary': '#F8FAFC',
                '--aw-text-secondary': '#CBD5E1',
                '--aw-text-muted': '#94A3B8',
                '--aw-text-arabic': '#FFF7E0',
                '--aw-accent-gold': '#F2D47E',
                '--aw-pill-bg': 'rgba(203, 213, 225, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(11, 20, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.18)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'crimson-ruby-gold',
            name: 'Crimson Ruby & Gold',
            swatchDay: '#F9E8EC',
            swatchNight: '#5E0C1C',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FDF6F8 0%, #F9E8EC 52%, #F0D3DA 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(185, 28, 54, 0.11) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.89)',
                '--aw-surface-modal': 'rgba(253, 248, 250, 0.97)',
                '--aw-border-subtle': 'rgba(94, 12, 28, 0.14)',
                '--aw-border-gold': 'rgba(186, 142, 44, 0.52)',
                '--aw-text-primary': '#2B050D',
                '--aw-text-secondary': '#632634',
                '--aw-text-muted': '#874B59',
                '--aw-text-arabic': '#3B0812',
                '--aw-accent-gold': '#A37618',
                '--aw-pill-bg': 'rgba(143, 20, 40, 0.09)',
                '--aw-control-bg': 'rgba(143, 20, 40, 0.06)',
                '--aw-dock-bg': 'rgba(253, 248, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 12, 24, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #2B050D 0%, #5E0C1C 48%, #8F162E 85%, #5A0B18 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(251, 113, 133, 0.24) 0%, rgba(212, 175, 55, 0.13) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(243, 213, 120, 0.21) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(102, 18, 36, 0.80), rgba(48, 8, 18, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(68, 12, 24, 0.97), rgba(34, 6, 14, 0.98))',
                '--aw-border-subtle': 'rgba(254, 205, 211, 0.17)',
                '--aw-border-gold': 'rgba(234, 194, 82, 0.60)',
                '--aw-text-primary': '#FFF5F7',
                '--aw-text-secondary': '#F5CCD4',
                '--aw-text-muted': '#CC97A2',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': '#F3D578',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(38, 6, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 228, 230, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'cobalt-sapphire-glow',
            name: 'Cobalt & Sapphire Glow',
            swatchDay: '#CFE2FF',
            swatchNight: '#0C2D6B',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F5F9FF 0%, #CFE2FF 52%, #A9C8FF 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(23, 89, 196, 0.25) 0%, rgba(255, 255, 255, 0.72) 42%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(212, 175, 55, 0.18) 0%, transparent 55%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(248, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(12, 45, 107, 0.15)',
                '--aw-border-gold': 'rgba(186, 146, 42, 0.55)',
                '--aw-text-primary': '#081B42',
                '--aw-text-secondary': '#1E3C75',
                '--aw-text-muted': '#4A6699',
                '--aw-text-arabic': '#051433',
                '--aw-accent-gold': '#A17612',
                '--aw-pill-bg': 'rgba(12, 45, 107, 0.09)',
                '--aw-control-bg': 'rgba(12, 45, 107, 0.06)',
                '--aw-dock-bg': 'rgba(248, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 27, 66, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                '--aw-gloss-opacity': '0.68'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #040E24 0%, #0C2D6B 48%, #1E56B5 84%, #07193D 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 6%, rgba(125, 180, 255, 0.34) 0%, rgba(212, 175, 55, 0.14) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(245, 213, 118, 0.22) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(22, 62, 134, 0.78), rgba(8, 24, 58, 0.87))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(11, 34, 78, 0.97), rgba(5, 16, 40, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.19)',
                '--aw-border-gold': 'rgba(234, 194, 82, 0.64)',
                '--aw-text-primary': '#F5F8FF',
                '--aw-text-secondary': '#C8DCFA',
                '--aw-text-muted': '#96B0DC',
                '--aw-text-arabic': '#FFF6DC',
                '--aw-accent-gold': '#F5D576',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 18, 44, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.17)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'sage-moss-harmony',
            name: 'Sage & Moss Harmony',
            swatchDay: '#E3EFE0',
            swatchNight: '#2B4725',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F5FAF3 0%, #E3EFE0 52%, #C7DEC2 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 18% 8%, rgba(255, 255, 255, 0.82) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(168, 132, 42, 0.14) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 252, 0.88)',
                '--aw-surface-modal': 'rgba(248, 252, 247, 0.97)',
                '--aw-border-subtle': 'rgba(43, 71, 37, 0.15)',
                '--aw-border-gold': 'rgba(184, 144, 42, 0.52)',
                '--aw-text-primary': '#182414',
                '--aw-text-secondary': '#3E5736',
                '--aw-text-muted': '#5E7855',
                '--aw-text-arabic': '#12210E',
                '--aw-accent-gold': '#9C7316',
                '--aw-pill-bg': 'rgba(43, 71, 37, 0.09)',
                '--aw-control-bg': 'rgba(43, 71, 37, 0.06)',
                '--aw-dock-bg': 'rgba(249, 253, 248, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(22, 36, 16, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #101C0E 0%, #2B4725 48%, #46733B 84%, #162414 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(163, 214, 118, 0.22) 0%, rgba(212, 175, 55, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(232, 212, 138, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(54, 82, 42, 0.78), rgba(20, 34, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(34, 52, 28, 0.97), rgba(15, 25, 13, 0.98))',
                '--aw-border-subtle': 'rgba(217, 249, 157, 0.16)',
                '--aw-border-gold': 'rgba(226, 192, 86, 0.58)',
                '--aw-text-primary': '#F5FAF2',
                '--aw-text-secondary': '#CFE0C5',
                '--aw-text-muted': '#9DB591',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#E8D48A',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(16, 26, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'plum-orchid-velvet',
            name: 'Plum & Orchid Velvet',
            swatchDay: '#F1E4FA',
            swatchNight: '#541A69',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FBF6FF 0%, #F1E4FA 52%, #DFC8F2 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(196, 154, 62, 0.14) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 255, 0.88)',
                '--aw-surface-modal': 'rgba(251, 248, 255, 0.97)',
                '--aw-border-subtle': 'rgba(84, 26, 105, 0.14)',
                '--aw-border-gold': 'rgba(184, 144, 44, 0.50)',
                '--aw-text-primary': '#261038',
                '--aw-text-secondary': '#563473',
                '--aw-text-muted': '#785694',
                '--aw-text-arabic': '#1E0B2E',
                '--aw-accent-gold': '#A1771A',
                '--aw-pill-bg': 'rgba(84, 26, 105, 0.09)',
                '--aw-control-bg': 'rgba(84, 26, 105, 0.06)',
                '--aw-dock-bg': 'rgba(251, 248, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(48, 16, 76, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1A0926 0%, #3B1766 48%, #7D2999 85%, #240D36 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(216, 150, 255, 0.24) 0%, rgba(212, 175, 55, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(233, 201, 123, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(78, 26, 112, 0.78), rgba(32, 11, 50, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 18, 76, 0.97), rgba(24, 8, 38, 0.98))',
                '--aw-border-subtle': 'rgba(233, 213, 255, 0.17)',
                '--aw-border-gold': 'rgba(226, 188, 86, 0.58)',
                '--aw-text-primary': '#FAF5FF',
                '--aw-text-secondary': '#DEC9F2',
                '--aw-text-muted': '#B398CC',
                '--aw-text-arabic': '#FFF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(24, 9, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(243, 232, 255, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'turquoise-lagoon-mist',
            name: 'Turquoise & Lagoon Mist',
            swatchDay: '#DDF3F5',
            swatchNight: '#0B4F66',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F2FAFB 0%, #DDF3F5 52%, #C2E5EA 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(15, 107, 153, 0.12) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(246, 252, 254, 0.97)',
                '--aw-border-subtle': 'rgba(11, 79, 102, 0.14)',
                '--aw-border-gold': 'rgba(182, 146, 44, 0.50)',
                '--aw-text-primary': '#09252E',
                '--aw-text-secondary': '#2D5461',
                '--aw-text-muted': '#507682',
                '--aw-text-arabic': '#041B29',
                '--aw-accent-gold': '#A17918',
                '--aw-pill-bg': 'rgba(11, 79, 102, 0.09)',
                '--aw-control-bg': 'rgba(11, 79, 102, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 46, 60, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #041B29 0%, #083C59 50%, #0F6B99 86%, #052836 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(125, 211, 252, 0.25) 0%, rgba(212, 175, 55, 0.11) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(140, 224, 245, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(15, 76, 106, 0.78), rgba(7, 36, 52, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(9, 48, 70, 0.97), rgba(5, 26, 40, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(222, 186, 82, 0.58)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2E2EC',
                '--aw-text-muted': '#8FB8C4',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#8CE0F5',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 26, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'bronze-ochre-amber',
            name: 'Bronze & Ochre Amber',
            swatchDay: '#F5E7CE',
            swatchNight: '#422815',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FCF7EE 0%, #F5E7CE 54%, #E6CFA6 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 252, 245, 0.84) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(176, 124, 36, 0.16) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(98, 66, 24, 0.15)',
                '--aw-border-gold': 'rgba(184, 138, 40, 0.54)',
                '--aw-text-primary': '#291A0B',
                '--aw-text-secondary': '#5E4427',
                '--aw-text-muted': '#806242',
                '--aw-text-arabic': '#1C110A',
                '--aw-accent-gold': '#9C7117',
                '--aw-pill-bg': 'rgba(168, 124, 34, 0.11)',
                '--aw-control-bg': 'rgba(110, 80, 38, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(68, 44, 14, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.86)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1C110A 0%, #422815 50%, #734922 86%, #261107 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(247, 206, 139, 0.24) 0%, rgba(180, 120, 48, 0.12) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(242, 210, 124, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(78, 50, 28, 0.80), rgba(36, 22, 12, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 33, 19, 0.97), rgba(26, 16, 10, 0.98))',
                '--aw-border-subtle': 'rgba(246, 218, 165, 0.17)',
                '--aw-border-gold': 'rgba(226, 185, 84, 0.60)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F7CE8B',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(30, 19, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 236, 195, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'rose-quartz-velvet',
            name: 'Rose Quartz & Velvet',
            swatchDay: '#FAE6EC',
            swatchNight: '#752B43',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FFF7F9 0%, #FAE6EC 52%, #F0CFD9 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(179, 75, 108, 0.12) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.89)',
                '--aw-surface-modal': 'rgba(253, 248, 250, 0.97)',
                '--aw-border-subtle': 'rgba(117, 43, 67, 0.14)',
                '--aw-border-gold': 'rgba(186, 142, 44, 0.52)',
                '--aw-text-primary': '#2E111B',
                '--aw-text-secondary': '#663445',
                '--aw-text-muted': '#8A5668',
                '--aw-text-arabic': '#3B1824',
                '--aw-accent-gold': '#A37618',
                '--aw-pill-bg': 'rgba(179, 75, 108, 0.09)',
                '--aw-control-bg': 'rgba(179, 75, 108, 0.06)',
                '--aw-dock-bg': 'rgba(253, 248, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(76, 22, 40, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #3B1824 0%, #752B43 52%, #B34B6C 88%, #2B0D18 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(251, 166, 194, 0.24) 0%, rgba(212, 175, 55, 0.13) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(244, 211, 158, 0.21) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(124, 48, 74, 0.80), rgba(56, 20, 32, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(84, 30, 48, 0.97), rgba(42, 14, 24, 0.98))',
                '--aw-border-subtle': 'rgba(254, 205, 211, 0.17)',
                '--aw-border-gold': 'rgba(244, 211, 158, 0.60)',
                '--aw-text-primary': '#FFF5F8',
                '--aw-text-secondary': '#F5CCD9',
                '--aw-text-muted': '#CC97A8',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': '#F4D39E',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(44, 15, 25, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 228, 236, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'slate-steel-silver',
            name: 'Slate Steel & Silver',
            swatchDay: '#E2E8F0',
            swatchNight: '#243245',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F8FAFC 0%, #E2E8F0 52%, #CBD5E1 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.88) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(61, 82, 110, 0.13) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.90)',
                '--aw-surface-modal': 'rgba(248, 250, 252, 0.97)',
                '--aw-border-subtle': 'rgba(36, 50, 69, 0.15)',
                '--aw-border-gold': 'rgba(180, 144, 48, 0.50)',
                '--aw-text-primary': '#10161F',
                '--aw-text-secondary': '#334155',
                '--aw-text-muted': '#64748B',
                '--aw-text-arabic': '#0F172A',
                '--aw-accent-gold': '#9E7618',
                '--aw-pill-bg': 'rgba(36, 50, 69, 0.08)',
                '--aw-control-bg': 'rgba(36, 50, 69, 0.06)',
                '--aw-dock-bg': 'rgba(248, 250, 252, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 22, 31, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                '--aw-gloss-opacity': '0.60'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #10161F 0%, #243245 52%, #3D526E 88%, #16202C 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(203, 213, 225, 0.26) 0%, rgba(148, 163, 184, 0.13) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(226, 232, 240, 0.20) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(44, 62, 86, 0.80), rgba(18, 26, 38, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(28, 40, 56, 0.97), rgba(14, 20, 30, 0.98))',
                '--aw-border-subtle': 'rgba(203, 213, 225, 0.20)',
                '--aw-border-gold': 'rgba(203, 213, 225, 0.56)',
                '--aw-text-primary': '#F8FAFC',
                '--aw-text-secondary': '#CBD5E1',
                '--aw-text-muted': '#94A3B8',
                '--aw-text-arabic': '#FFF7E0',
                '--aw-accent-gold': '#E2E8F0',
                '--aw-pill-bg': 'rgba(203, 213, 225, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(16, 22, 32, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.18)',
                '--aw-gloss-opacity': '1'
            }
        },
        {
            id: 'amber-copper-glow',
            name: 'Amber & Copper Glow',
            swatchDay: '#FCE8D2',
            swatchNight: '#5E270E',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FFF8F0 0%, #FCE8D2 52%, #F2D0AA 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 252, 245, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, rgba(158, 68, 24, 0.13) 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 253, 248, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 242, 0.97)',
                '--aw-border-subtle': 'rgba(94, 39, 14, 0.15)',
                '--aw-border-gold': 'rgba(184, 138, 40, 0.54)',
                '--aw-text-primary': '#291308',
                '--aw-text-secondary': '#61341B',
                '--aw-text-muted': '#855235',
                '--aw-text-arabic': '#261107',
                '--aw-accent-gold': '#9E7117',
                '--aw-pill-bg': 'rgba(158, 68, 24, 0.10)',
                '--aw-control-bg': 'rgba(158, 68, 24, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 242, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 28, 8, 0.17), inset 0 1px 0 rgba(255, 255, 255, 0.88)',
                '--aw-gloss-opacity': '0.58'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #261107 0%, #5E270E 52%, #9E4418 88%, #1C0C05 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, rgba(247, 206, 139, 0.25) 0%, rgba(190, 88, 34, 0.14) 36%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, rgba(247, 206, 139, 0.22) 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(108, 44, 16, 0.80), rgba(44, 18, 6, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(72, 28, 10, 0.97), rgba(32, 12, 4, 0.98))',
                '--aw-border-subtle': 'rgba(254, 215, 170, 0.18)',
                '--aw-border-gold': 'rgba(247, 206, 139, 0.60)',
                '--aw-text-primary': '#FFF7EE',
                '--aw-text-secondary': '#F5D4B3',
                '--aw-text-muted': '#CCA07A',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F7CE8B',
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(34, 14, 5, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 236, 195, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        }
    ];

    /* === AWRAAD_UNLIMITED_PALETTES_START === */
    // Future mein naye palettes sirf neeche 1 line mein add karein (ya ~/add_palette.py chalayein):
    // Format: { name: 'Palette Name', day: ['#Light1', '#Light2', '#Light3'], night: ['#Dark1', '#Dark2', '#Dark3'], accent: '#F3D578' }
    var EXTRA_SIMPLE_PALETTES = [
        {"name": "Evergreen & Lime Velvet", "day": ["#F4FAF0", "#DDF0D1", "#C0E0AD"], "night": ["#0C1F0D", "#1D451F", "#347336"], "accent": "#F0D47E"},
        {"name": "Ash & Smoke Pearl", "day": ["#F7F8FA", "#E6E8EC", "#D0D5DD"], "night": ["#111317", "#252A33", "#3F4754"], "accent": "#E2E8F0"},
        {"name": "Rosewood & Dusty Rose", "day": ["#FDF5F6", "#F5DFE3", "#E8C3CA"], "night": ["#260B10", "#571A24", "#8C2D3C"], "accent": "#F4D39E"},
        {"name": "Wisteria & Soft Lilac", "day": ["#FBF7FF", "#EFE3FC", "#DEC9F7"], "night": ["#1A0D2B", "#391C5E", "#5F3199"], "accent": "#F2D384"},
        {"name": "Prussian & Arctic Blue", "day": ["#F2F8FC", "#D7E9F7", "#B5D4ED"], "night": ["#03101F", "#0A294A", "#154980"], "accent": "#DCEBFF"},
        {"name": "Mulberry & Blackberry", "day": ["#FDF5FA", "#F2DCEB", "#E3BFD8"], "night": ["#1F0718", "#4A1138", "#7D1E5E"], "accent": "#F4D39E"},
        {"name": "Jade Dome & Cypress", "day": ["#F2FAF6", "#D8F0E4", "#B8E0CC"], "night": ["#042118", "#0A4A36", "#147A59"], "accent": "#F0D47E"},
        {"name": "Periwinkle & Cornflower", "day": ["#F5F7FF", "#E0E7FF", "#C4D2FF"], "night": ["#0B1233", "#1C2B6E", "#334CB3"], "accent": "#F2D47E"},
        {"name": "Petrol & Atlantic", "day": ["#F0F8FA", "#D5ECF2", "#B4DCE6"], "night": ["#041621", "#093147", "#12577A"], "accent": "#9CE3F7"},
        {"name": "Saffron & Honey Gold", "day": ["#FFFBF0", "#FBF0CE", "#F2DC9B"], "night": ["#261905", "#593B0C", "#966515"], "accent": "#FCE29A"},
        {"name": "Terracotta & Clay", "day": ["#FFF5EE", "#F6DEC9", "#E8BE9E"], "night": ["#29120A", "#612B17", "#9E4728"], "accent": "#F5D576"},
        {"name": "Adore Blush", "day": ["#F9F3F5", "#F2E1E5", "#EBC9D1"], "night": ["#220A0F", "#3A101A", "#551826"], "accent": "#E3A1B0", "dayAccent": "#71192D"},
        {"name": "Sweetheart Peach", "day": ["#F9F4F3", "#F2E4E1", "#EBD0C9"], "night": ["#230E08", "#3C170E", "#592215"], "accent": "#E9AA9B", "dayAccent": "#7A2510"},
        {"name": "Purity Cream", "day": ["#F9F6F3", "#F2E9E1", "#EBDAC9"], "night": ["#231608", "#3C250E", "#593615"], "accent": "#EAC19A", "dayAccent": "#7B440F"},
        {"name": "Gentleness Vanilla", "day": ["#F9F7F3", "#F2EEE1", "#EBE3C9"], "night": ["#231C09", "#3B310F", "#584816"], "accent": "#E5D49E", "dayAccent": "#755E15"},
        {"name": "Safety Seafoam", "day": ["#F5F7F6", "#E5EDEA", "#D2E2DA"], "night": ["#111A16", "#1E2C25", "#2C4237"], "accent": "#ACD7C3", "dayAccent": "#305A46"},
        {"name": "Connection Sky", "day": ["#F4F7F8", "#E2EBF0", "#CCDDE8"], "night": ["#0E171D", "#182832", "#243B4A"], "accent": "#ACC7D7", "dayAccent": "#294B61"},
        {"name": "Empathy Periwinkle", "day": ["#F4F4F8", "#E4E3F0", "#CFCEE6"], "night": ["#100F1D", "#1B1931", "#282648"], "accent": "#AFACD7", "dayAccent": "#2F2C5E"},
        {"name": "Acceptance Lavender", "day": ["#F7F4F8", "#ECE4EF", "#DFCFE5"], "night": ["#190F1C", "#2A1A30", "#3E2747"], "accent": "#CCACD7", "dayAccent": "#4F2E5C"},
        {"name": "Admiration Mauve", "day": ["#F9F3F6", "#F2E1EB", "#EBC9DC"], "night": ["#200C17", "#361427", "#501D3A"], "accent": "#DDA6C6", "dayAccent": "#6A204A"},
        {"name": "Moonlit Pearl", "day": ["#F8F6F4", "#EFEAE4", "#E5DBCF"], "night": ["#1C160F", "#30261A", "#473827"], "accent": "#D7C3AC", "dayAccent": "#5C462E"},
        {"name": "Miracle Ocean", "day": ["#F3F7F9", "#E1EBF2", "#C9DEEB"], "night": ["#081923", "#0E2B3C", "#153F59"], "accent": "#9BCBE9", "dayAccent": "#10527A"},
        {"name": "Miracle Turquoise", "day": ["#F3F8F9", "#E1F1F2", "#C9E8EB"], "night": ["#082123", "#0E383C", "#155358"], "accent": "#9EE0E6", "dayAccent": "#146E76"},
        {"name": "Miracle Emerald", "day": ["#F3F9F5", "#E1F2E7", "#C9EBD6"], "night": ["#082312", "#0E3C20", "#15592F"], "accent": "#9DE7B9", "dayAccent": "#137739"},
        {"name": "Jewel Cobalt", "day": ["#F3F5F9", "#E1E5F2", "#C9D2EB"], "night": ["#091023", "#0F1B3B", "#162858"], "accent": "#9FB2E5", "dayAccent": "#152F74"},
        {"name": "Aventurine", "day": ["#F3F9F7", "#E1F2EC", "#C9EBE0"], "night": ["#0A2119", "#12382B", "#1A5340"], "accent": "#A3E0CC", "dayAccent": "#1C6E53"},
        // Unique themes only


    ];

    function awHexToRgba(hex, alpha) {
        var h = String(hex || '#102030').replace('#', '').trim();
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var num = parseInt(h, 16);
        if (isNaN(num)) return 'rgba(16, 32, 48, ' + alpha + ')';
        var r = (num >> 16) & 255;
        var g = (num >> 8) & 255;
        var b = num & 255;
        return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
    }

    function awBuildPaletteObject(item, idx) {
        var d = (item.day && item.day.length >= 2) ? item.day : ['#F8FAF4', '#EEF4EA', '#E2ECE0'];
        var n = (item.night && item.night.length >= 2) ? item.night : ['#091E4A', '#133E91', '#030B1E'];
        var d1 = d[0], d2 = d[1], d3 = d[2] || d[1];
        var n1 = n[0], n2 = n[1], n3 = n[2] || n[1];
        var nightGold = item.accent || '#F3D578';
        var dayGold = item.dayAccent || '#9E7416';
        var slug = item.id || ('custom-' + String(item.name || ('palette-' + idx)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));

        return {
            id: slug,
            name: item.name || ('Custom Palette ' + (idx + 1)),
            swatchDay: d2,
            swatchNight: n2,
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, ' + d1 + ' 0%, ' + d2 + ' 52%, ' + d3 + ' 100%)',
                '--aw-bg-gloss': 'radial-gradient(circle at 20% 8%, rgba(255, 255, 255, 0.85) 0%, transparent 58%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 88%, ' + awHexToRgba(n2, 0.13) + ' 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(250, 252, 250, 0.97)',
                '--aw-border-subtle': awHexToRgba(n2, 0.15),
                '--aw-border-gold': 'rgba(186, 146, 42, 0.54)',
                '--aw-text-primary': '#102028',
                '--aw-text-secondary': '#344E58',
                '--aw-text-muted': '#5A727C',
                '--aw-text-arabic': '#091E24',
                '--aw-accent-gold': dayGold,
                '--aw-pill-bg': awHexToRgba(n2, 0.09),
                '--aw-control-bg': awHexToRgba(n2, 0.06),
                '--aw-dock-bg': 'rgba(251, 253, 251, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px ' + awHexToRgba(n1, 0.18) + ', inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                '--aw-gloss-opacity': '0.60'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, ' + n1 + ' 0%, ' + n2 + ' 50%, ' + n3 + ' 86%, ' + n1 + ' 100%)',
                '--aw-bg-gloss': 'radial-gradient(ellipse at 22% 8%, ' + awHexToRgba(n3, 0.30) + ' 0%, rgba(212, 175, 55, 0.12) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'radial-gradient(circle at 86% 86%, ' + awHexToRgba(nightGold, 0.21) + ' 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, ' + awHexToRgba(n2, 0.78) + ', ' + awHexToRgba(n1, 0.88) + ')',
                '--aw-surface-modal': 'linear-gradient(165deg, ' + awHexToRgba(n2, 0.96) + ', ' + awHexToRgba(n1, 0.98) + ')',
                '--aw-border-subtle': 'rgba(255, 255, 255, 0.17)',
                '--aw-border-gold': awHexToRgba(nightGold, 0.60),
                '--aw-text-primary': '#F7FAFC',
                '--aw-text-secondary': '#D6E2EC',
                '--aw-text-muted': '#A3B6C6',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': nightGold,
                '--aw-pill-bg': 'rgba(212, 175, 55, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': awHexToRgba(n1, 0.94),
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
                '--aw-gloss-opacity': '1'
            }
        };
    }

    (function awRegisterExtraPalettes() {
        var combined = [];
        if (Array.isArray(EXTRA_SIMPLE_PALETTES)) combined = combined.concat(EXTRA_SIMPLE_PALETTES);
        if (typeof window !== 'undefined' && Array.isArray(window.AWRAAD_EXTRA_PALETTES)) {
            combined = combined.concat(window.AWRAAD_EXTRA_PALETTES);
        }
        for (var i = 0; i < combined.length; i++) {
            if (combined[i] && (combined[i].day || combined[i].night)) {
                PALETTES.push(awBuildPaletteObject(combined[i], i));
            }
        }
    })();
    /* === AWRAAD_UNLIMITED_PALETTES_END === */



    function hashStr(str) {
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return Math.abs(h);
    }

    function formatDateKey(d) {
        return d.getFullYear() + '-' +
            String(d.getMonth() + 1).padStart(2, '0') + '-' +
            String(d.getDate()).padStart(2, '0');
    }

    function getPaletteDayKey(now) {
        var shifted = new Date(now.getTime());
        if (shifted.getHours() < 6) shifted.setDate(shifted.getDate() - 1);
        return formatDateKey(shifted);
    }

    function getPrevDayKey(dayKey) {
        var p = dayKey.split('-').map(Number);
        var dt = new Date(p[0], p[1] - 1, p[2]);
        dt.setDate(dt.getDate() - 1);
        return formatDateKey(dt);
    }

    function getDailyMap() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_DAILY_MAP) || '{}') || {};
        } catch (e) {
            return {};
        }
    }

    var STORAGE_SEQ_STATE = 'awraad_pingpong_seq_v1';

    function getSlotKey(now) {
        var dayKey = getPaletteDayKey(now);
        var slot = isDaytime(now) ? 'D' : 'N';
        return dayKey + '-' + slot;
    }

    function getNextPingPongState(state, total) {
        if (total <= 1) return { index: 0, dir: 1 };
        var idx = typeof state.index === 'number' ? state.index : 0;
        var dir = state.dir === -1 ? -1 : 1;

        if (idx >= total - 1) {
            dir = -1;
            idx = total - 2;
        } else if (idx <= 0) {
            dir = 1;
            idx = 1;
        } else {
            idx = idx + dir;
            if (idx >= total - 1) {
                idx = total - 1;
                dir = -1;
            } else if (idx <= 0) {
                idx = 0;
                dir = 1;
            }
        }
        return { index: Math.max(0, Math.min(total - 1, idx)), dir: dir };
    }

        function syncSequenceToManual(idx) {
        var total = PALETTES.length;
        if (!total) return;
        var safeIdx = parseInt(idx, 10);
        if (isNaN(safeIdx) || safeIdx < 0 || safeIdx >= total) safeIdx = 0;
        var dir = (safeIdx >= total - 1) ? -1 : 1;
        var state = { lastSlot: getSlotKey(new Date()), index: safeIdx, dir: dir };
        try { localStorage.setItem(STORAGE_SEQ_STATE, JSON.stringify(state)); } catch (e) {}
    }

function getSequencePaletteIndex(now) {
        var total = PALETTES.length;
        if (!total) return 0;
        var slotKey = getSlotKey(now);
        var raw = null;
        try { raw = JSON.parse(localStorage.getItem(STORAGE_SEQ_STATE) || 'null'); } catch (e) {}

        if (!raw || typeof raw.index !== 'number' || raw.index < 0 || raw.index >= total) {
            var manualStart = parseInt(localStorage.getItem(STORAGE_MANUAL_PALETTE) || '0', 10);
            if (isNaN(manualStart) || manualStart < 0 || manualStart >= total) manualStart = 0;
            raw = { lastSlot: slotKey, index: manualStart, dir: (manualStart >= total - 1 ? -1 : 1) };
            try { localStorage.setItem(STORAGE_SEQ_STATE, JSON.stringify(raw)); } catch (e) {}
            return manualStart;
        }

        if (raw.lastSlot !== slotKey) {
            var next = getNextPingPongState(raw, total);
            raw = { lastSlot: slotKey, index: next.index, dir: next.dir };
            try { localStorage.setItem(STORAGE_SEQ_STATE, JSON.stringify(raw)); } catch (e) {}
        }
        return raw.index;
    }

    function isDynamicEnabled() {
        return localStorage.getItem(STORAGE_DYNAMIC) !== 'false';
    }

    function isDaytime(now) {
        var h = now.getHours();
        return h >= 6 && h < 18;
    }

    var toastTimer = null;
    function showToast(msg) {
        var toast = document.getElementById('awraadThemeToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'awraadThemeToast';
            toast.className = 'awraad-theme-toast print-none';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2200);
    }

    function applyModernPalette() {
        var root = document.documentElement;
        var body = document.body;
        if (!body) return;

        root.classList.add('awraad-modern-ui');
        body.classList.add('awraad-modern-ui');

        var hasCustomBg = !!localStorage.getItem('app_custom_bg');
        var now = new Date();
        var dynamicOn = isDynamicEnabled() && !hasCustomBg;

        var paletteIdx;
        var mode;

        if (dynamicOn) {
            paletteIdx = getSequencePaletteIndex(now);
            mode = isDaytime(now) ? 'day' : 'night';
            localStorage.setItem(STORAGE_MANUAL_PALETTE, String(paletteIdx));
            localStorage.setItem(STORAGE_MANUAL_MODE, mode);
        } else {
            paletteIdx = parseInt(localStorage.getItem(STORAGE_MANUAL_PALETTE) || '0', 10);
            if (isNaN(paletteIdx) || !PALETTES[paletteIdx]) paletteIdx = 0;
            mode = localStorage.getItem(STORAGE_MANUAL_MODE) ||
                   (localStorage.getItem('theme') === 'dark' ? 'night' : 'day');
        }

        var palette = PALETTES[paletteIdx] || PALETTES[0];
        var tokens = palette[mode];

        Object.keys(tokens).forEach(function (k) {
            root.style.setProperty(k, tokens[k]);
        });
        if (typeof window.awApplySmartContrast === 'function') window.awApplySmartContrast(palette, mode);

        // Sync dark-mode class so Tajweed night colors stay bright & readable
        if (!hasCustomBg) {
            var isNight = (mode === 'night');
            root.classList.toggle('dark-mode', isNight);
            body.classList.toggle('dark-mode', isNight);
            localStorage.setItem('theme', isNight ? 'dark' : 'light');
            if (typeof window.awraadSetDarkModeIcon === 'function') {
                window.awraadSetDarkModeIcon(isNight);
            }
        }

        updateThemeBannerUI(palette, mode, dynamicOn);
        syncDynamicSettingsControls(palette, mode, dynamicOn, paletteIdx);
    }

    function updateThemeBannerUI(palette, mode, dynamicOn) {
        var glyph = document.getElementById('awTbGlyph');
        var nameEl = document.getElementById('awTbName');
        var subEl = document.getElementById('awTbSub');
        if (!nameEl) return;

        var isNight = mode === 'night';
        if (glyph) glyph.textContent = isNight ? '☾' : '☀';
        nameEl.textContent = palette.name;
        if (subEl) {
            subEl.textContent = dynamicOn
                ? ('Auto Dynamic • ' + (isNight ? 'Glossy Night (6 PM – 6 AM)' : 'Light Day (6 AM – 6 PM)'))
                : ('Manual Theme • ' + (isNight ? 'Glossy Dark' : 'Light'));
        }
    }

    function injectAmbientAndChrome() {
        // 1. Ambient Gloss Layers
        if (!document.querySelector('.awraad-gloss-layer')) {
            var gloss = document.createElement('div');
            gloss.className = 'awraad-gloss-layer print-none';
            var shine = document.createElement('div');
            shine.className = 'awraad-shine-sweep print-none';
            document.body.insertBefore(shine, document.body.firstChild);
            document.body.insertBefore(gloss, document.body.firstChild);
        }

        // 2. Compact Theme Banner (below .screen-header)
        if (!document.getElementById('awraadThemeBanner')) {
            var banner = document.createElement('div');
            banner.id = 'awraadThemeBanner';
            banner.className = 'awraad-theme-banner print-none';
            banner.innerHTML =
                '<div class="awraad-tb-left">' +
                    '<div id="awTbGlyph" class="awraad-tb-icon">☀</div>' +
                    '<div class="awraad-tb-text">' +
                        '<div id="awTbName" class="awraad-tb-name">Imperial Emerald & Ivory</div>' +
                        '<div id="awTbSub" class="awraad-tb-sub">Auto Dynamic • 6 AM / 6 PM</div>' +
                    '</div>' +
                '</div>' +
                '<button type="button" id="awTbSettingsBtn" class="awraad-tb-btn">Theme</button>';

            var screenHeader = document.querySelector('.screen-header');
            var inner = document.querySelector('.continuous-inner');
            if (screenHeader && screenHeader.parentNode) {
                screenHeader.insertAdjacentElement('afterend', banner);
            } else if (inner) {
                inner.insertAdjacentElement('afterbegin', banner);
            }

            var tbBtn = document.getElementById('awTbSettingsBtn');
            if (tbBtn) {
                tbBtn.addEventListener('click', function () {
                    var openSet = document.getElementById('openSettingsBtn');
                    if (openSet) openSet.click();
                });
            }
        }

        // 3. Bottom Quick-Action Dock (wired to existing project buttons)
        if (!document.getElementById('awraadBottomDock')) {
            var I = window.AWRAAD_SVG || {};
            var dock = document.createElement('nav');
            dock.id = 'awraadBottomDock';
            dock.className = 'awraad-bottom-dock print-none';
            dock.setAttribute('aria-label', 'Quick Tools');
            dock.innerHTML =
                '<button type="button" class="awraad-dock-btn" data-trigger="openPrayerTimesBtn">' + (I.mosque || '🕌') + '<span>Prayer</span></button>' +
                '<button type="button" class="awraad-dock-btn" data-trigger="openEventsCalendarBtn">' + (I.calendar || '📅') + '<span>Calendar</span></button>' +
                '<button type="button" class="awraad-dock-btn" data-trigger="openLiveSessionBtn">' + (I.video || '🎥') + '<span>Live</span></button>' +
                '<button type="button" class="awraad-dock-btn" data-trigger="openTasbeehBtn">' + (I.beads || '📿') + '<span>Tasbeeh</span></button>' +
                '<button type="button" class="awraad-dock-btn" data-trigger="openSettingsBtn">' + (I.settings || '⚙') + '<span>Settings</span></button>';

            document.body.appendChild(dock);

            dock.querySelectorAll('.awraad-dock-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var targetId = btn.getAttribute('data-trigger');
                    var targetEl = document.getElementById(targetId);
                    if (targetEl) targetEl.click();
                });
            });
        }
    }

    function syncDynamicSettingsControls(palette, mode, dynamicOn, paletteIdx) {
        var chk = document.getElementById('awDynamicBgChk');
        var lbl = document.getElementById('awDynamicBgLbl');
        var swDay = document.getElementById('awSetSwatchDay');
        var swNight = document.getElementById('awSetSwatchNight');
        var pName = document.getElementById('awSetPaletteName');
        var pSub = document.getElementById('awSetPaletteSub');

        if (chk) chk.checked = dynamicOn;
        if (lbl) lbl.textContent = dynamicOn ? 'ON' : 'OFF';
        if (swDay) swDay.style.background = palette.swatchDay;
        if (swNight) swNight.style.background = palette.swatchNight;
        if (pName) pName.textContent = palette.name;
        if (pSub) pSub.textContent = mode === 'night' ? 'Active: Glossy Dark Night' : 'Active: Light Day Palette';

        var pref = dynamicOn ? 'auto' : (mode === 'day' ? 'light' : 'dark');
        ['awSegAuto', 'awSegLight', 'awSegDark'].forEach(function (id) {
            var el = document.getElementById(id);
            if (!el) return;
            var active = (id === 'awSegAuto' && pref === 'auto') ||
                         (id === 'awSegLight' && pref === 'light') ||
                         (id === 'awSegDark' && pref === 'dark');
            el.classList.toggle('active', active);
        });

        document.querySelectorAll('.aw-palette-chip').forEach(function (chip) {
            chip.classList.toggle('active', parseInt(chip.getAttribute('data-pidx'), 10) === paletteIdx);
        });
    }

    function upgradeSettingsModalToCategories(settingsModal) {
        if (!settingsModal || settingsModal.dataset.modernCategorized === '1') return;
        var body = settingsModal.querySelector('.settings-body');
        if (!body) return;
        settingsModal.dataset.modernCategorized = '1';

        var I = window.AWRAAD_SVG || {};

        function makeCatCard(title, iconHtml, gold) {
            var card = document.createElement('div');
            card.className = 'aw-settings-cat-card' + (gold ? ' gold-accent' : '');
            card.innerHTML =
                '<div class="aw-settings-cat-head">' +
                    '<span class="aw-settings-cat-icon">' + (iconHtml || '✦') + '</span>' +
                    '<span class="aw-settings-cat-title">' + title + '</span>' +
                '</div>';
            return card;
        }

        // Grab existing DOM nodes (keeping all Tajweed_rules.js listeners intact!)
        var keepAwakeRow = body.querySelector('#keepAwakeCheckbox') && body.querySelector('#keepAwakeCheckbox').closest('.settings-awake-row');
        var tajweedRow = body.querySelector('#tajweedToggleCheckbox') && body.querySelector('#tajweedToggleCheckbox').closest('.settings-awake-row');
        var aotRow = body.querySelector('#alwaysOnTopCheckbox') && body.querySelector('#alwaysOnTopCheckbox').closest('.settings-awake-row');
        var aotHint = body.querySelector('#aotPermissionHintRow');
        var scrollBtnRow = body.querySelector('#scrollBtnToggleCheckbox') && body.querySelector('#scrollBtnToggleCheckbox').closest('.settings-awake-row');
        var colorsRow = body.querySelector('.settings-colors-row');
        var resetColorsBtn = body.querySelector('#resetDefaultColorsBtn');
        var previewBox = body.querySelector('#settingsPreviewBox');
        var arSlider = body.querySelector('#arabicFontSizeSlider');
        var urSlider = body.querySelector('#urduFontSizeSlider');
        var lhSlider = body.querySelector('#lineHeightSlider');
        var brRow = body.querySelector('.settings-brightness-row');
        var fontRows = Array.from(body.querySelectorAll('.settings-font-row'));
        var hijriRow = body.querySelector('#openHijriCorrectionRow');
        var hijriMaghribRow = body.querySelector('#hijriMaghribCheckbox') && body.querySelector('#hijriMaghribCheckbox').closest('.settings-awake-row');
        var resetAllWrap = body.querySelector('.settings-reset-all-wrap');

        function prevTitle(el) {
            return el && el.previousElementSibling && el.previousElementSibling.classList.contains('settings-section-title')
                ? el.previousElementSibling : null;
        }

        var previewTitle = prevTitle(previewBox);
        var arTitle = prevTitle(arSlider);
        var urTitle = prevTitle(urSlider);
        var lhTitle = prevTitle(lhSlider);
        var brTitle = prevTitle(brRow);

        // Build 4 Category Cards
        var catAppearance = makeCatCard('Appearance & Display', I.sun || '☀', true);
        var catReading = makeCatCard('Reading & Navigation', I.book || '📖', false);
        var catTasbeeh = makeCatCard('Tasbeeh & Overlay', I.beads || '📿', false);
        var catPrayer = makeCatCard('Prayer & Calendar', I.calendar || '📅', false);

        // Dynamic Palette Controls at top of Appearance card
        var dynBlock = document.createElement('div');
        dynBlock.innerHTML =
            '<div class="settings-awake-row" style="margin-bottom:8px;">' +
                '<label class="awake-toggle">' +
                    '<input type="checkbox" id="awDynamicBgChk" checked>' +
                    '<span class="awake-track" id="awDynamicBgLbl">ON</span>' +
                '</label>' +
                '<span class="settings-label-lg" style="font-size:15px;">Daily Dynamic Background</span>' +
            '</div>' +
            '<div class="aw-palette-strip">' +
                '<div class="aw-swatch-pair">' +
                    '<span id="awSetSwatchDay" class="aw-swatch-dot"></span>' +
                    '<span id="awSetSwatchNight" class="aw-swatch-dot"></span>' +
                    '<div style="min-width:0;">' +
                        '<div id="awSetPaletteName" style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Imperial Emerald & Ivory</div>' +
                        '<div id="awSetPaletteSub" style="font-size:10.5px;opacity:0.78;">Active: Light Day</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="aw-seg-group cols-3">' +
                '<button type="button" id="awSegAuto" class="aw-seg-btn">Auto (6/6)</button>' +
                '<button type="button" id="awSegLight" class="aw-seg-btn">Light</button>' +
                '<button type="button" id="awSegDark" class="aw-seg-btn">Dark</button>' +
            '</div>' +
            '<div id="awPalettePickerRow" class="aw-palette-picker-row" title="Tap to pick palette"></div>';

        var pickerRow = dynBlock.querySelector('#awPalettePickerRow');
        PALETTES.forEach(function (pal, idx) {
            var chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'aw-palette-chip';
            chip.setAttribute('data-pidx', String(idx));
            chip.title = pal.name;
            chip.style.background = 'linear-gradient(135deg, ' + pal.swatchDay + ' 50%, ' + pal.swatchNight + ' 50%)';
            chip.addEventListener('click', function () {
                syncSequenceToManual(parseInt(chip.getAttribute('data-pidx'), 10));
                localStorage.removeItem('app_custom_bg');
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('false');
                localStorage.setItem(STORAGE_MANUAL_PALETTE, String(idx));
                if (typeof window.clearCustomColorsForDarkToggle === 'function') {
                    window.clearCustomColorsForDarkToggle();
                }
                applyModernPalette();
                showToast('Theme: ' + pal.name);
            });
            pickerRow.appendChild(chip);
        });

        catAppearance.appendChild(dynBlock);
        [tajweedRow, previewTitle, previewBox, arTitle, arSlider, urTitle, urSlider, lhTitle, lhSlider, brTitle, brRow].forEach(function (n) {
            if (n) catAppearance.appendChild(n);
        });
        fontRows.forEach(function (n) { catAppearance.appendChild(n); });
        if (colorsRow) { colorsRow.style.marginTop = '12px'; catAppearance.appendChild(colorsRow); }
        if (resetColorsBtn) catAppearance.appendChild(resetColorsBtn);

        // Reading & Navigation Card
        [keepAwakeRow, scrollBtnRow].forEach(function (n) {
            if (n) { n.style.marginBottom = '10px'; catReading.appendChild(n); }
        });
        var bmQuickBtn = document.createElement('button');
        bmQuickBtn.type = 'button';
        bmQuickBtn.className = 'aw-quick-row-btn';
        bmQuickBtn.innerHTML = '<span>Bookmarks &amp; Favorites</span><span>›</span>';
        bmQuickBtn.addEventListener('click', function () {
            settingsModal.classList.remove('show');
            var b = document.getElementById('openBookmarksBtn');
            if (b) b.click();
        });
        catReading.appendChild(bmQuickBtn);

        // Tasbeeh & Overlay Card
        [aotRow, aotHint].forEach(function (n) {
            if (n) catTasbeeh.appendChild(n);
        });
        var tasQuickBtn = document.createElement('button');
        tasQuickBtn.type = 'button';
        tasQuickBtn.className = 'aw-quick-row-btn';
        tasQuickBtn.innerHTML = '<span>Open Tasbeeh Counter</span><span>›</span>';
        tasQuickBtn.addEventListener('click', function () {
            settingsModal.classList.remove('show');
            var b = document.getElementById('openTasbeehBtn');
            if (b) b.click();
        });
        catTasbeeh.appendChild(tasQuickBtn);

        // Prayer & Calendar Card
        if (hijriRow) catPrayer.appendChild(hijriRow);
        if (hijriMaghribRow) catPrayer.appendChild(hijriMaghribRow);
        var ptQuickBtn = document.createElement('button');
        ptQuickBtn.type = 'button';
        ptQuickBtn.className = 'aw-quick-row-btn';
        ptQuickBtn.innerHTML = '<span>Prayer Times &amp; Calculation Method</span><span>›</span>';
        ptQuickBtn.addEventListener('click', function () {
            settingsModal.classList.remove('show');
            var b = document.getElementById('openPrayerTimesBtn');
            if (b) b.click();
        });
        catPrayer.appendChild(ptQuickBtn);

        // Clear empty dividers/wrappers & mount categorized layout
        body.innerHTML = '';
        body.appendChild(catAppearance);
        body.appendChild(catReading);
        body.appendChild(catTasbeeh);
        body.appendChild(catPrayer);
        if (resetAllWrap) body.appendChild(resetAllWrap);

        // Wire Dynamic Background Toggle & Segmented Controls
        var dynChk = document.getElementById('awDynamicBgChk');
        if (dynChk) {
            dynChk.addEventListener('change', function () {
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })(dynChk.checked ? 'true' : 'false');
                if (dynChk.checked) {
                    localStorage.removeItem('app_custom_bg');
                    if (typeof window.clearCustomColorsForDarkToggle === 'function') {
                        window.clearCustomColorsForDarkToggle();
                    }
                    showToast('Daily Dynamic Background ON (6 AM / 6 PM)');
                } else {
                    showToast('Daily Dynamic Background OFF');
                }
                applyModernPalette();
            });
        }

        function setPref(pref) {
            localStorage.removeItem('app_custom_bg');
            if (pref === 'auto') {
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('true');
                showToast('Auto 6 AM / 6 PM Mode Active');
            } else {
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('false');
                localStorage.setItem(STORAGE_MANUAL_MODE, pref === 'light' ? 'day' : 'night');
                showToast(pref === 'light' ? 'Manual Light Palette Active' : 'Manual Glossy Dark Active');
            }
            if (typeof window.clearCustomColorsForDarkToggle === 'function') {
                window.clearCustomColorsForDarkToggle();
            }
            applyModernPalette();
        }

        var bAuto = document.getElementById('awSegAuto');
        var bLight = document.getElementById('awSegLight');
        var bDark = document.getElementById('awSegDark');
        if (bAuto) bAuto.addEventListener('click', function () { setPref('auto'); });
        if (bLight) bLight.addEventListener('click', function () { setPref('light'); });
        if (bDark) bDark.addEventListener('click', function () { setPref('dark'); });

        applyModernPalette();
    }

    function watchSettingsAndNavbarToggle() {
        // Sync when user taps Navbar Moon/Sun button
        document.addEventListener('click', function (e) {
            if (e.target.closest('#darkModeToggleNav')) {
                setTimeout(function () {
                    var isDarkNow = document.body.classList.contains('dark-mode');
                    (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('false');
                    localStorage.setItem(STORAGE_MANUAL_MODE, isDarkNow ? 'night' : 'day');
                    applyModernPalette();
                }, 40);
            }
            if (e.target.closest('#resetConfirmProceedBtn')) {
                setTimeout(function () {
                    (function(){ localStorage.removeItem(STORAGE_DYNAMIC); syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); })();
                    localStorage.removeItem(STORAGE_MANUAL_MODE);
                    localStorage.removeItem(STORAGE_MANUAL_PALETTE);
                    applyModernPalette();
                }, 60);
            }
            if (e.target.closest('#openSettingsBtn')) {
                setTimeout(function () {
                    var m = document.getElementById('settingsModal');
                    if (m) upgradeSettingsModalToCategories(m);
                }, 30);
            }
        });

        // Also catch Settings modal if injected asynchronously
        var obs = new MutationObserver(function () {
            var m = document.getElementById('settingsModal');
            if (m && m.dataset.modernCategorized !== '1') {
                upgradeSettingsModalToCategories(m);
            }
        });
        obs.observe(document.body, { childList: true });
    }

    function boot() {
        injectAmbientAndChrome();
        applyModernPalette();
        watchSettingsAndNavbarToggle();

        // Check every 30s for automatic 6:00 AM / 6:00 PM switch
        setInterval(applyModernPalette, 30000);
        window.addEventListener('pageshow', applyModernPalette);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();

/* === AW_DYNAMIC_TJ_LEGEND_JS_START === */
(function(){
  var HEX_NAMES = {
    '#F8E18E': ['Gold', 'سنہری'],
    '#F6C98E': ['Gold', 'سنہری'],
    '#72F2A1': ['Green', 'سبز'],
    '#84F5B4': ['Green', 'سبز'],
    '#0B5E36': ['Green', 'سبز'],
    '#146C2E': ['Green', 'سبز'],
    '#FF949E': ['Pink', 'گلابی'],
    '#FFA09E': ['Pink', 'گلابی'],
    '#FF8A95': ['Pink', 'گلابی'],
    '#FF80AB': ['Pink', 'گلابی'],
    '#D81B60': ['Pink', 'گلابی'],
    '#D4C2FF': ['Purple', 'جامنی'],
    '#D0BAFF': ['Purple', 'جامنی'],
    '#541880': ['Purple', 'جامنی'],
    '#5E1789': ['Purple', 'جامنی'],
    '#9CEBFF': ['Sky Blue', 'آسمانی نیلا'],
    '#64B5F6': ['Blue', 'نیلا'],
    '#1565C0': ['Blue', 'نیلا'],
    '#0E2D63': ['Navy Blue', 'گہرا نیلا'],
    '#EEF5FC': ['White', 'سفید'],
    '#6B3B00': ['Brown', 'بھورا'],
    '#A61626': ['Red', 'سرخ'],
    '#B71C1C': ['Red', 'سرخ'],
    '#616161': ['Gray', 'سرمئی'],
    '#B0BEC5': ['Gray', 'سرمئی']
  };
  var DEFAULTS = {
    red: ['Red', 'سرخ'],
    green: ['Green', 'سبز'],
    purple: ['Purple', 'جامنی'],
    blue: ['Blue', 'نیلا'],
    gray: ['Gray', 'سرمئی'],
    pink: ['Pink', 'گلابی']
  };
  function normHex(v){
    v = (v || '').trim().toUpperCase();
    if (v.charAt(0) === '#') return v;
    var m = v.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!m) return '';
    return '#' + [1,2,3].map(function(i){ return ('0' + parseInt(m[i],10).toString(16)).slice(-2); }).join('').toUpperCase();
  }
  window.awSyncTajweedLegend = function(){
    var els = document.querySelectorAll('[data-tj-color]');
    if (!els.length) return;
    var cs = getComputedStyle(document.documentElement);
    var map = {};
    ['red','green','purple','blue','gray','pink'].forEach(function(k){
      var hx = normHex(cs.getPropertyValue('--aw-sc-' + k));
      map[k] = HEX_NAMES[hx] || DEFAULTS[k];
    });
    for (var i = 0; i < els.length; i++){
      var el = els[i];
      var k = el.getAttribute('data-tj-color');
      var fmt = el.getAttribute('data-tj-fmt') || 'en';
      var pair = map[k] || DEFAULTS[k];
      if (!pair) continue;
      if (fmt === 'ur-en') el.textContent = pair[1] + ' رنگ (' + pair[0] + ')';
      else if (fmt === 'ur') el.textContent = pair[1];
      else el.textContent = pair[0];
    }
  };
  var orig = window.awApplySmartContrast;
  if (typeof orig === 'function' && !orig.__awLegendWrapped){
    window.awApplySmartContrast = function(){
      var res = orig.apply(this, arguments);
      setTimeout(window.awSyncTajweedLegend, 0);
      return res;
    };
    window.awApplySmartContrast.__awLegendWrapped = true;
  }
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(window.awSyncTajweedLegend, 50); });
  window.addEventListener('pageshow', function(){ setTimeout(window.awSyncTajweedLegend, 50); });
})();
/* === AW_DYNAMIC_TJ_LEGEND_JS_END === */

/* === AWRAAD_7_UPDATES_JS_START === */
(function() {
  // 5. Deduplicate PALETTES array if accessible globally
  if (typeof PALETTES !== 'undefined' && Array.isArray(PALETTES)) {
    var seen = new Set();
    var unique = [];
    for (var i = 0; i < PALETTES.length; i++) {
      var p = PALETTES[i];
      var key = (p && p.name ? String(p.name) : JSON.stringify(p)).trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(p);
      }
    }
    PALETTES.length = 0;
    Array.prototype.push.apply(PALETTES, unique);
  }

  // 1. Allah & Huzoor Sacred Name Color Toggle (Default OFF in Modern UI)
  var SACRED_KEY = 'awraad_sacred_name_color';
  function applySacredState() {
    var isOn = localStorage.getItem(SACRED_KEY) === 'on';
    document.body.classList.toggle('aw-sacred-off', !isOn);
    var chk = document.getElementById('awSacredColorToggle');
    if (chk) chk.checked = isOn;
  }

  function injectSettingsControls() {
    // Inject Sacred Name Color Toggle in Settings
    var settingsTarget = document.querySelector('.aw-cat-body, #settingsModal, .settings-panel, [id*="settings" i]');
    if (settingsTarget && !document.getElementById('awSacredToggleWrap')) {
      var wrap = document.createElement('div');
      wrap.id = 'awSacredToggleWrap';
      wrap.className = 'aw-setting-row';
      wrap.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(128,128,128,0.2);';
      wrap.innerHTML = '<span style="font-size:14px;">Allah & Huzoor Name Color</span>' +
        '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">' +
        '<input type="checkbox" id="awSacredColorToggle"> <span id="awSacredLabel">OFF</span></label>';
      settingsTarget.prepend(wrap);

      var chk = document.getElementById('awSacredColorToggle');
      var lbl = document.getElementById('awSacredLabel');
      var isOn = localStorage.getItem(SACRED_KEY) === 'on';
      chk.checked = isOn;
      lbl.textContent = isOn ? 'ON' : 'OFF';

      chk.addEventListener('change', function() {
        localStorage.setItem(SACRED_KEY, chk.checked ? 'on' : 'off');
        lbl.textContent = chk.checked ? 'ON' : 'OFF';
        applySacredState();
      });
    }

    // 6. Line Spacing Slider Default Checkbox
    var ranges = document.querySelectorAll('input[type="range"]');
    ranges.forEach(function(slider) {
      var idStr = ((slider.id || '') + ' ' + (slider.name || '') + ' ' + (slider.getAttribute('aria-label') || '')).toLowerCase();
      var parentText = (slider.parentElement ? slider.parentElement.textContent : '').toLowerCase();
      if ((idStr.includes('line') || idStr.includes('spacing') || parentText.includes('line spacing')) && !document.getElementById('awLineSpacingDefault')) {
        var DEFAULT_VAL = 2.2;
        var wrapper = document.createElement('div');
        wrapper.className = 'aw-spacing-wrap';
        slider.parentNode.insertBefore(wrapper, slider);
        wrapper.appendChild(slider);

        var lbl = document.createElement('label');
        lbl.className = 'aw-default-chk';
        lbl.innerHTML = '<input type="checkbox" id="awLineSpacingDefault"> Default';
        wrapper.appendChild(lbl);

        var defChk = document.getElementById('awLineSpacingDefault');
        defChk.checked = Math.abs(parseFloat(slider.value) - DEFAULT_VAL) < 0.05;

        defChk.addEventListener('change', function() {
          if (defChk.checked) {
            slider.value = DEFAULT_VAL;
            slider.dispatchEvent(new Event('input', { bubbles: true }));
            slider.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });

        slider.addEventListener('input', function() {
          defChk.checked = Math.abs(parseFloat(slider.value) - DEFAULT_VAL) < 0.05;
        });
      }
    });
  }

  // 3. Sync Theme Colors to Tasbeeh Overlay
  function syncTasbeehTheme() {
    var cs = getComputedStyle(document.documentElement);
    var bg = cs.getPropertyValue('--card-bg').trim() || cs.getPropertyValue('--bg-color').trim();
    var txt = cs.getPropertyValue('--text-color').trim();
    var acc = cs.getPropertyValue('--accent-color').trim() || '#8c6d23';
    if (bg) {
      localStorage.setItem('awraad_tasbeeh_theme', JSON.stringify({ bg: bg, text: txt, accent: acc }));
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    applySacredState();
    injectSettingsControls();
    syncTasbeehTheme();
    setTimeout(injectSettingsControls, 800);
  });

  window.addEventListener('storage', syncTasbeehTheme);
})();
/* === AWRAAD_7_UPDATES_JS_END === */
