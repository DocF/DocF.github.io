(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme-toggle');

  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  setTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try {
      localStorage.setItem('appearance', root.dataset.theme);
    } catch (e) { /* Keep the theme for this page only. */ }
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('is-open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.masthead')) toggleMenu(false);
  });

  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const bar = document.querySelector('.masthead');
  function updateLocation() {
    const threshold = bar.offsetHeight + 60;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= threshold) current = i;
    });
    // The last two sections may fit on screen at the same time.
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      const target = links.findIndex(link => link.hash === location.hash);
      current = target >= current ? target : links.length - 1;
    }
    if (links[current].hasAttribute('aria-current')) return;
    links.forEach(link => link.removeAttribute('aria-current'));
    links[current].setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', updateLocation, { passive: true });
  window.addEventListener('resize', updateLocation);
  window.addEventListener('hashchange', updateLocation);

  const copy = document.querySelector('.copy-email');
  if (copy && navigator.clipboard) {
    const address = document.querySelector('.email-row a');
    const status = document.querySelector('.copy-status');
    let reset;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        copy.classList.add('copied');
        status.textContent = 'Copied!';
      } catch (e) {
        window.getSelection().selectAllChildren(address);
        status.textContent = 'Email selected';
      }
      reset = setTimeout(() => {
        status.textContent = '';
        copy.classList.remove('copied');
      }, 1800);
    });
  }

  const more = document.querySelector('.news-toggle');
  const earlier = [...document.querySelectorAll('#updates li')].slice(3);
  if (earlier.length) {
    function expandNews(expanded) {
      earlier.forEach(item => { item.hidden = !expanded; });
      more.setAttribute('aria-expanded', String(expanded));
      more.querySelector('span').textContent = expanded ? 'Show less' : 'Show all';
    }
    more.hidden = false;
    expandNews(false);
    more.addEventListener('click', () => expandNews(more.getAttribute('aria-expanded') !== 'true'));
  }

  const years = document.querySelector('.year-filter select');
  if (years) {
    years.parentElement.hidden = false;
    const papers = document.querySelectorAll('.publication-item');
    function filterPapers() {
      papers.forEach(paper => {
        paper.hidden = years.value !== '' && paper.dataset.year !== years.value;
      });
      updateLocation();
    }
    years.addEventListener('change', filterPapers);
    filterPapers();
  }
  updateLocation();
})();
