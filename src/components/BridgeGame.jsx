import { useState } from 'react'
import { BRIDGE_PAIRS } from '../data/content'
import { Button, Card, Confetti, Screen, StageHeader } from './ui'

const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function BridgeGame({ t, onComplete }) {
  // Карточки перемешиваются один раз и заново — при перезапуске игры
  const [deck, setDeck] = useState(() => ({
    left: shuffle(BRIDGE_PAIRS),
    right: shuffle(BRIDGE_PAIRS),
  }))

  const [pickedRu, setPickedRu] = useState(null)
  const [pickedKk, setPickedKk] = useState(null)
  const [solved, setSolved] = useState([])
  const [mistakes, setMistakes] = useState(0)
  const [wrong, setWrong] = useState(false)
  const [flash, setFlash] = useState(null)

  const total = BRIDGE_PAIRS.length
  const win = solved.length === total

  const tryMatch = (ruId, kkId) => {
    if (ruId === kkId) {
      setSolved((s) => [...s, ruId])
      setFlash('right')
      setPickedRu(null)
      setPickedKk(null)
      setTimeout(() => setFlash(null), 1200)
    } else {
      setMistakes((m) => m + 1)
      setWrong(true)
      setFlash('wrong')
      setTimeout(() => {
        setWrong(false)
        setPickedRu(null)
        setPickedKk(null)
      }, 500)
      setTimeout(() => setFlash(null), 1500)
    }
  }

  const pick = (side, id) => {
    if (solved.includes(id)) return
    if (side === 'ru') {
      if (pickedKk) return tryMatch(id, pickedKk)
      setPickedRu(pickedRu === id ? null : id)
    } else {
      if (pickedRu) return tryMatch(pickedRu, id)
      setPickedKk(pickedKk === id ? null : id)
    }
  }

  const restart = () => {
    setSolved([])
    setMistakes(0)
    setPickedRu(null)
    setPickedKk(null)
    setDeck({ left: shuffle(BRIDGE_PAIRS), right: shuffle(BRIDGE_PAIRS) })
  }

  return (
    <Screen>
      <Confetti run={win} />
      <StageHeader emoji="🎩" title={t('bridge.title')} subtitle={t('bridge.desc')} />

      <Card className="overflow-hidden">
        <BridgeArt built={solved.length} total={total} win={win} />
        <div className="flex items-center justify-between border-t border-teal-900/5 px-4 py-2 text-xs font-bold">
          <span className="text-teal-800/70">
            🌉 {t('bridge.builtOf')}: {solved.length}/{total}
          </span>
          <span className="text-rose-600/70">
            {t('bridge.mistakes')}: {mistakes}
          </span>
        </div>
      </Card>

      {flash && (
        <div
          className={`mt-3 animate-pop rounded-2xl px-4 py-2.5 text-center text-sm font-bold ${
            flash === 'right'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-rose-100 text-rose-800'
          }`}
        >
          {flash === 'right' ? `✅ ${t('bridge.right')}` : `❌ ${t('bridge.wrong')}`}
        </div>
      )}

      {win ? (
        <Card className="mt-4 animate-pop bg-gradient-to-br from-amber-100 to-emerald-100 p-5 text-center">
          <div className="text-4xl">🎉</div>
          <h3 className="mt-2 text-lg font-black text-teal-950">{t('bridge.win')}</h3>
          <p className="mt-1 text-sm text-teal-900/75">{t('bridge.winText')}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" className="flex-1" onClick={restart}>
              🔄 {t('nav.again')}
            </Button>
            <Button
              className="flex-1"
              onClick={() => {
                onComplete({ mistakes })
              }}
            >
              {t('nav.next')} →
            </Button>
          </div>
        </Card>
      ) : (
        <>
          <p className="mt-4 mb-2 px-1 text-center text-sm font-semibold text-teal-800/70">
            {t('bridge.hint')}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <Column
              flag="🇷🇺"
              items={deck.left}
              field="ru"
              picked={pickedRu}
              solved={solved}
              wrong={wrong}
              onPick={(id) => pick('ru', id)}
              tone="sky"
            />
            <Column
              flag="🇰🇿"
              items={deck.right}
              field="kk"
              picked={pickedKk}
              solved={solved}
              wrong={wrong}
              onPick={(id) => pick('kk', id)}
              tone="emerald"
            />
          </div>
        </>
      )}
    </Screen>
  )
}

