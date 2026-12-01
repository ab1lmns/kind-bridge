import { useState } from 'react'
import { ASKAR_EPISODES, ASKAR_LETTERS } from '../data/content'
import { Button, Card, Screen, StageHeader } from './ui'

export default function AskarCheck({ t, lang, onComplete }) {
  const [epIndex, setEpIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const ep = ASKAR_EPISODES[epIndex]
  const answeredAll = ASKAR_LETTERS.every((l) => answers[l.key] !== undefined)
  const correctCount = ASKAR_LETTERS.filter((l) => answers[l.key] === ep.answers[l.key]).length
  const isLast = epIndex === ASKAR_EPISODES.length - 1

  const check = () => {
    setChecked(true)
    setScore((s) => ({
      correct: s.correct + correctCount,
      total: s.total + ASKAR_LETTERS.length,
    }))
  }

  const next = () => {
    if (isLast) {
      onComplete({ correct: score.correct, total: score.total })
      return
    }
    setEpIndex((i) => i + 1)
    setAnswers({})
    setChecked(false)
  }

  return (
    <Screen>
      <StageHeader emoji="🐟" title={t('askar.title')} subtitle={t('askar.desc')} />

      <div className="mb-3 flex items-center gap-2">
        {ASKAR_EPISODES.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              i < epIndex ? 'bg-teal-500' : i === epIndex ? 'bg-teal-400' : 'bg-teal-900/10'
            }`}
          />
        ))}
      </div>

      <Card className="p-4">
        <div className="text-[11px] font-bold tracking-wide text-teal-700/60 uppercase">
          {t('askar.episode')} {epIndex + 1} / {ASKAR_EPISODES.length}
        </div>
        <h3 className="mt-0.5 text-lg font-extrabold text-teal-950">{ep.title[lang]}</h3>
        <p className="mt-2 text-sm/relaxed text-teal-900/80">{ep.text[lang]}</p>
      </Card>

      <p className="mt-4 mb-2 px-1 text-sm font-semibold text-teal-800/70">{t('askar.hint')}</p>

      <div className="grid gap-2">
        {ASKAR_LETTERS.map((l) => {
          const value = answers[l.key]
          const right = ep.answers[l.key]
          const isRight = value === right
          return (
            <Card
              key={l.key}
              className={`p-3 transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                checked ? (isRight ? 'ring-2 ring-emerald-300' : 'ring-2 ring-rose-300') : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl text-lg font-black ${
                    checked
                      ? isRight
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                      : 'bg-teal-100 text-teal-700'
                  }`}
                >
                  {l.letter[lang]}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm leading-tight font-extrabold text-teal-950">
                    {l.title[lang]}
                  </div>
                  <div className="text-xs text-teal-800/60">{l.question[lang]}</div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Toggle
                    active={value === true}
                    disabled={checked}
                    onClick={() => setAnswers((a) => ({ ...a, [l.key]: true }))}
                    tone="emerald"
                  >
                    ✓
                  </Toggle>
                  <Toggle
                    active={value === false}
                    disabled={checked}
                    onClick={() => setAnswers((a) => ({ ...a, [l.key]: false }))}
                    tone="rose"
                  >
                    ✕
                  </Toggle>
                </div>
              </div>
              {checked && (
                <p
                  className={`mt-2 animate-rise rounded-xl px-3 py-2 text-xs/relaxed ${
                    isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                  }`}
                >
                  {ep.why[l.key][lang]}
                </p>
              )}
            </Card>
          )
        })}
      </div>

      {checked ? (
        <>
          <div className="mt-4 rounded-2xl bg-teal-100 px-4 py-3 text-center font-extrabold text-teal-900">
            {t('askar.result')}: {correctCount} {t('askar.correctOf')} {ASKAR_LETTERS.length} ⭐
          </div>
          <Button className="mt-3 w-full" onClick={next}>
            {isLast ? `${t('nav.next')} →` : `${t('askar.episode')} ${epIndex + 2} →`}
          </Button>
        </>
      ) : (
        <Button className="mt-4 w-full" disabled={!answeredAll} onClick={check}>
          {answeredAll ? t('nav.check') : t('askar.needAll')}
        </Button>
      )}
    </Screen>
  )
}

function Toggle({ active, tone, children, ...props }) {
  const tones = {
    emerald: active ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-600',
    rose: active ? 'bg-rose-500 text-white' : 'bg-rose-50 text-rose-600',
  }
  return (
    <button
      className={`size-9 rounded-xl text-sm font-black transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:scale-105 active:scale-95 disabled:opacity-60 ${tones[tone]}`}
      {...props}
    >
      {children}
    </button>
  )
}
