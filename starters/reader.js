// Content, navigation and individual post URLs work without JavaScript.
(() => {
  const root = document.documentElement;
  const key = 'ivory-grid:' + location.pathname.replace(/[^/]+$/, '') + ':';
  function setting(button, name, yes, no, update) {
    if (!button) return;
    let value = root.dataset[name] || no;
    try {
      const saved = localStorage.getItem(key + name);
      if (saved === yes || saved === no) value = saved;
    } catch {}
    function paint() {
      root.dataset[name] = value;
      update(button, value === yes);
    }
    button.addEventListener('click', () => {
      value = value === yes ? no : yes;
      paint();
      try { localStorage.setItem(key + name, value); } catch {}
    });
    paint();
    button.hidden = false;
  }
  setting(document.querySelector('[data-mode]'), 'theme', 'dark', 'light', (button, dark) => {
    button.textContent = dark ? '밝게' : '어둡게';
    button.setAttribute('aria-label', dark ? '밝은 테마로 전환' : '어두운 테마로 전환');
  });
  setting(document.querySelector('[data-size]'), 'reading', 'large', 'base', (button, active) => {
    button.setAttribute('aria-pressed', String(active));
    button.textContent = active ? '✓ 글자 확대' : '글자 확대';
  });

  const search = document.querySelector('search');
  if (!search) return;
  const input = search.querySelector('input');
  const reset = document.querySelector('[data-reset]');
  const result = document.querySelector('.s-result');
  const normalize = s => s.normalize().trim().toLowerCase().replace(/\s+/g, ' ');
  const rows = [...document.querySelectorAll('.s-entry')].map(row => [row, normalize(row.querySelector('div').textContent)]);
  function filter() {
    const term = normalize(input.value);
    let count = 0;
    for (const [row, content] of rows) {
      row.hidden = !content.includes(term);
      if (!row.hidden) count++;
    }
    reset.hidden = count > 0;
    result.textContent = term ? (count ? `검색 결과 ${count}편` : '일치하는 글이 없어요.') : '';
  }
  input.addEventListener('input', filter);
  reset.addEventListener('click', () => { input.value = ''; filter(); input.focus(); });
  window.addEventListener('pageshow', filter);
  search.hidden = false;
  filter();
})();
