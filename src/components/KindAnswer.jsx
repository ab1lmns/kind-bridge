import { useState } from 'react'
import { SITUATIONS } from '../data/content'
import { Button, Card, Confetti, Screen, StageHeader } from './ui'

export default function KindAnswer({ t, lang, onComplete }) {
  const other = lang === 'ru' ? 'kk' : 'ru'
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = SITUATIONS[i]
  const isLast = i === SITUATIONS.length - 1

  const choose = (idx) => {
    if (picked !== null) return
    setPicked(idx)
    if (q.options[idx].correct) setCorrect((c) => c + 1)
  }

  const next = () => {
    if (isLast) return setFinished(true)
    setI((v) => v + 1)
    setPicked(null)
  }

  if (finished) {
    const perfect = correct === SITUATIONS.length
    return (
      <Screen>
        <Confetti run={perfect} />
        <StageHeader emoji="💚" title={t('kind.title')} />
        <Card className="animate-pop bg-gradient-to-br from-emerald-100 to-teal-100 p-6 text-center">
          <div className="text-5xl">{perfect ? '🏆' : '🌱'}</div>
          <div className="mt-3 text-3xl font-black text-teal-950">
            {correct} / {SITUATIONS.length}
          </div>
          <div className="mt-1 text-sm font-bold text-teal-800/70">{t('kind.score')}</div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setI(0)
                setPicked(null)
                setCorrect(0)
                setFinished(false)
              }}
            >
              🔄 {t('nav.again')}
            </Button>
            <Button
              className="flex-1"
              onClick={() => {
                onComplete({ correct, total: SITUATIONS.length })
              }}
            >
              {t('nav.next')} →
            </Button>
          </div>
        </Card>
      </Screen>
    )
  }

  return (
    <Screen>
      <StageHeader emoji="💚" title={t('kind.title')} subtitle={t('kind.desc')} />

      <div className="mb-3 flex items-center gap-2">
        {SITUATIONS.map((_, k) => (
          <span
            key={k}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              k < i ? 'bg-teal-500' : k === i ? 'bg-teal-400' : 'bg-teal-900/10'
            }`}
          />
        ))}
      </div>

      <Card className="p-5">
        <div className="text-[11px] font-bold tracking-wide text-teal-700/60 uppercase">
          {t('kind.question')} {i + 1} / {SITUATIONS.length}
        </div>
        <div className="mt-2 flex items-start gap-3">
          <span className="text-3xl">{q.emoji}</span>
          <p className="text-base/relaxed font-bold text-teal-950">{q.situation[lang]}</p>
        </div>
        <p className="mt-2 border-t border-teal-900/5 pt-2 text-xs/relaxed text-teal-800/50">
          {q.situation[other]}
        </p>
      </Card>

      <p className="mt-4 mb-2 px-1 text-sm font-semibold text-teal-800/70">{t('kind.hint')}</p>

      <div className="grid gap-2">
        {q.options.map((opt, idx) => {
          const revealed = picked !== null
          const state = !revealed
            ? 'idle'
            : opt.correct
              ? 'correct'
              : idx === picked
                ? 'wrong'
                : 'dim'
          const styles = {
            idle: 'bg-white ring-teal-900/10 hover:ring-teal-400 active:scale-[0.99]',
            correct: 'bg-emerald-50 ring-emerald-400',
            wrong: 'bg-rose-50 ring-rose-400 animate-shake',
            dim: 'bg-white ring-teal-900/5 opacity-45',
          }
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              disabled={revealed}
              className={`flex w-full items-start gap-3 rounded-2xl p-3.5 text-left ring-2 transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:shadow-md enabled:active:scale-[0.98] ${styles[state]}`}
            >
              <span className="mt-0.5 text-lg">
                {state === 'correct' ? '✅' : state === 'wrong' ? '❌' : '💬'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm leading-snug font-bold text-teal-950">
                  {opt[lang]}
                </span>
                <span className="mt-1 block text-xs leading-snug text-teal-800/45">
                  {opt[other]}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {picked !== null && (
        <Card
          className={`mt-4 animate-rise p-4 ${
            q.options[picked].correct ? 'bg-emerald-50' : 'bg-amber-50'
          }`}
        >
          <div className="text-sm font-extrabold text-teal-950">
            {q.options[picked].correct ? t('kind.correct') : t('kind.incorrect')}
          </div>
          <p className="mt-1 text-sm/relaxed text-teal-900/80">{q.why[lang]}</p>
          <Button className="mt-3 w-full" onClick={next}>
            {isLast ? `${t('nav.check')} →` : `${t('nav.next')} →`}
          </Button>
        </Card>
      )}
    </Screen>
  )
}
