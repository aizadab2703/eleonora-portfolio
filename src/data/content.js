/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit everything here.
 *  `shared` holds links that are the same in every language.
 *  `content.ru` (default) and `content.en` hold all the text.
 *  To change the default language, edit DEFAULT_LANG below.
 * ─────────────────────────────────────────────────────────────
 */

export const DEFAULT_LANG = 'ru'
export const LANGS = ['ru', 'en']

export const shared = {
  email: 'berdibekovaelya05@gmail.com',
  // Add your GitHub profile URL here (e.g. 'https://github.com/username').
  // While empty, GitHub links are hidden everywhere on the site.
  github: '',
  linkedin:
    'https://www.linkedin.com/in/%D1%8D%D0%BB%D0%B5%D0%BE%D0%BD%D0%BE%D1%80%D0%B0-%D0%B1%D0%B5%D1%80%D0%B4%D0%B8%D0%B1%D0%B5%D0%BA%D0%BE%D0%B2%D0%B0-320a9a337/',
  // CV files in /public, one per site language. Set to null to turn the button into "Request CV" (opens an email).
  cvUrl: { ru: '/Eleonora_Berdibekova_CV_RU.pdf', en: '/Eleonora_Berdibekova_CV.pdf' },
}

/* Icons and links per project (same in both languages) */
const projectMeta = {
  smartstock: { icon: 'chart', category: 'ai', featured: true, links: { demo: null, code: null } },
  'ngu-schedule': { icon: 'calendar', category: 'web', links: { demo: null, code: null } },
  'restaurant-db': { icon: 'database', category: 'db', links: { demo: null, code: null } },
  currency: { icon: 'phone', category: 'mobile', links: { demo: null, code: null } },
  'ai-automation': { icon: 'sparkles', category: 'web', links: { demo: null, code: null } },
}

/* Category of each "additional academic project", in the same order as academicProjects */
export const academicCategories = ['game', 'game', 'game', 'web', 'python']
/* Order of categories in charts and filters (colour follows this order) */
export const categoryOrder = ['web', 'game', 'ai', 'db', 'mobile', 'python']
/* Tags that describe a project type rather than a technology (hidden in the technology matrix) */
export const notTech = ['Веб-приложение', 'Мобильная разработка', 'Web App', 'Mobile']
const withMeta = (list) => list.map((p) => ({ ...p, ...projectMeta[p.id] }))