function Column({ flag, items, field, picked, solved, wrong, onPick, tone }) {
  const tones = {
    sky: {
      base: 'bg-sky-50 text-sky-950 ring-sky-200',
      picked: 'bg-sky-500 text-white ring-sky-600',
    },
    emerald: {
      base: 'bg-emerald-50 text-emerald-950 ring-emerald-200',
      picked: 'bg-emerald-500 text-white ring-emerald-600',
    },
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="text-center text-lg">{flag}</div>
      {items.map((item) => {
        const isSolved = solved.includes(item.id)
        const isPicked = picked === item.id
        return (
          <button
            key={item.id}
            onClick={() => onPick(item.id)}
            disabled={isSolved}
            className={`rounded-2xl px-3 py-3 text-sm leading-snug font-bold ring-2 transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:shadow-md enabled:active:scale-[0.98] ${
              isSolved
                ? 'bg-teal-900/5 text-teal-900/25 line-through ring-transparent'
                : isPicked
                  ? `${tones[tone].picked} scale-[1.02] shadow-md`
                  : `${tones[tone].base} hover:brightness-95 active:scale-[0.98]`
            } ${isPicked && wrong ? 'animate-shake !bg-rose-500 !ring-rose-600' : ''}`}
          >
            {item[field]}
          </button>
        )
      })}
    </div>
  )
}

// Мост строится по дуге: каждая правильная пара добавляет одну доску
function BridgeArt({ built, total, win }) {
  const W = 360
  const H = 132
  const y0 = 96
  const bez = (tt) => ({
    x: (1 - tt) ** 2 * 24 + 2 * (1 - tt) * tt * 180 + tt ** 2 * 336,
    y: (1 - tt) ** 2 * y0 + 2 * (1 - tt) * tt * 42 + tt ** 2 * y0,
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full bg-gradient-to-b from-sky-100 to-sky-50">
      {/* небо и солнце */}
      <circle cx="320" cy="24" r="13" fill="#fde68a" />
      {/* река */}
      <rect x="0" y={y0 + 12} width={W} height={H - y0 - 12} fill="#7dd3fc" />
      <path
        d={`M0 ${y0 + 16} q 30 6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`}
        stroke="#38bdf8"
        strokeWidth="3"
        fill="none"
      />
      {/* берега */}
      <rect x="0" y={y0} width="40" height={H - y0} rx="4" fill="#86efac" />
      <rect x={W - 40} y={y0} width="40" height={H - y0} rx="4" fill="#86efac" />
      <text x="8" y={y0 - 6} fontSize="13">
        🇷🇺
      </text>
      <text x={W - 28} y={y0 - 6} fontSize="13">
        🇰🇿
      </text>

      {/* канат-дуга появляется постепенно */}
      <path
        d={`M24 ${y0} Q180 42 336 ${y0}`}
        fill="none"
        stroke="#0d9488"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="400"
        strokeDashoffset={400 - (400 * built) / total}
        style={{ transition: 'stroke-dashoffset .6s ease' }}
        opacity="0.5"
      />

      {/* доски моста */}
      {Array.from({ length: total }, (_, i) => {
        const a = bez(i / total)
        const b = bez((i + 1) / total)
        const done = i < built
        return (
          <g
            key={i}
            style={{
              opacity: done ? 1 : 0.12,
              transform: done ? 'none' : 'translateY(10px)',
              transition: `opacity .45s ease ${i * 0.05}s, transform .45s ease ${i * 0.05}s`,
            }}
          >
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={done ? '#b45309' : '#94a3b8'}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={done ? '#f59e0b' : '#cbd5e1'}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1={(a.x + b.x) / 2}
              y1={(a.y + b.y) / 2}
              x2={(a.x + b.x) / 2}
              y2={y0 + 12}
              stroke={done ? '#b45309' : '#cbd5e1'}
              strokeWidth="2.5"
            />
          </g>
        )
      })}

      {/* Аскар переходит по готовому мосту */}
      {win && (
        <g>
          <text x="0" y="0" fontSize="20">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path={`M24 ${y0 - 12} Q180 30 336 ${y0 - 12}`}
            />
            🧒
          </text>
        </g>
      )}
    </svg>
  )
}
