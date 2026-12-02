// Разделы: работы (фильтры + страницы), новости, ссылки, шапка и подсветка раздела при прокрутке
(() => {
  const D = window.SITE_DATA, I = window.SITE_I18N, root = document.documentElement;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const lang = () => (root.lang === 'en' ? 'en' : 'ru');
  const T = k => I[lang()][k] ?? k;
  const tr = v => (v && typeof v === 'object' ? v[lang()] ?? v.ru ?? '' : v ?? '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COLORS = { plugin: ['#1c2c58', '#3a1b2e'], datapack: ['#14392f', '#1c2c58'], resourcepack: ['#3a2a14', '#2e1b3a'], shader: ['#2a1b4d', '#0f3a4a'] };
  const NAMES = { github: 'GitHub', modrinth: 'Modrinth', telegram: 'Telegram', youtube: 'YouTube', discord: 'Discord', url: 'Link' };
  const PAGE = 10;                                  // карточек на странице (5 колонок × 2 ряда)
  let type = 'all', page = 0;

  function renderWorks() {
    const types = [...new Set(D.works.map(w => w.type))];
    const list = D.works.filter(w => type === 'all' || w.type === type);
    const pages = Math.max(1, Math.ceil(list.length / PAGE));
    page = Math.min(page, pages - 1);
    $('#filters').innerHTML = [['all', T('filter_all'), D.works.length], ...types.map(t => [t, T('type_' + t), D.works.filter(w => w.type === t).length])]
      .map(([id, name, n]) => `<button type="button" data-type="${id}" aria-pressed="${id === type}">${esc(name)}<sup>${n}</sup></button>`).join('');
    $('#grid').innerHTML = list.slice(page * PAGE, page * PAGE + PAGE).map(w => {
      const [c1, c2] = COLORS[w.type] || COLORS.plugin;
      const links = Object.entries(w.links || {}).filter(([, u]) => u)
        .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${NAMES[k] || esc(k)}</a>`).join('');
      const pic = w.img ? `<img class="cover" src="${esc(w.img)}" alt="">` : `<img src="assets/icons/${w.icon || 'java'}.svg" alt="">`;
      return `<article class="card"><div class="thumb" style="--c1:${c1};--c2:${c2}">${pic}<span class="tag">${esc(T('type_' + w.type))}</span></div>` +
        `<div class="card-body"><h3>${esc(tr(w.title))}</h3><p>${esc(tr(w.text))}</p>${links ? `<div class="card-links">${links}</div>` : ''}</div></article>`;
    }).join('');
    $('#pager').hidden = pages < 2;
    $('#pageInfo').textContent = `${page + 1} / ${pages}`;
    $('#prev').disabled = page === 0;
    $('#next').disabled = page >= pages - 1;
  }
  $('#filters').addEventListener('click', e => { const b = e.target.closest('[data-type]'); if (b) { type = b.dataset.type; page = 0; renderWorks(); } });
  $('#prev').addEventListener('click', () => { page--; renderWorks(); });
  $('#next').addEventListener('click', () => { page++; renderWorks(); });

  function renderNews() {
    const fmt = new Intl.DateTimeFormat(lang() === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#newsGrid').innerHTML = [...D.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).map(n => {
      const tag = n.url ? 'a' : 'div';
      return `<${tag} class="post"${n.url ? ` href="${esc(n.url)}" target="_blank" rel="noopener"` : ''}><time datetime="${n.date}">${fmt.format(new Date(n.date))}</time>` +
        `<h3>${esc(tr(n.title))}</h3><p>${esc(tr(n.text))}</p></${tag}>`;
    }).join('');
  }

  // ссылки на соцсети из SITE_DATA.links
  $$('[data-link]').forEach(a => {
    const l = D.links[a.dataset.link]; if (!l) return;
    a.href = l.url || '#';
    if (l.url) { a.target = '_blank'; a.rel = 'noopener'; }
    const h = a.querySelector('[data-handle]'); if (h) h.textContent = l.handle;
  });
  $('#year').textContent = new Date().getFullYear();

  // шапка: при прокрутке голова переезжает в панель; подсветка текущего раздела
  const secs = $$('main > section');
  const marks = $$('[data-sec]');
  function onScroll() {
    $('#topbar').classList.toggle('scrolled', scrollY > 60);
    const mid = scrollY + innerHeight * 0.4;
    let cur = secs[0].id;
    secs.forEach(s => { if (s.offsetTop <= mid) cur = s.id; });
    marks.forEach(a => a.classList.toggle('active', a.dataset.sec === cur));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  document.addEventListener('langchange', () => { renderWorks(); renderNews(); });
  renderWorks(); renderNews(); onScroll();
})();
