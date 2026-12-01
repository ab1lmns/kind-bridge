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
  const prevWho = i > 0 ? lines[i - 1].who[lang] : null
  const newSpeaker = prevWho !== line.who[lang]

  // Текст «печатается» — детям это нравится и заставляет читать
  useEffect(() => {
    setShown('')
    let n = 0
    const id = setInterval(() => {
      n += 2
      setShown(full.slice(0, n))
      if (n >= full.length) clearInterval(id)
    }, 18)
    return () => clearInterval(id)
  }, [full])

  const isDone = shown.length >= full.length
  const next = () => {
    if (!isDone) return setShown(full)
    if (i < lines.length - 1) setI(i + 1)
    else onDone()
  }

  // Стрелка вправо на клавиатуре — тоже «дальше»
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      data-dialogue
      className="relative flex min-h-dvh cursor-pointer flex-col overflow-hidden bg-[#2f3d2a] select-none"
      onClick={next}
    >
      {/* Фон локации */}
      {picture ? (
        <img
          src={picture}
          alt=""
          className="animate-kenburns absolute inset-0 h-full w-full object-cover will-change-transform"
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-b ${sky}`}>
          <div className="animate-float absolute inset-0 grid place-items-center text-[140px] opacity-30 select-none">
            {scene}
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)]" />

      {/* Табличка с названием и счётчиком досок */}
      <div className="relative z-10 flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="animate-rise flex min-w-0 items-center gap-2 rounded-xl border-2 border-[#5c3a1c] bg-gradient-to-b from-[#8a5a2c] to-[#6b4423] px-3 py-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)]">
          <span className="text-xl">🌉</span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-sm leading-tight font-bold text-[#f7e8c9]">
              {title || t('app.title')}
            </span>
            <span className="mt-0.5 flex items-center gap-1">
              {Array.from({ length: total }, (_, k) => (
                <span
                  key={k}
                  className={`h-1.5 w-3 rounded-sm transition-colors duration-500 ${
                    k < planks ? 'bg-[#f3c27a]' : 'bg-[#f7e8c9]/20'
                  }`}
                />
              ))}
              <span className="ml-1 font-serif text-[10px] leading-none text-[#e7cfa4]">
                {planks}/{total}
              </span>
            </span>
          </span>
        </div>

        {setLang && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              setLang(lang === 'ru' ? 'kk' : 'ru')
            }}
            className="animate-rise shrink-0 rounded-xl border-2 border-[#5c3a1c] bg-gradient-to-b from-[#f3dfae] to-[#e2c68a] px-3 py-2 font-serif text-xs font-bold text-[#6b3f16] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:scale-95"
          >
            {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
          </button>
        )}
      </div>

      {/* Герой, который говорит */}
      <div className="relative z-10 flex flex-1 items-end justify-center pb-2">
        <div key={`${i}-${line.emoji}`} className={newSpeaker ? 'animate-pop' : 'animate-fade'}>
          <div className="relative">
            <span className="absolute inset-x-2 -bottom-1 h-3 rounded-full bg-black/40 blur-md" />
            <div className="animate-float relative text-7xl drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] sm:text-8xl">
              {line.emoji}
            </div>
          </div>
        </div>
      </div>

      {/* Свиток с репликой */}
      <div className="relative z-10 mx-auto w-full max-w-2xl px-5 pb-6">
        <div className="animate-unroll relative rounded-lg border-y-4 border-[#b8863b] bg-gradient-to-b from-[#fbf0d8] to-[#ead6a8] px-5 py-4 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)]">
          <span className="absolute top-0 -left-3 h-full w-3 rounded-l-full bg-gradient-to-r from-[#a87a2f] to-[#d4a24a] shadow-inner" />
          <span className="absolute top-0 -right-3 h-full w-3 rounded-r-full bg-gradient-to-l from-[#a87a2f] to-[#d4a24a] shadow-inner" />
          <span className="paper-grain pointer-events-none absolute inset-0 rounded-lg opacity-70" />

          <div className="relative flex items-center justify-between gap-2">
            <span
              key={line.who[lang]}
              className="animate-scale-in rounded-full border border-[#b8863b] bg-gradient-to-b from-[#fff8e6] to-[#f6e3b8] px-3 py-0.5 font-serif text-[12px] font-bold text-[#6b3f16] shadow-sm"
            >
              {line.who[lang]}
            </span>
            <div className="flex items-center gap-1">
              {lines.map((_, k) => (
                <span
                  key={k}
                  className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    k === i ? 'w-5 bg-[#a2701f]' : k < i ? 'w-1.5 bg-[#a2701f]/70' : 'w-1.5 bg-[#a2701f]/25'
                  }`}
                />
              ))}
            </div>
          </div>

          <p className="relative mt-2.5 min-h-[3.4rem] font-serif text-[16px]/relaxed font-bold text-[#4a2c0c]">
            {shown}
            {!isDone && (
              <span className="ml-0.5 inline-block h-[1.05em] w-[3px] translate-y-[2px] animate-pulse rounded-full bg-[#a2701f]" />
            )}
          </p>

          <div
            className={`relative grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isDone ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <p className="mt-2 border-t border-dashed border-[#b8863b]/50 pt-2 font-serif text-[13.5px]/relaxed text-[#7a5a30] italic">
                <span className="mr-1 not-italic">{other === 'kk' ? '🇰🇿' : '🇷🇺'}</span>
                {line[other]}
              </p>
            </div>
          </div>

          <button
            data-next
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="sheen group relative mt-3.5 w-full rounded-lg border-2 border-[#8a5a2c] bg-gradient-to-b from-[#efc48a] via-[#d9a560] to-[#c58c46] py-2.5 font-serif text-base font-bold text-[#4a2c0c] shadow-[0_6px_14px_-6px_rgba(74,44,12,0.7),inset_0_1px_0_rgba(255,255,255,0.45)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.99]"
          >
            {isDone ? (
              <span className="inline-flex items-center gap-2">
                {i === lines.length - 1 ? t('nav.go') : t('nav.next')}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            ) : (
              <span className="inline-flex gap-1">
                <Dot d="0s" />
                <Dot d="0.15s" />
                <Dot d="0.3s" />
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function Dot({ d }) {
  return (
    <span
      className="inline-block size-1.5 animate-bounce rounded-full bg-[#4a2c0c]/70"
      style={{ animationDelay: d }}
    />
  )
}
