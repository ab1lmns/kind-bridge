import { useMemo, useState } from 'react'
import { Button, Modal } from './ui'

// Заставка игры. Фон — обложка книги (src/assets/cover.jpg).
// В офлайн-сборке картинка вшивается прямо в index.html.
import cover from '../assets/cover.jpg'

export default function Menu({ t, lang, setLang, hasProgress, name, onPlay, onLogout }) {
  const [bookOpen, setBookOpen] = useState(false)

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-teal-950">
      {/* Обложка на весь экран — медленно «дышит» */}
      <img
        src={cover}
        alt=""
        className="animate-kenburns absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      {/* Затемнение сверху и снизу, чтобы текст читался поверх картинки */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-teal-950/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-teal-950 via-teal-950/80 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(4,47,46,0.45)_100%)]" />

      <Sparkles />

      {/* Переключатель языка */}
      <LangPill lang={lang} setLang={setLang} />

      {/* Заголовок и кнопки — внизу */}
      <div className="relative z-10 mt-auto w-full px-6 pb-9">
        <div className="mx-auto w-full max-w-lg">
          <div className="stagger text-center">
            <p className="text-[11px] font-black tracking-[0.35em] text-amber-200/90 uppercase drop-shadow">
              {t('menu.byline')}
            </p>
            <h1 className="title-shadow mt-1 text-3xl leading-[1.05] font-black text-white sm:text-4xl">
              {t('menu.titleTop')}
            </h1>
            <h1 className="title-gold text-5xl leading-[1.1] font-black sm:text-6xl">
              {t('menu.titleBottom')}
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm/relaxed font-semibold text-white/85 drop-shadow">
              {t('menu.tagline')}
            </p>
          </div>

          <div className="stagger mt-6 flex flex-col gap-3 [&>*]:[animation-delay:0.45s]">
            <button
              onClick={onPlay}
              className="sheen sheen-auto animate-glow group w-full rounded-2xl bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 px-6 py-4 text-xl font-black text-amber-950 ring-2 ring-white/70 transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98]"
            >
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                ▶
              </span>{' '}
              {hasProgress ? t('menu.continue') : t('menu.play')}
            </button>
            <button
              onClick={() => setBookOpen(true)}
              className="sheen w-full rounded-2xl border-2 border-white/60 bg-white/10 px-6 py-3.5 text-base font-black text-white shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/90 hover:bg-white/25 active:translate-y-0 active:scale-[0.98]"
            >
              📖 {t('menu.book')}
            </button>
          </div>

          {name && (
            <p className="animate-fade mt-5 text-center text-xs text-white/70 drop-shadow [animation-delay:0.7s]">
              {t('menu.playingAs')}{' '}
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-black text-white backdrop-blur">
                {name}
              </span>
              {' · '}
              <button
                onClick={onLogout}
                className="underline decoration-white/40 underline-offset-4 transition hover:text-white hover:decoration-white"
              >
                {t('menu.switchPlayer')}
              </button>
            </p>
          )}
        </div>
      </div>

      {bookOpen && <BookModal t={t} onClose={() => setBookOpen(false)} />}
    </div>
  )
}

export function LangPill({ lang, setLang }) {
  return (
    <button
      onClick={() => setLang(lang === 'ru' ? 'kk' : 'ru')}
      className="animate-fade absolute top-4 right-4 z-20 rounded-xl border-2 border-white/60 bg-white/15 px-3.5 py-1.5 text-xs font-black tracking-wide text-white shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/35 active:scale-95"
    >
      {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
    </button>
  )
}

// Золотые искорки медленно поднимаются вверх
export function Sparkles({ count = 18 }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 8,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
      })),
    [count],
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d) => (
        <span
          key={d.id}
          className="sparkle"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function BookModal({ t, onClose }) {
  return (
    <Modal onClose={onClose} className="max-h-[85dvh] overflow-y-auto">
      <div className="flex items-start gap-3">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-100 to-teal-100 text-3xl shadow-sm">
          📖
        </span>
        <div>
          <h3 className="text-lg leading-tight font-black text-teal-950">{t('book.title')}</h3>
          <p className="mt-0.5 text-xs font-bold text-teal-700/70">{t('book.author')}</p>
        </div>
      </div>

      <p className="mt-4 text-sm/relaxed text-teal-900/85">{t('book.about')}</p>

      <div className="mt-4 space-y-2 rounded-2xl bg-gradient-to-br from-teal-50 to-amber-50/60 p-3.5 text-xs/relaxed text-teal-900/80 ring-1 ring-teal-900/5">
        <div>
          <span className="font-bold">🇷🇺 </span>
          {t('book.ruEdition')}
        </div>
        <div>
          <span className="font-bold">🇰🇿 </span>
          {t('book.kkEdition')}
        </div>
      </div>

      <p className="mt-4 text-sm/relaxed text-teal-900/85">{t('book.project')}</p>

      <Button className="mt-5 w-full" onClick={onClose}>
        {t('about.close')}
      </Button>
    </Modal>
  )
}
