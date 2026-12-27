// Content pictures open large in one native <dialog>. Without JS they are plain pictures.
(() => {
  if (!window.HTMLDialogElement) return;
  const words = document.documentElement.lang.startsWith('pt')
    ? { open: 'Abrir imagem', close: 'Fechar', prev: 'Imagem anterior', next: 'Próxima imagem' }
    : { open: 'Open picture', close: 'Close', prev: 'Previous picture', next: 'Next picture' };
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const button = (name, d) => `<button type="button" class="zoom__${name}" aria-label="${words[name]}"${name === 'close' ? ' autofocus' : ''}>${icon(d)}</button>`;
  const dialog = document.body.appendChild(document.createElement('dialog'));
  dialog.className = 'zoom';
  dialog.innerHTML = `<img alt="">${button('prev', 'm15 18-6-6 6-6')}${button('next', 'm9 18 6-6-6-6')}${button('close', 'M18 6 6 18M6 6l12 12')}`;
  const large = dialog.querySelector('img');
  let pictures = [];
  let group = [];
  let at = 0;
  let from;

  // The large picture travels between its place in the page and the middle of the window.
  const travel = async (back) => {
    if (window.folioLook?.moves() === false) return;
    try { await large.decode(); } catch { return; }
    const small = group[at].getBoundingClientRect();
    const big = large.getBoundingClientRect();
    if (!small.width || !big.width) return;
    const place = `translate(${small.x + small.width / 2 - big.x - big.width / 2}px, ${small.y + small.height / 2 - big.y - big.height / 2}px) scale(${small.width / big.width}, ${small.height / big.height})`;
    const frames = [{ transform: place }, { transform: 'none' }];
    if (back) frames.reverse();
    await large.animate(frames, { duration: 180, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: back ? 'forwards' : 'none' }).finished;
  };
  const show = (i) => {
    at = (i + group.length) % group.length;
    large.src = group[at].currentSrc || group[at].src;
    large.alt = group[at].alt;
    dialog.setAttribute('aria-label', group[at].alt);
  };
  const open = (img) => {
    from = img;
    // Only the pictures on show: the other scheme's and closed tabs' stay out.
    group = pictures.filter((other) => other.offsetParent);
    dialog.classList.toggle('is-single', group.length < 2);
    show(group.indexOf(img));
    dialog.showModal();
    travel(false);
  };
  const shut = async () => {
    await travel(true);
    dialog.close();
    for (const animation of large.getAnimations()) animation.cancel();
  };

  // Once for each page, also after instant navigation swaps the content.
  const page = () => {
    // The address may end in #only-light or ?v=1: test the path alone.
    pictures = [...document.querySelectorAll('.md-typeset img')]
      .filter((img) => /\.(png|jpe?g|webp)$/i.test(img.src.split(/[?#]/)[0]) && !img.closest('a'));
    for (const img of pictures) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `${words.open}: ${img.alt}`);
      img.addEventListener('click', () => open(img));
      img.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        open(img);
      });
    }
  };
  if (window.document$) window.document$.subscribe(page);
  else page();

  dialog.addEventListener('click', (event) => {
    if (event.target.closest('.zoom__prev')) show(at - 1);
    else if (event.target.closest('.zoom__next')) show(at + 1);
    else shut();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    shut();
  });
  dialog.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || group.length < 2) return;
    event.preventDefault();
    show(at + step);
  });
  dialog.addEventListener('close', () => from.focus({ preventScroll: true }));
})();
