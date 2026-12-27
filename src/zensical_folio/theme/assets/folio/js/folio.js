// Folio's small behaviours. Every page is complete without this file.
(() => {
  // Colors for the home terminal and the install commands, with the classes of the code blocks.
  const put = (parent, cls, text) => {
    if (!text) return;
    const node = document.createElement('span');
    if (cls) node.className = cls;
    node.textContent = text;
    parent.append(node);
  };
  const shell = (parent, text) => {
    for (let at = 0; at < text.length; ) {
      const rest = text.slice(at);
      const before = text.slice(0, at).trimEnd();
      let m;
      let cls = null;
      if ((m = /^\s+/.exec(rest))) cls = null;
      else if ((m = /^(?:"(?:[^"\\]|\\.)*"|'[^']*')/.exec(rest))) cls = 's2';
      else if ((m = /^\$\{?[\w]+\}?/.exec(rest))) cls = 'nv';
      else if ((m = /^--?[\w-]+/.exec(rest))) cls = 'nb';
      else if ((m = /^#.*/.exec(rest))) cls = 'c1';
      else if ((m = /^\d+(?:\.\d+)?\b/.exec(rest))) cls = 'mi';
      else if ((m = /^[\w./-]+/.exec(rest))) cls = !before || /[|&;]$/.test(before) ? 'nf' : null;
      else m = [rest[0]];
      put(parent, cls, m[0]);
      at += m[0].length;
    }
  };
  // Pygments colors only shell builtins: a line starting with any other command comes out
  // plain, so it is painted here.
  const commands = () => {
    for (const code of document.querySelectorAll(':is(.language-bash, .language-sh, .language-shell) pre:not(.folio-terminal) > code:not([data-painted])')) {
      code.dataset.painted = '';
      if (code.textContent.includes('<<')) continue; // here-document: not commands
      for (const line of code.querySelectorAll(':scope > span')) {
        const nodes = [...line.childNodes].filter((n) => n.nodeName !== 'A');
        const first = nodes.find((n) => n.textContent.trim());
        if (!first || first.nodeType !== Node.TEXT_NODE) continue; // Pygments knew it
        const text = nodes.map((n) => n.textContent).join('');
        const body = text.replace(/\n$/, '');
        nodes.forEach((n) => n.remove());
        shell(line, body);
        put(line, null, text.slice(body.length));
      }
    }
  };
  const value = (parent, text) => {
    let m;
    if ((m = /^(?:"(?:[^"\\]|\\.)*"|'[^']*')/.exec(text))) put(parent, 's2', m[0]);
    else if ((m = /^(?:true|false)\b/.exec(text))) put(parent, 'kc', m[0]);
    else if ((m = /^\d+(?:\.\d+)?\b/.exec(text))) put(parent, 'mi', m[0]);
    else m = null;
    const rest = text.slice(m ? m[0].length : 0);
    const comment = rest.search(/\s#/);
    if (comment === -1) put(parent, null, rest);
    else {
      put(parent, null, rest.slice(0, comment + 1));
      put(parent, 'c1', rest.slice(comment + 1));
    }
  };
  const toml = (parent, text) => {
    let m;
    if ((m = /^(\s*)(\[\[?[^\]\s]+\]?\])(\s*)(#.*)?$/.exec(text))) {
      put(parent, null, m[1]);
      put(parent, 'k', m[2]);
      put(parent, null, m[3]);
      put(parent, 'c1', m[4]);
      return true;
    }
    if ((m = /^(\s*)([\w.-]+)(\s*)(=)(\s*)(.*)$/.exec(text))) {
      put(parent, null, m[1]);
      put(parent, 'n', m[2]);
      put(parent, null, m[3]);
      put(parent, 'o', m[4]);
      put(parent, null, m[5]);
      value(parent, m[6]);
      return true;
    }
    return false;
  };
  // One span for each character, so CSS can show them one after the other.
  const type = (lines) => {
    let at = 0;
    for (const line of lines) {
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) texts.push(walker.currentNode);
      for (const text of texts) {
        text.replaceWith(
          ...[...text.data].map((char) => {
            const node = document.createElement('i');
            node.textContent = char;
            node.style.setProperty('--at', at++);
            return node;
          }),
        );
      }
    }
  };
  const paint = () => {
    commands();
    for (const line of document.querySelectorAll('.folio-terminal code > span:not([data-painted])')) {
      const text = line.textContent;
      const nl = text.endsWith('\n') ? '\n' : '';
      const body = text.slice(0, text.length - nl.length);
      line.textContent = '';
      line.dataset.painted = '';
      if (line.classList.contains('folio-terminal__cmd') && body.startsWith('$ ')) {
        put(line, 'gp', '$ ');
        shell(line, body.slice(2));
        put(line, null, nl);
      } else if (toml(line, body)) {
        put(line, null, nl);
      } else {
        line.textContent = text;
      }
    }
    for (const terminal of document.querySelectorAll('.folio-terminal:not([data-typed])')) {
      terminal.dataset.typed = '';
      type(terminal.querySelectorAll('code > span'));
    }
    for (const command of document.querySelectorAll('[data-folio-command]:not([data-painted])')) {
      const text = command.textContent;
      command.textContent = '';
      command.dataset.painted = '';
      shell(command, text);
    }
  };

  // Once for each page, also after instant navigation swaps the content.
  const page = () => {
    paint();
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

  // Before typing, the panel lists the pages in the menu's order; typing shows the results.
  const pages = (root, input) => {
    const menu = document.querySelector('.folio-nav > ul:not(.folio-nav__links)');
    if (!menu) return;
    const list = document.createElement('nav');
    list.dataset.folio = '';
    list.setAttribute('aria-label', input.placeholder);
    const copy = menu.cloneNode(true);
    // The menu's addresses are relative to this page: make them whole, outside its document.
    for (const link of copy.querySelectorAll('a')) link.href = link.href;
    list.append(copy);
    root.querySelector('nav[data-folio]')?.remove();
    input.parentElement.parentElement.after(list);
    if (root.querySelector('style[data-folio]')) return;
    const style = document.createElement('style');
    style.dataset.folio = '';
    const empty = 'div:has(> div > input:placeholder-shown)';
    style.textContent = `
      nav[data-folio] { display: none; flex: 1; min-height: 0; overflow-y: auto; padding: .5rem; }
      ${empty} ~ nav[data-folio] { display: block; }
      ${empty} + nav[data-folio] ~ div { display: none; }
      nav[data-folio] ul { margin: 0; padding: 0; list-style: none; }
      nav[data-folio] ul ul ul { padding-left: .6rem; }
      nav[data-folio] span { display: block; padding: .6rem .6rem .2rem; font-size: .6rem; color: var(--muted); }
      nav[data-folio] a { display: block; padding: .4rem .6rem; border-radius: .4rem; font-size: .7rem; color: var(--text); text-decoration: none; }
      nav[data-folio] a:is(:hover, :focus-visible) { background: var(--fill); }
      nav[data-folio] a[aria-current] { font-weight: 700; }
      nav[data-folio] a { outline: 0 !important; }
      /* No borders in the panel: its fill already sets it apart. */
      dialog > div:last-child, dialog > div:last-child > div + div, ${empty},
      div:has(> div > input) { border: 0 !important; }`;
    root.append(style);
    root.addEventListener('keydown', (event) => {
      const field = root.querySelector('input[name=search]');
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (!step || field.value) return;
      const stops = [field, ...root.querySelectorAll('nav[data-folio] a')];
      event.preventDefault();
      event.stopPropagation();
      stops[(stops.indexOf(root.activeElement) + step + stops.length) % stops.length].focus();
    }, true);
  };

  // The search box is in English only: give it the word of its button, in the page's language.
  document.addEventListener('focusin', ({ target }) => {
    const input = target.shadowRoot?.querySelector('input[name=search]');
    const word = document.querySelector('.md-search__button')?.textContent.trim();
    if (!input || !word) return;
    input.placeholder = word;
    input.setAttribute('aria-label', word);
    pages(target.shadowRoot, input);
  });
})();
