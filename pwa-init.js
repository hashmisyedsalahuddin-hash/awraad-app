if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  let lastSwCheck = 0;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      const checkUpdate = (force) => {
        const now = Date.now();
        if (!force && (now - lastSwCheck) < 600000) return;
        if (navigator.onLine === false) return;
        lastSwCheck = now;
        reg.update().catch(() => {});
      };
      checkUpdate(true);
      window.addEventListener('online', () => checkUpdate(true));
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkUpdate(false);
      });
      setInterval(() => checkUpdate(false), 1800000);
    }).catch(() => {});
  });
}
