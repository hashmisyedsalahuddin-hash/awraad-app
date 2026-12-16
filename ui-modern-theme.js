/* === AWRAAD_SMART_CONTRAST_START === */
(function(){
window.awApplySmartContrast=function(pal,mode){
  if(!pal)return;
  var dk=(mode==='night');
  var r=document.documentElement;
  if(pal.id)r.setAttribute('data-aw-palette',pal.id);
  if(document.body&&pal.id)document.body.setAttribute('data-aw-palette',pal.id);
  var tk=Object.assign({},pal[mode]||{});
  var lightAr=(pal&&pal.swatchNight)?pal.swatchNight:'#0B3A2E';
  tk['--aw-light-arabic']=lightAr;
  tk['--aw-dark-arabic']='#F2D384';
  r.style.setProperty('--aw-light-arabic',lightAr);
  r.style.setProperty('--aw-dark-arabic','#F2D384');
  if(tk['--aw-bg-gradient']&&!localStorage.getItem('app_custom_bg'))r.style.background=tk['--aw-bg-gradient'];
  else r.style.removeProperty('background');
  try{localStorage.setItem('awraad_instant_boot_v1',JSON.stringify({id:pal.id,dark:dk,tokens:tk}))}catch(e){}
  if(typeof window.awSyncThemeTajweedEngine==='function')window.awSyncThemeTajweedEngine();
};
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
    /* AWRAAD_NAV_OVERRIDE_HELPER_V1 */
    var STORAGE_NAV_OVERRIDE_UNTIL = 'awraad_nav_override_until_v1';
    function awGetSunSwitchTimes() {
        try {
            var raw = JSON.parse(localStorage.getItem('awraad_sun_theme_times_v1') || 'null');
            if (raw && typeof raw.sunriseMin === 'number' && typeof raw.maghribMin === 'number' && raw.sunriseMin < raw.maghribMin) {
                return {
                    sunriseMin: raw.sunriseMin,
                    maghribMin: raw.maghribMin,
                    sunriseLabel: raw.sunriseLabel || awFormatMins12(raw.sunriseMin),
                    maghribLabel: raw.maghribLabel || awFormatMins12(raw.maghribMin),
                    isExact: true
                };
            }
        } catch (e) {}
        return { sunriseMin: 360, maghribMin: 1080, sunriseLabel: '06:00 AM', maghribLabel: '06:00 PM', isExact: false };
    }
    function awFormatMins12(totalMins) {
        var mNorm = ((Math.round(totalMins) % 1440) + 1440) % 1440;
        var h24 = Math.floor(mNorm / 60);
        var mins = mNorm % 60;
        var period = h24 >= 12 ? 'PM' : 'AM';
        var h12 = h24 % 12;
        if (h12 === 0) h12 = 12;
        return String(h12).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ' ' + period;
    }
    function awFormatSunClock(ms) {
        var dt = new Date(ms);
        return awFormatMins12(dt.getHours() * 60 + dt.getMinutes());
    }
    function awGetNext6SwitchMs(now) {
        var t = awGetSunSwitchTimes();
        var d = new Date((now || new Date()).getTime());
        var mins = d.getHours() * 60 + d.getMinutes();
        if (mins < t.sunriseMin) {
            d.setHours(Math.floor(t.sunriseMin / 60), t.sunriseMin % 60, 0, 0);
        } else if (mins < t.maghribMin) {
            d.setHours(Math.floor(t.maghribMin / 60), t.maghribMin % 60, 0, 0);
        } else {
            d.setDate(d.getDate() + 1);
            d.setHours(Math.floor(t.sunriseMin / 60), t.sunriseMin % 60, 0, 0);
        }
        return d.getTime();
    }

    var PALETTES = [
        /* === AW_ROYAL_EMERALD_PALETTE_V1_START === */
        {
            id: 'royal-emerald-antique-gold',
            name: 'Royal Emerald & Antique Gold',
            swatchDay: '#EFEAE0',
            swatchNight: '#03120E',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F9F6EE 0%, #F1ECE0 52%, #E7E0D0 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 252, 244, 0.88)',
                '--aw-surface-modal': 'rgba(251, 248, 240, 0.97)',
                '--aw-border-subtle': 'rgba(10, 38, 30, 0.14)',
                '--aw-border-gold': 'rgba(184, 155, 94, 0.56)',
                '--aw-text-primary': '#11251E',
                '--aw-text-secondary': '#3E544C',
                '--aw-text-muted': '#62756D',
                '--aw-text-arabic': '#0A261E',
                '--aw-accent-gold': '#B89B5E',
                '--aw-pill-bg': 'rgba(10, 38, 30, 0.08)',
                '--aw-control-bg': 'rgba(10, 38, 30, 0.055)',
                '--aw-dock-bg': 'rgba(250, 247, 239, 0.95)',
                '--aw-shadow-card': '0 6px 18px -10px rgba(5, 25, 20, 0.14)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'radial-gradient(ellipse at 22% 18%, rgba(15, 58, 45, 0.42) 0%, transparent 52%), radial-gradient(ellipse at 82% 72%, rgba(12, 49, 38, 0.36) 0%, transparent 54%), linear-gradient(175deg, #041510 0%, #03110D 48%, #020C09 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(155deg, rgba(8, 31, 24, 0.82) 0%, rgba(4, 18, 14, 0.94) 100%)',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(6, 26, 20, 0.98) 0%, rgba(3, 14, 11, 0.99) 100%)',
                '--aw-border-subtle': 'rgba(214, 186, 114, 0.22)',
                '--aw-border-gold': 'rgba(214, 186, 114, 0.74)',
                '--aw-text-primary': '#F7F3E9',
                '--aw-text-secondary': '#B6AA8A',
                '--aw-text-muted': '#8E9D94',
                '--aw-text-arabic': '#F7F3E9',
                '--aw-accent-gold': '#D6BA73',
                '--aw-pill-bg': 'rgba(214, 186, 114, 0.14)',
                '--aw-control-bg': 'rgba(8, 34, 26, 0.76)',
                '--aw-dock-bg': 'rgba(4, 18, 14, 0.97)',
                '--aw-shadow-card': '0 8px 22px -12px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(235, 212, 148, 0.14)',
                '--aw-gloss-opacity': '0'
            }
        },
        /* === AW_ROYAL_EMERALD_PALETTE_V1_END === */
{
            id: 'imperial-emerald',
            name: 'Imperial Emerald & Ivory',
            swatchDay: '#E7EFE5',
            swatchNight: '#0B3A2E',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8FAF4 0%, #EEF4EA 52%, #E2ECE0 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.86)',
                '--aw-surface-modal': 'rgba(249, 252, 248, 0.97)',
                '--aw-border-subtle': 'rgba(13, 67, 52, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#0F2A22',
                '--aw-text-secondary': '#3B584E',
                '--aw-text-muted': '#5B746B',
                '--aw-text-arabic': '#093226',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(14, 90, 68, 0.09)',
                '--aw-control-bg': 'rgba(13, 67, 52, 0.06)',
                '--aw-dock-bg': 'rgba(251, 253, 250, 0.93)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(10, 46, 36, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #072820 0%, #0D3C30 42%, #0A252B 78%, #071920 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(19, 69, 55, 0.76), rgba(10, 39, 36, 0.84))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(12, 46, 38, 0.97), rgba(9, 28, 34, 0.98))',
                '--aw-border-subtle': 'rgba(167, 243, 208, 0.16)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F3FAF6',
                '--aw-text-secondary': '#C5DFD5',
                '--aw-text-muted': '#96B8AC',
                '--aw-text-arabic': '#FDF5DB',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.07)',
                '--aw-dock-bg': 'rgba(8, 34, 29, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.55)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'royal-sapphire',
            name: 'Royal Sapphire & Alabaster',
            swatchDay: '#EBF1F8',
            swatchNight: '#102A4C',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8FAFD 0%, #EDF3FA 52%, #E2ECF7 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(249, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(22, 54, 96, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.48)',
                '--aw-text-primary': '#10243C',
                '--aw-text-secondary': '#3B5370',
                '--aw-text-muted': '#5D7491',
                '--aw-text-arabic': '#0D2A4A',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(20, 60, 108, 0.08)',
                '--aw-control-bg': 'rgba(20, 60, 108, 0.06)',
                '--aw-dock-bg': 'rgba(250, 252, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(14, 38, 72, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #091B33 0%, #113058 45%, #0D2640 78%, #071525 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(21, 56, 98, 0.76), rgba(11, 30, 56, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(14, 37, 68, 0.97), rgba(8, 22, 42, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F3F7FD',
                '--aw-text-secondary': '#C8D9EE',
                '--aw-text-muted': '#96B0CE',
                '--aw-text-arabic': '#FDF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(10, 26, 48, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'sandalwood-bronze',
            name: 'Sandalwood Parchment & Bronze',
            swatchDay: '#F4ECDD',
            swatchNight: '#332216',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FCF8F0 0%, #F5ECDC 52%, #ECE0CA 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.88)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(98, 70, 32, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.52)',
                '--aw-text-primary': '#2B1F12',
                '--aw-text-secondary': '#5E4B35',
                '--aw-text-muted': '#7D6850',
                '--aw-text-arabic': '#1E2D24',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.12)',
                '--aw-control-bg': 'rgba(110, 80, 38, 0.07)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 48, 16, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #21160F 0%, #382517 44%, #261B16 78%, #16100D 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(64, 43, 28, 0.78), rgba(34, 23, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(46, 31, 21, 0.97), rgba(26, 18, 13, 0.98))',
                '--aw-border-subtle': 'rgba(242, 211, 132, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(30, 20, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'celadon-pine',
            name: 'Celadon Silk & Deep Pine',
            swatchDay: '#E4F3ED',
            swatchNight: '#0B3532',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F3FBF8 0%, #E6F4EE 52%, #D9ECE5 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.87)',
                '--aw-surface-modal': 'rgba(246, 252, 249, 0.97)',
                '--aw-border-subtle': 'rgba(12, 74, 64, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.48)',
                '--aw-text-primary': '#0D2C28',
                '--aw-text-secondary': '#345B55',
                '--aw-text-muted': '#547872',
                '--aw-text-arabic': '#083630',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(14, 102, 86, 0.09)',
                '--aw-control-bg': 'rgba(14, 102, 86, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 251, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 52, 46, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #062524 0%, #0C3F3B 45%, #092E32 78%, #061A1E 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(16, 72, 68, 0.76), rgba(9, 40, 42, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(11, 48, 46, 0.97), rgba(7, 28, 32, 0.98))',
                '--aw-border-subtle': 'rgba(153, 246, 228, 0.16)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F1FBF9',
                '--aw-text-secondary': '#C0E2DC',
                '--aw-text-muted': '#8FB7B0',
                '--aw-text-arabic': '#FDF5DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(7, 32, 33, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.56)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'pearl-velvet',
            name: 'Pearl Rose & Velvet Plum',
            swatchDay: '#F7EEF0',
            swatchNight: '#351526',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FDF8F9 0%, #F7ECEF 52%, #EFE1E6 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.88)',
                '--aw-surface-modal': 'rgba(253, 249, 250, 0.97)',
                '--aw-border-subtle': 'rgba(98, 42, 64, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#2D1420',
                '--aw-text-secondary': '#5F3B4C',
                '--aw-text-muted': '#805E6E',
                '--aw-text-arabic': '#261422',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(128, 48, 82, 0.09)',
                '--aw-control-bg': 'rgba(104, 42, 68, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 22, 46, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #240D1B 0%, #3E182D 45%, #2A1426 78%, #180B16 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(72, 28, 52, 0.78), rgba(38, 16, 32, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 20, 38, 0.97), rgba(28, 12, 24, 0.98))',
                '--aw-border-subtle': 'rgba(251, 207, 232, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#FDF5F8',
                '--aw-text-secondary': '#E2C6D3',
                '--aw-text-muted': '#B895A7',
                '--aw-text-arabic': '#FFF4DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 240, 246, 0.08)',
                '--aw-dock-bg': 'rgba(34, 13, 26, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'warm-linen-teal',
            name: 'Warm Linen & Midnight Teal',
            swatchDay: '#F3EFE6',
            swatchNight: '#0C3240',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FAF8F2 0%, #F1EDE2 52%, #E8E3D5 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 254, 250, 0.88)',
                '--aw-surface-modal': 'rgba(252, 250, 245, 0.97)',
                '--aw-border-subtle': 'rgba(24, 72, 82, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#132A30',
                '--aw-text-secondary': '#3E5A62',
                '--aw-text-muted': '#617A81',
                '--aw-text-arabic': '#0D3036',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(16, 86, 102, 0.09)',
                '--aw-control-bg': 'rgba(16, 86, 102, 0.06)',
                '--aw-dock-bg': 'rgba(252, 250, 246, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 52, 62, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #07222D 0%, #0E3C4C 45%, #0B2B3B 78%, #061721 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(18, 66, 84, 0.76), rgba(10, 38, 52, 0.85))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(12, 46, 60, 0.97), rgba(8, 27, 38, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2DEE6',
                '--aw-text-muted': '#8FB4C0',
                '--aw-text-arabic': '#FDF5DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(8, 30, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'moonstone-indigo',
            name: 'Moonstone Mist & Indigo',
            swatchDay: '#ECEEF7',
            swatchNight: '#1D1D48',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #F8F9FD 0%, #ECEEF8 52%, #E2E5F3 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(249, 250, 255, 0.97)',
                '--aw-border-subtle': 'rgba(42, 46, 98, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.48)',
                '--aw-text-primary': '#1A1E3D',
                '--aw-text-secondary': '#454B72',
                '--aw-text-muted': '#676E94',
                '--aw-text-arabic': '#161D42',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(46, 52, 118, 0.08)',
                '--aw-control-bg': 'rgba(46, 52, 118, 0.06)',
                '--aw-dock-bg': 'rgba(250, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(28, 32, 78, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #121230 0%, #222354 45%, #171B3E 78%, #0C0E24 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(40, 42, 92, 0.78), rgba(20, 22, 52, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(28, 30, 68, 0.97), rgba(15, 17, 40, 0.98))',
                '--aw-border-subtle': 'rgba(199, 210, 254, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F5F6FE',
                '--aw-text-secondary': '#CBD0EE',
                '--aw-text-muted': '#9BA2CA',
                '--aw-text-arabic': '#FDF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(18, 20, 46, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(224, 231, 255, 0.15)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'champagne-onyx',
            name: 'Champagne Cream & Onyx',
            swatchDay: '#F6F2E8',
            swatchNight: '#1D2224',
            day: {
                '--aw-bg-gradient': 'linear-gradient(160deg, #FDFBF6 0%, #F5F0E4 52%, #ECE5D5 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 254, 250, 0.89)',
                '--aw-surface-modal': 'rgba(253, 251, 246, 0.97)',
                '--aw-border-subtle': 'rgba(54, 58, 52, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.54)',
                '--aw-text-primary': '#1E211F',
                '--aw-text-secondary': '#4C524E',
                '--aw-text-muted': '#6E7470',
                '--aw-text-arabic': '#122820',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.11)',
                '--aw-control-bg': 'rgba(42, 46, 44, 0.06)',
                '--aw-dock-bg': 'rgba(253, 251, 246, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(32, 34, 28, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #14181A 0%, #232A2C 45%, #192022 78%, #0E1214 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(44, 51, 54, 0.78), rgba(24, 29, 31, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(32, 38, 40, 0.97), rgba(18, 22, 24, 0.98))',
                '--aw-border-subtle': 'rgba(229, 231, 235, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#F7F8F7',
                '--aw-text-secondary': '#CFD6D4',
                '--aw-text-muted': '#9BA5A3',
                '--aw-text-arabic': '#FFF5D9',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(20, 25, 27, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.64)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'royal-cobalt-gold',
            name: 'Royal Cobalt & Gold',
            swatchDay: '#DCEBFF',
            swatchNight: '#091E4A',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F4F9FF 0%, #DCEBFF 52%, #B8D8FF 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(248, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(13, 59, 140, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#0A1F4A',
                '--aw-text-secondary': '#23427A',
                '--aw-text-muted': '#4F6B9E',
                '--aw-text-arabic': '#07183B',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(13, 59, 140, 0.09)',
                '--aw-control-bg': 'rgba(13, 59, 140, 0.06)',
                '--aw-dock-bg': 'rgba(248, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(10, 34, 82, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #030B1E 0%, #091E4A 45%, #1759C4 82%, #0B2D6E 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(19, 58, 128, 0.78), rgba(7, 22, 56, 0.87))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(10, 31, 74, 0.97), rgba(5, 15, 38, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.19)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.64)',
                '--aw-text-primary': '#F5F8FF',
                '--aw-text-secondary': '#C8DCFA',
                '--aw-text-muted': '#96B0DC',
                '--aw-text-arabic': '#FFF6DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 18, 44, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.17)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'olive-forest-velvet',
            name: 'Olive & Forest Velvet',
            swatchDay: '#DFEBDA',
            swatchNight: '#2F421B',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F4F8F2 0%, #DFEBDA 52%, #C4DABC 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 252, 0.88)',
                '--aw-surface-modal': 'rgba(248, 252, 246, 0.97)',
                '--aw-border-subtle': 'rgba(47, 66, 27, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.52)',
                '--aw-text-primary': '#1A2610',
                '--aw-text-secondary': '#42572E',
                '--aw-text-muted': '#61784B',
                '--aw-text-arabic': '#13240C',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(47, 66, 27, 0.09)',
                '--aw-control-bg': 'rgba(47, 66, 27, 0.06)',
                '--aw-dock-bg': 'rgba(249, 253, 247, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(24, 38, 12, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #04261B 0%, #17210D 45%, #2F421B 78%, #0A4F38 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(44, 64, 24, 0.78), rgba(16, 32, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(28, 42, 16, 0.97), rgba(12, 24, 12, 0.98))',
                '--aw-border-subtle': 'rgba(217, 249, 157, 0.16)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#F5FAF2',
                '--aw-text-secondary': '#CFE0C5',
                '--aw-text-muted': '#9DB591',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(14, 26, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'amethyst-lavender-royal',
            name: 'Amethyst & Lavender Royal',
            swatchDay: '#ECE2FA',
            swatchNight: '#3B1766',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF6FF 0%, #ECE2FA 52%, #D9C7F5 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 255, 0.88)',
                '--aw-surface-modal': 'rgba(251, 248, 255, 0.97)',
                '--aw-border-subtle': 'rgba(66, 26, 112, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#22103B',
                '--aw-text-secondary': '#4E3573',
                '--aw-text-muted': '#705894',
                '--aw-text-arabic': '#1B0B2E',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(84, 26, 105, 0.09)',
                '--aw-control-bg': 'rgba(84, 26, 105, 0.06)',
                '--aw-dock-bg': 'rgba(251, 248, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(42, 16, 78, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #130824 0%, #2C0D38 48%, #62227D 85%, #1A0B2E 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(66, 24, 96, 0.78), rgba(28, 11, 46, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(44, 16, 66, 0.97), rgba(20, 8, 34, 0.98))',
                '--aw-border-subtle': 'rgba(233, 213, 255, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#FAF5FF',
                '--aw-text-secondary': '#DEC9F2',
                '--aw-text-muted': '#B398CC',
                '--aw-text-arabic': '#FFF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(22, 9, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(243, 232, 255, 0.16)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'peacock-teal-aqua',
            name: 'Peacock Teal & Seafoam',
            swatchDay: '#E2F4F7',
            swatchNight: '#0A4352',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F2FAFC 0%, #E2F4F7 52%, #CCE8EE 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(246, 252, 254, 0.97)',
                '--aw-border-subtle': 'rgba(10, 67, 82, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#092630',
                '--aw-text-secondary': '#2E5663',
                '--aw-text-muted': '#517885',
                '--aw-text-arabic': '#052836',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(11, 79, 102, 0.09)',
                '--aw-control-bg': 'rgba(11, 79, 102, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 48, 62, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #041E26 0%, #0A4352 48%, #157A96 86%, #052836 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(14, 72, 92, 0.78), rgba(7, 38, 50, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(9, 50, 66, 0.97), rgba(5, 28, 38, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2E2EC',
                '--aw-text-muted': '#8FB8C4',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 28, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'madinah-cream-dome',
            name: 'Madinah Cream & Green Dome',
            swatchDay: '#EFE4CE',
            swatchNight: '#0B6E49',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF5EB 0%, #EFE4CE 55%, #D8C39E 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 248, 0.90)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(242, 211, 132, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.55)',
                '--aw-text-primary': '#1E241E',
                '--aw-text-secondary': '#4B5749',
                '--aw-text-muted': '#6D7869',
                '--aw-text-arabic': '#093826',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(14, 90, 62, 0.09)',
                '--aw-control-bg': 'rgba(14, 90, 62, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 242, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(68, 48, 18, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #042E1E 0%, #0B6E49 52%, #179667 88%, #04472E 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(14, 86, 58, 0.80), rgba(6, 46, 32, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(8, 56, 38, 0.97), rgba(4, 34, 24, 0.98))',
                '--aw-border-subtle': 'rgba(167, 243, 208, 0.18)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.62)',
                '--aw-text-primary': '#FAF6EE',
                '--aw-text-secondary': '#CBE6D9',
                '--aw-text-muted': '#9AC2B0',
                '--aw-text-arabic': '#FFF7DF',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.17)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(5, 36, 25, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.56)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'camel-sand-espresso',
            name: 'Camel Sand & Espresso',
            swatchDay: '#EADBC3',
            swatchNight: '#3B2618',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FAF5EC 0%, #EADBC3 54%, #C69C63 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(92, 60, 28, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.54)',
                '--aw-text-primary': '#26180C',
                '--aw-text-secondary': '#593F28',
                '--aw-text-muted': '#7A5E44',
                '--aw-text-arabic': '#1C110B',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.11)',
                '--aw-control-bg': 'rgba(92, 60, 28, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(62, 38, 14, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1A110B 0%, #3B2618 50%, #694326 86%, #1C110A 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(72, 46, 28, 0.80), rgba(34, 21, 13, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(48, 31, 19, 0.97), rgba(24, 15, 10, 0.98))',
                '--aw-border-subtle': 'rgba(242, 211, 132, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(28, 18, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'sapphire-silver-slate',
            name: 'Sapphire Silver & Slate',
            swatchDay: '#E6ECF5',
            swatchNight: '#153461',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F7F9FC 0%, #E6ECF5 52%, #CBD5E1 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.90)',
                '--aw-surface-modal': 'rgba(248, 250, 252, 0.97)',
                '--aw-border-subtle': 'rgba(36, 50, 69, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#10161F',
                '--aw-text-secondary': '#334155',
                '--aw-text-muted': '#64748B',
                '--aw-text-arabic': '#07152B',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(36, 50, 69, 0.08)',
                '--aw-control-bg': 'rgba(36, 50, 69, 0.06)',
                '--aw-dock-bg': 'rgba(248, 250, 252, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 22, 31, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #07152B 0%, #153461 50%, #4A6FA5 88%, #10161F 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(28, 56, 98, 0.80), rgba(14, 26, 48, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(20, 38, 68, 0.97), rgba(10, 18, 34, 0.98))',
                '--aw-border-subtle': 'rgba(203, 213, 225, 0.20)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.56)',
                '--aw-text-primary': '#F8FAFC',
                '--aw-text-secondary': '#CBD5E1',
                '--aw-text-muted': '#94A3B8',
                '--aw-text-arabic': '#FFF7E0',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(203, 213, 225, 0.15)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(11, 20, 38, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.18)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'crimson-ruby-gold',
            name: 'Crimson Ruby & Gold',
            swatchDay: '#F9E8EC',
            swatchNight: '#5E0C1C',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FDF6F8 0%, #F9E8EC 52%, #F0D3DA 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.89)',
                '--aw-surface-modal': 'rgba(253, 248, 250, 0.97)',
                '--aw-border-subtle': 'rgba(94, 12, 28, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.52)',
                '--aw-text-primary': '#2B050D',
                '--aw-text-secondary': '#632634',
                '--aw-text-muted': '#874B59',
                '--aw-text-arabic': '#3B0812',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(143, 20, 40, 0.09)',
                '--aw-control-bg': 'rgba(143, 20, 40, 0.06)',
                '--aw-dock-bg': 'rgba(253, 248, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 12, 24, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #2B050D 0%, #5E0C1C 48%, #8F162E 85%, #5A0B18 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(102, 18, 36, 0.80), rgba(48, 8, 18, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(68, 12, 24, 0.97), rgba(34, 6, 14, 0.98))',
                '--aw-border-subtle': 'rgba(254, 205, 211, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#FFF5F7',
                '--aw-text-secondary': '#F5CCD4',
                '--aw-text-muted': '#CC97A2',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(38, 6, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'cobalt-sapphire-glow',
            name: 'Cobalt & Sapphire Glow',
            swatchDay: '#CFE2FF',
            swatchNight: '#0C2D6B',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F5F9FF 0%, #CFE2FF 52%, #A9C8FF 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(248, 251, 255, 0.97)',
                '--aw-border-subtle': 'rgba(12, 45, 107, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.55)',
                '--aw-text-primary': '#081B42',
                '--aw-text-secondary': '#1E3C75',
                '--aw-text-muted': '#4A6699',
                '--aw-text-arabic': '#051433',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(12, 45, 107, 0.09)',
                '--aw-control-bg': 'rgba(12, 45, 107, 0.06)',
                '--aw-dock-bg': 'rgba(248, 251, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 27, 66, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #040E24 0%, #0C2D6B 48%, #1E56B5 84%, #07193D 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(22, 62, 134, 0.78), rgba(8, 24, 58, 0.87))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(11, 34, 78, 0.97), rgba(5, 16, 40, 0.98))',
                '--aw-border-subtle': 'rgba(191, 219, 254, 0.19)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.64)',
                '--aw-text-primary': '#F5F8FF',
                '--aw-text-secondary': '#C8DCFA',
                '--aw-text-muted': '#96B0DC',
                '--aw-text-arabic': '#FFF6DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 18, 44, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(226, 232, 240, 0.17)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'sage-moss-harmony',
            name: 'Sage & Moss Harmony',
            swatchDay: '#E3EFE0',
            swatchNight: '#2B4725',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F5FAF3 0%, #E3EFE0 52%, #C7DEC2 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 252, 0.88)',
                '--aw-surface-modal': 'rgba(248, 252, 247, 0.97)',
                '--aw-border-subtle': 'rgba(43, 71, 37, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.52)',
                '--aw-text-primary': '#182414',
                '--aw-text-secondary': '#3E5736',
                '--aw-text-muted': '#5E7855',
                '--aw-text-arabic': '#12210E',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(43, 71, 37, 0.09)',
                '--aw-control-bg': 'rgba(43, 71, 37, 0.06)',
                '--aw-dock-bg': 'rgba(249, 253, 248, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(22, 36, 16, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #101C0E 0%, #2B4725 48%, #46733B 84%, #162414 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(54, 82, 42, 0.78), rgba(20, 34, 16, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(34, 52, 28, 0.97), rgba(15, 25, 13, 0.98))',
                '--aw-border-subtle': 'rgba(217, 249, 157, 0.16)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#F5FAF2',
                '--aw-text-secondary': '#CFE0C5',
                '--aw-text-muted': '#9DB591',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(16, 26, 14, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'plum-orchid-velvet',
            name: 'Plum & Orchid Velvet',
            swatchDay: '#F1E4FA',
            swatchNight: '#541A69',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FBF6FF 0%, #F1E4FA 52%, #DFC8F2 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 255, 0.88)',
                '--aw-surface-modal': 'rgba(251, 248, 255, 0.97)',
                '--aw-border-subtle': 'rgba(84, 26, 105, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#261038',
                '--aw-text-secondary': '#563473',
                '--aw-text-muted': '#785694',
                '--aw-text-arabic': '#1E0B2E',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(84, 26, 105, 0.09)',
                '--aw-control-bg': 'rgba(84, 26, 105, 0.06)',
                '--aw-dock-bg': 'rgba(251, 248, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(48, 16, 76, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1A0926 0%, #3B1766 48%, #7D2999 85%, #240D36 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(78, 26, 112, 0.78), rgba(32, 11, 50, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 18, 76, 0.97), rgba(24, 8, 38, 0.98))',
                '--aw-border-subtle': 'rgba(233, 213, 255, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#FAF5FF',
                '--aw-text-secondary': '#DEC9F2',
                '--aw-text-muted': '#B398CC',
                '--aw-text-arabic': '#FFF5DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(24, 9, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60), inset 0 1px 0 rgba(243, 232, 255, 0.16)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'turquoise-lagoon-mist',
            name: 'Turquoise & Lagoon Mist',
            swatchDay: '#DDF3F5',
            swatchNight: '#0B4F66',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F2FAFB 0%, #DDF3F5 52%, #C2E5EA 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.88)',
                '--aw-surface-modal': 'rgba(246, 252, 254, 0.97)',
                '--aw-border-subtle': 'rgba(11, 79, 102, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#09252E',
                '--aw-text-secondary': '#2D5461',
                '--aw-text-muted': '#507682',
                '--aw-text-arabic': '#041B29',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(11, 79, 102, 0.09)',
                '--aw-control-bg': 'rgba(11, 79, 102, 0.06)',
                '--aw-dock-bg': 'rgba(248, 253, 255, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(8, 46, 60, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #041B29 0%, #083C59 50%, #0F6B99 86%, #052836 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(15, 76, 106, 0.78), rgba(7, 36, 52, 0.86))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(9, 48, 70, 0.97), rgba(5, 26, 40, 0.98))',
                '--aw-border-subtle': 'rgba(165, 243, 252, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.58)',
                '--aw-text-primary': '#F2FAFC',
                '--aw-text-secondary': '#C2E2EC',
                '--aw-text-muted': '#8FB8C4',
                '--aw-text-arabic': '#FDF6DC',
                '--aw-accent-gold': '#8CE0F5',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(6, 26, 40, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.58)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'bronze-ochre-amber',
            name: 'Bronze & Ochre Amber',
            swatchDay: '#F5E7CE',
            swatchNight: '#422815',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FCF7EE 0%, #F5E7CE 54%, #E6CFA6 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 252, 246, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 241, 0.97)',
                '--aw-border-subtle': 'rgba(98, 66, 24, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.54)',
                '--aw-text-primary': '#291A0B',
                '--aw-text-secondary': '#5E4427',
                '--aw-text-muted': '#806242',
                '--aw-text-arabic': '#1C110A',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.11)',
                '--aw-control-bg': 'rgba(110, 80, 38, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 241, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(68, 44, 14, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #1C110A 0%, #422815 50%, #734922 86%, #261107 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(78, 50, 28, 0.80), rgba(36, 22, 12, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(52, 33, 19, 0.97), rgba(26, 16, 10, 0.98))',
                '--aw-border-subtle': 'rgba(242, 211, 132, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#FBF6EE',
                '--aw-text-secondary': '#DFCEB7',
                '--aw-text-muted': '#B59E84',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(30, 19, 12, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'rose-quartz-velvet',
            name: 'Rose Quartz & Velvet',
            swatchDay: '#FAE6EC',
            swatchNight: '#752B43',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FFF7F9 0%, #FAE6EC 52%, #F0CFD9 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 254, 0.89)',
                '--aw-surface-modal': 'rgba(253, 248, 250, 0.97)',
                '--aw-border-subtle': 'rgba(117, 43, 67, 0.14)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.52)',
                '--aw-text-primary': '#2E111B',
                '--aw-text-secondary': '#663445',
                '--aw-text-muted': '#8A5668',
                '--aw-text-arabic': '#3B1824',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(179, 75, 108, 0.09)',
                '--aw-control-bg': 'rgba(179, 75, 108, 0.06)',
                '--aw-dock-bg': 'rgba(253, 248, 250, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(76, 22, 40, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #3B1824 0%, #752B43 52%, #B34B6C 88%, #2B0D18 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(124, 48, 74, 0.80), rgba(56, 20, 32, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(84, 30, 48, 0.97), rgba(42, 14, 24, 0.98))',
                '--aw-border-subtle': 'rgba(254, 205, 211, 0.17)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#FFF5F8',
                '--aw-text-secondary': '#F5CCD9',
                '--aw-text-muted': '#CC97A8',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': 'rgba(44, 15, 25, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'slate-steel-silver',
            name: 'Slate Steel & Silver',
            swatchDay: '#E2E8F0',
            swatchNight: '#243245',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #F8FAFC 0%, #E2E8F0 52%, #CBD5E1 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.90)',
                '--aw-surface-modal': 'rgba(248, 250, 252, 0.97)',
                '--aw-border-subtle': 'rgba(36, 50, 69, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.50)',
                '--aw-text-primary': '#10161F',
                '--aw-text-secondary': '#334155',
                '--aw-text-muted': '#64748B',
                '--aw-text-arabic': '#0F172A',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(36, 50, 69, 0.08)',
                '--aw-control-bg': 'rgba(36, 50, 69, 0.06)',
                '--aw-dock-bg': 'rgba(248, 250, 252, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(16, 22, 31, 0.16)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #10161F 0%, #243245 52%, #3D526E 88%, #16202C 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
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
                '--aw-gloss-opacity': '0'
            }
        },
        {
            id: 'amber-copper-glow',
            name: 'Amber & Copper Glow',
            swatchDay: '#FCE8D2',
            swatchNight: '#5E270E',
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #FFF8F0 0%, #FCE8D2 52%, #F2D0AA 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'rgba(255, 253, 248, 0.89)',
                '--aw-surface-modal': 'rgba(253, 249, 242, 0.97)',
                '--aw-border-subtle': 'rgba(94, 39, 14, 0.15)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.54)',
                '--aw-text-primary': '#291308',
                '--aw-text-secondary': '#61341B',
                '--aw-text-muted': '#855235',
                '--aw-text-arabic': '#261107',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(158, 68, 24, 0.10)',
                '--aw-control-bg': 'rgba(158, 68, 24, 0.06)',
                '--aw-dock-bg': 'rgba(253, 249, 242, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px rgba(72, 28, 8, 0.17)',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, #261107 0%, #5E270E 52%, #9E4418 88%, #1C0C05 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none',
                '--aw-surface-card': 'linear-gradient(145deg, rgba(108, 44, 16, 0.80), rgba(44, 18, 6, 0.88))',
                '--aw-surface-modal': 'linear-gradient(165deg, rgba(72, 28, 10, 0.97), rgba(32, 12, 4, 0.98))',
                '--aw-border-subtle': 'rgba(254, 215, 170, 0.18)',
                '--aw-border-gold': 'rgba(242, 211, 132, 0.60)',
                '--aw-text-primary': '#FFF7EE',
                '--aw-text-secondary': '#F5D4B3',
                '--aw-text-muted': '#CCA07A',
                '--aw-text-arabic': '#FFF4D6',
                '--aw-accent-gold': '#F2D384',
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 245, 225, 0.08)',
                '--aw-dock-bg': 'rgba(34, 14, 5, 0.94)',
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
            }
        }
    ];

    /* === AWRAAD_UNLIMITED_PALETTES_START === */
    // Future mein naye palettes sirf neeche 1 line mein add karein (ya ~/add_palette.py chalayein):
    // Format: { name: 'Palette Name', day: ['#Light1', '#Light2', '#Light3'], night: ['#Dark1', '#Dark2', '#Dark3'], accent: '#F2D384' }
    var EXTRA_SIMPLE_PALETTES = [
        {"name":"Evergreen & Lime Velvet","day":["#F4FAF0","#DDF0D1","#C0E0AD"],"night":["#0C1F0D","#1D451F","#347336"],"accent":"#F2D384"},
        {"name":"Ash & Smoke Pearl","day":["#F7F8FA","#E6E8EC","#D0D5DD"],"night":["#111317","#252A33","#3F4754"],"accent":"#E2E8F0"},
        {"name":"Rosewood & Dusty Rose","day":["#FDF5F6","#F5DFE3","#E8C3CA"],"night":["#260B10","#571A24","#8C2D3C"],"accent":"#F2D384"},
        {"name":"Wisteria & Soft Lilac","day":["#FBF7FF","#EFE3FC","#DEC9F7"],"night":["#1A0D2B","#391C5E","#5F3199"],"accent":"#F2D384"},
        {"name":"Prussian & Arctic Blue","day":["#F2F8FC","#D7E9F7","#B5D4ED"],"night":["#03101F","#0A294A","#154980"],"accent":"#DCEBFF"},
        {"name":"Mulberry & Blackberry","day":["#FDF5FA","#F2DCEB","#E3BFD8"],"night":["#1F0718","#4A1138","#7D1E5E"],"accent":"#F2D384"},
        {"name":"Jade Dome & Cypress","day":["#F2FAF6","#D8F0E4","#B8E0CC"],"night":["#042118","#0A4A36","#147A59"],"accent":"#F2D384"},
        {"name":"Periwinkle & Cornflower","day":["#F5F7FF","#E0E7FF","#C4D2FF"],"night":["#0B1233","#1C2B6E","#334CB3"],"accent":"#F2D384"},
        {"name":"Petrol & Atlantic","day":["#F0F8FA","#D5ECF2","#B4DCE6"],"night":["#041621","#093147","#12577A"],"accent":"#9CE3F7"},
        {"name":"Saffron & Honey Gold","day":["#FFFBF0","#FBF0CE","#F2DC9B"],"night":["#261905","#593B0C","#966515"],"accent":"#F2D384"},
        {"name":"Terracotta & Clay","day":["#FFF5EE","#F6DEC9","#E8BE9E"],"night":["#29120A","#612B17","#9E4728"],"accent":"#F2D384"},
        {"name":"Adore Blush","day":["#F9F3F5","#F2E1E5","#EBC9D1"],"night":["#220A0F","#3A101A","#551826"],"accent":"#E3A1B0","dayAccent":"#71192D"},
        {"name":"Sweetheart Peach","day":["#F9F4F3","#F2E4E1","#EBD0C9"],"night":["#230E08","#3C170E","#592215"],"accent":"#E9AA9B","dayAccent":"#7A2510"},
        {"name":"Purity Cream","day":["#F9F6F3","#F2E9E1","#EBDAC9"],"night":["#231608","#3C250E","#593615"],"accent":"#EAC19A","dayAccent":"#7B440F"},
        {"name":"Gentleness Vanilla","day":["#F9F7F3","#F2EEE1","#EBE3C9"],"night":["#231C09","#3B310F","#584816"],"accent":"#F2D384","dayAccent":"#F2D384"},
        {"name":"Safety Seafoam","day":["#F5F7F6","#E5EDEA","#D2E2DA"],"night":["#111A16","#1E2C25","#2C4237"],"accent":"#ACD7C3","dayAccent":"#305A46"},
        {"name":"Connection Sky","day":["#F4F7F8","#E2EBF0","#CCDDE8"],"night":["#0E171D","#182832","#243B4A"],"accent":"#ACC7D7","dayAccent":"#294B61"},
        {"name":"Empathy Periwinkle","day":["#F4F4F8","#E4E3F0","#CFCEE6"],"night":["#100F1D","#1B1931","#282648"],"accent":"#AFACD7","dayAccent":"#2F2C5E"},
        {"name":"Acceptance Lavender","day":["#F7F4F8","#ECE4EF","#DFCFE5"],"night":["#190F1C","#2A1A30","#3E2747"],"accent":"#CCACD7","dayAccent":"#4F2E5C"},
        {"name":"Admiration Mauve","day":["#F9F3F6","#F2E1EB","#EBC9DC"],"night":["#200C17","#361427","#501D3A"],"accent":"#DDA6C6","dayAccent":"#6A204A"},
        {"name":"Moonlit Pearl","day":["#F8F6F4","#EFEAE4","#E5DBCF"],"night":["#1C160F","#30261A","#473827"],"accent":"#D7C3AC","dayAccent":"#5C462E"},
        {"name":"Miracle Ocean","day":["#F3F7F9","#E1EBF2","#C9DEEB"],"night":["#081923","#0E2B3C","#153F59"],"accent":"#9BCBE9","dayAccent":"#10527A"},
        {"name":"Miracle Turquoise","day":["#F3F8F9","#E1F1F2","#C9E8EB"],"night":["#082123","#0E383C","#155358"],"accent":"#9EE0E6","dayAccent":"#146E76"},
        {"name":"Miracle Emerald","day":["#F3F9F5","#E1F2E7","#C9EBD6"],"night":["#082312","#0E3C20","#15592F"],"accent":"#9DE7B9","dayAccent":"#137739"},
        {"name":"Jewel Cobalt","day":["#F3F5F9","#E1E5F2","#C9D2EB"],"night":["#091023","#0F1B3B","#162858"],"accent":"#9FB2E5","dayAccent":"#152F74"},
        {"name":"Aventurine","day":["#F3F9F7","#E1F2EC","#C9EBE0"],"night":["#0A2119","#12382B","#1A5340"],"accent":"#A3E0CC","dayAccent":"#1C6E53"}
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
        var nightGold = item.accent || '#F2D384';
        var dayGold = item.dayAccent || '#F2D384';
        var slug = item.id || ('custom-' + String(item.name || ('palette-' + idx)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));

        return {
            id: slug,
            name: item.name || ('Custom Palette ' + (idx + 1)),
            swatchDay: d2,
            swatchNight: n2,
            day: {
                '--aw-bg-gradient': 'linear-gradient(155deg, ' + d1 + ' 0%, ' + d2 + ' 52%, ' + d3 + ' 100%)',
                '--aw-bg-gloss': 'none',
                '--aw-bg-gloss-secondary': 'none' + awHexToRgba(n2, 0.13) + ' 0%, transparent 54%)',
                '--aw-surface-card': 'rgba(255, 255, 255, 0.89)',
                '--aw-surface-modal': 'rgba(250, 252, 250, 0.97)',
                '--aw-border-subtle': awHexToRgba(n2, 0.15),
                '--aw-border-gold': 'rgba(242, 211, 132, 0.54)',
                '--aw-text-primary': '#102028',
                '--aw-text-secondary': '#344E58',
                '--aw-text-muted': '#5A727C',
                '--aw-text-arabic': '#091E24',
                '--aw-accent-gold': dayGold,
                '--aw-pill-bg': awHexToRgba(n2, 0.09),
                '--aw-control-bg': awHexToRgba(n2, 0.06),
                '--aw-dock-bg': 'rgba(251, 253, 251, 0.94)',
                '--aw-shadow-card': '0 10px 26px -12px ' + awHexToRgba(n1, 0.18) + '',
                '--aw-gloss-opacity': '0'
            },
            night: {
                '--aw-bg-gradient': 'linear-gradient(155deg, ' + n1 + ' 0%, ' + n2 + ' 50%, ' + n3 + ' 86%, ' + n1 + ' 100%)',
                '--aw-bg-gloss': 'none' + awHexToRgba(n3, 0.30) + ' 0%, rgba(242, 211, 132, 0.12) 38%, transparent 68%)',
                '--aw-bg-gloss-secondary': 'none' + awHexToRgba(nightGold, 0.21) + ' 0%, transparent 55%)',
                '--aw-surface-card': 'linear-gradient(145deg, ' + awHexToRgba(n2, 0.78) + ', ' + awHexToRgba(n1, 0.88) + ')',
                '--aw-surface-modal': 'linear-gradient(165deg, ' + awHexToRgba(n2, 0.96) + ', ' + awHexToRgba(n1, 0.98) + ')',
                '--aw-border-subtle': 'rgba(255, 255, 255, 0.17)',
                '--aw-border-gold': awHexToRgba(nightGold, 0.60),
                '--aw-text-primary': '#F7FAFC',
                '--aw-text-secondary': '#D6E2EC',
                '--aw-text-muted': '#A3B6C6',
                '--aw-text-arabic': '#FFF6DE',
                '--aw-accent-gold': nightGold,
                '--aw-pill-bg': 'rgba(242, 211, 132, 0.16)',
                '--aw-control-bg': 'rgba(255, 255, 255, 0.08)',
                '--aw-dock-bg': awHexToRgba(n1, 0.94),
                '--aw-shadow-card': '0 14px 32px -10px rgba(0, 0, 0, 0.60)',
                '--aw-gloss-opacity': '0'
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
    window.__awMergeExtraPalettesV2 = function (extraArr) {
        if (!Array.isArray(extraArr) || !extraArr.length) return PALETTES.length;
        var seenNames = new Set();
        var seenIds = new Set();
        var seenSwatches = new Set();
        PALETTES.forEach(function (p) {
            if (!p) return;
            var k = (p.name ? String(p.name) : "").trim().toLowerCase();
            var id = (p.id ? String(p.id) : "").trim().toLowerCase();
            var sw = ((p.swatchDay || "") + "|" + (p.swatchNight || "")).toLowerCase();
            if (k) seenNames.add(k);
            if (id) seenIds.add(id);
            if (sw.length > 1) seenSwatches.add(sw);
        });
        for (var i = 0; i < extraArr.length; i++) {
            var item = extraArr[i];
            if (!item || !item.name) continue;
            var k2 = String(item.name).trim().toLowerCase();
            var id2 = (item.id ? String(item.id) : "").trim().toLowerCase();
            var dHex = item.swatchDay || (Array.isArray(item.day) ? item.day[1] : "");
            var nHex = item.swatchNight || (Array.isArray(item.night) ? item.night[1] : "");
            var sw2 = (String(dHex || "") + "|" + String(nHex || "")).toLowerCase();
            if (seenNames.has(k2) || (id2 && seenIds.has(id2)) || (sw2.length > 1 && seenSwatches.has(sw2))) continue;
            seenNames.add(k2);
            if (id2) seenIds.add(id2);
            if (sw2.length > 1) seenSwatches.add(sw2);
            if (item.day && item.night && !Array.isArray(item.day) && item.day["--aw-bg-gradient"]) {
                PALETTES.push(item);
            } else if (item.day || item.night) {
                PALETTES.push(awBuildPaletteObject(item, PALETTES.length));
            }
        }
        window.AWRAAD_TOTAL_PALETTES = PALETTES.length;
        if (document.body && typeof applyModernPalette === "function") applyModernPalette();
        return PALETTES.length;
    };

/* === AW_DEDUP_HELPER_V1_START === */
window.__awDeduplicatePalettesV1 = function () {
  if (!Array.isArray(PALETTES) || PALETTES.length < 2) return PALETTES ? PALETTES.length : 0;

  function parseHex(str) {
    var m = String(str || '').trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (!m) return null;
    var h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function extractHexes(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val.filter(function (x) { return typeof x === 'string'; });
    if (typeof val === 'string') return val.match(/#[0-9a-fA-F]{3,6}\b/g) || [];
    return [];
  }
  function rgbToLab(rgb) {
    var lin = [];
    for (var i = 0; i < 3; i++) {
      var v = rgb[i] / 255;
      lin.push(v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92);
    }
    var x = (lin[0] * 0.4124564 + lin[1] * 0.3575761 + lin[2] * 0.1804375) / 0.95047;
    var y = (lin[0] * 0.2126729 + lin[1] * 0.7151522 + lin[2] * 0.0721750) / 1.00000;
    var z = (lin[0] * 0.0193339 + lin[1] * 0.1191920 + lin[2] * 0.9503041) / 1.08883;
    function f(t) { return t > 0.008856 ? Math.pow(t, 1 / 3) : 7.787 * t + 16 / 116; }
    x = f(x); y = f(y); z = f(z);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  function deltaE(c1, c2) {
    if (!c1 || !c2) return 999;
    var a = rgbToLab(c1), b = rgbToLab(c2);
    var dL = a[0] - b[0], da = a[1] - b[1], db = a[2] - b[2];
    return Math.sqrt(dL * dL + da * da + db * db);
  }
  function getSig(p) {
    var nList = extractHexes(p.night).concat(extractHexes(p.swatchNight), extractHexes(p.nightBg), extractHexes(p.darkBg), extractHexes(p.dark));
    var dList = extractHexes(p.day).concat(extractHexes(p.swatchDay), extractHexes(p.dayBg), extractHexes(p.lightBg), extractHexes(p.light));
    var nMid = nList.length >= 2 ? parseHex(nList[1]) : parseHex(nList[0]);
    var nHi = nList.length ? parseHex(nList[nList.length - 1]) : nMid;
    var dMid = dList.length >= 2 ? parseHex(dList[1]) : parseHex(dList[0]);
    return {
      id: String(p.id || '').trim().toLowerCase(),
      name: String(p.name || '').trim().toLowerCase(),
      nMid: nMid,
      nHi: nHi || nMid,
      dMid: dMid
    };
  }
  function isDuplicateOrIdentical(a, b) {
    if (a.id && b.id && a.id === b.id) return true;
    if (a.name && b.name && a.name === b.name) return true;
    if (!a.nMid || !b.nMid) return false;
    var dMid = deltaE(a.nMid, b.nMid);
    var dHi = deltaE(a.nHi, b.nHi);
    var dDay = (a.dMid && b.dMid) ? deltaE(a.dMid, b.dMid) : 0;
    // Balanced perceptual match: removes exact duplicates & identical clones while keeping every distinct shade!
    if (dMid < 5.5 && dHi < 7.0) return true;
    if (dMid < 8.5 && dHi < 10.0 && dDay < 9.5) return true;
    return false;
  }

  var activeId = '';
  try {
    activeId = String(document.documentElement.getAttribute('data-aw-palette') || '').toLowerCase();
  } catch (e) {}

  var kept = [];
  var keptSigs = [];
  for (var i = 0; i < PALETTES.length; i++) {
    var item = PALETTES[i];
    if (!item || typeof item !== 'object') continue;
    var sig = getSig(item);
    var dupIdx = -1;
    if (i > 0) {
      for (var k = 0; k < keptSigs.length; k++) {
        if (isDuplicateOrIdentical(sig, keptSigs[k])) {
          dupIdx = k;
          break;
        }
      }
    }
    if (dupIdx === -1) {
      kept.push(item);
      keptSigs.push(sig);
    } else if (activeId && sig.id === activeId && dupIdx > 0 && keptSigs[dupIdx].id !== activeId) {
      kept[dupIdx] = item;
      keptSigs[dupIdx] = sig;
    }
  }

  if (kept.length !== PALETTES.length) {
    PALETTES.splice(0, PALETTES.length);
    for (var j = 0; j < kept.length; j++) PALETTES.push(kept[j]);
  }
      try { if (typeof applyModernPalette === 'function') applyModernPalette(); } catch (e) {}
  return PALETTES.length;
};
/* === AW_DEDUP_HELPER_V1_END === */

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
        var t = awGetSunSwitchTimes();
        var shifted = new Date(now.getTime());
        var mins = shifted.getHours() * 60 + shifted.getMinutes();
        if (mins < t.sunriseMin) shifted.setDate(shifted.getDate() - 1);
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
        var t = awGetSunSwitchTimes();
        var mins = now.getHours() * 60 + now.getMinutes();
        return mins >= t.sunriseMin && mins < t.maghribMin;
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
        toast.setAttribute('dir', 'auto');
        toast.textContent = (typeof window.awT === 'function') ? window.awT(msg) : msg;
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
        /* AWRAAD_SACRED_SYNC_IN_APPLY */
        var awSacOn = localStorage.getItem("awraad_sacred_name_color") === "on";
        root.classList.toggle("aw-sacred-off", !awSacOn);
        body.classList.toggle("aw-sacred-off", !awSacOn);
        body.classList.add('awraad-modern-ui');

        var hasCustomBg = !!localStorage.getItem('app_custom_bg');
        var now = new Date();
        /* AWRAAD_AUTO66_BOUNDARY_RESUME_V1 */
        var _navOvUntil = parseInt(localStorage.getItem(STORAGE_NAV_OVERRIDE_UNTIL) || '0', 10);
        if (_navOvUntil > 0 && now.getTime() >= _navOvUntil) {
            localStorage.removeItem(STORAGE_NAV_OVERRIDE_UNTIL);
            localStorage.setItem(STORAGE_DYNAMIC, 'true');
            if (typeof syncSequenceToManual === 'function') {
                syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE));
            }
            _navOvUntil = 0;
        }
        /* === AW_ROYAL_EMERALD_INIT_V1_START === */
        try {
            if (!localStorage.getItem("aw_royal_emerald_v88_init")) {
                localStorage.setItem("aw_royal_emerald_v88_init", "1");
                localStorage.removeItem("app_custom_bg");
                localStorage.setItem(STORAGE_DYNAMIC, "false");
                localStorage.setItem(STORAGE_MANUAL_PALETTE, "0");
                localStorage.setItem(STORAGE_MANUAL_MODE, "night");
                hasCustomBg = false;
            }
        } catch (e) {}
        /* === AW_ROYAL_EMERALD_INIT_V1_END === */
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
        /* === AW_ROYAL_EMERALD_ATTR_V1_START === */
        if (palette && palette.id) {
            root.setAttribute("data-aw-palette", palette.id);
            body.setAttribute("data-aw-palette", palette.id);
        }
        /* === AW_ROYAL_EMERALD_ATTR_V1_END === */
        if (typeof window.awApplySmartContrast === 'function') window.awApplySmartContrast(palette, mode);
        /* === AW_THEME_CLEAN_SWITCH_V814_START === */
        try {
            if (palette && palette.id) {
                root.setAttribute("data-aw-palette", palette.id);
                body.setAttribute("data-aw-palette", palette.id);
            } else {
                root.removeAttribute("data-aw-palette");
                body.removeAttribute("data-aw-palette");
            }
            if (!hasCustomBg) {
                body.style.removeProperty("background");
                body.style.removeProperty("background-color");
                var _bgL = document.querySelector(".awraad-bg-layer");
                if (_bgL && _bgL.style) { _bgL.style.removeProperty("background"); _bgL.style.removeProperty("background-color"); }
                if (tokens && tokens["--aw-bg-gradient"]) root.style.background = tokens["--aw-bg-gradient"];
                var _snap = {};
                try { _snap = JSON.parse(localStorage.getItem("awraad_instant_boot_v1") || "{}") || {}; } catch (e) { _snap = {}; }
                _snap.id = (palette && palette.id) || "";
                _snap.dark = (mode === "night");
                _snap.tokens = Object.assign({}, tokens || {});
                localStorage.setItem("awraad_instant_boot_v1", JSON.stringify(_snap));
            }
        } catch (e) {}
        /* === AW_THEME_CLEAN_SWITCH_V814_END === */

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
        /* AWRAAD_NAV_BTN_TITLE_SYNC_V1 */
        var _navToggleEl = document.getElementById('darkModeToggleNav');
        if (_navToggleEl) {
            var _isN = (mode === 'night');
            if (typeof window.awraadSetDarkModeIcon === 'function') {
                window.awraadSetDarkModeIcon(_isN);
            }
            _navToggleEl.setAttribute('data-aw-auto-sync', dynamicOn ? 'auto' : (_navOvUntil > 0 ? 'temp' : 'manual'));
            _navToggleEl.title = dynamicOn
                ? ('Auto Sunrise/Maghrib Active (' + (_isN ? 'Night' : 'Day') + ') — Tap to switch')
                : (_navOvUntil > 0
                    ? ((_isN ? 'Night' : 'Day') + ' Mode — Auto resumes at ' + awFormatSunClock(_navOvUntil))
                    : ('Toggle Dark/Light Mode (Syncs with Sunrise/Maghrib)'));
        }
        if (typeof window.awSyncTasbeehThemeColors === 'function') {
            try { window.awSyncTasbeehThemeColors(); } catch (e) {}
        }
    }

    window.awApplyModernPaletteNow = applyModernPalette;

    function updateThemeBannerUI(palette, mode, dynamicOn) {
        var glyph = document.getElementById('awTbGlyph');
        var nameEl = document.getElementById('awTbName');
        var subEl = document.getElementById('awTbSub');
        if (!nameEl) return;

        var isNight = mode === 'night';
        if (glyph) glyph.textContent = isNight ? '☾' : '☀';
        nameEl.textContent = palette.name;
        if (subEl) {
            var _st = awGetSunSwitchTimes();
            subEl.textContent = dynamicOn
                ? ('Auto Dynamic • ' + (isNight ? ('Night (Maghrib ' + _st.maghribLabel + ' – Sunrise ' + _st.sunriseLabel + ')') : ('Light (Sunrise ' + _st.sunriseLabel + ' – Maghrib ' + _st.maghribLabel + ')')))
                : ('Manual Theme • ' + (isNight ? 'Velvet Dark' : 'Light')); /* AWRAAD_BANNER_AUTO66_SUB_V1 */
            if (!dynamicOn) {
                var _ov = parseInt(localStorage.getItem(STORAGE_NAV_OVERRIDE_UNTIL) || '0', 10);
                if (_ov > Date.now()) {
                    subEl.textContent = (isNight ? 'Night' : 'Light Day') + ' • Auto resumes at ' + awFormatSunClock(_ov);
                }
            }
        }
    }

    function injectAmbientAndChrome() {
        // 1. Ambient Gloss Layers
        if (!document.querySelector('.awraad-bg-layer')) {
            var bgLyr = document.createElement('div');
            bgLyr.className = 'awraad-bg-layer print-none';
            document.body.insertBefore(bgLyr, document.body.firstChild);
        }
        if (!document.querySelector('.awraad-gloss-layer')) {
            var gloss = document.createElement('div');
            gloss.className = 'awraad-gloss-layer print-none';
            var shine = document.createElement('div');
            shine.className = 'awraad-shine-sweep print-none';
            var refBg = document.querySelector('.awraad-bg-layer');
            if (refBg && refBg.parentNode === document.body) {
                refBg.insertAdjacentElement('afterend', shine);
                refBg.insertAdjacentElement('afterend', gloss);
            } else {
                document.body.insertBefore(shine, document.body.firstChild);
                document.body.insertBefore(gloss, document.body.firstChild);
            }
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
                        '<div id="awTbSub" class="awraad-tb-sub">Auto Dynamic • Sunrise / Maghrib</div>' +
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
                '<button type="button" class="awraad-dock-btn" id="awDockAwraadBtn" data-dock-action="awraad">' + (I.book || '📖') + '<span>Awraad</span></button>' +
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
        if (pSub) pSub.textContent = (mode === 'night' ? 'Velvet Dark Night' : 'Light Day') + ' • ' + (paletteIdx + 1) + ' / ' + PALETTES.length + ' Themes';

        var pref = dynamicOn ? 'auto' : (mode === 'day' ? 'light' : 'dark');
        ['awSegAuto', 'awSegLight', 'awSegDark'].forEach(function (id) {
            var el = document.getElementById(id);
            if (!el) return;
            var active = (id === 'awSegAuto' && pref === 'auto') ||
                         (id === 'awSegLight' && pref === 'light') ||
                         (id === 'awSegDark' && pref === 'dark');
            el.classList.toggle('active', active);
        });

        var prevChip = document.querySelector('#awPalettePickerRow .aw-palette-chip.active');
        if (prevChip) prevChip.classList.remove('active');
        var nextChip = document.querySelector('#awPalettePickerRow .aw-palette-chip[data-pidx="' + paletteIdx + '"]');
        if (nextChip) nextChip.classList.add('active');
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
                '<button type="button" id="awSegAuto" class="aw-seg-btn">Auto (Sunrise / Maghrib)</button>' +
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
        /* AWRAAD_P1_P6_INJECTED_V2 */
        // Point 1: Allah & Huzoor Name Color Toggle (Native .awake-toggle UI, Default OFF)
        var sacredRow = document.createElement('div');
        sacredRow.className = 'settings-awake-row aw-sacred-toggle-row';
        var sacredIsOn = localStorage.getItem('awraad_sacred_name_color') === 'on';
        sacredRow.innerHTML =
            '<label class="awake-toggle">' +
                '<input type="checkbox" id="awSacredColorToggle"' + (sacredIsOn ? ' checked' : '') + '>' +
                '<span class="awake-track" id="awSacredTxt">' + (sacredIsOn ? 'ON' : 'OFF') + '</span>' +
            '</label>' +
            '<span class="settings-label-lg" style="font-size:15px;">Allah &amp; Huzoor Name Color</span>';
        var sacredChk = sacredRow.querySelector('#awSacredColorToggle');
        var sacredLbl = sacredRow.querySelector('#awSacredTxt');
        if (sacredChk) {
            sacredChk.addEventListener('change', function () {
                var on = !!sacredChk.checked;
                localStorage.setItem('awraad_sacred_name_color', on ? 'on' : 'off');
                if (sacredLbl) sacredLbl.textContent = on ? 'ON' : 'OFF';
                document.documentElement.classList.toggle('aw-sacred-off', !on);
                if (document.body) document.body.classList.toggle('aw-sacred-off', !on);
                showToast(on ? 'Sacred Name Colors ON' : 'Sacred Name Colors OFF');
            });
        }
        catAppearance.appendChild(sacredRow);

        // Point 6: Line Spacing Default Checkbox (Default = 3.2)
        var lhControlNode = lhSlider;
        if (lhSlider) {
            var lhWrap = document.createElement('div');
            lhWrap.className = 'aw-lh-default-wrap';
            lhWrap.appendChild(lhSlider);
            var lhLbl = document.createElement('label');
            lhLbl.className = 'aw-lh-default-lbl';
            lhLbl.innerHTML = '<input type="checkbox" id="awLineHeightDefaultChk"> Default (3.2)';
            lhWrap.appendChild(lhLbl);
            var defChk = lhLbl.querySelector('#awLineHeightDefaultChk');
            var syncDefLh = function () {
                var saved = localStorage.getItem('app_line_height');
                var v = parseFloat(saved || lhSlider.value || '3.2');
                defChk.checked = (!saved || Math.abs(v - 3.2) < 0.05);
            };
            syncDefLh();
            defChk.addEventListener('change', function () {
                if (defChk.checked) {
                    lhSlider.value = '3.2';
                    localStorage.setItem('app_line_height', '3.2');
                    var vl = document.getElementById('lineHeightValueLabel');
                    if (vl) vl.textContent = 'Default (3.2x)';
                    lhSlider.dispatchEvent(new Event('input', { bubbles: true }));
                }
            });
            lhSlider.addEventListener('input', syncDefLh);
            lhControlNode = lhWrap;
        }

        [tajweedRow, previewTitle, previewBox, arTitle, arSlider, urTitle, urSlider, lhTitle, lhControlNode, brTitle, brRow].forEach(function (n) {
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
                    showToast('Daily Dynamic Background ON (Sunrise / Maghrib)');
                } else {
                    showToast('Daily Dynamic Background OFF');
                }
                applyModernPalette();
            });
        }

        function setPref(pref) {
            localStorage.removeItem('app_custom_bg');
            /* AWRAAD_SETPREF_CLEAR_NAV_OV_V1 */
            localStorage.removeItem(STORAGE_NAV_OVERRIDE_UNTIL);
            if (pref === 'auto') {
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('true');
                showToast('Auto (Sunrise / Maghrib) Mode Active');
            } else {
                (function(v){ localStorage.setItem(STORAGE_DYNAMIC, v); if (v === '1' || v === 'true' || v === 'on' || v === true) { syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); } })('false');
                localStorage.setItem(STORAGE_MANUAL_MODE, pref === 'light' ? 'day' : 'night');
                showToast(pref === 'light' ? 'Manual Light Palette Active' : 'Manual Velvet Dark Active');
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
        /* === AWRAAD_NAV_AUTO66_SYNC_V1_START === */
        // Capture-phase sync for Top-Right Day/Night button <-> Auto (6 AM / 6 PM)
        // Runs before Tajweed_rules.js swaps btn.innerHTML so SVG clicks are never missed
        document.addEventListener('click', function (e) {
            var toggleBtn = e.target && e.target.closest ? e.target.closest('#darkModeToggleNav') : null;
            if (!toggleBtn) return;
            setTimeout(function () {
                var isDarkNow = document.body.classList.contains('dark-mode') || document.documentElement.classList.contains('dark-mode');
                document.documentElement.classList.toggle('dark-mode', isDarkNow);
                document.body.classList.toggle('dark-mode', isDarkNow);
                localStorage.removeItem('app_custom_bg');
                localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');

                var now = new Date();
                var autoModeNow = isDaytime(now) ? 'day' : 'night';
                var tappedMode = isDarkNow ? 'night' : 'day';
                localStorage.setItem(STORAGE_MANUAL_MODE, tappedMode);

                if (tappedMode === autoModeNow) {
                    // Matches current 6 AM / 6 PM window -> immediately re-sync Auto (6/6)
                    localStorage.removeItem(STORAGE_NAV_OVERRIDE_UNTIL);
                    localStorage.setItem(STORAGE_DYNAMIC, 'true');
                    if (typeof syncSequenceToManual === 'function') {
                        syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE));
                    }
                    showToast('Auto (Sunrise / Maghrib) Synced • ' + (isDarkNow ? 'Night Mode' : 'Day Mode'));
                } else {
                    // Opposite of current window -> switch now, auto-resume at next 6:00 AM / 6:00 PM
                    var nextMs = awGetNext6SwitchMs(now);
                    var nextLbl = awFormatSunClock(nextMs);
                    localStorage.setItem(STORAGE_NAV_OVERRIDE_UNTIL, String(nextMs));
                    localStorage.setItem(STORAGE_DYNAMIC, 'false');
                    showToast((isDarkNow ? 'Night' : 'Day') + ' Mode • Auto resumes at ' + nextLbl);
                }
                applyModernPalette();
            }, 20);
        }, true);
        /* === AWRAAD_NAV_AUTO66_SYNC_V1_END === */
        // Sync when user taps Navbar Moon/Sun button
        document.addEventListener('click', function (e) {
            /* #darkModeToggleNav handled by capture-phase Auto 6/6 sync below */
            if (e.target.closest('#resetConfirmProceedBtn')) {
                setTimeout(function () {
                    (function(){ localStorage.removeItem(STORAGE_DYNAMIC); syncSequenceToManual(localStorage.getItem(STORAGE_MANUAL_PALETTE)); })();
                    localStorage.removeItem(STORAGE_NAV_OVERRIDE_UNTIL);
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
        requestAnimationFrame(function () {
            if (!document.querySelector('.awraad-bg-layer') && document.body) {
                var bgL = document.createElement('div');
                bgL.className = 'awraad-bg-layer';
                bgL.setAttribute('aria-hidden', 'true');
                document.body.insertBefore(bgL, document.body.firstChild);
            }
            if (document.querySelector('.awraad-bg-layer')) {
                document.documentElement.classList.add('aw-bg-layer-ready');
            }
        });
        applyModernPalette();
        watchSettingsAndNavbarToggle();

        // Check every 30s for automatic 6:00 AM / 6:00 PM switch
        setInterval(applyModernPalette, 30000);
        window.addEventListener('pageshow', applyModernPalette);
        /* AWRAAD_AUTO66_WAKE_SYNC_V1 */
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) applyModernPalette();
        });
        window.addEventListener('focus', applyModernPalette);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();

/* === AW_DYNAMIC_TJ_LEGEND_JS_START === */
(function(){
  // Delegated to Single-Source-of-Truth engine in Tajweed_rules.js (awSyncThemeTajweedEngine)
  window.awSyncTajweedLegend = function(){
    if (typeof window.awSyncThemeTajweedEngine === 'function') {
      try { window.awSyncThemeTajweedEngine(); } catch (e) {}
    }
  };
  var orig = window.awApplySmartContrast;
  if (typeof orig === 'function' && !orig.__awLegendWrapped) {
    window.awApplySmartContrast = function(){
      var res = orig.apply(this, arguments);
      setTimeout(window.awSyncTajweedLegend, 0);
      return res;
    };
    window.awApplySmartContrast.__awLegendWrapped = true;
  }
})();
/* === AW_DYNAMIC_TJ_LEGEND_JS_END === */

/* === AWRAAD_7_UPDATES_JS_START === */
(function () {
  var EXTRA_PALETTES = [{"id":"angel-white","name":"Angel White","swatchDay":"#FDFCFB","swatchNight":"#414444","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FDFDFC 0%, #FDFCFB 52%, #FCFBFA 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #414444 0%, #2E3132 50%, #1D1F21 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"champagne-angel","name":"Champagne Angel","swatchDay":"#FAF6F0","swatchNight":"#3F3F3B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FCF9F5 0%, #FAF6F0 52%, #F8F3EB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3F3F3B 0%, #2C2E2C 50%, #1C1D1D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"rose-angel","name":"Rose Angel","swatchDay":"#FAE9ED","swatchNight":"#3F3439","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FCF1F4 0%, #FAE9ED 52%, #F9E2E7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3F3439 0%, #2D262A 50%, #1C191C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"candy-angel","name":"Candy Angel","swatchDay":"#FBE1EB","swatchNight":"#402D36","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FDECF2 0%, #FBE1EB 52%, #FAD7E4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #402D36 0%, #2D2229 50%, #1C161B 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"princess-angel","name":"Princess Angel","swatchDay":"#F9DBE6","swatchNight":"#3E2732","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FBE8EF 0%, #F9DBE6 52%, #F7CEDD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3E2732 0%, #2C1E26 50%, #1B1419 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"lilac-angel","name":"Lilac Angel","swatchDay":"#F5EDF4","swatchNight":"#3B373F","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F9F4F8 0%, #F5EDF4 52%, #F2E7F1 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3B373F 0%, #2A292E 50%, #1A1A1E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"mauve-angel","name":"Mauve Angel","swatchDay":"#F2E5EE","swatchNight":"#383039","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F7EEF4 0%, #F2E5EE 52%, #EEDCE8 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #383039 0%, #28242B 50%, #19171C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sky-angel","name":"Sky Angel","swatchDay":"#EEF2F8","swatchNight":"#353B41","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F4F6FA 0%, #EEF2F8 52%, #E8EDF5 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #353B41 0%, #262B30 50%, #181C20 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sage-angel","name":"Sage Angel","swatchDay":"#EEF2EF","swatchNight":"#353B3A","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F4F6F4 0%, #EEF2EF 52%, #E8EDE9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #353B3A 0%, #262B2B 50%, #181C1C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"peachy","name":"Peachy","swatchDay":"#FAE2DA","swatchNight":"#3F2D28","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FCECE7 0%, #FAE2DA 52%, #F9D8CD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3F2D28 0%, #2D221F 50%, #1C1615 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"coral","name":"Coral","swatchDay":"#F8D5D4","swatchNight":"#3D2223","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FAE4E3 0%, #F8D5D4 52%, #F6C6C5 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3D2223 0%, #2B1B1C 50%, #1B1113 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"rosewood","name":"Rosewood","swatchDay":"#E5CED3","swatchNight":"#2D1C22","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EEDFE3 0%, #E5CED3 52%, #DCBCC4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2D1C22 0%, #20161B 50%, #140F13 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"fuchsia","name":"Fuchsia","swatchDay":"#EBBDD6","swatchNight":"#320D25","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F2D4E4 0%, #EBBDD6 52%, #E4A5C7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #320D25 0%, #240D1D 50%, #160914 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"magenta","name":"Magenta","swatchDay":"#DFBBCF","swatchNight":"#280C1F","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EAD3E0 0%, #DFBBCF 52%, #D4A3BE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #280C1F 0%, #1D0C19 50%, #120811 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"lilac","name":"Lilac","swatchDay":"#E5DCEF","swatchNight":"#2D283A","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EEE8F4 0%, #E5DCEF 52%, #DCCFE9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2D283A 0%, #201F2B 50%, #14141C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"amethyst","name":"Amethyst","swatchDay":"#D5C9E4","swatchNight":"#1F1831","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E4DCED 0%, #D5C9E4 52%, #C6B6DA 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1F1831 0%, #171425 50%, #0F0D19 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"plum","name":"Plum","swatchDay":"#CEBECB","swatchNight":"#1A0E1B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E0D5DE 0%, #CEBECB 52%, #BDA7B9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1A0E1B 0%, #140D17 50%, #0C0910 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"violet","name":"Violet","swatchDay":"#CCC7E6","swatchNight":"#181632","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DEDBEF 0%, #CCC7E6 52%, #BAB3DD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #181632 0%, #121326 50%, #0C0C19 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"periwinkle","name":"Periwinkle","swatchDay":"#D3DDF4","swatchNight":"#1E293E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E3E9F7 0%, #D3DDF4 52%, #C4D1F0 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1E293E 0%, #161F2E 50%, #0E141E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sky","name":"Sky","swatchDay":"#CEE6F4","swatchNight":"#19313E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DFEFF7 0%, #CEE6F4 52%, #BDDDF0 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #19313E 0%, #13242E 50%, #0C181E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"ocean","name":"Ocean","swatchDay":"#BAD0DE","swatchNight":"#081E2B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D3E1E9 0%, #BAD0DE 52%, #A2C0D2 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #081E2B 0%, #081821 50%, #051016 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"turquoise","name":"Turquoise","swatchDay":"#BDDFE1","swatchNight":"#0A2B2E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D4EAEC 0%, #BDDFE1 52%, #A5D4D7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0A2B2E 0%, #092023 50%, #061518 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"teal","name":"Teal","swatchDay":"#BBD1D3","swatchNight":"#091F22","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D3E2E3 0%, #BBD1D3 52%, #A3C1C4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #091F22 0%, #08191B 50%, #051013 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"mint","name":"Mint","swatchDay":"#D6EBE1","swatchNight":"#20352E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E4F2EC 0%, #D6EBE1 52%, #C7E4D7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #20352E 0%, #182723 50%, #0F1918 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sage","name":"Sage","swatchDay":"#D1DFD6","swatchNight":"#1C2B25","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E2EAE4 0%, #D1DFD6 52%, #C1D4C7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1C2B25 0%, #15201D 50%, #0D1514 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"emerald","name":"Emerald","swatchDay":"#BAD5C7","swatchNight":"#082218","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D3E4DB 0%, #BAD5C7 52%, #A2C6B4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #082218 0%, #081B15 50%, #05110E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"lime","name":"Lime","swatchDay":"#D4E6C4","swatchNight":"#1F3015","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E3EED9 0%, #D4E6C4 52%, #C5DDAF 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1F3015 0%, #172413 50%, #0E170D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"olive","name":"Olive","swatchDay":"#CFD5C0","swatchNight":"#1A2211","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E0E4D6 0%, #CFD5C0 52%, #BEC6A9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1A2211 0%, #141B10 50%, #0D110C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sunshine","name":"Sunshine","swatchDay":"#F8EDC2","swatchNight":"#3D3714","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FAF4D8 0%, #F8EDC2 52%, #F6E7AD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #3D3714 0%, #2B2912 50%, #1B1A0D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"golden-hour","name":"Golden Hour","swatchDay":"#EFE1C3","swatchNight":"#362D14","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F5ECD8 0%, #EFE1C3 52%, #EAD7AE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #362D14 0%, #262212 50%, #18160D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"amber","name":"Amber","swatchDay":"#EBD3BD","swatchNight":"#32210F","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F2E3D4 0%, #EBD3BD 52%, #E4C4A5 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #32210F 0%, #241A0E 50%, #16110B 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"bronze","name":"Bronze","swatchDay":"#D9CEC3","swatchNight":"#231C14","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7DFD8 0%, #D9CEC3 52%, #CCBDAE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #231C14 0%, #1A1712 50%, #100F0D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"chocolate","name":"Chocolate","swatchDay":"#CCC4BF","swatchNight":"#171411","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DED9D5 0%, #CCC4BF 52%, #BAAFA8 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #171411 0%, #121110 50%, #0B0B0B 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"graphite","name":"Graphite","swatchDay":"#CBCCCD","swatchNight":"#161A1D","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DDDEDF 0%, #CBCCCD 52%, #B8BABB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #161A1D 0%, #111518 50%, #0B0E10 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"onyx","name":"Onyx","swatchDay":"#BFC0C0","swatchNight":"#0C1012","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D6D6D6 0%, #BFC0C0 52%, #A8A9AA 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0C1012 0%, #0B0E10 50%, #070A0C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"soft-emerald","name":"Soft Emerald","swatchDay":"#C4D0CC","swatchNight":"#111E1C","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D9E1DE 0%, #C4D0CC 52%, #AFC0BA 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #111E1C 0%, #0E1817 50%, #091010 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"eucalyptus-jade","name":"Eucalyptus Jade","swatchDay":"#CDD6D1","swatchNight":"#182321","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DFE4E2 0%, #CDD6D1 52%, #BBC7C1 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #182321 0%, #131B1A 50%, #0C1212 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"dusky-sapphire","name":"Dusky Sapphire","swatchDay":"#C3CCD3","swatchNight":"#101B22","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D8DEE3 0%, #C3CCD3 52%, #AEBAC4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #101B22 0%, #0D161B 50%, #080E13 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"muted-turquoise","name":"Muted Turquoise","swatchDay":"#CCD9DC","swatchNight":"#172629","day":{"--aw-bg-gradient":"linear-gradient(160deg, #DEE7E8 0%, #CCD9DC 52%, #BACCCF 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #172629 0%, #121D20 50%, #0B1316 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sea-glass","name":"Sea Glass","swatchDay":"#D9E3E3","swatchNight":"#232F30","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7EDED 0%, #D9E3E3 52%, #CCDAD9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #232F30 0%, #1A2324 50%, #101718 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"dusty-amethyst","name":"Dusty Amethyst","swatchDay":"#DAD1D9","swatchNight":"#231F27","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7E1E6 0%, #DAD1D9 52%, #CCC1CB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #231F27 0%, #1A181E 50%, #101015 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"hushed-violet","name":"Hushed Violet","swatchDay":"#D1CBD4","swatchNight":"#1C1923","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E1DDE3 0%, #D1CBD4 52%, #C1B8C4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1C1923 0%, #15151C 50%, #0D0E13 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"rose-garnet","name":"Rose Garnet","swatchDay":"#DAC7CB","swatchNight":"#23161B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7DBDE 0%, #DAC7CB 52%, #CDB3B9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #23161B 0%, #1A1317 50%, #100C10 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"soft-burgundy","name":"Soft Burgundy","swatchDay":"#D4C1C6","swatchNight":"#1F1117","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E3D7DA 0%, #D4C1C6 52%, #C5ABB1 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1F1117 0%, #170F14 50%, #0E0A0E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"bluebell","name":"Bluebell","swatchDay":"#D3D7E1","swatchNight":"#1E242E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E3E5EB 0%, #D3D7E1 52%, #C4C9D6 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1E242E 0%, #161C23 50%, #0E1217 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"oatmeal","name":"Oatmeal","swatchDay":"#EFEBE5","swatchNight":"#353532","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F4F2EE 0%, #EFEBE5 52%, #E9E4DC 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #353532 0%, #262726 50%, #181919 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"sandstone","name":"Sandstone","swatchDay":"#EBE4DE","swatchNight":"#32302B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F2EEE9 0%, #EBE4DE 52%, #E4DBD2 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #32302B 0%, #242421 50%, #161716 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"warm-taupe","name":"Warm Taupe","swatchDay":"#E3DED9","swatchNight":"#2B2A27","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EDE9E6 0%, #E3DED9 52%, #D9D2CB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2B2A27 0%, #1F201E 50%, #141515 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"mocha-mist","name":"Mocha Mist","swatchDay":"#D9D3CF","swatchNight":"#23211E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7E3E0 0%, #D9D3CF 52%, #CCC4BE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #23211E 0%, #1A1A19 50%, #101111 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"walnut","name":"Walnut","swatchDay":"#D1CAC6","swatchNight":"#1C1917","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E1DDDA 0%, #D1CAC6 52%, #C1B7B1 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1C1917 0%, #151414 50%, #0D0E0E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"caramel-earth","name":"Caramel Earth","swatchDay":"#E3D5CA","swatchNight":"#2B231A","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EDE4DD 0%, #E3D5CA 52%, #D9C7B7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2B231A 0%, #1F1B16 50%, #14120F 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"camel","name":"Camel","swatchDay":"#E8DCD0","swatchNight":"#30281F","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F0E8E0 0%, #E8DCD0 52%, #E0D0BF 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #30281F 0%, #221F19 50%, #161411 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"dusty-rose","name":"Dusty Rose","swatchDay":"#EADADC","swatchNight":"#31262A","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F1E7E8 0%, #EADADC 52%, #E2CDD0 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #31262A 0%, #231D20 50%, #161316 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"muted-apricot","name":"Muted Apricot","swatchDay":"#F1DFD8","swatchNight":"#372B26","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F6EAE5 0%, #F1DFD8 52%, #ECD4CA 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #372B26 0%, #27201E 50%, #191514 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"spiced-amber","name":"Spiced Amber","swatchDay":"#E3D0C3","swatchNight":"#2C1E15","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EDE0D9 0%, #E3D0C3 52%, #DABFAE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2C1E15 0%, #201812 50%, #14100D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"warm-sage","name":"Warm Sage","swatchDay":"#DADED6","swatchNight":"#242A25","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7E9E4 0%, #DADED6 52%, #CDD2C7 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #242A25 0%, #1A201D 50%, #111514 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"care","name":"Care","swatchDay":"#FDF5E6","swatchNight":"#413D32","day":{"--aw-bg-gradient":"linear-gradient(160deg, #FDF8EF 0%, #FDF5E6 52%, #FCF1DD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #413D32 0%, #2E2D26 50%, #1D1D19 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"ruby","name":"Ruby","swatchDay":"#DEBDC2","swatchNight":"#270E14","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EAD5D8 0%, #DEBDC2 52%, #D3A6AD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #270E14 0%, #1D0D12 50%, #12090D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"maroon","name":"Maroon","swatchDay":"#D0BDC0","swatchNight":"#1B0E11","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E1D5D6 0%, #D0BDC0 52%, #C0A6A9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1B0E11 0%, #150D10 50%, #0D090C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"purple","name":"Purple","swatchDay":"#CFC0D9","swatchNight":"#1A1027","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E0D6E6 0%, #CFC0D9 52%, #BEAACB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #1A1027 0%, #140F1E 50%, #0D0A15 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"indigo","name":"Indigo","swatchDay":"#C3C2D9","swatchNight":"#101227","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D9D8E7 0%, #C3C2D9 52%, #AEADCC 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #101227 0%, #0D101F 50%, #080B15 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"cobalt","name":"Cobalt","swatchDay":"#BFC8E1","swatchNight":"#0C182E","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D6DCEB 0%, #BFC8E1 52%, #A8B5D6 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0C182E 0%, #0B1423 50%, #070D17 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"midnight-blue","name":"Midnight Blue","swatchDay":"#BCC0CB","swatchNight":"#0A101B","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D4D6DE 0%, #BCC0CB 52%, #A4AAB9 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0A101B 0%, #090F17 50%, #060A10 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"azure","name":"Azure","swatchDay":"#BED0E6","swatchNight":"#0B1E32","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D5E0EF 0%, #BED0E6 52%, #A7BFDD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0B1E32 0%, #0A1826 50%, #061019 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"forest-green","name":"Forest Green","swatchDay":"#BECCC4","swatchNight":"#0C1A15","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D5DED9 0%, #BECCC4 52%, #A7BAAF 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #0C1A15 0%, #0A1513 50%, #070E0D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"mustard","name":"Mustard","swatchDay":"#E6DCC1","swatchNight":"#2E2813","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EFE8D7 0%, #E6DCC1 52%, #DDCFAB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2E2813 0%, #211E11 50%, #15140C 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"charcoal","name":"Charcoal","swatchDay":"#C4C5C6","swatchNight":"#111517","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D9DADA 0%, #C4C5C6 52%, #AFB1B2 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #111517 0%, #0E1214 50%, #090C0E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"silver","name":"Silver","swatchDay":"#E3E5E7","swatchNight":"#2C3033","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EDEEEF 0%, #E3E5E7 52%, #DADCDE 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2C3033 0%, #202426 50%, #14171A 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"salmon","name":"Salmon","swatchDay":"#EFD6D3","swatchNight":"#362322","day":{"--aw-bg-gradient":"linear-gradient(160deg, #F5E4E2 0%, #EFD6D3 52%, #EAC7C3 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #362322 0%, #261B1B 50%, #181212 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"brick","name":"Brick","swatchDay":"#DFC6C2","swatchNight":"#281514","day":{"--aw-bg-gradient":"linear-gradient(160deg, #EADAD8 0%, #DFC6C2 52%, #D4B1AD 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #281514 0%, #1D1212 50%, #120C0D 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"orchid","name":"Orchid","swatchDay":"#E2CDDF","swatchNight":"#2B1B2C","day":{"--aw-bg-gradient":"linear-gradient(160deg, #ECDFEA 0%, #E2CDDF 52%, #D8BBD4 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #2B1B2C 0%, #1F1622 50%, #130F17 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"deep-teal","name":"Deep Teal","swatchDay":"#BBCACD","swatchNight":"#09181D","day":{"--aw-bg-gradient":"linear-gradient(160deg, #D3DCDF 0%, #BBCACD 52%, #A3B7BB 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #09181D 0%, #081418 50%, #050D10 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}},{"id":"olive-gold","name":"Olive Gold","swatchDay":"#DAD8C6","swatchNight":"#232417","day":{"--aw-bg-gradient":"linear-gradient(160deg, #E7E5DA 0%, #DAD8C6 52%, #CDCAB1 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(255, 255, 255, 0.92)","--aw-surface-modal":"rgba(252, 252, 250, 0.98)","--aw-border-subtle":"rgba(0, 0, 0, 0.12)","--aw-border-gold":"rgba(242, 211, 132, 0.45)","--aw-text-primary":"#222222","--aw-text-secondary":"#4A4A4A","--aw-text-muted":"#6E6E6E","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.12)","--aw-control-bg":"rgba(0, 0, 0, 0.05)"},"night":{"--aw-bg-gradient":"linear-gradient(155deg, #232417 0%, #1A1C14 50%, #10120E 100%)","--aw-bg-gloss":"none","--aw-bg-gloss-secondary":"none","--aw-surface-card":"rgba(20, 24, 28, 0.88)","--aw-surface-modal":"rgba(16, 20, 24, 0.97)","--aw-border-subtle":"rgba(255, 255, 255, 0.14)","--aw-border-gold":"rgba(242, 211, 132, 0.50)","--aw-text-primary":"#F3F5F4","--aw-text-secondary":"#CBD5D1","--aw-text-muted":"#94A39D","--aw-text-arabic":"#F2D384","--aw-accent-gold":"#F2D384","--aw-pill-bg":"rgba(242, 211, 132, 0.15)","--aw-control-bg":"rgba(255, 255, 255, 0.08)"}}];
  if (typeof window.__awMergeExtraPalettesV2 === "function") {
    window.__awMergeExtraPalettesV2(EXTRA_PALETTES);
  }
})();
/* === AWRAAD_7_UPDATES_JS_END === */

/* === AWRAAD_1HTML_UI_ENHANCEMENTS_V1_START === */
(function () {
  try {
    // 1. 1.html AUTO/MANUAL status pill inside Settings palette strip
    function syncPaletteStatusPill() {
      var strip = document.querySelector('#settingsModal .aw-palette-strip');
      if (!strip) return;
      var pill = document.getElementById('awSetStatusPill');
      if (!pill) {
        pill = document.createElement('span');
        pill.id = 'awSetStatusPill';
        pill.className = 'aw-palette-status-pill';
        strip.appendChild(pill);
      }
      var dynOn = localStorage.getItem('awraad_dynamic_bg_enabled') !== 'false' && !localStorage.getItem('app_custom_bg');
      pill.textContent = dynOn ? 'AUTO' : 'MANUAL';
      pill.classList.toggle('is-manual', !dynOn);
    }

    // 2. 1.html Circular Gold-to-Emerald SVG Progress Ring for Tasbeeh Counter
    //    Scoped ONLY to #tasbeehCount & #tasbeehProgressBar — zero root/body observers!
    var RING_CIRC = 490.08;

    function upgradeTasbeehTo1HtmlRing() {
      var box = document.getElementById('tasbeehContentBox');
      var mainBtn = document.getElementById('tasbeehMainBtn');
      var countEl = document.getElementById('tasbeehCount');
      var barEl = document.getElementById('tasbeehProgressBar');
      if (!box || !mainBtn || !countEl || !barEl) return;
      if (box.dataset.awRingUpgraded === '1') {
        syncRingVisuals();
        return;
      }
      box.dataset.awRingUpgraded = '1';
      box.classList.add('aw-ring-ready');

      var wrap = document.createElement('div');
      wrap.className = 'aw-tasbeeh-ring-wrap';
      wrap.innerHTML =
        '<svg class="aw-tasbeeh-ring-svg" viewBox="0 0 180 180" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="awGoldArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#178766"/>' +
              '<stop offset="55%" stop-color="#F2D384"/>' +
              '<stop offset="100%" stop-color="#F2D384"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="90" cy="90" r="78" fill="none" stroke="rgba(242, 211, 132, 0.22)" stroke-width="10"/>' +
          '<circle id="awTasbeehRingArc" class="aw-tasbeeh-ring-arc" cx="90" cy="90" r="78" fill="none" stroke="url(#awGoldArcGrad)" stroke-width="10" stroke-linecap="round" stroke-dasharray="490.08" stroke-dashoffset="490.08"/>' +
        '</svg>';

      mainBtn.parentNode.insertBefore(wrap, mainBtn);
      wrap.appendChild(mainBtn);

      mainBtn.innerHTML =
        '<span id="awRingCountNum" class="aw-ring-count-num">0</span>' +
        '<span id="awRingTargetSub" class="aw-ring-target-sub">Target: 100</span>' +
        '<span class="aw-ring-tap-hint">Tap to Count</span>';

      function getActiveTarget() {
        var tSel = document.getElementById('tasbeehTarget');
        var cInp = document.getElementById('tasbeehCustomTarget');
        var v = tSel ? tSel.value : '100';
        if (v === 'custom') {
          var cv = parseInt((cInp && cInp.value) || localStorage.getItem('tasbeeh_target') || '100', 10);
          return (!isNaN(cv) && cv > 0) ? cv : 100;
        }
        var nv = parseInt(v || localStorage.getItem('tasbeeh_target') || '100', 10);
        return (!isNaN(nv) && nv > 0) ? nv : 100;
      }

      function syncRingVisuals() {
        var numEl = document.getElementById('awRingCountNum');
        var subEl = document.getElementById('awRingTargetSub');
        var arcEl = document.getElementById('awTasbeehRingArc');
        var cnt = parseInt((countEl.textContent || '0').replace(/[^\d]/g, ''), 10) || 0;
        var tgt = getActiveTarget();
        if (numEl) numEl.textContent = String(cnt);
        if (subEl) subEl.textContent = 'Target: ' + tgt;
        if (arcEl) {
          var pct = Math.max(0, Math.min(1, cnt / Math.max(1, tgt)));
          if (barEl && barEl.style && barEl.style.width && barEl.style.width.indexOf('%') !== -1) {
            var bp = parseFloat(barEl.style.width);
            if (!isNaN(bp)) pct = Math.max(0, Math.min(1, bp / 100));
          }
          arcEl.style.strokeDashoffset = (RING_CIRC * (1 - pct)).toFixed(2);
        }
      }

      mainBtn.addEventListener('click', function () {
        mainBtn.classList.remove('aw-bead-pulse');
        void mainBtn.offsetWidth;
        mainBtn.classList.add('aw-bead-pulse');
        setTimeout(syncRingVisuals, 10);
      });

      var tSel = document.getElementById('tasbeehTarget');
      var cInp = document.getElementById('tasbeehCustomTarget');
      if (tSel) tSel.addEventListener('change', function () { setTimeout(syncRingVisuals, 20); });
      if (cInp) cInp.addEventListener('input', function () { setTimeout(syncRingVisuals, 20); });

      if (typeof MutationObserver !== 'undefined') {
        var moCnt = new MutationObserver(syncRingVisuals);
        moCnt.observe(countEl, { childList: true, characterData: true, subtree: true });
        var moBar = new MutationObserver(syncRingVisuals);
        moBar.observe(barEl, { attributes: true, attributeFilter: ['style'] });
      }

      syncRingVisuals();
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#openTasbeehBtn, #maximizeTasbeehBtn, #tasbeehMinimized, [data-trigger="openTasbeehBtn"]')) {
        setTimeout(upgradeTasbeehTo1HtmlRing, 40);
        setTimeout(upgradeTasbeehTo1HtmlRing, 180);
      }
      if (t.closest('#openSettingsBtn, #awTbSettingsBtn, #awDynamicBgChk, #awSegAuto, #awSegLight, #awSegDark, .aw-palette-chip, [data-trigger="openSettingsBtn"]')) {
        setTimeout(syncPaletteStatusPill, 50);
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        setTimeout(upgradeTasbeehTo1HtmlRing, 120);
        setTimeout(syncPaletteStatusPill, 120);
      });
    } else {
      setTimeout(upgradeTasbeehTo1HtmlRing, 120);
      setTimeout(syncPaletteStatusPill, 120);
    }
  } catch (e) {}
})();
/* === AWRAAD_1HTML_UI_ENHANCEMENTS_V1_END === */

/* === AWRAAD_TASBEEH_OVERLAY_THEME_SYNC_V2_START === */
(function () {
  try {
    function clampByte(v) { return Math.max(0, Math.min(255, Math.round(v))); }
    function toHex(r, g, b) {
      return '#' + [r, g, b].map(function (c) {
        return ('0' + clampByte(c).toString(16)).slice(-2);
      }).join('').toUpperCase();
    }
    function parseHex(str) {
      var m = String(str || '').trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
      if (!m) return null;
      var h = m[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    function cssColorToHex(val, fallback) {
      var s = String(val || '').trim();
      var p = parseHex(s);
      if (p) return toHex(p[0], p[1], p[2]);
      var m = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      if (m) return toHex(+m[1], +m[2], +m[3]);
      return fallback;
    }
    function shadeHex(hex, pct) {
      var rgb = parseHex(hex);
      if (!rgb) return hex;
      var f = pct / 100;
      return toHex(
        f >= 0 ? rgb[0] + (255 - rgb[0]) * f : rgb[0] * (1 + f),
        f >= 0 ? rgb[1] + (255 - rgb[1]) * f : rgb[1] * (1 + f),
        f >= 0 ? rgb[2] + (255 - rgb[2]) * f : rgb[2] * (1 + f)
      );
    }
    function hexLum(hex) {
      var rgb = parseHex(hex);
      if (!rgb) return 0.5;
      var a = rgb.map(function (c) {
        var v = c / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    }
    function extractColors(str) {
      var out = [];
      var re = /#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)/gi;
      var m;
      var s = String(str || '');
      while ((m = re.exec(s)) !== null) {
        var hx = cssColorToHex(m[0], '');
        if (hx) out.push(hx);
      }
      return out;
    }

    function readBootSnap() {
      try { return JSON.parse(localStorage.getItem('awraad_instant_boot_v1') || 'null'); } catch (e) { return null; }
    }

    function computeActiveTasbeehTheme() {
      var r = document.documentElement;
      var b = document.body;
      var cs = getComputedStyle(r);
      var savedBg = '';
      try { savedBg = localStorage.getItem('app_custom_bg') || ''; } catch (e) {}
      var hasCustomBg = !!(savedBg && parseHex(savedBg) && (r.classList.contains('custom-bg-active') || (b && b.classList.contains('custom-bg-active'))));
      var isDark = r.classList.contains('dark-mode') || (b && b.classList.contains('dark-mode'));
      var isModern = !!(b && b.classList.contains('awraad-modern-ui')) && !hasCustomBg;

      if (hasCustomBg) {
        var bgHex = cssColorToHex(savedBg, '#FAF4E5');
        var darkBg = hexLum(bgHex) < 0.28;
        var brd = cssColorToHex(cs.getPropertyValue('--auto-border'), darkBg ? '#F2D384' : '#F2D384');
        var hdrS = darkBg ? shadeHex(bgHex, 14) : shadeHex(bgHex, -56);
        var hdrE = darkBg ? shadeHex(bgHex, -6) : shadeHex(bgHex, -70);
        return {
          bgStart: bgHex,
          bgEnd: shadeHex(bgHex, darkBg ? -12 : -6),
          headerStart: hdrS,
          headerEnd: hdrE,
          borderColor: brd,
          titleColor: '#FFFFFF',
          textColor: darkBg ? '#F5F6FA' : '#11181C',
          accentColor: darkBg ? '#F2D384' : brd,
          ringAccentColor: '#F2D384',
          tapBgStart: darkBg ? shadeHex(bgHex, 20) : shadeHex(bgHex, -50),
          tapBgEnd: darkBg ? shadeHex(bgHex, -8) : shadeHex(bgHex, -68),
          tapTextColor: '#FFFFFF',
          btnBg: darkBg ? '#22FFFFFF' : '#14000000',
          btnTextColor: darkBg ? '#F5F6FA' : '#11181C',
          resetBg: darkBg ? '#22FFFFFF' : '#14000000',
          isDark: darkBg
        };
      }

      if (isModern) {
        var snap = readBootSnap();
        var grad = (cs.getPropertyValue('--aw-bg-gradient') || '').trim();
        if (!grad && snap && snap.tokens && snap.tokens['--aw-bg-gradient']) {
          grad = snap.tokens['--aw-bg-gradient'];
        }
        var colors = extractColors(grad);
        var rawGold = (cs.getPropertyValue('--aw-accent-gold') || '').trim();
        if (!rawGold && snap && snap.tokens && snap.tokens['--aw-accent-gold']) {
          rawGold = snap.tokens['--aw-accent-gold'];
        }
        var gold = cssColorToHex(rawGold, isDark ? '#F2D384' : '#F2D384');

        var rawLightAr = (cs.getPropertyValue('--aw-light-arabic') || '').trim();
        if (!rawLightAr && snap && snap.tokens && snap.tokens['--aw-light-arabic']) {
          rawLightAr = snap.tokens['--aw-light-arabic'];
        }
        var lightAr = cssColorToHex(rawLightAr, '#0B3A2E');

        if (isDark) {
          var n1 = colors[0] || '#072820';
          var n2 = colors[1] || shadeHex(n1, 16);
          var n3 = colors[2] || n2;
          return {
            bgStart: n1,
            bgEnd: n2,
            headerStart: shadeHex(n2, 10),
            headerEnd: n1,
            borderColor: gold,
            titleColor: '#FFFFFF',
            textColor: '#F7FAFC',
            accentColor: gold,
            ringAccentColor: (hexLum(gold) > 0.35) ? gold : '#F2D384',
            tapBgStart: shadeHex(n3, 12),
            tapBgEnd: n1,
            tapTextColor: '#FFFFFF',
            btnBg: '#22FFFFFF',
            btnTextColor: '#F7FAFC',
            resetBg: '#22FFFFFF',
            isDark: true
          };
        } else {
          var d1 = colors[0] || '#F8FAF4';
          var d2 = colors[1] || '#EEF4EA';
          var d3 = colors[2] || d2;
          var deep = (hexLum(lightAr) < 0.28) ? lightAr : '#0B3A2E';
          return {
            bgStart: d1,
            bgEnd: d3,
            headerStart: deep,
            headerEnd: shadeHex(deep, -22),
            borderColor: gold,
            titleColor: '#FFFFFF',
            textColor: deep,
            accentColor: gold,
            ringAccentColor: '#F2D384',
            tapBgStart: shadeHex(deep, 14),
            tapBgEnd: shadeHex(deep, -18),
            tapTextColor: '#FFFFFF',
            btnBg: '#14000000',
            btnTextColor: deep,
            resetBg: '#14000000',
            isDark: false
          };
        }
      }

      // Old / Classic Theme
      if (isDark) {
        return {
          bgStart: '#222222',
          bgEnd: '#141414',
          headerStart: '#2C2C2C',
          headerEnd: '#1A1A1A',
          borderColor: '#F2D384',
          titleColor: '#F2D384',
          textColor: '#F5F6FA',
          accentColor: '#F2D384',
          ringAccentColor: '#F2D384',
          tapBgStart: '#383838',
          tapBgEnd: '#1A1A1A',
          tapTextColor: '#FFFFFF',
          btnBg: '#22FFFFFF',
          btnTextColor: '#F5F6FA',
          resetBg: '#22FFFFFF',
          isDark: true
        };
      }
      return {
        bgStart: '#FDF5E6',
        bgEnd: '#F3E5C8',
        headerStart: '#1A365D',
        headerEnd: '#112440',
        borderColor: '#F2D384',
        titleColor: '#FFFFFF',
        textColor: '#1A365D',
        accentColor: '#F2D384',
        ringAccentColor: '#F2D384',
        tapBgStart: '#234A7E',
        tapBgEnd: '#152E52',
        tapTextColor: '#FFFFFF',
        btnBg: '#14000000',
        btnTextColor: '#1A365D',
        resetBg: '#14000000',
        isDark: false
      };
    }

    window.awGetTasbeehOverlayTheme = computeActiveTasbeehTheme;

    var __awTbSyncRaf = 0;
    function __awRunTasbeehThemeSyncNow() {
      __awTbSyncRaf = 0;
      var th = computeActiveTasbeehTheme();
      var r = document.documentElement;
      r.style.setProperty('--aw-tb-card-bg', 'linear-gradient(155deg, ' + th.bgStart + ' 0%, ' + th.bgEnd + ' 100%)');
      r.style.setProperty('--aw-tb-header-bg', 'linear-gradient(135deg, ' + th.headerStart + ' 0%, ' + th.headerEnd + ' 100%)');
      r.style.setProperty('--aw-tb-header-text', th.titleColor);
      r.style.setProperty('--aw-tb-border', th.borderColor);
      r.style.setProperty('--aw-tb-text', th.textColor);
      r.style.setProperty('--aw-tb-accent', th.accentColor);
      r.style.setProperty('--aw-tb-ring-accent', th.ringAccentColor || '#F2D384');
      r.style.setProperty('--aw-tb-tap-bg', 'radial-gradient(circle at 30% 25%, ' + th.tapBgStart + ', ' + th.tapBgEnd + ' 80%)');
      r.style.setProperty('--aw-tb-tap-text', th.tapTextColor);
      r.style.setProperty('--aw-tb-btn-bg', th.isDark ? 'rgba(255, 255, 255, 0.13)' : 'rgba(0, 0, 0, 0.08)');
      r.style.setProperty('--aw-tb-btn-text', th.btnTextColor);
      r.style.setProperty('--aw-tb-pill-bg', 'linear-gradient(135deg, ' + th.bgStart + ' 0%, ' + th.bgEnd + ' 100%)');
      r.style.setProperty('--aw-tb-pill-text', th.textColor);

      // Update SVG circular progress ring gradient stops identically
      var gradEl = document.getElementById('awGoldArcGrad');
      if (gradEl) {
        var stops = gradEl.querySelectorAll('stop');
        if (stops.length >= 3) {
          stops[0].setAttribute('stop-color', th.tapBgStart);
          stops[1].setAttribute('stop-color', th.borderColor);
          stops[2].setAttribute('stop-color', th.ringAccentColor || '#F2D384');
        }
      }

      try {
        var plg = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TasbeehOverlay;
        if (plg && typeof plg.updateOverlay === 'function') {
          plg.updateOverlay(Object.assign({ themeOnly: true }, th)).catch(function () {});
        }
      } catch (e) {}
    }
    window.awSyncTasbeehThemeColors = function () {
      if (__awTbSyncRaf) return;
      __awTbSyncRaf = requestAnimationFrame(__awRunTasbeehThemeSyncNow);
    };

    var prevContrast = window.awApplySmartContrast;
    if (typeof prevContrast === 'function' && !prevContrast.__awTasbeehWrapped) {
      window.awApplySmartContrast = function () {
        var res = prevContrast.apply(this, arguments);
        setTimeout(window.awSyncTasbeehThemeColors, 0);
        return res;
      };
      window.awApplySmartContrast.__awTasbeehWrapped = true;
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#openTasbeehBtn, #maximizeTasbeehBtn, #tasbeehMinimized, [data-trigger="openTasbeehBtn"], #paletteOkBtn, #resetDefaultColorsBtn, #darkModeToggleNav, .aw-palette-chip, #awSegAuto, #awSegLight, #awSegDark, #awDynamicBgChk')) {
        setTimeout(window.awSyncTasbeehThemeColors, 50);
        setTimeout(window.awSyncTasbeehThemeColors, 220);
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        setTimeout(window.awSyncTasbeehThemeColors, 80);
      });
    } else {
      setTimeout(window.awSyncTasbeehThemeColors, 80);
    }
    window.addEventListener('pageshow', function () {
      setTimeout(window.awSyncTasbeehThemeColors, 80);
    });
  } catch (e) {}
})();
/* === AWRAAD_TASBEEH_OVERLAY_THEME_SYNC_V2_END === */

/* === AW_YAAD_E_HAQ_REMINDER_V1_START === */
(function () {
  var STORAGE_KEY = 'awraad_yaad_reminder_cfg_v1';
  var AUDIO_SRC = './yaad_tawwuz.mp3';
  var PRESET_APPS = [
    { id: 'youtube', label: 'YouTube', pkgs: ['com.google.android.youtube', 'app.revanced.android.youtube'], def: true },
    { id: 'whatsapp', label: 'WhatsApp', pkgs: ['com.whatsapp', 'com.whatsapp.w4b'], def: true },
    { id: 'instagram', label: 'Instagram', pkgs: ['com.instagram.android'], def: true },
    { id: 'facebook', label: 'Facebook', pkgs: ['com.facebook.katana', 'com.facebook.lite'], def: true },
    { id: 'snapchat', label: 'Snapchat', pkgs: ['com.snapchat.android'], def: true },
    { id: 'twitter', label: 'X / Twitter', pkgs: ['com.twitter.android'], def: true },
    { id: 'telegram', label: 'Telegram', pkgs: ['org.telegram.messenger'], def: false },
    { id: 'reddit', label: 'Reddit', pkgs: ['com.reddit.frontpage'], def: false },
    { id: 'ott', label: 'Netflix / Hotstar / Prime', pkgs: ['com.netflix.mediaclient', 'in.startv.hotstar', 'com.amazon.avod.thirdpartyclient', 'com.jio.media.ondemand'], def: false },
    { id: 'chrome', label: 'Chrome Browser', pkgs: ['com.android.chrome'], def: false }
  ];

  var DEFAULT_PKGS = [];
  PRESET_APPS.forEach(function (a) {
    if (a.def) a.pkgs.forEach(function (p) { DEFAULT_PKGS.push(p); });
  });

  function getPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.YaadReminder) || null;
  }

  function isIOSOnly() {
    if (getPlugin()) return false;
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function loadCfg() {
    var def = {
      enabled: false,
      thresholdMin: 15,
      repeatMin: 0,
      soundMode: 'tawwuz',
      respectSilent: true,
      packages: DEFAULT_PKGS.slice()
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      return {
        enabled: Boolean(parsed.enabled),
        thresholdMin: Math.max(1, Math.min(180, parseInt(parsed.thresholdMin, 10) || 15)),
        repeatMin: Math.max(0, Math.min(180, parseInt(parsed.repeatMin, 10) || 0)),
        soundMode: 'tawwuz',
        respectSilent: parsed.respectSilent !== false,
        packages: Array.isArray(parsed.packages) ? parsed.packages.filter(Boolean) : DEFAULT_PKGS.slice()
      };
    } catch (e) {
      return def;
    }
  }

  function saveCfgLocal(cfg) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  var webPreviewAudio = null;
  var previewPlaying = false;
  var previewTimer = null;

  function stopPreviewAudio(updateBtns) {
    if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
    var plg = getPlugin();
    if (plg && typeof plg.testSound === 'function') {
      try { plg.testSound({ stop: true }); } catch (e) {}
    }
    if (webPreviewAudio) {
      try { webPreviewAudio.pause(); webPreviewAudio.currentTime = 0; } catch (e) {}
      webPreviewAudio = null;
    }
    previewPlaying = false;
    if (updateBtns) refreshPreviewButtons();
  }

  function refreshPreviewButtons() {
    var btns = document.querySelectorAll('.yaad-preview-btn');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.classList.toggle('playing', previewPlaying);
      b.textContent = previewPlaying ? '■ Stop' : '▶ Test';
    }
  }

  function togglePreviewClip() {
    if (previewPlaying) {
      stopPreviewAudio(true);
      return;
    }
    stopPreviewAudio(false);
    previewPlaying = true;
    refreshPreviewButtons();

    var plg = getPlugin();
    if (plg && typeof plg.testSound === 'function') {
      plg.testSound({ clip: 'tawwuz', stop: false }).then(function () {
        previewTimer = setTimeout(function () {
          previewPlaying = false;
          refreshPreviewButtons();
        }, 9000);
      }).catch(function () {
        previewPlaying = false;
        refreshPreviewButtons();
      });
      return;
    }

    try {
      webPreviewAudio = new Audio(AUDIO_SRC);
      webPreviewAudio.onended = function () {
        previewPlaying = false;
        webPreviewAudio = null;
        refreshPreviewButtons();
      };
      webPreviewAudio.onerror = function () {
        previewPlaying = false;
        webPreviewAudio = null;
        refreshPreviewButtons();
      };
      webPreviewAudio.play().catch(function () {
        previewPlaying = false;
        refreshPreviewButtons();
      });
    } catch (e) {
      previewPlaying = false;
      refreshPreviewButtons();
    }
  }

  function syncNative(cfg, onDone) {
    saveCfgLocal(cfg);
    var plg = getPlugin();
    if (!plg || typeof plg.saveAndSync !== 'function') {
      if (onDone) onDone({ hasUsagePermission: false, running: false, native: false });
      return;
    }
    plg.saveAndSync({
      enabled: Boolean(cfg.enabled),
      thresholdMin: cfg.thresholdMin,
      repeatMin: cfg.repeatMin,
      soundMode: 'tawwuz',
      respectSilent: Boolean(cfg.respectSilent),
      packages: cfg.packages
    }).then(function (res) {
      if (onDone) onDone(Object.assign({ native: true }, res || {}));
    }).catch(function () {
      if (onDone) onDone({ hasUsagePermission: false, running: false, native: true });
    });
  }

  function injectYaadSettingsCard(settingsModal) {
    if (!settingsModal || isIOSOnly()) return;
    if (settingsModal.querySelector('#yaadReminderCatCard')) return;
    var body = settingsModal.querySelector('.settings-body');
    if (!body) return;

    var cfg = loadCfg();
    var card = document.createElement('div');
    card.id = 'yaadReminderCatCard';
    card.className = 'aw-settings-cat-card gold-accent yaad-cat-card';

    var presetChipsHtml = PRESET_APPS.map(function (app) {
      var checked = app.pkgs.some(function (p) { return cfg.packages.indexOf(p) !== -1; });
      return '<label class="yaad-app-chip' + (checked ? ' selected' : '') + '" data-preset="' + app.id + '">' +
        '<input type="checkbox" class="yaad-preset-cb" data-preset="' + app.id + '"' + (checked ? ' checked' : '') + '>' +
        '<span>' + app.label + '</span>' +
      '</label>';
    }).join('');

    card.innerHTML =
      '<div class="aw-settings-cat-head">' +
        '<span class="aw-settings-cat-icon">🕌</span>' +
        '<span class="aw-settings-cat-title">Yaad e Haq Reminder (Ghaflat Avoider)</span>' +
      '</div>' +
      '<div class="aw-settings-cat-body yaad-body">' +
        '<p class="yaad-desc">Plays a gentle spiritual reminder when selected social media or entertainment apps exceed your time limit. Automatically pauses when the screen is off, locked, or during calls.</p>' +

        '<div class="yaad-row">' +
          '<div class="yaad-row-text">' +
            '<div class="yaad-row-title">Enable Yaad e Haq Reminder</div>' +
            '<div class="yaad-row-sub" id="yaadMasterStatus">OFF (Opt-in — enable anytime)</div>' +
          '</div>' +
          '<label class="awake-toggle">' +
            '<input type="checkbox" id="yaadEnableToggle"' + (cfg.enabled ? ' checked' : '') + '>' +
            '<span class="awake-track"></span>' +
          '</label>' +
        '</div>' +

        '<div class="yaad-perm-box" id="yaadPermBox">' +
          '<div class="yaad-perm-status" id="yaadPermStatus">Checking Usage Access permission...</div>' +
          '<button type="button" class="yaad-perm-btn" id="yaadGrantPermBtn">Grant Usage Access</button>' +
        '</div>' +

        '<div class="yaad-controls-wrap" id="yaadControlsWrap">' +
          '<div class="yaad-grid-2">' +
            '<div class="yaad-field">' +
              '<label for="yaadThresholdSel">App Usage Limit</label>' +
              '<select id="yaadThresholdSel" class="settings-font-select yaad-select">' +
                '<option value="1">1 min (Test)</option>' +
                '<option value="5">5 minutes</option>' +
                '<option value="10">10 minutes</option>' +
                '<option value="15">15 minutes</option>' +
                '<option value="20">20 minutes</option>' +
                '<option value="30">30 minutes</option>' +
                '<option value="45">45 minutes</option>' +
                '<option value="60">60 minutes</option>' +
              '</select>' +
            '</div>' +
            '<div class="yaad-field">' +
              '<label for="yaadRepeatSel">Repeat Interval</label>' +
              '<select id="yaadRepeatSel" class="settings-font-select yaad-select">' +
                '<option value="0">Same as limit</option>' +
                '<option value="5">Every 5 min</option>' +
                '<option value="10">Every 10 min</option>' +
                '<option value="15">Every 15 min</option>' +
                '<option value="30">Every 30 min</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="yaad-field">' +
            '<label>Reminder Audio</label>' +
            '<div class="yaad-preview-row">' +
              '<div class="yaad-clip-item"><span>A&#39;uzu Billahi Minash Shaitanir Rajeem</span><button type="button" class="yaad-preview-btn" data-clip="tawwuz">▶ Test</button></div>' +
            '</div>' +
          '</div>' +

          '<div class="yaad-row yaad-row-compact">' +
            '<div class="yaad-row-text">' +
              '<div class="yaad-row-title">Respect Silent & Vibrate Mode</div>' +
              '<div class="yaad-row-sub">Mute audio reminders while phone is on silent or vibrate</div>' +
            '</div>' +
            '<label class="awake-toggle">' +
              '<input type="checkbox" id="yaadSilentToggle"' + (cfg.respectSilent ? ' checked' : '') + '>' +
              '<span class="awake-track"></span>' +
            '</label>' +
          '</div>' +

          '<div class="yaad-field">' +
            '<label>Monitored Apps</label>' +
            '<div class="yaad-apps-grid" id="yaadPresetGrid">' + presetChipsHtml + '</div>' +
            '<button type="button" class="yaad-more-apps-btn" id="yaadLoadInstalledBtn">+ Select Other Installed Apps</button>' +
            '<div class="yaad-installed-wrap" id="yaadInstalledWrap" style="display:none;">' +
              '<input type="text" id="yaadAppSearchInput" class="yaad-app-search" placeholder="Search installed apps...">' +
              '<div class="yaad-installed-list" id="yaadInstalledList"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var resetBtn = body.querySelector('#resetSettingsBtn, .settings-default-btn, .settings-reset-wrap');
    if (resetBtn && resetBtn.parentNode === body) {
      body.insertBefore(card, resetBtn);
    } else {
      body.appendChild(card);
    }

    var enableToggle = card.querySelector('#yaadEnableToggle');
    var masterStatus = card.querySelector('#yaadMasterStatus');
    var permBox = card.querySelector('#yaadPermBox');
    var permStatus = card.querySelector('#yaadPermStatus');
    var grantBtn = card.querySelector('#yaadGrantPermBtn');
    var thresholdSel = card.querySelector('#yaadThresholdSel');
    var repeatSel = card.querySelector('#yaadRepeatSel');
    var silentToggle = card.querySelector('#yaadSilentToggle');
    var loadInstalledBtn = card.querySelector('#yaadLoadInstalledBtn');
    var installedWrap = card.querySelector('#yaadInstalledWrap');
    var searchInput = card.querySelector('#yaadAppSearchInput');
    var installedListEl = card.querySelector('#yaadInstalledList');

    thresholdSel.value = String(cfg.thresholdMin);
    repeatSel.value = String(cfg.repeatMin);

    var installedAppsCache = null;

    function updateStatusUI(stateInfo) {
      var cur = loadCfg();
      enableToggle.checked = cur.enabled;
      var plg = getPlugin();
      if (!plg) {
        permBox.style.display = 'flex';
        permStatus.textContent = 'Available in Android APK (audio preview active here)';
        grantBtn.style.display = 'none';
        masterStatus.textContent = cur.enabled ? 'Saved ON (Active in Android APK)' : 'OFF (Default)';
        return;
      }
      var granted = stateInfo ? Boolean(stateInfo.hasUsagePermission) : false;
      var running = stateInfo ? Boolean(stateInfo.running) : false;
      permBox.style.display = 'flex';
      if (granted) {
        permStatus.textContent = '✅ Usage Access Permission Granted';
        grantBtn.style.display = 'none';
      } else {
        permStatus.textContent = cur.enabled
          ? 'Usage Access required to monitor selected apps'
          : 'One-time Usage Access permission required when enabled';
        grantBtn.style.display = 'inline-flex';
      }
      if (!cur.enabled) {
        masterStatus.textContent = 'OFF (Zero background activity)';
      } else if (!granted) {
        masterStatus.textContent = 'ON — Usage Access permission pending';
      } else if (!cur.packages.length) {
        masterStatus.textContent = 'ON — Select at least one app';
      } else {
        masterStatus.textContent = (running ? '✅ Active' : '✅ Ready') + ' • ' + cur.packages.length + ' apps • ' + cur.thresholdMin + ' min limit';
      }
    }

    function refreshFromNative() {
      var plg = getPlugin();
      if (!plg || typeof plg.getConfig !== 'function') {
        updateStatusUI(null);
        return;
      }
      plg.getConfig().then(function (nat) {
        if (!nat) return;
        var local = loadCfg();
        if (nat.hasOwnProperty('enabled') && nat.enabled === false && local.enabled === true && nat.hasSavedPrefs) {
          local.enabled = false;
          saveCfgLocal(local);
        }
        if (local.enabled && nat.hasUsagePermission && !nat.running && local.packages.length > 0) {
          syncNative(local, updateStatusUI);
        } else {
          updateStatusUI(nat);
        }
      }).catch(function () { updateStatusUI(null); });
    }

    function applyChange() {
      var cur = loadCfg();
      cur.enabled = Boolean(enableToggle.checked);
      cur.thresholdMin = parseInt(thresholdSel.value, 10) || 15;
      cur.repeatMin = parseInt(repeatSel.value, 10) || 0;
      cur.soundMode = 'tawwuz';
      cur.respectSilent = Boolean(silentToggle.checked);

      syncNative(cur, function (res) {
        updateStatusUI(res);
        var plg = getPlugin();
        if (cur.enabled && plg && res && !res.hasUsagePermission && typeof plg.requestUsagePermission === 'function') {
          plg.requestUsagePermission().catch(function () {});
        }
      });
    }

    enableToggle.addEventListener('change', applyChange);
    thresholdSel.addEventListener('change', applyChange);
    repeatSel.addEventListener('change', applyChange);
    silentToggle.addEventListener('change', applyChange);

    grantBtn.addEventListener('click', function () {
      var plg = getPlugin();
      if (plg && typeof plg.requestUsagePermission === 'function') {
        plg.requestUsagePermission().catch(function () {});
      }
    });

    card.querySelectorAll('.yaad-preview-btn').forEach(function (btn) {
      btn.addEventListener('click', togglePreviewClip);
    });

    card.querySelectorAll('.yaad-preset-cb').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var pid = cb.getAttribute('data-preset');
        var appDef = PRESET_APPS.find(function (a) { return a.id === pid; });
        if (!appDef) return;
        var cur = loadCfg();
        var set = new Set(cur.packages);
        if (cb.checked) {
          appDef.pkgs.forEach(function (p) { set.add(p); });
        } else {
          appDef.pkgs.forEach(function (p) { set.delete(p); });
        }
        cur.packages = Array.from(set);
        if (cb.parentNode) cb.parentNode.classList.toggle('selected', cb.checked);
        syncNative(cur, updateStatusUI);
      });
    });

    function renderInstalledList(filterText) {
      if (!installedAppsCache) return;
      var q = String(filterText || '').trim().toLowerCase();
      var cur = loadCfg();
      var selectedSet = new Set(cur.packages);
      var filtered = installedAppsCache.filter(function (item) {
        return !q || item.label.toLowerCase().indexOf(q) !== -1 || item.pkg.toLowerCase().indexOf(q) !== -1 || String(item.source || '').toLowerCase().indexOf(q) !== -1;
      });
      if (!filtered.length) {
        installedListEl.innerHTML = '<div class="yaad-empty">No matching apps found</div>';
        return;
      }
      installedListEl.innerHTML = filtered.map(function (item) {
        var isSel = selectedSet.has(item.pkg);
        var safeLabel = item.label.replace(/[<>&"]/g, function (c) { return ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' })[c]; });
        var safePkg = item.pkg.replace(/[<>&"]/g, '');
        return '<label class="yaad-inst-row">' +
          '<input type="checkbox" class="yaad-inst-cb" data-pkg="' + safePkg + '"' + (isSel ? ' checked' : '') + '>' +
          '<span class="yaad-inst-name">' + safeLabel + (item.source ? ' <small class="yaad-inst-src">(' + String(item.source).replace(/[<>&"]/g, '') + ')</small>' : '') + '</span>' +
        '</label>';
      }).join('');

      installedListEl.querySelectorAll('.yaad-inst-cb').forEach(function (cb) {
        cb.addEventListener('change', function () {
          var pkg = cb.getAttribute('data-pkg');
          var latest = loadCfg();
          var s = new Set(latest.packages);
          if (cb.checked) s.add(pkg); else s.delete(pkg);
          latest.packages = Array.from(s);
          syncNative(latest, updateStatusUI);
        });
      });
    }

    loadInstalledBtn.addEventListener('click', function () {
      var plg = getPlugin();
      if (!plg || typeof plg.getInstalledApps !== 'function') {
        loadInstalledBtn.textContent = 'Installed apps picker is available in Android APK';
        return;
      }
      var opening = installedWrap.style.display === 'none';
      installedWrap.style.display = opening ? 'block' : 'none';
      if (!opening) return;
      if (installedAppsCache && installedAppsCache.length > 0) {
        renderInstalledList(searchInput.value);
        return;
      }
      installedListEl.innerHTML = '<div class="yaad-empty">Loading installed apps...</div>';
      plg.getInstalledApps().then(function (res) {
        installedAppsCache = (res && Array.isArray(res.apps)) ? res.apps : [];
        renderInstalledList(searchInput.value);
      }).catch(function () {
        installedListEl.innerHTML = '<div class="yaad-empty">Unable to load installed apps</div>';
      });
    });

    searchInput.addEventListener('input', function () {
      renderInstalledList(searchInput.value);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refreshFromNative();
    });
    window.addEventListener('focus', refreshFromNative);

    refreshFromNative();
  }

  function hookSettingsModal() {
    var modal = document.getElementById('settingsModal');
    if (modal && modal.dataset.modernCategorized === '1') {
      injectYaadSettingsCard(modal);
    }
  }

  function bootYaad() {
    hookSettingsModal();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function () {
        if (document.getElementById('yaadReminderCatCard')) { obs.disconnect(); return; }
        if (document.getElementById('settingsModal')) hookSettingsModal();
      });
      obs.observe(document.body, { childList: true, subtree: false });
      document.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('#openSettingsBtn, [data-trigger="openSettingsBtn"], #awTbSettingsBtn')) {
          setTimeout(hookSettingsModal, 80);
          setTimeout(hookSettingsModal, 240);
        }
      }, true);
    }
    var cfg = loadCfg();
    var plg = getPlugin();
    if (plg && typeof plg.getConfig === 'function') {
      plg.getConfig().then(function (nat) {
        if (nat && nat.hasSavedPrefs && nat.enabled === false && cfg.enabled === true) {
          cfg.enabled = false;
          saveCfgLocal(cfg);
          return;
        }
        if (cfg.enabled && nat && nat.hasUsagePermission && !nat.running && cfg.packages.length > 0) {
          syncNative(cfg);
        }
      }).catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootYaad);
  } else {
    bootYaad();
  }
})();
/* === AW_YAAD_E_HAQ_REMINDER_V1_END === */

/* === AW_HOME_WIDGET_SETTINGS_V1_START === */
(function () {
  var STORAGE_KEY = 'awraad_home_widget_cfg_v2';

  function getPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AwraadWidget) || null;
  }

  function isIOSOnly() {
    if (getPlugin()) return false;
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function loadCfg() {
    var def = {
      source: 'auto_hizb',
      intervalMin: 10,
      displayMode: 'ar_only',
      fontSizeSp: 0,
      scrollMode: 'normal',
      widgetTheme: 'dark'
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('awraad_home_widget_cfg_v1');
      if (!raw) return def;
      var p = JSON.parse(raw);
      var hasV2 = Boolean(localStorage.getItem(STORAGE_KEY));
      var fsVal = hasV2 ? parseInt(p.fontSizeSp, 10) : 0;
      return {
        source: ['auto_hizb', 'bashair', 'daily', 'mix'].indexOf(p.source) !== -1 ? p.source : 'auto_hizb',
        intervalMin: [0, 5, 10, 15, 30, 60].indexOf(parseInt(p.intervalMin, 10)) !== -1 ? parseInt(p.intervalMin, 10) : 10,
        displayMode: ['ar_only', 'ar_ur', 'ar_en', 'ur_only', 'en_only'].indexOf(p.displayMode) !== -1 ? p.displayMode : 'ar_only',
        fontSizeSp: [0, 16, 20, 24].indexOf(fsVal) !== -1 ? fsVal : 0,
        scrollMode: ['normal', 'fast', 'slow', 'manual'].indexOf(p.scrollMode) !== -1 ? p.scrollMode : 'normal',
        widgetTheme: p.widgetTheme === 'light' ? 'light' : 'dark'
      };
    } catch (e) {
      return def;
    }
  }

  function saveCfgLocal(cfg) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  function getAppFontSizesForWidget() {
    var ar = 26;
    var ur = 20;
    try {
      var rawAr = parseInt(localStorage.getItem('app_arabic_font_size') || localStorage.getItem('app_font_size') || '26', 10);
      if (rawAr >= 14 && rawAr <= 44) ar = rawAr;
      var rawUr = parseInt(localStorage.getItem('app_urdu_font_size') || '0', 10);
      ur = (rawUr >= 12 && rawUr <= 36) ? rawUr : Math.max(14, ar - 4);
    } catch (e) {}
    return { appArabicSizeSp: ar, appUrduSizeSp: ur };
  }

  function syncNative(cfg, cb) {
    saveCfgLocal(cfg);
    var plg = getPlugin();
    if (!plg || typeof plg.saveConfig !== 'function') {
      if (cb) cb(null);
      return;
    }
    var sizes = getAppFontSizesForWidget();
    var payload = Object.assign({}, cfg, sizes);
    plg.saveConfig(payload).then(function (res) {
      if (cb) cb(res || null);
    }).catch(function () {
      if (cb) cb(null);
    });
  }

  function checkPendingWidgetNav() {
    var plg = getPlugin();
    if (!plg || typeof plg.consumePendingPage !== 'function') return;
    plg.consumePendingPage().then(function (res) {
      if (!res || !res.page) return;
      var target = String(res.page).trim();
      if (!target || target.indexOf('.html') === -1) return;
      try {
        var curFile = (window.location.pathname.split('/').pop() || 'index.html');
        var curHash = window.location.hash || '';
        var cleanTarget = target.indexOf('./') === 0 ? target.slice(2) : target;
        if ((curFile + curHash) !== cleanTarget) {
          window.location.href = target;
        }
      } catch (e) {}
    }).catch(function () {});
  }

  function injectWidgetCard(settingsModal) {
    if (!settingsModal || isIOSOnly()) return;
    if (settingsModal.querySelector('#awHomeWidgetCatCard')) return;
    var body = settingsModal.querySelector('.settings-body');
    if (!body) return;

    var cfg = loadCfg();
    var card = document.createElement('div');
    card.id = 'awHomeWidgetCatCard';
    card.className = 'aw-settings-cat-card gold-accent aw-widget-cat-card';

    card.innerHTML =
      '<div class="aw-settings-cat-head">' +
        '<span class="aw-settings-cat-icon">📿</span>' +
        '<span class="aw-settings-cat-title">Daily Hizb &amp; Bashair Widget</span>' +
      '</div>' +
      '<div class="aw-settings-cat-body yaad-body">' +
        '<p class="yaad-desc">Displays daily Dalail-ul-Khairat Hizb, Bashair-ul-Khairaat, and Awraad on your Home Screen. Font size auto-adapts to widget size, and long Duroods auto-scroll smoothly.</p>' +

        '<div class="yaad-perm-box">' +
          '<div class="yaad-perm-status" id="awWidgetProgressTxt">Daily Hizb Widget is ready</div>' +
          '<button type="button" class="yaad-perm-btn" id="awWidgetPinBtn">+ Add to Home Screen</button>' +
        '</div>' +

        '<div class="yaad-controls-wrap">' +
          '<div class="yaad-grid-2">' +
            '<div class="yaad-field">' +
              '<label for="awWidgetSourceSel">Content Source</label>' +
              '<select id="awWidgetSourceSel" class="settings-font-select yaad-select">' +
                '<option value="auto_hizb">Today&#39;s Dalail Hizb (Auto)</option>' +
                '<option value="bashair">Bashair-ul-Khairaat</option>' +
                '<option value="daily">Daily Awraad & Usboo</option>' +
                '<option value="mix">All Combined (Mix)</option>' +
              '</select>' +
            '</div>' +
            '<div class="yaad-field">' +
              '<label for="awWidgetIntervalSel">Rotation Interval</label>' +
              '<select id="awWidgetIntervalSel" class="settings-font-select yaad-select">' +
                '<option value="5">Every 5 minutes</option>' +
                '<option value="10">Every 10 minutes</option>' +
                '<option value="15">Every 15 minutes</option>' +
                '<option value="30">Every 30 minutes</option>' +
                '<option value="60">Every 60 minutes</option>' +
                '<option value="0">Manual Only</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="yaad-grid-2">' +
            '<div class="yaad-field">' +
              '<label for="awWidgetSizeSel">Font Size</label>' +
              '<select id="awWidgetSizeSel" class="settings-font-select yaad-select">' +
                '<option value="0">Auto Fit (App Font Size)</option>' +
                '<option value="16">Small (16sp)</option>' +
                '<option value="20">Medium (20sp)</option>' +
                '<option value="24">Large (24sp)</option>' +
              '</select>' +
            '</div>' +
            '<div class="yaad-field">' +
              '<label for="awWidgetScrollSel">Long Text Scroll</label>' +
              '<select id="awWidgetScrollSel" class="settings-font-select yaad-select">' +
                '<option value="normal">Slow Motion Float — Right to Left (14s)</option>' +
                '<option value="fast">Gentle Float — Right to Left (9.5s)</option>' +
                '<option value="slow">Ultra Slow Float — Right to Left (20s)</option>' +
                '<option value="manual">Manual Scroll (Swipe)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="yaad-grid-2">' +
            '<div class="yaad-field">' +
              '<label for="awWidgetDisplaySel">Display Language</label>' +
              '<select id="awWidgetDisplaySel" class="settings-font-select yaad-select">' +
                '<option value="ar_only">Arabic Only</option>' +
                '<option value="ar_ur">Arabic + Urdu Translation</option>' +
                '<option value="ar_en">Arabic + English Translation</option>' +
                '<option value="ur_only">Urdu Translation Only</option>' +
                '<option value="en_only">English Translation Only</option>' +
              '</select>' +
            '</div>' +
            '<div class="yaad-field">' +
              '<label for="awWidgetThemeSel">Widget Theme</label>' +
              '<select id="awWidgetThemeSel" class="settings-font-select yaad-select">' +
                '<option value="dark">Emerald &amp; Gold (Dark)</option>' +
                '<option value="light">Ivory &amp; Gold (Light)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +

          '<div class="aw-widget-footer-row">' +
            '<span class="yaad-row-sub" id="awWidgetPinHint">Resize anytime; font size and auto-scroll adapt automatically.</span>' +
            '<button type="button" class="yaad-preview-btn" id="awWidgetResetTodayBtn">Reset Progress</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var yaadCard = body.querySelector('#yaadReminderCatCard');
    var resetBtn = body.querySelector('#resetSettingsBtn, .settings-default-btn, .settings-reset-wrap');
    if (yaadCard && yaadCard.parentNode === body) {
      yaadCard.insertAdjacentElement('afterend', card);
    } else if (resetBtn && resetBtn.parentNode === body) {
      body.insertBefore(card, resetBtn);
    } else {
      body.appendChild(card);
    }

    var progressTxt = card.querySelector('#awWidgetProgressTxt');
    var pinBtn = card.querySelector('#awWidgetPinBtn');
    var pinHint = card.querySelector('#awWidgetPinHint');
    var sourceSel = card.querySelector('#awWidgetSourceSel');
    var intervalSel = card.querySelector('#awWidgetIntervalSel');
    var displaySel = card.querySelector('#awWidgetDisplaySel');
    var sizeSel = card.querySelector('#awWidgetSizeSel');
    var scrollSel = card.querySelector('#awWidgetScrollSel');
    var themeSel = card.querySelector('#awWidgetThemeSel');
    var resetTodayBtn = card.querySelector('#awWidgetResetTodayBtn');

    sourceSel.value = cfg.source;
    intervalSel.value = String(cfg.intervalMin);
    displaySel.value = cfg.displayMode;
    sizeSel.value = String(cfg.fontSizeSp);
    scrollSel.value = cfg.scrollMode;
    themeSel.value = cfg.widgetTheme;

    function updateStatusUI(info) {
      var plg = getPlugin();
      if (!plg) {
        progressTxt.textContent = 'Android APK Home Screen Widget (settings saved)';
        pinBtn.style.display = 'none';
        return;
      }
      pinBtn.style.display = 'inline-flex';
      if (info && info.totalToday > 0) {
        var lbl = info.activeLabel || 'Daily Hizb';
        var done = info.completedToday || 0;
        var tot = info.totalToday || 0;
        var wCount = info.widgetCount || 0;
        progressTxt.textContent = lbl + ' • ' + done + ' / ' + tot + ' Completed' + (wCount > 0 ? (' • ' + wCount + ' Active') : '');
      } else {
        progressTxt.textContent = 'Widget ready — tap to add to Home Screen';
      }
    }

    function refreshFromNative() {
      var plg = getPlugin();
      if (!plg || typeof plg.getConfig !== 'function') {
        updateStatusUI(null);
        return;
      }
      plg.getConfig().then(function (nat) {
        if (!nat) return;
        updateStatusUI(nat);
      }).catch(function () { updateStatusUI(null); });
    }

    function applyChange() {
      var cur = {
        source: sourceSel.value,
        intervalMin: parseInt(intervalSel.value, 10) || 0,
        displayMode: displaySel.value,
        fontSizeSp: parseInt(sizeSel.value, 10) || 0,
        scrollMode: scrollSel.value || 'normal',
        widgetTheme: themeSel.value
      };
      syncNative(cur, updateStatusUI);
    }

    sourceSel.addEventListener('change', applyChange);
    intervalSel.addEventListener('change', applyChange);
    displaySel.addEventListener('change', applyChange);
    sizeSel.addEventListener('change', applyChange);
    scrollSel.addEventListener('change', applyChange);
    themeSel.addEventListener('change', applyChange);

    pinBtn.addEventListener('click', function () {
      var plg = getPlugin();
      if (!plg || typeof plg.requestPinWidget !== 'function') return;
      plg.requestPinWidget().then(function (res) {
        if (res && res.requested) {
          pinHint.textContent = 'Tap "Add" on the Home Screen confirmation prompt.';
        } else {
          pinHint.textContent = 'Long-press Home Screen → Widgets → Awraad e Alaviya Nooriya.';
        }
      }).catch(function () {
        pinHint.textContent = 'Long-press Home Screen → Widgets → Awraad e Alaviya Nooriya.';
      });
    });

    resetTodayBtn.addEventListener('click', function () {
      var plg = getPlugin();
      if (plg && typeof plg.resetTodayProgress === 'function') {
        plg.resetTodayProgress().then(function (res) {
          updateStatusUI(res);
          pinHint.textContent = 'Today\'s widget progress has been reset.';
        }).catch(function () {});
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') refreshFromNative();
    });
    window.addEventListener('focus', refreshFromNative);

    refreshFromNative();
  }

  function hookModal() {
    var modal = document.getElementById('settingsModal');
    if (modal && modal.dataset.modernCategorized === '1') {
      injectWidgetCard(modal);
    }
  }

  function bootWidgetUI() {
    hookModal();
    checkPendingWidgetNav();
    try { syncNative(loadCfg()); } catch (e) {}
    var fontSyncTimer = null;
    document.addEventListener('input', function (ev) {
      var id = ev.target && ev.target.id;
      if (id === 'arabicFontSizeSlider' || id === 'urduFontSizeSlider') {
        clearTimeout(fontSyncTimer);
        fontSyncTimer = setTimeout(function () {
          var c = loadCfg();
          if (c.fontSizeSp === 0) syncNative(c);
        }, 280);
      }
    });
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function () {
        if (document.getElementById('awHomeWidgetCatCard')) { obs.disconnect(); return; }
        if (document.getElementById('settingsModal')) hookModal();
      });
      obs.observe(document.body, { childList: true, subtree: false });
      document.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('#openSettingsBtn, [data-trigger="openSettingsBtn"], #awTbSettingsBtn')) {
          setTimeout(hookModal, 100);
          setTimeout(hookModal, 260);
        }
      }, true);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') checkPendingWidgetNav();
    });
    window.addEventListener('focus', checkPendingWidgetNav);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootWidgetUI);
  } else {
    bootWidgetUI();
  }
})();
/* === AW_HOME_WIDGET_SETTINGS_V1_END === */

/* === AW_PRO_NAMING_I18N_V1_START === */
(function () {
  'use strict';
  var LANG_KEY = 'awraad_app_lang';
  var LANGS = [
    { code: 'en', label: 'English' },
    { code: 'roman', label: 'Roman English' },
    { code: 'ur', label: 'اردو' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'hi', label: 'हिन्दी' }
  ];
  var IDX = { en: 1, roman: 2, ur: 3, ml: 4, hi: 5 };

  // Format: [sourceKey, English, Roman English, Urdu, Malayalam, Hindi]
  var ROWS = [
    ["App Language","App Language","App ki Zaban","ایپ کی زبان","ആപ്പ് ഭാഷ","ऐप की भाषा"],
    ["Choose your preferred interface language (Arabic Awraad & Durood remain unchanged).","Choose your preferred interface language (Arabic Awraad & Durood remain unchanged).","Apni pasand ki app language chunein (Arabic Awraad aur Durood same rahenge).","اپنی پسندیدہ زبان منتخب کریں (عربی اوراد اور درود جوں کے توں رہیں گے)۔","നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷ തിരഞ്ഞെടുക്കുക (അറബിക് ഔറാദും സ്വലാത്തും മാറ്റമില്ലാതെ തുടരും).","अपनी पसंद की भाषा चुनें (अरबी औराद और दुरूद वही रहेंगे)।"],
    ["Theme","Theme","Theme","تھیم","തീം","थीम"],
    ["Prayer","Prayer","Namaz","نماز","നമസ്കാരം","नमाज़"],
    ["Namaz","Prayer","Namaz","نماز","നമസ്കാരം","नमाज़"],
    ["Calendar","Calendar","Calendar","کیلنڈر","കലണ്ടർ","कैलेंडर"],
    ["Live","Live","Live","لائیو","ലൈവ്","लाइव"],
    ["Tasbeeh","Tasbeeh","Tasbeeh","تسبیح","തസ്ബീഹ്","तस्बीह"],
    ["📿 Tasbeeh","📿 Tasbeeh","📿 Tasbeeh","📿 تسبیح","📿 തസ്ബീഹ്","📿 तस्बीह"],
    ["Timer","Timer","Timer","ٹائمر","ടൈമർ","टाइमर"],
    ["⏱️ Timer","⏱️ Timer","⏱️ Timer","⏱️ ٹائمر","⏱️ ടൈമർ","⏱️ टाइमर"],
    ["Zikr Timer","Zikr Timer","Zikr Timer","ذکر ٹائمر","ദിക്ർ ടൈമർ","ज़िक्र टाइमर"],
    ["⏱️ Zikr Timer","⏱️ Zikr Timer","⏱️ Zikr Timer","⏱️ ذکر ٹائمر","⏱️ ദിക്ർ ടൈമർ","⏱️ ज़िक्र टाइमर"],
    ["Settings","Settings","Settings","ترتیبات","ക്രമീകരണങ്ങൾ","सेटिंग्स"],
    ["Home","Home","Home","ہوم","ഹോം","होम"],
    ["Search","Search","Search","تلاش","തിരയുക","खोजें"],
    ["Saved","Saved","Saved","محفوظ","സേവ് ചെയ്തവ","सेव्ड"],
    ["Dalail","Dalail","Dalail","دلائل","ദലാഇൽ","दलाइल"],
    ["Bashair","Bashair","Bashair","بشائر","ബഷാഇർ","बशाइर"],
    ["Usboo","Usboo","Usboo","اسبوع","ഉസ്ബൂഅ്","उस्बू"],
    ["Shajara","Shajara","Shajara","شجرہ","ശജറ","शजरा"],
    ["Awraad","Awraad","Awraad","اوراد","ഔറാദ്","औराद"],
    ["Urs","Urs","Urs","عرس","ഉറൂസ്","उर्स"],
    ["Scroll","Scroll","Scroll","اسکرول","സ്ക്രോൾ","स्क्रॉल"],
    ["Full","Menu","Menu","مینو","മെനു","मेनू"],
    ["Navigation","Navigation","Navigation","نیویگیشن","നാവിഗേഷൻ","नेविगेशन"],
    ["Home","Home","Home","ہوم","ഹോം","होम"],
    ["Main Menu","Home","Home","ہوم","ഹോം","होम"],
    ["EXIT AWRAAD APP","EXIT AWRAAD APP","EXIT AWRAAD APP","اوراد ایپ بند کریں","ഔറാദ് ആപ്പ് അടയ്ക്കുക","औराद ऐप बंद करें"],
    ["Are you sure you want to exit?","Are you sure you want to exit?","Kya aap waqai app band karna chahte hain?","کیا آپ واقعی ایپ بند کرنا چاہتے ہیں؟","നിങ്ങൾക്ക് തീർച്ചയായും ആപ്പിൽ നിന്ന് പുറത്തുകടക്കണോ?","क्या आप वाकई ऐप बंद करना चाहते हैं?"],
    ["YES","YES","HAAN","ہاں","അതെ","हाँ"],
    ["NO","NO","NAHI","نہیں","ഇല്ല","नहीं"],
    ["Quick Search","Quick Search","Quick Search","فوری تلاش","വേഗത്തിലുള്ള തിരയൽ","त्वरित खोज"],
    ["Add to Bookmark","Add to Bookmark","Bookmark mein Add karein","بک مارک میں شامل کریں","ബുക്ക്മാർക്കിൽ ചേർക്കുക","बुकमार्क में जोड़ें"],
    ["Remove Bookmark","Remove Bookmark","Bookmark Hatayein","بک مارک ہٹائیں","ബുക്ക്മാർക്ക് നീക്കം ചെയ്യുക","बुकमार्क हटाएं"],
    ["Pehle koi Awraad, Hizb ya Qaseeda page kholein","Open an Awraad, Hizb or Qaseeda page first","Pehle koi Awraad, Hizb ya Qaseeda page kholein","پہلے کوئی اوراد، حزب یا قصیدہ صفحہ کھولیں","ആദ്യം ഏതെങ്കിലും ഔറാദ്, ഹിസ്ബ് അല്ലെങ്കിൽ ഖസീദ പേജ് തുറക്കുക","पहले कोई औराद, हिज़्ब या क़सीदा पृष्ठ खोलें"],
    ["Bookmarks & Favorites","Bookmarks & Favorites","Bookmarks aur Favorites","بک مارکس اور پسندیدہ","ബുക്ക്മാർക്കുകളും പ്രിയപ്പെട്ടവയും","बुकमार्क और पसंदीदा"],
    ["Bookmarks","Bookmarks","Bookmarks","بک مارکس","ബുക്ക്മാർക്കുകൾ","बुकमार्क"],
    ["Shajara & Awraad","Shajara & Awraad","Shajara aur Awraad","شجرہ اور اوراد","ശജറയും ഔറാദും","शजरा और औराद"],
    ["Shajara e Shareef","Shajara-e-Shareef","Shajara-e-Shareef","شجرہ شریف","ശജറ ശരീഫ്","शजरा-ए-शरीफ़"],
    ["Silsila e Qadriya","Silsila-e-Qadriya","Silsila-e-Qadriya","سلسلہ قادریہ","ഖാദിരിയ്യ സിൽസില","सिलसिला-ए-क़ादरिया"],
    ["Silsila e Chishtiya","Silsila-e-Chishtiya","Silsila-e-Chishtiya","سلسلہ چشتیہ","ചിശ്തിയ്യ സിൽസില","सिलसिला-ए-चिश्तिया"],
    ["Silsila e Akbariya","Silsila-e-Akbariya","Silsila-e-Akbariya","سلسلہ اکبریہ","അക്ബരിയ്യ സിൽസില","सिलसिला-ए-अकबरिया"],
    ["Asnad e Dalail-ul-Khairat","Asnad-e-Dalail-ul-Khairat","Asnad-e-Dalail-ul-Khairat","اسناد دلائل الخیرات","ദലാഇലുൽ ഖൈറാത്ത് അസ്നാദ്","अस्नाद-ए-दलाइल-उल-ख़ैरात"],
    ["Awraad o Wazaef","Awraad & Wazaif","Awraad o Wazaif","اوراد و وظائف","ഔറാദുകളും വസാഇഫും","औराद व वज़ाइफ़"],
    ["Select Awraad & Wazaif","Select Awraad & Wazaif","Awraad aur Wazaif Chunein","اوراد و وظائف منتخب کریں","ഔറാദും വസാഇഫും തിരഞ്ഞെടുക്കുക","औराद व वज़ाइफ़ चुनें"],
    ["Rozana","Daily Wazaif","Rozana ke Maamoolat","روزانہ کے معمولات","ദൈനംദിന ഔറാദ്","रोज़ाना के मामूलात"],
    ["Fajr / Maghrib","Fajr & Maghrib","Fajr aur Maghrib","فجر اور مغرب","ഫജ്‌ർ / മഗ്‌രിബ്","फ़ज्र और मग़रिब"],
    ["Har Namaaz","After Every Prayer","Har Namaz ke Baad","ہر نماز کے بعد","ഓരോ നമസ്കാരത്തിനും ശേഷം","हर नमाज़ के बाद"],
    ["Haftwaar","Weekly Wazaif","Haftawar Aamaal","ہفتہ واری اعمال","ആഴ്ചതോറുമുള്ളവ","साप्ताहिक आमाल"],
    ["Majalis & Tools","Majalis & Tools","Majalis aur Tools","مجالس اور ٹولز","മജ്‌ലിസുകളും ടൂളുകളും","मजालिस और टूल्स"],
    ["Live Session (Meet)","Live Majlis (Meet)","Live Majlis (Meet)","لائیو مجلس (میٹ)","ലൈവ് മജ്‌ലിസ് (മീറ്റ്)","लाइव मजलिस (मीट)"],
    ["Calendar & Urs Alerts","Calendar & Urs Alerts","Calendar aur Urs Alerts","کیلنڈر اور عرس الرٹس","കലണ്ടറും ഉറൂസ് അലേർട്ടുകളും","कैलेंडर और उर्स अलर्ट"],
    ["Tasbeeh Counter","Tasbeeh Counter","Tasbeeh Counter","تسبیح کاؤنٹر","തസ്ബീഹ് കൗണ്ടർ","तस्बीह काउंटर"],
    ["Auto-Scroll Reading","Auto-Scroll Reader","Auto-Scroll Reading","آٹو اسکرول تلاوت","ഓട്ടോ-സ്ക്രോൾ വായന","ऑटो-स्क्रॉल रीडर"],
    ["Prayer Times","Prayer Times","Namaz ke Auqaat","نماز کے اوقات","നമസ്കാര സമയങ്ങൾ","नमाज़ का समय"],
    ["Prayer Times:","Prayer Times:","Namaz ke Auqaat:","نماز کے اوقات:","നമസ്കാര സമയങ്ങൾ:","नमाज़ का समय:"],
    ["Preferences","Preferences","Preferences","ترجیحات","മുൻഗണനകൾ","प्राथमिकताएँ"],
    ["Display & Font Settings","Settings & Preferences","Display aur Font Settings","ڈسپلے اور فونٹ ترتیبات","ഡിസ്പ്ലേ & ഫോണ്ട് ക്രമീകരണങ്ങൾ","डिस्प्ले और फ़ॉन्ट सेटिंग्स"],
    ["Appearance & Display","Appearance & Display","Appearance aur Display","ظاہری شکل اور ڈسپلے","രൂപവും ഡിസ്പ്ലേയും","दिखावट और डिस्प्ले"],
    ["Reading & Navigation","Reading & Navigation","Padhai aur Navigation","تلاوت اور نیویگیشن","വായനയും നാവിഗേഷനും","पढ़ाई और नेविगेशन"],
    ["Tasbeeh & Overlay","Tasbeeh & Overlay","Tasbeeh aur Overlay","تسبیح اور اوورلے","തസ്ബീഹും ഓവർലേയും","तस्बीह और ओवरले"],
    ["Prayer & Calendar","Prayer & Calendar","Namaz aur Calendar","نماز اور کیلنڈر","നമസ്കാരവും കലണ്ടറും","नमाज़ और कैलेंडर"],
    ["Daily Dynamic Background","Daily Dynamic Background","Rozana Dynamic Background","روزانہ ڈائنامک بیک گراؤنڈ","ദൈനംദിന ഡൈനാമിക് പശ്ചാത്തലം","दैनिक डायनामिक बैकग्राउंड"],
    ["Auto (Sunrise / Maghrib)","Auto (Sunrise / Maghrib)","Auto (Sunrise / Maghrib)","آٹو (طلوع / مغرب)","ഓട്ടോ (സൂര്യോദയം / മഗ്‌രിബ്)","ऑटो (सूर्योदय / मग़रिब)"],
    ["Auto Dynamic • Sunrise / Maghrib","Auto Dynamic • Sunrise / Maghrib","Auto Dynamic • Tulu / Maghrib","آٹو ڈائنامک • طلوع / مغرب","ഓട്ടോ ഡൈനാമിക് • സൂര്യോദയം / മഗ്‌രിബ്","ऑटो डायनामिक • सूर्योदय / मग़रिब"],
    ["Active: Light Day","Active: Light Day","Active: Light Day","فعال: لائٹ ڈے","സജീവം: ലൈറ്റ് ഡേ","सक्रिय: लाइट डे"],
    ["AUTO","AUTO","AUTO","آٹو","ഓട്ടോ","ऑटो"],
    ["MANUAL","MANUAL","MANUAL","مینوئل","മാനുവൽ","मैनुअल"],
    ["Active","Active","Active","فعال","സജീവം","सक्रिय"],
    ["Fajr","Fajr","Fajr","فجر","ഫജ്‌ർ","फ़ज्र"],
    ["Sunrise","Sunrise","Sunrise","طلوعِ آفتاب","സൂര്യോദയം","सूर्योदय"],
    ["Ishraaq & Chasht","Ishraaq & Chasht","Ishraaq & Chasht","اشراق و چاشت","ഇഷ്‌റാഖ് & ചാഷ്ത്","इशराक़ और चाश्त"],
    ["Dahwa-e-Kubra","Dahwa-e-Kubra","Dahwa-e-Kubra","ضحوۂ کبریٰ","ദഹ്‌വത്തുൽ കുബ്‌റാ","दहवा-ए-कुब्रा"],
    ["Zuhr","Zuhr","Zuhr","ظہر","ളുഹ്‌ർ","ज़ुहर"],
    ["Asr","Asr","Asr","عصر","അസ്‌ർ","अस्र"],
    ["Makrooh Time","Makrooh Time","Makrooh Time","مکروہ وقت","മക്റൂഹ് സമയം","मकरूह वक़्त"],
    ["Maghrib","Maghrib","Maghrib","مغرب","മഗ്‌രിബ്","मग़रिब"],
    ["Isha","Isha","Isha","عشاء","ഇശാ","इशा"],
    ["NOW","NOW","ABHI","ابھی","ഇപ്പോൾ","अभी"],
    ["MAKROOH","MAKROOH","MAKROOH","مکروہ","മക്റൂഹ്","मकरूह"],
    ["Light","Light","Light","لائٹ","ലൈറ്റ്","लाइट"],
    ["Dark","Dark","Dark","ڈارک","ഡാർക്ക്","डार्क"],
    ["Allah & Huzoor Name Color","Sacred Name Highlighting","Muqaddas Naamon ka Rang","مقدس اسماء کا رنگ","പവിത്ര നാമങ്ങളുടെ നിറം","पवित्र नामों का रंग"],
    ["Keep Awake","Keep Screen Awake","Screen On Rakhein","اسکرین روشن رکھیں","സ്ക്രീൻ ഓൺ ആക്കി വെക്കുക","स्क्रीन चालू रखें"],
    ["Tajweed Colors","Tajweed Color Coding","Tajweed ke Rang","تجوید کے رنگ","തജ്‌വീദ് നിറങ്ങൾ","तजवीद रंग"],
    ["Always-on-Top Overlay","Always-on-Top Overlay","Always-on-Top Overlay","آلویز آن ٹاپ اوورلے","ഓൾവെയ്‌സ്-ഓൺ-ടോപ്പ് ഓവർലേ","ऑलवेज़-ऑन-टॉप ओवरले"],
    ["Android system overlay permission","Android system overlay permission","Android system overlay permission","اینڈرائیڈ اوورلے کی اجازت","ആൻഡ്രോയിഡ് ഓവർലേ അനുമതി","एंड्रॉइड ओवरले अनुमति"],
    ["Grant Permission","Grant Permission","Permission Dein","اجازت دیں","അനുമതി നൽകുക","अनुमति दें"],
    ["✅ In-app Always-on-Top active (System overlay works in Android APK)","✅ In-app Always-on-Top active (System overlay works in Android APK)","✅ In-app Always-on-Top chalu hai (System overlay Android APK mein kaam karta hai)","✅ ایپ کے اندر آلویز آن ٹاپ فعال ہے (سسٹم اوورلے اینڈرائیڈ APK میں کام کرتا ہے)","✅ ഇൻ-ആപ്പ് ഓൾവെയ്‌സ്-ഓൺ-ടോപ്പ് സജീവം (സിസ്റ്റം ഓവർലേ ആൻഡ്രോയിഡ് APK-ൽ പ്രവർത്തിക്കും)","✅ इन-ऐप ऑलवेज़-ऑन-टॉप चालू है (सिस्टम ओवरले एंड्रॉइड APK में काम करता है)"],
    ["✅ System Overlay Permission Granted (Active over apps)","✅ System Overlay Permission Granted (Active over apps)","✅ System Overlay Permission mil gayi (Doosre apps par active)","✅ سسٹم اوورلے کی اجازت مل گئی ہے (دوسری ایپس پر فعال)","✅ സിസ്റ്റം ഓവർലേ അനുമതി ലഭിച്ചു (മറ്റ് ആപ്പുകൾക്ക് മുകളിൽ സജീവം)","✅ सिस्टम ओवरले अनुमति मिल गई (अन्य ऐप्स के ऊपर सक्रिय)"],
    ["⚠️ Allow \"Display over other apps\" for system overlay","⚠️ Allow \"Display over other apps\" for system overlay","⚠️ System overlay ke liye \"Display over other apps\" allow karein","⚠️ سسٹم اوورلے کے لیے \"Display over other apps\" کی اجازت دیں","⚠️ സിസ്റ്റം ഓവർലേയ്ക്കായി \"Display over other apps\" അനുവദിക്കുക","⚠️ सिस्टम ओवरले के लिए \"Display over other apps\" की अनुमति दें"],
    ["Optional Scroll Button","Floating Auto-Scroll Button","Floating Auto-Scroll Button","فلوٹنگ آٹو اسکرول بٹن","ഫ്ലോട്ടിംഗ് ഓട്ടോ-സ്ക്രോൾ ബട്ടൺ","फ़्लोटिंग ऑटो-स्क्रॉल बटन"],
    ["Set to Default Colors","Restore Default Colors","Default Rang Wapas Karein","اصل رنگ بحال کریں","ഡിഫോൾട്ട് നിറങ്ങൾ പുനഃസ്ഥാപിക്കുക","डिफ़ॉल्ट रंग वापस करें"],
    ["Preview","Live Preview","Preview","پیش نظارہ","പ്രിവ്യൂ","प्रीव्यू"],
    ["Arabic Font Size","Arabic Font Size","Arabic Font Size","عربی فونٹ سائز","അറബിക് ഫോണ്ട് വലിപ്പം","अरबी फ़ॉन्ट आकार"],
    ["Urdu Font Size","Urdu Font Size","Urdu Font Size","اردو فونٹ سائز","ഉർദു ഫോണ്ട് വലിപ്പം","उर्दू फ़ॉन्ट आकार"],
    ["Line Spacing","Line Spacing","Line Spacing","سطروں کا فاصلہ","വരികൾക്കിടയിലെ അകലം","लाइन स्पेसिंग"],
    ["Default (3.2)","Default (3.2)","Default (3.2)","ڈیفالٹ (3.2)","ഡിഫോൾട്ട് (3.2)","डिफ़ॉल्ट (3.2)"],
    ["Default (3.2x)","Default (3.2x)","Default (3.2x)","ڈیفالٹ (3.2x)","ഡിഫോൾട്ട് (3.2x)","डिफ़ॉल्ट (3.2x)"],
    ["Default","Default","Default","ڈیفالٹ","ഡിഫോൾട്ട്","डिफ़ॉल्ट"],
    ["Brightness","Screen Brightness","Screen Brightness","اسکرین کی روشنی","സ്ക്രീൻ തെളിച്ചം","स्क्रीन ब्राइटनेस"],
    ["Arabic Font","Arabic Script Font","Arabic Font","عربی فونٹ","അറബിക് ഫോണ്ട്","अरबी फ़ॉन्ट"],
    ["Urdu Font","Urdu Script Font","Urdu Font","اردو فونٹ","ഉർദു ഫോണ്ട്","उर्दू फ़ॉन्ट"],
    ["App Font","Interface Font","App Font","ایپ فونٹ","ആപ്പ് ഫോണ്ട്","ऐप फ़ॉन्ट"],
    ["Hijri Calendar Correction","Hijri Date Adjustment","Hijri Tareekh Adjustment","ہجری تاریخ کی درستگی","ഹിജ്‌റി തീയതി ക്രമീകരണം","हिजरी तारीख़ समायोजन"],
    ["Change hijri day after maghrib time","Advance Hijri Date After Maghrib","Maghrib ke Baad Hijri Din Badlein","مغرب کے بعد ہجری دن بدلیں","മഗ്‌രിബിന് ശേഷം ഹിജ്‌റി ദിവസം മാറ്റുക","मग़रिब के बाद हिजरी दिन बदलें"],
    ["Open Tasbeeh Counter","Open Tasbeeh Counter","Tasbeeh Counter Kholein","تسبیح کاؤنٹر کھولیں","തസ്ബീഹ് കൗണ്ടർ തുറക്കുക","तस्बीह काउंटर खोलें"],
    ["Prayer Times & Calculation Method","Prayer Times & Calculation","Namaz ke Auqaat aur Hisab","نماز کے اوقات اور حساب","നമസ്കാര സമയവും കണക്കുകൂട്ടലും","नमाज़ का समय और गणना"],
    ["Asr Calculation","Asr Calculation","Asr ka Hisab","عصر کا حساب","അസ്‌ർ കണക്കുകൂട്ടൽ","अस्र की गणना"],
    ["Angle Based Method","Angle-Based Method","Angle Based Tareeqa","زاویہ پر مبنی طریقہ","ആംഗിൾ അധിഷ്ഠിത രീതി","एंगल आधारित विधि"],
    ["Hanafi","Hanafi","Hanafi","حنفی","ഹനഫി","हनफ़ी"],
    ["Shafi","Shafi'i","Shafi","شافعی","ഷാഫിഈ","शाफ़ई"],
    ["Default Settings (Reset All)","Reset All Settings","Saari Settings Reset Karein","تمام ترتیبات ری سیٹ کریں","എല്ലാ ക്രമീകരണങ്ങളും റീസെറ്റ് ചെയ്യുക","सभी सेटिंग्स रीसेट करें"],
    ["🔄 Default Settings","Reset All Settings","Settings Reset Karein","ترتیبات ری سیٹ کریں","ക്രമീകരണങ്ങൾ റീസെറ്റ് ചെയ്യുക","सेटिंग्स रीसेट करें"],
    ["✅ Default Settings apply ho gayi hain!","✅ Default settings applied!","✅ Default Settings apply ho gayi hain!","✅ ڈیفالٹ ترتیبات لاگو ہو گئی ہیں!","✅ ഡിഫോൾട്ട് ക്രമീകരണങ്ങൾ ബാധകമാക്കി!","✅ डिफ़ॉल्ट सेटिंग्स लागू हो गई हैं!"],
    ["Cancel","Cancel","Cancel","منسوخ کریں","റദ്ദാക്കുക","रद्द करें"],
    ["OK","Apply","OK","ٹھیک ہے","ശരി","ठीक है"],
    ["Reset All","Reset All","Sab Reset Karein","سب ری سیٹ کریں","എല്ലാം റീസെറ്റ് ചെയ്യുക","सब रीसेट करें"],
    ["Reset","Reset","Reset","ری سیٹ","റീസെറ്റ്","रीसेट"],
    ["Start","Start","Shuru Karein","شروع کریں","ആരംഭിക്കുക","शुरू करें"],
    ["Pause","Pause","Rokein","روکیں","താൽക്കാലികമായി നിർത്തുക","रोकें"],
    ["Resume","Resume","Jaari Rakhein","جاری رکھیں","തുടരുക","जारी रखें"],
    ["Stop","Stop","Band Karein","بند کریں","നിർത്തുക","बंद करें"],
    ["Skip","Skip","Skip Karein","آگے بڑھیں","ഒഴിവാക്കുക","स्किप करें"],
    ["Auto Mode","Auto Mode","Auto Mode","آٹو موڈ","ഓട്ടോ മോഡ്","ऑटो मोड"],
    ["3x Allah audio on start & finish","3x Allah audio on start & finish","Shuru aur khatam par 3 baar Allah ki awaaz","شروع اور اختتام پر 3 مرتبہ اللہ کی آواز","തുടക്കത്തിലും അവസാനത്തിലും 3 തവണ അല്ലാഹു ശബ്ദം","शुरू और अंत में 3 बार अल्लाह की आवाज़"],
    ["Tap to Count","Tap to Count","Gin-ne ke liye Tap karein","گننے کے لیے ٹیپ کریں","എണ്ണാൻ ടാപ്പ് ചെയ്യുക","गिनने के लिए टैप करें"],
    ["Tajweed Color Guide","Tajweed Color Guide","Tajweed Color Guide","تجوید رنگ رہنمائی","തജ്‌വീദ് നിറങ്ങളുടെ വഴികാട്ടി","तजवीद रंग मार्गदर्शिका"],
    ["Guidance & References","Guidance & References","Rehnumai aur Muqaddimaat","رہنمائی و مقدمات","മാർഗ്ഗനിർദ്ദേശവും മുഖവുരയും","मार्गदर्शन व भूमिका"],
    ["Settings & Preferences","Settings & Preferences","Settings aur Preferences","سیٹنگز اور ترجیحات","സെറ്റിംഗ്സും മുൻഗണനകളും","सेटिंग्स और प्राथमिकताएं"],
    ["About App","About App","App ke Baare Mein","ایپ کے بارے میں","ആപ്പിനെക്കുറിച്ച്","ऐप के बारे में"],
    ["About App & Features","About App & Features","About App aur Features","ایپ کا تعارف اور خصوصیات","ആപ്പും സവിശേഷതകളും","ऐप और विशेषताएं"],
    ["Share App","Share App","App Share Karein","ایپ شیئر کریں","ആപ്പ് പങ്കിടുക","ऐप शेयर करें"],
    ["Awraad & Sections","Awraad & Sections","Awraad aur Sections","اوراد و ابواب","ഔറാദും വിഭാഗങ്ങളും","औराद और अनुभाग"],
    ["Dalail-ul-Khairat","Dalail-ul-Khairat","Dalail-ul-Khairat","دلائل الخیرات","ദലാഇലുൽ ഖൈറാത്ത്","दलाइल-उल-ख़ैरात"],
    ["Bashair-ul-Khairat","Bashair-ul-Khairat","Bashair-ul-Khairat","بشائر الخیرات","ബഷാഇറുൽ ഖൈറാത്ത്","बशाइर-उल-ख़ैरात"],
    ["Usboo-e-Shareef","Usboo-e-Shareef","Usboo-e-Shareef","اسبوعِ شریف","ഉസ്ബൂഅ് ശരീഫ്","उस्बू-ए-शरीफ़"],
    ["Shajara-e-Shareef","Shajara-e-Shareef","Shajara-e-Shareef","شجرہ شریف","ശജറ ശരീഫ്","शजरा-ए-शरीफ़"],
    ["Muqaddima","Muqaddima","Muqaddima","مقدمہ و فضائل","മുഖവുരയും ഫളാഇലും","मुक़द्दमा व फ़ज़ाइल"],
    ["Muqaddima e Awraad (Ibtidaee Kalimaat)","Muqaddima-e-Awraad (Intro)","Muqaddima-e-Awraad (Ibtidaee Kalimaat)","مقدمۃ الاوراد (ابتدائی کلمات)","ഔറാദ് മുഖവുര (പ്രാരംഭം)","मुक़द्दमा-ए-औराद (प्रारंभिक)"],
    ["Muqaddima Dalail-ul-Khairat","Muqaddima Dalail-ul-Khairat","Muqaddima Dalail-ul-Khairat","مقدمہ دلائل الخیرات","ദലാഇലുൽ ഖൈറാത്ത് മുഖവുര","मुक़द्दमा दलाइल-उल-ख़ैरात"],
    ["Fazail Bashair-ul-Khairat","Fazail Bashair-ul-Khairat","Fazail Bashair-ul-Khairat","فضائل بشائر الخیرات","ബഷാഇറുൽ ഖൈറാത്ത് ഫളാഇൽ","फ़ज़ाइल बशाइर-उल-ख़ैरात"],
    ["Bashair-ul-Khairat ki Ihtiyatein","Bashair-ul-Khairat Precautions","Bashair-ul-Khairat ki Ihtiyatein","بشائر الخیرات کی احتیاطیں","ബഷാഇറുൽ ഖൈറാത്ത് മുൻകരുതലുകൾ","बशाइर-उल-ख़ैरात की एहतियातें"],
    ["Shajara — Ibtidaee Kalimaat","Shajara — Introduction","Shajara — Ibtidaee Kalimaat","شجرہ — ابتدائی کلمات","ശജറ — പ്രാരംഭം","शजरा — प्रारंभिक कलिमात"],
    ["Shajara — Tareeqa aur Fazeelat","Shajara — Method & Virtues","Shajara — Tareeqa aur Fazeelat","شجرہ — طریقہ اور فضیلت","ശജറ — രീതിയും ഫളീലത്തും","शजरा — तरीक़ा और फ़ज़ीलत"],
    ["Tajweed Rules Guide","Tajweed Rules Guide","Tajweed Qawaid Guide","قواعدِ تجوید رہنمائی","തജ്‌വീദ് നിയമങ്ങളുടെ വഴികാട്ടി","तजवीद नियम मार्गदर्शिका"],
    ["Yaad e Haq Reminder (Ghaflat Avoider)","Yaad e Haq Reminder (Ghaflat Avoider)","Yaad e Haq Reminder (Ghaflat Avoider)","یادِ حق یاددہانی (غفلت سے بچاؤ)","യാദെ ഹഖ് ഓർമ്മപ്പെടുത്തൽ (അശ്രദ്ധ ഒഴിവാക്കൽ)","याद-ए-हक़ रिमाइंडर (ग़फ़लत से बचाव)"],
    ["Plays a gentle spiritual reminder when selected social media or entertainment apps exceed your time limit. Automatically pauses when the screen is off, locked, or during calls.","Plays a gentle spiritual reminder when selected social media or entertainment apps exceed your time limit. Automatically pauses when the screen is off, locked, or during calls.","Jab aap selected social media ya entertainment apps par limit se zyada waqt guzarte hain to Allah ki yaad dilata hai. Screen off, phone lock ya call par automatically band rehta hai.","جب آپ منتخب سوشل میڈیا یا تفریحی ایپس پر مقررہ وقت سے زیادہ دیر گزارتے ہیں تو اللہ کی یاد دلاتا ہے۔ اسکرین بند، فون لاک یا کال کے دوران خودکار طور پر بند رہتا ہے۔","തിരഞ്ഞെടുത്ത സോഷ്യൽ മീഡിയ അല്ലെങ്കിൽ വിനോദ ആപ്പുകളിൽ പരിധിയിലധികം സമയം ചെലവഴിക്കുമ്പോൾ അല്ലാഹുവിന്റെ ഓർമ്മപ്പെടുത്തൽ നൽകുന്നു. സ്ക്രീൻ ഓഫ്, ലോക്ക് അല്ലെങ്കിൽ കോൾ സമയത്ത് സ്വയമേവ നിൽക്കും.","चुने गए सोशल मीडिया या मनोरंजन ऐप्स पर तय सीमा से अधिक समय बिताने पर अल्लाह की याद दिलाता है। स्क्रीन ऑफ़, लॉक या कॉल के दौरान अपने आप बंद रहता है।"],
    ["Enable Yaad e Haq Reminder","Enable Yaad e Haq Reminder","Yaad e Haq Reminder Chalu Karein","یادِ حق یاددہانی فعال کریں","യാദെ ഹഖ് ഓർമ്മപ്പെടുത്തൽ ഓൺ ചെയ്യുക","याद-ए-हक़ रिमाइंडर चालू करें"],
    ["OFF (Opt-in — enable anytime)","OFF (Opt-in — enable anytime)","OFF (Aapki choice — jab chahein ON karein)","بند (آپ کی مرضی — جب چاہیں چالو کریں)","ഓഫ് (നിങ്ങളുടെ ഇഷ്ടപ്രകാരം ഓൺ ചെയ്യാം)","बंद (आपकी पसंद — जब चाहें चालू करें)"],
    ["OFF (Zero background activity)","OFF (Zero background activity)","OFF (Background mein kuch nahi chal raha)","بند (بیک گراؤنڈ میں کوئی سرگرمی نہیں)","ഓഫ് (ബാക്ക്ഗ്രൗണ്ട് പ്രവർത്തനമില്ല)","बंद (बैकग्राउंड में कोई गतिविधि नहीं)"],
    ["OFF (Default)","OFF (Default)","OFF (Default)","بند (ڈیفالٹ)","ഓഫ് (ഡിഫോൾട്ട്)","बंद (डिफ़ॉल्ट)"],
    ["Saved ON (Active in Android APK)","Saved ON (Active in Android APK)","ON save ho gaya (Android APK mein active rahega)","آن محفوظ ہو گیا (اینڈرائیڈ APK میں فعال)","ഓൺ സേവ് ചെയ്തു (ആൻഡ്രോയിഡ് APK-ൽ സജീവം)","ऑन सेव हो गया (एंड्रॉइड APK में सक्रिय)"],
    ["ON — Usage Access permission pending","ON — Usage Access permission pending","ON — Usage Access permission baqi hai","آن — یوزیج ایکسیس اجازت باقی ہے","ഓൺ — യൂസേജ് ആക്സസ് അനുമതി ബാക്കിയാണ്","ऑन — यूज़ेज एक्सेस अनुमति लंबित है"],
    ["ON — Select at least one app","ON — Select at least one app","ON — Kam az kam ek app chunein","آن — کم از کم ایک ایپ منتخب کریں","ഓൺ — കുറഞ്ഞത് ഒരു ആപ്പ് തിരഞ്ഞെടുക്കുക","ऑन — कम से कम एक ऐप चुनें"],
    ["Checking Usage Access permission...","Checking Usage Access permission...","Usage Access permission check ho rahi hai...","یوزیج ایکسیس اجازت چیک کی جا رہی ہے...","യൂസേജ് ആക്സസ് അനുമതി പരിശോധിക്കുന്നു...","यूज़ेज एक्सेस अनुमति जाँची जा रही है..."],
    ["Grant Usage Access","Grant Usage Access","Usage Access Dein","اجازت دیں","അനുമതി നൽകുക","अनुमति दें"],
    ["✅ Usage Access Permission Granted","✅ Usage Access Permission Granted","✅ Usage Access Permission Mil Gayi","✅ یوزیج ایکسیس اجازت مل گئی ہے","✅ യൂസേജ് ആക്സസ് അനുമതി ലഭിച്ചു","✅ यूज़ेज एक्सेस अनुमति मिल गई"],
    ["Usage Access required to monitor selected apps","Usage Access required to monitor selected apps","Selected apps monitor karne ke liye Usage Access allow karein","منتخب ایپس کی نگرانی کے لیے یوزیج ایکسیس کی اجازت دیں","തിരഞ്ഞെടുത്ത ആപ്പുകൾ നിരീക്ഷിക്കാൻ യൂസേജ് ആക്സസ് നൽകുക","चुने गए ऐप्स की निगरानी के लिए यूज़ेज एक्सेस दें"],
    ["One-time Usage Access permission required when enabled","One-time Usage Access permission required when enabled","ON karne par ek baar Usage Access permission deni hogi","چالو کرنے پر ایک بار یوزیج ایکسیس اجازت دینی ہوگی","ഓൺ ചെയ്യുമ്പോൾ ഒരിക്കൽ യൂസേജ് ആക്സസ് അനുമതി നൽകണം","चालू करने पर एक बार यूज़ेज एक्सेस अनुमति देनी होगी"],
    ["Available in Android APK (audio preview active here)","Available in Android APK (audio preview active here)","Android APK feature (yahan audio preview chalega)","اینڈرائیڈ اے پی کے فیچر (یہاں آڈیو پریویو چلے گا)","ആൻഡ്രോയിഡ് എപികെ ഫീച്ചർ (ഓഡിയോ പ്രിവ്യൂ ഇവിടെ പ്രവർത്തിക്കും)","एंड्रॉइड एपीके फ़ीचर (यहाँ ऑडियो प्रीव्यू चलेगा)"],
    ["Installed apps picker is available in Android APK","Installed apps picker is available in Android APK","Installed apps picker Android APK mein kaam karta hai","انسٹال شدہ ایپس کی فہرست اینڈرائیڈ APK میں دستیاب ہے","ഇൻസ്റ്റാൾ ചെയ്ത ആപ്പുകളുടെ ലിസ്റ്റ് ആൻഡ്രോയിഡ് APK-ൽ ലഭ്യമാണ്","इंस्टॉल किए गए ऐप्स की सूची एंड्रॉइड APK में उपलब्ध है"],
    ["App Usage Limit","App Usage Limit","App Usage Limit","ایپ استعمال کی حد","ആപ്പ് ഉപയോഗ പരിധി","ऐप उपयोग सीमा"],
    ["Repeat Interval","Repeat Interval","Repeat Waqt","دہرانے کا وقفہ","ആവർത്തന ഇടവേള","दोहराने का अंतराल"],
    ["1 min (Test)","1 min (Test)","1 min (Test)","1 منٹ (ٹیسٹ)","1 മിനിറ്റ് (ടെസ്റ്റ്)","1 मिनट (टेस्ट)"],
    ["5 minutes","5 minutes","5 minute","5 منٹ","5 മിനിറ്റ്","5 मिनट"],
    ["10 minutes","10 minutes","10 minute","10 منٹ","10 മിനിറ്റ്","10 मिनट"],
    ["15 minutes","15 minutes","15 minute","15 منٹ","15 മിനിറ്റ്","15 मिनट"],
    ["20 minutes","20 minutes","20 minute","20 منٹ","20 മിനിറ്റ്","20 मिनट"],
    ["30 minutes","30 minutes","30 minute","30 منٹ","30 മിനിറ്റ്","30 मिनट"],
    ["45 minutes","45 minutes","45 minute","45 منٹ","45 മിനിറ്റ്","45 मिनट"],
    ["60 minutes","60 minutes","60 minute","60 منٹ","60 മിനിറ്റ്","60 मिनट"],
    ["Same as limit","Same as limit","Limit ke barabar","حد کے برابر","പരിധിക്ക് തുല്യം","सीमा के बराबर"],
    ["Every 5 min","Every 5 min","Har 5 minute","ہر 5 منٹ","ഓരോ 5 മിനിറ്റും","हर 5 मिनट"],
    ["Every 10 min","Every 10 min","Har 10 minute","ہر 10 منٹ","ഓരോ 10 മിനിറ്റും","हर 10 मिनट"],
    ["Every 15 min","Every 15 min","Har 15 minute","ہر 15 منٹ","ഓരോ 15 മിനിറ്റും","हर 15 मिनट"],
    ["Every 30 min","Every 30 min","Har 30 minute","ہر 30 منٹ","ഓരോ 30 മിനിറ്റും","हर 30 मिनट"],
    ["Reminder Audio","Reminder Audio","Reminder Audio","یاددہانی آڈیو","ഓർമ്മപ്പെടുത്തൽ ഓഡിയോ","रिमाइंडर ऑडियो"],
    ["▶ Test","▶ Preview","▶ Test","▶ سنیں","▶ കേൾക്കുക","▶ सुनें"],
    ["■ Stop","■ Stop","■ Rokein","■ روکیں","■ നിർത്തുക","■ रोकें"],
    ["Respect Silent & Vibrate Mode","Respect Silent & Vibrate Mode","Silent aur Vibrate Mode ka Lihaaz","سائلنٹ اور وائبریٹ موڈ کا احترام","സൈലന്റ് & വൈബ്രേറ്റ് മോഡ് പാലിക്കുക","साइलेंट और वाइब्रेट मोड का सम्मान"],
    ["Mute audio reminders while phone is on silent or vibrate","Mute audio reminders while phone is on silent or vibrate","Phone silent ya vibrate par ho to awaaz na baje","فون سائلنٹ یا وائبریٹ پر ہو تو آواز نہ بجے","ഫോൺ സൈലന്റ് അല്ലെങ്കിൽ വൈബ്രേറ്റ് മോഡിലാണെങ്കിൽ ശബ്ദം ഒഴിവാക്കുക","फ़ोन साइलेंट या वाइब्रेट पर हो तो आवाज़ न बजे"],
    ["Monitored Apps","Monitored Apps","Monitor hone wale Apps","نگرانی والی ایپس","നിരീക്ഷിക്കുന്ന ആപ്പുകൾ","निगरानी वाले ऐप्स"],
    ["+ Select Other Installed Apps","+ Select Other Installed Apps","+ Phone ke aur Apps Chunein","+ فون کی دیگر ایپس منتخب کریں","+ മറ്റ് ഇൻസ്റ്റാൾ ചെയ്ത ആപ്പുകൾ തിരഞ്ഞെടുക്കുക","+ फ़ोन के अन्य ऐप्स चुनें"],
    ["Search installed apps...","Search installed apps...","Installed apps search karein...","انسٹال شدہ ایپس تلاش کریں...","ഇൻസ്റ്റാൾ ചെയ്ത ആപ്പുകൾ തിരയുക...","इंस्टॉल किए गए ऐप्स खोजें..."],
    ["No matching apps found","No matching apps found","Koi app nahi mila","کوئی ایپ نہیں ملی","ആപ്പുകൾ ഒന്നും കണ്ടെത്തിയില്ല","कोई ऐप नहीं मिला"],
    ["Loading installed apps...","Loading installed apps...","Phone ke apps load ho rahe hain...","ایپس لوڈ ہو رہی ہیں...","ആപ്പുകൾ ലോഡ് ചെയ്യുന്നു...","ऐप्स लोड हो रहे हैं..."],
    ["Unable to load installed apps","Unable to load installed apps","Apps load nahi ho sake","ایپس لوڈ نہیں ہو سکیں","ആപ്പുകൾ ലോഡ് ചെയ്യാനായില്ല","ऐप्स लोड नहीं हो सके"],
    ["Daily Hizb & Bashair Widget","Daily Hizb & Bashair Widget","Rozana Hizb aur Bashair Widget","روزانہ حزب اور بشائر ویجیٹ","ദൈനംദിന ഹിസ്ബ് & ബഷാഇർ വിഡ്ജറ്റ്","दैनिक हिज़्ब और बशाइर विजेट"],
    ["Displays daily Dalail-ul-Khairat Hizb, Bashair-ul-Khairaat, and Awraad on your Home Screen. Font size auto-adapts to widget size, and long Duroods auto-scroll smoothly.","Displays daily Dalail-ul-Khairat Hizb, Bashair-ul-Khairaat, and Awraad on your Home Screen. Font size auto-adapts to widget size, and long Duroods auto-scroll smoothly.","Aaj ka Dalail-ul-Khairat Hizb, Bashair-ul-Khairaat aur Awraad Home Screen Widget mein dikhenge. Font size widget ke mutabiq Auto set hota hai aur bada Durood smooth auto-scroll hota hai.","آج کا دلائل الخیرات حزب، بشائر الخیرات اور اوراد ہوم اسکرین ویجیٹ میں نظر آئیں گے۔ فونٹ سائز ویجیٹ کے مطابق خودکار سیٹ ہوتا ہے اور طویل درود آٹو اسکرول ہوتا ہے۔","ദൈനംദിന ദലാഇലുൽ ഖൈറാത്ത് ഹിസ്ബ്, ബഷാഇറുൽ ഖൈറാത്ത്, ഔറാദുകൾ എന്നിവ ഹോം സ്ക്രീനിൽ കാണിക്കുന്നു. ഫോണ്ട് വലിപ്പം വിഡ്ജറ്റിനനുസരിച്ച് സ്വയം ക്രമീകരിക്കുകയും വലിയ സ്വലാത്തുകൾ ഓട്ടോ-സ്ക്രോൾ ചെയ്യുകയും ചെയ്യും.","आज का दलाइल-उल-ख़ैरात हिज़्ब, बशाइर-उल-ख़ैरात और औराद होम स्क्रीन विजेट में दिखेंगे। फ़ॉन्ट आकार विजेट के अनुसार अपने आप सेट होता है और बड़े दुरूद ऑटो-स्क्रॉल होते हैं।"],
    ["Daily Hizb Widget is ready","Daily Hizb Widget is ready","Aaj ka Hizb Widget ready hai","آج کا حزب ویجیٹ تیار ہے","ദൈനംദിന ഹിസ്ബ് വിഡ്ജറ്റ് തയ്യാറാണ്","दैनिक हिज़्ब विजेट तैयार है"],
    ["Android APK Home Screen Widget (settings saved)","Android APK Home Screen Widget (settings saved)","Android APK Home Screen Widget (settings save ho gayi)","اینڈرائیڈ APK ہوم اسکرین ویجیٹ (ترتیبات محفوظ)","ആൻഡ്രോയിഡ് APK ഹോം സ്ക്രീൻ വിഡ്ജറ്റ് (ക്രമീകരണങ്ങൾ സേവ് ചെയ്തു)","एंड्रॉइड APK होम स्क्रीन विजेट (सेटिंग्स सेव हैं)"],
    ["Widget ready — tap to add to Home Screen","Widget ready — tap to add to Home Screen","Widget ready hai — Home Screen par jodne ke liye tap karein","ویجیٹ تیار ہے — ہوم اسکرین پر شامل کرنے کے لیے ٹیپ کریں","വിഡ്ജറ്റ് തയ്യാറാണ് — ഹോം സ്ക്രീനിൽ ചേർക്കാൻ ടാപ്പ് ചെയ്യുക","विजेट तैयार है — होम स्क्रीन पर जोड़ने के लिए टैप करें"],
    ["Tap \"Add\" on the Home Screen confirmation prompt.","Tap \"Add\" on the Home Screen confirmation prompt.","Home Screen confirmation par \"Add\" tap karein.","ہوم اسکرین کی تصدیق پر \"Add\" پر ٹیپ کریں۔","ഹോം സ്ക്രീൻ സ്ഥിരീകരണത്തിൽ \"Add\" ടാപ്പ് ചെയ്യുക.","होम स्क्रीन पुष्टि पर \"Add\" टैप करें।"],
    ["Long-press Home Screen → Widgets → Awraad e Alaviya Nooriya.","Long-press Home Screen → Widgets → Awraad e Alaviya Nooriya.","Home Screen par der tak dabayein → Widgets → Awraad e Alaviya Nooriya.","ہوم اسکرین کو دیر تک دبائیں ← Widgets ← Awraad e Alaviya Nooriya۔","ഹോം സ്ക്രീനിൽ ദീർഘനേരം അമർത്തുക → Widgets → Awraad e Alaviya Nooriya.","होम स्क्रीन पर देर तक दबाएँ → Widgets → Awraad e Alaviya Nooriya."],
    ["Today's widget progress has been reset.","Today's widget progress has been reset.","Aaj ka widget progress reset ho gaya hai.","آج کے ویجیٹ کی پیش رفت ری سیٹ کر دی گئی ہے۔","ഇന്നത്തെ വിഡ്ജറ്റ് പുരോഗതി റീസെറ്റ് ചെയ്തു.","आज की विजेट प्रगति रीसेट कर दी गई है।"],
    ["+ Add to Home Screen","+ Add to Home Screen","+ Home Screen par Lagayein","+ ہوم اسکرین پر لگائیں","+ ഹോം സ്ക്രീനിൽ ചേർക്കുക","+ होम स्क्रीन पर जोड़ें"],
    ["Content Source","Content Source","Widget ka Mazmoon","ویجیٹ کا مواد","ഉള്ളടക്കം തിരഞ്ഞെടുക്കുക","विजेट सामग्री"],
    ["Today's Dalail Hizb (Auto)","Today's Dalail Hizb (Auto)","Aaj ka Dalail Hizb (Auto)","آج کا دلائل حزب (آٹو)","ഇന്നത്തെ ദലാഇൽ ഹിസ്ബ് (ഓട്ടോ)","आज का दलाइल हिज़्ब (ऑटो)"],
    ["Bashair-ul-Khairaat","Bashair-ul-Khairaat","Bashair-ul-Khairaat","بشائر الخیرات","ബഷാഇറുൽ ഖൈറാത്ത്","बशाइर-उल-ख़ैरात"],
    ["Daily Awraad & Usboo","Daily Awraad & Usboo","Rozana Awraad aur Usboo","روزانہ اوراد اور اسبوع","ദൈനംദിന ഔറാദ് & ഉസ്ബൂഅ്","दैनिक औराद और उस्बू"],
    ["All Combined (Mix)","All Combined (Mix)","Sab Mix (Hizb + Bashair + Daily)","سب شامل (مکس)","എല്ലാം ഒരുമിച്ച് (മിക്സ്)","सभी मिलाकर (मिक्स)"],
    ["Rotation Interval","Rotation Interval","Seegha Badalne ka Waqt","صیغہ بدلنے کا وقفہ","മാറ്റുന്ന ഇടവേള","बदलने का समय"],
    ["Every 5 minutes","Every 5 minutes","Har 5 minute","ہر 5 منٹ","ഓരോ 5 മിനിറ്റും","हर 5 मिनट"],
    ["Every 10 minutes","Every 10 minutes","Har 10 minute","ہر 10 منٹ","ഓരോ 10 മിനിറ്റും","हर 10 मिनट"],
    ["Every 15 minutes","Every 15 minutes","Har 15 minute","ہر 15 منٹ","ഓരോ 15 മിനിറ്റും","हर 15 मिनट"],
    ["Every 30 minutes","Every 30 minutes","Har 30 minute","ہر 30 منٹ","ഓരോ 30 മിനിറ്റും","हर 30 मिनट"],
    ["Every 60 minutes","Every 60 minutes","Har 60 minute","ہر 60 منٹ","ഓരോ 60 മിനിറ്റും","हर 60 मिनट"],
    ["Manual Only","Manual Only","Sirf Manual","صرف مینوئل","മാനുവൽ മാത്രം","केवल मैनुअल"],
    ["Font Size","Font Size","Font Size","فونٹ سائز","ഫോണ്ട് വലിപ്പം","फ़ॉन्ट आकार"],
    ["Auto (Fit Widget)","Auto (Fit Widget)","Auto (Widget Size)","آٹو (ویجیٹ کے مطابق)","ഓട്ടോ (വിഡ്ജറ്റ് വലിപ്പം)","ऑटो (विजेट के अनुसार)"],
    ["Auto Fit (App Font Size)","Auto Fit (App Font Size)","Auto Fit (App Font Size)","آٹو فٹ (ایپ فونٹ سائز)","ഓട്ടോ ഫിറ്റ് (ആപ്പ് ഫോണ്ട് വലിപ്പം)","ऑटो फ़िट (ऐप फ़ॉन्ट आकार)"],
    ["Small (16sp)","Small (16sp)","Chhota (16sp)","چھوٹا (16sp)","ചെറുത് (16sp)","छोटा (16sp)"],
    ["Medium (20sp)","Medium (20sp)","Darmiyana (20sp)","درمیانہ (20sp)","ഇടത്തരം (20sp)","मध्यम (20sp)"],
    ["Large (24sp)","Large (24sp)","Bada (24sp)","بڑا (24sp)","വലുത് (24sp)","बड़ा (24sp)"],
    ["Long Text Scroll","Long Text Scroll","Bade Durood ka Scroll","طویل درود کا اسکرول","വലിയ വാചക സ്ക്രോൾ","लंबे दुरूद का स्क्रॉल"],
    ["Slow Motion Float — Right to Left (14s)","Slow Motion Float — Right to Left (14s)","Slow Motion Float — Dayein se Bayein (14s)","سلو موشن فلوٹ — دائیں سے بائیں (14 سیکنڈ)","സ്ലോ മോഷൻ ഫ്ലോട്ട് — വലത്തുനിന്ന് ഇടത്തോട്ട് (14s)","स्लो मोशन फ़्लोट — दाएँ से बाएँ (14s)"],
    ["Gentle Float — Right to Left (9.5s)","Gentle Float — Right to Left (9.5s)","Gentle Float — Dayein se Bayein (9.5s)","ہلکا فلوٹ — دائیں سے بائیں (9.5 سیکنڈ)","ജെന്റിൽ ഫ്ലോട്ട് — വലത്തുനിന്ന് ഇടത്തോട്ട് (9.5s)","जेंटल फ़्लोट — दाएँ से बाएँ (9.5s)"],
    ["Ultra Slow Float — Right to Left (20s)","Ultra Slow Float — Right to Left (20s)","Bohot Aahista Float — Dayein se Bayein (20s)","انتہائی آہستہ فلوٹ — دائیں سے بائیں (20 سیکنڈ)","അൾട്രാ സ്ലോ ഫ്ലോട്ട് — വലത്തുനിന്ന് ഇടത്തോട്ട് (20s)","अत्यंत धीमा फ़्लोट — दाएँ से बाएँ (20s)"],
    ["Manual Scroll (Swipe)","Manual Scroll (Swipe)","Manual Scroll (Swipe)","مینوئل اسکرول (سوائپ)","മാനുവൽ സ്ക്രോൾ (സ്വൈപ്പ്)","मैनुअल स्क्रॉल (स्वाइप)"],
    ["Auto-Scroll (Normal)","Auto-Scroll (Normal)","Auto-Scroll (Normal)","آٹو اسکرول (نارمل)","ഓട്ടോ-സ്ക്രോൾ (സാധാരണ)","ऑटो-स्क्रॉल (सामान्य)"],
    ["Auto-Scroll (Fast)","Auto-Scroll (Fast)","Auto-Scroll (Tez)","آٹو اسکرول (تیز)","ഓട്ടോ-സ്ക്രോൾ (വേഗം)","ऑटो-स्क्रॉल (तेज़)"],
    ["Auto-Scroll (Slow)","Auto-Scroll (Slow)","Auto-Scroll (Aahista)","آٹو اسکرول (آہستہ)","ഓട്ടോ-സ്ക്രോൾ (സാവധാനം)","ऑटो-स्क्रॉल (धीमा)"],
    ["Manual Scroll","Manual Scroll","Manual Scroll","مینوئل اسکرول","മാനുവൽ സ്ക്രോൾ","मैनुअल स्क्रॉल"],
    ["Display Language","Display Language","Arabic / Tarjuma","عربی / ترجمہ","അറബിക് / പരിഭാഷ","अरबी / अनुवाद"],
    ["Arabic Only","Arabic Only","Sirf Arabic Seegha","صرف عربی صیغہ","അറബിക് മാത്രം","केवल अरबी"],
    ["Arabic + Urdu Translation","Arabic + Urdu Translation","Arabic + Urdu Tarjuma","عربی + اردو ترجمہ","അറബിക് + ഉർദു പരിഭാഷ","अरबी + उर्दू अनुवाद"],
    ["Arabic + English Translation","Arabic + English Translation","Arabic + English Tarjuma","عربی + انگریزی ترجمہ","അറബിക് + ഇംഗ്ലീഷ് പരിഭാഷ","अरबी + अंग्रेज़ी अनुवाद"],
    ["Urdu Translation Only","Urdu Translation Only","Sirf Urdu Tarjuma","صرف اردو ترجمہ","ഉർദു പരിഭാഷ മാത്രം","केवल उर्दू अनुवाद"],
    ["English Translation Only","English Translation Only","Sirf English Tarjuma","صرف انگریزی ترجمہ","ഇംഗ്ലീഷ് പരിഭാഷ മാത്രം","केवल अंग्रेज़ी अनुवाद"],
    ["Widget Theme","Widget Theme","Widget ka Style","ویجیٹ اسٹائل","വിഡ്ജറ്റ് തീം","विजेट थीम"],
    ["Emerald & Gold (Dark)","Emerald & Gold (Dark)","Emerald & Gold (Dark)","زمرد اور سونا (ڈارک)","എമറാൾഡ് & ഗോൾഡ് (ഡാർക്ക്)","एमराल्ड और गोल्ड (डार्क)"],
    ["Ivory & Gold (Light)","Ivory & Gold (Light)","Ivory & Gold (Light)","آئیوری اور سونا (لائٹ)","ഐവറി & ഗോൾഡ് (ലൈറ്റ്)","आइवरी और गोल्ड (लाइट)"],
    ["Resize anytime; font size and auto-scroll adapt automatically.","Resize anytime; font size and auto-scroll adapt automatically.","Widget resize karne par font aur auto-scroll khud adjust ho jayenge.","ویجیٹ کا سائز بدلنے پر فونٹ اور آٹو اسکرول خودکار سیٹ ہو جائیں گے۔","വിഡ്ജറ്റ് വലിപ്പം മാറ്റുമ്പോൾ ഫോണ്ടും ഓട്ടോ-സ്ക്രോളും സ്വയം ക്രമീകരിക്കപ്പെടും.","विजेट का आकार बदलने पर फ़ॉन्ट और ऑटो-स्क्रॉल अपने आप सेट हो जाएंगे।"],
    ["Reset Progress","Reset Progress","Aaj ka Reset Karein","آج کا ری سیٹ کریں","ഇന്നത്തേത് റീസെറ്റ് ചെയ്യുക","आज का रीसेट करें"],
    ["Live Session, Calendar & Urs","Live Majlis, Calendar & Urs","Live Majlis, Calendar aur Urs","لائیو مجلس، کیلنڈر اور عرس","ലൈവ് മജ്‌ലിസ്, കലണ്ടർ & ഉറൂസ്","लाइव मजलिस, कैलेंडर और उर्स"],
    ["Live Session","Live Majlis","Live Majlis","لائیو مجلس","ലൈവ് മജ്‌ലിസ്","लाइव मजलिस"],
    ["Calendar & Urs","Calendar & Urs","Calendar aur Urs","کیلنڈر اور عرس","കലണ്ടറും ഉറൂസും","कैलेंडर और उर्स"],
    ["Upcoming","Upcoming","Aane Wale","آنے والے","വരാനിരിക്കുന്നവ","आगामी"],
    ["Hijri Calendar","Hijri Calendar","Hijri Calendar","ہجری کیلنڈر","ഹിജ്‌റി കലണ്ടർ","हिजरी कैलेंडर"],
    ["Shajara Urs","Shajara Urs","Shajara Urs","شجرہ عرس","ശജറ ഉറൂസ്","शजरा उर्स"],
    ["Join Google Meet","Join Google Meet","Google Meet Join Karein","گوگل میٹ جوائن کریں","ഗൂഗിൾ മീറ്റിൽ ചേരുക","गूगल मीट से जुड़ें"],
    ["Copy Link","Copy Link","Link Copy Karein","لنک کاپی کریں","ലിങ്ക് പകർത്തുക","लिंक कॉपी करें"],
    ["✓ Link Copied!","✓ Link Copied!","✓ Link Copy ho gaya!","✓ لنک کاپی ہو گیا!","✓ ലിങ്ക് പകർത്തി!","✓ लिंक कॉपी हो गया!"],
    ["Add Reminder","Add Reminder","Reminder Lagayein","یاددہانی لگائیں","ഓർമ്മപ്പെടുത്തൽ ചേർക്കുക","रिमाइंडर जोड़ें"],
    ["Add to Calendar","Add to Calendar","Calendar mein Jodein","کیلنڈر میں شامل کریں","കലണ്ടറിൽ ചേർക്കുക","कैलेंडर में जोड़ें"],
    ["Join Meet","Join Meet","Meet Join Karein","میٹ جوائن کریں","മീറ്റിൽ ചേരുക","मीट से जुड़ें"],
    ["Urs & Youm-e-Wisaal Alerts","Urs & Youm-e-Wisaal Alerts","Urs aur Youm-e-Wisaal Alerts","عرس اور یومِ وصال الرٹس","ഉറൂസ് & യൗമുൽ വിസാൽ അലേർട്ടുകൾ","उर्स और यौम-ए-विसाल अलर्ट"],
    ["⏰ Subah 7:00 AM","⏰ Morning 7:00 AM","⏰ Subah 7:00 AM","⏰ صبح 7:00 بجے","⏰ രാവിലെ 7:00 AM","⏰ सुबह 7:00 AM"],
    ["🌇 Maghrib 6:30 PM (Shab-e-Urs)","🌇 Maghrib 6:30 PM (Eve of Urs)","🌇 Maghrib 6:30 PM (Shab-e-Urs)","🌇 مغرب 6:30 بجے (شبِ عرس)","🌇 മഗ്‌രിബ് 6:30 PM (ഉറൂസ് രാത്രി)","🌇 मग़रिब 6:30 PM (शब-ए-उर्स)"],
    ["🔔 Dono (Maghrib & Subah 7 AM)","🔔 Both (Maghrib & 7:00 AM)","🔔 Dono (Maghrib aur Subah 7 AM)","🔔 دونوں (مغرب اور صبح 7 بجے)","🔔 രണ്ടും (മഗ്‌രിബും രാവിലെ 7 AM-ഉം)","🔔 दोनों (मग़रिब और सुबह 7 AM)"],
    ["🔴 LIVE NOW","🔴 LIVE NOW","🔴 ABHI LIVE HAI","🔴 ابھی لائیو","🔴 ഇപ്പോൾ ലൈവ്","🔴 अभी लाइव"],
    ["🟢 UPCOMING SESSION","🟢 UPCOMING SESSION","🟢 AANE WALI MAJLIS","🟢 آنے والی مجلس","🟢 വരാനിരിക്കുന്ന മജ്‌ലിസ്","🟢 आगामी मजलिस"],
    ["Abhi koi event list mein nahi hai.","No events listed yet.","Abhi koi event list mein nahi hai.","ابھی فہرست میں کوئی تقریب موجود نہیں ہے۔","ഇതുവരെ പരിപാടികളൊന്നും പട്ടികയിൽ ഇല്ല.","अभी सूची में कोई कार्यक्रम नहीं है।"],
    ["Test","Test","Test","ٹیسٹ","ടെസ്റ്റ്","टेस्ट"],
    ["Days","Days","Din","دن","ദിവസം","दिन"],
    ["Hours","Hours","Ghante","گھنٹے","മണിക്കൂർ","घंटे"],
    ["Mins","Mins","Minute","منٹ","മിനിറ്റ്","मिनट"],
    ["Secs","Secs","Second","سیکنڈ","സെക്കൻഡ്","सेकंड"],
    ["Continue Reading • Last Visited","Continue Reading • Last Visited","Padhai Jaari Rakhein • Aakhri Safha","تلاوت جاری رکھیں • آخری صفحہ","വായന തുടരുക • അവസാനം വായിച്ചത്","पढ़ाई जारी रखें • अंतिम पृष्ठ"],
    ["Continue Reading","Continue Reading","Padhai Jaari Rakhein","تلاوت جاری رکھیں","വായന തുടരുക","पढ़ाई जारी रखें"],
    ["Bookmark","Bookmark","Bookmark","بک مارک","ബുക്ക്മാർക്ക്","बुकमार्क"],
    ["Bookmarked","Bookmarked","Bookmarked","محفوظ شدہ","ബുക്ക്മാർക്ക് ചെയ്തു","बुकमार्क किया गया"],
    ["★ Star","★ Star","★ Star","★ پسندیدہ","★ സ്റ്റാർ","★ स्टार"],
    ["All","All","Sab","سب","എല്ലാം","सभी"],
    ["Pages & Duas","Pages & Duas","Safhat aur Duain","صفحات اور دعائیں","പേജുകളും ദുആകളും","पृष्ठ और दुआएँ"],
    ["Malfoozat","Malfoozat","Malfoozat","ملفوظات","മൽഫൂസാത്ത്","मलफ़ूज़ात"],
    ["This Page","This Page","Is Safhe par","اس صفحے پر","ഈ പേജിൽ","इस पृष्ठ पर"],
    ["Search Dua, Hizb, Shaykh, Malfooz #...","Search Dua, Hizb, Shaykh, Malfooz #...","Dua, Hizb, Shaykh ya Malfooz search karein...","دعا، حزب، شیخ یا ملفوظ تلاش کریں...","ദുആ, ഹിസ്ബ്, ശൈഖ്, മൽഫൂസ് തിരയുക...","दुआ, हिज़्ब, शेख़ या मलफ़ूज़ खोजें..."],
    ["Search Shaykh / No...","Search Shaykh / No...","Shaykh ka naam ya number search karein...","شیخ کا نام یا نمبر تلاش کریں...","ശൈഖിന്റെ പേര് / നമ്പർ തിരയുക...","शेख़ का नाम या नंबर खोजें..."],
    ["Search pages ya sections...","Search pages or sections...","Pages ya sections search karein...","صفحات یا حصے تلاش کریں...","പേജുകളോ വിഭാഗങ്ങളോ തിരയുക...","पेज या सेक्शन खोजें..."],
    ["Target","Target","Target","ہدف","ലക്ഷ്യം","लक्ष्य"],
    ["📜 View All Shajara Mashaykheen Urs →","View All Shajara Mashaykheen Urs →","Saare Shajara Mashaykheen ke Urs Dekhein →","تمام شجرہ مشائخ کے عرس دیکھیں ←","എല്ലാ ശജറ മശാഇഖ് ഉറൂസുകളും കാണുക →","सभी शजरा मशाइख़ के उर्स देखें →"],
    ["🌙 Switch to Hijri & Shajara Urs Calendar","Switch to Hijri & Shajara Urs Calendar","Hijri aur Shajara Urs Calendar Kholein","ہجری اور شجرہ عرس کیلنڈر دیکھیں","ഹിജ്‌റി & ശജറ ഉറൂസ് കലണ്ടറിലേക്ക് മാറുക","हिजरी और शजरा उर्स कैलेंडर खोलें"],
    ["🌐 Switch to Google Calendar Embed","Switch to Google Calendar","Google Calendar Kholein","گوگل کیلنڈر دیکھیں","ഗൂഗിൾ കലണ്ടറിലേക്ക് മാറുക","गूगल कैलेंडर खोलें"],
    ["Is tareekh ko koi event ya Urs darj nahi hai. Highlighted dates par tap karke tafseel dekhein.","No event or Urs recorded on this date. Tap any highlighted date for details.","Is tareekh ko koi event ya Urs darj nahi hai. Highlighted dates par tap karke tafseel dekhein.","اس تاریخ کو کوئی تقریب یا عرس درج نہیں ہے۔ تفصیل کے لیے نمایاں تاریخوں پر ٹیپ کریں۔","ഈ തീയതിയിൽ പ്രത്യേക പരിപാടികളോ ഉറൂസോ ഇല്ല. വിശദാംശങ്ങൾക്ക് അടയാളപ്പെടുത്തിയ തീയതികളിൽ ടാപ്പ് ചെയ്യുക.","इस तारीख़ को कोई कार्यक्रम या उर्स दर्ज नहीं है। विवरण के लिए हाइलाइट तारीख़ों पर टैप करें।"],
    ["Koi matching Urs nahi mila. Doosra Hijri mahina ya naam try karein.","No matching Urs found. Try another Hijri month or name.","Koi matching Urs nahi mila. Doosra Hijri mahina ya naam try karein.","کوئی مطابق عرس نہیں ملا۔ دوسرا ہجری مہینہ یا نام تلاش کریں۔","അനുയോജ്യമായ ഉറൂസ് കണ്ടെത്തിയില്ല. മറ്റൊരു ഹിജ്‌റി മാസമോ പേരോ ശ്രമിക്കുക.","कोई मिलता-जुलता उर्स नहीं मिला। दूसरा हिजरी महीना या नाम आज़माएँ।"],
    ["⚠️ Warning","⚠️ Warning","⚠️ Intibah (Warning)","⚠️ انتباہ","⚠️ മുന്നറിയിപ്പ്","⚠️ चेतावनी"],
    ["App band karne ke liye dobara tap karein","Tap back again to exit the app","App band karne ke liye dobara tap karein","ایپ بند کرنے کے لیے دوبارہ ٹیپ کریں","ആപ്പ് അടയ്ക്കാൻ വീണ്ടും ടാപ്പ് ചെയ്യുക","ऐप बंद करने के लिए फिर से टैप करें"],

    // --- TOASTS & THEME STATUS MESSAGES ---
    ["Auto (Sunrise / Maghrib) Mode Active","Auto (Sunrise / Maghrib) Mode Active","Auto (Sunrise / Maghrib) Mode Chalu hai","آٹو (طلوع / مغرب) موڈ فعال ہے","ഓട്ടോ (സൂര്യോദയം / മഗ്‌രിബ്) മോഡ് സജീവം","ऑटो (सूर्योदय / मग़रिब) मोड चालू है"],
    ["Daily Dynamic Background ON (Sunrise / Maghrib)","Daily Dynamic Background ON (Sunrise / Maghrib)","Rozana Dynamic Background ON (Sunrise / Maghrib)","روزانہ ڈائنامک بیک گراؤنڈ آن (طلوع / مغرب)","ദൈനംദിന ഡൈനാമിക് പശ്ചാത്തലം ഓൺ (സൂര്യോദയം / മഗ്‌രിബ്)","दैनिक डायनामिक बैकग्राउंड ऑन (सूर्योदय / मग़रिब)"],
    ["Daily Dynamic Background OFF","Daily Dynamic Background OFF","Rozana Dynamic Background OFF","روزانہ ڈائنامک بیک گراؤنڈ بند","ദൈനംദിന ഡൈനാമിക് പശ്ചാത്തലം ഓഫ്","दैनिक डायनामिक बैकग्राउंड बंद"],
    ["Manual Light Palette Active","Manual Light Palette Active","Manual Light Theme Chalu hai","مینوئل لائٹ تھیم فعال ہے","മാനുവൽ ലൈറ്റ് തീം സജീവം","मैनुअल लाइट थीम चालू है"],
    ["Manual Velvet Dark Active","Manual Velvet Dark Active","Manual Dark Theme Chalu hai","مینوئل ڈارک تھیم فعال ہے","മാനുവൽ ഡാർക്ക് തീം സജീവം","मैनुअल डार्क थीम चालू है"],
    ["Sacred Name Colors ON","Sacred Name Colors ON","Muqaddas Naamon ka Rang ON","مقدس اسماء کا رنگ آن","പവിത്ര നാമങ്ങളുടെ നിറം ഓൺ","पवित्र नामों का रंग ऑन"],
    ["Sacred Name Colors OFF","Sacred Name Colors OFF","Muqaddas Naamon ka Rang OFF","مقدس اسماء کا رنگ بند","പവിത്ര നാമങ്ങളുടെ നിറം ഓഫ്","पवित्र नामों का रंग बंद"],

    // --- TOOLTIPS (title) & BUTTON TIPS (aria-label) ---
    ["Adjust Brightness","Adjust Brightness","Brightness kam ya zyada karein","اسکرین کی روشنی کم یا زیادہ کریں","തെളിച്ചം ക്രമീകരിക്കുക","ब्राइटनेस कम या ज़्यादा करें"],
    ["Back to Top","Back to Top","Upar wapas jayein","اوپر واپس جائیں","മുകളിലേക്ക് പോകുക","ऊपर वापस जाएँ"],
    ["Bookmark Page","Bookmark Page","Is safhe ko Bookmark karein","اس صفحے کو بک مارک کریں","ഈ പേജ് ബുക്ക്മാർക്ക് ചെയ്യുക","इस पृष्ठ को बुकमार्क करें"],
    ["Clear","Clear","Saaf karein","صاف کریں","മായ്ക്കുക","साफ़ करें"],
    ["Close","Close","Band karein","بند کریں","അടയ്ക്കുക","बंद करें"],
    ["Close Menu","Close Menu","Menu band karein","مینو بند کریں","മെനു അടയ്ക്കുക","मेनू बंद करें"],
    ["Open Menu","Open Menu","Menu kholein","مینو کھولیں","മെനു തുറക്കുക","मेनू खोलें"],
    ["Full Sidebar Menu","Full Sidebar Menu","Poora Sidebar Menu","مکمل سائیڈ بار مینو","പൂർണ്ണ സൈഡ്ബാർ മെനു","पूरा साइडबार मेनू"],
    ["Full Menu","Full Menu","Poora Menu","مکمل مینو","പൂർണ്ണ മെനു","पूरा मेनू"],
    ["Navigation Menu","Navigation Menu","Navigation Menu","نیویگیشن مینو","നാവിഗേഷൻ മെനു","नेविगेशन मेनू"],
    ["Quick Sidebar Shortcuts","Quick Sidebar Shortcuts","Quick Sidebar Shortcuts","فوری سائیڈ بار شارٹ کٹس","ക്വിക്ക് സൈഡ്ബാർ ഷോർട്ട്കട്ടുകൾ","त्वरित साइडबार शॉर्टकट"],
    ["Quick Tools","Quick Tools","Quick Tools","فوری ٹولز","ക്വിക്ക് ടൂളുകൾ","त्वरित टूल्स"],
    ["Decrease Day","Decrease Day","Ek din kam karein","ایک دن کم کریں","ഒരു ദിവസം കുറയ്ക്കുക","एक दिन कम करें"],
    ["Increase Day","Increase Day","Ek din badhayein","ایک دن بڑھائیں","ഒരു ദിവസം കൂട്ടുക","एक दिन बढ़ाएँ"],
    ["Decrease Size (min 45%)","Decrease Size (min 45%)","Size chhota karein (kam az kam 45%)","سائز چھوٹا کریں (کم از کم 45%)","വലിപ്പം കുറയ്ക്കുക (കുറഞ്ഞത് 45%)","आकार छोटा करें (न्यूनतम 45%)"],
    ["Increase Size (max 115%)","Increase Size (max 115%)","Size bada karein (zyada se zyada 115%)","سائز بڑا کریں (زیادہ سے زیادہ 115%)","വലിപ്പം കൂട്ടുക (പരമാവധി 115%)","आकार बड़ा करें (अधिकतम 115%)"],
    ["Drag to move","Drag to move","Hilanay ke liye drag karein","ہلانے کے لیے ڈریگ کریں","നീക്കാൻ വലിച്ചിടുക","हिलाने के लिए ड्रैग करें"],
    ["Drag ya Tap karke open karein","Drag or tap to open","Drag ya Tap karke kholein","کھولنے کے لیے ڈریگ یا ٹیپ کریں","തുറക്കാൻ വലിച്ചിടുക അല്ലെങ്കിൽ ടാപ്പ് ചെയ്യുക","खोलने के लिए ड्रैग या टैप करें"],
    ["Enable / Disable Urs Notifications","Enable / Disable Urs Notifications","Urs notifications ON / OFF karein","عرس نوٹیفکیشنز آن / آف کریں","ഉറൂസ് അറിയിപ്പുകൾ ഓൺ / ഓഫ് ചെയ്യുക","उर्स सूचनाएँ चालू / बंद करें"],
    ["Faster","Faster","Tez karein","تیز کریں","വേഗത്തിലാക്കുക","तेज़ करें"],
    ["Slower","Slower","Aahista karein","آہستہ کریں","സാവധാനത്തിലാക്കുക","धीमा करें"],
    ["Hands-Free Auto-Scroll","Hands-Free Auto-Scroll","Hands-Free Auto-Scroll","ہینڈز فری آٹو اسکرول","ഹാൻഡ്‌സ്-ഫ്രീ ഓട്ടോ-സ്ക്രോൾ","हैंड्स-फ़्री ऑटो-स्क्रॉल"],
    ["Auto Scroll","Auto-Scroll","Auto-Scroll","آٹو اسکرول","ഓട്ടോ-സ്ക്രോൾ","ऑटो-स्क्रॉल"],
    ["Auto-Scroll","Auto-Scroll","Auto-Scroll","آٹو اسکرول","ഓട്ടോ-സ്ക്രോൾ","ऑटो-स्क्रॉल"],
    ["Auto Scroll Controls","Auto-Scroll Controls","Auto-Scroll Controls","آٹو اسکرول کنٹرولز","ഓട്ടോ-സ്ക്രോൾ നിയന്ത്രണങ്ങൾ","ऑटो-स्क्रॉल नियंत्रण"],
    ["Scroll Speed","Scroll Speed","Scroll ki Raftar","اسکرول کی رفتار","സ്ക്രോൾ വേഗത","स्क्रॉल गति"],
    ["Minimize","Minimize","Chhota karein (Minimize)","چھوٹا کریں (منیمائز)","ചെറുതാക്കുക","छोटा करें (मिनिमाइज़)"],
    ["Pick Background Color","Pick Background Color","Background ka rang chunein","بیک گراؤنڈ کا رنگ منتخب کریں","പശ്ചാത്തല നിറം തിരഞ്ഞെടുക്കുക","बैकग्राउंड रंग चुनें"],
    ["Pick Text Color","Pick Text Color","Text ka rang chunein","تحریر کا رنگ منتخب کریں","ടെക്സ്റ്റ് നിറം തിരഞ്ഞെടുക്കുക","टेक्स्ट का रंग चुनें"],
    ["Remove","Remove","Hatayein","ہٹائیں","നീക്കം ചെയ്യുക","हटाएँ"],
    ["Switch Language (Urdu/English)","Switch Language (Urdu/English)","Zaban badlein (Urdu/English)","زبان بدلیں (اردو/انگریزی)","ഭാഷ മാറ്റുക (ഉർദു/ഇംഗ്ലീഷ്)","भाषा बदलें (उर्दू/अंग्रेज़ी)"],
    ["Tap to pick palette","Tap to pick palette","Theme chunnay ke liye tap karein","تھیم منتخب کرنے کے لیے ٹیپ کریں","തീം തിരഞ്ഞെടുക്കാൻ ടാപ്പ് ചെയ്യുക","थीम चुनने के लिए टैप करें"],
    ["Toggle Dark/Light Mode","Toggle Dark/Light Mode","Dark / Light Mode badlein","ڈارک / لائٹ موڈ بدلیں","ഡാർക്ക് / ലൈറ്റ് മോഡ് മാറ്റുക","डार्क / लाइट मोड बदलें"],
    ["Toggle Dark/Light Mode (Syncs with Sunrise/Maghrib)","Toggle Dark/Light Mode (Syncs with Sunrise/Maghrib)","Dark / Light Mode badlein (Sunrise / Maghrib se sync)","ڈارک / لائٹ موڈ بدلیں (طلوع / مغرب سے ہم آہنگ)","ഡാർക്ക് / ലൈറ്റ് മോഡ് മാറ്റുക (സൂര്യോദയം/മഗ്‌രിബ് സമന്വയം)","डार्क / लाइट मोड बदलें (सूर्योदय / मग़रिब से सिंक)"],
    ["Toggle Theme","Toggle Theme","Theme badlein","تھیم بدلیں","തീം മാറ്റുക","थीम बदलें"],
    ["Qaseeda Burda Fasls","Qaseeda Burda Chapters","Qaseeda Burda ki Faslein","قصیدہ بردہ کی فصلیں","ഖസീദത്തുൽ ബുർദ അധ്യായങ്ങൾ","क़सीदा बुरदा के अध्याय"]
  ];

  var LOOKUP = Object.create(null);
  function normKey(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }
  for (var r = 0; r < ROWS.length; r++) {
    var row = ROWS[r];
    LOOKUP[normKey(row[0])] = row;
    LOOKUP[normKey(row[1])] = row;
  }

  /* === AW_TOAST_I18N_V853_START === */
  var EXTRA_TOAST_ROWS_V853 = [
    ["Continue Reading clear ho gayi","Continue Reading cleared","Continue Reading clear ho gayi","جاری مطالعہ صاف کر دیا گیا","തുടർന്ന് വായിക്കൽ മായ്ച്ചു","कंटिन्यू रीडिंग हटा दिया गया"],
    ["Page mukammal ho gaya","Reached the end of the page","Page mukammal ho gaya","صفحہ مکمل ہو گیا","പേജ് പൂർത്തിയായി","पृष्ठ पूरा हो गया"],
    ["Bookmark hata diya gaya","Bookmark removed","Bookmark hata diya gaya","بک مارک ہٹا دیا گیا","ബുക്ക്മാർക്ക് നീക്കം ചെയ്തു","बुकमार्क हटा दिया गया"],
    ["★ Page Bookmark ho gaya!","★ Page bookmarked!","★ Page Bookmark ho gaya!","★ صفحہ بک مارک ہو گیا!","★ പേജ് ബുക്ക്മാർക്ക് ചെയ്തു!","★ पृष्ठ बुकमार्क हो गया!"],
    ["Malfooz bookmark hata diya gaya","Malfooz bookmark removed","Malfooz bookmark hata diya gaya","ملفوظ بک مارک ہٹا دیا گیا","മൽഫൂസ് ബുക്ക്മാർക്ക് നീക്കം ചെയ്തു","मलफ़ूज़ बुकमार्क हटा दिया गया"],
    ["★ Malfooz Bookmark ho gaya!","★ Malfooz bookmarked!","★ Malfooz Bookmark ho gaya!","★ ملفوظ بک مارک ہو گیا!","★ മൽഫൂസ് ബുക്ക്മാർക്ക് ചെയ്തു!","★ मलफ़ूज़ बुकमार्क हो गया!"],
    ["Optional Scroll Button OFF hai — Settings mein ON karein","Auto-Scroll button is OFF — enable it in Settings","Optional Scroll Button OFF hai — Settings mein ON karein","اسکرول بٹن بند ہے — ترتیبات میں جا کر آن کریں","സ്ക്രോൾ ബട്ടൺ ഓഫ് ആണ് — ക്രമീകരണങ്ങളിൽ ഓൺ ചെയ്യുക","स्क्रॉल बटन बंद है — सेटिंग्स में जाकर ऑन करें"],
    ["Exit ke liye naya APK install karein","Please install the latest APK to exit directly","Exit ke liye naya APK install karein","ایپ بند کرنے کے لیے نیا APK انسٹال کریں","പുറത്തുകടക്കാൻ ഏറ്റവും പുതിയ APK ഇൻസ്റ്റാൾ ചെയ്യുക","ऐप बंद करने के लिए नया APK इंस्टॉल करें"],
    ["✅ Default Settings apply ho gayi hain!","✅ Default settings restored!","✅ Default Settings apply ho gayi hain!","✅ ڈیفالٹ ترتیبات بحال ہو گئیں!","✅ ഡിഫോൾട്ട് ക്രമീകരണങ്ങൾ പുനഃസ്ഥാപിച്ചു!","✅ डिफ़ॉल्ट सेटिंग्स लागू हो गई हैं!"],
    ["Drag ya Tap karke open karein","Drag or tap to open","Drag ya Tap karke open karein","کھولنے کے لیے ڈریگ یا ٹیپ کریں","തുറക്കാൻ ഡ്രാഗ് അല്ലെങ്കിൽ ടാപ്പ് ചെയ്യുക","खोलने के लिए ड्रैग या टैप करें"],
    ["Google Meet Link copy karein:","Copy Google Meet link:","Google Meet Link copy karein:","گوگل میٹ لنک کاپی کریں:","ഗൂഗിൾ മീറ്റ് ലിങ്ക് പകർത്തുക:","गूगल मीट लिंक कॉपी करें:"],
    ["🔔 Notifications chalu karne ke liye toggle ya Test par tap karein.","🔔 Tap the toggle or Test to enable notifications.","🔔 Notifications chalu karne ke liye toggle ya Test par tap karein.","🔔 نوٹیفکیشنز آن کرنے کے لیے ٹوگل یا ٹیسٹ پر ٹیپ کریں۔","🔔 നോട്ടിഫിക്കേഷനുകൾ ഓൺ ആക്കാൻ ടോഗിൾ അല്ലെങ്കിൽ ടെസ്റ്റ് ടാപ്പ് ചെയ്യുക.","🔔 नोटिफ़िकेशन चालू करने के लिए टॉगल या टेस्ट पर टैप करें।"],
    ["⚠️ Notification permission deny hai — Phone Settings se allow karein.","⚠️ Notification permission denied — please allow it in Phone Settings.","⚠️ Notification permission deny hai — Phone Settings se allow karein.","⚠️ نوٹیفکیشن کی اجازت بند ہے — فون کی ترتیبات سے اجازت دیں۔","⚠️ നോട്ടിഫിക്കേഷൻ അനുമതി നിരസിച്ചു — ഫോൺ ക്രമീകരണങ്ങളിൽ അനുവദിക്കുക.","⚠️ नोटिफ़िकेशन अनुमति बंद है — फ़ोन सेटिंग्स से अनुमति दें।"],
    ["⚠️ Notification schedule error — app restart karke try karein.","⚠️ Notification scheduling error — please restart the app and try again.","⚠️ Notification schedule error — app restart karke try karein.","⚠️ نوٹیفکیشن شیڈول میں خرابی — ایپ دوبارہ کھول کر کوشش کریں۔","⚠️ നോട്ടിഫിക്കേഷൻ ഷെഡ്യൂൾ പിശക് — ആപ്പ് വീണ്ടും തുറന്ന് ശ്രമിക്കുക.","⚠️ नोटिफ़िकेशन शेड्यूल त्रुटि — ऐप रीस्टार्ट करके फिर कोशिश करें।"],
    ["🔔 Alerts active karne ke liye Test ya Toggle par tap karein.","🔔 Tap Test or the toggle to activate alerts.","🔔 Alerts active karne ke liye Test ya Toggle par tap karein.","🔔 الرٹس فعال کرنے کے لیے ٹیسٹ یا ٹوگل پر ٹیپ کریں۔","🔔 അലേർട്ടുകൾ സജീവമാക്കാൻ ടെസ്റ്റ് അല്ലെങ്കിൽ ടോഗിൾ ടാപ്പ് ചെയ്യുക.","🔔 अलर्ट सक्रिय करने के लिए टेस्ट या टॉगल पर टैप करें।"],
    ["⚠️ Phone notification permission allow karein.","⚠️ Please allow notification permission on your phone.","⚠️ Phone notification permission allow karein.","⚠️ براہِ کرم فون پر نوٹیفکیشن کی اجازت دیں۔","⚠️ ദയവായി ഫോണിൽ നോട്ടിഫിക്കേഷൻ അനുമതി നൽകുക.","⚠️ कृपया फ़ोन पर नोटिफ़िकेशन अनुमति दें।"],
    ["📋 Upar exact Urdu notification preview show kar diya gaya hai.","📋 Exact Urdu notification preview is shown above.","📋 Upar exact Urdu notification preview show kar diya gaya hai.","📋 اوپر اردو نوٹیفکیشن کا درست پیش نظارہ دکھایا گیا ہے۔","📋 കൃത്യമായ ഉറുദു നോട്ടിഫിക്കേഷൻ പ്രിവ്യൂ മുകളിൽ കാണിച്ചിരിക്കുന്നു.","📋 ऊपर उर्दू नोटिफ़िकेशन का सटीक प्रीव्यू दिखाया गया है।"],
    ["Koi result nahi mila. Dua, Hizb, Shaykh ka naam ya Malfooz number (masalan 25) type karein.","No results found. Type a Dua, Hizb, Shaykh name, or Malfooz number (e.g., 25).","Koi result nahi mila. Dua, Hizb, Shaykh ka naam ya Malfooz number (masalan 25) type karein.","کوئی نتیجہ نہیں ملا۔ دعا، حزب، شیخ کا نام یا ملفوظ نمبر (مثلاً 25) لکھیں۔","ഫലങ്ങളൊന്നും കണ്ടെത്തിയില്ല. ദുആ, ഹിസ്ബ്, ശൈഖിന്റെ പേര് അല്ലെങ്കിൽ മൽഫൂസ് നമ്പർ (ഉദാ: 25) ടൈപ്പ് ചെയ്യുക.","कोई परिणाम नहीं मिला। दुआ, हिज़्ब, शेख़ का नाम या मलफ़ूज़ नंबर (जैसे 25) टाइप करें।"],
    ["Abhi koi event list mein nahi hai.","No events are listed yet.","Abhi koi event list mein nahi hai.","فی الحال فہرست میں کوئی تقریب شامل نہیں ہے۔","ഇതുവരെ ഇവന്റുകളൊന്നും ചേർത്തിട്ടില്ല.","अभी सूची में कोई कार्यक्रम नहीं है।"],
    ["Play Store par .aab publish hone ke baad official Google Play Store link yahan add kar diya jayega.","The official Google Play Store link will be added here once published.","Play Store par .aab publish hone ke baad official Google Play Store link yahan add kar diya jayega.","پلے اسٹور پر شائع ہونے کے بعد آفیشل گوگل پلے اسٹور لنک یہاں شامل کر دیا جائے گا۔","പ്ലേ സ്റ്റോറിൽ പ്രസിദ്ധീകരിച്ച ശേഷം ഔദ്യോഗിക ഗൂഗിൾ പ്ലേ സ്റ്റോർ ലിങ്ക് ഇവിടെ ചേർക്കും.","प्ले स्टोर पर प्रकाशित होने के बाद आधिकारिक गूगल प्ले स्टोर लिंक यहाँ जोड़ दिया जाएगा।"],
    ["Doston aur ahbaab ke saath Awraad e Alaviya Nooriya share karein (Web App & Android APK):","Share Awraad e Alaviya Nooriya with friends and family (Web App & Android APK):","Doston aur ahbaab ke saath Awraad e Alaviya Nooriya share karein (Web App & Android APK):","دوستوں اور احباب کے ساتھ اورادِ علویہ نوریہ شیئر کریں (ویب ایپ اور اینڈرائیڈ APK):","സുഹൃത്തുക്കളുമായും കുടുംബാംഗങ്ങളുമായും ഔറാദെ അലവിയ്യ നൂരിയ്യ പങ്കിടുക (വെബ് ആപ്പ് & ആൻഡ്രോയിഡ് APK):","दोस्तों और परिवार के साथ औराद-ए-अलविया नूरिया साझा करें (वेब ऐप और एंड्रॉइड APK):"],
    ["Sacred Name Colors ON","Sacred Name Colors ON","Muqaddas Naam ke Rang ON","مقدس ناموں کے رنگ آن","പവിത്ര നാമ നിറങ്ങൾ ഓൺ","पवित्र नाम के रंग ऑन"],
    ["Sacred Name Colors OFF","Sacred Name Colors OFF","Muqaddas Naam ke Rang OFF","مقدس ناموں کے رنگ آف","പവിത്ര നാമ നിറങ്ങൾ ഓഫ്","पवित्र नाम के रंग ऑफ"],
    ["Daily Dynamic Background ON (Sunrise / Maghrib)","Daily Dynamic Background ON (Sunrise / Maghrib)","Rozana Dynamic Background ON (Sunrise / Maghrib)","روزانہ ڈائنامک بیک گراؤنڈ آن (طلوع / مغرب)","ദൈനംദിന ഡൈനാമിക് പശ്ചാത്തലം ഓൺ (സൂര്യോദയം / മഗ്‌രിബ്)","दैनिक डायनामिक बैकग्राउंड ऑन (सूर्योदय / मग़रिब)"],
    ["Daily Dynamic Background OFF","Daily Dynamic Background OFF","Rozana Dynamic Background OFF","روزانہ ڈائنامک بیک گراؤنڈ آف","ദൈനംദിന ഡൈനാമിക് പശ്ചാത്തലം ഓഫ്","दैनिक डायनामिक बैकग्राउंड ऑफ"],
    ["Auto (Sunrise / Maghrib) Mode Active","Auto (Sunrise / Maghrib) Mode Active","Auto (Sunrise / Maghrib) Mode Chalu Hai","آٹو (طلوع / مغرب) موڈ فعال ہے","ഓട്ടോ (സൂര്യോദയം / മഗ്‌രിബ്) മോഡ് സജീവം","ऑटो (सूर्योदय / मग़रिब) मोड चालू है"],
    ["Manual Light Palette Active","Manual Light Theme Active","Manual Light Theme Chalu Hai","مینوئل لائٹ تھیم فعال ہے","മാനുവൽ ലൈറ്റ് തീം സജീവം","मैनुअल लाइट थीम चालू है"],
    ["Manual Velvet Dark Active","Manual Dark Theme Active","Manual Dark Theme Chalu Hai","مینوئل ڈارک تھیم فعال ہے","മാനുവൽ ഡാർക്ക് തീം സജീവം","मैनुअल डार्क थीम चालू है"]
  ];
  for (var er = 0; er < EXTRA_TOAST_ROWS_V853.length; er++) {
    var erow = EXTRA_TOAST_ROWS_V853[er];
    ROWS.push(erow);
    LOOKUP[normKey(erow[0])] = erow;
    LOOKUP[normKey(erow[1])] = erow;
    LOOKUP[normKey(erow[2])] = erow;
  }
  /* === AW_TOAST_I18N_V853_END === */

  function getLang() {
    try {
      var v = localStorage.getItem(LANG_KEY);
      if (v && IDX[v]) return v;
    } catch (e) {}
    return 'en';
  }

  function trWord(key, lang) {
    var row = LOOKUP[normKey(key)];
    if (!row) return key;
    return row[IDX[lang] || 1] || row[1] || key;
  }

  function translateDynamic(k, lang) {
    var m;
    /* AW_EXIT_TOAST_DYN_I18N_V1 */
    if (/(?:app\s+band\s+karne|bahar\s+nikalne|exit\s+karne).*(?:dobara|phir)/i.test(k) ||
        /^(?:press|tap)\s+(?:back\s+)?again\s+to\s+exit/i.test(k)) {
      return ({
        en: 'Tap back again to exit the app',
        roman: 'App band karne ke liye dobara tap karein',
        ur: 'ایپ بند کرنے کے لیے دوبارہ بیک دبائیں',
        ml: 'ആപ്പ് അടയ്ക്കാൻ വീണ്ടും ബാക്ക് അമർത്തുക',
        hi: 'ऐप बंद करने के लिए फिर से बैक दबाएँ'
      })[lang] || k;
    }

    // 1. Target: 100
    m = k.match(/^Target:\s*(\d+)$/i);
    if (m) {
      return ({
        en: 'Target: ' + m[1],
        roman: 'Target: ' + m[1],
        ur: 'ہدف: ' + m[1],
        ml: 'ലക്ഷ്യം: ' + m[1],
        hi: 'लक्ष्य: ' + m[1]
      })[lang] || k;
    }

    // 2. Theme: <Palette Name>
    m = k.match(/^Theme:\s*(.+)$/);
    if (m) {
      return ({
        en: 'Theme: ' + m[1],
        roman: 'Theme: ' + m[1],
        ur: 'تھیم: ' + m[1],
        ml: 'തീം: ' + m[1],
        hi: 'थीम: ' + m[1]
      })[lang] || k;
    }

    // 3. Auto Dynamic • Night (Maghrib T1 – Sunrise T2) / Light (Sunrise T1 – Maghrib T2)
    m = k.match(/^Auto Dynamic • (Night|Light) \((Sunrise|Maghrib) ([^–-]+)[–-]\s*(Sunrise|Maghrib) ([^)]+)\)$/);
    if (m) {
      var isN = m[1] === 'Night';
      var t1 = m[3].trim(), t2 = m[5].trim();
      return ({
        en: k,
        roman: 'Auto Dynamic • ' + (isN ? ('Raat (Maghrib ' + t1 + ' – Sunrise ' + t2 + ')') : ('Din (Sunrise ' + t1 + ' – Maghrib ' + t2 + ')')),
        ur: 'آٹو ڈائنامک • ' + (isN ? ('رات (مغرب ' + t1 + ' – طلوع ' + t2 + ')') : ('دن (طلوع ' + t1 + ' – مغرب ' + t2 + ')')),
        ml: 'ഓട്ടോ ഡൈനാമിക് • ' + (isN ? ('രാത്രി (മഗ്‌രിബ് ' + t1 + ' – സൂര്യോദയം ' + t2 + ')') : ('പകൽ (സൂര്യോദയം ' + t1 + ' – മഗ്‌രിബ് ' + t2 + ')')),
        hi: 'ऑटो डायनामिक • ' + (isN ? ('रात (मग़रिब ' + t1 + ' – सूर्योदय ' + t2 + ')') : ('दिन (सूर्योदय ' + t1 + ' – मग़रिब ' + t2 + ')'))
      })[lang] || k;
    }

    // 4. Manual Theme • Glossy Dark / Light
    m = k.match(/^Manual Theme • (Glossy Dark|Velvet Dark|Light)$/);
    if (m) {
      var isDk = m[1] !== 'Light';
      return ({
        en: k,
        roman: 'Manual Theme • ' + (isDk ? 'Dark Mode' : 'Light Mode'),
        ur: 'مینوئل تھیم • ' + (isDk ? 'ڈارک موڈ' : 'لائٹ موڈ'),
        ml: 'മാനുവൽ തീം • ' + (isDk ? 'ഡാർക്ക്' : 'ലൈറ്റ്'),
        hi: 'मैनुअल थीम • ' + (isDk ? 'डार्क' : 'लाइट')
      })[lang] || k;
    }

    // 5. (Night|Light Day|Day) [Mode] (•|—) Auto resumes at <Time>
    m = k.match(/^(Night|Light Day|Day)( Mode)?\s*([•—-])\s*Auto resumes at (.+)$/);
    if (m) {
      var isNight5 = m[1] === 'Night';
      var tm5 = m[4].trim();
      return ({
        en: (isNight5 ? 'Night' : 'Day') + (m[2] || '') + ' ' + m[3] + ' Auto resumes at ' + tm5,
        roman: (isNight5 ? 'Night Mode' : 'Day Mode') + ' • ' + tm5 + ' par Auto chalu hoga',
        ur: (isNight5 ? 'نائٹ موڈ' : 'ڈے موڈ') + ' • ' + tm5 + ' پر آٹو بحال ہوگا',
        ml: (isNight5 ? 'നൈറ്റ് മോഡ്' : 'ഡേ മോഡ്') + ' • ' + tm5 + '-ന് ഓട്ടോ പുനരാരംഭിക്കും',
        hi: (isNight5 ? 'नाइट मोड' : 'डे मोड') + ' • ' + tm5 + ' पर ऑटो फिर शुरू होगा'
      })[lang] || k;
    }

    // 6. Auto Sunrise/Maghrib Active (Day|Night) — Tap to switch
    m = k.match(/^Auto Sunrise\/Maghrib Active \((Day|Night)\) — Tap to switch$/);
    if (m) {
      var isN6 = m[1] === 'Night';
      return ({
        en: k,
        roman: 'Auto Sunrise/Maghrib chalu hai (' + (isN6 ? 'Night' : 'Day') + ') — badalne ke liye tap karein',
        ur: 'آٹو طلوع/مغرب فعال (' + (isN6 ? 'رات' : 'دن') + ') — بدلنے کے لیے ٹیپ کریں',
        ml: 'ഓട്ടോ സൂര്യോദയം/മഗ്‌രിബ് സജീവം (' + (isN6 ? 'രാത്രി' : 'പകൽ') + ') — മാറ്റാൻ ടാപ്പ് ചെയ്യുക',
        hi: 'ऑटो सूर्योदय/मग़रिब चालू है (' + (isN6 ? 'रात' : 'दिन') + ') — बदलने के लिए टैप करें'
      })[lang] || k;
    }

    // 7. Auto (Sunrise / Maghrib) Synced • (Day|Night) Mode
    m = k.match(/^Auto \(Sunrise \/ Maghrib\) Synced • (Day|Night) Mode$/);
    if (m) {
      var isN7 = m[1] === 'Night';
      return ({
        en: k,
        roman: 'Auto (Sunrise / Maghrib) Sync ho gaya • ' + (isN7 ? 'Night Mode' : 'Day Mode'),
        ur: 'آٹو (طلوع / مغرب) ہم آہنگ • ' + (isN7 ? 'نائٹ موڈ' : 'ڈے موڈ'),
        ml: 'ഓട്ടോ (സൂര്യോദയം / മഗ്‌രിബ്) സമന്വയിപ്പിച്ചു • ' + (isN7 ? 'നൈറ്റ് മോഡ്' : 'ഡേ മോഡ്'),
        hi: 'ऑटो (सूर्योदय / मग़रिब) सिंक हुआ • ' + (isN7 ? 'नाइट मोड' : 'डे मोड')
      })[lang] || k;
    }

    // 8. (Glossy Dark Night|Light Day) • X / Y Themes
    m = k.match(/^(Glossy Dark Night|Velvet Dark Night|Light Day) • (\d+) \/ (\d+) Themes$/);
    if (m) {
      var isN8 = m[1] !== 'Light Day';
      return ({
        en: k,
        roman: (isN8 ? 'Dark Night' : 'Light Day') + ' • ' + m[2] + ' / ' + m[3] + ' Themes',
        ur: (isN8 ? 'ڈارک نائٹ' : 'لائٹ ڈے') + ' • ' + m[2] + ' / ' + m[3] + ' تھیمز',
        ml: (isN8 ? 'ഡാർക്ക് നൈറ്റ്' : 'ലൈറ്റ് ഡേ') + ' • ' + m[2] + ' / ' + m[3] + ' തീമുകൾ',
        hi: (isN8 ? 'डार्क नाइट' : 'लाइट डे') + ' • ' + m[2] + ' / ' + m[3] + ' थीम'
      })[lang] || k;
    }

    // 9. (✅ Active|✅ Ready) • N apps • M min limit
    m = k.match(/^✅ (Active|Ready) • (\d+) apps • (\d+) min limit$/);
    if (m) {
      var isAct = m[1] === 'Active';
      return ({
        en: k,
        roman: '✅ ' + (isAct ? 'Chalu hai' : 'Taiyar hai') + ' • ' + m[2] + ' apps • ' + m[3] + ' min limit',
        ur: '✅ ' + (isAct ? 'فعال' : 'تیار') + ' • ' + m[2] + ' ایپس • ' + m[3] + ' منٹ حد',
        ml: '✅ ' + (isAct ? 'സജീവം' : 'തയ്യാർ') + ' • ' + m[2] + ' ആപ്പുകൾ • ' + m[3] + ' മിനിറ്റ് പരിധി',
        hi: '✅ ' + (isAct ? 'सक्रिय' : 'तैयार') + ' • ' + m[2] + ' ऐप्स • ' + m[3] + ' मिनट सीमा'
      })[lang] || k;
    }

    // 10. <Label> • <Done> / <Tot> Completed [• <W> Active]
    m = k.match(/^(.+?) • (\d+) \/ (\d+) Completed(?: • (\d+) Active)?$/);
    if (m) {
      var wPartEn = m[4] ? (' • ' + m[4] + ' Active') : '';
      return ({
        en: m[1] + ' • ' + m[2] + ' / ' + m[3] + ' Completed' + wPartEn,
        roman: m[1] + ' • ' + m[2] + ' / ' + m[3] + ' Mukammal' + (m[4] ? (' • ' + m[4] + ' Active') : ''),
        ur: m[1] + ' • ' + m[2] + ' / ' + m[3] + ' مکمل' + (m[4] ? (' • ' + m[4] + ' فعال') : ''),
        ml: m[1] + ' • ' + m[2] + ' / ' + m[3] + ' പൂർത്തിയായി' + (m[4] ? (' • ' + m[4] + ' സജീവം') : ''),
        hi: m[1] + ' • ' + m[2] + ' / ' + m[3] + ' पूर्ण' + (m[4] ? (' • ' + m[4] + ' सक्रिय') : '')
      })[lang] || k;
    }

    // 11. 📜 View All N Shajara Mashaykheen Urs →
    m = k.match(/^📜?\s*View All (\d+) Shajara Mashaykheen Urs →$/);
    if (m) {
      return ({
        en: '📜 View All ' + m[1] + ' Shajara Mashaykheen Urs →',
        roman: '📜 Saare ' + m[1] + ' Shajara Mashaykheen ke Urs Dekhein →',
        ur: '📜 تمام ' + m[1] + ' شجرہ مشائخ کے عرس دیکھیں ←',
        ml: '📜 എല്ലാ ' + m[1] + ' ശജറ മശാഇഖ് ഉറൂസുകളും കാണുക →',
        hi: '📜 सभी ' + m[1] + ' शजरा मशाइख़ के उर्स देखें →'
      })[lang] || k;
    }

    // 12. All Hijri Months (N)
    m = k.match(/^All Hijri Months \((\d+)\)$/);
    if (m) {
      return ({
        en: k,
        roman: 'Saare Hijri Mahine (' + m[1] + ')',
        ur: 'تمام ہجری مہینے (' + m[1] + ')',
        ml: 'എല്ലാ ഹിജ്‌റി മാസങ്ങളും (' + m[1] + ')',
        hi: 'सभी हिजरी महीने (' + m[1] + ')'
      })[lang] || k;
    }

    // 13. ⏱️ Timer: MM:SS
    m = k.match(/^⏱️\s*Timer:\s*(.+)$/);
    if (m) {
      return ({
        en: '⏱️ Timer: ' + m[1],
        roman: '⏱️ Timer: ' + m[1],
        ur: '⏱️ ٹائمر: ' + m[1],
        ml: '⏱️ ടൈമർ: ' + m[1],
        hi: '⏱️ टाइमर: ' + m[1]
      })[lang] || k;
    }

    // 14. Drawer Prayer Status: Now: <Prayer> | Next: <Prayer> (<Time>) | Remaining: <Dur>
    m = k.match(/^Now:\s*(.+)$/);
    if (m) {
      var pNow = trWord(m[1], lang);
      return ({
        en: 'Now: ' + pNow,
        roman: 'Abhi: ' + pNow,
        ur: 'ابھی: ' + pNow,
        ml: 'ഇപ്പോൾ: ' + pNow,
        hi: 'अभी: ' + pNow
      })[lang] || k;
    }
    m = k.match(/^Next:\s*(.+?)\s*\(([^)]+)\)$/);
    if (m) {
      var pNxt = trWord(m[1], lang);
      return ({
        en: 'Next: ' + pNxt + ' (' + m[2] + ')',
        roman: 'Agla: ' + pNxt + ' (' + m[2] + ')',
        ur: 'اگلا: ' + pNxt + ' (' + m[2] + ')',
        ml: 'അടുത്തത്: ' + pNxt + ' (' + m[2] + ')',
        hi: 'अगला: ' + pNxt + ' (' + m[2] + ')'
      })[lang] || k;
    }
    m = k.match(/^Remaining:\s*(.+)$/);
    if (m) {
      return ({
        en: 'Remaining: ' + m[1],
        roman: 'Baqi Waqt: ' + m[1],
        ur: 'باقی وقت: ' + m[1],
        ml: 'ബാക്കിയുള്ള സമയം: ' + m[1],
        hi: 'शेष समय: ' + m[1]
      })[lang] || k;
    }

    // 15. <City> • Hanafi / Shafi
    m = k.match(/^(.+?)\s*•\s*(Hanafi|Shafi)$/);
    if (m) {
      return m[1] + ' • ' + trWord(m[2], lang);
    }

    // 16. <Name> (Default)
    m = k.match(/^(.+?)\s*\(Default\)$/);
    if (m && m[1].length < 40) {
      return m[1] + ' (' + trWord('Default', lang) + ')';
    }

    return null;
  }

  function translateAny(raw, lang) {
    var k = normKey(raw);
    if (!k) return raw;
    var row = LOOKUP[k];
    if (row) return row[IDX[lang] || 1] || row[1] || raw;
    var dyn = translateDynamic(k, lang);
    return dyn !== null ? dyn : raw;
  }

  // Scoped strictly to UI chrome, modals, floating tools & toasts (ZERO lag on Arabic text)
  var UI_SCOPES = [
    '#injected-app-navbar',
    '#awraadSideDrawer',
    '#awraadShortcutRail',
    '#awraadShortcutFlyout',
    '.awraad-bottom-dock',
    '#awDockAwraadModal',
    '#awExitConfirmModal',
    '.awraad-theme-banner',
    '#settingsModal',
    '#prayerTimesModal',
    '.pt-submodal',
    '.hijri-stepper-modal',
    '.palette-modal',
    '#eventsModal',
    '#bookmarksModal',
    '#quickSearchModal',
    '#tasbeehModal',
    '#tasbeehMinimized',
    '#autoScrollBar',
    '#floatingReadingFabs',
    '#awraadThemeToast',
    '#uxToast',
    '.ux-toast',
    '#resetAllConfirmModal',
    '#navWarningModal',
    '.ux-modal',
    '.unav-dock',
    '.unav-scroll-bar',
    '.unav-backdrop',
    '.continue-reading-card',
    '#mainContinueCard',
    '.nav-card .urdu-sub',
    '.title-sub',
    '.qaseeda-fasl-nav',
    '#qaseedaFaslNav',
    '.aw-repeat-pause-strip',
    '#awRepeatPauseStrip'
  ];

  var textNodeMeta = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;

  function translateAttr(el, attrName, lang) {
    if (!el.hasAttribute(attrName)) return;
    var cur = normKey(el.getAttribute(attrName));
    if (!cur) return;
    var origAttr = 'data-i18n-' + attrName + '-orig';
    var lastAttr = 'data-i18n-' + attrName + '-last';
    var prevLast = el.getAttribute(lastAttr);
    var orig = el.getAttribute(origAttr);

    // If app code dynamically updated this attribute since our last write, refresh orig!
    if (!orig || (prevLast !== null && cur !== prevLast)) {
      var probe = translateAny(cur, lang);
      if (probe !== cur || LOOKUP[cur]) {
        orig = cur;
        el.setAttribute(origAttr, orig);
      } else {
        return;
      }
    }

    var nextVal = translateAny(orig, lang);
    if (nextVal !== cur) {
      el.setAttribute(attrName, nextVal);
    }
    el.setAttribute(lastAttr, nextVal);
  }

  function translateMixedTextNodes(el, lang) {
    if (!textNodeMeta) return;
    var child = el.firstChild;
    while (child) {
      if (child.nodeType === 3) {
        var raw = child.nodeValue || '';
        var trimmed = normKey(raw);
        if (trimmed && /[A-Za-z]/.test(trimmed)) {
          var meta = textNodeMeta.get(child);
          var orig = meta ? meta.orig : null;
          if (!orig || (meta && trimmed !== meta.last)) {
            var probe = translateAny(trimmed, lang);
            if (probe !== trimmed || LOOKUP[trimmed]) {
              orig = trimmed;
            } else {
              child = child.nextSibling;
              continue;
            }
          }
          var nextTxt = translateAny(orig, lang);
          if (nextTxt !== trimmed) {
            var lead = raw.match(/^\s*/)[0];
            var trail = raw.match(/\s*$/)[0];
            child.nodeValue = lead + nextTxt + trail;
          }
          textNodeMeta.set(child, { orig: orig, last: nextTxt });
        }
      }
      child = child.nextSibling;
    }
  }

  function translateElementTree(rootEl, lang) {
    if (!rootEl) return;
    var nodes = rootEl.querySelectorAll('span, div, p, a, button, label, option, h1, h2, h3, h4, strong, input[placeholder], [title], [aria-label]');
    var list = [rootEl];
    for (var k = 0; k < nodes.length; k++) list.push(nodes[k]);

    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (!el || el.nodeType !== 1) continue;
      if (el.closest && el.closest('#settingsPreviewBox, .settings-preview-box, .dua-entry, .ruled-text, .aw-lang-pills')) continue;
      if (el.id !== 'awPalettePickerRow' && el.closest && el.closest('#awPalettePickerRow')) continue;

      // 1. Translate tooltips, button tips & placeholders on every eligible UI element
      translateAttr(el, 'placeholder', lang);
      translateAttr(el, 'title', lang);
      translateAttr(el, 'aria-label', lang);

      // 2. Translate leaf text OR direct text nodes alongside icons/inputs (preserving SVGs & checkboxes!)
      if (el.children.length === 0) {
        var cur = normKey(el.textContent);
        if (!cur) continue;
        var prevLast = el.getAttribute('data-i18n-last');
        var orig = el.getAttribute('data-i18n-orig');

        if (!orig || (prevLast !== null && cur !== prevLast)) {
          var probe = translateAny(cur, lang);
          if (probe !== cur || LOOKUP[cur]) {
            orig = cur;
            el.setAttribute('data-i18n-orig', orig);
          } else {
            continue;
          }
        }
        var nextTxt = translateAny(orig, lang);
        if (el.textContent !== nextTxt) el.textContent = nextTxt;
        el.setAttribute('data-i18n-last', nextTxt);
      } else if (el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'LABEL' || el.tagName === 'DIV' || el.tagName === 'SPAN') {
        translateMixedTextNodes(el, lang);
      }
    }
  }

  function injectLanguageSelectorCard(settingsModal) {
    if (!settingsModal) return;
    var body = settingsModal.querySelector('.settings-body');
    if (!body) return;
    var existing = settingsModal.querySelector('#awLangCatCard');
    var curLang = getLang();

    if (!existing) {
      var card = document.createElement('div');
      card.id = 'awLangCatCard';
      card.className = 'aw-settings-cat-card gold-accent aw-lang-cat-card';
      var pills = LANGS.map(function (l) {
        return '<button type="button" class="aw-lang-pill' + (l.code === curLang ? ' active' : '') + '" data-lang="' + l.code + '">' + l.label + '</button>';
      }).join('');
      card.innerHTML =
        '<div class="aw-settings-cat-head">' +
          '<span class="aw-settings-cat-icon">🌐</span>' +
          '<span class="aw-settings-cat-title">App Language</span>' +
        '</div>' +
        '<div class="aw-settings-cat-body yaad-body">' +
          '<p class="yaad-desc">Choose your preferred interface language (Arabic Awraad &amp; Durood remain unchanged).</p>' +
          '<div class="aw-lang-pills" id="awLangPills">' + pills + '</div>' +
        '</div>';

      body.insertBefore(card, body.firstChild);

      card.querySelectorAll('.aw-lang-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setLang(btn.getAttribute('data-lang') || 'en');
        });
      });
    } else {
      existing.querySelectorAll('.aw-lang-pill').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === curLang);
      });
    }
  }

  var scheduled = false;
  var applyingNow = false;
  function applyAppLanguage() {
    scheduled = false;
    if (applyingNow) return;
    applyingNow = true;
    try {
      var lang = getLang();
      document.documentElement.setAttribute('data-aw-lang', lang);
      if (document.body) document.body.setAttribute('data-aw-lang', lang);

      var sm = document.getElementById('settingsModal');
      if (sm && sm.dataset.modernCategorized === '1') {
        injectLanguageSelectorCard(sm);
      }

      for (var i = 0; i < UI_SCOPES.length; i++) {
        var els = document.querySelectorAll(UI_SCOPES[i]);
        for (var j = 0; j < els.length; j++) {
          translateElementTree(els[j], lang);
        }
      }
    } finally {
      applyingNow = false;
    }
  }

  function scheduleApply() {
    if (scheduled || applyingNow) return;
    scheduled = true;
    requestAnimationFrame(applyAppLanguage);
  }

  function setLang(code) {
    if (!IDX[code]) code = 'en';
    try { localStorage.setItem(LANG_KEY, code); } catch (e) {}
    applyAppLanguage();
  }

  window.awT = function (text) {
    return translateAny(text, getLang());
  };
  window.AWRAAD_I18N = {
    getLang: getLang,
    setLang: setLang,
    apply: applyAppLanguage,
    t: window.awT
  };

  // Re-translate dynamic theme labels & tooltips whenever active palette/mode changes
  var prevContrast = window.awApplySmartContrast;
  if (typeof prevContrast === 'function' && !prevContrast.__awI18nWrapped) {
    window.awApplySmartContrast = function () {
      var res = prevContrast.apply(this, arguments);
      setTimeout(scheduleApply, 10);
      return res;
    };
    window.awApplySmartContrast.__awI18nWrapped = true;
  }

  var observedUiIds = Object.create(null);
  function attachScopedObserver(el) {
    if (!el || !el.id || observedUiIds[el.id] || typeof MutationObserver === 'undefined') return;
    observedUiIds[el.id] = true;
    new MutationObserver(function () {
      if (!applyingNow) scheduleApply();
    }).observe(el, { childList: true, subtree: true, characterData: true });
  }

  function hookDynamicUiObservers() {
    var ids = ['awraadThemeToast', 'uxToast', 'awraadSideDrawer', 'tasbeehModal', 'prayerTimesModal', 'eventsModal', 'bookmarksModal', 'quickSearchModal'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) attachScopedObserver(el);
    }
  }

  function bootI18n() {
    applyAppLanguage();
    hookDynamicUiObservers();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(function (mutations) {
        if (applyingNow) return;
        for (var i = 0; i < mutations.length; i++) {
          var t = mutations[i].target;
          if (t === document.body) {
            hookDynamicUiObservers();
            scheduleApply();
            return;
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: false });

      document.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('button, a, select, input, .awraad-dock-btn, .shortcut-rail-btn') : null;
        if (!t) return;
        if (t.closest('#settingsModal') && !t.classList.contains('aw-lang-pill') && !t.closest('#yaadReminderCatCard, #awHomeWidgetCatCard, .aw-seg-group, #awDynamicBgChk, #awSacredColorToggle')) return;
        setTimeout(scheduleApply, 70);
      }, true);

      document.addEventListener('change', function (e) {
        if (e.target && e.target.closest && e.target.closest('#settingsModal, #tasbeehModal, #eventsModal, #prayerTimesModal')) {
          setTimeout(scheduleApply, 50);
        }
      }, true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootI18n);
  } else {
    bootI18n();
  }
})();
/* === AW_PRO_NAMING_I18N_V1_END === */

/* === AW_DOCK_AWRAAD_SHEET_V1_START === */
(function () {
  var FALLBACK_AWRAAD = [
    { label: 'Rozana', href: './Shajara_e_Alaviyya.html#rozana' },
    { label: 'Fajr / Maghrib', href: './Shajara_e_Alaviyya.html#fajr-maghrib' },
    { label: 'Har Namaaz', href: './Shajara_e_Alaviyya.html#har-namaz' },
    { label: 'Haftwaar', href: './Shajara_e_Alaviyya.html#haftawari' }
  ];

  function collectDrawerAwraadItems() {
    var items = [];
    try {
      var sub = document.getElementById('submenu-awraad');
      if (sub) {
        var anchors = sub.querySelectorAll('a');
        for (var i = 0; i < anchors.length; i++) {
          var a = anchors[i];
          var orig = (a.getAttribute('data-i18n-orig') || a.textContent || '').replace(/\s+/g, ' ').trim();
          var href = a.getAttribute('href') || '#';
          if (!orig) continue;
          items.push({ label: orig, href: href, origEl: a });
        }
      }
    } catch (e) {}
    return items.length ? items : FALLBACK_AWRAAD;
  }

  function closeAwraadModal() {
    var m = document.getElementById('awDockAwraadModal');
    if (m) m.classList.remove('show');
    var btn = document.getElementById('awDockAwraadBtn');
    if (btn) btn.classList.remove('active');
    if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
  }

  function populateAwraadModalBody(modal) {
    var body = modal.querySelector('.aw-dock-popup-body');
    if (!body) return;
    var items = collectDrawerAwraadItems();
    var I = window.AWRAAD_SVG || {};
    body.innerHTML = '';

    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var a = document.createElement('a');
        a.href = item.href;
        a.className = 'aw-dock-awraad-row';

        var ic = document.createElement('span');
        ic.className = 'aw-dock-awraad-ic';
        ic.innerHTML = I.book || '📖';

        var txtWrap = document.createElement('span');
        txtWrap.className = 'aw-dock-awraad-txt';

        var lbl = document.createElement('span');
        lbl.className = 'aw-dock-awraad-lbl';
        lbl.setAttribute('data-i18n-orig', item.label);
        lbl.textContent = item.label;
        txtWrap.appendChild(lbl);

        var chev = document.createElement('span');
        chev.className = 'aw-dock-awraad-chev';
        chev.textContent = '›';

        a.appendChild(ic);
        a.appendChild(txtWrap);
        a.appendChild(chev);

        a.addEventListener('click', function (ev) {
          closeAwraadModal();
          if (item.href === '#' && item.origEl && typeof item.origEl.click === 'function') {
            ev.preventDefault();
            item.origEl.click();
          }
        });

        body.appendChild(a);
      })(items[i]);
    }
  }

  function ensureAwraadModal() {
    var existing = document.getElementById('awDockAwraadModal');
    if (existing) {
      populateAwraadModalBody(existing);
      return existing;
    }

    var I = window.AWRAAD_SVG || {};
    var modal = document.createElement('div');
    modal.id = 'awDockAwraadModal';
    modal.className = 'aw-dock-popup-overlay print-none';
    modal.setAttribute('dir', 'ltr');

    modal.innerHTML =
      '<div class="aw-dock-popup-sheet">' +
        '<div class="aw-dock-popup-head">' +
          '<div class="aw-dock-popup-head-left">' +
            '<span class="aw-dock-popup-badge">' + (I.book || '📖') + '</span>' +
            '<div>' +
              '<div class="aw-dock-popup-title">Awraad &amp; Wazaif</div>' +
              '<div class="aw-dock-popup-sub">Select Awraad &amp; Wazaif</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="aw-dock-popup-close" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="aw-dock-popup-body"></div>' +
      '</div>';

    document.body.appendChild(modal);
    populateAwraadModalBody(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeAwraadModal();
    });
    var closeBtn = modal.querySelector('.aw-dock-popup-close');
    if (closeBtn) closeBtn.addEventListener('click', closeAwraadModal);
    return modal;
  }

  document.addEventListener('click', function (e) {
    var awBtn = e.target && e.target.closest ? e.target.closest('#awDockAwraadBtn') : null;
    if (awBtn) {
      e.preventDefault();
      e.stopPropagation();
      var m = ensureAwraadModal();
      var opening = !m.classList.contains('show');
      if (opening) { void m.offsetWidth; }
      m.classList.toggle('show', opening);
      awBtn.classList.toggle('active', opening);
      if (opening && window.AWRAAD_I18N && typeof window.AWRAAD_I18N.apply === 'function') {
        window.AWRAAD_I18N.apply();
      }
      if (typeof window.awraadSyncScrollLock === 'function') window.awraadSyncScrollLock();
      return;
    }
  }, true);
})();
/* === AW_DOCK_AWRAAD_SHEET_V1_END === */

/* === AW_DOCK_TASBEEH_FULL_V1_START === */
(function () {
  document.addEventListener('click', function (e) {
    var dockBtn = e.target && e.target.closest ? e.target.closest('#awraadBottomDock [data-trigger="openTasbeehBtn"]') : null;
    if (!dockBtn) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    var trigger = document.getElementById('openTasbeehBtn');
    if (trigger) trigger.click();

    var applyFull = function () {
      var modal = document.getElementById('tasbeehModal');
      var box = document.getElementById('tasbeehContentBox');
      var minBar = document.getElementById('tasbeehMinimized');
      if (minBar) minBar.style.display = 'none';
      if (!modal || !box) return;

      modal.classList.remove('show');
      modal.classList.add('aw-tasbeeh-dock-full');
      box.style.left = '';
      box.style.top = '';
      box.style.transform = '';
      void box.offsetWidth;
      modal.classList.add('show');
      document.body.classList.add('aw-tasbeeh-dock-open');
      if (typeof window.awraadShowAutoScrollForTasbeeh === 'function') {
        window.awraadShowAutoScrollForTasbeeh(true);
      }

      if (typeof window.awSyncTasbeehThemeColors === 'function') {
        window.awSyncTasbeehThemeColors();
      }
    };

    applyFull();
    setTimeout(function () {
      var modal = document.getElementById('tasbeehModal');
      var box = document.getElementById('tasbeehContentBox');
      if (modal && box && modal.classList.contains('aw-tasbeeh-dock-full')) {
        box.style.left = '';
        box.style.top = '';
        box.style.transform = '';
      }
    }, 60);
  }, true);
})();
/* === AW_DOCK_TASBEEH_FULL_V1_END === */

/* === AW_TV_DPAD_NAV_V1_START === */
(function () {
  if (window.__awTvDpadNavLoaded) return;
  window.__awTvDpadNavLoaded = true;

  var OVERLAY_SPECS = [
    { sel: '#navWarningModal', openCls: 'show' },
    { sel: '#resetAllConfirmModal', openCls: 'show' },
    { sel: '.hijri-stepper-modal', openCls: 'show' },
    { sel: '.pt-submodal', openCls: 'show' },
    { sel: '.palette-modal', openCls: 'show' },
    { sel: '#awDockAwraadModal', openCls: 'show' },
    { sel: '#quickSearchModal', openCls: 'show' },
    { sel: '#bookmarksModal', openCls: 'show' },
    { sel: '#settingsModal', openCls: 'show' },
    { sel: '#eventsModal', openCls: 'show' },
    { sel: '#prayerTimesModal', openCls: 'show' },
    { sel: '#tasbeehModal', openCls: 'show' },
    { sel: '#awExitConfirmModal', openCls: 'show' },
    { sel: '.ux-modal', openCls: 'show' },
    { sel: '#awraadShortcutFlyout', openCls: 'open' },
    { sel: '#awraadShortcutRail', openCls: 'open' },
    { sel: '#awraadSideDrawer', openCls: 'open' },
    { sel: '#autoScrollBar', openCls: 'show' }
  ];

  var FOCUSABLE_SEL = [
    'a[href]',
    'button',
    'input:not([type="hidden"])',
    'select',
    'textarea',
    '[role="button"]',
    '.nav-card',
    '.sub-nav-card',
    '.bashair-nav-card',
    '.bookmark-item-card',
    '.search-result-item',
    '.cal-day-cell',
    '.aw-palette-chip',
    '.pt-check-item',
    '.aw-dock-awraad-row',
    '.continue-reading-card',
    '.yaad-app-chip',
    '.yaad-clip-item',
    '.aw-lang-pill',
    '.settings-nav-row',
    '#tasbeehMinimized'
  ].join(', ');

  var lastOverlayScope = null;
  var focusReturnStack = [];
  var syncTimer = null;

  function setContainerInert(el, isInert) {
    /* AW_TOUCH_SAFE_INERT_V1 */
    if (!el) return;
    var tvMode = Boolean(document.body && document.body.classList.contains('aw-tv-dpad-active'));
    var applyInert = Boolean(isInert && tvMode);
    try { el.inert = applyInert; } catch (e) {}
    if (applyInert) {
      el.setAttribute('aria-hidden', 'true');
      el.setAttribute('data-aw-inert', '1');
    } else {
      el.removeAttribute('aria-hidden');
      el.removeAttribute('data-aw-inert');
    }
  }

  function syncOverlayInertState() {
    for (var i = 0; i < OVERLAY_SPECS.length; i++) {
      var spec = OVERLAY_SPECS[i];
      var nodes = document.querySelectorAll(spec.sel);
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j];
        var isOpen = el.classList.contains(spec.openCls);
        setContainerInert(el, !isOpen);
      }
    }
    var subs = document.querySelectorAll('#awraadSideDrawer .drawer-submenu');
    for (var k = 0; k < subs.length; k++) {
      setContainerInert(subs[k], !subs[k].classList.contains('open'));
    }
  }

  function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false;
    if (el.closest('[data-aw-inert="1"], [inert], [aria-hidden="true"]')) return false;
    var cs;
    try { cs = window.getComputedStyle(el); } catch (e) { return false; }
    if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.05) return false;
    if (cs.pointerEvents === 'none') return false;
    var r = el.getBoundingClientRect();
    return r.width > 2 && r.height > 2;
  }

  function getActiveScope() {
    for (var i = 0; i < OVERLAY_SPECS.length; i++) {
      var spec = OVERLAY_SPECS[i];
      if (spec.sel === '#autoScrollBar') continue;
      var nodes = document.querySelectorAll(spec.sel + '.' + spec.openCls);
      for (var j = nodes.length - 1; j >= 0; j--) {
        var el = nodes[j];
        if (el.id === 'tasbeehModal' && el.classList.contains('tasbeeh-compact') && !el.classList.contains('aw-tasbeeh-dock-full')) {
          if (document.activeElement && el.contains(document.activeElement)) return el;
          continue;
        }
        if (isElementVisible(el)) return el;
      }
    }
    return document.body;
  }

  function getFocusableList(scope) {
    if (!scope) return [];
    var raw = scope.querySelectorAll(FOCUSABLE_SEL);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var el = raw[i];
      if (!isElementVisible(el)) continue;
      var tag = el.tagName;
      if (tag !== 'A' && tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      } else if (el.getAttribute('tabindex') === '-1') {
        continue;
      }
      out.push(el);
    }
    return out;
  }

  function findScrollableContainer(el, scope) {
    var cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (scope && scope !== document.body && !scope.contains(cur)) break;
      try {
        var cs = window.getComputedStyle(cur);
        var oy = cs.overflowY;
        if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && cur.scrollHeight > cur.clientHeight + 8) {
          return cur;
        }
      } catch (e) {}
      if (cur === scope) break;
      cur = cur.parentElement;
    }
    if (scope && scope !== document.body) {
      var bodyCandidate = scope.querySelector('.drawer-body, .settings-body, .ux-modal-body, .prayer-body, .events-body, .aw-dock-awraad-list, .yaad-installed-list');
      if (bodyCandidate && bodyCandidate.scrollHeight > bodyCandidate.clientHeight + 8) return bodyCandidate;
      return scope;
    }
    return document.scrollingElement || document.documentElement;
  }

  function canScrollDir(scroller, dir) {
    if (!scroller) return false;
    var isDoc = (scroller === document.scrollingElement || scroller === document.documentElement || scroller === document.body);
    var top = isDoc ? (window.pageYOffset || document.documentElement.scrollTop || 0) : scroller.scrollTop;
    var maxScroll = isDoc
      ? Math.max(0, (document.documentElement.scrollHeight || 0) - window.innerHeight)
      : Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    if (dir === 'down') return top < maxScroll - 6;
    if (dir === 'up') return top > 6;
    return false;
  }

  function scrollByStep(scroller, dir) {
    var isDoc = (scroller === document.scrollingElement || scroller === document.documentElement || scroller === document.body);
    var step = Math.round((isDoc ? window.innerHeight : scroller.clientHeight) * 0.45);
    var delta = dir === 'down' ? step : -step;
    try {
      if (isDoc) {
        window.scrollBy({ top: delta, behavior: 'smooth' });
      } else {
        scroller.scrollBy({ top: delta, behavior: 'smooth' });
      }
    } catch (e) {
      if (isDoc) window.scrollBy(0, delta);
      else scroller.scrollTop += delta;
    }
  }

  function scrollElementIntoViewSafe(el) {
    if (!el) return;
    try {
      if (el.closest('#injected-app-navbar, #awraadBottomDock, .awraad-bottom-dock')) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    } catch (e) {
      try { el.scrollIntoView(false); } catch (e2) {}
    }
  }

  function focusEl(el) {
    if (!el) return false;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      try { el.focus(); } catch (e2) {}
    }
    scrollElementIntoViewSafe(el);
    return true;
  }

  function findBestCandidate(current, dir, candidates) {
    var curRect = current.getBoundingClientRect();
    var cx = curRect.left + curRect.width / 2;
    var cy = curRect.top + curRect.height / 2;

    var best = null;
    var bestScore = Infinity;

    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (cand === current) continue;

      var r = cand.getBoundingClientRect();
      var rx = r.left + r.width / 2;
      var ry = r.top + r.height / 2;

      // Avoid bouncing between a card and its own descendant unless moving sideways to an inner action button
      if (cand.contains(current)) continue;
      if (current.contains(cand)) {
        if (dir !== 'left' && dir !== 'right') continue;
      }

      var dPrimary = 0;
      var dCross = 0;
      var centerOffset = 0;

      if (dir === 'up') {
        if (!(r.bottom <= curRect.top + 8 || (r.top < curRect.top - 4 && ry < cy - 4))) continue;
        dPrimary = Math.max(0, curRect.top - r.bottom);
        var overlapX = Math.min(curRect.right, r.right) - Math.max(curRect.left, r.left);
        dCross = overlapX > 0 ? 0 : Math.min(Math.abs(curRect.left - r.right), Math.abs(r.left - curRect.right));
        centerOffset = Math.abs(cx - rx);
      } else if (dir === 'down') {
        if (!(r.top >= curRect.bottom - 8 || (r.bottom > curRect.bottom + 4 && ry > cy + 4))) continue;
        dPrimary = Math.max(0, r.top - curRect.bottom);
        var overlapX2 = Math.min(curRect.right, r.right) - Math.max(curRect.left, r.left);
        dCross = overlapX2 > 0 ? 0 : Math.min(Math.abs(curRect.left - r.right), Math.abs(r.left - curRect.right));
        centerOffset = Math.abs(cx - rx);
      } else if (dir === 'left') {
        if (!(r.right <= curRect.left + 8 || (r.left < curRect.left - 4 && rx < cx - 4))) continue;
        dPrimary = Math.max(0, curRect.left - r.right);
        var overlapY = Math.min(curRect.bottom, r.bottom) - Math.max(curRect.top, r.top);
        dCross = overlapY > 0 ? 0 : Math.min(Math.abs(curRect.top - r.bottom), Math.abs(r.top - curRect.bottom));
        centerOffset = Math.abs(cy - ry);
      } else if (dir === 'right') {
        if (!(r.left >= curRect.right - 8 || (r.right > curRect.right + 4 && rx > cx + 4))) continue;
        dPrimary = Math.max(0, r.left - curRect.right);
        var overlapY2 = Math.min(curRect.bottom, r.bottom) - Math.max(curRect.top, r.top);
        dCross = overlapY2 > 0 ? 0 : Math.min(Math.abs(curRect.top - r.bottom), Math.abs(r.top - curRect.bottom));
        centerOffset = Math.abs(cy - ry);
      }

      var score = dPrimary + dCross * 2.8 + centerOffset * 0.22;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    }
    return best;
  }

  function handleScopeTransition() {
    syncOverlayInertState();
    var scope = getActiveScope();
    if (scope === lastOverlayScope) return;

    var prevScope = lastOverlayScope;
    lastOverlayScope = scope;

    if (scope !== document.body) {
      if (prevScope === document.body && document.activeElement && document.activeElement !== document.body) {
        focusReturnStack.push(document.activeElement);
      }
      if (document.body.classList.contains('aw-tv-dpad-active')) {
        setTimeout(function () {
          var list = getFocusableList(scope);
          var firstNonInput = null;
          for (var i = 0; i < list.length; i++) {
            if (list[i].tagName !== 'INPUT' && list[i].tagName !== 'TEXTAREA') {
              firstNonInput = list[i];
              break;
            }
          }
          if (firstNonInput) focusEl(firstNonInput);
          else if (list.length) focusEl(list[0]);
        }, 70);
      }
    } else if (prevScope && prevScope !== document.body && document.body.classList.contains('aw-tv-dpad-active')) {
      setTimeout(function () {
        while (focusReturnStack.length) {
          var prevEl = focusReturnStack.pop();
          if (isElementVisible(prevEl)) {
            focusEl(prevEl);
            return;
          }
        }
        var list = getFocusableList(document.body);
        if (list.length) focusEl(list[0]);
      }, 70);
    }
  }

  function closeTopOverlayForTvBack() {
    var active = document.activeElement;
    // 1. If focused inside an open drawer submenu, collapse submenu & return focus to its toggle
    if (active && active.closest) {
      var openSub = active.closest('#awraadSideDrawer .drawer-submenu.open');
      if (openSub && openSub.id) {
        var tog = document.querySelector('#awraadSideDrawer .drawer-submenu-toggle[data-target="' + openSub.id + '"]');
        openSub.classList.remove('open');
        if (tog) tog.classList.remove('active');
        syncOverlayInertState();
        if (tog) focusEl(tog);
        return true;
      }
    }

    // 2. Close active top-most modal / overlay / drawer
    var scope = getActiveScope();
    if (scope && scope !== document.body) {
      if (scope.id === 'awraadSideDrawer' && typeof window.awraadCloseDrawer === 'function') {
        window.awraadCloseDrawer();
        handleScopeTransition();
        return true;
      }
      if ((scope.id === 'awraadShortcutRail' || scope.id === 'awraadShortcutFlyout') && typeof window.awraadCloseShortcutRail === 'function') {
        window.awraadCloseShortcutRail();
        handleScopeTransition();
        return true;
      }
      var closeBtn = scope.querySelector('.settings-close-btn, .prayer-close-btn, .events-close-btn, .ux-modal-close, .aw-dock-popup-close, #closeTasbeehBtn, #closeDrawerBtn, [data-close-modal]');
      if (closeBtn) {
        closeBtn.click();
        setTimeout(handleScopeTransition, 50);
        return true;
      }
      scope.classList.remove('show', 'open', 'aw-tasbeeh-dock-full');
      handleScopeTransition();
      return true;
    }
    return false;
  }

  function mapKeyToDir(e) {
    var k = e.key || '';
    var kc = e.keyCode || 0;
    if (k === 'ArrowUp' || k === 'Up' || kc === 38 || kc === 19) return 'up';
    if (k === 'ArrowDown' || k === 'Down' || kc === 40 || kc === 20) return 'down';
    if (k === 'ArrowLeft' || k === 'Left' || kc === 37 || kc === 21) return 'left';
    if (k === 'ArrowRight' || k === 'Right' || kc === 39 || kc === 22) return 'right';
    return null;
  }

  // Turn off TV focus outline on touch/mouse interaction so mobile stays spotless
  window.addEventListener('pointerdown', function (e) {
    if (e && (e.pointerType === 'touch' || e.pointerType === 'mouse')) {
      document.body.classList.remove('aw-tv-dpad-active');
    }
  }, { passive: true });

  document.addEventListener('keydown', function (e) {
    var k = e.key || '';
    var kc = e.keyCode || 0;
    var dir = mapKeyToDir(e);
    var isSelectKey = (k === 'Enter' || k === 'NumpadEnter' || k === 'Accept' || kc === 13 || kc === 23);
    var isBackKey = (k === 'Escape' || k === 'BrowserBack' || k === 'GoBack' || kc === 27 || kc === 461 || kc === 10009);
    var isMenuKey = (k === 'ContextMenu' || kc === 82);

    if (!dir && !isSelectKey && !isBackKey && !isMenuKey) return;

    document.body.classList.add('aw-tv-dpad-active');
    syncOverlayInertState();

    var active = document.activeElement;
    var activeTag = active ? active.tagName : '';
    var activeType = (activeTag === 'INPUT' && active.type) ? active.type.toLowerCase() : '';
    var isTextInput = (activeTag === 'TEXTAREA' || (activeTag === 'INPUT' && ['text', 'search', 'number', 'email', 'url', 'tel', 'password'].indexOf(activeType) !== -1));
    var isRangeInput = (activeTag === 'INPUT' && activeType === 'range');

    if (isMenuKey) {
      e.preventDefault();
      var drawer = document.getElementById('awraadSideDrawer');
      if (drawer && drawer.classList.contains('open')) {
        if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
      } else if (typeof window.awraadOpenDrawer === 'function') {
        window.awraadOpenDrawer();
      }
      setTimeout(handleScopeTransition, 50);
      return;
    }

    if (isBackKey) {
      if (isTextInput) {
        active.blur();
      }
      if (closeTopOverlayForTvBack()) {
        e.preventDefault();
        e.stopPropagation();
      }
      return;
    }

    if (isSelectKey) {
      if (!active || active === document.body) {
        var initList = getFocusableList(getActiveScope());
        if (initList.length) {
          e.preventDefault();
          focusEl(initList[0]);
        }
        return;
      }
      // Allow native Enter on <select>, <textarea>, <input type=text>, <a>, <button>
      if (activeTag === 'SELECT' || activeTag === 'TEXTAREA' || isTextInput) return;
      if (activeTag === 'INPUT' && (activeType === 'checkbox' || activeType === 'radio')) {
        e.preventDefault();
        active.click();
        return;
      }
      if (activeTag !== 'A' && activeTag !== 'BUTTON') {
        e.preventDefault();
        active.click();
        setTimeout(handleScopeTransition, 60);
      } else {
        // After clicking a drawer toggle or bookmark delete, recover focus if target disappeared
        setTimeout(function () {
          syncOverlayInertState();
          if (!document.activeElement || document.activeElement === document.body || !isElementVisible(document.activeElement)) {
            var sc = getActiveScope();
            var list = getFocusableList(sc);
            if (list.length) focusEl(list[0]);
          }
        }, 90);
      }
      return;
    }

    // Directional D-Pad Handling
    if (isRangeInput && (dir === 'left' || dir === 'right')) {
      return; // Let Left/Right adjust slider smoothly; Up/Down exits slider!
    }
    if (isTextInput && (dir === 'left' || dir === 'right')) {
      return; // Let Left/Right move text cursor; Up/Down exits search input!
    }

    e.preventDefault();
    e.stopPropagation();

    var scope = getActiveScope();
    var candidates = getFocusableList(scope);
    if (!candidates.length) {
      var scrollerOnly = findScrollableContainer(active || scope, scope);
      if (dir === 'up' || dir === 'down') scrollByStep(scrollerOnly, dir);
      return;
    }

    if (!active || active === document.body || !scope.contains(active) || !isElementVisible(active)) {
      // Pick first visible item currently inside viewport, fallback to first candidate
      var vh = window.innerHeight || 720;
      var inView = null;
      for (var i = 0; i < candidates.length; i++) {
        var rr = candidates[i].getBoundingClientRect();
        if (rr.top >= 0 && rr.bottom <= vh) { inView = candidates[i]; break; }
      }
      focusEl(inView || candidates[0]);
      return;
    }

    var next = findBestCandidate(active, dir, candidates);
    var scroller = findScrollableContainer(active, scope);

    if ((dir === 'down' || dir === 'up') && canScrollDir(scroller, dir)) {
      if (!next) {
        scrollByStep(scroller, dir);
        return;
      }
      var curR = active.getBoundingClientRect();
      var nextR = next.getBoundingClientRect();
      var gap = dir === 'down' ? (nextR.top - curR.bottom) : (curR.top - nextR.bottom);
      var isFromTopNav = Boolean(active.closest('#injected-app-navbar'));
      var isFromDock = Boolean(active.closest('#awraadBottomDock, .awraad-bottom-dock'));
      // On long reading pages with no nearby links, scroll first instead of jumping straight across entire screen
      if (!isFromTopNav && !isFromDock && gap > (window.innerHeight * 0.68)) {
        scrollByStep(scroller, dir);
        return;
      }
      if (isFromTopNav && dir === 'down' && next.closest('#awraadBottomDock, .awraad-bottom-dock')) {
        scrollByStep(scroller, dir);
        return;
      }
      if (isFromDock && dir === 'up' && next.closest('#injected-app-navbar')) {
        scrollByStep(scroller, dir);
        return;
      }
    }

    if (next) {
      focusEl(next);
      return;
    }

    // Fallback: if moving up/down in a list/drawer and no direct candidate, step sequentially in DOM order
    if (dir === 'down' || dir === 'up') {
      var idx = candidates.indexOf(active);
      if (idx !== -1) {
        var stepIdx = dir === 'down' ? idx + 1 : idx - 1;
        if (stepIdx >= 0 && stepIdx < candidates.length) {
          focusEl(candidates[stepIdx]);
        }
      }
    }
  }, true);

  function scheduleSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(handleScopeTransition, 45);
  }

  function bootTvNav() {
    syncOverlayInertState();
    lastOverlayScope = getActiveScope();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          var t = m.target;
          if (m.type === 'childList') {
            if (t === document.body) { scheduleSync(); return; }
          } else if (m.type === 'attributes' && t && t.nodeType === 1) {
            var id = t.id || '';
            var cls = typeof t.className === 'string' ? t.className : '';
            if (/Modal|Drawer|Rail|Flyout|autoScroll/i.test(id) || /modal|drawer-submenu|side-drawer|shortcut-/i.test(cls)) {
              scheduleSync();
              return;
            }
          }
        }
      });
      /* AW_LAZY_TV_OBSERVER_V1 */
      var tvSubtreeActive = false;
      function syncTvSubtreeObserver() {
        var isTv = document.body && document.body.classList.contains('aw-tv-dpad-active');
        if (isTv && !tvSubtreeActive) {
          tvSubtreeActive = true;
          mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        } else if (!isTv && tvSubtreeActive) {
          tvSubtreeActive = false;
          mo.disconnect();
        }
      }
      syncTvSubtreeObserver();
      var tvGate = new MutationObserver(syncTvSubtreeObserver);
      tvGate.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootTvNav);
  } else {
    bootTvNav();
  }
})();
/* === AW_TV_DPAD_NAV_V1_END === */

/* === AW_SETTINGS_OPEN_STATE_V2_START === */
(function () {
  'use strict';
  if (window.__AW_SETTINGS_OPEN_STATE_V2__) return;
  window.__AW_SETTINGS_OPEN_STATE_V2__ = true;

  var wasOpen = false;
  function syncOpenClass() {
    var m = document.getElementById('settingsModal');
    var openNow = Boolean(m && m.classList.contains('show'));
    document.documentElement.classList.toggle('aw-settings-open', openNow);
    if (wasOpen && !openNow && typeof window.__awFlushQaseedaRefitIfNeeded === 'function') {
      requestAnimationFrame(window.__awFlushQaseedaRefitIfNeeded);
    }
    wasOpen = openNow;
  }

  function hookModal() {
    var m = document.getElementById('settingsModal');
    if (!m || m.dataset.awOpenStateHooked === '1') return;
    m.dataset.awOpenStateHooked = '1';
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(syncOpenClass).observe(m, { attributes: true, attributeFilter: ['class'] });
    }
    syncOpenClass();
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('#openSettingsBtn, [data-trigger="openSettingsBtn"], #awTbSettingsBtn, #closeSettingsBtn, #settingsModal')) {
      setTimeout(function () { hookModal(); syncOpenClass(); }, 25);
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hookModal);
  } else {
    hookModal();
  }
})();
/* === AW_SETTINGS_OPEN_STATE_V2_END === */

/* === AW_UNIFORM_DOCK_POPUP_ANIM_V3_START === */
(function () {
  'use strict';
  if (window.__AW_UNIFORM_DOCK_POPUP_ANIM_V3__) return;
  window.__AW_UNIFORM_DOCK_POPUP_ANIM_V3__ = true;

  var SPECS = {
    prayerTimesModal: { cardSel: '.prayer-card', requireClass: null },
    eventsModal: { cardSel: '.events-card', requireClass: null },
    awDockAwraadModal: { cardSel: '.aw-dock-popup-sheet', requireClass: null },
    settingsModal: { cardSel: '.settings-card', requireClass: null, waitCategorized: true },
    tasbeehModal: { cardSel: '#tasbeehContentBox', requireClass: 'aw-tasbeeh-dock-full' }
  };

  var TRIGGER_TO_MODAL = {
    openPrayerTimesBtn: 'prayerTimesModal',
    openEventsCalendarBtn: 'eventsModal',
    awDockAwraadBtn: 'awDockAwraadModal',
    openSettingsBtn: 'settingsModal',
    awTbSettingsBtn: 'settingsModal',
    openTasbeehBtn: 'tasbeehModal'
  };

  var stateMap = Object.create(null);
  var observedEls = new WeakSet();

  function getState(id) {
    if (!stateMap[id]) {
      stateMap[id] = { wasOpen: false, seq: 0, raf1: 0, raf2: 0, timer: 0 };
    }
    return stateMap[id];
  }

  function clearPending(st) {
    if (st.raf1) { cancelAnimationFrame(st.raf1); st.raf1 = 0; }
    if (st.raf2) { cancelAnimationFrame(st.raf2); st.raf2 = 0; }
    if (st.timer) { clearTimeout(st.timer); st.timer = 0; }
  }

  function isDockOpen(modal, spec) {
    if (!modal || !modal.classList.contains('show')) return false;
    if (spec.requireClass && !modal.classList.contains(spec.requireClass)) return false;
    return true;
  }

  function launchSlide(modal, spec, st, mySeq) {
    if (st.seq !== mySeq || !isDockOpen(modal, spec)) return;
    var card = modal.querySelector(spec.cardSel);
    if (card) { void card.offsetHeight; }
    st.raf2 = requestAnimationFrame(function () {
      st.raf2 = 0;
      if (st.seq !== mySeq || !isDockOpen(modal, spec)) return;
      if (st.timer) { clearTimeout(st.timer); st.timer = 0; }
      modal.classList.remove('aw-dock-anim-prep');
      modal.classList.add('aw-dock-anim-run');
    });
  }

  function syncModal(modal) {
    if (!modal || !modal.id || !SPECS[modal.id]) return;
    var id = modal.id;
    var spec = SPECS[id];
    var st = getState(id);
    var openNow = isDockOpen(modal, spec);

    if (!openNow) {
      if (st.wasOpen || modal.classList.contains('aw-dock-anim-prep') || modal.classList.contains('aw-dock-anim-run')) {
        st.wasOpen = false;
        st.seq++;
        clearPending(st);
        modal.classList.remove('aw-dock-anim-prep', 'aw-dock-anim-run');
      }
      return;
    }

    if (st.wasOpen) return;
    st.wasOpen = true;
    st.seq++;
    clearPending(st);
    var mySeq = st.seq;

    modal.classList.remove('aw-dock-anim-run');
    modal.classList.add('aw-dock-anim-prep');

    st.timer = setTimeout(function () {
      st.timer = 0;
      if (st.seq !== mySeq || !isDockOpen(modal, spec)) return;
      modal.classList.remove('aw-dock-anim-prep');
      modal.classList.add('aw-dock-anim-run');
    }, 180);

    var startedAt = Date.now();
    function waitAndStart() {
      st.raf1 = 0;
      if (st.seq !== mySeq || !isDockOpen(modal, spec)) return;
      if (spec.waitCategorized && modal.dataset.modernCategorized !== '1' && (Date.now() - startedAt) < 120) {
        st.raf1 = requestAnimationFrame(waitAndStart);
        return;
      }
      launchSlide(modal, spec, st, mySeq);
    }

    st.raf1 = requestAnimationFrame(waitAndStart);
  }

  function attachModalObserver(modal) {
    if (!modal || !modal.id || !SPECS[modal.id] || observedEls.has(modal)) return;
    observedEls.add(modal);
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function () {
        syncModal(modal);
      }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }
    syncModal(modal);
  }

  function scanExistingModals() {
    var ids = Object.keys(SPECS);
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) attachModalObserver(el);
    }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#awraadBottomDock .awraad-dock-btn, #openSettingsBtn, #awTbSettingsBtn, #openPrayerTimesBtn, #openEventsCalendarBtn, #awDockAwraadBtn') : null;
    if (!btn) return;
    var trig = btn.getAttribute('data-trigger') || btn.id;
    var modalId = TRIGGER_TO_MODAL[trig];
    if (!modalId) return;
    var modal = document.getElementById(modalId);
    if (modal && !modal.classList.contains('show')) {
      attachModalObserver(modal);
      if (modalId !== 'tasbeehModal' || btn.closest('#awraadBottomDock')) {
        modal.classList.remove('aw-dock-anim-run');
        modal.classList.add('aw-dock-anim-prep');
      }
    }
  }, true);

  function boot() {
    scanExistingModals();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          var added = mutations[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            var n = added[j];
            if (n && n.nodeType === 1 && n.id && SPECS[n.id]) {
              attachModalObserver(n);
            }
          }
        }
      }).observe(document.body, { childList: true, subtree: false });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
/* === AW_UNIFORM_DOCK_POPUP_ANIM_V3_END === */

/* === AW_THEME_TITLEBAR_SYNC_V1_START === */
(function () {
  'use strict';
  if (window.__AW_THEME_TITLEBAR_SYNC_V1__) return;
  window.__AW_THEME_TITLEBAR_SYNC_V1__ = true;

  var FALLBACK_DARK_GRAD = 'linear-gradient(135deg, #0B3B2E 0%, #0D4334 32%, #103A3D 68%, #153042 100%)';

  function clampB(v) {
    return Math.max(0, Math.min(255, Math.round(v)));
  }
  function toHex(r, g, b) {
    return '#' + [r, g, b].map(function (c) {
      return ('0' + clampB(c).toString(16)).slice(-2);
    }).join('').toUpperCase();
  }
  function parseHex(str) {
    var m = String(str || '').trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (!m) return null;
    var h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function cssColorToHex(s) {
    var p = parseHex(s);
    if (p) return toHex(p[0], p[1], p[2]);
    var m = String(s || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    return m ? toHex(+m[1], +m[2], +m[3]) : '';
  }
  function hexLum(hex) {
    var rgb = parseHex(hex);
    if (!rgb) return 0.5;
    var a = rgb.map(function (c) {
      var v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function shadeHex(hex, pct) {
    var rgb = parseHex(hex);
    if (!rgb) return hex;
    var f = pct / 100;
    return toHex(
      f >= 0 ? rgb[0] + (255 - rgb[0]) * f : rgb[0] * (1 + f),
      f >= 0 ? rgb[1] + (255 - rgb[1]) * f : rgb[1] * (1 + f),
      f >= 0 ? rgb[2] + (255 - rgb[2]) * f : rgb[2] * (1 + f)
    );
  }
  function ensureDarkStop(hex) {
    var c = hex;
    var tries = 0;
    while (hexLum(c) > 0.24 && tries < 5) {
      c = shadeHex(c, -26);
      tries++;
    }
    return c;
  }
  function extractHexes(gradStr) {
    var out = [];
    var re = /#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)/gi;
    var m;
    var s = String(gradStr || '');
    while ((m = re.exec(s)) !== null) {
      var hx = cssColorToHex(m[0]);
      if (hx) out.push(hx);
    }
    return out;
  }

  function buildThemeDarkHeaderGradient(pal) {
    var customBg = '';
    try { customBg = localStorage.getItem('app_custom_bg') || ''; } catch (e) {}
    if (customBg && parseHex(customBg)) {
      var c1 = ensureDarkStop(shadeHex(customBg, -40));
      var c2 = ensureDarkStop(shadeHex(customBg, -64));
      return 'linear-gradient(135deg, ' + c1 + ' 0%, ' + c2 + ' 100%)';
    }

    var nightGrad = pal && pal.night && pal.night['--aw-bg-gradient'];
    var stops = extractHexes(nightGrad);
    if (stops.length >= 3) {
      var s0 = ensureDarkStop(stops[0]);
      var s1 = ensureDarkStop(stops[1]);
      var s2 = ensureDarkStop(stops[2]);
      return 'linear-gradient(135deg, ' + s0 + ' 0%, ' + s1 + ' 52%, ' + s2 + ' 100%)';
    }
    if (stops.length === 2) {
      return 'linear-gradient(135deg, ' + ensureDarkStop(stops[0]) + ' 0%, ' + ensureDarkStop(stops[1]) + ' 100%)';
    }
    if (pal && pal.swatchNight && parseHex(pal.swatchNight)) {
      var sn = ensureDarkStop(pal.swatchNight);
      return 'linear-gradient(135deg, ' + shadeHex(sn, -18) + ' 0%, ' + sn + ' 55%, ' + shadeHex(sn, -30) + ' 100%)';
    }
    return FALLBACK_DARK_GRAD;
  }

  function applyModalHeaderToken(pal) {
    var grad = buildThemeDarkHeaderGradient(pal);
    var r = document.documentElement;
    r.style.setProperty('--aw-modal-header-bg', grad);
    r.style.setProperty('--aw-tb-header-bg', grad);

    try {
      var raw = localStorage.getItem('awraad_instant_boot_v1');
      if (raw) {
        var snap = JSON.parse(raw);
        if (snap && snap.tokens) {
          snap.tokens['--aw-modal-header-bg'] = grad;
          localStorage.setItem('awraad_instant_boot_v1', JSON.stringify(snap));
        }
      }
    } catch (e) {}
  }

  var prevContrast = window.awApplySmartContrast;
  if (typeof prevContrast === 'function' && !prevContrast.__awTitlebarWrapped) {
    window.awApplySmartContrast = function (pal, mode) {
      var res = prevContrast.apply(this, arguments);
      try { applyModalHeaderToken(pal); } catch (e) {}
      return res;
    };
    window.awApplySmartContrast.__awTitlebarWrapped = true;
  }

  var prevTbSync = window.awSyncTasbeehThemeColors;
  if (typeof prevTbSync === 'function' && !prevTbSync.__awTitlebarWrapped) {
    window.awSyncTasbeehThemeColors = function () {
      var res = prevTbSync.apply(this, arguments);
      requestAnimationFrame(function () {
        try {
          var customBg = localStorage.getItem('app_custom_bg') || '';
          if (customBg && parseHex(customBg)) {
            applyModalHeaderToken(null);
          } else {
            var cur = document.documentElement.style.getPropertyValue('--aw-modal-header-bg').trim();
            if (cur) document.documentElement.style.setProperty('--aw-tb-header-bg', cur);
          }
        } catch (e) {}
      });
      return res;
    };
    window.awSyncTasbeehThemeColors.__awTitlebarWrapped = true;
  }

  function bootSync() {
    if (typeof window.awApplyModernPaletteNow === 'function') {
      try { window.awApplyModernPaletteNow(); } catch (e) {}
    } else {
      try {
        var snap = JSON.parse(localStorage.getItem('awraad_instant_boot_v1') || 'null');
        if (snap && snap.tokens && snap.tokens['--aw-modal-header-bg']) {
          document.documentElement.style.setProperty('--aw-modal-header-bg', snap.tokens['--aw-modal-header-bg']);
        }
      } catch (e) {}
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(bootSync, 0); });
  } else {
    bootSync();
  }
})();
/* === AW_THEME_TITLEBAR_SYNC_V1_END === */

/* === AW_THEME_ACTIVE_HIGHLIGHT_V1_START === */
(function () {
  'use strict';
  if (window.__AW_THEME_ACTIVE_HIGHLIGHT_V1__) return;
  window.__AW_THEME_ACTIVE_HIGHLIGHT_V1__ = true;

  var FALLBACK_LIGHT_GRAD = 'linear-gradient(135deg, #0B3B2E 0%, #156A51 100%)';
  var FALLBACK_DARK_GRAD = 'linear-gradient(135deg, #115E49 0%, #1D8A6B 100%)';

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function toHex(r, g, b) {
    return '#' + [r, g, b].map(function (c) {
      return ('0' + Math.round(clamp(c, 0, 255)).toString(16)).slice(-2);
    }).join('').toUpperCase();
  }
  function parseHex(str) {
    var m = String(str || '').trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (!m) return null;
    var h = m[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function cssColorToHex(s) {
    var p = parseHex(s);
    if (p) return toHex(p[0], p[1], p[2]);
    var m = String(s || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    return m ? toHex(+m[1], +m[2], +m[3]) : '';
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hslToRgb(h, s, l) {
    var r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      var hue2rgb = function (t) {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      r = hue2rgb(h + 1 / 3);
      g = hue2rgb(h);
      b = hue2rgb(h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }
  function hexLum(hex) {
    var rgb = parseHex(hex);
    if (!rgb) return 0.5;
    var a = rgb.map(function (c) {
      var v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function makeReadableStop(h, s, targetL, maxLum) {
    var l = targetL;
    var rgb = hslToRgb(h, s, l);
    var hx = toHex(rgb[0], rgb[1], rgb[2]);
    var tries = 0;
    while (hexLum(hx) > maxLum && l > 0.12 && tries < 10) {
      l = Math.max(0.10, l - 0.03);
      rgb = hslToRgb(h, s, l);
      hx = toHex(rgb[0], rgb[1], rgb[2]);
      tries++;
    }
    return hx;
  }
  function extractHexes(str) {
    var out = [];
    var re = /#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)/gi;
    var m;
    var s = String(str || '');
    while ((m = re.exec(s)) !== null) {
      var hx = cssColorToHex(m[0]);
      if (hx) out.push(hx);
    }
    return out;
  }
  function pickMostVibrantHex(hexList) {
    var best = hexList[0] || '#0D4B3A';
    var bestScore = -1;
    for (var i = 0; i < hexList.length; i++) {
      var rgb = parseHex(hexList[i]);
      if (!rgb) continue;
      var hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
      // Prefer saturated mid-tone stops over near-black or near-white stops
      var midBias = 1 - Math.abs(hsl[2] - 0.36);
      var score = hsl[1] * 2.2 + midBias;
      if (score > bestScore) {
        bestScore = score;
        best = hexList[i];
      }
    }
    return best;
  }

  function computeActiveHighlight(pal, mode) {
    var isNight = (mode === 'night') ||
      (mode !== 'day' && (document.documentElement.classList.contains('dark-mode') || (document.body && document.body.classList.contains('dark-mode'))));

    var customBg = '';
    try { customBg = localStorage.getItem('app_custom_bg') || ''; } catch (e) {}
    var seedHex = '';

    if (customBg && parseHex(customBg)) {
      seedHex = customBg;
      isNight = hexLum(customBg) < 0.28;
    } else {
      var stops = [];
      if (pal && pal.night && pal.night['--aw-bg-gradient']) {
        stops = extractHexes(pal.night['--aw-bg-gradient']);
      }
      if (!stops.length) {
        var csGrad = getComputedStyle(document.documentElement).getPropertyValue('--aw-modal-header-bg') ||
                     getComputedStyle(document.documentElement).getPropertyValue('--aw-bg-gradient');
        stops = extractHexes(csGrad);
      }
      if (pal && pal.swatchNight && parseHex(pal.swatchNight)) {
        stops.push(pal.swatchNight);
      }
      seedHex = stops.length ? pickMostVibrantHex(stops) : (isNight ? '#115E49' : '#0B3B2E');
    }

    var rgb = parseHex(seedHex);
    if (!rgb) {
      return {
        grad: isNight ? FALLBACK_DARK_GRAD : FALLBACK_LIGHT_GRAD,
        border: 'rgba(242, 211, 132, 0.78)',
        shadow: 'none',
        text: '#FFFFFF',
        icon: '#F2D384'
      };
    }

    var hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    var h = hsl[0];
    var isNeutral = hsl[1] < 0.11;
    var s1 = isNeutral ? Math.min(hsl[1], 0.08) : clamp(hsl[1] + 0.08, 0.44, 0.86);
    var s2 = isNeutral ? Math.min(hsl[1], 0.10) : clamp(hsl[1] + 0.16, 0.52, 0.94);

    var stop1, stop2;
    if (isNight) {
      // Elevated, luminous theme gradient that pops crisply against dark modal surfaces
      stop1 = makeReadableStop(h, s1, isNeutral ? 0.28 : 0.29, 0.24);
      stop2 = makeReadableStop((h + 0.025) % 1, s2, isNeutral ? 0.41 : 0.42, 0.29);
    } else {
      // Rich deep-to-vibrant theme gradient that pops crisply against light modal surfaces
      stop1 = makeReadableStop(h, s1, isNeutral ? 0.20 : 0.18, 0.14);
      stop2 = makeReadableStop((h + 0.02) % 1, s2, isNeutral ? 0.32 : 0.31, 0.23);
    }

    var glowRgb = parseHex(stop2) || rgb;
    var glowAlpha = isNight ? 0.42 : 0.30;
    var shadow = 'none';

    return {
      grad: 'linear-gradient(135deg, ' + stop1 + ' 0%, ' + stop2 + ' 100%)',
      border: isNight ? '#F2D384' : 'rgba(242, 211, 132, 0.72)',
      shadow: shadow,
      text: '#FFFFFF',
      icon: '#F2D384'
    };
  }

  function applyActiveHighlightTokens(pal, mode) {
    var cfg = computeActiveHighlight(pal, mode);
    var r = document.documentElement;
    r.style.setProperty('--aw-active-grad', cfg.grad);
    r.style.setProperty('--aw-active-border', cfg.border);
    r.style.setProperty('--aw-active-shadow', cfg.shadow);
    r.style.setProperty('--aw-active-text', cfg.text);
    r.style.setProperty('--aw-active-icon', cfg.icon);

    try {
      var raw = localStorage.getItem('awraad_instant_boot_v1');
      if (raw) {
        var snap = JSON.parse(raw);
        if (snap && snap.tokens) {
          snap.tokens['--aw-active-grad'] = cfg.grad;
          snap.tokens['--aw-active-border'] = cfg.border;
          snap.tokens['--aw-active-shadow'] = cfg.shadow;
          snap.tokens['--aw-active-text'] = cfg.text;
          snap.tokens['--aw-active-icon'] = cfg.icon;
          localStorage.setItem('awraad_instant_boot_v1', JSON.stringify(snap));
        }
      }
    } catch (e) {}
  }

  window.awSyncActiveHighlightTokens = applyActiveHighlightTokens;

  var prevContrast = window.awApplySmartContrast;
  if (typeof prevContrast === 'function' && !prevContrast.__awActiveHlWrapped) {
    window.awApplySmartContrast = function (pal, mode) {
      var res = prevContrast.apply(this, arguments);
      try { applyActiveHighlightTokens(pal, mode); } catch (e) {}
      return res;
    };
    window.awApplySmartContrast.__awActiveHlWrapped = true;
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#paletteOkBtn, #resetDefaultColorsBtn, #darkModeToggleNav, .aw-palette-chip, #awSegAuto, #awSegLight, #awSegDark, #awDynamicBgChk')) {
      setTimeout(function () {
        if (localStorage.getItem('app_custom_bg')) {
          applyActiveHighlightTokens(null, null);
        } else if (typeof window.awApplyModernPaletteNow === 'function') {
          window.awApplyModernPaletteNow();
        }
      }, 60);
    }
  });

  function bootSync() {
    if (typeof window.awApplyModernPaletteNow === 'function') {
      try { window.awApplyModernPaletteNow(); } catch (e) {}
    } else {
      applyActiveHighlightTokens(null, null);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(bootSync, 0); });
  } else {
    bootSync();
  }
  window.addEventListener('pageshow', function () { setTimeout(bootSync, 40); });
})();
/* === AW_THEME_ACTIVE_HIGHLIGHT_V1_END === */

/* === AW_WORLD_PALETTES_V1_START === */
(function () {
  'use strict';
  if (window.__AW_WORLD_PALETTES_REAL_DEDUP_V3__) return;
  window.__AW_WORLD_PALETTES_REAL_DEDUP_V3__ = true;

  var WORLD_PALETTES = [{"id":"world-venetian-crimson","name":"Venetian Crimson","day":["#FFF5F5","#FCE3E5","#F3C2C7"],"night":["#2E0408","#5C0B15","#961A28"],"accent":"#F2D384"},{"id":"world-damascus-rose","name":"Damascus Rose","day":["#FFF5F8","#FBE2EA","#F0BDD0"],"night":["#33091B","#661436","#9E2B57"],"accent":"#FCE4EC"},{"id":"world-pomegranate-wine","name":"Pomegranate Wine","day":["#FCF4F6","#F4DFE5","#E2BCC7"],"night":["#24050E","#470E1F","#781D38"],"accent":"#F0CFA0"},{"id":"world-hibiscus-coral","name":"Hibiscus Coral","day":["#FFF6F3","#FDE5DC","#F7C6B5"],"night":["#3B0F0A","#732018","#B33B2E"],"accent":"#FFE0B2"},{"id":"world-burmese-ruby","name":"Burmese Ruby","day":["#FFF4F6","#FDE0E6","#F6B8C6"],"night":["#38020A","#730618","#B81430"],"accent":"#F2D384"},{"id":"world-alhambra-terracotta","name":"Alhambra Terracotta","day":["#FFF7F2","#FBE7DB","#EFCAB4"],"night":["#361409","#6B2A14","#A64624"],"accent":"#F5D49B"},{"id":"world-marrakesh-clay","name":"Marrakesh Clay","day":["#FDF7F3","#F5E5D9","#E4C7B2"],"night":["#2E170E","#592D1D","#8C4B32"],"accent":"#F2D384"},{"id":"world-persimmon-kaki","name":"Japanese Kaki","day":["#FFF7F0","#FDE8D4","#F7CCA6"],"night":["#3B1906","#75340E","#B5551B"],"accent":"#FFE2A8"},{"id":"world-jaipur-saffron","name":"Jaipur Saffron","day":["#FFF9F0","#FCECD2","#F5D6A3"],"night":["#381F04","#6E3E09","#AD6514"],"accent":"#FFE59E"},{"id":"world-solar-copper","name":"Solar Copper","day":["#FCF7F2","#F4E5D5","#E3C8AA"],"night":["#2E190B","#593317","#8F5528"],"accent":"#F3D19C"},{"id":"world-baltic-amber","name":"Baltic Amber","day":["#FFFBF0","#FAF0D1","#EFE0A6"],"night":["#302204","#5E4409","#966E14"],"accent":"#FCE6A4"},{"id":"world-sahara-ochre","name":"Sahara Ochre","day":["#FCF9F0","#F3EAD1","#E3D3A6"],"night":["#29200A","#524016","#856A26"],"accent":"#F5E2A8"},{"id":"world-cordoba-olive","name":"Cordoba Olive","day":["#F8FAF0","#ECF0D6","#D7DFB0"],"night":["#1C2409","#384714","#5C7324"],"accent":"#E8E3A3"},{"id":"world-kyoto-matcha","name":"Kyoto Matcha","day":["#F5FAF2","#E2F0DA","#C4DFB6"],"night":["#142611","#284D23","#427A3A"],"accent":"#DCEFB8"},{"id":"world-sicilian-pistachio","name":"Sicilian Pistachio","day":["#F4FAF4","#DFF2DF","#BCE2BC"],"night":["#102917","#1F522E","#35824C"],"accent":"#D4F5C4"},{"id":"world-tuscan-cypress","name":"Tuscan Cypress","day":["#F3F8F4","#DEECE1","#BCD6C3"],"night":["#0E2417","#1D472F","#2F704B"],"accent":"#E6D690"},{"id":"world-eucalyptus-sage","name":"Eucalyptus Sage","day":["#F3F8F6","#DFECE7","#C0D9D0"],"night":["#132621","#264A41","#3E7568"],"accent":"#D2EFE6"},{"id":"world-fez-emerald","name":"Fez Emerald","day":["#F0FAF6","#D4F2E7","#A8E2CD"],"night":["#04291E","#08543E","#108765"],"accent":"#F2D384"},{"id":"world-malachite-jade","name":"Malachite Jade","day":["#EFFAF7","#D2F2EA","#A3E2D2"],"night":["#052B24","#0B594B","#148F78"],"accent":"#B8F5E3"},{"id":"world-nordic-pine","name":"Nordic Pine","day":["#F2F7F6","#DBE9E6","#B9D3CE"],"night":["#0C1F1D","#183D3A","#29635E"],"accent":"#D5ECE8"},{"id":"world-isfahan-turquoise","name":"Isfahan Turquoise","day":["#EFFAFB","#D1F1F5","#A3E1EA"],"night":["#05262E","#0B4E5E","#147F96"],"accent":"#9EE8F5"},{"id":"world-aegean-seafoam","name":"Aegean Seafoam","day":["#F0FAFA","#D5F0F0","#AEDDDD"],"night":["#09292B","#135257","#22838A"],"accent":"#C4F5F5"},{"id":"world-aurora-teal","name":"Aurora Borealis","day":["#EEFAF8","#CEF0EB","#9EDFD5"],"night":["#042429","#094D4F","#14857E"],"accent":"#A8F5E8"},{"id":"world-alexandrite-teal","name":"Alexandrite Teal","day":["#F1F8FA","#D8EAF0","#B4D4DF"],"night":["#0B212E","#17435C","#286C91"],"accent":"#B8E4FA"},{"id":"world-lagoon-cyan","name":"Maldives Lagoon","day":["#EEF9FC","#CFEEF8","#9EDBF0"],"night":["#052436","#0A4B70","#1379B0"],"accent":"#B0E8FF"},{"id":"world-glacier-aqua","name":"Glacier Aqua","day":["#F2F9FC","#DCEEF5","#BADCEB"],"night":["#0E2533","#1D4963","#317499"],"accent":"#D1F0FF"},{"id":"world-chefchaouen-azure","name":"Chefchaouen Azure","day":["#F0F7FF","#D6E9FF","#ADCFFF"],"night":["#081E3B","#113E78","#1F64BD"],"accent":"#B8DCFF"},{"id":"world-santorini-cobalt","name":"Santorini Cobalt","day":["#F0F5FF","#D6E4FF","#AEC8FF"],"night":["#091A42","#133585","#2255C7"],"accent":"#C4DAFF"},{"id":"world-majorelle-blue","name":"Majorelle Blue","day":["#F2F4FF","#DBE0FF","#B8C2FF"],"night":["#0C144A","#1B2B91","#3147CC"],"accent":"#CFD8FF"},{"id":"world-samarkand-lapis","name":"Samarkand Lapis","day":["#F2F5FC","#DCE4F7","#B9C9ED"],"night":["#0B1736","#17306E","#294FA8"],"accent":"#F2D384"},{"id":"world-aizome-indigo","name":"Aizome Indigo","day":["#F3F5FA","#DFE4F2","#C0CAE3"],"night":["#0E1529","#1D2B52","#314782"],"accent":"#D8E3FF"},{"id":"world-fjord-slate","name":"Nordic Fjord Slate","day":["#F4F7FA","#E1E9F0","#C3D3E0"],"night":["#121E29","#243B52","#3B5E80"],"accent":"#D4E6F5"},{"id":"world-ceylon-sapphire","name":"Ceylon Sapphire","day":["#F1F6FC","#D8E7F7","#B3D0EE"],"night":["#061C38","#0D3870","#185CAD"],"accent":"#F2D384"},{"id":"world-royal-byzantium","name":"Royal Byzantium","day":["#F8F3FC","#ECE0F7","#D6BFEB"],"night":["#220B38","#451670","#7027B0"],"accent":"#E8D1FF"},{"id":"world-siberian-amethyst","name":"Siberian Amethyst","day":["#F7F4FC","#E9E0F7","#D1BFEA"],"night":["#1F103B","#3E2075","#6437B5"],"accent":"#E3D4FF"},{"id":"world-wisteria-fuji","name":"Japanese Wisteria","day":["#F7F5FC","#EAE4F7","#D4C8EB"],"night":["#1E1633","#3D2E66","#614B9E"],"accent":"#E6DDFC"},{"id":"world-lavender-provence","name":"Provence Lavender","day":["#F8F6FC","#ECE6F7","#D8CCE9"],"night":["#241B36","#47366B","#6E56A3"],"accent":"#EAE2FA"},{"id":"world-deccan-plum","name":"Deccan Plum","day":["#FAF3F8","#F0DFEC","#DDBED7"],"night":["#290C24","#521848","#852975"],"accent":"#F5D6EE"},{"id":"world-mulberry-silk","name":"Mulberry Silk","day":["#FBF3F7","#F2DFEA","#E0BED2"],"night":["#2E0D22","#5C1B44","#942F6E"],"accent":"#FAD9EC"},{"id":"world-twilight-indigo","name":"Twilight Violet","day":["#F5F4FB","#E4E0F5","#C9C2E8"],"night":["#161233","#2D2566","#493D9E"],"accent":"#DDD8FF"},{"id":"world-benarasi-magenta","name":"Benarasi Magenta","day":["#FFF3F9","#FCE0EE","#F5BCDA"],"night":["#380722","#700F45","#B01C6E"],"accent":"#F2D384"},{"id":"world-orchid-fuchsia","name":"Orchid Fuchsia","day":["#FDF4FA","#F7E0F1","#EABCE0"],"night":["#330A2B","#661556","#A12688"],"accent":"#FAD9F4"},{"id":"world-sakura-blossom","name":"Kyoto Sakura","day":["#FFF6F8","#FDE6EC","#F7C8D5"],"night":["#361420","#6B2940","#A34565"],"accent":"#FFE0E9"},{"id":"world-dusty-mauve","name":"Dusty Mauve","day":["#FAF5F7","#EFE3E8","#DBC4CE"],"night":["#2B1922","#543243","#82516A"],"accent":"#F0DCE5"},{"id":"world-mysore-sandalwood","name":"Mysore Sandalwood","day":["#FCF8F2","#F4E9D8","#E3CEB0"],"night":["#2B1F11","#543D22","#85633A"],"accent":"#F5DEC0"},{"id":"world-cinnamon-bark","name":"Ceylon Cinnamon","day":["#FBF6F2","#F2E4D9","#DEC3AE"],"night":["#2B160C","#542C19","#85482B"],"accent":"#F2D5BE"},{"id":"world-clove-espresso","name":"Arabian Espresso","day":["#F9F6F3","#EDE5DD","#D6C7B8"],"night":["#21160F","#422C1F","#6B4935"],"accent":"#EBD9C5"},{"id":"world-smoky-quartz","name":"Smoky Quartz","day":["#F8F7F5","#EAE7E2","#D4CFC6"],"night":["#1F1D1A","#3D3933","#635D54"],"accent":"#EBE4D8"},{"id":"world-graphite-steel","name":"Graphite Steel","day":["#F5F7F9","#E3E8EE","#C7D1DC"],"night":["#151B22","#2A3645","#44576E"],"accent":"#DCE6F2"},{"id":"world-sumi-ink","name":"Japanese Sumi Ink","day":["#F6F7F8","#E6E8EB","#CCD0D6"],"night":["#121417","#24282E","#3D434D"],"accent":"#E2E6EC"},{"id":"world-platinum-frost","name":"Platinum Frost","day":["#F8FAFC","#E6EEF5","#CCDCEB"],"night":["#16222E","#2B4054","#466582"],"accent":"#E3F0FC"},{"id":"world-warm-sandstone","name":"Petra Sandstone","day":["#FCF7F4","#F5E6DE","#E5C9BA"],"night":["#2E1C15","#59372A","#8C5945"],"accent":"#F5DDD0"},{"id":"world-dawn-apricot","name":"Dawn Apricot","day":["#FFF8F2","#FDE9D8","#F7CEAE"],"night":["#361B0B","#6B3617","#A65829"],"accent":"#FFE2C7"},{"id":"world-monsoon-storm","name":"Monsoon Storm","day":["#F3F6F9","#DFEAEE","#C0D4DC"],"night":["#101D24","#203947","#355D73"],"accent":"#CFE7F2"},{"id":"world-cardamom-mist","name":"Malabar Cardamom","day":["#F6F9F4","#E6EFE0","#CCDDC0"],"night":["#1B2616","#354A2B","#557546"],"accent":"#E2F0D5"},{"id":"world-peacock-verdigris","name":"Antique Verdigris","day":["#F0F9F7","#D6EFEA","#B0DDD5"],"night":["#0B2623","#164D47","#267D73"],"accent":"#C4F2EB"},{"id":"world-imperial-topaz","name":"Imperial Topaz","day":["#FFF9EE","#FCEBD0","#F5D39D"],"night":["#331D06","#663A0D","#A3601A"],"accent":"#FFE4A8"},{"id":"world-rose-quartz","name":"Rose Quartz","day":["#FFF6F7","#FCE6E9","#F5C7CE"],"night":["#36161C","#692C38","#A1495A"],"accent":"#FFE0E6"}];

  if (typeof window.__awMergeExtraPalettesV2 === 'function') {
    window.__awMergeExtraPalettesV2(WORLD_PALETTES);
  }
  if (typeof window.__awDeduplicatePalettesV1 === 'function') {
    window.__awDeduplicatePalettesV1();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (typeof window.__awDeduplicatePalettesV1 === 'function') {
        window.__awDeduplicatePalettesV1();
      }
    });
  }
})();
/* === AW_WORLD_PALETTES_V1_END === */

/* === AW_ROYAL_V8_START === */
(function () {
  var MADINA_SRC = "./assets/madina-header.webp?v=834";

  // One-time cleanup of stale '0' inset so Android native bridge restores true clearance
  try {
    if (!localStorage.getItem('aw_v81_inset_reset')) {
      if (localStorage.getItem('aw_android_nav_inset') === '0') {
        localStorage.removeItem('aw_android_nav_inset');
      }
      localStorage.setItem('aw_v81_inset_reset', '1');
    }
  } catch (e) {}

  var ICONS = {
    intro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v11a2 2 0 0 1-2 2H7a3 3 0 0 1-3-3V6a2 2 0 0 1 1-2z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',
    shajara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V10"/><path d="M8 21h8"/><path d="M12 10c-4 0-6.5-2.2-6.5-4.8 0-1.6 1.2-2.7 2.8-2.7 1.3 0 2.5.8 3.7 2 1.2-1.2 2.4-2 3.7-2 1.6 0 2.8 1.1 2.8 2.7C18.5 7.8 16 10 12 10z"/><path d="M12 14l-3.5-2.2"/><path d="M12 13l3.5-2.2"/></svg>',
    dalail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="1"/><rect x="5" y="5" width="14" height="14" rx="1" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2.2"/></svg>',
    bashair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1.8 2.2 2.5 4.2 2.5 6.4S13.5 13 12 13s-2.5-1.4-2.5-3.6S10.2 5.2 12 3z"/><path d="M12 21c-1.8-2.2-2.5-4.2-2.5-6.4S10.5 11 12 11s2.5 1.4 2.5 3.6S13.8 18.8 12 21z"/><path d="M3 12c2.2-1.8 4.2-2.5 6.4-2.5S13 10.5 13 12s-1.4 2.5-3.6 2.5S5.2 13.8 3 12z"/><path d="M21 12c-2.2 1.8-4.2 2.5-6.4 2.5S11 13.5 11 12s1.4-2.5 3.6-2.5S18.8 10.2 21 12z"/></svg>',
    usboo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18"/><path d="M14 9l1 2 2 .3-1.5 1.3.4 2-1.9-1-1.9 1 .4-2L11 11.3l2-.3z"/></svg>',
    qaseeda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 0 2 22V6.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5A2.5 2.5 0 0 1 22 22V6.5z"/></svg>',
    tajweed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.4 6.4 0 0 0 10.5 10.5z"/><path d="M16.5 5.5l.6 1.4 1.5.2-1.1 1 .3 1.5-1.3-.7-1.3.7.3-1.5-1.1-1 1.5-.2z"/></svg>',
    arch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20v-7c0-4 3.2-7.2 7-9.5 3.8 2.3 7 5.5 7 9.5v7"/><path d="M3 20h18"/></svg>'
  };

  function pickIcon(card) {
    var sig = ((card.getAttribute('href') || '') + ' ' + (card.textContent || '')).toLowerCase();
    if (/menu-intro|muqad|tareeqa|malfooz/.test(sig)) return ICONS.intro;
    if (/shij|shaj/.test(sig)) return ICONS.shajara;
    if (/dalail|hizb/.test(sig)) return ICONS.dalail;
    if (/bashair/.test(sig)) return ICONS.bashair;
    if (/usboo|daily/.test(sig)) return ICONS.usboo;
    if (/qaseed/.test(sig)) return ICONS.qaseeda;
    if (/tajweed/.test(sig)) return ICONS.tajweed;
    return ICONS.arch;
  }

  function fitHeaderTitle() {
    try {
      var box = document.getElementById('awNavBrandCenter');
      if (!box) return;
      var titleEl = box.querySelector('.aw-nav-silsila');
      if (!titleEl) return;
      var avail = Math.floor(box.getBoundingClientRect().width) - 2;
      if (avail < 120) return;
      var sz = 19;
      titleEl.style.setProperty('font-size', sz + 'px', 'important');
      while (sz > 11.5 && titleEl.scrollWidth > avail) {
        sz -= 0.5;
        titleEl.style.setProperty('font-size', sz + 'px', 'important');
      }
    } catch (e) {}
  }

  function syncTopClearance(nav) {
    try {
      if (!nav) return;
      var cs = window.getComputedStyle(nav);
      if (cs.position !== 'fixed') return;
      var navH = Math.ceil(nav.getBoundingClientRect().height);
      var frame = document.querySelector('.continuous-frame');
      if (!frame || navH < 54 || navH > 290) return;
      frame.style.marginTop = (navH + 6) + 'px';
    } catch (e) {}
  }

  function decorateMalfoozCard() {
    var card = document.getElementById('injected-daily-malfooz') || document.querySelector('.daily-malfooz-container');
    if (!card) return;
    var title = card.querySelector('.daily-malfooz-title');
    if (title && /✨/.test(title.textContent || '')) {
      title.textContent = (title.textContent || '').replace(/✨/g, '').trim();
    }
    if (!card.querySelector('.aw-mf-corners')) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'aw-mf-corners');
      svg.setAttribute('viewBox', '0 0 320 120');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML =
        '<path d="M2 18 V2 H18 M6 14 V6 H14" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
        '<path d="M318 18 V2 H302 M314 14 V6 H306" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
        '<path d="M2 102 V118 H18 M6 106 V114 H14" fill="none" stroke="currentColor" stroke-width="1.2"/>' +
        '<path d="M318 102 V118 H302 M314 106 V114 H306" fill="none" stroke="currentColor" stroke-width="1.2"/>';
      card.insertBefore(svg, card.firstChild);
    }
  }

  function enhanceNavbar() {
    var nav = document.getElementById('injected-app-navbar');
    if (!nav) return false;

    if (!nav.querySelector('#awNavBrandCenter')) {
      var brand = document.createElement('div');
      brand.id = 'awNavBrandCenter';
      brand.className = 'aw-nav-brand-center';
      brand.setAttribute('dir', 'ltr');
      brand.setAttribute('translate', 'no');
      brand.innerHTML =
        '<div class="aw-nav-tasmiya no-tajweed" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمَٰنِ الرَّحِيمِ</div>' +
        '<div class="aw-nav-silsila" dir="ltr">SILSILA-E-ALAVIYA-NOORIYA</div>';
      var navLeft = nav.querySelector('.nav-left');
      if (navLeft && navLeft.parentNode === nav) navLeft.insertAdjacentElement('afterend', brand);
      else nav.insertBefore(brand, nav.firstChild);
    }

    if (!nav.querySelector('#awNavMadinaSlot')) {
      var slot = document.createElement('div');
      slot.id = 'awNavMadinaSlot';
      slot.className = 'aw-nav-madina-slot';
      slot.setAttribute('aria-hidden', 'true');
      var img = document.createElement('img');
      img.className = 'aw-nav-madina-img';
      img.src = MADINA_SRC;
      img.alt = 'Madina';
      img.loading = 'eager';
      img.decoding = 'async';
      img.onerror = function () { slot.style.display = 'none'; };
      slot.appendChild(img);
      var navRight = nav.querySelector('.nav-right');
      if (navRight) navRight.appendChild(slot);
      else nav.appendChild(slot);
    }

    if (!nav.querySelector('#awNavDiamondDiv')) {
      var divSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      divSvg.setAttribute('id', 'awNavDiamondDiv');
      divSvg.setAttribute('class', 'aw-nav-diamond-div');
      divSvg.setAttribute('viewBox', '0 0 360 16');
      divSvg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      divSvg.setAttribute('aria-hidden', 'true');
      divSvg.innerHTML =
        '<defs>' +
          '<linearGradient id="awGoldL827" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="currentColor" stop-opacity="0"/>' +
            '<stop offset="35%" stop-color="currentColor" stop-opacity="0.45"/>' +
            '<stop offset="100%" stop-color="currentColor" stop-opacity="0.92"/>' +
          '</linearGradient>' +
          '<linearGradient id="awGoldR827" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="currentColor" stop-opacity="0.92"/>' +
            '<stop offset="65%" stop-color="currentColor" stop-opacity="0.45"/>' +
            '<stop offset="100%" stop-color="currentColor" stop-opacity="0"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<line x1="12" y1="8" x2="152" y2="8" stroke="url(#awGoldL827)" stroke-width="1.25" stroke-linecap="round"/>' +
        '<line x1="208" y1="8" x2="348" y2="8" stroke="url(#awGoldR827)" stroke-width="1.25" stroke-linecap="round"/>' +
        '<circle cx="156" cy="8" r="1.4" fill="currentColor" opacity="0.88"/>' +
        '<polygon points="164,5.5 167.5,8 164,10.5 160.5,8" fill="currentColor" opacity="0.78"/>' +
        '<polygon points="180,1.6 189.5,8 180,14.4 170.5,8" fill="none" stroke="currentColor" stroke-width="1.25"/>' +
        '<polygon points="180,4.2 185.2,8 180,11.8 174.8,8" fill="currentColor" opacity="0.95"/>' +
        '<polygon points="196,5.5 199.5,8 196,10.5 192.5,8" fill="currentColor" opacity="0.78"/>' +
        '<circle cx="204" cy="8" r="1.4" fill="currentColor" opacity="0.88"/>';
      nav.appendChild(divSvg);
    }

    fitHeaderTitle();
    syncTopClearance(nav);
    return true;
  }

  function enhanceNavCards() {
    var cards = document.querySelectorAll('.index-nav-grid > a.nav-card, .index-nav-grid > a.sub-nav-card, .shijra-grid > a.sub-nav-card, .shijra-grid > a.nav-card');
    cards.forEach(function (card) {
      if (card.dataset.awCardV8 === '1') return;
      card.dataset.awCardV8 = '1';

      if (card.style && card.style.backgroundColor) card.style.backgroundColor = '';

      var rawText = (card.textContent || '').trim();
      var isRtl = /[؀-ۿ]/.test(rawText);
      card.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
      card.classList.add('aw-card-v8');

      var existing = Array.from(card.childNodes);
      var urduSub = null;
      var mainNodes = [];
      existing.forEach(function (n) {
        if (n.nodeType === 1 && n.classList && n.classList.contains('urdu-sub')) urduSub = n;
        else mainNodes.push(n);
      });

      var ic = document.createElement('span');
      ic.className = 'aw-card-ic';
      ic.setAttribute('aria-hidden', 'true');
      ic.innerHTML = pickIcon(card);

      var body = document.createElement('span');
      body.className = 'aw-card-body';

      var main = document.createElement('span');
      main.className = 'aw-card-main';
      mainNodes.forEach(function (n) { main.appendChild(n); });
      body.appendChild(main);
      if (urduSub) body.appendChild(urduSub);

      var arrow = document.createElement('span');
      arrow.className = 'aw-card-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = isRtl
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12H8"/><path d="M11.5 8.5L8 12l3.5 3.5"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12h8"/><path d="M12.5 8.5L16 12l-3.5 3.5"/></svg>';

      card.appendChild(ic);
      card.appendChild(body);
      card.appendChild(arrow);
    });
  }

  function bootAll() {
    enhanceNavCards();
    decorateMalfoozCard();
    if (!enhanceNavbar()) {
      if (typeof MutationObserver !== 'undefined' && document.body) {
        var obs = new MutationObserver(function () {
          decorateMalfoozCard();
          if (enhanceNavbar()) obs.disconnect();
        });
        obs.observe(document.body, { childList: true, subtree: true });
        setTimeout(function () { obs.disconnect(); }, 5000);
      }
      setTimeout(function () { decorateMalfoozCard(); enhanceNavbar(); }, 180);
      setTimeout(function () { decorateMalfoozCard(); enhanceNavbar(); }, 650);
    }
    window.addEventListener('resize', function () {
      fitHeaderTitle();
      syncTopClearance(document.getElementById('injected-app-navbar'));
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fitHeaderTitle();
        syncTopClearance(document.getElementById('injected-app-navbar'));
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }
})();
/* === AW_ROYAL_V8_END === */

/* === AW_FIX_V86_START === */
(function () {
  var CALM_EASE = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
  var IGNORED_SEL = '#injected-app-navbar, #awraadBottomDock, #tasbeehModal, .floating-reading-fab-group, input[type="range"], select, textarea';
  var INNER_SCROLL_SEL = '#awraadSideDrawer .drawer-body, .prayer-body, .events-body, .ux-modal-body, .aw-dock-popup-body, .aw-dock-awraad-list';

  var ICON_BACK = '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>';
  var ICON_EXIT = '<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';

  /* ---------- A. ACCURATE MAIN SCREEN DETECTION (DOM-FIRST, NEVER MISSES) ---------- */
  function isOnMainHomePage() {
    var mm = document.getElementById('main-menu');
    if (mm) {
      var cs = window.getComputedStyle(mm);
      if (cs && cs.display !== 'none' && cs.visibility !== 'hidden') {
        var r = mm.getBoundingClientRect();
        if (r && r.height > 30) return true;
      }
      return false;
    }
    return false;
  }

  /* ---------- B. EXACT TOP & BOTTOM CLEARANCE SYNC ---------- */
  function getNavInsetPx() {
    var root = document.documentElement;
    var val = parseFloat(window.getComputedStyle(root).getPropertyValue('--aw-android-nav-inset')) || 0;
    if (val <= 0 && root.classList.contains('aw-android-nav-visible')) val = 48;
    return Math.max(0, Math.min(96, Math.round(val)));
  }

  function syncFixedHeaderOffset() {
    try {
      var nav = document.getElementById('injected-app-navbar');
      var frame = document.querySelector('.continuous-frame');
      if (!nav || !frame) return;
      var h = Math.ceil(nav.getBoundingClientRect().height);
      if (h >= 50 && h <= 240) {
        frame.style.marginTop = h + 'px';
      }
    } catch (e) {}
  }

  function syncTightEdgeMetrics() {
    try {
      var root = document.documentElement;
      var navInset = getNavInsetPx();
      root.style.setProperty('--aw-exact-drawer-pad', (navInset + 8) + 'px');

      var dock = document.getElementById('awraadBottomDock');
      if (dock) {
        var r = dock.getBoundingClientRect();
        if (r && r.height > 28) {
          var dockH = Math.ceil(r.height);
          root.style.setProperty('--aw-dock-visible-h', dockH + 'px');
          root.style.setProperty('--aw-exact-dock-pad', (dockH + 8) + 'px');
          syncFixedHeaderOffset();
          return;
        }
      }
      var fallbackH = navInset + 56;
      root.style.setProperty('--aw-dock-visible-h', fallbackH + 'px');
      root.style.setProperty('--aw-exact-dock-pad', (fallbackH + 8) + 'px');
      syncFixedHeaderOffset();
    } catch (e) {}
  }

  /* ---------- C. DOCKBAR BACK / EXIT BUTTON ---------- */
  function updateDockBackExitLabel() {
    var btn = document.getElementById('awDockBackExitBtn');
    if (!btn) return;
    var atHome = isOnMainHomePage();
    var mode = atHome ? 'exit' : 'back';
    if (btn.dataset.awMode === mode) return;
    btn.dataset.awMode = mode;
    btn.innerHTML = (atHome ? ICON_EXIT : ICON_BACK) + '<span>' + (atHome ? 'Exit' : 'Back') + '</span>';
    btn.setAttribute('aria-label', atHome ? 'Exit App' : 'Go Back');
    btn.setAttribute('title', atHome ? 'Exit App' : 'Go Back');
  }

  function showSubtleExitHint(msg) {
    try {
      var el = document.getElementById('awDockExitHint');
      if (!el) {
        el = document.createElement('div');
        el.id = 'awDockExitHint';
        el.style.cssText = 'position:fixed;left:50%;bottom:74px;transform:translateX(-50%);z-index:100090;background:rgba(12,24,20,0.92);color:#F6F2E7;padding:8px 14px;border-radius:18px;font-size:12.5px;white-space:nowrap;border:1px solid rgba(212,175,55,0.45);box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;transition:opacity 0.25s ease;';
        document.body.appendChild(el);
      }
      el.setAttribute('dir', 'auto');
      el.textContent = (typeof window.awT === 'function') ? window.awT(msg) : msg;
      el.style.opacity = '1';
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.style.opacity = '0'; }, 2400);
    } catch (e) {}
  }

  function triggerNativeExit() {
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AwraadExit &&
          typeof window.Capacitor.Plugins.AwraadExit.exitApp === 'function') {
        window.Capacitor.Plugins.AwraadExit.exitApp();
        return true;
      }
    } catch (e) {}
    try {
      if (window.AwraadNativeBridge && typeof window.AwraadNativeBridge.exitApp === 'function') {
        window.AwraadNativeBridge.exitApp();
        return true;
      }
    } catch (e) {}
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App &&
          typeof window.Capacitor.Plugins.App.exitApp === 'function') {
        window.Capacitor.Plugins.App.exitApp();
        return true;
      }
    } catch (e) {}
    try { window.close(); } catch (e) {}
    showSubtleExitHint('Exit ke liye naya APK install karein');
    return false;
  }

  function handleDockBackOrExit() {
    // 1. Close any open overlay/drawer/modal first
    var sideDrawer = document.getElementById('awraadSideDrawer');
    if (sideDrawer && sideDrawer.classList.contains('open')) {
      if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
      else sideDrawer.classList.remove('open');
      return;
    }
    var openOverlay = document.querySelector(
      '#awraadShortcutRail.open, #settingsModal.show, #prayerTimesModal.show, #eventsModal.show, #bookmarksModal.show, #quickSearchModal.show, #tasbeehModal.show, .ux-modal.show, .aw-dock-popup.open'
    );
    if (openOverlay && typeof window.awraadHandleNativeBack === 'function') {
      window.awraadHandleNativeBack();
      setTimeout(updateDockBackExitLabel, 60);
      return;
    }

    // 2. Main Home Screen -> Direct Exit
    if (isOnMainHomePage()) {
      triggerNativeExit();
      return;
    }

    // 3. Dedicated reading page (no #main-menu in DOM) -> Parent section link (.back-to-sub-index a)
    if (!document.getElementById('main-menu')) {
      try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
      var parentLink = document.querySelector('.back-to-sub-index a[href]');
      var parentHref = parentLink ? (parentLink.getAttribute('href') || '').trim() : '';
      if (parentHref) {
        window.location.href = parentHref;
        return;
      }
      window.location.href = './index.html#main-menu';
      return;
    }

    // 4. Section sub-menu inside index.html -> Return cleanly to Main Home Screen
    try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
    try {
      history.replaceState(null, '', window.location.pathname + '#main-menu');
      if (typeof window.showActiveSection === 'function') {
        window.showActiveSection();
      } else {
        window.location.hash = '#main-menu';
      }
    } catch (e) {
      window.location.hash = '#main-menu';
    }
    setTimeout(function () {
      updateDockBackExitLabel();
      syncTightEdgeMetrics();
    }, 60);
  }

  function injectDockBackExitButton() {
    var dock = document.getElementById('awraadBottomDock');
    if (!dock) return false;
    if (!document.getElementById('awDockBackExitBtn')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'awDockBackExitBtn';
      btn.className = 'awraad-dock-btn';
      btn.setAttribute('data-dock-action', 'back-exit');
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        handleDockBackOrExit();
      });
      dock.appendChild(btn);
    }
    updateDockBackExitLabel();
    syncTightEdgeMetrics();
    return true;
  }

  /* ---------- D. CALM, NON-SHAKY CONTENT-ONLY BOUNCE (NAVBAR & DOCK STAY 100% STILL) ---------- */
  function isAutoScrolling() {
    return document.documentElement.getAttribute('data-aw-scrolling') === '1';
  }

  function isOverlayOpen() {
    return Boolean(document.querySelector(
      '#awraadSideDrawer.open, #settingsModal.show, #prayerTimesModal.show, #eventsModal.show, #bookmarksModal.show, #quickSearchModal.show, #tasbeehModal.show, .ux-modal.show, .aw-dock-popup.open'
    ));
  }

  function dampPull(rawDist, maxPx) {
    if (rawDist <= 0) return 0;
    return Math.min(maxPx, Math.pow(rawDist, 0.72) * 1.15);
  }

  function createCalmAnimator(getTargets) {
    var clearTimer = null;
    var active = false;
    return {
      set: function (px, animate) {
        clearTimeout(clearTimer);
        var els = getTargets();
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (!el || !el.style) continue;
          el.style.transition = animate ? CALM_EASE : 'none';
          el.style.transform = px === 0 ? 'translate3d(0, 0, 0)' : ('translate3d(0, ' + px.toFixed(1) + 'px, 0)');
        }
        active = px !== 0;
        if (animate && px === 0) {
          clearTimer = setTimeout(function () {
            var clean = getTargets();
            for (var j = 0; j < clean.length; j++) {
              if (!clean[j] || !clean[j].style) continue;
              clean[j].style.transition = '';
              clean[j].style.transform = '';
            }
          }, 280);
        }
      },
      isActive: function () { return active; }
    };
  }

  function initCalmContentBounce() {
    if (document.documentElement.dataset.awCalmBounceV86 === '1') return;
    document.documentElement.dataset.awCalmBounceV86 = '1';

    // Bounce ONLY .continuous-inner (NEVER navbar, NEVER dockbar, NEVER .continuous-frame)
    var anim = createCalmAnimator(function () {
      var inner = document.querySelector('.continuous-inner');
      return inner ? [inner] : [];
    });

    function getMetrics() {
      var se = document.scrollingElement || document.documentElement;
      var top = Math.max(window.scrollY || 0, se.scrollTop || 0);
      var vh = window.innerHeight || se.clientHeight || 600;
      var sh = Math.max(se.scrollHeight || 0, document.body ? document.body.scrollHeight : 0);
      return { atTop: top <= 2, atBottom: (top + vh) >= (sh - 4) };
    }

    var tracking = false, startX = 0, startY = 0, anchorY = null, pullDir = 0, lockedAxis = 0;

    document.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1 || isAutoScrolling() || isOverlayOpen()) {
        tracking = false;
        return;
      }
      var t = e.target;
      if (t && t.closest && (t.closest(IGNORED_SEL) || t.closest(INNER_SCROLL_SEL))) {
        tracking = false;
        return;
      }
      tracking = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      anchorY = null;
      pullDir = 0;
      lockedAxis = 0;
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
      if (!tracking || !e.touches || e.touches.length !== 1 || isAutoScrolling()) return;
      var cx = e.touches[0].clientX;
      var cy = e.touches[0].clientY;
      var dx = cx - startX;
      var dy = cy - startY;

      if (lockedAxis === 0 && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        lockedAxis = Math.abs(dy) >= Math.abs(dx) ? 1 : 2;
      }
      if (lockedAxis !== 1) return;

      var m = getMetrics();
      if (dy < -8 && m.atBottom) {
        if (pullDir !== -1) { pullDir = -1; anchorY = cy; }
        var distB = anchorY - cy;
        if (distB > 0) anim.set(-dampPull(distB, 26), false);
      } else if (dy > 8 && m.atTop) {
        if (pullDir !== 1) { pullDir = 1; anchorY = cy; }
        var distT = cy - anchorY;
        if (distT > 0) anim.set(dampPull(distT, 22), false);
      } else if (pullDir !== 0) {
        pullDir = 0;
        anchorY = null;
        anim.set(0, true);
      }
    }, { passive: true });

    function onEnd() {
      tracking = false;
      if (pullDir !== 0 || anim.isActive()) {
        pullDir = 0;
        anchorY = null;
        anim.set(0, true);
      }
    }
    document.addEventListener('touchend', onEnd, { passive: true });
    document.addEventListener('touchcancel', onEnd, { passive: true });
  }

  function bindInnerCalmBounce(scroller) {
    if (!scroller || scroller.dataset.awInnerBounceV86 === '1') return;
    scroller.dataset.awInnerBounceV86 = '1';

    var anim = createCalmAnimator(function () {
      var list = [];
      var ch = scroller.children;
      for (var i = 0; i < ch.length; i++) {
        var pos = window.getComputedStyle(ch[i]).position;
        if (pos !== 'fixed' && pos !== 'sticky') list.push(ch[i]);
      }
      return list;
    });

    var active = false, startX = 0, startY = 0, anchorY = null, pullDir = 0, lockedAxis = 0;

    scroller.addEventListener('touchstart', function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      if (e.target && e.target.closest && e.target.closest('input[type="range"]')) return;
      active = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      anchorY = null;
      pullDir = 0;
      lockedAxis = 0;
    }, { passive: true });

    scroller.addEventListener('touchmove', function (e) {
      if (!active || !e.touches || e.touches.length !== 1) return;
      var cx = e.touches[0].clientX;
      var cy = e.touches[0].clientY;
      var dx = cx - startX;
      var dy = cy - startY;
      if (lockedAxis === 0 && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        lockedAxis = Math.abs(dy) >= Math.abs(dx) ? 1 : 2;
      }
      if (lockedAxis !== 1) return;

      var atTop = scroller.scrollTop <= 2;
      var atBottom = (scroller.scrollTop + scroller.clientHeight) >= (scroller.scrollHeight - 4);
      if (dy < -8 && atBottom) {
        if (pullDir !== -1) { pullDir = -1; anchorY = cy; }
        var distB = anchorY - cy;
        if (distB > 0) anim.set(-dampPull(distB, 24), false);
      } else if (dy > 8 && atTop) {
        if (pullDir !== 1) { pullDir = 1; anchorY = cy; }
        var distT = cy - anchorY;
        if (distT > 0) anim.set(dampPull(distT, 20), false);
      } else if (pullDir !== 0) {
        pullDir = 0;
        anchorY = null;
        anim.set(0, true);
      }
    }, { passive: true });

    function onEnd() {
      active = false;
      if (pullDir !== 0 || anim.isActive()) {
        pullDir = 0;
        anchorY = null;
        anim.set(0, true);
      }
    }
    scroller.addEventListener('touchend', onEnd, { passive: true });
    scroller.addEventListener('touchcancel', onEnd, { passive: true });
  }

  function scanInnerScrollers() {
    var nodes = document.querySelectorAll(INNER_SCROLL_SEL);
    for (var i = 0; i < nodes.length; i++) bindInnerCalmBounce(nodes[i]);
  }

  function bootV86() {
    injectDockBackExitButton();
    syncTightEdgeMetrics();
    initCalmContentBounce();
    scanInnerScrollers();

    // Watch #main-menu visibility so Exit <-> Back switches immediately
    var mm = document.getElementById('main-menu');
    if (mm && typeof MutationObserver !== 'undefined') {
      var mmObs = new MutationObserver(function () {
        updateDockBackExitLabel();
        syncTightEdgeMetrics();
      });
      mmObs.observe(mm, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    if (typeof MutationObserver !== 'undefined' && document.body) {
      var bTimer = null;
      var bodyObs = new MutationObserver(function () {
        clearTimeout(bTimer);
        bTimer = setTimeout(function () {
          injectDockBackExitButton();
          scanInnerScrollers();
          updateDockBackExitLabel();
          syncTightEdgeMetrics();
        }, 120);
      });
      bodyObs.observe(document.body, { childList: true, subtree: true });
    }

    setTimeout(function () { injectDockBackExitButton(); updateDockBackExitLabel(); syncTightEdgeMetrics(); }, 250);
    setTimeout(function () { updateDockBackExitLabel(); syncTightEdgeMetrics(); }, 850);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncTightEdgeMetrics);
    }
    window.addEventListener('hashchange', function () {
      setTimeout(function () { updateDockBackExitLabel(); syncTightEdgeMetrics(); }, 50);
    });
    window.addEventListener('popstate', function () {
      setTimeout(updateDockBackExitLabel, 50);
    });
    window.addEventListener('resize', syncTightEdgeMetrics);
    window.addEventListener('orientationchange', function () { setTimeout(syncTightEdgeMetrics, 200); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV86);
  } else {
    bootV86();
  }
})();
/* === AW_FIX_V86_END === */

/* === AW_FIX_V87_START === */
(function () {
  var lastTrimmedEl = null;

  function findLastVisibleContentBlock() {
    var root = document.querySelector('.index-section.active') || document.querySelector('.continuous-inner');
    if (!root) return null;
    var cur = root;
    for (var depth = 0; depth < 4; depth++) {
      var kids = cur.children;
      var lastVis = null;
      for (var i = kids.length - 1; i >= 0; i--) {
        var el = kids[i];
        if (!el || el.nodeType !== 1) continue;
        if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
        var cs = window.getComputedStyle(el);
        if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed' || cs.position === 'absolute') continue;
        var r = el.getBoundingClientRect();
        if (r && r.height > 1) { lastVis = el; break; }
      }
      if (!lastVis) break;
      if (lastVis.classList && (lastVis.classList.contains('index-nav-grid') || lastVis.classList.contains('shijra-grid') || lastVis.classList.contains('section-group'))) {
        cur = lastVis;
        continue;
      }
      return lastVis;
    }
    return cur === root ? null : cur;
  }

  function enforceZeroExtraBottomGap() {
    try {
      var root = document.documentElement;
      var body = document.body;
      var dock = document.getElementById('awraadBottomDock');
      var dockH = 56;
      if (dock) {
        var dr = dock.getBoundingClientRect();
        if (dr && dr.height > 28 && dr.height < 160) {
          dockH = Math.ceil(dr.height);
        }
      }
      var exactPad = dockH + 10;
      root.style.setProperty('--aw-dock-visible-h', dockH + 'px');
      root.style.setProperty('--aw-exact-dock-pad', exactPad + 'px');

      // Override any inline/runtime-injected bottom padding on html, body & .continuous-frame
      root.style.setProperty('padding-bottom', '0px', 'important');
      if (body) {
        body.style.setProperty('padding-bottom', '0px', 'important');
        body.style.setProperty('margin-bottom', '0px', 'important');
      }
      var frame = document.querySelector('.continuous-frame');
      if (frame) {
        frame.style.setProperty('padding-bottom', '0px', 'important');
        frame.style.setProperty('margin-bottom', '0px', 'important');
      }
      var inner = document.querySelector('.continuous-inner');
      if (inner) {
        inner.style.setProperty('padding-bottom', exactPad + 'px', 'important');
        inner.style.setProperty('margin-bottom', '0px', 'important');
      }

      // Remove dangling margin-bottom on the final visible card/block
      if (lastTrimmedEl && lastTrimmedEl.style) {
        lastTrimmedEl.style.removeProperty('margin-bottom');
      }
      var lastEl = findLastVisibleContentBlock();
      if (lastEl && lastEl.style) {
        lastEl.style.setProperty('margin-bottom', '0px', 'important');
        lastTrimmedEl = lastEl;
      }
    } catch (e) {}
  }

  function bootV87() {
    enforceZeroExtraBottomGap();
    setTimeout(enforceZeroExtraBottomGap, 180);
    setTimeout(enforceZeroExtraBottomGap, 650);
    setTimeout(enforceZeroExtraBottomGap, 1400);

    // Watch Dockbar height changes live (e.g. when Android nav bar auto-hides after load)
    var dock = document.getElementById('awraadBottomDock');
    if (dock && typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () { enforceZeroExtraBottomGap(); });
      ro.observe(dock);
    }

    // Watch <html> class/style changes (nav inset updates)
    if (typeof MutationObserver !== 'undefined') {
      var t = null;
      var rootObs = new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(enforceZeroExtraBottomGap, 60);
      });
      rootObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });

      // Watch section switches inside .continuous-inner
      var inner = document.querySelector('.continuous-inner');
      if (inner) {
        var sTimer = null;
        var secObs = new MutationObserver(function () {
          clearTimeout(sTimer);
          sTimer = setTimeout(enforceZeroExtraBottomGap, 80);
        });
        secObs.observe(inner, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] });
      }
    }

    window.addEventListener('hashchange', function () { setTimeout(enforceZeroExtraBottomGap, 60); });
    window.addEventListener('resize', enforceZeroExtraBottomGap);
    window.addEventListener('orientationchange', function () { setTimeout(enforceZeroExtraBottomGap, 200); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV87);
  } else {
    bootV87();
  }
})();
/* === AW_FIX_V87_END === */

/* === AW_REMOVE_SEARCH_V818_START === */
(function () {
  var SEARCH_SEL = '#navSearchBtn, #openSearchBtn, #drawerSearchBtn, #quickSearchBtn, #openQuickSearchBtn, #railSearchBtn, #quickSearchModal, [data-action="search"], [data-trigger*="Search" i], [data-rail-trigger*="Search" i]';

  function purgeSearchElements() {
    try {
      document.querySelectorAll(SEARCH_SEL).forEach(function (el) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
      var items = document.querySelectorAll('#awraadSideDrawer .drawer-item, #awraadSideDrawer button, #awraadSideDrawer a, #awraadShortcutRail button, #awraadShortcutRail a');
      for (var i = 0; i < items.length; i++) {
        var el = items[i];
        var id = (el.id || '').toLowerCase();
        var title = ((el.getAttribute('title') || '') + ' ' + (el.getAttribute('aria-label') || '')).toLowerCase();
        var txt = (el.textContent || '').trim().toLowerCase();
        if (
          id.indexOf('search') !== -1 ||
          title.indexOf('search') !== -1 ||
          txt === 'quick search' ||
          txt === 'search' ||
          txt.indexOf('quick search') !== -1 ||
          txt.indexOf('فوری تلاش') !== -1 ||
          txt.indexOf('तलाश') !== -1
        ) {
          if (el.parentNode) el.parentNode.removeChild(el);
        }
      }
    } catch (e) {}
  }

  function bootPurge() {
    purgeSearchElements();
    setTimeout(purgeSearchElements, 250);
    setTimeout(purgeSearchElements, 900);
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var t = null;
      var obs = new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(purgeSearchElements, 80);
      });
      obs.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 6000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPurge);
  } else {
    bootPurge();
  }
})();
/* === AW_REMOVE_SEARCH_V818_END === */

/* === AW_NORMAL_OPTICAL_V822_START === */
(function () {
  'use strict';
  if (window.__AW_NORMAL_OPTICAL_V822__) return;
  window.__AW_NORMAL_OPTICAL_V822__ = true;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function parseColor(str) {
    var s = String(str || '').trim();
    var m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (m) {
      var h = m[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }
    var r = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    return r ? [+r[1], +r[2], +r[3]] : null;
  }

  function extractRgbs(gradStr) {
    var out = [];
    var re = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*[\d.]+)?\s*\)/g;
    var m;
    var s = String(gradStr || '');
    while ((m = re.exec(s)) !== null) {
      var c = parseColor(m[0]);
      if (c) out.push(c);
    }
    return out;
  }

  function avgRgb(list, fallback) {
    if (!list || !list.length) return fallback;
    var r = 0, g = 0, b = 0;
    for (var i = 0; i < list.length; i++) { r += list[i][0]; g += list[i][1]; b += list[i][2]; }
    return [Math.round(r / list.length), Math.round(g / list.length), Math.round(b / list.length)];
  }

  function relLum(rgb) {
    var a = [0, 0, 0];
    for (var i = 0; i < 3; i++) {
      var c = rgb[i] / 255;
      a[i] = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }

  // Neutral luminance tuning: preserves true theme hue with zero sepia shift
  function tuneToLum(rgb, targetL) {
    var curL = relLum(rgb);
    if (Math.abs(curL - targetL) < 0.003) return rgb.slice();
    var lo = 0, hi = 1, best = rgb.slice();
    if (curL > targetL) {
      for (var i = 0; i < 14; i++) {
        var mid = (lo + hi) * 0.5;
        var f = 1 - mid;
        var cand = [Math.round(rgb[0] * f), Math.round(rgb[1] * f), Math.round(rgb[2] * f)];
        best = cand;
        if (relLum(cand) > targetL) lo = mid; else hi = mid;
      }
    } else {
      for (var j = 0; j < 14; j++) {
        var mid2 = (lo + hi) * 0.5;
        var cand2 = [
          Math.round(rgb[0] + (244 - rgb[0]) * mid2),
          Math.round(rgb[1] + (244 - rgb[1]) * mid2),
          Math.round(rgb[2] + (244 - rgb[2]) * mid2)
        ];
        best = cand2;
        if (relLum(cand2) < targetL) lo = mid2; else hi = mid2;
      }
    }
    return best;
  }

  function toHex(rgb) {
    return '#' + rgb.map(function (c) {
      return ('0' + clamp(Math.round(c), 0, 255).toString(16)).slice(-2);
    }).join('').toUpperCase();
  }

  function toRgba(rgb, alpha) {
    return 'rgba(' + clamp(Math.round(rgb[0]), 0, 255) + ', ' +
      clamp(Math.round(rgb[1]), 0, 255) + ', ' +
      clamp(Math.round(rgb[2]), 0, 255) + ', ' + alpha + ')';
  }

  function ensureAmbientLayers() {
    try {
      if (!document.body || localStorage.getItem('app_custom_bg')) return;
      var bg = document.querySelector('.awraad-bg-layer');
      if (!document.querySelector('.awraad-gloss-layer')) {
        var g = document.createElement('div');
        g.className = 'awraad-gloss-layer print-none';
        if (bg && bg.parentNode) bg.parentNode.insertBefore(g, bg.nextSibling);
        else document.body.insertBefore(g, document.body.firstChild);
      }
      if (!document.querySelector('.awraad-shine-sweep')) {
        var s = document.createElement('div');
        s.className = 'awraad-shine-sweep print-none';
        var gl = document.querySelector('.awraad-gloss-layer');
        if (gl && gl.parentNode) gl.parentNode.insertBefore(s, gl.nextSibling);
        else document.body.insertBefore(s, document.body.firstChild);
      }
    } catch (e) {}
  }

  function persistCalSnap(cal) {
    try {
      var raw = localStorage.getItem('awraad_instant_boot_v1');
      if (!raw) return;
      var snap = JSON.parse(raw);
      if (snap && snap.tokens) {
        Object.keys(cal).forEach(function (key) { snap.tokens[key] = cal[key]; });
        localStorage.setItem('awraad_instant_boot_v1', JSON.stringify(snap));
      }
    } catch (e) {}
  }

  function calibrateNormalOptical(pal, mode) {
    try {
      ensureAmbientLayers();
      if (localStorage.getItem('app_custom_bg')) return;
      var root = document.documentElement;
      var isNight = (mode === 'night') ? true : (mode === 'day' ? false : root.classList.contains('dark-mode'));
      var gradStr = '';
      var fallbackRgb = isNight ? [16, 28, 32] : [238, 236, 232];

      if (pal && pal[isNight ? 'night' : 'day'] && pal[isNight ? 'night' : 'day']['--aw-bg-gradient']) {
        gradStr = pal[isNight ? 'night' : 'day']['--aw-bg-gradient'];
      } else {
        gradStr = root.style.getPropertyValue('--aw-bg-gradient') || '';
      }
      var stops = extractRgbs(gradStr);
      if (!stops.length && pal) {
        var sw = parseColor(isNight ? pal.swatchNight : pal.swatchDay);
        if (sw) stops = [sw];
      }
      var baseRgb = avgRgb(stops, fallbackRgb);
      var rawL = Math.max(0.002, relLum(baseRgb));
      var cal = {};

      if (!isNight) {
        // LIGHT MODE NORMAL RANGE: Canvas L <= 0.70, Card L in [0.70, 0.77], subtle satin gloss
        var k = rawL > 0.70 ? clamp(Math.pow(0.70 / rawL, 1 / 2.2), 0.85, 1.0) : 1.0;
        var effCanvasL = rawL * Math.pow(k, 2.2);
        var cardL = clamp(effCanvasL + 0.065, 0.70, 0.77);
        var cardHoverL = clamp(cardL - 0.035, 0.65, 0.73);
        var barL = clamp(effCanvasL - 0.04, 0.56, 0.66);
        var modalL = clamp(effCanvasL + 0.02, 0.62, 0.72);
        var fabRgb = tuneToLum(baseRgb, barL);

        cal['--aw-cal-light-bg-filter'] = 'brightness(' + k.toFixed(3) + ') saturate(0.96)';
        cal['--aw-cal-light-card'] = toHex(tuneToLum(baseRgb, cardL));
        cal['--aw-cal-light-card-hover'] = toHex(tuneToLum(baseRgb, cardHoverL));
        cal['--aw-cal-light-bar'] = toHex(fabRgb);
        cal['--aw-cal-light-fab'] = toRgba(fabRgb, 0.90);
        cal['--aw-cal-light-modal'] = toHex(tuneToLum(baseRgb, modalL));
        cal['--aw-cal-gloss-1'] = 'radial-gradient(ellipse at 20% 8%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 56%)';
        cal['--aw-cal-gloss-2'] = 'radial-gradient(circle at 86% 88%, rgba(168, 139, 73, 0.09) 0%, transparent 52%)';
        cal['--aw-cal-gloss-op'] = '0.42';
      } else {
        // DARK MODE NORMAL RANGE: Canvas L ~ 0.018 (rich velvet hue), Card L ~ 0.0125, subtle satin gloss
        var dkTarget = 0.018;
        var dk = rawL > dkTarget
          ? clamp(Math.pow(dkTarget / rawL, 1 / 2.2), 0.62, 0.94)
          : clamp(Math.pow(dkTarget / rawL, 1 / 2.2), 0.90, 1.00);
        var barRgb = tuneToLum(baseRgb, 0.0135);
        var glowRgb = tuneToLum(baseRgb, 0.14);

        cal['--aw-cal-dark-bg-filter'] = 'brightness(' + dk.toFixed(3) + ') saturate(1.10) contrast(1.03)';
        cal['--aw-cal-dark-card'] = toHex(tuneToLum(baseRgb, 0.0125));
        cal['--aw-cal-dark-card-active'] = toHex(tuneToLum(baseRgb, 0.021));
        cal['--aw-cal-dark-bar'] = toHex(barRgb);
        cal['--aw-cal-dark-fab'] = toRgba(barRgb, 0.88);
        cal['--aw-cal-dark-modal'] = toHex(tuneToLum(baseRgb, 0.0155));
        cal['--aw-cal-gloss-1'] = 'radial-gradient(ellipse at 22% 8%, ' + toRgba(glowRgb, 0.22) + ' 0%, transparent 58%)';
        cal['--aw-cal-gloss-2'] = 'radial-gradient(circle at 86% 86%, rgba(214, 186, 114, 0.09) 0%, transparent 54%)';
        cal['--aw-cal-gloss-op'] = '0.40';
      }

      Object.keys(cal).forEach(function (key) {
        root.style.setProperty(key, cal[key]);
      });

      persistCalSnap(cal);
      setTimeout(function () { persistCalSnap(cal); }, 0);
    } catch (e) {}
  }

  var prevContrast = window.awApplySmartContrast;
  if (typeof prevContrast === 'function' && !prevContrast.__awNormalV822Wrapped) {
    window.awApplySmartContrast = function (pal, mode) {
      var res = prevContrast.apply(this, arguments);
      calibrateNormalOptical(pal, mode);
      return res;
    };
    window.awApplySmartContrast.__awNormalV822Wrapped = true;
  }

  function bootNormal() {
    ensureAmbientLayers();
    if (typeof window.awApplyModernPaletteNow === 'function') {
      try { window.awApplyModernPaletteNow(); } catch (e) {}
    } else {
      calibrateNormalOptical(null, document.documentElement.classList.contains('dark-mode') ? 'night' : 'day');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(bootNormal, 0); });
  } else {
    bootNormal();
  }
})();
/* === AW_NORMAL_OPTICAL_V822_END === */

/* === AW_ABOUT_SHARE_V825_START === */
(function () {
  'use strict';
  if (window.__AW_ABOUT_SHARE_V825__) return;
  window.__AW_ABOUT_SHARE_V825__ = true;

  // Play Store .aab upload hone ke baad sirf PLAY_STORE_URL mein link paste kar dein
  var GITHUB_APP_URL = 'https://tinyurl.com/awraadalaviya';
  var PLAY_STORE_URL = '';
  var liveCiBuild = '';

  /* -----------------------------------------------------------------------
     1. CONDITIONAL MAIN SCREEN TAJWEED CARD (Visible ONLY when Tajweed ON)
     ----------------------------------------------------------------------- */
  function isTajweedEnabledNow() {
    try {
      var prefOff = localStorage.getItem('app_tajweed_colors') === 'false';
      var clsOff = document.documentElement.classList.contains('tajweed-colors-off') ||
        (document.body && document.body.classList.contains('tajweed-colors-off'));
      return !prefOff && !clsOff;
    } catch (e) {
      return !document.documentElement.classList.contains('tajweed-colors-off');
    }
  }

  function syncMainTajweedCard() {
    var card = document.getElementById('mainTajweedNavCard') ||
      document.querySelector('#main-menu a.nav-card[href*="Tajweed_Explanation.html"]');
    if (!card) return;
    var show = isTajweedEnabledNow();
    card.hidden = !show;
    card.setAttribute('aria-hidden', show ? 'false' : 'true');
    if (show) {
      card.style.removeProperty('display');
    } else {
      card.style.setProperty('display', 'none', 'important');
    }
  }

  function initTajweedCardWatcher() {
    syncMainTajweedCard();
    setTimeout(syncMainTajweedCard, 120);
    setTimeout(syncMainTajweedCard, 600);

    document.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'tajweedToggleCheckbox') {
        setTimeout(syncMainTajweedCard, 0);
      }
    });
    window.addEventListener('storage', function (e) {
      if (!e || !e.key || e.key === 'app_tajweed_colors' || e.key === 'app_custom_bg') {
        syncMainTajweedCard();
      }
    });

    if (typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(syncMainTajweedCard);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      if (document.body) {
        obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
    }
  }

  /* -----------------------------------------------------------------------
     2. AUTO-UPDATING ABOUT APP & SHARE APP MODALS (Reads AWRAAD_AUTO_ABOUT)
     ----------------------------------------------------------------------- */
  function getManifest() {
    var d = window.AWRAAD_AUTO_ABOUT;
    if (d && typeof d === 'object' && Array.isArray(d.features)) return d;
    return {
      version: 'v8.25',
      revision: 0,
      updatedAt: '',
      stats: { themes: 98, pages: 24, languages: 5, features: 0 },
      features: [],
      recentUpdates: []
    };
  }

  function probeLiveBuildNumber() {
    try {
      var meta = document.querySelector('meta[name="awraad-build"]');
      if (meta && meta.content) {
        liveCiBuild = String(meta.content).trim();
      }
      if (typeof fetch === 'function' && /^https?:/i.test(window.location.protocol)) {
        fetch('./version.json?t=' + Date.now(), { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) {
            if (!j) return;
            var b = j.build || j.buildNumber || j.version || '';
            if (b) {
              liveCiBuild = String(b).trim();
              var m = document.getElementById('awAboutAppModal');
              if (m && m.classList.contains('show')) renderAboutModal();
            }
          })
          .catch(function () {});
      }
    } catch (e) {}
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatVersionLabel(m) {
    var v = m.version || 'v8.25';
    if (liveCiBuild) return v + ' • Build #' + liveCiBuild;
    if (m.revision) return v + ' (r' + m.revision + ')';
    return v;
  }

  function notify(msg) {
    if (typeof window.showToast === 'function') {
      try { window.showToast(msg); return; } catch (e) {}
    }
    var t = document.getElementById('awraadThemeToast') || document.getElementById('uxToast');
    if (t) {
      t.textContent = msg;
      t.classList.add('show');
      setTimeout(function () { t.classList.remove('show'); }, 2200);
    }
  }

  function closeDrawerIfOpen() {
    var closeBtn = document.getElementById('closeDrawerBtn');
    var drawer = document.getElementById('awraadSideDrawer');
    if (drawer && (drawer.classList.contains('open') || drawer.classList.contains('show'))) {
      if (closeBtn) {
        try { closeBtn.click(); } catch (e) {}
      } else {
        drawer.classList.remove('open', 'show');
        var bd = document.getElementById('awraadDrawerBackdrop');
        if (bd) bd.classList.remove('open', 'show');
      }
    }
  }

  function copyText(str, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(function () {
        notify(okMsg || 'Link copied!');
      }).catch(function () { fallbackCopy(str, okMsg); });
    } else {
      fallbackCopy(str, okMsg);
    }
  }

  function fallbackCopy(str, okMsg) {
    try {
      var ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      notify(okMsg || 'Link copied!');
    } catch (e) {
      notify('Copy failed');
    }
  }

  function buildShareMessage() {
    var m = getManifest();
    var lines = [
      'Awraad e Alaviya Nooriya (' + formatVersionLabel(m) + ')',
      'Dalail-ul-Khairat, Bashair-ul-Khairat, Usboo-e-Shareef, Shajara-e-Shareef, Qaseeda, Tajweed Color Guide, Prayer Times & Tasbeeh Counter.'
    ];
    if (PLAY_STORE_URL) lines.push('Google Play Store: ' + PLAY_STORE_URL);
    lines.push('GitHub / Web & APK Link: ' + GITHUB_APP_URL);
    return lines.join('\n\n');
  }

  function triggerNativeShare(title, text, url) {
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () {});
    } else {
      copyText(text + (url && text.indexOf(url) === -1 ? '\n' + url : ''), 'Share message copied to clipboard!');
    }
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('show');
    m.setAttribute('aria-hidden', 'true');
  }

  function renderAboutModal() {
    var m = getManifest();
    var wrap = document.getElementById('awAboutAppModal');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'awAboutAppModal';
      wrap.className = 'ux-modal print-none';
      wrap.setAttribute('aria-hidden', 'true');
      document.body.appendChild(wrap);
    }

    var featHtml = (m.features || []).map(function (f, i) {
      return '<div class="aw-about-feat-card">' +
        '<span class="aw-about-feat-num">' + (i + 1) + '</span>' +
        '<div><div class="aw-about-feat-title">' + esc(f.title) + '</div>' +
        '<div class="aw-about-feat-desc">' + esc(f.desc) + '</div></div>' +
      '</div>';
    }).join('');

    var recentHtml = '';
    if (Array.isArray(m.recentUpdates) && m.recentUpdates.length) {
      recentHtml =
        '<div class="aw-about-sec-label">Recent Updates (Auto-Synced)</div>' +
        '<div class="aw-about-changelog">' +
          m.recentUpdates.map(function (line) {
            return '<div class="aw-about-changelog-item"><span class="aw-about-changelog-dot">•</span><span>' + esc(line) + '</span></div>';
          }).join('') +
        '</div>';
    }

    var st = m.stats || {};
    var statsBadge = (st.themes ? st.themes + ' Themes' : '') +
      (st.languages ? (st.themes ? ' • ' : '') + st.languages + ' Languages' : '');

    wrap.innerHTML =
      '<div class="ux-modal-card" role="dialog" aria-modal="true" aria-label="About App">' +
        '<div class="ux-modal-header">' +
          '<span>About App &amp; Features</span>' +
          '<button type="button" class="ux-modal-close-btn" data-aw-close="awAboutAppModal" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="ux-modal-body">' +
          '<div class="aw-about-hero aw-about-hero-banner-v865">' +
            '<div class="aw-about-banner-wrap" dir="ltr">' +
              '<img class="aw-about-banner-img aw-about-banner-dark" src="./assets/drawer-banner-dark.webp?v=856" alt="Awraad-e-Alaviya-Nooriya" loading="eager" decoding="async">' +
              '<img class="aw-about-banner-img aw-about-banner-light" src="./assets/drawer-banner-light.webp?v=856" alt="Awraad-e-Alaviya-Nooriya" loading="eager" decoding="async">' +
            '</div>' +
            '<div class="aw-about-meta-row">' +
              '<span class="aw-about-badge">' + esc(formatVersionLabel(m)) + '</span>' +
              (m.updatedAt ? '<span class="aw-about-badge">Updated ' + esc(m.updatedAt) + '</span>' : '') +
              (statsBadge ? '<span class="aw-about-badge">' + esc(statsBadge) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="aw-about-sec-label">Complete Features &amp; Details (' + (m.features ? m.features.length : 0) + ')</div>' +
          '<div class="aw-about-feat-list">' + featHtml + '</div>' +
          recentHtml +
          '<div class="aw-about-sec-label">Links &amp; Resources</div>' +
          '<div class="aw-about-footer-links">' +
            '<button type="button" class="aw-share-btn primary" id="awAboutToShareBtn">Share App</button>' +
            '<a class="aw-share-btn" href="' + GITHUB_APP_URL + '" target="_blank" rel="noopener">GitHub / Web Link</a>' +
            '<a class="aw-share-btn" href="./privacy.html">Privacy Policy</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderShareModal() {
    var m = getManifest();
    var wrap = document.getElementById('awShareAppModal');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'awShareAppModal';
      wrap.className = 'ux-modal print-none';
      wrap.setAttribute('aria-hidden', 'true');
      document.body.appendChild(wrap);
    }

    var psSection = PLAY_STORE_URL
      ? '<div class="aw-share-card">' +
          '<div class="aw-share-card-head">' +
            '<span class="aw-share-card-title">Google Play Store</span>' +
            '<span class="aw-about-badge">Official App</span>' +
          '</div>' +
          '<div class="aw-share-url-box">' + esc(PLAY_STORE_URL) + '</div>' +
          '<div class="aw-share-btn-row">' +
            '<a class="aw-share-btn primary" href="' + esc(PLAY_STORE_URL) + '" target="_blank" rel="noopener">Open Play Store</a>' +
            '<button type="button" class="aw-share-btn" id="awCopyPlayBtn">Copy Link</button>' +
          '</div>' +
        '</div>'
      : '<div class="aw-share-card">' +
          '<div class="aw-share-card-head">' +
            '<span class="aw-share-card-title">Google Play Store</span>' +
            '<span class="aw-about-badge">Coming Soon</span>' +
          '</div>' +
          '<div class="aw-about-feat-desc" dir="auto">' + ((typeof window.awT === 'function') ? window.awT('Play Store par .aab publish hone ke baad official Google Play Store link yahan add kar diya jayega.') : 'Play Store par .aab publish hone ke baad official Google Play Store link yahan add kar diya jayega.') + '</div>' +
        '</div>';

    wrap.innerHTML =
      '<div class="ux-modal-card" role="dialog" aria-modal="true" aria-label="Share App">' +
        '<div class="ux-modal-header">' +
          '<span>Share App</span>' +
          '<button type="button" class="ux-modal-close-btn" data-aw-close="awShareAppModal" aria-label="Close">&times;</button>' +
        '</div>' +
        '<div class="ux-modal-body">' +
          '<div class="aw-share-card">' +
            '<div class="aw-share-card-head">' +
              '<span class="aw-share-card-title">GitHub / Direct App Link</span>' +
              '<span class="aw-about-badge">' + esc(formatVersionLabel(m)) + '</span>' +
            '</div>' +
            '<div class="aw-about-feat-desc" dir="auto">' + ((typeof window.awT === 'function') ? window.awT('Doston aur ahbaab ke saath Awraad e Alaviya Nooriya share karein (Web App & Android APK):') : 'Doston aur ahbaab ke saath Awraad e Alaviya Nooriya share karein (Web App &amp; Android APK):').replace(/&/g, '&amp;') + '</div>' +
            '<div class="aw-share-url-box">' + esc(GITHUB_APP_URL) + '</div>' +
            '<div class="aw-share-btn-row">' +
              '<button type="button" class="aw-share-btn primary" id="awNativeShareBtn">Share Now</button>' +
              '<button type="button" class="aw-share-btn" id="awCopyGithubBtn">Copy Link</button>' +
              '<a class="aw-share-btn" href="' + esc(GITHUB_APP_URL) + '" target="_blank" rel="noopener">Open Link</a>' +
            '</div>' +
          '</div>' +
          psSection +
        '</div>' +
      '</div>';
  }

  function openModal(id) {
    closeDrawerIfOpen();
    closeModal(id === 'awAboutAppModal' ? 'awShareAppModal' : 'awAboutAppModal');
    if (id === 'awAboutAppModal') renderAboutModal();
    else renderShareModal();
    var m = document.getElementById(id);
    if (!m) return;
    m.classList.add('show');
    m.setAttribute('aria-hidden', 'false');
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    if (t.closest('#openAboutAppBtn')) {
      e.preventDefault();
      openModal('awAboutAppModal');
      return;
    }
    if (t.closest('#openShareAppBtn') || t.closest('#awAboutToShareBtn')) {
      e.preventDefault();
      openModal('awShareAppModal');
      return;
    }
    var closeBtn = t.closest('[data-aw-close]');
    if (closeBtn) {
      e.preventDefault();
      closeModal(closeBtn.getAttribute('data-aw-close'));
      return;
    }
    if (t.id === 'awAboutAppModal' || t.id === 'awShareAppModal') {
      closeModal(t.id);
      return;
    }
    if (t.closest('#awNativeShareBtn')) {
      e.preventDefault();
      triggerNativeShare('Awraad e Alaviya Nooriya', buildShareMessage(), PLAY_STORE_URL || GITHUB_APP_URL);
      return;
    }
    if (t.closest('#awCopyGithubBtn')) {
      e.preventDefault();
      copyText(GITHUB_APP_URL, 'GitHub link copied!');
      return;
    }
    if (t.closest('#awCopyPlayBtn') && PLAY_STORE_URL) {
      e.preventDefault();
      copyText(PLAY_STORE_URL, 'Play Store link copied!');
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal('awAboutAppModal');
      closeModal('awShareAppModal');
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTajweedCardWatcher();
      probeLiveBuildNumber();
    });
  } else {
    initTajweedCardWatcher();
    probeLiveBuildNumber();
  }
})();
/* === AW_ABOUT_SHARE_V825_END === */

/* === AW_NAVBAR_IMG_EXACT_V832_START === */
(function () {
  'use strict';
  if (window.__AW_NAVBAR_IMG_EXACT_V832__) return;
  window.__AW_NAVBAR_IMG_EXACT_V832__ = true;

  function mountExactProtoNavbar() {
    var nav = document.getElementById('injected-app-navbar');
    if (!nav) return false;

    nav.classList.remove('aw-nav-v843');
    nav.classList.add('aw-nav-img-exact-v832');

    var oldStage = nav.querySelector('#awNavStageV843');
    if (oldStage && oldStage.parentNode) oldStage.parentNode.removeChild(oldStage);

    var stage = nav.querySelector('#awNavProtoStage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'awNavProtoStage';
      stage.className = 'aw-nav-proto-stage';
      stage.setAttribute('dir', 'ltr');
      stage.innerHTML =
        '<img class="aw-proto-banner aw-proto-banner-dark" src="./assets/navbar-banner-dark.webp?v=856" alt="Awraad e Alaviya Nooriya" loading="eager" decoding="sync">' +
        '<img class="aw-proto-banner aw-proto-banner-light" src="./assets/navbar-banner-light.webp?v=856" alt="Awraad e Alaviya Nooriya" loading="eager" decoding="sync">' +
        '<img class="aw-proto-madina aw-proto-madina-dark" src="./assets/madina-header.webp?v=834" alt="Madina" loading="eager" decoding="sync">' +
        '<img class="aw-proto-madina aw-proto-madina-light" src="./assets/madina-header-light.webp?v=856" alt="Madina" loading="eager" decoding="sync">';
      nav.appendChild(stage);
    }

    var btn = document.getElementById('openDrawerBtn');
    if (btn && btn.parentNode !== stage) {
      btn.classList.remove('aw-nav-menu-btn-v843');
      btn.classList.add('aw-proto-3pin-hit');
      btn.setAttribute('aria-label', 'Open Navigation Menu');
      stage.appendChild(btn);
    }

    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    return true;
  }

  function bootV832() {
    if (mountExactProtoNavbar()) {
      setTimeout(mountExactProtoNavbar, 180);
      return;
    }
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (mountExactProtoNavbar() || tries > 45) clearInterval(iv);
    }, 100);
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function () {
        if (mountExactProtoNavbar()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 5000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV832);
  } else {
    bootV832();
  }
})();
/* === AW_NAVBAR_IMG_EXACT_V832_END === */

/* === AW_ALL_54_IMG_CARDS_V847_START === */
/* Superseded in V8.71 by AW_NASKH_NAVCARDS_AYAH_V871 (Live 02. Naskh Calligraphy Nav Cards) */
(function () {
  'use strict';
  window.__AW_ALL_54_IMG_CARDS_V847__ = true;
})();
/* === AW_ALL_54_IMG_CARDS_V847_END === */

/* === AW_UI_HIERARCHY_V848_START === */
(function () {
  'use strict';
  if (window.__AW_UI_HIERARCHY_V848__) return;
  window.__AW_UI_HIERARCHY_V848__ = true;

  function syncPairedSectionHeadingsV848() {
    var headings = document.querySelectorAll('.section-heading');
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      var next = h.nextElementSibling;
      if (next && next.classList && next.classList.contains('section-heading') && next.classList.contains('urdu-heading')) {
        if (!h.classList.contains('aw-sh-paired-top')) h.classList.add('aw-sh-paired-top');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      syncPairedSectionHeadingsV848();
      setTimeout(syncPairedSectionHeadingsV848, 250);
    });
  } else {
    syncPairedSectionHeadingsV848();
    setTimeout(syncPairedSectionHeadingsV848, 250);
  }
})();
/* === AW_UI_HIERARCHY_V848_END === */

/* === AW_DRAWER_BANNER_V849_START === */
(function () {
  'use strict';
  if (window.__AW_DRAWER_BANNER_V849__) return;
  window.__AW_DRAWER_BANNER_V849__ = true;

  function mountDrawerBannerV849() {
    var top = document.querySelector('#awraadSideDrawer .drawer-header-top');
    if (!top) return false;
    top.classList.add('aw-drawer-banner-ready-v849');

    if (!top.querySelector('.aw-drawer-banner-v849')) {
      var wrap = document.createElement('div');
      wrap.className = 'aw-drawer-banner-v849';
      wrap.setAttribute('dir', 'ltr');
      wrap.innerHTML =
        '<img class="aw-db-img aw-db-dark" src="./assets/drawer-banner-dark.webp?v=856" alt="Awraad-e-Alaviya-Nooriya" loading="eager" decoding="async">' +
        '<img class="aw-db-img aw-db-light" src="./assets/drawer-banner-light.webp?v=856" alt="Awraad-e-Alaviya-Nooriya" loading="eager" decoding="async">';
      var closeBtn = top.querySelector('#closeDrawerBtn');
      if (closeBtn) top.insertBefore(wrap, closeBtn);
      else top.appendChild(wrap);
    }
    return true;
  }

  function bootDrawerBannerV849() {
    if (mountDrawerBannerV849()) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (mountDrawerBannerV849() || tries > 45) clearInterval(iv);
    }, 100);
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var obs = new MutationObserver(function () {
        if (mountDrawerBannerV849()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { obs.disconnect(); }, 5000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootDrawerBannerV849);
  } else {
    bootDrawerBannerV849();
  }
})();
/* === AW_DRAWER_BANNER_V849_END === */

/* === AW_HIERARCHICAL_BACK_V852_START === */
/* V8.52: Hierarchical Sub-Section -> Sub-Menu -> Main Menu Navigation for Dockbar Back & Hardware Back */
(function () {
  'use strict';
  if (window.__AW_HIERARCHICAL_BACK_V852__) return;
  window.__AW_HIERARCHICAL_BACK_V852__ = true;

  var DALAIL_MENU = './index.html#menu-dalail';
  var SHAJARA_MENU = './index.html#menu-shijara';
  var QASEEDA_MENU = './index.html#menu-qaseeda';
  var BASHAIR_MENU = './index.html#menu-bashair';
  var MAIN_MENU = './index.html#main-menu';

  // Exact parent sub-menu for every dedicated reading page across the app
  var PAGE_PARENT_MAP = {
    'daily.html': DALAIL_MENU,
    'dua_iftitah.html': DALAIL_MENU,
    'dua_bada_dalail-ul-khairaat.html': DALAIL_MENU,
    'tareeqa_faatiha.html': DALAIL_MENU,
    'asma_ul_husna.html': DALAIL_MENU,
    'asma_un_nabi.html': DALAIL_MENU,
    'monday_hizb1.html': DALAIL_MENU,
    'tuesday_hizb_locked.html': DALAIL_MENU,
    'wednesday_hizb_locked.html': DALAIL_MENU,
    'thursday_hizb_locked.html': DALAIL_MENU,
    'friday_hizb_locked.html': DALAIL_MENU,
    'saturday_hizb_locked.html': DALAIL_MENU,
    'sunday_hizb_locked.html': DALAIL_MENU,
    'monday_hizb8.html': DALAIL_MENU,
    'dua_yuqrau_aqeeb_alaviyya.html': DALAIL_MENU,
    'qaseeda_e_burda.html': QASEEDA_MENU,
    'qaseeda_e_ghousia.html': QASEEDA_MENU,
    'tajweed_explanation.html': MAIN_MENU,
    'malfoozaat_e_bahrul_irfan.html': MAIN_MENU,
    'privacy.html': MAIN_MENU
  };

  var SECTION_SELECTOR = '.hizb-section, .index-section, .shijra-section, .day-section, .usboo-section';
  var MENU_GRID_SELECTOR = '.index-nav-grid, .shijra-grid, .bashair-default-grid';
  var enteredSubFromPageMenu = false;

  function getCurrentFileName() {
    var p = (window.location.pathname || '').split('/').pop() || '';
    return p.toLowerCase() || 'index.html';
  }

  function isIndexPage() {
    var f = getCurrentFileName();
    return Boolean(document.getElementById('main-menu')) || f === '' || f === 'index.html';
  }

  function isOnMainMenuNow() {
    var mm = document.getElementById('main-menu');
    if (!mm) return false;
    var cs = window.getComputedStyle(mm);
    return Boolean(cs && cs.display !== 'none' && cs.visibility !== 'hidden');
  }

  function getActiveSectionEl() {
    var secs = document.querySelectorAll(SECTION_SELECTOR);
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].classList.contains('active')) return secs[i];
    }
    var h = (window.location.hash || '').replace(/^#/, '');
    if (h) {
      var byId = document.getElementById(h);
      if (byId && byId.matches && byId.matches(SECTION_SELECTOR)) return byId;
    }
    return null;
  }

  function findInPageMenuSection() {
    var grids = document.querySelectorAll(MENU_GRID_SELECTOR);
    for (var i = 0; i < grids.length; i++) {
      var sec = grids[i].closest(SECTION_SELECTOR);
      if (sec) return sec;
    }
    var byId = document.getElementById('index-menu') || document.getElementById('default-view');
    if (byId) return byId;
    return null;
  }

  function flushProgressSafe() {
    try {
      if (typeof window.awraadFlushReadingProgress === 'function') {
        window.awraadFlushReadingProgress();
      }
    } catch (e) {}
  }

  function switchInPageSection(targetSec) {
    if (!targetSec) return false;
    var targetHash = targetSec.id ? ('#' + targetSec.id) : '';
    try {
      history.replaceState(null, '', window.location.pathname + targetHash);
    } catch (e) {}

    if (typeof window.showActiveSection === 'function') {
      try { window.showActiveSection(); } catch (e) {}
    }

    // Guarantee target section is active even if page doesn't rely on showActiveSection
    var secs = document.querySelectorAll(SECTION_SELECTOR);
    if (secs.length > 1) {
      for (var i = 0; i < secs.length; i++) {
        secs[i].classList.toggle('active', secs[i] === targetSec);
      }
    }

    try { window.scrollTo(0, 0); } catch (e) {}
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    return true;
  }

  function recordOriginSection(secId) {
    try {
      if (secId) sessionStorage.setItem('aw_last_index_section', secId);
    } catch (e) {}
  }

  function getLastIndexSection() {
    try {
      return (sessionStorage.getItem('aw_last_index_section') || '').toLowerCase();
    } catch (e) {
      return '';
    }
  }

  // Track which menu section the user clicked from (distinguishes Main Menu vs Sub-Menu entry)
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    if (isIndexPage()) {
      var activeSec = getActiveSectionEl();
      if (activeSec && activeSec.id) recordOriginSection(activeSec.id);
    } else {
      var menuSec = findInPageMenuSection();
      if (menuSec && menuSec.contains(link)) {
        var href = (link.getAttribute('href') || '').trim();
        if (href.charAt(0) === '#') enteredSubFromPageMenu = true;
      }
    }
  }, true);

  function hasAnyOpenOverlay() {
    return Boolean(document.querySelector(
      '#awraadSideDrawer.open, #awraadShortcutRail.open, #settingsModal.show, #prayerTimesModal.show, #eventsModal.show, #bookmarksModal.show, #quickSearchModal.show, #tasbeehModal.show, .ux-modal.show, .aw-dock-popup.open'
    ));
  }

  function navigateToParentSubMenu() {
    flushProgressSafe();

    // A. Inside index.html -> nested sub-section (#dalail-intro -> #menu-dalail), otherwise -> #main-menu
    if (isIndexPage()) {
      var activeIdx = getActiveSectionEl();
      var activeId = activeIdx ? (activeIdx.id || '').toLowerCase() : (window.location.hash || '').replace(/^#/, '').toLowerCase();
      var targetId = (activeId === 'dalail-intro') ? 'menu-dalail' : 'main-menu';
      var targetEl = document.getElementById(targetId) || document.getElementById('main-menu');
      if (targetEl) {
        switchInPageSection(targetEl);
        return true;
      }
      window.location.hash = '#' + targetId;
      return true;
    }

    var file = getCurrentFileName();
    var hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();

    // B. Usboo_e_Shareef.html: Day reading sub-section -> 7-day sub-menu -> Main Menu
    if (file === 'usboo_e_shareef.html') {
      var usbooMenu = findInPageMenuSection();
      var activeUsboo = getActiveSectionEl();
      var inDaySub = Boolean(
        (hash && hash.indexOf('day-') === 0) ||
        (usbooMenu && activeUsboo && activeUsboo !== usbooMenu)
      );
      if (inDaySub && usbooMenu) {
        enteredSubFromPageMenu = false;
        switchInPageSection(usbooMenu);
        return true;
      }
      window.location.replace(MAIN_MENU);
      return true;
    }

    // C. Shajara_e_Alaviyya.html: Reading sub-section -> Shajara sub-menu (#index-menu or index.html#menu-shijara) -> Main Menu
    if (file === 'shajara_e_alaviyya.html') {
      var shajaraMenu = findInPageMenuSection();
      var activeShaj = getActiveSectionEl();
      var onShajMenu = Boolean(
        (shajaraMenu && activeShaj === shajaraMenu) ||
        (!hash && shajaraMenu && shajaraMenu.classList.contains('active')) ||
        hash === 'index-menu'
      );
      if (onShajMenu) {
        window.location.replace(MAIN_MENU);
        return true;
      }
      if (enteredSubFromPageMenu && shajaraMenu) {
        enteredSubFromPageMenu = false;
        switchInPageSection(shajaraMenu);
        return true;
      }
      window.location.replace(SHAJARA_MENU);
      return true;
    }

    // D. Bashair_ul_Khairaat.html: Respect entry source (#default-view, #menu-bashair, or #main-menu)
    if (file === 'bashair_ul_khairaat.html') {
      var bashMenu = findInPageMenuSection();
      var activeBash = getActiveSectionEl();
      var onBashMenu = Boolean(bashMenu && activeBash === bashMenu);
      if (!onBashMenu && enteredSubFromPageMenu && bashMenu) {
        enteredSubFromPageMenu = false;
        switchInPageSection(bashMenu);
        return true;
      }
      var lastIdx = getLastIndexSection();
      var ref = (document.referrer || '').toLowerCase();
      if (lastIdx === 'menu-bashair' || ref.indexOf('#menu-bashair') !== -1) {
        window.location.replace(BASHAIR_MENU);
        return true;
      }
      window.location.replace(MAIN_MENU);
      return true;
    }

    // E. Any other page with an internal sub-menu grid (future-proof guard)
    var genericMenu = findInPageMenuSection();
    var genericActive = getActiveSectionEl();
    if (genericMenu && genericActive && genericActive !== genericMenu) {
      enteredSubFromPageMenu = false;
      switchInPageSection(genericMenu);
      return true;
    }

    // F. Exact parent sub-menu map (all 15 Dalail pages, 2 Qaseeda pages, Tajweed, Malfoozat, etc.)
    if (Object.prototype.hasOwnProperty.call(PAGE_PARENT_MAP, file)) {
      window.location.replace(PAGE_PARENT_MAP[file]);
      return true;
    }

    // G. Fallback to page's own .back-to-sub-index link or Main Menu
    var parentLink = document.querySelector('.back-to-sub-index a[href]');
    var parentHref = parentLink ? (parentLink.getAttribute('href') || '').trim() : '';
    window.location.replace(parentHref || MAIN_MENU);
    return true;
  }

  window.awraadNavigateParentBack = navigateToParentSubMenu;

  // 1. Intercept Dockbar Back button in capture phase (keeps overlay close & Main Menu Exit untouched)
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#awDockBackExitBtn') : null;
    if (!btn) return;
    if (hasAnyOpenOverlay()) return;
    if (isOnMainMenuNow()) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    navigateToParentSubMenu();
  }, true);

  // 2. Wrap Android Hardware Back (awraadHandleNativeBack) so hardware Back also returns to parent sub-menu
  function patchNativeBackWrapper() {
    var orig = window.awraadHandleNativeBack;
    if (typeof orig !== 'function' || orig.__awHierBackV852) return;

    var wrapped = function () {
      try {
        // Keep drawer/modal/shortcut-rail/dock-Tasbeeh close untouched
        if (hasAnyOpenOverlay()) return orig.apply(this, arguments);

        // Keep Main Menu double-tap Exit toast untouched
        if (isOnMainMenuNow()) return orig.apply(this, arguments);

        // Keep active Tasbeeh session warning guard untouched
        var tasbeehLive = (typeof window.isTasbeehSessionLive === 'function')
          ? window.isTasbeehSessionLive()
          : Boolean(window.tasbeehSessionActive);
        if (tasbeehLive) return orig.apply(this, arguments);

        // Inside any sub-section or sub-menu -> step back cleanly to parent sub-menu
        navigateToParentSubMenu();
        return 'HANDLED';
      } catch (err) {
        return orig.apply(this, arguments);
      }
    };
    wrapped.__awHierBackV852 = true;
    window.awraadHandleNativeBack = wrapped;
  }

  patchNativeBackWrapper();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', patchNativeBackWrapper);
  }
  setTimeout(patchNativeBackWrapper, 250);
  setTimeout(patchNativeBackWrapper, 900);
})();
/* === AW_HIERARCHICAL_BACK_V852_END === */

/* === AW_APK_UPDATER_V854_START === */
/* V8.57: Play-Policy-Safe & SDK-Aware Direct APK Update Notifier (Direct APK Only, Auto-Hidden in Play Store .aab & PWA) */
(function () {
  'use strict';
  if (window.__AW_APK_UPDATER_V854__) return;
  window.__AW_APK_UPDATER_V854__ = true;

  var VERSION_URL = 'https://hashmisyedsalahuddin-hash.github.io/awraad-app/version.json';
  var DEFAULT_APK_URL = 'https://github.com/hashmisyedsalahuddin-hash/awraad-app/releases/latest/download/Awraad-e-Alaviya-Nooriya.apk';
  var CHECK_KEY = 'aw_apk_upd_last_chk_v2';
  var DISMISS_KEY = 'aw_apk_upd_dismiss_sig_v2';
  var CACHE_KEY = 'aw_apk_upd_remote_v2';
  var CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

  var COPY = {
    en:    { title: 'New App Update Available', sub: 'Latest version ready to install', btn: 'Update' },
    roman: { title: 'Naya App Update Maujood Hai', sub: 'Naya version install karne ke liye tayyar hai', btn: 'Update Karein' },
    ur:    { title: 'نیا ایپ اپ ڈیٹ دستیاب ہے', sub: 'نیا ورژن انسٹال کرنے کے لیے تیار ہے', btn: 'اپ ڈیٹ کریں' },
    ml:    { title: 'പുതിയ ആപ്പ് അപ്ഡേറ്റ് ലഭ്യമാണ്', sub: 'ഏറ്റവും പുതിയ പതിപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാൻ തയ്യാറാണ്', btn: 'അപ്ഡേറ്റ്' },
    hi:    { title: 'नया ऐप अपडेट उपलब्ध है', sub: 'नया वर्ज़न इंस्टॉल करने के लिए तैयार है', btn: 'अपडेट करें' }
  };

  function isPlayStoreBuild() {
    try {
      if (window.AWRAAD_CHANNEL === 'play') return true;
      if (/AwraadChannel\/play\b/i.test(navigator.userAgent || '')) return true;
      var meta = document.querySelector('meta[name="awraad-channel"]');
      if (meta && String(meta.getAttribute('content') || '').toLowerCase() === 'play') return true;
    } catch (e) {}
    return false;
  }

  function isNativeAndroidApk() {
    if (isPlayStoreBuild()) return false;
    try {
      if (/AwraadChannel\/direct\b/i.test(navigator.userAgent || '')) return true;
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
        return true;
      }
      if (/AwraadNativeSplashV1/i.test(navigator.userAgent || '')) return true;
      if (window.Capacitor && window.Capacitor.Plugins && (window.Capacitor.Plugins.AwraadExit || window.Capacitor.Plugins.AwraadWidget)) {
        return true;
      }
    } catch (e) {}
    return false;
  }

  function getInstalledNativeInfo() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    var bm = ua.match(/AwraadNativeBuild\/(\d+)/i);
    var sm = ua.match(/AwraadNativeSdk\/(\d+)/i);
    return {
      nativeBuild: bm ? Number(bm[1]) : 0,
      nativeSdk: sm ? Number(sm[1]) : 0,
      isLocalBundle: (typeof location !== 'undefined' && (location.hostname === 'localhost' || location.protocol === 'capacitor:' || location.protocol === 'file:'))
    };
  }

  function getActiveLang() {
    try {
      var l = localStorage.getItem('awraad_app_lang');
      if (l && COPY[l]) return l;
    } catch (e) {}
    return 'en';
  }

  function getLocalRevision() {
    try {
      if (window.AWRAAD_AUTO_ABOUT && Number(window.AWRAAD_AUTO_ABOUT.revision) > 0) {
        return Number(window.AWRAAD_AUTO_ABOUT.revision);
      }
    } catch (e) {}
    return 0;
  }

  function needsApkUpdate(info) {
    if (!info) return false;
    var nat = getInstalledNativeInfo();
    var remoteSdk = Number(info.androidSdk || 0);
    var minNativeBuild = Number(info.minNativeBuild || 0);
    var remoteRev = Number(info.revision || 0);
    var localRev = getLocalRevision();

    // 1. Future Android Target SDK bump (e.g. API 35 -> 36/37)
    if (nat.nativeSdk > 0 && remoteSdk > nat.nativeSdk) return true;
    // 2. Explicit native Java/plugin update milestone
    if (nat.nativeBuild > 0 && minNativeBuild > 0 && minNativeBuild > nat.nativeBuild) return true;
    // 3. Offline/bundled Direct APK fallback where local bundle is older than latest web release
    if (nat.isLocalBundle && localRev > 0 && remoteRev > localRev) return true;
    // 4. Legacy pre-v8.57 Direct APK without UA markers: only prompt if local revision lags remote
    if (!nat.nativeBuild && !nat.nativeSdk && localRev > 0 && remoteRev > localRev) return true;
    return false;
  }

  function getUpdateSig(info) {
    return [Number(info.androidSdk || 0), Number(info.minNativeBuild || 0), Number(info.revision || 0)].join(':');
  }

  function renderUpdateBanner(info) {
    if (isPlayStoreBuild() || !needsApkUpdate(info)) return;
    var sig = getUpdateSig(info);
    try {
      if (localStorage.getItem(DISMISS_KEY) === sig) return;
    } catch (e) {}

    var mainMenu = document.getElementById('main-menu');
    if (!mainMenu) return;

    var existing = document.getElementById('awApkUpdateBanner');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    var lang = getActiveLang();
    var c = COPY[lang] || COPY.en;
    var verTag = info.version ? (' (' + info.version + ')') : '';
    var dlUrl = (info.apkUrl && /^https:\/\//.test(info.apkUrl)) ? info.apkUrl : DEFAULT_APK_URL;

    var banner = document.createElement('div');
    banner.id = 'awApkUpdateBanner';
    banner.className = 'aw-apk-update-banner print-none no-smart-break';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', c.title);

    var infoBox = document.createElement('div');
    infoBox.className = 'aw-upd-info';
    infoBox.setAttribute('dir', lang === 'ur' ? 'rtl' : 'auto');

    var tEl = document.createElement('div');
    tEl.className = 'aw-upd-title';
    tEl.textContent = c.title + verTag;

    var sEl = document.createElement('div');
    sEl.className = 'aw-upd-sub';
    sEl.textContent = c.sub;

    infoBox.appendChild(tEl);
    infoBox.appendChild(sEl);

    var actBox = document.createElement('div');
    actBox.className = 'aw-upd-actions';

    var btn = document.createElement('a');
    btn.className = 'aw-upd-btn';
    btn.href = dlUrl;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.textContent = c.btn;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'aw-upd-close';
    closeBtn.setAttribute('aria-label', 'Dismiss');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', function () {
      try { localStorage.setItem(DISMISS_KEY, sig); } catch (e) {}
      if (banner.parentNode) banner.parentNode.removeChild(banner);
    });

    actBox.appendChild(btn);
    actBox.appendChild(closeBtn);
    banner.appendChild(infoBox);
    banner.appendChild(actBox);

    var grid = mainMenu.querySelector('.index-nav-grid');
    if (grid && grid.parentNode) grid.parentNode.insertBefore(banner, grid);
    else mainMenu.insertBefore(banner, mainMenu.firstChild);
  }

  function checkForApkUpdate() {
    if (!isNativeAndroidApk()) return;
    if (!document.getElementById('main-menu')) return;

    var now = Date.now();
    var lastCheck = 0;
    try {
      lastCheck = Number(localStorage.getItem(CHECK_KEY) || 0);
      var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached) renderUpdateBanner(cached);
    } catch (e) {}

    if (now - lastCheck < CHECK_INTERVAL_MS) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (typeof fetch !== 'function') return;

    try { localStorage.setItem(CHECK_KEY, String(now)); } catch (e) {}

    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 5000) : null;

    fetch(VERSION_URL + '?d=' + Math.floor(now / 86400000), {
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        if (!data) return;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
        renderUpdateBanner(data);
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
      });
  }

  function bootApkUpdater() {
    if (isPlayStoreBuild()) return;
    setTimeout(checkForApkUpdate, 3500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootApkUpdater);
  } else {
    bootApkUpdater();
  }
})();
/* === AW_APK_UPDATER_V854_END === */

/* === AW_JALALAH_KHADA_GUARD_V1_START === */
/* Permanent Runtime Safeguard: Ensures Arabic Allah/Lillah/Allahumma always keep Khada Zabar (U+0651 U+0670) */
(function () {
  'use strict';
  if (window.__AW_JALALAH_KHADA_GUARD_V1__) return;
  window.__AW_JALALAH_KHADA_GUARD_V1__ = true;

  var STRIP = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
  var VALID = {
    'الله': 1, 'والله': 1, 'فالله': 1, 'بالله': 1, 'تالله': 1, 'كالله': 1,
    'أبالله': 1, 'ابالله': 1, 'وبالله': 1, 'فبالله': 1, 'وتالله': 1, 'فتالله': 1, 'ءالله': 1, 'آلله': 1,
    'ٱلله': 1, 'وٱلله': 1, 'فٱلله': 1, 'بٱلله': 1, 'تٱلله': 1,
    'لله': 1, 'ولله': 1, 'فلله': 1, 'ألله': 1,
    'اللهم': 1, 'واللهم': 1, 'فاللهم': 1, 'ٱللهم': 1, 'وٱللهم': 1, 'فٱللهم': 1
  };
  var WORD_RE = /([\u0621-\u064A\u0671\u064B-\u065F\u0670\u06D6-\u06ED\u0640]*\u0644[\u064B-\u065F\u0670\u0640]*\u0644[\u064B-\u065F\u0670\u0640]*\u0647[\u0621-\u064A\u0671\u064B-\u065F\u0670\u06D6-\u06ED\u0640]*)/g;
  var L2_RE = /\u0644([\u064B-\u065F\u0670\u0640]*)\u0644([\u064B-\u065F\u0670\u0640]*)\u0647/;

  function fixText(str) {
    if (!str || str.indexOf('\u0644') === -1 || str.indexOf('\u0647') === -1) return str;
    return str.replace(WORD_RE, function (word) {
      if (!VALID[word.replace(STRIP, '')]) return word;
      var m = word.match(L2_RE);
      if (!m || m[2] === '\u0651\u0670') return word;
      return word.replace(L2_RE, '\u0644$1\u0644\u0651\u0670\u0647');
    });
  }

  function sweepDom(root) {
    try {
      var target = root || document.body;
      if (!target || !document.createTreeWalker) return;
      var walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null, false);
      var node;
      while ((node = walker.nextNode())) {
        var p = node.parentNode;
        if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'TEXTAREA')) continue;
        var val = node.nodeValue;
        if (val && val.indexOf('\u0647') !== -1) {
          var next = fixText(val);
          if (next !== val) node.nodeValue = next;
        }
      }
    } catch (e) {}
  }

  window.awEnsureJalalahKhadaZabar = sweepDom;

  function bootSweep() {
    sweepDom(document.body);
    setTimeout(function () { sweepDom(document.body); }, 650);
    setTimeout(function () { sweepDom(document.body); }, 1800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSweep);
  } else {
    bootSweep();
  }
})();
/* === AW_JALALAH_KHADA_GUARD_V1_END === */

/* === AW_EXIT_CONFIRM_V864_START === */
(function () {
  'use strict';
  if (window.__AW_EXIT_CONFIRM_V864__) return;
  window.__AW_EXIT_CONFIRM_V864__ = true;

  function isOnHomeRoot() {
    var mm = document.getElementById('main-menu');
    if (mm) {
      if (mm.classList.contains('active')) return true;
      try {
        var cs = window.getComputedStyle(mm);
        if (cs && cs.display !== 'none' && cs.visibility !== 'hidden') return true;
      } catch (e) {}
      var h = (window.location.hash || '').toLowerCase();
      if (h === '' || h === '#' || h === '#main-menu') return true;
      return false;
    }
    var p = (window.location.pathname || '').toLowerCase();
    var isIdx = (p === '' || p === '/' || p.endsWith('/index.html') || p === 'index.html');
    var hash = (window.location.hash || '').toLowerCase();
    return isIdx && (hash === '' || hash === '#' || hash === '#main-menu');
  }

  function hasOtherOpenOverlay() {
    return Boolean(document.querySelector(
      '#awraadSideDrawer.open, #awraadShortcutRail.open, #awraadShortcutFlyout.open, ' +
      '#settingsModal.show, #prayerTimesModal.show, #eventsModal.show, #bookmarksModal.show, ' +
      '#quickSearchModal.show, #tasbeehModal.show, .ux-modal.show, #awDockAwraadModal.show, ' +
      '.pt-submodal.show, .palette-modal.show, .hijri-stepper-modal.show, ' +
      '#navWarningModal.show, #resetAllConfirmModal.show'
    ));
  }

  function tStr(txt) {
    try {
      if (typeof window.awT === 'function') return window.awT(txt);
    } catch (e) {}
    return txt;
  }

  function executeActualNativeExit() {
    try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AwraadExit &&
          typeof window.Capacitor.Plugins.AwraadExit.exitApp === 'function') {
        window.Capacitor.Plugins.AwraadExit.exitApp();
        return true;
      }
    } catch (e) {}
    try {
      if (window.AwraadNativeBridge && typeof window.AwraadNativeBridge.exitApp === 'function') {
        window.AwraadNativeBridge.exitApp();
        return true;
      }
    } catch (e) {}
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App &&
          typeof window.Capacitor.Plugins.App.exitApp === 'function') {
        window.Capacitor.Plugins.App.exitApp();
        return true;
      }
    } catch (e) {}
    try { window.close(); } catch (e) {}
    try {
      var hEl = document.getElementById('awDockExitHint');
      if (hEl) {
        hEl.textContent = tStr('Exit ke liye naya APK install karein');
        hEl.style.opacity = '1';
        clearTimeout(hEl._t);
        hEl._t = setTimeout(function () { hEl.style.opacity = '0'; }, 2400);
      }
    } catch (e) {}
    return false;
  }

  function ensureExitConfirmModal() {
    var modal = document.getElementById('awExitConfirmModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'awExitConfirmModal';
    modal.className = 'aw-exit-modal-overlay print-none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'awExitModalTitle');
    modal.setAttribute('aria-describedby', 'awExitModalMsg');
    modal.innerHTML =
      '<div class="aw-exit-modal-card" dir="auto">' +
        '<h2 id="awExitModalTitle" class="aw-exit-modal-title" data-i18n-orig="EXIT AWRAAD APP">EXIT AWRAAD APP</h2>' +
        '<p id="awExitModalMsg" class="aw-exit-modal-msg" data-i18n-orig="Are you sure you want to exit?">Are you sure you want to exit?</p>' +
        '<div class="aw-exit-modal-actions">' +
          '<button type="button" id="awExitConfirmYesBtn" class="aw-exit-btn aw-exit-btn-yes" data-i18n-orig="YES">YES</button>' +
          '<button type="button" id="awExitConfirmNoBtn" class="aw-exit-btn aw-exit-btn-no" data-i18n-orig="NO">NO</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeExitConfirmModal();
    });

    var yesBtn = document.getElementById('awExitConfirmYesBtn');
    var noBtn = document.getElementById('awExitConfirmNoBtn');

    if (yesBtn) {
      yesBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeExitConfirmModal();
        setTimeout(executeActualNativeExit, 30);
      });
    }
    if (noBtn) {
      noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeExitConfirmModal();
      });
    }

    return modal;
  }

  function openExitConfirmModal() {
    var modal = ensureExitConfirmModal();
    var titleEl = document.getElementById('awExitModalTitle');
    var msgEl = document.getElementById('awExitModalMsg');
    var yesEl = document.getElementById('awExitConfirmYesBtn');
    var noEl = document.getElementById('awExitConfirmNoBtn');
    if (titleEl) titleEl.textContent = tStr('EXIT AWRAAD APP');
    if (msgEl) msgEl.textContent = tStr('Are you sure you want to exit?');
    if (yesEl) yesEl.textContent = tStr('YES');
    if (noEl) noEl.textContent = tStr('NO');

    var oldToast = document.getElementById('awraadExitToast');
    if (oldToast) oldToast.classList.remove('show');

    modal.classList.add('show');
    if (document.body.classList.contains('aw-tv-dpad-active') && noEl) {
      try { noEl.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function closeExitConfirmModal() {
    var modal = document.getElementById('awExitConfirmModal');
    if (modal) modal.classList.remove('show');
  }

  window.awraadShowExitConfirmModal = openExitConfirmModal;
  window.awraadCloseExitConfirmModal = closeExitConfirmModal;

  // 1. Intercept Bottom Dockbar Exit button on Home screen (capture phase)
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('#awDockBackExitBtn') : null;
    if (!btn) return;
    var modal = document.getElementById('awExitConfirmModal');
    if (modal && modal.classList.contains('show')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      closeExitConfirmModal();
      return;
    }
    if (hasOtherOpenOverlay()) return;
    if (!isOnHomeRoot()) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    openExitConfirmModal();
  }, true);

  // 2. Wrap Android Hardware Back (window.awraadHandleNativeBack) -> show Exit Popup on Home
  function patchNativeBackForExitModal() {
    var orig = window.awraadHandleNativeBack;
    if (typeof orig !== 'function' || orig.__awExitConfirmV864) return;

    var wrapped = function () {
      try {
        var modal = document.getElementById('awExitConfirmModal');
        if (modal && modal.classList.contains('show')) {
          closeExitConfirmModal();
          return 'HANDLED';
        }
        if (!hasOtherOpenOverlay() && isOnHomeRoot()) {
          openExitConfirmModal();
          return 'HANDLED';
        }
      } catch (e) {}
      return orig.apply(this, arguments);
    };
    wrapped.__awExitConfirmV864 = true;
    wrapped.__awHierBackV852 = orig.__awHierBackV852 || false;
    window.awraadHandleNativeBack = wrapped;
  }

  // 3. Intercept PWA / Browser popstate on Home (replaces old double-tap toast with Exit Popup)
  window.addEventListener('popstate', function (e) {
    try {
      var modal = document.getElementById('awExitConfirmModal');
      if (modal && modal.classList.contains('show')) {
        closeExitConfirmModal();
        try { history.pushState({ awraadExitGuard: true }, '', window.location.href); } catch (err) {}
        e.stopImmediatePropagation();
        return;
      }
      if (isOnHomeRoot() && e.state && e.state.awraadExitBase && !hasOtherOpenOverlay()) {
        try { history.pushState({ awraadExitGuard: true }, '', window.location.href); } catch (err) {}
        openExitConfirmModal();
        e.stopImmediatePropagation();
      }
    } catch (err) {}
  }, true);

  // 4. Escape / Backspace key closes Exit Confirmation Modal cleanly
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Backspace') {
      var modal = document.getElementById('awExitConfirmModal');
      if (modal && modal.classList.contains('show')) {
        e.preventDefault();
        e.stopPropagation();
        closeExitConfirmModal();
      }
    }
  }, true);

  // 5. Ensure Side Drawer label always shows "Home" (localized)
  function normalizeDrawerHomeLabel() {
    var labels = document.querySelectorAll('#awraadSideDrawer .drawer-item-label');
    for (var i = 0; i < labels.length; i++) {
      var orig = (labels[i].getAttribute('data-i18n-orig') || labels[i].textContent || '').trim();
      if (/^main\s*menu$/i.test(orig)) {
        labels[i].setAttribute('data-i18n-orig', 'Home');
        labels[i].textContent = tStr('Home');
      }
    }
  }

  function bootV864() {
    normalizeDrawerHomeLabel();
    patchNativeBackForExitModal();
    setTimeout(function () { normalizeDrawerHomeLabel(); patchNativeBackForExitModal(); }, 180);
    setTimeout(function () { normalizeDrawerHomeLabel(); patchNativeBackForExitModal(); }, 650);
    setTimeout(function () { patchNativeBackForExitModal(); }, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV864);
  } else {
    bootV864();
  }
})();
/* === AW_EXIT_CONFIRM_V864_END === */

/* === AW_SUBHEADER_HOME_STRIP_V868_START === */
(function () {
  'use strict';
  if (window.__AW_SUBHEADER_HOME_STRIP_V868__) return;
  window.__AW_SUBHEADER_HOME_STRIP_V868__ = true;

  var HOME_SVG = '<svg viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h4v-6h3v6h4a1 1 0 0 0 1-1V9.5"/></svg>';

  var INDEX_SECTION_CRUMBS = {
    'menu-intro': ['', 'Muqaddima'],
    'menu-shijara': ['', 'Shajara-e-Shareef'],
    'menu-dalail': ['', 'Dalail-ul-Khairat'],
    'dalail-intro': ['Dalail-ul-Khairat', 'Muqaddima'],
    'menu-bashair': ['', 'Bashair-ul-Khairat'],
    'menu-qaseeda': ['', 'Qaseeda']
  };

  var BASHAIR_SECTION_CRUMBS = {
    'bashair-fazael': ['Bashair-ul-Khairat', 'Fazail'],
    'bashair-ehtiyat': ['Bashair-ul-Khairat', 'Ihtiyatein'],
    'bashair-salaat': ['Bashair-ul-Khairat', 'Reading'],
    'default-view': ['', 'Bashair-ul-Khairat']
  };

  var USBOO_SECTION_CRUMBS = {
    'index-menu': ['', 'Usboo-e-Shareef'],
    'day-sunday': ['Usboo-e-Shareef', 'Sunday'],
    'day-monday': ['Usboo-e-Shareef', 'Monday'],
    'day-tuesday': ['Usboo-e-Shareef', 'Tuesday'],
    'day-wednesday': ['Usboo-e-Shareef', 'Wednesday'],
    'day-thursday': ['Usboo-e-Shareef', 'Thursday'],
    'day-friday': ['Usboo-e-Shareef', 'Friday'],
    'day-saturday': ['Usboo-e-Shareef', 'Saturday']
  };

  var SHAJARA_SECTION_CRUMBS = {
    'index-menu': ['', 'Shajara-e-Shareef'],
    'main-intro': ['Shajara', 'Ibtidaee Kalimaat'],
    'fazeelat-tareeqa': ['Shajara', 'Tareeqa & Fazeelat'],
    'qadriya': ['Shajara', 'Silsila-e-Qadriya'],
    'chishtiyya': ['Shajara', 'Silsila-e-Chishtiya'],
    'akbariya': ['Shajara', 'Silsila-e-Akbariya'],
    'asnaad': ['Shajara', 'Asnaad'],
    'har-namaz': ['Shajara', 'Har Namaz ke Baad'],
    'fajr-maghrib': ['Shajara', 'Fajr & Maghrib'],
    'rozana': ['Shajara', 'Rozana Maamoolat'],
    'haftawari': ['Shajara', 'Haftawari Maamoolat'],
    'irshadaat': ['Shajara', 'Irshadaat'],
    'khidmat': ['Shajara', 'Khidmat-e-Sheikh'],
    'salaam': ['Shajara', 'Salaam']
  };

  var FILE_CRUMBS = {
    'qaseeda_e_burda.html': ['Qaseeda', 'Qaseeda-e-Burda'],
    'qaseeda_e_ghousia.html': ['Qaseeda', 'Qaseeda-e-Ghousia'],
    'daily.html': ['Dalail-ul-Khairat', 'Daily Awraad'],
    'dua_iftitah.html': ['Dalail-ul-Khairat', 'Dua-e-Iftitah'],
    'dua_bada_dalail-ul-khairaat.html': ['Dalail-ul-Khairat', 'Dua-e-Ikhtitam'],
    'tareeqa_faatiha.html': ['Dalail-ul-Khairat', 'Tareeqa-e-Faatiha'],
    'asma_ul_husna.html': ['Dalail-ul-Khairat', 'Asma-ul-Husna'],
    'asma_un_nabi.html': ['Dalail-ul-Khairat', 'Asma-un-Nabi'],
    'monday_hizb1.html': ['Dalail-ul-Khairat', 'Hizb 1 (Monday)'],
    'tuesday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 2 (Tuesday)'],
    'wednesday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 3 (Wednesday)'],
    'thursday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 4 (Thursday)'],
    'friday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 5 (Friday)'],
    'saturday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 6 (Saturday)'],
    'sunday_hizb_locked.html': ['Dalail-ul-Khairat', 'Hizb 7 (Sunday)'],
    'monday_hizb8.html': ['Dalail-ul-Khairat', 'Hizb 8 (Monday)'],
    'dua_yuqrau_aqeeb_alaviyya.html': ['Dalail-ul-Khairat', 'Dua Aqeeb-e-Awraad'],
    'tajweed_explanation.html': ['', 'Tajweed Color Guide'],
    'malfoozaat_e_bahrul_irfan.html': ['', 'Malfoozaat-e-Bahrul Irfan'],
    'privacy.html': ['', 'Privacy Policy']
  };

  function tStr(s) {
    try {
      if (typeof window.awT === 'function') return window.awT(s);
    } catch (e) {}
    return s;
  }

  function getFileName() {
    var p = (window.location.pathname || '').split('/').pop() || '';
    return p.toLowerCase() || 'index.html';
  }

  function isOnHomeRoot() {
    var mm = document.getElementById('main-menu');
    if (mm) {
      if (mm.classList.contains('active')) return true;
      try {
        var cs = window.getComputedStyle(mm);
        if (cs && cs.display !== 'none' && cs.visibility !== 'hidden') return true;
      } catch (e) {}
      var h = (window.location.hash || '').toLowerCase();
      if (h === '' || h === '#' || h === '#main-menu') return true;
      return false;
    }
    var fn = getFileName();
    var hash = (window.location.hash || '').toLowerCase();
    return (fn === '' || fn === 'index.html') && (hash === '' || hash === '#' || hash === '#main-menu');
  }

  function getActiveSectionId() {
    var secs = document.querySelectorAll('.index-section, .hizb-section, .shijra-section, .day-section, .usboo-section');
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].classList.contains('active') && secs[i].id) return secs[i].id;
    }
    for (var j = 0; j < secs.length; j++) {
      try {
        var cs = window.getComputedStyle(secs[j]);
        if (cs && cs.display !== 'none' && cs.visibility !== 'hidden' && secs[j].id) return secs[j].id;
      } catch (e) {}
    }
    return (window.location.hash || '').replace(/^#/, '');
  }

  function resolveBreadcrumb() {
    var fn = getFileName();
    var secId = getActiveSectionId();

    if (document.getElementById('main-menu') || fn === 'index.html' || fn === '') {
      return INDEX_SECTION_CRUMBS[secId] || ['', 'Awraad'];
    }
    if (fn === 'bashair_ul_khairaat.html') {
      return BASHAIR_SECTION_CRUMBS[secId] || ['', 'Bashair-ul-Khairat'];
    }
    if (fn === 'usboo_e_shareef.html') {
      return USBOO_SECTION_CRUMBS[secId] || ['', 'Usboo-e-Shareef'];
    }
    if (fn === 'shajara_e_alaviyya.html') {
      return SHAJARA_SECTION_CRUMBS[secId] || ['', 'Shajara-e-Shareef'];
    }
    if (FILE_CRUMBS[fn]) return FILE_CRUMBS[fn];
    var cleanTitle = (document.title || 'Awraad').split('-').pop().trim();
    return ['', cleanTitle || 'Awraad'];
  }

  function goDirectHome() {
    try { if (typeof window.awraadFlushReadingProgress === 'function') window.awraadFlushReadingProgress(); } catch (e) {}
    try { sessionStorage.removeItem('awraad_nav_src_v852'); } catch (e) {}

    var drawer = document.getElementById('awraadSideDrawer');
    if (drawer && drawer.classList.contains('open')) {
      try {
        if (typeof window.awraadCloseDrawer === 'function') window.awraadCloseDrawer();
        else drawer.classList.remove('open');
      } catch (e) {}
    }

    var mm = document.getElementById('main-menu');
    if (mm) {
      try {
        history.replaceState(null, '', window.location.pathname + '#main-menu');
        if (typeof window.showActiveSection === 'function') {
          window.showActiveSection();
        } else {
          window.location.hash = '#main-menu';
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      } catch (e) {
        window.location.href = './index.html#main-menu';
      }
      setTimeout(syncSubHeaderState, 40);
      return;
    }

    window.location.href = './index.html#main-menu';
  }

  function ensureSubHeaderStrip() {
    var nav = document.getElementById('injected-app-navbar');
    if (!nav) return null;

    var strip = document.getElementById('awSubHeaderStrip');
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'awSubHeaderStrip';
      strip.className = 'aw-subbar-strip print-none';
      strip.setAttribute('dir', 'ltr');
      strip.setAttribute('role', 'navigation');
      strip.setAttribute('aria-label', 'Page Navigation');
      strip.innerHTML =
        '<button type="button" id="awSubHeaderHomeBtn" class="aw-subbar-home-btn" aria-label="Home" title="Home">' +
          HOME_SVG +
          '<span data-i18n-orig="Home">Home</span>' +
        '</button>' +
        '<span class="aw-subbar-divider" aria-hidden="true"></span>' +
        '<div id="awSubHeaderCrumb" class="aw-subbar-crumb"></div>';

      var btn = strip.querySelector('#awSubHeaderHomeBtn');
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          goDirectHome();
        });
      }
      nav.appendChild(strip);
    } else if (strip.parentNode !== nav) {
      nav.appendChild(strip);
    } else if (nav.lastElementChild !== strip) {
      nav.appendChild(strip);
    }
    return strip;
  }

  function syncNavOffsetAfterStrip() {
    try {
      var nav = document.getElementById('injected-app-navbar');
      if (nav) {
        var cs = window.getComputedStyle(nav);
        if (cs && cs.position === 'fixed') {
          var navH = Math.ceil(nav.getBoundingClientRect().height);
          var frame = document.querySelector('.continuous-frame');
          if (frame && navH >= 54 && navH <= 290) {
            frame.style.marginTop = (navH + 6) + 'px';
          }
        }
      }
    } catch (e) {}
    try {
      if (typeof window.awRefitQaseedaNow === 'function') window.awRefitQaseedaNow();
    } catch (e) {}
  }

  function syncSubHeaderState() {
    var strip = ensureSubHeaderStrip();
    var onHome = isOnHomeRoot();
    document.documentElement.setAttribute('data-aw-on-home', onHome ? '1' : '0');
    if (!strip) return;

    if (onHome) {
      strip.setAttribute('hidden', '');
    } else {
      strip.removeAttribute('hidden');
      var lbl = strip.querySelector('#awSubHeaderHomeBtn span');
      if (lbl) lbl.textContent = tStr('Home');

      var crumb = document.getElementById('awSubHeaderCrumb');
      if (crumb) {
        var pair = resolveBreadcrumb();
        var parentTxt = pair[0] ? tStr(pair[0]) : '';
        var curTxt = pair[1] ? tStr(pair[1]) : '';
        var key = parentTxt + '|' + curTxt;
        if (crumb.dataset.awCrumbKey !== key) {
          crumb.dataset.awCrumbKey = key;
          crumb.textContent = '';
          if (parentTxt) {
            var spP = document.createElement('span');
            spP.className = 'aw-subbar-crumb-parent';
            spP.textContent = parentTxt;
            var spS = document.createElement('span');
            spS.className = 'aw-subbar-crumb-sep';
            spS.setAttribute('aria-hidden', 'true');
            spS.textContent = '›';
            var spC = document.createElement('span');
            spC.className = 'aw-subbar-crumb-cur';
            spC.textContent = curTxt;
            crumb.appendChild(spP);
            crumb.appendChild(spS);
            crumb.appendChild(spC);
          } else {
            var spOnly = document.createElement('span');
            spOnly.className = 'aw-subbar-crumb-cur';
            spOnly.textContent = curTxt;
            crumb.appendChild(spOnly);
          }
        }
      }
    }
    syncNavOffsetAfterStrip();
  }

  function removeRailSearchIfAny() {
    try {
      var btns = document.querySelectorAll('#awraadShortcutRail [data-rail-trigger="openQuickSearchDrawerBtn"]');
      for (var i = 0; i < btns.length; i++) {
        if (btns[i] && btns[i].parentNode) btns[i].parentNode.removeChild(btns[i]);
      }
    } catch (e) {}
  }

  function bootV868() {
    removeRailSearchIfAny();
    syncSubHeaderState();

    var mm = document.getElementById('main-menu');
    if (mm && typeof MutationObserver !== 'undefined') {
      new MutationObserver(syncSubHeaderState).observe(mm, { attributes: true, attributeFilter: ['class', 'style'] });
    }

    var secs = document.querySelectorAll('.index-section, .hizb-section, .shijra-section, .day-section, .usboo-section');
    if (secs.length && typeof MutationObserver !== 'undefined') {
      var sObs = new MutationObserver(syncSubHeaderState);
      for (var i = 0; i < secs.length; i++) {
        sObs.observe(secs[i], { attributes: true, attributeFilter: ['class', 'style'] });
      }
    }

    var nav = document.getElementById('injected-app-navbar');
    if (nav && typeof MutationObserver !== 'undefined') {
      var nt = null;
      new MutationObserver(function () {
        clearTimeout(nt);
        nt = setTimeout(syncSubHeaderState, 60);
      }).observe(nav, { childList: true });
    }

    window.addEventListener('hashchange', function () { setTimeout(syncSubHeaderState, 40); });
    window.addEventListener('popstate', function () { setTimeout(syncSubHeaderState, 40); });
    window.addEventListener('awraad:sectionchange', function () { setTimeout(syncSubHeaderState, 30); });

    setTimeout(function () { removeRailSearchIfAny(); syncSubHeaderState(); }, 180);
    setTimeout(function () { removeRailSearchIfAny(); syncSubHeaderState(); }, 650);
    setTimeout(syncNavOffsetAfterStrip, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV868);
  } else {
    bootV868();
  }
})();
/* === AW_SUBHEADER_HOME_STRIP_V868_END === */

/* === AW_MUHAQQAQ_NAVCARDS_AYAH_V872_START === */
(function () {
  'use strict';
  if (window.__AW_MUHAQQAQ_NAVCARDS_AYAH_V872__) return;
  window.__AW_MUHAQQAQ_NAVCARDS_AYAH_V872__ = true;

  var ARROW_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="19" y1="12" x2="5" y2="12"/>' +
      '<polyline points="11 6 5 12 11 18"/>' +
    '</svg>';

  var AYAH_FLOURISH_SVG =
    '<svg class="aw-nav-ayah-flourish" viewBox="0 0 320 20" fill="none" aria-hidden="true">' +
      '<line x1="14" y1="10" x2="122" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.54"/>' +
      '<line x1="198" y1="10" x2="306" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.54"/>' +
      '<circle cx="131" cy="10" r="1.7" fill="currentColor" fill-opacity="0.72"/>' +
      '<circle cx="141" cy="10" r="2.2" fill="currentColor" fill-opacity="0.88"/>' +
      '<path d="M160 2.8 L169.5 10 L160 17.2 L150.5 10 Z" stroke="currentColor" stroke-width="1.25" fill="currentColor" fill-opacity="0.22"/>' +
      '<circle cx="160" cy="10" r="2" fill="currentColor"/>' +
      '<circle cx="179" cy="10" r="2.2" fill="currentColor" fill-opacity="0.88"/>' +
      '<circle cx="189" cy="10" r="1.7" fill="currentColor" fill-opacity="0.72"/>' +
    '</svg>';

  // Exact Surah Ar-Ra'd 13:28 Ayah with locked Khada Zabar (U+0651 U+0670) on Jalalah
  var FOOTER_AYAH_AR = 'أَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوبُ';

  function resolveArtAsset(href, cardId) {
    var h = String(href || '').toLowerCase();
    if (cardId === 'mainTajweedNavCard' || /tajweed_explanation.html/.test(h)) return './assets/art-kitab.webp';
    if (/^#menu-dalail$|hizb/.test(h)) return './assets/art-gumbad.webp';
    if (/bashair|asma_ul_husna|asma_un_nabi/.test(h)) return './assets/art-quran.webp';
    if (/usboo|#day-|daily.html|dua_|tareeqa_faatiha|#har-namaz|#fajr-maghrib|#rozana|#haftawari/.test(h)) return './assets/art-rehal.webp';
    if (/^#menu-shijara$|#qadriya|#chishtiyya|#akbariya/.test(h)) return './assets/art-tree.webp';
    if (/#asnaad/.test(h)) return './assets/art-kitab.webp';
    if (/qaseeda|#irshadaat|#khidmat|#salaam/.test(h)) return './assets/art-quill.webp';
    return './assets/art-gumbad.webp';
  }

  function extractCardTexts(card) {
    var subEl = card.querySelector('.urdu-sub, .aw-muhaqqaq-sub, .aw-naskh-sub');
    var subText = subEl ? (subEl.textContent || '').replace(/s+/g, ' ').trim() : '';

    var clone = card.cloneNode(true);
    var removeSel = '.urdu-sub, .aw-muhaqqaq-sub, .aw-naskh-sub, .aw-nc-img, .aw-muhaqqaq-art, .aw-muhaqqaq-left, .aw-naskh-art, .aw-naskh-left, .aw-card-ic, .aw-card-arrow, svg, img';
    clone.querySelectorAll(removeSel).forEach(function (n) {
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    var mainText = (clone.textContent || '').replace(/s+/g, ' ').trim();

    if (!mainText && card.dataset.awCardMain) mainText = card.dataset.awCardMain;
    if (!subText && card.dataset.awCardSub) subText = card.dataset.awCardSub;

    return { main: mainText, sub: subText };
  }

  function pad2(n) {
    return n < 10 ? ('0' + n) : String(n);
  }

  function upgradeNavCardsToMuhaqqaq() {
    var grids = document.querySelectorAll('.index-nav-grid, .shijra-grid, .bashair-default-grid');
    grids.forEach(function (grid) {
      var cards = grid.querySelectorAll('a.nav-card, a.sub-nav-card, a.bashair-nav-card');
      var idx = 0;

      cards.forEach(function (card) {
        idx++;
        if (card.dataset.awMuhaqqaqV872 === '1') return;

        var texts = extractCardTexts(card);
        if (!texts.main) return;

        card.dataset.awMuhaqqaqV872 = '1';
        card.dataset.awCardMain = texts.main;
        if (texts.sub) card.dataset.awCardSub = texts.sub;

        card.classList.remove(
          'aw-img-card-v847', 'aw-card-v843', 'aw-main-img-card-v845',
          'aw-main-img-card-v846', 'aw-sub-card-v846', 'aw-naskh-card-v871', 'aw-naskh-single'
        );
        card.classList.add('aw-muhaqqaq-card-v872', 'no-tajweed');
        if (!texts.sub) card.classList.add('aw-muhaqqaq-single');

        try {
          card.style.removeProperty('border');
          card.style.removeProperty('background-color');
          card.style.removeProperty('background');
        } catch (e) {}

        var href = card.getAttribute('href') || '';
        var artSrc = resolveArtAsset(href, card.id);
        var eager = Boolean(card.closest('#main-menu') || card.closest('.bashair-default-grid'));
        var isLong = texts.main.length > 26;
        var isLatinSub = texts.sub && !/[؀-ۿ]/.test(texts.sub);

        card.setAttribute('dir', 'ltr');
        if (!card.getAttribute('aria-label')) {
          card.setAttribute('aria-label', texts.main + (texts.sub ? ' — ' + texts.sub : ''));
        }

        card.textContent = '';

        // 1. Left Cluster: Circular Arrow + Ordinal Number Pill
        var leftWrap = document.createElement('span');
        leftWrap.className = 'aw-muhaqqaq-left';
        leftWrap.setAttribute('aria-hidden', 'true');

        var arrowRing = document.createElement('span');
        arrowRing.className = 'aw-muhaqqaq-arrow';
        arrowRing.innerHTML = ARROW_SVG;

        var numBadge = document.createElement('span');
        numBadge.className = 'aw-muhaqqaq-num';
        numBadge.textContent = pad2(idx);

        leftWrap.appendChild(arrowRing);
        leftWrap.appendChild(numBadge);

        // 2. Center Column: 05. Muhaqqaq-Style Stately Elongated Calligraphy Title + Subtitle
        var bodyWrap = document.createElement('span');
        bodyWrap.className = 'aw-muhaqqaq-body no-tajweed';
        bodyWrap.setAttribute('dir', 'rtl');
        bodyWrap.setAttribute('translate', 'no');

        var titleEl = document.createElement('span');
        titleEl.className = 'aw-muhaqqaq-title no-tajweed' + (isLong ? ' is-long-title' : '');
        titleEl.setAttribute('dir', 'rtl');
        titleEl.setAttribute('lang', 'ar');
        titleEl.textContent = texts.main;
        bodyWrap.appendChild(titleEl);

        if (texts.sub) {
          var subEl = document.createElement('span');
          subEl.className = 'aw-muhaqqaq-sub urdu-sub no-tajweed' + (isLatinSub ? ' is-latin-sub' : '');
          subEl.setAttribute('dir', isLatinSub ? 'ltr' : 'rtl');
          subEl.textContent = texts.sub;
          bodyWrap.appendChild(subEl);
        }

        // 3. Right Medallion: Crisp HD 128x128 Artwork
        var artWrap = document.createElement('span');
        artWrap.className = 'aw-muhaqqaq-art';
        artWrap.setAttribute('aria-hidden', 'true');

        var img = document.createElement('img');
        img.className = 'aw-muhaqqaq-art-img';
        img.src = artSrc;
        img.alt = '';
        img.loading = eager ? 'eager' : 'lazy';
        img.decoding = eager ? 'sync' : 'async';
        artWrap.appendChild(img);

        card.appendChild(leftWrap);
        card.appendChild(bodyWrap);
        card.appendChild(artWrap);
      });

      // Inject 05. Muhaqqaq-Style Footer Ayah cleanly below each Nav Cards grid
      if (cards.length > 0 && grid.parentNode) {
        var nextEl = grid.nextElementSibling;
        if (nextEl && nextEl.classList.contains('aw-nav-ayah-footer') && nextEl.dataset.awAyahStyle !== 'muhaqqaq-v872') {
          nextEl.parentNode.removeChild(nextEl);
          nextEl = grid.nextElementSibling;
        }
        if (!nextEl || !nextEl.classList.contains('aw-nav-ayah-footer')) {
          var ayahBox = document.createElement('div');
          ayahBox.className = 'aw-nav-ayah-footer aw-ayah-muhaqqaq-v872 no-tajweed print-none';
          ayahBox.dataset.awAyahStyle = 'muhaqqaq-v872';
          ayahBox.setAttribute('dir', 'rtl');
          ayahBox.setAttribute('lang', 'ar');
          ayahBox.setAttribute('translate', 'no');
          ayahBox.setAttribute('aria-label', 'Alaa Bizikrillahi Tatmainnul Quloob');

          var ayahTxt = document.createElement('div');
          ayahTxt.className = 'aw-nav-ayah-text no-tajweed';
          ayahTxt.textContent = FOOTER_AYAH_AR;

          ayahBox.appendChild(ayahTxt);
          ayahBox.insertAdjacentHTML('beforeend', AYAH_FLOURISH_SVG);

          grid.insertAdjacentElement('afterend', ayahBox);
        }
      }
    });
  }

  function bootV872() {
    upgradeNavCardsToMuhaqqaq();
    setTimeout(upgradeNavCardsToMuhaqqaq, 160);
    setTimeout(upgradeNavCardsToMuhaqqaq, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV872);
  } else {
    bootV872();
  }
})();
/* === AW_MUHAQQAQ_NAVCARDS_AYAH_V872_END === */

/* === AW_NASKH_NAVCARDS_AYAH_V871_START === */
(function () {
  'use strict';
  if (window.__AW_NASKH_NAVCARDS_AYAH_V871__) return;
  window.__AW_NASKH_NAVCARDS_AYAH_V871__ = true;

  var ARROW_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="19" y1="12" x2="5" y2="12"/>' +
      '<polyline points="11 6 5 12 11 18"/>' +
    '</svg>';

  var AYAH_FLOURISH_SVG =
    '<svg class="aw-nav-ayah-flourish" viewBox="0 0 320 20" fill="none" aria-hidden="true">' +
      '<line x1="16" y1="10" x2="126" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.52"/>' +
      '<line x1="194" y1="10" x2="304" y2="10" stroke="currentColor" stroke-width="1" stroke-opacity="0.52"/>' +
      '<circle cx="134" cy="10" r="1.7" fill="currentColor" fill-opacity="0.72"/>' +
      '<circle cx="143" cy="10" r="2.2" fill="currentColor" fill-opacity="0.88"/>' +
      '<path d="M160 3.2 L168.5 10 L160 16.8 L151.5 10 Z" stroke="currentColor" stroke-width="1.25" fill="currentColor" fill-opacity="0.22"/>' +
      '<circle cx="160" cy="10" r="2" fill="currentColor"/>' +
      '<circle cx="177" cy="10" r="2.2" fill="currentColor" fill-opacity="0.88"/>' +
      '<circle cx="186" cy="10" r="1.7" fill="currentColor" fill-opacity="0.72"/>' +
    '</svg>';

  // Exact Surah Ar-Ra'd 13:28 Ayah with locked Khada Zabar (U+0651 U+0670) on Jalalah
  var FOOTER_AYAH_AR = 'أَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوبُ';

  function resolveArtAsset(href, cardId) {
    var h = String(href || '').toLowerCase();
    if (cardId === 'mainTajweedNavCard' || /tajweed_explanation.html/.test(h)) return './assets/art-kitab.webp';
    if (/^#menu-dalail$|hizb/.test(h)) return './assets/art-gumbad.webp';
    if (/bashair|asma_ul_husna|asma_un_nabi/.test(h)) return './assets/art-quran.webp';
    if (/usboo|#day-|daily.html|dua_|tareeqa_faatiha|#har-namaz|#fajr-maghrib|#rozana|#haftawari/.test(h)) return './assets/art-rehal.webp';
    if (/^#menu-shijara$|#qadriya|#chishtiyya|#akbariya/.test(h)) return './assets/art-tree.webp';
    if (/#asnaad/.test(h)) return './assets/art-kitab.webp';
    if (/qaseeda|#irshadaat|#khidmat|#salaam/.test(h)) return './assets/art-quill.webp';
    return './assets/art-gumbad.webp';
  }

  function extractCardTexts(card) {
    // Capture clean original Arabic/Urdu title & subtitle before DOM rebuild
    var subEl = card.querySelector('.urdu-sub, .aw-naskh-sub');
    var subText = subEl ? (subEl.textContent || '').replace(/s+/g, ' ').trim() : '';

    var clone = card.cloneNode(true);
    var removeSel = '.urdu-sub, .aw-naskh-sub, .aw-nc-img, .aw-naskh-art, .aw-naskh-left, .aw-card-ic, .aw-card-arrow, svg, img';
    clone.querySelectorAll(removeSel).forEach(function (n) {
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    var mainText = (clone.textContent || '').replace(/s+/g, ' ').trim();

    if (!mainText && card.dataset.awNaskhMain) mainText = card.dataset.awNaskhMain;
    if (!subText && card.dataset.awNaskhSub) subText = card.dataset.awNaskhSub;

    return { main: mainText, sub: subText };
  }

  function pad2(n) {
    return n < 10 ? ('0' + n) : String(n);
  }

  function upgradeNavCardsToNaskh() {
    var grids = document.querySelectorAll('.index-nav-grid, .shijra-grid, .bashair-default-grid');
    grids.forEach(function (grid) {
      var cards = grid.querySelectorAll('a.nav-card, a.sub-nav-card, a.bashair-nav-card');
      var idx = 0;

      cards.forEach(function (card) {
        idx++;
        if (card.dataset.awNaskhV871 === '1') return;

        var texts = extractCardTexts(card);
        if (!texts.main) return;

        card.dataset.awNaskhV871 = '1';
        card.dataset.awNaskhMain = texts.main;
        if (texts.sub) card.dataset.awNaskhSub = texts.sub;

        // Clean legacy classes & conflicting inline box overrides (preserve hidden/display:none for #mainTajweedNavCard)
        card.classList.remove('aw-img-card-v847', 'aw-card-v843', 'aw-main-img-card-v845', 'aw-main-img-card-v846', 'aw-sub-card-v846');
        card.classList.add('aw-naskh-card-v871', 'no-tajweed');
        if (!texts.sub) card.classList.add('aw-naskh-single');

        try {
          card.style.removeProperty('border');
          card.style.removeProperty('background-color');
          card.style.removeProperty('background');
        } catch (e) {}

        var href = card.getAttribute('href') || '';
        var artSrc = resolveArtAsset(href, card.id);
        var eager = Boolean(card.closest('#main-menu') || card.closest('.bashair-default-grid'));
        var isLong = texts.main.length > 26;
        var isLatinSub = texts.sub && !/[؀-ۿ]/.test(texts.sub);

        card.setAttribute('dir', 'ltr');
        if (!card.getAttribute('aria-label')) {
          card.setAttribute('aria-label', texts.main + (texts.sub ? ' — ' + texts.sub : ''));
        }

        // Rebuild clean 3-column Royal Naskh card interior
        card.textContent = '';

        // 1. Left Cluster: Circular Arrow + Ordinal Number Badge
        var leftWrap = document.createElement('span');
        leftWrap.className = 'aw-naskh-left';
        leftWrap.setAttribute('aria-hidden', 'true');

        var arrowRing = document.createElement('span');
        arrowRing.className = 'aw-naskh-arrow';
        arrowRing.innerHTML = ARROW_SVG;

        var numBadge = document.createElement('span');
        numBadge.className = 'aw-naskh-num';
        numBadge.textContent = pad2(idx);

        leftWrap.appendChild(arrowRing);
        leftWrap.appendChild(numBadge);

        // 2. Center Column: Pure 02. Naskh Calligraphy Title + Optional Subtitle
        var bodyWrap = document.createElement('span');
        bodyWrap.className = 'aw-naskh-body no-tajweed';
        bodyWrap.setAttribute('dir', 'rtl');
        bodyWrap.setAttribute('translate', 'no');

        var titleEl = document.createElement('span');
        titleEl.className = 'aw-naskh-title no-tajweed' + (isLong ? ' is-long-title' : '');
        titleEl.setAttribute('dir', 'rtl');
        titleEl.setAttribute('lang', 'ar');
        titleEl.textContent = texts.main;
        bodyWrap.appendChild(titleEl);

        if (texts.sub) {
          var subEl = document.createElement('span');
          subEl.className = 'aw-naskh-sub urdu-sub no-tajweed' + (isLatinSub ? ' is-latin-sub' : '');
          subEl.setAttribute('dir', isLatinSub ? 'ltr' : 'rtl');
          subEl.textContent = texts.sub;
          bodyWrap.appendChild(subEl);
        }

        // 3. Right Medallion: Crisp HD 128x128 Artwork
        var artWrap = document.createElement('span');
        artWrap.className = 'aw-naskh-art';
        artWrap.setAttribute('aria-hidden', 'true');

        var img = document.createElement('img');
        img.className = 'aw-naskh-art-img';
        img.src = artSrc;
        img.alt = '';
        img.loading = eager ? 'eager' : 'lazy';
        img.decoding = eager ? 'sync' : 'async';
        artWrap.appendChild(img);

        card.appendChild(leftWrap);
        card.appendChild(bodyWrap);
        card.appendChild(artWrap);
      });

      // Inject 02. Naskh Quranic Footer Ayah cleanly below each Nav Cards grid (idempotent)
      if (cards.length > 0 && grid.parentNode) {
        var nextEl = grid.nextElementSibling;
        if (!nextEl || !nextEl.classList.contains('aw-nav-ayah-footer')) {
          var ayahBox = document.createElement('div');
          ayahBox.className = 'aw-nav-ayah-footer no-tajweed print-none';
          ayahBox.setAttribute('dir', 'rtl');
          ayahBox.setAttribute('lang', 'ar');
          ayahBox.setAttribute('translate', 'no');
          ayahBox.setAttribute('aria-label', 'Alaa Bizikrillahi Tatmainnul Quloob');

          var ayahTxt = document.createElement('div');
          ayahTxt.className = 'aw-nav-ayah-text no-tajweed';
          ayahTxt.textContent = FOOTER_AYAH_AR;

          ayahBox.appendChild(ayahTxt);
          ayahBox.insertAdjacentHTML('beforeend', AYAH_FLOURISH_SVG);

          grid.insertAdjacentElement('afterend', ayahBox);
        }
      }
    });
  }

  function bootV871() {
    upgradeNavCardsToNaskh();
    setTimeout(upgradeNavCardsToNaskh, 160);
    setTimeout(upgradeNavCardsToNaskh, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV871);
  } else {
    bootV871();
  }
})();
/* === AW_NASKH_NAVCARDS_AYAH_V871_END === */

/* === AW_AUTO_ABOUT_DATA_START === */
window.AWRAAD_AUTO_ABOUT = {
  "version": "v8.71",
  "revision": 581,
  "updatedAt": "16 Dec 2026",
  "sourceHash": "16705bff48b0a10c",
  "stats": {
    "themes": 98,
    "pages": 24,
    "languages": 4,
    "features": 12
  },
  "features": [
    {
      "id": "awraad-collection",
      "title": "Complete Awraad & Durood Collection",
      "desc": "Dalail-ul-Khairat (Daily Awraad, Asma-ul-Husna, Asma-un-Nabi ﷺ, 8 Ahzaab), Bashair-ul-Khairat, Usboo-e-Shareef (7-day wazaif), Shajara-e-Shareef & Maamoolat, Qaseeda-e-Burda Shareef & Qaseeda-e-Ghousia, Muqaddima, Fazail & Ihtiyatein."
    },
    {
      "id": "tajweed-engine",
      "title": "Color-Coded Tajweed Engine",
      "desc": "Automated Tajweed rule highlighting (Madd, Ghunnah, Ikhfa, Idgham, Iqlab, Qalqalah, Raa Tafkheem/Tarqeeq, Noon Qutni) with dedicated Tajweed Color Guide (auto-shown on Main Screen when Tajweed is ON) and instant ON/OFF toggle in Settings."
    },
    {
      "id": "themes-optical",
      "title": "98 Light & Dark Themes",
      "desc": "98 curated Light & Dark palettes featuring Normal Satin Optical Engine (per-palette WCAG glare, gloss, blur & shine calibration), Auto Sunrise/Maghrib mode, Daily Dynamic Background rotation, custom background & text picker."
    },
    {
      "id": "prayer-times",
      "title": "Prayer Times & Makrooh Alerts",
      "desc": "Daily Prayer Times (Fajr, Sunrise, Ishraaq & Chasht, Dahwa-e-Kubra, Zuhr, Asr, Maghrib, Isha) with live current/next prayer countdown, Makrooh Time alerts, Hanafi/Shafi Asr & Calculation Methods, custom precautions."
    },
    {
      "id": "hijri-urs-calendar",
      "title": "Hijri Calendar & Shajara Urs Alerts",
      "desc": "Hijri & Gregorian calendar, manual Hijri date adjustment, Shajara Mashaykheen Urs reminders."
    },
    {
      "id": "tasbeeh-timer",
      "title": "Smart Tasbeeh Counter & Muraqaba Timer",
      "desc": "Manual & Auto Tasbeeh Counter with custom targets and sound/vibration alerts, Muraqaba / Tasawwur-e-Shaikh timer, Always-on-Top floating system overlay (Android)."
    },
    {
      "id": "yaad-e-haq",
      "title": "Yaad-e-Haq Smart Reminders",
      "desc": "Scheduled Zikr & Durood audio/notification reminders while using selected apps on Android."
    },
    {
      "id": "autoscroll-reader",
      "title": "Auto-Scroll Reader & Smart Repeat",
      "desc": "Hands-free Auto-Scroll bar with adjustable speed, Smart Repeat auto-pause controls, optional floating scroll buttons."
    },
    {
      "id": "reading-aids",
      "title": "Bookmarks & Reading Controls",
      "desc": "Bookmarks & Favorites, Continue Reading progress resume, Arabic/Urdu font size, font family & line-height sliders, in-app brightness slider, Keep Screen Awake."
    },
    {
      "id": "community-widgets",
      "title": "Daily Malfoozat, Live Majlis & Widget",
      "desc": "Daily Malfooz-e-Shaikh on Home Screen, Live Majlis (Google Meet) access, Android Home Screen Widget (Daily Hizb, Bashair & Awraad)."
    },
    {
      "id": "multi-language",
      "title": "4 Interface Languages",
      "desc": "Full UI translation support across Roman English, Urdu, Malayalam, Hindi while preserving authentic Arabic Awraad & Durood."
    },
    {
      "id": "offline-privacy",
      "title": "Offline-Ready, Print Friendly & Privacy First",
      "desc": "Full offline reading across Android APK, Google Play Store (.aab), iOS/Web Offline PWA, built-in Privacy Policy, clean print layout, and zero intrusive tracking."
    }
  ],
  "recentUpdates": [
    "v8.72: switch all 54 Nav Cards & Alaa Bizikrillahi Footer Ayah to 05. Muhaqqaq-style stately classical calligraphy (offline Amiri & Amiri Quran)",
    "v8.71: switch all 54 Nav Cards to 02. Naskh calligraphy with Royal Double Frame & add 02. Naskh Alaa Bizikrillahi Footer Ayah below Nav Card grids",
    "v8.70: add Add to Bookmark option to Menu Bar (Side Drawer) and Hide Bar (Shortcut Rail) with live saved-state sync",
    "v8.69: declutter Hide Bar (remove Dockbar duplicates, Live & Menu) and add Dalail, Bashair, Usboo & Shajara (4 Silsilas/Asnad) with scrollable flyouts"
  ]
};
/* === AW_AUTO_ABOUT_DATA_END === */
