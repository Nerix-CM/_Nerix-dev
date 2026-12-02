// Локализация RU/EN. Выбор хранится в localStorage (работает и на GitHub Pages).
(() => {
  const KEY = window.SITE_CONFIG.storageKey;
  const T = {
    ru: {
      title: '_Nerix', brand: 'Перезагрузить сайт', langLabel: 'Язык', navLabel: 'Разделы сайта', prev: 'Назад', next: 'Вперёд',
      nav_home: 'Главная', nav_works: 'Работы', nav_news: 'Новости', nav_contacts: 'Контакты',
      works_title: 'Мои *работы*', news_title: 'Последние *новости*', contacts_title: 'Где меня *найти*?',
      contacts_text: 'Пишу плагины для Minecraft-серверов на Java. С вопросами и заказами пиши в личные сообщения.',
      btn_tg: 'Написать в Telegram', btn_dc: 'Discord',
      filter_all: 'Все', type_plugin: 'Плагин', type_datapack: 'Датапак', type_resourcepack: 'Ресурспак', type_shader: 'Шейдер',
      c_telegram: 'Канал с новостями и проектами', c_github: 'Исходный код моих плагинов',
      c_modrinth: 'Мои плагины и их скачивание', c_discord: 'Общение и связь со мной'
    },
    en: {
      title: '_Nerix', brand: 'Reload site', langLabel: 'Language', navLabel: 'Site sections', prev: 'Previous', next: 'Next',
      nav_home: 'Home', nav_works: 'Works', nav_news: 'News', nav_contacts: 'Contacts',
      works_title: 'My *projects*', news_title: 'Latest *news*', contacts_title: 'Where to *find* me?',
      contacts_text: 'I write plugins for Minecraft servers in Java. For questions and orders, send me a private message.',
      btn_tg: 'Message on Telegram', btn_dc: 'Discord',
      filter_all: 'All', type_plugin: 'Plugin', type_datapack: 'Datapack', type_resourcepack: 'Resource pack', type_shader: 'Shader',
      c_telegram: 'News and projects channel', c_github: 'Source code of my plugins',
      c_modrinth: 'My plugins and downloads', c_discord: 'Chat and contact me'
    }
  };
  window.SITE_I18N = T;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = l => { try { localStorage.setItem(KEY, l); } catch {} };
  const all = s => document.querySelectorAll(s);

  function apply(lang) {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    all('[data-i18n]').forEach(el => el.textContent = t[el.dataset.i18n]);
    all('[data-i18n-html]').forEach(el => el.innerHTML = t[el.dataset.i18nHtml].replace(/\*(.+?)\*/g, '<em>$1</em>'));
    all('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', t[el.dataset.i18nLabel]));
    all('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  const saved = read();
  apply(T[saved] ? saved : (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  all('[data-lang]').forEach(b => b.addEventListener('click', () => { save(b.dataset.lang); apply(b.dataset.lang); }));
})();
