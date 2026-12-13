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
    // Rely directly on splash-instant.css (already loaded before this script) — zero blank green cover!
    root.classList.add('awraad-splash-pending');
    setTimeout(function () { root.classList.remove('awraad-splash-pending'); }, 11000);
  } catch (e) {}
})();
