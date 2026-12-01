import { useEffect, useState } from 'react'
import { LOCATIONS } from '../data/story'
import { METHOD_STATS, METHODS } from '../data/content'
import { Button, Card, Confetti, Screen, StageHeader } from './ui'

// Финал: доски одна за другой ложатся через реку, Аскар переходит на свой берег
export default function Finale({ t, lang, scores, name, onHome }) {
  const [built, setBuilt] = useState(0)
  const [phase, setPhase] = useState('build') // build → cross → badge
  const [badgeName, setBadgeName] = useState(name)
  const [draft, setDraft] = useState(name)

  useEffect(() => {
    if (phase !== 'build') return
    if (built >= LOCATIONS.length) return
    const id = setTimeout(() => setBuilt((b) => b + 1), built === 0 ? 500 : 750)
    return () => clearTimeout(id)
  }, [built, phase])

  const ready = built >= LOCATIONS.length

  if (phase === 'build') {
    return (
      <Screen>
        <StageHeader emoji="🌉" title={t('finale.building')} />
        <Card className="overflow-hidden">
          <FinalBridge built={built} crossing={false} lang={lang} />
        </Card>
        <div className="mt-3 space-y-1.5">
          {LOCATIONS.map((l, i) => (
            <div
              key={l.id}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition-all duration-500 ${
                i < built
                  ? 'bg-amber-100 text-amber-950'
                  : 'bg-teal-900/5 text-teal-900/25'
              }`}
            >
              <span>{i < built ? '🪵' : '·'}</span>
              <span>{l.plank[lang]}</span>
              <span className="ml-auto text-xs opacity-60">{l.title[lang]}</span>
            </div>
          ))}
        </div>
        <Button
          className="mt-5 w-full"
          variant="amber"
          disabled={!ready}
          onClick={() => setPhase('cross')}
        >
          {ready ? `🧒 ${t('finale.cross')}` : `${built}/${LOCATIONS.length} 🪵`}
        </Button>
      </Screen>
    )
  }

  if (phase === 'cross') {
    return (
      <Screen>
        <Confetti run />
        <StageHeader emoji="🎉" title={t('finale.done')} />
        <Card className="overflow-hidden">
          <FinalBridge built={LOCATIONS.length} crossing lang={lang} />
        </Card>
        <Card className="mt-4 bg-gradient-to-br from-emerald-50 to-teal-50 p-5">
          <p className="text-base/relaxed font-bold text-teal-950">{t('finale.homeText')}</p>
        </Card>
        <Button className="mt-5 w-full" onClick={() => setPhase('badge')}>
          🏅 {t('finale.getBadge')} →
        </Button>
      </Screen>
    )
  }

  return (
    <Badge
      t={t}
      lang={lang}
      scores={scores}
      badgeName={badgeName}
      setBadgeName={setBadgeName}
      draft={draft}
      setDraft={setDraft}
      onHome={onHome}
    />
  )
}

function Badge({ t, lang, scores, badgeName, setBadgeName, draft, setDraft, onHome }) {
  const issued = Boolean(badgeName)
  const today = new Date().toLocaleDateString(lang === 'kk' ? 'kk-KZ' : 'ru-RU')

  return (
    <Screen>
      <Confetti run={issued} />
      {!issued ? (
        <>
          <StageHeader emoji="🏅" title={t('finish.congrats')} />
          <Card className="p-5">
            <label className="block text-sm font-bold text-teal-950" htmlFor="badge-name">
              {t('finish.namePrompt')}
            </label>
            <input
              id="badge-name"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t('finish.namePlaceholder')}
              maxLength={40}
              className="mt-2 w-full rounded-2xl border-2 border-teal-200 px-4 py-3 text-base font-semibold text-teal-950 outline-none transition duration-300 focus:border-teal-400 focus:shadow-[0_0_0_5px_rgba(45,212,191,0.18)]"
            />
            <Button
              className="mt-3 w-full"
              variant="amber"
              disabled={!draft.trim()}
              onClick={() => setBadgeName(draft.trim())}
            >
              🏅 {t('finish.getBadge')}
            </Button>
          </Card>
        </>
      ) : (
        <>
          <div className="animate-scale-in mt-2 rounded-3xl bg-gradient-to-br from-amber-200 via-yellow-100 to-emerald-100 p-1.5 shadow-[0_30px_60px_-20px_rgba(217,119,6,0.45)]">
            <div className="rounded-[20px] border-2 border-dashed border-amber-500/40 bg-white/70 px-5 py-7 text-center">
              <div className="relative mx-auto size-24">
                <div
                  className="animate-spin-slow pointer-events-none absolute -inset-10 opacity-60"
                  style={{
                    background:
                      'repeating-conic-gradient(from 0deg, rgba(251,191,36,0.55) 0deg 10deg, transparent 10deg 24deg)',
                    maskImage: 'radial-gradient(circle, black 30%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(circle, black 30%, transparent 70%)',
                  }}
                />
                <div className="animate-pop sheen sheen-auto relative grid size-24 place-items-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-5xl shadow-[0_14px_30px_-8px_rgba(217,119,6,0.6),inset_0_3px_0_rgba(255,255,255,0.5)] ring-4 ring-white [animation-delay:0.2s]">
                  🌉
                </div>
              </div>
              <div className="mt-4 text-[11px] font-bold tracking-[0.2em] text-amber-700/70 uppercase">
                {lang === 'kk' ? 'Құрметті белгі' : 'Почётный значок'}
              </div>
              <h2 className="mt-1 text-2xl leading-tight font-black text-teal-950">
                {t('finish.badge')}
              </h2>
              <div className="mx-auto my-4 h-px w-24 bg-amber-500/30" />
              <div className="text-xl font-extrabold text-teal-900">{badgeName}</div>
              <div className="mt-1 text-xs text-teal-800/60">
                {t('finish.date')}: {today}
              </div>
              <div className="mt-3 flex justify-center gap-1">
                {LOCATIONS.map((l) => (
                  <span key={l.id} className="text-lg" title={l.plank[lang]}>
                    {l.emoji}
                  </span>
                ))}
              </div>
              <div className="mt-3 text-[11px] leading-relaxed text-teal-800/50">
                {t('finish.project')}
              </div>
            </div>
          </div>

          <div className="no-print mt-3 flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" className="flex-1" onClick={() => window.print()}>
              🖨️ {t('finish.print')}
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setDraft(badgeName)
                setBadgeName('')
              }}
            >
              ✏️ {t('finish.editName')}
            </Button>
          </div>

          <div className="no-print mt-4 grid grid-cols-3 gap-2">
            <Stat
              emoji="🎩"
              value={scores.fair ? `${7 - Math.min(scores.fair.mistakes, 7)}/7` : '—'}
              label={t('journey.scoreFair')}
            />
            <Stat
              emoji="🐟"
              value={scores.river ? `${scores.river.correct}/${scores.river.total}` : '—'}
              label={t('journey.scoreRiver')}
            />
            <Stat
              emoji="🪿"
              value={scores.sky ? `${scores.sky.correct}/${scores.sky.total}` : '—'}
              label={t('journey.scoreSky')}
            />
          </div>
        </>
      )}

      <Card className="mt-6 p-5">
        <h3 className="text-sm font-extrabold text-teal-950">💡 {t('finish.conclusion')}</h3>
        <p className="mt-2 text-sm/relaxed text-teal-900/80">{t('finish.conclusionText')}</p>
      </Card>

      <Card className="mt-3 p-5">
        <h3 className="text-sm font-extrabold text-teal-950">📊 {t('finish.stats')}</h3>
        <div className="mt-3 space-y-2">
          {METHOD_STATS.map((m) => {
            const meta = METHODS[m.key]
            return (
              <div key={m.key}>
                <div className="flex items-baseline justify-between gap-2 text-xs font-bold">
                  <span className="text-teal-900/75">
                    {meta.emoji} {meta[lang]}
                  </span>
                  <span className="shrink-0 text-teal-900/50">
                    {m.count} {t('finish.examples')} · {m.percent}%
                  </span>
                </div>
                <div className="mt-1 h-4 overflow-hidden rounded-lg bg-teal-900/5">
                  <div
                    className={`h-full origin-left animate-[grow-x_1.2s_cubic-bezier(0.16,1,0.3,1)_0.3s_backwards] rounded-lg ${meta.dot}`}
                    style={{ width: `${m.percent}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Button variant="secondary" className="no-print mt-6 w-full" onClick={onHome}>
        ← {t('journey.map')}
      </Button>
    </Screen>
  )
}

function Stat({ emoji, value, label }) {
  return (
    <div className="rounded-2xl bg-white p-3 text-center shadow-sm ring-1 ring-teal-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="text-xl">{emoji}</div>
      <div className="text-lg font-black text-teal-950">{value}</div>
      <div className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-teal-800/50">{label}</div>
    </div>
  )
}

// Итоговый мост из пяти именных досок
function FinalBridge({ built, crossing, lang }) {
  const W = 360
  const H = 150
  const y0 = 104
  const total = LOCATIONS.length
  const bez = (tt) => ({
    x: (1 - tt) ** 2 * 26 + 2 * (1 - tt) * tt * 180 + tt ** 2 * 334,
    y: (1 - tt) ** 2 * y0 + 2 * (1 - tt) * tt * 48 + tt ** 2 * y0,
  })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-hidden bg-gradient-to-b from-sky-100 to-sky-50">
      <circle cx="316" cy="26" r="22" fill="#fde68a" opacity="0.35" className="animate-pulse" />
      <circle cx="316" cy="26" r="14" fill="#fde68a" />
      <rect x="0" y={y0 + 14} width={W} height={H - y0 - 14} fill="#7dd3fc" />
      <path
        d={`M0 ${y0 + 19} q 30 6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0`}
        stroke="#38bdf8"
        strokeWidth="3"
        fill="none"
        style={{ animation: 'wave 3s linear infinite' }}
      />
      <rect x="0" y={y0} width="42" height={H - y0} rx="4" fill="#86efac" />
      <rect x={W - 42} y={y0} width="42" height={H - y0} rx="4" fill="#86efac" />
      <text x="6" y={y0 - 8} fontSize="14">
        🏘️
      </text>
      <text x={W - 30} y={y0 - 8} fontSize="14">
        🌾
      </text>

      {Array.from({ length: total }, (_, i) => {
        const a = bez(i / total)
        const b = bez((i + 1) / total)
        const on = i < built
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
        const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
        return (
          <g
            key={i}
            style={{
              opacity: on ? 1 : 0.15,
              transform: on ? 'none' : 'translateY(-26px)',
              transition: 'opacity .5s ease, transform .5s cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#b45309"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#f59e0b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line x1={mid.x} y1={mid.y} x2={mid.x} y2={y0 + 14} stroke="#b45309" strokeWidth="3" />
            {on && (
              <text
                x={mid.x}
                y={mid.y + 2}
                fontSize={LOCATIONS[i].plank[lang].length > 12 ? 4.4 : 6}
                fontWeight="bold"
                fill="#451a03"
                textAnchor="middle"
                transform={`rotate(${angle} ${mid.x} ${mid.y})`}
              >
                {LOCATIONS[i].plank[lang]}
              </text>
            )}
          </g>
        )
      })}

      {crossing && (
        <text x="0" y="0" fontSize="22">
          <animateMotion dur="5s" repeatCount="indefinite" path={`M26 ${y0 - 14} Q180 34 334 ${y0 - 14}`} />
          🧒
        </text>
      )}
    </svg>
  )
}
