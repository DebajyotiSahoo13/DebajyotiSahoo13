(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const saved = localStorage.getItem('deb-theme');
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (_) { /* System preference still works without storage. */ }

  function setTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    label.textContent = dark ? 'Light mode' : 'Dark mode';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#121a1c' : '#faf9f6');
  }
  setTheme(preference || (systemTheme.matches ? 'dark' : 'light'));
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(preference);
    try { localStorage.setItem('deb-theme', preference); } catch (_) { /* Optional persistence. */ }
  });
  systemTheme.addEventListener('change', (event) => {
    if (!preference) setTheme(event.matches ? 'dark' : 'light');
  });

  const status = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const code = document.getElementById(button.dataset.copy);
      try {
        if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied!';
        status.textContent = 'BibTeX copied to clipboard.';
        window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 1800);
      } catch (_) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Text selected — copy manually';
        status.textContent = 'Clipboard access is unavailable. The BibTeX is selected; copy it manually.';
        window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 3500);
      }
    });
  });
})();