/* ═══════════════════════════ RUSSIAN ═══════════════════════════ */
const ru = {
  meta: {
    title: 'Элеонора Бердибекова — начинающий разработчик ПО',
    description:
      'Портфолио Элеоноры Бердибековой, студентки Нарынского государственного университета: веб-разработка, React, базы данных и машинное обучение.',
  },
  ui: {
    skip: 'Перейти к содержанию',
    hire: 'Связаться',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    langLabel: 'Язык сайта',
    viewProjects: 'Смотреть проекты',
    contactMe: 'Связаться со мной',
    downloadCv: 'Скачать резюме',
    requestCv: 'Запросить резюме',
    cvSubject: 'Запрос резюме — Элеонора Бердибекова',
    openTo: 'Открыта к',
    status: 'Открыта к junior-позициям и стажировкам',
    profileSummary: 'Кратко обо мне',
    keyFeatures: 'Ключевые возможности',
    technologies: 'Технологии',
    liveDemo: 'Демо',
    sourceCode: 'Исходный код',
    moreProjects: 'Другие учебные проекты',
    areas: 'С чем я познакомилась',
    lifeAbroad: 'Жизнь в Польше',
    whatItGave: 'Что мне это дало',
    group: 'Группа',
    approach: 'Мой подход к работе',
    education: 'Образование',
    interests: 'Интересы',
    languages: 'Языки',
    location: 'Местоположение',
    viewCode: 'Мой код',
    form: {
      title: 'Написать сообщение',
      name: 'Ваше имя',
      email: 'Email',
      message: 'Сообщение',
      send: 'Отправить сообщение',
      errName: 'Пожалуйста, введите имя.',
      errEmail: 'Пожалуйста, введите корректный email.',
      errMessage: 'Пожалуйста, напишите хотя бы короткое сообщение.',
      subject: 'Сообщение с сайта-портфолио от',
      sentTitle: 'Почти готово',
      sentText:
        'Должно открыться ваше почтовое приложение с готовым сообщением — осталось нажать «Отправить». Если оно не открылось, напишите на',
      again: 'Написать ещё одно сообщение',
    },
    footer: 'Сайт создан на React',
    toTop: 'Наверх',
  },
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'skills', label: 'Навыки' },
    { id: 'projects', label: 'Проекты' },
    { id: 'experience', label: 'Опыт' },
    { id: 'education', label: 'Образование' },
    { id: 'contact', label: 'Контакты' },
  ],
  profile: {
    name: 'Элеонора Бердибекова',
    firstName: 'Элеонора',
    lastName: 'Бердибекова',
    title: 'Начинающий разработчик ПО',
    location: 'Нарын, Кыргызстан',
    intro:
      'Студентка 4 курса Нарынского государственного университета по направлению «Информатика и вычислительная техника». Создаю веб-приложения, проектирую понятные интерфейсы и изучаю, как машинное обучение помогает решать реальные бизнес-задачи.',
    philosophy:
      'Мне нравится превращать идеи в работающие цифровые продукты, сочетая технологии, креативность и логическое мышление.',
    openTo: [
      'Junior Frontend-разработчик',
      'Junior веб-разработчик',
      'Стажировка в разработке ПО',
      'Junior UI/UX-дизайнер',
      'Стажировка в области данных и ИИ',
    ],
    facts: [
      { icon: 'edu', label: 'Образование', value: 'Нарынский государственный университет', sub: 'Информатика и вычислительная техника · 4 курс' },
      { icon: 'chart', label: 'Дипломный проект', value: 'SmartStock AI', sub: 'Прогнозирование продаж и управление запасами с помощью ML' },
      { icon: 'plane', label: 'Международная стажировка', value: 'GREEN CROPS, Польша', sub: 'Производственная практика · 2026' },
      { icon: 'lang', label: 'Языки', value: 'Кыргызский · Русский · Турецкий · Английский', sub: 'Кыргызский — родной, русский — свободно' },
    ],
  },
  about: {
    eyebrow: '01 — Обо мне',
    title: ['Код, дизайн ', { em: 'и' }, ' любопытство'],
    lead: [
      'Я студентка из Нарына, и мне нравится момент, когда идея превращается в работающий продукт. Моя работа — на стыке ',
      { em: 'разработки ПО' },
      ', ',
      { em: 'продуманного дизайна' },
      ' и ',
      { em: 'искусственного интеллекта' },
      '.',
    ],
    paragraphs: [
      'В университетских проектах я создавала веб-приложения, Android-приложение, реляционные базы данных и систему машинного обучения для дипломной работы. Работа администратором ресторана и в розничной торговле показала мне, как устроен бизнес изнутри, поэтому мне особенно интересно ПО для автоматизации реальных бизнес-процессов.',
      'Сейчас я ищу первую профессиональную возможность в IT, где смогу приносить пользу, учиться у опытных инженеров и продолжать расти.',
    ],
  },
  interests: [
    'Frontend-разработка',
    'Разработка на React',
    'UI/UX-дизайн',
    'Искусственный интеллект',
    'Машинное обучение',
    'Разработка баз данных',
    'Автоматизация бизнес-процессов',
    'Веб-приложения',
  ],
  languages: [
    { name: 'Кыргызский', level: 'Родной', full: true },
    { name: 'Русский', level: 'Свободно', full: true },
    { name: 'Турецкий', level: 'Средний · B1–B2', cefr: [2, 3] },
    { name: 'Английский', level: 'Начальный · A1–A2', cefr: [0, 1] },
  ],
  skills: {
    eyebrow: '02 — Навыки',
    title: ['Инструменты, с которыми я ', { em: 'создаю' }],
    intro: 'Технологии, которые я использовала в учебных и практических проектах, сгруппированные по задачам.',
    groups: [
      { title: 'Программирование', icon: 'code', note: 'Языки, которые я использую в учёбе и личных проектах', items: ['JavaScript', 'Python', 'Java'] },
      { title: 'Frontend', icon: 'layers', note: 'Создание адаптивных интерактивных интерфейсов', items: ['HTML', 'CSS', 'JavaScript', 'React', 'UI/UX-дизайн'] },
      { title: 'Базы данных', icon: 'database', note: 'Моделирование данных и проектирование реляционных структур', items: ['SQL', 'Проектирование БД', 'Microsoft Access'] },
      { title: 'Инструменты', icon: 'wrench', note: 'Среды для разработки, мобильных приложений, сетей и 3D', items: ['Visual Studio Code', 'Android Studio', 'Cisco Packet Tracer', 'Blender'] },
      { title: 'ИИ и данные', icon: 'brain', note: 'Применяю в дипломном проекте по прогнозированию продаж', items: ['Основы машинного обучения', 'Python', 'Анализ спроса'] },
    ],
  },
  projectsSection: {
    eyebrow: '03 — Проекты',
    title: ['Избранные ', { em: 'работы' }],
    intro: 'Учебные и личные проекты в области машинного обучения, веб-разработки, мобильных приложений и баз данных.',
  },
  projects: withMeta([
    {
      id: 'smartstock',
      label: 'Дипломный проект',
      name: 'SmartStock AI',
      tagline: 'Прогнозирование продаж и управление запасами с помощью машинного обучения',
      fullTitle:
        'Разработка веб-приложения для прогнозирования продаж и управления товарными запасами с использованием методов машинного обучения',
      description:
        'Интеллектуальная платформа, которая прогнозирует продажи, анализирует запасы и подсказывает, что и когда закупать, помогая бизнесу избегать как дефицита, так и излишков.',
      tech: ['React', 'Python', 'Машинное обучение', 'SQL', 'Аналитика данных'],
      features: [
        'Прогнозирование продаж с помощью ML',
        'Аналитика запасов',
        'ABC/XYZ-анализ',
        'Умные рекомендации по закупкам',
        'Выявление дефицита товаров',
        'Анализ спроса',
        'Отчёты в PDF и Excel',
        'Уведомления',
        'Роли пользователей',
      ],
    },
    {
      id: 'ngu-schedule',
      label: 'Веб-приложение',
      name: 'Система управления расписанием НГУ',
      tagline: 'Платформа расписания университета для студентов и администраторов',
      description:
        'Веб-приложение, в котором студенты входят в систему и видят расписание своей группы, а администраторы управляют занятиями, преподавателями и аудиториями из одной панели.',
      tech: ['JavaScript', 'React', 'SQL', 'Веб-приложение'],
      features: [
        'Авторизация студентов',
        'Расписание по группам',
        'Панель администратора',
        'Управление занятиями',
        'Управление преподавателями',
        'Управление аудиториями',
        'Редактирование расписания',
      ],
    },
    {
      id: 'restaurant-db',
      label: 'Проект базы данных',
      name: 'База данных ресторана',
      tagline: 'Реляционная база данных для ежедневной работы ресторана',
      description:
        'База данных в Microsoft Access, моделирующая весь рабочий процесс ресторана — от бронирований и заказов до оплат и смен персонала. В её основе — мой собственный опыт администратора ресторана.',
      tech: ['Microsoft Access', 'SQL', 'Проектирование БД'],
      features: ['Клиенты', 'Позиции меню', 'Заказы и детали заказов', 'Сотрудники', 'Бронирования', 'Оплаты', 'Смены сотрудников'],
    },
    {
      id: 'currency',
      label: 'Android-приложение',
      name: 'Конвертер валют для Android',
      tagline: 'Android-приложение на Java для повседневной конвертации валют',
      description:
        'Мобильное приложение, созданное в Android Studio: конвертирует пять валют региона, хранит историю конвертаций и показывает таблицу курсов.',
      tech: ['Java', 'Android Studio', 'Мобильная разработка'],
      features: ['Конвертация валют', 'USD, KGS, EUR, KZT, RUB', 'История конвертаций', 'Таблица курсов валют'],
    },
    {
      id: 'ai-automation',
      label: 'Лендинг',
      name: 'Сайт об ИИ и автоматизации',
      tagline: 'Интерактивный лендинг об искусственном интеллекте и автоматизации',
      description:
        'Современный адаптивный лендинг с интерактивным генератором на JavaScript, эффектом glassmorphism и плавными анимациями.',
      tech: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
      features: ['Интерактивный генератор на JavaScript', 'Glassmorphism', 'Современный интерфейс', 'Анимации', 'Адаптивная вёрстка'],
    },
  ]),
  academicProjects: [
    'Шахматы',
    'Крестики-нолики',
    'Игра на реакцию для двух игроков',
    'Интерактивный сайт магазина игрушек',
    'Многопроцессность в Python',
  ],
  experience: {
    eyebrow: '04 — Опыт',
    title: ['Опыт за пределами ', { em: 'аудитории' }],
    intro: 'Международная стажировка в агротехе и практическая работа, которая показала мне, как устроен бизнес.',
  },
  internship: {
    eyebrow: 'Международная стажировка',
    company: 'GREEN CROPS',
    role: 'Университетская производственная практика',
    location: 'Польша',
    period: '2026',
    description:
      'Прошла международную стажировку в сельскохозяйственной производственной компании и увидела на практике, как цифровые технологии применяются в современном сельском хозяйстве.',
    areas: [
      'Сельскохозяйственное производство',
      'Сбор и переработка салатов',
      'Эскариоль, айсберг и радиккьо',
      'Сельскохозяйственная техника',
      'Технологии GPS/GNSS',
      'Сельскохозяйственные дроны',
      'IoT-датчики',
      'Мониторинг почвы',
      'Системы орошения',
      'SCADA-мониторинг',
      'Сбор агроданных',
    ],
    culture:
      'Жизнь и работа в Польше научили меня быстро адаптироваться к новой стране, новой языковой среде и международной команде. Этот опыт укрепил мою самостоятельность и показал, как технологии, данные и люди работают вместе на реальном производстве.',
  },
  work: [
    {
      role: 'Администратор ресторана',
      context: 'Управление рестораном',
      points: [
        'Координировала команду и организовывала ежедневную работу',
        'Работала с гостями, бронированиями и качеством обслуживания',
        'Разобралась, как в бизнесе связаны заказы, персонал и оплаты',
      ],
    },
    {
      role: 'Кассир супермаркета',
      context: 'Обслуживание клиентов в рознице',
      points: [
        'Точно обслуживала покупателей в динамичной среде',
        'Отвечала за расчёты и ежедневную работу с кассой',
        'Развила терпение и ясное общение в условиях нагрузки',
      ],
    },
  ],
  workTakeaway:
    'Эта работа научила меня ответственности, командной работе и пониманию того, как бизнес функционирует изо дня в день. Сегодня я применяю это понимание при создании ПО для автоматизации бизнес-процессов — например, в SmartStock AI и базе данных ресторана.',
  education: {
    eyebrow: '05 — Образование',
    title: ['Где я ', { em: 'учусь' }],
    university: 'Нарынский государственный университет',
    degree: 'Информатика и вычислительная техника',
    status: 'Студентка 4 курса',
    group: 'ИВТ-23',
    location: 'Нарын, Кыргызстан',
    highlights: [
      'Дипломный проект: SmartStock AI — прогнозирование продаж с помощью ML',
      'Веб-проекты, мобильные проекты и проекты баз данных',
      'Практика по компьютерным сетям в Cisco Packet Tracer',
      'Производственная практика за рубежом: GREEN CROPS, Польша',
    ],
  },
  contact: {
    eyebrow: '06 — Контакты',
    cta: 'Давайте создадим что-то значимое вместе.',
    intro:
      'Я открыта к junior-позициям, стажировкам и совместным проектам. Если у вас есть предложение или вы просто хотите познакомиться — буду рада вашему сообщению.',
  },
}

