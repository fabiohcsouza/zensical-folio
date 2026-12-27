// Folio's small behaviours. Every page is complete without this file.
(() => {
  // Once for each page, also after instant navigation swaps the content.
  const page = () => {
    for (const button of document.querySelectorAll('[data-folio-copy]')) {
      if (!navigator.clipboard) break;
      button.hidden = false;
      button.addEventListener('click', async () => {
        const command = button.parentElement.querySelector('[data-folio-command]').textContent;
        try {
          await navigator.clipboard.writeText(command);
        } catch {
          return; // refused by the browser: the command stays on screen to be selected
        }
        const status = button.closest('.folio-commands').querySelector('[role=status]');
        button.classList.add('is-done');
        status.textContent = button.dataset.done;
        setTimeout(() => {
          button.classList.remove('is-done');
          status.textContent = '';
        }, 1600);
      });
    }

    // "On this page": one fill follows the heading the built-in script marks.
    const list = document.querySelector('[data-md-component=toc]');
    if (list) {
      const mark = () => {
        const link = list.querySelector('.md-nav__link--active');
        list.style.setProperty('--o', link ? 1 : 0);
        if (!link) return;
        list.style.setProperty('--x', `${link.offsetLeft}px`);
        list.style.setProperty('--y', `${link.offsetTop}px`);
        list.style.setProperty('--w', `${link.offsetWidth}px`);
        list.style.setProperty('--h', `${link.offsetHeight}px`);
      };
      list.classList.add('folio-marked');
      new MutationObserver(mark).observe(list, { subtree: true, attributeFilter: ['class'] });
      new ResizeObserver(mark).observe(list);
      mark();
    }

    // A long menu opens with the current page in view.
    const side = document.getElementById('folio-side');
    const show = () => {
      const current = side.querySelector('[aria-current]');
      if (current && current.offsetTop > side.clientHeight - 80) side.scrollTop = current.offsetTop - side.clientHeight / 2;
    };
    if (side) {
      show();
      side.addEventListener('toggle', show);
    }
  };
  if (window.document$) window.document$.subscribe(page);
  else page();

  // The built-in copy button of a code block turns into a check for a moment.
  document.addEventListener('click', ({ target }) => {
    const button = target.closest?.('.md-code__button[data-md-type=copy]');
    if (!button) return;
    button.classList.add('is-done');
    setTimeout(() => button.classList.remove('is-done'), 1600);
  });

  // Caps Lock turns the key into "K", which the built-in shortcut misses: open the
  // search through its button. The lower-case path stays the built-in script's alone.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'K' && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      document.querySelector('.md-search__button')?.click();
    }
  });

  // The search box is in English only: give it the word of its button, in the page's language.
  document.addEventListener('focusin', ({ target }) => {
    const input = target.shadowRoot?.querySelector('input[name=search]');
    const word = document.querySelector('.md-search__button')?.textContent.trim();
    if (!input || !word) return;
    input.placeholder = word;
    input.setAttribute('aria-label', word);
  });
})();
