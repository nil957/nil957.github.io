const picker = document.querySelector('select');
const pages = Array.from(document.querySelectorAll('section[data-lang]'));
const available = new Set(pages.map(page => page.dataset.lang));
function preference() {
  for (const locale of navigator.languages || [navigator.language]) {
    const code = locale.toLowerCase().split('-')[0];
    if (code === 'zh') return /-(Hant|TW|HK|MO)\b/i.test(locale) ? 'zh-Hant' : 'zh';
    if (available.has(code)) return code;
  }
  return 'en';
}
function translate() {
  const key = location.hash.slice(1);
  const lang = available.has(key) ? key : preference();
  const page = pages.find(el => el.dataset.lang === lang);
  document.documentElement.lang = page.lang;
  document.title = 'Windmark · ' + page.querySelector('h1').textContent;
  picker.value = lang;
  picker.setAttribute('aria-label', page.dataset.language);
  for (const el of pages) el.hidden = el !== page;
  for (const anchor of document.querySelectorAll('a[data-nav]')) {
    anchor.textContent = page.dataset.nav;
    anchor.hash = lang;
  }
  document.querySelector('.brand').hash = lang;
}
picker.addEventListener('change', () => { location.hash = picker.value; });
window.addEventListener('hashchange', translate);
translate();
