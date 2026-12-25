// The root pages are the English fallback. Explicit language links always win.
(() => {
  if (location.search || location.hash || location.protocol === 'file:') return;
  const file = location.pathname.endsWith('/privacy.html') ? 'privacy.html' : 'index.html';
  for (const preference of navigator.languages || [navigator.language]) {
    const tag = preference.toLowerCase();
    const language = tag.split('-')[0];
    if (language === 'en') return;
    let folder;
    if (language === 'zh') {
      folder = /^zh-hant\b/.test(tag) || /^zh-(tw|mo|hk)\b/.test(tag) ? 'zh-Hant' : 'zh-Hans';
    } else if (['ja', 'ko', 'es', 'fr', 'de'].includes(language)) {
      folder = language;
    }
    if (folder) {
      location.replace(folder + '/' + file);
      return;
    }
  }
})();