/* ═══════════════════════════ ENGLISH ═══════════════════════════ */
const en = {
  meta: {
    title: 'Eleonora Berdibekova — Aspiring Software Developer',
    description:
      'Portfolio of Eleonora Berdibekova, a Computer Science student at Naryn State University: web development, React, databases and machine learning.',
  },
  ui: {
    skip: 'Skip to content',
    hire: 'Get in touch',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    langLabel: 'Site language',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    downloadCv: 'Download CV',
    requestCv: 'Request CV',
    cvSubject: 'CV request — Eleonora Berdibekova',
    openTo: 'Open to',
    status: 'Open to junior roles & internships',
    profileSummary: 'Profile summary',
    keyFeatures: 'Key features',
    technologies: 'Technologies',
    liveDemo: 'Live demo',
    sourceCode: 'Source code',
    moreProjects: 'More academic projects',
    areas: 'Areas of exposure',
    lifeAbroad: 'Life in Poland',
    whatItGave: 'What it gave me',
    group: 'Group',
    approach: 'My approach to work',
    education: 'Education',
    interests: 'Interests',
    languages: 'Languages',
    location: 'Location',
    viewCode: 'View my code',
    form: {
      title: 'Send a message',
      name: 'Your name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email.',
      errMessage: 'Please write at least a short message.',
      subject: 'Portfolio enquiry from',
      sentTitle: 'Almost there',
      sentText:
        'Your email app should open with the message ready — just press send. If it didn’t open, write to',
      again: 'Write another message',
    },
    footer: 'Designed & built with React',
    toTop: 'Back to top',
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  profile: {
    name: 'Eleonora Berdibekova',
    firstName: 'Eleonora',
    lastName: 'Berdibekova',
    title: 'Aspiring Software Developer',
    location: 'Naryn, Kyrgyzstan',
    intro:
      'Fourth-year Computer Science and Computer Engineering student at Naryn State University. I build web applications, design clean interfaces, and explore how machine learning can solve real business problems.',
    philosophy:
      'I enjoy transforming ideas into functional digital products by combining technology, creativity, and logical thinking.',
    openTo: [
      'Junior Frontend Developer',
      'Junior Web Developer',
      'Software Development Internship',
      'Junior UI/UX',
      'Data & AI Internship',
    ],
    facts: [
      { icon: 'edu', label: 'Education', value: 'Naryn State University', sub: 'Computer Science and Computer Engineering · 4th year' },
      { icon: 'chart', label: 'Diploma project', value: 'SmartStock AI', sub: 'ML sales forecasting & inventory management' },
      { icon: 'plane', label: 'International internship', value: 'GREEN CROPS, Poland', sub: 'University Production Internship · 2026' },
      { icon: 'lang', label: 'Languages', value: 'Kyrgyz · Russian · Turkish · English', sub: 'Native Kyrgyz, fluent Russian' },
    ],
  },
  about: {
    eyebrow: '01 — About me',
    title: ['Code, design ', { em: '&' }, ' curiosity'],
    lead: [
      'I’m a Computer Science student from Naryn who loves the moment an idea becomes a working product. My work sits where ',
      { em: 'software development' },
      ', ',
      { em: 'thoughtful design' },
      ' and ',
      { em: 'artificial intelligence' },
      ' meet.',
    ],
    paragraphs: [
      'Through university projects I’ve built web applications, an Android app, relational databases and a machine-learning system for my diploma. Earlier jobs in restaurant administration and retail taught me how businesses actually operate, which is why I’m especially drawn to software that automates real business processes.',
      'I’m now looking for my first professional opportunity in IT, where I can contribute, learn from experienced engineers and keep growing.',
    ],
  },
  interests: [
    'Frontend Development',
    'React Development',
    'UI/UX Design',
    'Artificial Intelligence',
    'Machine Learning',
    'Database Development',
    'Business Process Automation',
    'Web Applications',
  ],
  languages: [
    { name: 'Kyrgyz', level: 'Native', full: true },
    { name: 'Russian', level: 'Fluent', full: true },
    { name: 'Turkish', level: 'Intermediate · B1–B2', cefr: [2, 3] },
    { name: 'English', level: 'Elementary · A1–A2', cefr: [0, 1] },
  ],
  skills: {
    eyebrow: '02 — Skills',
    title: ['The toolkit I ', { em: 'build' }, ' with'],
    intro: 'Technologies I’ve used in academic and practical projects, grouped by what I use them for.',
    groups: [
      { title: 'Programming', icon: 'code', note: 'Languages used in coursework and personal projects', items: ['JavaScript', 'Python', 'Java'] },
      { title: 'Frontend', icon: 'layers', note: 'Building responsive, interactive interfaces', items: ['HTML', 'CSS', 'JavaScript', 'React', 'UI/UX Design'] },
      { title: 'Databases', icon: 'database', note: 'Modelling data and designing relational structures', items: ['SQL', 'Database Design', 'Microsoft Access'] },
      { title: 'Tools', icon: 'wrench', note: 'Environments for development, mobile, networks and 3D', items: ['Visual Studio Code', 'Android Studio', 'Cisco Packet Tracer', 'Blender'] },
      { title: 'AI & Data', icon: 'brain', note: 'Applied in my diploma project on sales forecasting', items: ['Machine Learning Fundamentals', 'Python', 'Demand Analysis'] },
    ],
  },
  projectsSection: {
    eyebrow: '03 — Featured projects',
    title: ['Selected ', { em: 'work' }],
    intro: 'Academic and personal projects across machine learning, web, mobile and databases.',
  },
  projects: withMeta([
    {
      id: 'smartstock',
      label: 'Diploma Project',
      name: 'SmartStock AI',
      tagline: 'Sales forecasting and inventory management with machine learning',
      fullTitle:
        'Development of a Web Application for Sales Forecasting and Inventory Management Using Machine Learning Methods',
      description:
        'An intelligent inventory platform that predicts future sales, analyses stock, and recommends what to buy and when, helping businesses avoid both shortages and overstock.',
      tech: ['React', 'Python', 'Machine Learning', 'SQL', 'Data Analytics'],
      features: [
        'Machine learning sales forecasting',
        'Inventory analytics',
        'ABC/XYZ analysis',
        'Smart purchasing recommendations',
        'Stock shortage detection',
        'Demand analysis',
        'PDF and Excel reports',
        'Notifications',
        'User roles',
      ],
    },
    {
      id: 'ngu-schedule',
      label: 'Web Application',
      name: 'NGU Schedule Management System',
      tagline: 'A university timetable platform for students and administrators',
      description:
        'A web application that lets students sign in and see their group’s schedule, while administrators manage lessons, teachers and classrooms from one dashboard.',
      tech: ['JavaScript', 'React', 'SQL', 'Web App'],
      features: [
        'Student authentication',
        'Group-based schedules',
        'Administrative dashboard',
        'Lesson management',
        'Teacher management',
        'Classroom management',
        'Schedule editing',
      ],
    },
    {
      id: 'restaurant-db',
      label: 'Database Project',
      name: 'Restaurant Database Management System',
      tagline: 'A relational database covering a restaurant’s daily operations',
      description:
        'A Microsoft Access database modelling the full workflow of a restaurant, from reservations and orders to payments and staff shifts — informed by my own experience working in restaurant administration.',
      tech: ['Microsoft Access', 'SQL', 'Database Design'],
      features: ['Customers', 'Menu items', 'Orders and order details', 'Employees', 'Reservations', 'Payments', 'Employee shifts'],
    },
    {
      id: 'currency',
      label: 'Android App',
      name: 'Android Currency Converter',
      tagline: 'A Java Android app for everyday currency conversion',
      description:
        'A mobile app built in Android Studio that converts between five currencies used across the region, keeps a history of conversions and shows a table of exchange rates.',
      tech: ['Java', 'Android Studio', 'Mobile'],
      features: ['Currency conversion', 'USD, KGS, EUR, KZT, RUB', 'Conversion history', 'Exchange rate table'],
    },
    {
      id: 'ai-automation',
      label: 'Landing Page',
      name: 'AI Automation Website',
      tagline: 'An interactive landing page about AI and automation',
      description:
        'A modern, responsive landing page with an interactive JavaScript generator, glassmorphism styling and smooth animations.',
      tech: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
      features: ['Interactive JavaScript generator', 'Glassmorphism', 'Modern UI', 'Animations', 'Responsive layout'],
    },
  ]),
  academicProjects: [
    'Chess game',
    'Tic-tac-toe',
    'Two-player reaction game',
    'Interactive toy store website',
    'Python multiprocessing exercises',
  ],
  experience: {
    eyebrow: '04 — Experience',
    title: ['Learning beyond the ', { em: 'classroom' }],
    intro: 'An international internship in agri-tech, plus hands-on work that taught me how businesses run.',
  },
  internship: {
    eyebrow: 'International internship',
    company: 'GREEN CROPS',
    role: 'University Production Internship',
    location: 'Poland',
    period: '2026',
    description:
      'Took part in an international internship at an agricultural production company, gaining first-hand exposure to how digital technologies are applied in modern agriculture.',
    areas: [
      'Agricultural production',
      'Salad harvesting and processing',
      'Escarola, iceberg and radicchio products',
      'Agricultural machinery',
      'GPS/GNSS technology',
      'Agricultural drones',
      'IoT sensors',
      'Soil monitoring',
      'Irrigation systems',
      'SCADA monitoring',
      'Agricultural data collection',
    ],
    culture:
      'Living and working in Poland meant adapting quickly to a new country, a new language environment and an international team. It strengthened my independence and showed me how technology, data and people come together in a real production setting.',
  },
  work: [
    {
      role: 'Restaurant Administrator',
      context: 'Restaurant management',
      points: [
        'Coordinated the team and organised daily operations',
        'Handled guests, bookings and service quality',
        'Learned how orders, staff and payments flow through a business',
      ],
    },
    {
      role: 'Supermarket Cashier',
      context: 'Retail customer service',
      points: [
        'Served customers accurately in a fast-paced environment',
        'Took responsibility for payments and daily cash handling',
        'Built patience and clear communication under pressure',
      ],
    },
  ],
  workTakeaway:
    'These roles taught me responsibility, teamwork and how real businesses run day to day — an understanding I now bring to software that automates business processes, like SmartStock AI and my restaurant database.',
  education: {
    eyebrow: '05 — Education',
    title: ['Where I’m ', { em: 'learning' }],
    university: 'Naryn State University',
    degree: 'Computer Science and Computer Engineering',
    status: '4th-year student',
    group: 'IVT-23',
    location: 'Naryn, Kyrgyzstan',
    highlights: [
      'Diploma project: SmartStock AI — ML-based sales forecasting',
      'Web, mobile and database projects across the program',
      'Networking practice with Cisco Packet Tracer',
      'Production internship abroad at GREEN CROPS, Poland',
    ],
  },
  contact: {
    eyebrow: '06 — Contact',
    cta: 'Let’s build something meaningful together.',
    intro:
      'I’m open to junior developer roles, internships and collaborative projects. If you have an opportunity or just want to connect, I’d love to hear from you.',
  },
}


/* Extra text for infographics and charts */
const ruX = {
  stats: [
    { value: 10, label: 'проектов', sub: '5 основных и 5 учебных' },
    { value: 15, label: 'технологий и инструментов', sub: 'от HTML до машинного обучения' },
    { value: 4, label: 'языка', sub: 'кыргызский, русский, турецкий, английский' },
    { value: 1, label: 'международная стажировка', sub: 'GREEN CROPS, Польша · 2026' },
  ],
  art: { forecast: 'Прогноз продаж', stock: 'Запасы', code: 'Код' },
  categories: { ai: 'ИИ и ML', web: 'Веб', db: 'Базы данных', mobile: 'Мобильные', game: 'Игры', python: 'Python' },
  filterAll: 'Все',
  filterLabel: 'Фильтр проектов',
  mix: { title: 'Все проекты по направлениям', note: '10 проектов — основные и учебные' },
  plural: ['проект', 'проекта', 'проектов'],
  shortNames: { smartstock: 'SmartStock', 'ngu-schedule': 'Расписание НГУ', 'restaurant-db': 'БД ресторана', currency: 'Конвертер', 'ai-automation': 'Сайт об ИИ' },
  matrix: {
    title: 'Технологии в проектах',
    intro: 'Где именно я применяла каждую технологию. Наведите на строку или столбец.',
    tech: 'Технология',
    total: 'Всего',
  },
  pipeline: {
    title: 'Как работает SmartStock AI',
    steps: [
      { icon: 'data', t: 'Данные о продажах', d: 'История продаж и остатков' },
      { icon: 'brain', t: 'ML-прогноз', d: 'Модель прогнозирует спрос' },
      { icon: 'grid', t: 'ABC/XYZ-анализ', d: 'Ценность товара и стабильность спроса' },
      { icon: 'cart', t: 'Рекомендации', d: 'Что и когда закупать' },
      { icon: 'file', t: 'Отчёты', d: 'PDF, Excel и уведомления' },
    ],
  },
  abc: {
    title: 'ABC/XYZ-матрица',
    rows: ['A — высокая ценность', 'B — средняя', 'C — низкая'],
    cols: ['X — стабильный спрос', 'Y — колеблется', 'Z — нерегулярный'],
    note: 'Товары группируются по вкладу в продажи и стабильности спроса — так видно, что закупать в первую очередь.',
    high: 'Высокий приоритет',
    low: 'Низкий приоритет',
  },
  forecastCaption: 'Схематичная иллюстрация: факт и прогноз',
  actual: 'Факт',
  predicted: 'Прогноз',
  agri: { title: 'Технологии, которые я увидела на практике', center: 'Агроданные', nodes: ['Дроны', 'IoT-датчики', 'GPS/GNSS', 'SCADA', 'Орошение', 'Почва'] },
  route: { from: 'Нарын', fromSub: 'Кыргызстан', to: 'Польша', toSub: 'GREEN CROPS · 2026' },
  cefrNote: 'Шкала CEFR — для турецкого и английского',
}

const enX = {
  stats: [
    { value: 10, label: 'projects', sub: '5 main and 5 academic' },
    { value: 15, label: 'technologies & tools', sub: 'from HTML to machine learning' },
    { value: 4, label: 'languages', sub: 'Kyrgyz, Russian, Turkish, English' },
    { value: 1, label: 'international internship', sub: 'GREEN CROPS, Poland · 2026' },
  ],
  art: { forecast: 'Sales forecast', stock: 'Stock', code: 'Code' },
  categories: { ai: 'AI & ML', web: 'Web', db: 'Databases', mobile: 'Mobile', game: 'Games', python: 'Python' },
  filterAll: 'All',
  filterLabel: 'Filter projects',
  mix: { title: 'All projects by area', note: '10 projects — main and academic' },
  plural: ['project', 'projects', 'projects'],
  shortNames: { smartstock: 'SmartStock', 'ngu-schedule': 'NGU Schedule', 'restaurant-db': 'Restaurant DB', currency: 'Converter', 'ai-automation': 'AI Website' },
  matrix: {
    title: 'Technologies across projects',
    intro: 'Where I have applied each technology. Hover over a row or column.',
    tech: 'Technology',
    total: 'Total',
  },
  pipeline: {
    title: 'How SmartStock AI works',
    steps: [
      { icon: 'data', t: 'Sales data', d: 'Sales and stock history' },
      { icon: 'brain', t: 'ML forecast', d: 'A model predicts demand' },
      { icon: 'grid', t: 'ABC/XYZ analysis', d: 'Item value and demand stability' },
      { icon: 'cart', t: 'Recommendations', d: 'What to buy and when' },
      { icon: 'file', t: 'Reports', d: 'PDF, Excel and notifications' },
    ],
  },
  abc: {
    title: 'ABC/XYZ matrix',
    rows: ['A — high value', 'B — medium', 'C — low'],
    cols: ['X — stable demand', 'Y — fluctuating', 'Z — irregular'],
    note: 'Items are grouped by their share of sales and how stable their demand is, which shows what to restock first.',
    high: 'High priority',
    low: 'Low priority',
  },
  forecastCaption: 'Schematic illustration: actual vs forecast',
  actual: 'Actual',
  predicted: 'Forecast',
  agri: { title: 'Technologies I saw in practice', center: 'Farm data', nodes: ['Drones', 'IoT sensors', 'GPS/GNSS', 'SCADA', 'Irrigation', 'Soil'] },
  route: { from: 'Naryn', fromSub: 'Kyrgyzstan', to: 'Poland', toSub: 'GREEN CROPS · 2026' },
  cefrNote: 'CEFR scale — for Turkish and English',
}

export const content = { ru: { ...ru, ...ruX }, en: { ...en, ...enX } }
