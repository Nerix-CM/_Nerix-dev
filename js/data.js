// Данные сайта: проекты, новости, ссылки. Текст — строкой или {ru:'…', en:'…'}.
// Пустой url = ссылка пока не показывается. Замени заглушки на свои данные.
window.SITE_DATA = {
  links: {
    telegram: { url: '', handle: '@your_telegram' },
    github:   { url: '', handle: '_Nerix' },
    modrinth: { url: '', handle: '_Nerix' },
    discord:  { url: '', handle: 'your_discord' }
  },
  // type: plugin | datapack | resourcepack | shader (фильтры строятся сами). img: 'assets/works/x.png' (16:9) — необязательно.
  works: [
    { type: 'plugin', icon: 'java', title: 'NameCM',
      text: { ru: 'Кастомные ники, тексты входа и выхода, PlaceholderAPI. Paper 1.21–26.2.', en: 'Custom nicknames, join/quit messages, PlaceholderAPI. Paper 1.21–26.2.' },
      links: { github: '', modrinth: '' } },
    { type: 'plugin', icon: 'java', title: 'RestartCM',
      text: { ru: 'Перезагрузка серверов с отсчётом. Velocity и Paper в одном jar.', en: 'Server restarts with a countdown. Velocity and Paper in a single jar.' },
      links: { github: '', modrinth: '' } },
    { type: 'datapack', icon: 'shell', title: { ru: 'Название датапака', en: 'Datapack name' },
      text: { ru: 'Короткое описание проекта в одну-две строки.', en: 'A short one or two line project description.' }, links: {} },
    { type: 'resourcepack', icon: 'git', title: { ru: 'Название ресурспака', en: 'Resource pack name' },
      text: { ru: 'Короткое описание проекта в одну-две строки.', en: 'A short one or two line project description.' }, links: {} },
    { type: 'shader', icon: 'glsl', title: { ru: 'Название шейдера', en: 'Shader name' },
      text: { ru: 'Короткое описание проекта в одну-две строки.', en: 'A short one or two line project description.' }, links: {} }
  ],
  news: [
    { date: '2026-12-01', title: { ru: 'Запуск сайта', en: 'Site launch' },
      text: { ru: 'Первая версия сайта: проекты, новости и контакты.', en: 'First version of the site: projects, news and contacts.' } },
    { date: '2026-11-20', title: { ru: 'Пример новости', en: 'Sample post' },
      text: { ru: 'Здесь будет текст новости: пара предложений о том, что нового.', en: 'News text goes here: a couple of sentences about what is new.' } },
    { date: '2026-11-10', title: { ru: 'Пример новости', en: 'Sample post' },
      text: { ru: 'Здесь будет текст новости: пара предложений о том, что нового.', en: 'News text goes here: a couple of sentences about what is new.' } }
  ]
};
