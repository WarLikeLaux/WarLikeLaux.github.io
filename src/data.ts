export const NAV = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Стек', href: '#stack' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Open source', href: '#opensource' },
]

export const GITHUB = 'https://github.com/WarLikeLaux'
export const TELEGRAM = 'https://t.me/teagamesen'
export const CONTRIBUTIONS = 'https://github.com/yiisoft/yii2/pulls?q=author%3AWarLikeLaux'
export const CONTACTS = [
  { label: 'Telegram', href: TELEGRAM },
  { label: 'GitHub', href: GITHUB },
  { label: 'Codewars', href: 'https://www.codewars.com/users/WarLikeLaux' },
  { label: 'Stack Overflow', href: 'https://ru.stackoverflow.com/users/394231/warlikelaux' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/WarLikeLaux/' },
]

export const STACK = [
  { label: 'Бэкенд', items: ['PHP 8', 'Yii2', 'Laravel'] },
  { label: 'Данные и очереди', items: ['MySQL', 'PostgreSQL', 'Redis', 'Elasticsearch', 'RabbitMQ'] },
  { label: 'Фронтенд', items: ['jQuery', 'Vue 3', 'TypeScript', 'HTMX', 'Bootstrap 4/5', 'Tailwind CSS'] },
  { label: 'Инфраструктура', items: ['Linux', 'Nginx', 'Docker', 'GitLab CI/CD'] },
  { label: 'AI-инструменты', items: ['Claude Code', 'Codex', 'Google AI Studio'] },
]

export const CATALOG = 'yii2-book-catalog'
export const OTHER_PROJECTS = [
  {
    name: 'yii2-saas-sandbox', lang: 'PHP', desc: 'Стенд для проверки SaaS под нагрузкой',
    detail: 'Проверяю пагинацию на больших таблицах, изоляцию данных клиентов через PostgreSQL RLS и доставку событий через RabbitMQ. Для отказоустойчивости использую transactional outbox и идемпотентные обработчики.',
  },
  {
    name: 'phew', lang: 'Rust', desc: 'Форматтер шаблонов Yii2',
    detail: 'Разбирает HTML и PHP в одном файле, распознаёт виджеты Yii2 и переносит длинные строки. Можно настроить правила для проекта и обработать целую директорию.',
  },
  {
    name: 'strike-v', lang: 'Vue', desc: 'Игровой трекер привычек',
    detail: 'У каждой цели есть скала с запасом прочности. Выполненные действия разбивают её по частям, и прогресс видно без длинных списков задач.',
  },
  {
    name: 'leaas', lang: 'React', desc: 'Калькулятор стоимости жизни',
    detail: 'Приводит подписки, покупки и регулярные расходы к общей шкале. Можно сравнить, сколько они стоят в пересчёте на день, месяц и год.',
  },
  {
    name: 'bullet-heaven-ecs', lang: 'TypeScript', desc: 'Браузерная игра на Three.js',
    detail: 'Игра на выживание с архитектурой Entity Component System. Данные игровых объектов хранятся в компонентах, а движение и столкновения обрабатывают отдельные системы.',
  },
  {
    name: 'smart-multi-timer', lang: 'Python', desc: 'Настольное приложение с таймерами',
    detail: 'Несколько таймеров для повседневных задач и привычек. Позволяет следить за разными интервалами времени в одном окне.',
  },
]

const MILLISECONDS_PER_YEAR = 1000 * 60 * 60 * 24 * 365.25
const BIRTH_DATE = new Date('1999-03-08')
const IT_START_DATE = new Date('2018-06-01')
const DEV_START_DATE = new Date('2020-10-01')
const IT_YEARS_OFFSET = 1

function yearsSince(date: Date): number {
  return Math.floor((Date.now() - date.getTime()) / MILLISECONDS_PER_YEAR)
}

export interface Stats {
  age: number
  yearsInIT: number
  yearsInDev: number
}

export function getStats(): Stats {
  return {
    age: yearsSince(BIRTH_DATE),
    yearsInIT: yearsSince(IT_START_DATE) + IT_YEARS_OFFSET,
    yearsInDev: yearsSince(DEV_START_DATE),
  }
}
