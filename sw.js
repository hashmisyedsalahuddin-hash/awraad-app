const CACHE_NAME = "awraad-live-v446";
const CORE_ASSETS = [
  "./",
  "./Asma_Un_Nabi.html",
  "./Asma_ul_Husna.html",
  "./Bashair_ul_Khairaat.html",
  "./Daily.html",
  "./Dua_Bada_Dalail-ul-Khairaat.html",
  "./Dua_Iftitah.html",
  "./Dua_Yuqrau_Aqeeb_Alaviyya.html",
  "./Friday_Hizb_Locked.html",
  "./Malfoozaat_e_Bahrul_Irfan.html",
  "./Monday_Hizb1.html",
  "./Monday_Hizb8.html",
  "./Qaseeda_e_Burda.html",
  "./Qaseeda_e_Ghousia.html",
  "./Saturday_Hizb_Locked.html",
  "./Shajara_e_Alaviyya.html",
  "./Sunday_Hizb_Locked.html",
  "./Tajweed_Explanation.html",
  "./Tajweed_Style.css",
  "./Tajweed_rules.js",
  "./Tareeqa_Faatiha.html",
  "./Thursday_Hizb_Locked.html",
  "./Tuesday_Hizb_Locked.html",
  "./Usboo_e_Shareef.html",
  "./Wednesday_Hizb_Locked.html",
  "./allah.mp3",
  "./apple-touch-icon.png",
  "./assets/art-gumbad.webp",
  "./assets/art-kitab.webp",
  "./assets/art-quill.webp",
  "./assets/art-quran.webp",
  "./assets/art-rehal.webp",
  "./assets/art-tree.webp",
  "./assets/drawer-banner-dark.webp",
  "./assets/drawer-banner-light.webp",
  "./assets/icon.jpg",
  "./assets/madina-header-light.webp",
  "./assets/madina-header.webp",
  "./assets/main-card-1-dark.webp",
  "./assets/main-card-1-light.webp",
  "./assets/main-card-2-dark.webp",
  "./assets/main-card-2-light.webp",
  "./assets/main-card-3-dark.webp",
  "./assets/main-card-3-light.webp",
  "./assets/main-card-4-dark.webp",
  "./assets/main-card-4-light.webp",
  "./assets/main-card-5-dark.webp",
  "./assets/main-card-5-light.webp",
  "./assets/main-card-6-dark.webp",
  "./assets/main-card-6-light.webp",
  "./assets/navbar-banner-dark.webp",
  "./assets/navbar-banner-light.webp",
  "./assets/navcards/card-01-dark.webp",
  "./assets/navcards/card-01-light.webp",
  "./assets/navcards/card-02-dark.webp",
  "./assets/navcards/card-02-light.webp",
  "./assets/navcards/card-03-dark.webp",
  "./assets/navcards/card-03-light.webp",
  "./assets/navcards/card-04-dark.webp",
  "./assets/navcards/card-04-light.webp",
  "./assets/navcards/card-05-dark.webp",
  "./assets/navcards/card-05-light.webp",
  "./assets/navcards/card-06-dark.webp",
  "./assets/navcards/card-06-light.webp",
  "./assets/navcards/card-07-dark.webp",
  "./assets/navcards/card-07-light.webp",
  "./assets/navcards/card-08-dark.webp",
  "./assets/navcards/card-08-light.webp",
  "./assets/navcards/card-09-dark.webp",
  "./assets/navcards/card-09-light.webp",
  "./assets/navcards/card-10-dark.webp",
  "./assets/navcards/card-10-light.webp",
  "./assets/navcards/card-11-dark.webp",
  "./assets/navcards/card-11-light.webp",
  "./assets/navcards/card-12-dark.webp",
  "./assets/navcards/card-12-light.webp",
  "./assets/navcards/card-13-dark.webp",
  "./assets/navcards/card-13-light.webp",
  "./assets/navcards/card-14-dark.webp",
  "./assets/navcards/card-14-light.webp",
  "./assets/navcards/card-15-dark.webp",
  "./assets/navcards/card-15-light.webp",
  "./assets/navcards/card-16-dark.webp",
  "./assets/navcards/card-16-light.webp",
  "./assets/navcards/card-17-dark.webp",
  "./assets/navcards/card-17-light.webp",
  "./assets/navcards/card-18-dark.webp",
  "./assets/navcards/card-18-light.webp",
  "./assets/navcards/card-19-dark.webp",
  "./assets/navcards/card-19-light.webp",
  "./assets/navcards/card-20-dark.webp",
  "./assets/navcards/card-20-light.webp",
  "./assets/navcards/card-21-dark.webp",
  "./assets/navcards/card-21-light.webp",
  "./assets/navcards/card-22-dark.webp",
  "./assets/navcards/card-22-light.webp",
  "./assets/navcards/card-23-dark.webp",
  "./assets/navcards/card-23-light.webp",
  "./assets/navcards/card-24-dark.webp",
  "./assets/navcards/card-24-light.webp",
  "./assets/navcards/card-25-dark.webp",
  "./assets/navcards/card-25-light.webp",
  "./assets/navcards/card-26-dark.webp",
  "./assets/navcards/card-26-light.webp",
  "./assets/navcards/card-27-dark.webp",
  "./assets/navcards/card-27-light.webp",
  "./assets/navcards/card-28-dark.webp",
  "./assets/navcards/card-28-light.webp",
  "./assets/navcards/card-29-dark.webp",
  "./assets/navcards/card-29-light.webp",
  "./assets/navcards/card-30-dark.webp",
  "./assets/navcards/card-30-light.webp",
  "./assets/navcards/card-31-dark.webp",
  "./assets/navcards/card-31-light.webp",
  "./assets/navcards/card-32-dark.webp",
  "./assets/navcards/card-32-light.webp",
  "./assets/navcards/card-33-dark.webp",
  "./assets/navcards/card-33-light.webp",
  "./assets/navcards/card-34-dark.webp",
  "./assets/navcards/card-34-light.webp",
  "./assets/navcards/card-35-dark.webp",
  "./assets/navcards/card-35-light.webp",
  "./assets/navcards/card-36-dark.webp",
  "./assets/navcards/card-36-light.webp",
  "./assets/navcards/card-37-dark.webp",
  "./assets/navcards/card-37-light.webp",
  "./assets/navcards/card-38-dark.webp",
  "./assets/navcards/card-38-light.webp",
  "./assets/navcards/card-39-dark.webp",
  "./assets/navcards/card-39-light.webp",
  "./assets/navcards/card-40-dark.webp",
  "./assets/navcards/card-40-light.webp",
  "./assets/navcards/card-41-dark.webp",
  "./assets/navcards/card-41-light.webp",
  "./assets/navcards/card-42-dark.webp",
  "./assets/navcards/card-42-light.webp",
  "./assets/splash-bot.webp",
  "./assets/splash-c-bl.webp",
  "./assets/splash-c-br.webp",
  "./assets/splash-c-tl.webp",
  "./assets/splash-c-tr.webp",
  "./assets/splash-landscape-hero.webp",
  "./assets/splash-mid.webp",
  "./assets/splash-portrait-hero.webp",
  "./assets/splash-powered.webp",
  "./assets/splash-rail.webp",
  "./assets/splash-screen-land.webp",
  "./assets/splash-screen.webp",
  "./assets/splash-top.webp",
  "./aw-theme-boot.js",
  "./events-config.js",
  "./fonts/amiri-0bf41955.woff2",
  "./fonts/amiri-204a75e4.woff2",
  "./fonts/amiri-64a948bf.woff2",
  "./fonts/amiri-a8f9d97c.woff2",
  "./fonts/amiri-b2ed8126.woff2",
  "./fonts/amiri-f615b2be.woff2",
  "./fonts/amiri-quran-014e5e37.woff2",
  "./fonts/amiri-quran-c86e17b4.woff2",
  "./fonts/aref-ruqaa-1bf4f412.woff2",
  "./fonts/aref-ruqaa-34c29e1e.woff2",
  "./fonts/aref-ruqaa-37a4260a.woff2",
  "./fonts/aref-ruqaa-58a06398.woff2",
  "./fonts/aref-ruqaa-b3e1e581.woff2",
  "./fonts/aref-ruqaa-c5e6d484.woff2",
  "./fonts/gulzar-6e3e5e4b.woff2",
  "./fonts/gulzar-a2bd23e8.woff2",
  "./fonts/gulzar-e069bced.woff2",
  "./fonts/harmattan-0bb404f2.woff2",
  "./fonts/harmattan-17446a1e.woff2",
  "./fonts/harmattan-67e8b835.woff2",
  "./fonts/harmattan-86548f04.woff2",
  "./fonts/harmattan-a9d180a5.woff2",
  "./fonts/harmattan-b6f10c8e.woff2",
  "./fonts/lateef-0093c8b1.woff2",
  "./fonts/lateef-0f99aad4.woff2",
  "./fonts/lateef-3bad938e.woff2",
  "./fonts/lateef-48a71fbb.woff2",
  "./fonts/lateef-a49402be.woff2",
  "./fonts/lateef-b3087211.woff2",
  "./fonts/mirza-4f7b4378.woff2",
  "./fonts/mirza-5637309b.woff2",
  "./fonts/mirza-760dc99b.woff2",
  "./fonts/mirza-8995b82c.woff2",
  "./fonts/mirza-c3a93782.woff2",
  "./fonts/mirza-eedb9c46.woff2",
  "./fonts/noto-naskh-arabic-107440cc.woff2",
  "./fonts/noto-naskh-arabic-24549491.woff2",
  "./fonts/noto-naskh-arabic-3d1202eb.woff2",
  "./fonts/noto-naskh-arabic-a6dca29c.woff2",
  "./fonts/noto-naskh-arabic-b4bcd850.woff2",
  "./fonts/noto-nastaliq-urdu-1cec1690.woff2",
  "./fonts/noto-nastaliq-urdu-249f9cb7.woff2",
  "./fonts/noto-nastaliq-urdu-8f16efe9.woff2",
  "./fonts/reem-kufi-0a500c1d.woff2",
  "./fonts/reem-kufi-64b0e1a6.woff2",
  "./fonts/reem-kufi-911b0f93.woff2",
  "./fonts/reem-kufi-df5424e9.woff2",
  "./fonts/scheherazade-new-32745629.woff2",
  "./fonts/scheherazade-new-7351dca7.woff2",
  "./fonts/scheherazade-new-843aa1a2.woff2",
  "./fonts/scheherazade-new-a41f8073.woff2",
  "./fonts/scheherazade-new-a61a6b65.woff2",
  "./fonts/scheherazade-new-b1be611c.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.jpg",
  "./icon.png",
  "./index.html",
  "./local-fonts.css",
  "./manifest.json",
  "./nav-manifest.json",
  "./privacy.html",
  "./pwa-init.js",
  "./splash-instant.css",
  "./theme-preload.js",
  "./ui-modern-theme.css",
  "./ui-modern-theme.js",
  "./universal-nav-scroll.css",
  "./universal-nav-scroll.js",
  "./widget-data.json",
  "./widget-translations.json",
  "./yaad_tawwuz.mp3"
];
const STATIC_MEDIA_RE = /\.(?:webp|png|jpg|jpeg|svg|woff2|ttf|mp3|m4a|wav|ogg)$/i;

async function cacheInBatches(cache, urls, batchSize) {
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.all(slice.map((url) =>
      fetch(url, { cache: "reload" })
        .then((res) => (res && res.status === 200 ? cache.put(url, res) : null))
        .catch(() => {})
    ));
  }
}

function fetchWithTimeout(request, ms) {
  if (typeof AbortController === "undefined") return fetch(request, { cache: "no-store" });
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(request, { cache: "no-store", signal: ctrl.signal }).finally(() => clearTimeout(t));
}

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cacheInBatches(cache, CORE_ASSETS, 8)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (/googletagmanager|google-analytics|analytics\.google/i.test(url.hostname + url.pathname)) return;

  if (url.pathname.endsWith("/version.json") || url.pathname.endsWith("version.json")) {
    event.respondWith(fetch(event.request, { cache: "no-store" }));
    return;
  }

  if (STATIC_MEDIA_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((res) => {
            if (res && res.status === 200) cache.put(event.request, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  event.respondWith(
    fetchWithTimeout(event.request, 4500)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        if (event.request.mode === "navigate") return caches.match("./index.html", { ignoreSearch: true });
        return new Response("Offline", { status: 503, statusText: "Offline" });
      }))
  );
});
