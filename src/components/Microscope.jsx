import { useMemo, useState } from 'react'
import { EXAMPLES, HL, METHODS, MICRO_TASKS, WORD_STATS } from '../data/content'
import { Button, Card, Screen, StageHeader } from './ui'

// Ледяной дворец: сначала рассматриваем слова под микроскопом,
// потом освобождаем их — ищем каждому русскому слову казахскую пару.
export default function Microscope({ t, lang, onComplete }) {
  const [phase, setPhase] = useState('explore')

  if (phase === 'explore') return <Explore t={t} lang={lang} onDone={() => setPhase('task')} />
  return (
    <FindPair
      t={t}
      lang={lang}
      onDone={(c) => onComplete({ correct: c, total: MICRO_TASKS.length })}
    />
  )
}

// ——— Часть 1: свободный просмотр примеров ———
function Explore({ t, lang, onDone }) {
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(0)
  const [activeKey, setActiveKey] = useState(null)
  const [seen, setSeen] = useState(() => new Set(['all-0']))

  const list = useMemo(
    () => (filter === 'all' ? EXAMPLES : EXAMPLES.filter((e) => e.method === filter)),
    [filter],
  )
  const ex = list[index % list.length]
  const method = METHODS[ex.method]

  const go = (delta) => {
    const next = (index + delta + list.length) % list.length
    setIndex(next)
    setActiveKey(null)
    setSeen((s) => new Set(s).add(`${filter}-${next}`))
  }

  const allSeen = seen.size >= 5

  return (
    <Screen>
      <StageHeader emoji="🔬" title={t('micro.title')} subtitle={t('micro.exploreHint')} />

      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <Chip
          active={filter === 'all'}
          onClick={() => {
            setFilter('all')
            setIndex(0)
          }}
        >
          {t('micro.all')} · {EXAMPLES.length}
        </Chip>
        {Object.values(METHODS).map((m) => (
          <Chip
            key={m.key}
            active={filter === m.key}
            onClick={() => {
              setFilter(m.key)
              setIndex(0)
              setActiveKey(null)
            }}
          >
            {m.emoji} {m[lang]} · {EXAMPLES.filter((e) => e.method === m.key).length}
          </Chip>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between gap-2 border-b border-teal-900/5 px-4 py-2.5">
          <span className="truncate text-xs font-bold text-teal-800/60">{ex.where[lang]}</span>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-bold ${method.color}`}
          >
            {method.emoji} {method[lang]}
          </span>
        </div>

        <div className="divide-y divide-teal-900/5 sm:grid sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Line
            flag="🇷🇺"
            label={t('micro.ru')}
            segments={ex.ru}
            activeKey={activeKey}
            setActiveKey={setActiveKey}
          />
          <Line
            flag="🇰🇿"
            label={t('micro.kk')}
            segments={ex.kk}
            activeKey={activeKey}
            setActiveKey={setActiveKey}
          />
        </div>

        <div className="border-t border-teal-900/5 bg-teal-50/50 px-4 py-3">
          <div className="text-[11px] font-bold tracking-wide text-teal-700/60 uppercase">
            {t('micro.note')}
          </div>
          <p className="mt-1 text-sm/relaxed text-teal-900/85">{ex.note[lang]}</p>
        </div>
      </Card>

      <p className="mt-2 px-1 text-center text-xs text-teal-800/50">🎨 {t('micro.legend')}</p>

      <div className="mt-3 flex items-center gap-3">
        <Button variant="secondary" onClick={() => go(-1)} className="flex-1">
          ←
        </Button>
        <span className="shrink-0 text-sm font-bold text-teal-800/70">
          {(index % list.length) + 1} {t('micro.of')} {list.length}
        </span>
        <Button variant="secondary" onClick={() => go(1)} className="flex-1">
          →
        </Button>
      </div>

      <Card className="mt-6 p-4">
        <h3 className="text-sm font-extrabold text-teal-950">{t('micro.stats')}</h3>
        <div className="mt-3 space-y-2">
          {WORD_STATS.map((w) => (
            <div key={w.word} className="flex items-center gap-2">
              <span
                className={`w-24 shrink-0 truncate rounded-lg px-2 py-1 text-center text-xs font-bold ${
                  w.lang === 'ru' ? 'bg-sky-100 text-sky-800' : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {w.word}
              </span>
              <div className="h-6 flex-1 overflow-hidden rounded-lg bg-teal-900/5">
                <div
                  className={`flex h-full items-center justify-end rounded-lg px-2 text-[11px] font-bold text-white ${
                    w.lang === 'ru' ? 'bg-sky-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${(w.count / 13) * 100}%` }}
                >
                  {w.count}
                </div>
              </div>
              <span className="hidden w-32 shrink-0 text-[11px] text-teal-800/60 sm:block">
                {w.meaning[lang]}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs/relaxed text-teal-800/60">{t('micro.statsNote')}</p>
      </Card>

      <Button className="mt-6 w-full" variant="amber" disabled={!allSeen} onClick={onDone}>
        {allSeen ? `❄️ ${t('micro.startTask')} →` : `👀 ${t('micro.more')} ${seen.size}/5`}
      </Button>
    </Screen>
  )
}

// ——— Часть 2: «найди пару» — лёд тает ———
function FindPair({ t, lang, onDone }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correct, setCorrect] = useState(0)

  const task = MICRO_TASKS[i]
  const ex = EXAMPLES.find((e) => e.id === task.ex)
  const target = ex.ru
    .filter((s) => s.c === task.c)
    .map((s) => s.t)
    .join(' / ')
  const isLast = i === MICRO_TASKS.length - 1
  const answered = picked !== null
  const isRight = answered && picked === task.c

  const pick = (c) => {
    if (answered) return
    setPicked(c)
    if (c === task.c) setCorrect((v) => v + 1)
  }

  const next = () => {
    if (isLast) return onDone(correct)
    setI(i + 1)
    setPicked(null)
  }

  return (
    <Screen>
      <StageHeader emoji="❄️" title={t('micro.taskTitle')} subtitle={t('micro.taskHint')} />

      <div className="mb-3 flex items-center gap-2">
        {MICRO_TASKS.map((_, k) => (
          <span
            key={k}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              k < i ? 'bg-teal-500' : k === i ? 'bg-teal-400' : 'bg-teal-900/10'
            }`}
          />
        ))}
      </div>

      <Card className="bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
        <div className="text-[11px] font-bold tracking-wide text-sky-700/70 uppercase">
          {t('micro.findPair')}
        </div>
        <div className="mt-1 text-2xl font-black text-sky-950">«{target}»</div>

        <p className="mt-3 text-sm/relaxed font-semibold text-teal-950/80">
          {ex.ru.map((seg, k) =>
            seg.c === task.c ? (
              <mark key={k} className={`rounded-md px-1 py-0.5 ${HL[seg.c]}`}>
                {seg.t}
              </mark>
            ) : (
              <span key={k}>{seg.t}</span>
            ),
          )}
        </p>
      </Card>

      <p className="mt-4 mb-2 px-1 text-center text-sm font-bold text-teal-800/70">
        🇰🇿 {t('micro.tapWord')}
      </p>

      <Card className="p-4">
        <p className="text-[17px] leading-loose font-semibold text-teal-950">
          {ex.kk.map((seg, k) => {
            if (!seg.c) return <span key={k}>{seg.t}</span>
            const state = !answered
              ? 'idle'
              : seg.c === task.c
                ? 'right'
                : seg.c === picked
                  ? 'wrong'
                  : 'dim'
            const styles = {
              idle: 'bg-sky-100 text-sky-900 ring-2 ring-sky-200 hover:ring-sky-400 active:scale-95',
              right: 'bg-emerald-400 text-white ring-2 ring-emerald-500',
              wrong: 'bg-rose-400 text-white ring-2 ring-rose-500 animate-shake',
              dim: 'bg-teal-900/5 text-teal-900/30',
            }
            return (
              <button
                key={k}
                onClick={() => pick(seg.c)}
                disabled={answered}
                className={`mx-0.5 rounded-lg px-1.5 py-1 font-bold transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] enabled:hover:-translate-y-0.5 ${styles[state]}`}
              >
                {seg.t}
              </button>
            )
          })}
        </p>
      </Card>

      {answered && (
        <Card
          className={`mt-4 animate-rise p-4 ${isRight ? 'bg-emerald-50' : 'bg-amber-50'}`}
        >
          <div className="text-sm font-extrabold text-teal-950">
            {isRight ? `✅ ${t('micro.melted')}` : `❄️ ${t('micro.notThis')}`}
          </div>
          <p className="mt-1 text-sm/relaxed text-teal-900/80">{ex.note[lang]}</p>
          <Button className="mt-3 w-full" onClick={next}>
            {isLast ? `${t('nav.check')} →` : `${t('nav.next')} →`}
          </Button>
        </Card>
      )}

      <div className="mt-4 text-center text-sm font-bold text-teal-800/60">
        ⭐ {correct} / {MICRO_TASKS.length}
      </div>
    </Screen>
  )
}

function Chip({ active, ...props }) {
  return (
    <button
      className={`shrink-0 rounded-full border-2 px-3 py-1.5 text-xs font-bold whitespace-nowrap transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
        active
          ? 'border-teal-600 bg-teal-600 text-white'
          : 'border-teal-200 bg-white text-teal-800 hover:border-teal-400'
      }`}
      {...props}
    />
  )
}

function Line({ flag, label, segments, activeKey, setActiveKey }) {
  return (
    <div className="px-4 py-4">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-teal-700/60 uppercase">
        <span className="text-sm">{flag}</span>
        {label}
      </div>
      <p className="text-[17px] leading-relaxed font-semibold text-teal-950">
        {segments.map((seg, i) =>
          seg.c ? (
            <mark
              key={i}
              onClick={() => setActiveKey(activeKey === seg.c ? null : seg.c)}
              className={`cursor-pointer rounded-md px-1 py-0.5 transition ${HL[seg.c]} ${
                activeKey === seg.c ? 'ring-2 ring-teal-900/40' : ''
              } ${activeKey && activeKey !== seg.c ? 'opacity-35' : ''}`}
            >
              {seg.t}
            </mark>
          ) : (
            <span key={i} className={activeKey ? 'opacity-45 transition' : 'transition'}>
              {seg.t}
            </span>
          ),
        )}
      </p>
    </div>
  )
}
