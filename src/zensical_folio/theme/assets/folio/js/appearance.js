// The Appearance panel. The choices themselves are read and applied in <head>.
(() => {
  const look = window.folioLook;
  const panel = document.getElementById('folio-look');
  const button = document.querySelector('[popovertarget=folio-look]');
  if (!look || !button || !panel?.showPopover) return;
  button.hidden = false;
  const motion = panel.querySelector('[role=switch]');
  const modes = panel.querySelector('[data-md-component=palette]');
  const hint = panel.querySelector('[data-accent-name]');

  // The chosen accent's name, at the right end of the "Accent" title line.
  const accentName = () => {
    const chosen = panel.querySelector('input[name=folio-accent]:checked');
    if (hint && chosen) hint.textContent = chosen.getAttribute('aria-label');
  };

  const sync = () => {
    for (const input of panel.querySelectorAll('input[name^=folio-]')) {
      input.checked = input.value === look.get(input.name.slice(6));
    }
    motion.checked = look.moves();
    accentName();
    // The built-in script stores the mode but checks no radio.
    let index = 0;
    try { index = __md_get('__palette')?.index ?? 0; } catch {}
    const mode = modes?.querySelectorAll('input')[index];
    if (mode) mode.checked = true;
  };

  panel.addEventListener('toggle', (event) => {
    button.setAttribute('aria-expanded', event.newState === 'open');
    if (event.newState === 'open') sync();
  });
  panel.addEventListener('change', ({ target }) => {
    if (target === motion) look.set('motion', motion.checked ? 'on' : 'off');
    else if (target.name.startsWith('folio-')) look.set(target.name.slice(6), target.value);
    if (target.name === 'folio-accent') accentName();
  });
  panel.querySelector('.folio-look__reset').addEventListener('click', () => {
    look.reset();
    sync();
    // Last: with the cross-fade the built-in script stores the mode a frame later.
    modes?.querySelector('[data-md-color-media="(prefers-color-scheme)"]')?.click();
  });

  // Light and dark cross-fade: hold the change back until the old page is captured.
  let replay = false;
  modes?.addEventListener('change', (event) => {
    if (replay || !look.moves() || !document.startViewTransition) return;
    event.stopPropagation();
    const { target } = event;
    const transition = document.startViewTransition(() => {
      replay = true;
      target.dispatchEvent(new Event('change', { bubbles: true }));
      replay = false;
    });
    // A quick second click skips this cross-fade: the change still runs, `ready` rejects.
    transition.ready.catch(() => {});
  }, true);
})();
