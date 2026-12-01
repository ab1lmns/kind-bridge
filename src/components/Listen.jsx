import { useState } from 'react'
import { EXAMPLES, LISTEN_QUIZ } from '../data/content'
import { useSpeech } from '../useSpeech'
import { Button, Card, Screen, StageHeader } from './ui'

const plain = (segments) => segments.map((s) => s.t).join('')

// Лес у реки: слушаем благодарность птенцов на двух языках,
// а потом птенцы проверяют, что Аскар запомнил добрые слова.
export default function Listen({ t, lang, onComplete }) {
  const [phase, setPhase] = useState('listen')
  const speech = useSpeech()

  if (phase === 'listen')
    return (
      <ListenPhase
        t={t}
        lang={lang}
        speech={speech}
        onDone={() => {
          speech.stop()
          setPhase('quiz')
        }}
      />
    )
  return <Quiz t={t} lang={lang} onDone={(c) => onComplete({ correct: c, total: LISTEN_QUIZ.length })} />
}

function ListenPhase({ t, lang, speech, onDone }) {
  const { speak, stop, speakingId, supported, hasKazakhVoice } = speech
  const [slow, setSlow] = useState(false)
  const [listened, setListened] = useState(() => new Set())

  const play = (ex, l) => {
    const token = `${ex.id}-${l}`
    if (speakingId === token) return stop()
    speak({ id: ex.id, text: plain(l === 'ru' ? ex.ru : ex.kk), lang: l, rate: slow ? 0.75 : 1 })
    setListened((s) => new Set(s).add(token))
  }

  const enough = listened.size >= 4

  return (
    <Screen>
      <StageHeader emoji="🎧" title={t('listen.title')} subtitle={t('listen.hint')} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setSlow((v) => !v)}
          className={`rounded-full border-2 px-3 py-1.5 text-xs font-bold transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
            slow ? 'border-teal-600 bg-teal-600 text-white' : 'border-teal-200 bg-white text-teal-800'
          }`}
        >
          🐢 {t('listen.speed')}
        </button>
        {speakingId && (
          <button
            onClick={stop}
            className="rounded-full border-2 border-rose-200 bg-white px-3 py-1.5 text-xs font-bold text-rose-700"
          >
            ⏹ {t('listen.stop')}
          </button>
        )}
      </div>

      {!supported && <Notice tone="rose">{t('listen.unsupported')}</Notice>}
      {supported && !hasKazakhVoice && <Notice tone="amber">{t('listen.noVoice')}</Notice>}

      <div className="mt-4 grid gap-3">
        {EXAMPLES.map((ex) => (
          <Card key={ex.id} className="p-4">
            <div className="mb-2 text-xs font-bold text-teal-800/50">{ex.where[lang]}</div>
            <div className="grid gap-2">
              <Row
                flag="🇷🇺"
                text={plain(ex.ru)}
                label={t('listen.playRu')}
                active={speakingId === `${ex.id}-ru`}
                onPlay={() => play(ex, 'ru')}
                tone="sky"
              />
              <Row
                flag="🇰🇿"
                text={plain(ex.kk)}
                label={t('listen.playKk')}
                active={speakingId === `${ex.id}-kk`}
                onPlay={() => play(ex, 'kk')}
                tone="emerald"
              />
            </div>
          </Card>
        ))}
      </div>

      <Button className="mt-6 w-full" variant="amber" disabled={!enough} onClick={onDone}>
        {enough ? `🐦 ${t('listen.toQuiz')} →` : `🎧 ${listened.size}/4`}
      </Button>
    </Screen>
  )
}

function Quiz({ t, lang, onDone }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)

  const q = LISTEN_QUIZ[i]
  const isLast = i === LISTEN_QUIZ.length - 1
  const answered = picked !== null

  const pick = (idx) => {
    if (answered) return
    setPicked(idx)
    if (q.options[idx].correct) setCorrect((c) => c + 1)
  }

  return (
    <Screen>
      <StageHeader emoji="🐦" title={t('listen.quizTitle')} subtitle={t('listen.quizHint')} />

      <div className="mb-3 flex items-center gap-2">
        {LISTEN_QUIZ.map((_, k) => (
          <span
            key={k}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              k < i ? 'bg-teal-500' : k === i ? 'bg-teal-400' : 'bg-teal-900/10'
            }`}
          />
        ))}
      </div>

      <Card className="p-5">
        <p className="text-base/relaxed font-bold text-teal-950">{q.q[lang]}</p>
      </Card>

      <div className="mt-3 grid gap-2">
        {q.options.map((opt, idx) => {
          const state = !answered
            ? 'idle'
            : opt.correct
              ? 'right'
              : idx === picked
                ? 'wrong'
                : 'dim'
          const styles = {
            idle: 'bg-white ring-teal-900/10 hover:ring-teal-400 active:scale-[0.99]',
            right: 'bg-emerald-50 ring-emerald-400',
            wrong: 'bg-rose-50 ring-rose-400 animate-shake',
            dim: 'bg-white ring-teal-900/5 opacity-45',
          }
          return (
            <button
              key={idx}
              onClick={() => pick(idx)}
              disabled={answered}
              className={`flex items-center gap-3 rounded-2xl p-4 text-left ring-2 transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 enabled:hover:shadow-md enabled:active:scale-[0.98] ${styles[state]}`}
            >
              <span className="text-lg">
                {state === 'right' ? '✅' : state === 'wrong' ? '❌' : '🔤'}
              </span>
              <span className="text-base font-bold text-teal-950">{opt.t}</span>
            </button>
          )
        })}
      </div>

      {answered && (
        <Button
          className="mt-4 w-full"
          onClick={() => {
            if (isLast) return onDone(correct)
            setI(i + 1)
            setPicked(null)
          }}
        >
          {isLast ? `${t('nav.check')} →` : `${t('nav.next')} →`}
        </Button>
      )}

      <div className="mt-4 text-center text-sm font-bold text-teal-800/60">
        ⭐ {correct} / {LISTEN_QUIZ.length}
      </div>
    </Screen>
  )
}

function Row({ flag, text, label, active, onPlay, tone }) {
  const tones = {
    sky: 'bg-sky-50 hover:bg-sky-100 text-sky-950',
    emerald: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-950',
  }
  return (
    <button
      onClick={onPlay}
      aria-label={label}
      className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${tones[tone]} ${
        active ? 'ring-2 ring-teal-500' : ''
      }`}
    >
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-full bg-white text-lg shadow-sm ${
          active ? 'animate-pulse' : ''
        }`}
      >
        {active ? '⏸' : '▶️'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold opacity-50">
          {flag} {label}
        </span>
        <span className="block text-sm leading-snug font-semibold">{text}</span>
      </span>
    </button>
  )
}

function Notice({ tone, children }) {
  const tones = {
    amber: 'bg-amber-50 border-amber-300 text-amber-900',
    rose: 'bg-rose-50 border-rose-300 text-rose-900',
  }
  return <div className={`rounded-2xl border-2 px-4 py-3 text-xs/relaxed ${tones[tone]}`}>ℹ️ {children}</div>
}
