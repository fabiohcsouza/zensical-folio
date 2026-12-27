// A .folio-slides block: one figure a slide, moved by arrows, dots, keys or a swipe,
// never by itself. Without JS it is a row that scrolls sideways.
(() => {
  const words = document.documentElement.lang.startsWith('pt')
    ? { slides: 'Imagens', prev: 'Imagem anterior', next: 'Próxima imagem' }
    : { slides: 'Pictures', prev: 'Previous picture', next: 'Next picture' };
  const arrow = (name, d) =>
    `<button type="button" data-step="${name === 'prev' ? -1 : 1}" aria-label="${words[name]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;

  const build = (root) => {
    const track = document.createElement('div');
    track.className = 'folio-slides__track';
    track.tabIndex = 0;
    track.setAttribute('role', 'group');
    track.setAttribute('aria-label', words.slides);
    // Inside a content tab Markdown wraps each figure in a <p>: take the figures themselves.
    const figures = root.querySelectorAll('figure');
    track.append(...(figures.length ? figures : root.children));
    root.replaceChildren(track);
    root.dataset.ready = '';
    const count = track.children.length;
    if (count < 2) return;

    const bar = document.createElement('div');
    bar.className = 'folio-slides__bar';
    const dots = Array.from(
      { length: count },
      (_, i) => `<button type="button" class="folio-slides__dot" data-to="${i}" aria-label="${i + 1} / ${count}"></button>`,
    );
    bar.innerHTML = arrow('prev', 'm15 18-6-6 6-6') + dots.join('') + arrow('next', 'm9 18 6-6-6-6');
    root.append(bar);

    let at = 0;
    const mark = (i) => {
      at = i;
      bar.querySelectorAll('[data-to]').forEach((dot, n) => dot.toggleAttribute('aria-current', n === i));
    };
    const go = (i) => {
      mark((i + count) % count);
      const behavior = window.folioLook?.moves() === false ? 'auto' : 'smooth';
      track.scrollTo({ left: at * track.clientWidth, behavior });
    };
    bar.addEventListener('click', ({ target }) => {
      const button = target.closest('button');
      if (button) go(button.dataset.to ? Number(button.dataset.to) : at + Number(button.dataset.step));
    });
    track.addEventListener('keydown', (event) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      go(at + step);
    });
    // A swipe moves the track by itself: the dots follow where it came to rest.
    track.addEventListener('scrollend', () => mark(Math.round(track.scrollLeft / track.clientWidth)));
    mark(0);
  };

  // Once for each page, also after instant navigation swaps the content.
  const page = () => document.querySelectorAll('.folio-slides:not([data-ready])').forEach(build);
  if (window.document$) window.document$.subscribe(page);
  else page();
})();
