import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { CATALOG, CONTACTS, GITHUB, OTHER_PROJECTS, STACK, TELEGRAM, type Stats } from './data'
import Icon from './Icon'
import './terminal.css'

const commands = {
  whoami: 'Кто я',
  stats: 'Опыт работы',
  stack: 'Мои инструменты',
  projects: 'Репозитории проектов',
  contacts: 'Все контакты',
  github: 'Профиль на GitHub',
  telegram: 'Написать мне',
  clear: 'Очистить экран',
  exit: 'Закрыть терминал',
}

function run(cmd: string, stats: Stats): ReactNode {
  switch (cmd.toLowerCase()) {
    case 'help':
      return Object.entries(commands).map(([name, text]) => <div key={name}><em>{name.padEnd(11)}</em>{text}</div>)
    case 'whoami':
      return 'Евгений Федотов · PHP Backend Developer'
    case 'stats':
    case 'cat stats.json':
    case 'cat stats':
      return JSON.stringify({
        exp_dev: stats.yearsInDev, exp_it: stats.yearsInIT, age: stats.age,
        stack: ['PHP', 'Yii2', 'Laravel'], remote: true,
      }, null, 2)
    case 'ls':
      return 'stats.json   projects/   contacts/'
    case 'stack':
      return STACK.map(s => <div key={s.label}><em>{s.label}</em>  {s.items.join(', ')}</div>)
    case 'projects':
    case 'ls projects':
    case 'ls projects/':
      return [CATALOG, ...OTHER_PROJECTS.map(p => p.name)].map(name => (
        <div key={name}><a href={GITHUB + '/' + name}>{name}</a></div>
      ))
    case 'contacts':
    case 'ls contacts':
    case 'ls contacts/':
      return CONTACTS.map(c => <div key={c.href}><a href={c.href}>{c.label}</a></div>)
    case 'telegram':
      return <a href={TELEGRAM}>{TELEGRAM}</a>
    case 'github':
      return <a href={GITHUB}>{GITHUB}</a>
    case 'sudo':
      return 'sudo: permission denied'
    default:
      return <>Неизвестная команда. Список команд по <em>help</em>.</>
  }
}

interface Props {
  ref: RefObject<HTMLDialogElement | null>
  stats: Stats
}

export default function Terminal({ ref, stats }: Props) {
  const [lines, setLines] = useState(['whoami'])
  const [input, setInput] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const history = useRef<string[]>([])
  const index = useRef(0)

  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight
  }, [lines])

  function submit(raw: string) {
    const cmd = raw.trim()
    if (!cmd) return
    history.current = [...history.current.slice(-99), cmd]
    index.current = history.current.length
    setInput('')
    if (cmd.toLowerCase() === 'exit') {
      ref.current?.close()
      return
    }
    setLines(current => cmd.toLowerCase() === 'clear' ? [] : [...current.slice(-49), cmd])
    if (matchMedia('(pointer: fine)').matches) field.current?.focus()
  }

  return (
    <dialog ref={ref} className="console" aria-labelledby="terminal-title"
      onClick={e => {
        if (e.target === e.currentTarget) ref.current?.close()
      }}>
      <div>
        <div className="console-title">
          <Icon name="terminal" /><h2 id="terminal-title">WarLikeLaux@portfolio</h2>
          <button onClick={() => ref.current?.close()} aria-label="Закрыть терминал"><Icon name="close" /></button>
        </div>
        <div className="output" ref={scroll} role="log">
          {lines.map((cmd, i) => <div className="entry" key={i}>
            <p><em>$</em> {cmd}</p>
            {run(cmd, stats)}
          </div>)}
        </div>
        <form onSubmit={e => { e.preventDefault(); submit(input) }}>
          <label htmlFor="command">$</label>
          <input ref={field} id="command" aria-label="Команда терминала" autoComplete="off" autoCorrect="off"
            autoCapitalize="none" spellCheck={false} value={input} maxLength={150}
            placeholder="Введите help" onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
              e.preventDefault()
              index.current = Math.max(0, Math.min(history.current.length, index.current + (e.key === 'ArrowUp' ? -1 : 1)))
              setInput(history.current[index.current] ?? '')
            }} />
          <button type="submit" aria-label="Выполнить команду"><Icon name="send" /></button>
        </form>
        <div className="shortcuts">
          {['help', 'projects', 'stack', 'stats', 'contacts', 'clear'].map(cmd =>
            <button type="button" key={cmd} onClick={() => submit(cmd)}>{cmd}</button>)}
        </div>
      </div>
    </dialog>
  )
}
