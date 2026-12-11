import { useEffect, useRef, useState } from 'react'
import { CATALOG, CONTACTS, CONTRIBUTIONS, getStats, GITHUB, NAV, OTHER_PROJECTS, STACK, TELEGRAM } from './data'
import Terminal from './Terminal'
import Scene from './Scene'
import Icon from './Icon'

const stats = getStats()

function Header({ openTerminal }: { openTerminal: () => void }) {
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(window.scrollY > 24)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        trigger.current?.focus()
      }
    }
    const outside = (e: Event) => {
      if (!(e.target instanceof Element && e.target.closest('header'))) setMenu(false)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])

  return (
    <header className={scrolled || menu ? 'solid' : ''}>
      <div className="shell header">
        <a href="#top" className="logo" onClick={() => setMenu(false)}><img alt="" src="/fox.svg" width="39" height="36" />WarLikeLaux</a>
        <button ref={trigger} className="menu" aria-label="Меню" aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
        <nav className={menu ? 'open' : ''} id="navigation" aria-label="Навигация по портфолио">
          {NAV.map(({ href, label }) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <button className="terminal-button" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={() => { setMenu(false); openTerminal() }}>
          <Icon name="terminal" />Терминал
        </button>
      </div>
    </header>
  )
}

function Intro() {
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <Scene />
      <div className="shell intro">
        <div className="role"><span aria-hidden="true">&gt;</span> PHP Backend Developer<span className="caret" aria-hidden="true">_</span></div>
        <h1 id="name">Евгений<br />Федотов</h1>
        <p>Разрабатываю бэкенд для <span className="nowrap">интернет-магазинов</span>, CRM и <span className="nowrap">PIM-систем</span>. Ускоряю запросы и&nbsp;привожу в&nbsp;порядок легаси.</p>
        <div className="actions">
          <a className="button primary" href={TELEGRAM}><Icon name="telegram" /><span><span className="lead">Написать в </span>Telegram</span></a>
          <a className="button github" href={GITHUB}><Icon name="github" />GitHub</a>
        </div>
      </div>
    </section>
  )
}

function About({ openTerminal }: { openTerminal: () => void }) {
  return (
    <section id="about" className="shell section about">
      <div>
        <h2>Обо мне</h2>
        <p>Начинал с техподдержки и настройки серверов. Сейчас пишу на PHP, в основном на Yii2 и Laravel. Люблю задачи, где сначала приходится разобраться, почему система ведёт себя именно так.</p>
        <p>Выношу бизнес-логику из контроллеров, покрываю её тестами и обновляю проекты с PHP 5.6 до 8.x через Rector. Разбираю N+1, настраиваю кеширование в Redis и сброс кеша через RabbitMQ.</p>
        <div className="experience">
          <span><b>{stats.yearsInIT}+</b> лет в IT</span>
          <span><b>{stats.yearsInDev}+</b> лет в разработке</span>
        </div>
      </div>
      <button className="workshop" onClick={openTerminal} aria-haspopup="dialog">
        <img src="/scenes/workshop.webp" width="1200" height="800" loading="lazy" alt="" />
        <span><Icon name="terminal" />Открыть терминал</span>
      </button>
    </section>
  )
}

function Stack() {
  return (
    <section id="stack" className="shell section stack">
      <div><h2>Стек</h2><p>Для локальной разработки собираю окружение в Docker, для сборки и проверок использую GitLab CI/CD. Критичные участки проверяю мутационными тестами.</p></div>
      <dl>
        {STACK.map(group => <div key={group.label}>
          <dt>{group.label}</dt>
          <dd>{group.items.join(' · ')}</dd>
        </div>)}
      </dl>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="shell section projects">
      <h2>Проекты</h2>
      <article className="catalog">
        <img src="/scenes/library.webp" alt="" width="1100" height="733" loading="lazy" />
        <div>
          <span className="tech">PHP 8.5 · Yii2 · DDD · CQS</span>
          <h3>Каталог книг</h3>
          <p>В проекте {CATALOG} показал, как отделить доменную логику от фреймворка. Каталог работает с MySQL и PostgreSQL. Поиск сочетает FullText и LIKE, а уведомления уходят асинхронно через доменные события.</p>
          <p className="coverage">Покрытие тестами 100% · MSI 100%</p>
          <a className="inline-link" href={GITHUB + '/' + CATALOG}>Код на GitHub <Icon name="external" /></a>
        </div>
      </article>
      <div className="project-list">
        {OTHER_PROJECTS.map(p => (
          <details key={p.name} name="project">
            <summary><h3>{p.name}</h3><span>{p.desc}</span><small>{p.lang}</small></summary>
            <div className="project-notes">
              <p>{p.detail}</p>
              <a className="inline-link" href={GITHUB + '/' + p.name}>Код на GitHub <Icon name="external" /></a>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

function App() {
  const terminal = useRef<HTMLDialogElement>(null)
  function openTerminal() {
    terminal.current?.showModal()
    terminal.current?.querySelector('input')?.focus({ preventScroll: true })
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') {
        e.preventDefault()
        if (terminal.current?.open) terminal.current.close()
        else openTerminal()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  return (
    <>
      <Header openTerminal={openTerminal} />
      <main>
        <Intro />
        <About openTerminal={openTerminal} />
        <Stack />
        <Projects />
        <section id="opensource" className="shell section open-source">
          <h2>Open source</h2>
          <div>
            <h3><Icon name="branch" />yiisoft/yii2</h3>
            <p>В самом Yii2 исправляю ошибки, добавляю тесты и уточняю документацию. Историю правок и обсуждения с командой можно посмотреть на GitHub.</p>
            <a className="inline-link" href={CONTRIBUTIONS}>Мои пул-реквесты <Icon name="external" /></a>
          </div>
        </section>
      </main>
      <footer>
        <div className="shell">
          <h2>Связаться со мной</h2>
          <div className="socials">{CONTACTS.map(({ href, label }) => <a href={href} key={href}>{label}<Icon name="external" /></a>)}</div>
          <div className="credits"><span>© {new Date().getFullYear()} Евгений Федотов</span><a href="#top">Наверх <Icon name="up" /></a></div>
        </div>
      </footer>
      <Terminal ref={terminal} stats={stats} />
    </>
  )
}

export default App
