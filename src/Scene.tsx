import { useState, useRef, useEffect, type CSSProperties } from 'react'
import { startAmbience } from './ambience'
import Icon from './Icon'

const lights = Array.from({ length: 42 }, (_, i) => ({
  left: (i * 37 + 4) % 100 + '%',
  top: (i < 25 ? (i * 17) % 29 : 75 + (i * 13) % 24) + '%',
  animationDelay: -(i * 1.73) + 's',
  animationDuration: (i < 25 ? 3 : 7) + i % 5 + 's',
  '--drift': (i % 2 ? -1 : 1) * (20 + i % 8 * 5) + 'px',
}))

function Sound() {
  const stop = useRef<(() => void) | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    function silence() {
      stop.current?.()
      stop.current = null
      setEnabled(false)
    }
    window.addEventListener('pagehide', silence)
    return () => {
      window.removeEventListener('pagehide', silence)
      stop.current?.()
    }
  }, [])

  function toggle() {
    if (stop.current) {
      stop.current()
      stop.current = null
    } else {
      try {
        stop.current = startAmbience()
      } catch {
        setFailed(true)
        return
      }
    }
    setEnabled(!!stop.current)
  }

  return (
    <button className="sound" onClick={toggle} aria-pressed={enabled} disabled={failed}
      aria-label="Звуки леса" title={enabled ? 'Выключить звуки леса' : 'Включить звуки леса'}>
      <Icon name={enabled ? 'sound' : 'mute'} />
      <span>{failed ? 'Звук недоступен' : 'Звуки леса'}</span>
    </button>
  )
}

export default function Scene() {
  const [night, setNight] = useState(false)
  return (
    <>
      <div className="scene" data-night={night} aria-hidden="true">
        <div className="vista">
          <img alt="" src="/scenes/sunset.webp" fetchPriority="high" width="1774" height="887" />
          <img alt="" src="/scenes/aurora.webp" fetchPriority="low" width="1774" height="887" />
          <i className="beacon" />
        </div>
        <div className="sky">
          {lights.map((style, i) => <i key={i} style={style as CSSProperties} className={i < 25 ? 'star' : 'firefly'} />)}
          <i className="meteor" />
        </div>
      </div>
      <div className="scene-bar shell">
        <a href="#about" className="scroll-cue" aria-label="Перейти к разделу обо мне">
          <Icon name="down" /><span>Листать вниз</span>
        </a>
        <div className="controls">
          <Sound />
          <div className="phase" role="group" aria-label="Время суток">
            <button type="button" onClick={() => setNight(false)} aria-pressed={!night} aria-label="Закат" title="Закат"><Icon name="sun" /></button>
            <button type="button" onClick={() => setNight(true)} aria-pressed={night} aria-label="Ночь" title="Ночь"><Icon name="moon" /></button>
          </div>
        </div>
      </div>
    </>
  )
}
