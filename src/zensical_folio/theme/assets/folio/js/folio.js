// Folio's small behaviours. Every page is complete without this file.
(() => {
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

  // The search box is in English only: give it the word of its button, in the page's language.
  document.addEventListener('focusin', ({ target }) => {
    const input = target.shadowRoot?.querySelector('input[name=search]');
    const word = document.querySelector('.md-search__button')?.textContent.trim();
    if (!input || !word) return;
    input.placeholder = word;
    input.setAttribute('aria-label', word);
  });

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
})();
