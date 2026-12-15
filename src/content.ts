// All texts of the site live here, in Russian and English.
// To change a line on the site, change it in BOTH languages below.

export type Lang = 'ru' | 'en';
export type Color = 'c-peach' | 'c-green' | 'c-blue' | 'c-sun' | 'c-plum' | '';

const base = import.meta.env.BASE_URL;

export const LINKS = {
  email: 'daniel.bedelov.sc@gmail.com',
  github: 'https://github.com/iseed3adpe0ple',
  linkedin: 'https://www.linkedin.com/in/' + encodeURIComponent('дэниел-беделов-326151365'),
  oldSite: 'https://deniyel-bedelov.xo.je',
  plansync: 'https://github.com/iseed3adpe0ple/Web_project',
  siteRepo: 'https://github.com/iseed3adpe0ple/tsis01-24B031697',
  campusRepo: 'https://github.com/iseed3adpe0ple/smart-campus-room-checker',
  campusDemo: 'https://iseed3adpe0ple.github.io/smart-campus-practice-12-code-vs-lowcode/',
  cv: { ru: base + 'cv/CV_Bedelov_RU.pdf', en: base + 'cv/CV_Bedelov_EN.pdf' },
};

// Skills for the "highlight where I used it" filter. `id` is matched against each card's `skills`.
export const SKILLS: { id: string; name: string }[] = [
  { id: 'python', name: 'Python' }, { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' }, { id: 'cpp', name: 'C++' },
  { id: 'django', name: 'Django' }, { id: 'drf', name: 'DRF' },
  { id: 'fastapi', name: 'FastAPI' }, { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'mysql', name: 'MySQL' }, { id: 'redis', name: 'Redis' },
  { id: 'react', name: 'React' }, { id: 'docker', name: 'Docker' },
  { id: 'git', name: 'Git' }, { id: 'linux', name: 'Linux' },
  { id: 'postman', name: 'Postman' }, { id: 'claude', name: 'Claude Code' },
];

export const TICKER = ['Python', 'Django', 'FastAPI', 'PostgreSQL', 'Docker', 'Claude Code',
  'JavaScript', 'React', 'Git', 'SQL', 'Linux', 'C++'];

export type Job = {
  label: string; dates: string; title: string; sub: string;
  bullets: string[]; chips: string[]; skills: string[]; color: Color;
};

export type Project = {
  id: string; color: Color; wide: boolean; skills: string[];
  title: string; short: string; chips: string[];
  shot?: string;
  dialog: {
    label: string; title: string; text: string;
    facts: [string, string][]; bullets?: string[];
    links: { label: string; href: string }[];
  };
};

export type Course = { name: string; now?: boolean };

type Content = {
  meta: { title: string; description: string };
  ui: {
    theme: string; dark: string; light: string; language: string;
    whatIDid: string; showAll: (n: number) => string; collapse: string;
    close: string; more: (name: string) => string; noShot: string;
    copied: string;
  };
  hero: { label: string; first: string; last: string; lead: string; skills: string; download: string };
  status: { title: string; sub: string; langsLabel: string; langs: [string, string][] };
  counter: { label: string; unit: string; sub: string };
  jobs: Job[];
  projects: Project[];
  skills: { label: string; hint: string };
  courses: { label: string; years: string; legend: string; top: Course[]; rest: Course[]; skills: string[] };
  extra: { label: string; title: string; text: string };
  piano: { label: string; title: string; hint: string; notes: string[]; sharps: string[] };
  contact: { label: string; title: string; copy: string };
};

export const content: Record<Lang, Content> = {
  ru: {
    meta: {
      title: 'Дэниел Беделов — разработчик',
      description: 'Дэниел Беделов — студент КБТУ («Информационные системы»), ищу стажировку в разработке.',
    },
    ui: {
      theme: 'Тема', dark: 'Тёмная', light: 'Светлая', language: 'Язык',
      whatIDid: 'Что делал', showAll: n => `Показать все · ${n}`, collapse: 'Свернуть',
      close: 'Закрыть', more: name => `Подробнее о ${name}`, noShot: 'Скриншот появится позже',
      copied: 'Почта скопирована',
    },
    hero: {
      label: 'Разработчик · студент КБТУ', first: 'Дэниел', last: 'Беделов',
      lead: 'Студент 3 курса, «Информационные системы». Собираю продукты вместе с ИИ: от требований и бэкенда до тестов и деплоя.',
      skills: 'Навыки', download: 'Скачать резюме · PDF',
    },
    status: { title: 'Открыт к стажировке', sub: 'Part-time · Алматы или удалённо',
      langsLabel: 'Языки',
      langs: [['Русский', 'свободно'], ['Английский', 'C1'], ['Казахский', 'B1']] },
    counter: { label: 'Опыт', unit: 'мес.', sub: 'бэкенд-стажировки в Goodbridge Software' },
    jobs: [
      {
        label: 'Опыт работы', dates: 'сен — дек 2025', title: 'Goodbridge Software',
        sub: 'Стажёр backend-разработчик · платформа онлайн-ретейла', color: '',
        bullets: [
          'Бэкенд-логика на Python: CRUD-функционал и REST API на FastAPI',
          'Описывал модели данных для API',
          'Сдавал задачи на код-ревью наставнику',
        ],
        chips: ['Python', 'FastAPI'], skills: ['python', 'fastapi'],
      },
      {
        label: 'Стартап', dates: '2026', title: 'AID — сооснователь',
        sub: 'ИИ-ассистент для бизнеса, команда из 3 человек', color: 'c-plum',
        bullets: [
          'Claude Code skill для юридической проверки обработки данных по законам РК',
          '4 вердикта, журнал проверки источников, независимый субагент-ревьюер',
          'Полная и облегчённая (lite) версии скилла',
          'Инфраструктура: миграции PostgreSQL, интеграция LLM',
        ],
        chips: ['Claude Code', 'PostgreSQL'], skills: ['postgresql', 'claude', 'python'],
      },
    ],
    projects: [
      {
        id: 'plansync', color: 'c-blue', wide: true, skills: ['python', 'django', 'drf', 'git'],
        title: 'PlanSync', chips: ['Django REST', 'JWT', 'Angular', 'Railway'],
        short: 'Общий календарь для команд. Отвечал за бэкенд и деплой: REST API с JWT, Railway, Vercel.',
        // shot: 'shots/plansync.jpg',  ← put the screenshot into public/shots and uncomment
        dialog: {
          label: 'Проект · команда из 3 человек', title: 'PlanSync',
          text: 'Общий календарь для команд и друзей: личная панель, команды до 4 человек, приглашения, опросы по времени встречи, уведомления.',
          facts: [['Моя роль', 'Бэкенд и деплой'], ['Бэкенд', 'Django REST + JWT'], ['Деплой', 'Railway · Vercel']],
          bullets: ['REST API на Django REST Framework с JWT-авторизацией', 'Деплой бэкенда на Railway через gunicorn, фронтенд на Angular на Vercel'],
          links: [{ label: 'GitHub', href: LINKS.plansync }],
        },
      },
      {
        id: 'site', color: '', wide: false, skills: ['javascript', 'git', 'claude'],
        title: 'Сайт обо мне', chips: ['JS', 'Playwright'],
        short: 'Учёба, проекты и планы. ИИ-разработка по требованиям, e2e-тесты.',
        shot: 'shots/site.jpg',
        dialog: {
          label: 'Проект · соло', title: 'Сайт обо мне',
          text: 'Персональный сайт на трёх языках: образование, курсы, проекты, планы и контакты. Сделан через задокументированный процесс ИИ-разработки.',
          facts: [['Процесс', 'Требования → тесты → ревью'], ['Проверки', 'i18n, HTML, e2e'], ['Языки', 'каз · рус · англ']],
          links: [{ label: 'Открыть сайт', href: LINKS.oldSite }, { label: 'GitHub', href: LINKS.siteRepo }],
        },
      },
      {
        id: 'campus', color: 'c-green', wide: false, skills: ['react', 'typescript', 'javascript', 'git'],
        title: 'Smart Campus', chips: ['React', 'TypeScript'],
        short: 'Git-процесс с PR и ревью, 8 из 8 приёмочных тестов.',
        shot: 'shots/campus.jpg',
        dialog: {
          label: 'Проект · командная практика', title: 'Smart Campus Room Checker',
          text: 'Проверка, свободна ли аудитория на нужное время. Прототип в Bolt.new, затем код на React и TypeScript и сравнение с low-code версией на Appsmith.',
          facts: [['Стек', 'React · TS · Vite'], ['Процесс', 'Issues, PR, ревью'], ['Тесты', '8 из 8']],
          links: [{ label: 'Демо', href: LINKS.campusDemo }, { label: 'GitHub', href: LINKS.campusRepo }],
        },
      },
    ],
    skills: { label: 'Навыки', hint: 'нажмите — подсвечу, где применял' },
    courses: {
      label: 'КБТУ · курсы', years: '2024 — 2028', legend: '— изучаю сейчас',
      skills: ['cpp', 'python', 'postgresql', 'mysql', 'redis', 'docker', 'git', 'linux', 'postman'],
      top: [
        { name: 'Программная инженерия с ИИ', now: true }, { name: 'Алгоритмы и структуры данных' },
        { name: 'Базы данных' }, { name: 'ООП и дизайн' }, { name: 'Web-разработка' },
        { name: 'Сети и безопасность', now: true }, { name: 'Олимпиадное программирование ICPC' },
      ],
      rest: [
        { name: 'Принципы программирования I–II' }, { name: 'Дискретные структуры' },
        { name: 'Архитектура компьютерных систем' }, { name: 'ИТ-инфраструктура и сети' },
        { name: 'Безопасность ОС' }, { name: 'Исчисление I–II' }, { name: 'Линейная алгебра' },
        { name: 'Статистика' }, { name: 'Основы информационных систем', now: true },
        { name: 'Основы бизнеса для ИС', now: true }, { name: 'Основы кибербезопасности', now: true },
      ],
    },
    extra: {
      label: 'Доп. курсы', title: 'Cisco · Huawei',
      text: 'CCNA 1–3, Network Security, Cybersecurity Essentials; AI Fundamentals, Overview of AI, Search and AI',
    },
    piano: {
      label: 'Вне кода', title: 'Фортепиано и гитара', hint: 'Сыграйте мышкой или с клавиатуры: A S D F G H J',
      notes: ['До', 'Ре', 'Ми', 'Фа', 'Соль', 'Ля', 'Си'],
      sharps: ['До диез', 'Ре диез', 'Фа диез', 'Соль диез', 'Ля диез'],
    },
    contact: { label: 'Контакты', title: 'Давайте поговорим о стажировке', copy: 'Скопировать почту' },
  },

  en: {
    meta: {
      title: 'Deniyel Bedelov — developer',
      description: 'Deniyel Bedelov — Information Systems student at KBTU looking for a developer internship.',
    },
    ui: {
      theme: 'Theme', dark: 'Dark', light: 'Light', language: 'Language',
      whatIDid: 'What I did', showAll: n => `Show all · ${n}`, collapse: 'Show less',
      close: 'Close', more: name => `More about ${name}`, noShot: 'Screenshot coming soon',
      copied: 'Email copied',
    },
    hero: {
      label: 'Developer · KBTU student', first: 'Deniyel', last: 'Bedelov',
      lead: 'Third-year Information Systems student. I build products together with AI: from requirements and backend to tests and deployment.',
      skills: 'Skills', download: 'Download CV · PDF',
    },
    status: { title: 'Open to internships', sub: 'Part-time · Almaty or remote',
      langsLabel: 'Languages',
      langs: [['Russian', 'fluent'], ['English', 'C1'], ['Kazakh', 'B1']] },
    counter: { label: 'Experience', unit: 'mo.', sub: 'backend internship at Goodbridge Software' },
    jobs: [
      {
        label: 'Work experience', dates: 'Sep — Dec 2025', title: 'Goodbridge Software',
        sub: 'Backend developer intern · online retail platform', color: '',
        bullets: [
          'Python backend logic: CRUD features and REST APIs with FastAPI',
          'Described data models for the API',
          'Submitted every task for mentor code review',
        ],
        chips: ['Python', 'FastAPI'], skills: ['python', 'fastapi'],
      },
      {
        label: 'Startup', dates: '2026', title: 'AID — co-founder',
        sub: 'AI assistant for businesses, team of 3', color: 'c-plum',
        bullets: [
          'Claude Code skill that checks data processing against Kazakhstan law',
          '4 verdicts, source verification log, independent reviewer subagent',
          'Full and lite versions of the skill',
          'Infrastructure: PostgreSQL migrations, LLM integration',
        ],
        chips: ['Claude Code', 'PostgreSQL'], skills: ['postgresql', 'claude', 'python'],
      },
    ],
    projects: [
      {
        id: 'plansync', color: 'c-blue', wide: true, skills: ['python', 'django', 'drf', 'git'],
        title: 'PlanSync', chips: ['Django REST', 'JWT', 'Angular', 'Railway'],
        short: 'A shared calendar for teams. I owned the backend and deployment: REST API with JWT, Railway, Vercel.',
        // shot: 'shots/plansync.jpg',  ← put the screenshot into public/shots and uncomment
        dialog: {
          label: 'Project · team of 3', title: 'PlanSync',
          text: 'A shared calendar for teams and friends: personal dashboard, teams of up to 4, invitations, meeting-time polls and notifications.',
          facts: [['My role', 'Backend and deployment'], ['Backend', 'Django REST + JWT'], ['Deployment', 'Railway · Vercel']],
          bullets: ['REST API on Django REST Framework with JWT authentication', 'Backend deployed to Railway with gunicorn, Angular frontend on Vercel'],
          links: [{ label: 'GitHub', href: LINKS.plansync }],
        },
      },
      {
        id: 'site', color: '', wide: false, skills: ['javascript', 'git', 'claude'],
        title: 'Personal website', chips: ['JS', 'Playwright'],
        short: 'Studies, projects and plans. AI-assisted development from requirements, e2e tests.',
        shot: 'shots/site.jpg',
        dialog: {
          label: 'Project · solo', title: 'Personal website',
          text: 'A personal website in three languages: education, courses, projects, plans and contacts. Built through a documented AI-assisted development process.',
          facts: [['Process', 'Requirements → tests → review'], ['Checks', 'i18n, HTML, e2e'], ['Languages', 'KZ · RU · EN']],
          links: [{ label: 'Open website', href: LINKS.oldSite }, { label: 'GitHub', href: LINKS.siteRepo }],
        },
      },
      {
        id: 'campus', color: 'c-green', wide: false, skills: ['react', 'typescript', 'javascript', 'git'],
        title: 'Smart Campus', chips: ['React', 'TypeScript'],
        short: 'Git workflow with PRs and review, 8 of 8 acceptance tests passed.',
        shot: 'shots/campus.jpg',
        dialog: {
          label: 'Project · team practice', title: 'Smart Campus Room Checker',
          text: 'Checks whether a classroom is free at a given time. Prototyped in Bolt.new, then built with React and TypeScript and compared with a low-code version in Appsmith.',
          facts: [['Stack', 'React · TS · Vite'], ['Process', 'Issues, PRs, review'], ['Tests', '8 of 8']],
          links: [{ label: 'Demo', href: LINKS.campusDemo }, { label: 'GitHub', href: LINKS.campusRepo }],
        },
      },
    ],
    skills: { label: 'Skills', hint: 'click to highlight where I used it' },
    courses: {
      label: 'KBTU · courses', years: '2024 — 2028', legend: '— studying now',
      skills: ['cpp', 'python', 'postgresql', 'mysql', 'redis', 'docker', 'git', 'linux', 'postman'],
      top: [
        { name: 'Software Engineering with AI', now: true }, { name: 'Algorithms and Data Structures' },
        { name: 'Databases' }, { name: 'OOP and Design' }, { name: 'Web Development' },
        { name: 'Networks and Security', now: true }, { name: 'Competitive Programming (ICPC)' },
      ],
      rest: [
        { name: 'Programming Principles I–II' }, { name: 'Discrete Structures' },
        { name: 'Computer Architecture' }, { name: 'IT Infrastructure and Networks' },
        { name: 'OS Security' }, { name: 'Calculus I–II' }, { name: 'Linear Algebra' },
        { name: 'Statistics' }, { name: 'Fundamentals of Information Systems', now: true },
        { name: 'Business Fundamentals for IS', now: true }, { name: 'Cybersecurity Fundamentals', now: true },
      ],
    },
    extra: {
      label: 'Extra courses', title: 'Cisco · Huawei',
      text: 'CCNA 1–3, Network Security, Cybersecurity Essentials; AI Fundamentals, Overview of AI, Search and AI',
    },
    piano: {
      label: 'Beyond code', title: 'Piano and guitar', hint: 'Play with the mouse or keyboard: A S D F G H J',
      notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
      sharps: ['C sharp', 'D sharp', 'F sharp', 'G sharp', 'A sharp'],
    },
    contact: { label: 'Contact', title: "Let's talk about an internship", copy: 'Copy email' },
  },
};
