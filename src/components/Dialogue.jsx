import { useEffect, useState } from 'react'
import { sceneBg } from '../scenes'

// Сюжетная сцена: локация во весь экран, реплики героев одна за другой.
// Каждая реплика показана на двух языках сразу — это и есть «мост».
export default function Dialogue({
  t,
  lang,
  setLang,
  lines,
  bg,
  scene = '✨',
  sky = 'from-teal-300 to-emerald-200',
  planks = 0,
  total = 5,
  title,
  onDone,
}) {
  const other = lang === 'ru' ? 'kk' : 'ru'
  const [i, setI] = useState(0)
  const [shown, setShown] = useState('')

  const line = lines[i]
  const full = line[lang]
  const picture = sceneBg(bg)

  // Текст «печатается» — детям это нравится и заставляет читать
  useEffect(() => {
    setShown('')
    let n = 0
    const id = setInterval(() => {
      n += 2
      setShown(full.slice(0, n))
      if (n >= full.length) clearInterval(id)
    }, 16)
    return () => clearInterval(id)
  }, [full])

  const isDone = shown.length >= full.length
  const next = () => {
    if (!isDone) return setShown(full)
    if (i < lines.length - 1) setI(i + 1)
    else onDone()
  }

  return (
    <div
      data-dialogue
      className="relative flex min-h-dvh flex-col overflow-hidden bg-[#2f3d2a]"
      onClick={next}
    >
      {/* Фон локации */}
      {picture ? (
        <img src={picture} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-b ${sky}`}>
          <div className="animate-float absolute inset-0 grid place-items-center text-[140px] opacity-30 select-none">
            {scene}
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

      {/* Табличка с названием и счётчиком досок */}
      <div className="relative z-10 flex items-start justify-between gap-2 p-3">
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#5c3a1c] bg-gradient-to-b from-[#8a5a2c] to-[#6b4423] px-3 py-2 shadow-lg">
          <span className="text-xl">🌉</span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-sm leading-tight font-black text-[#f7e8c9]">
              {title || t('app.title')}
            </span>
            <span className="block font-serif text-[11px] leading-tight text-[#e7cfa4]">
              🪵 {planks}/{total} · {t('journey.planks')}
            </span>
          </span>
        </div>

        {setLang && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              setLang(lang === 'ru' ? 'kk' : 'ru')
            }}
            className="shrink-0 rounded-xl border-2 border-[#5c3a1c] bg-gradient-to-b from-[#f3dfae] to-[#e2c68a] px-3 py-2 font-serif text-xs font-black text-[#6b3f16] shadow-lg"
          >
            {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
          </button>
        )}
      </div>

      {/* Герой, который говорит */}
      <div className="relative z-10 flex flex-1 items-end justify-center pb-1">
        <div className="animate-float text-6xl drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
          {line.emoji}
        </div>
      </div>

      {/* Свиток с репликой */}
      <div className="relative z-10 mx-auto w-full max-w-2xl px-4 pb-5">
        <div className="relative rounded-lg border-y-4 border-[#b8863b] bg-gradient-to-b from-[#f7ead0] to-[#e9d6ab] px-4 py-3 shadow-2xl">
          <span className="absolute top-0 -left-3 h-full w-3 rounded-l-full bg-[#c9973f] shadow-inner" />
          <span className="absolute top-0 -right-3 h-full w-3 rounded-r-full bg-[#c9973f] shadow-inner" />

          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#b8863b] bg-[#fdf3dc] px-3 py-0.5 font-serif text-[11px] font-black text-[#6b3f16]">
              {line.who[lang]}
            </span>
            <div className="flex gap-1">
              {lines.map((_, k) => (
                <span
                  key={k}
                  className={`size-1.5 rounded-full ${k <= i ? 'bg-[#a2701f]' : 'bg-[#a2701f]/25'}`}
                />
              ))}
            </div>
          </div>

          <p className="mt-2 min-h-[3.25rem] font-serif text-[15px]/relaxed font-bold text-[#4a2c0c]">
            {shown}
            {!isDone && <span className="animate-pulse">▋</span>}
          </p>

          {isDone && (
            <p className="animate-rise mt-2 border-t border-[#b8863b]/40 pt-2 font-serif text-[13px]/relaxed text-[#7a5a30]">
              {line[other]}
            </p>
          )}

          <button
            data-next
            onClick={next}
            className="mt-3 w-full rounded-lg border-2 border-[#8a5a2c] bg-gradient-to-b from-[#e8b877] via-[#d09a55] to-[#c58c46] py-2.5 font-serif text-base font-black text-[#4a2c0c] shadow transition hover:brightness-105 active:scale-[0.99]"
          >
            {isDone ? (i === lines.length - 1 ? `${t('nav.go')} →` : `${t('nav.next')} →`) : '···'}
          </button>
        </div>
      </div>
    </div>
  )
}
