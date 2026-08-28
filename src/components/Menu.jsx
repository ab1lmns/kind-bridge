import { useState } from 'react'
import { Button, Card } from './ui'

// Заставка игры. Фон — обложка книги (src/assets/cover.jpg).
// В офлайн-сборке картинка вшивается прямо в index.html.
import cover from '../assets/cover.jpg'

export default function Menu({ t, lang, setLang, hasProgress, name, onPlay, onLogout }) {
  const [bookOpen, setBookOpen] = useState(false)

  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden bg-teal-900"
    >
      {/* Обложка на весь экран */}
      <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />

      {/* Затемнение сверху и снизу, чтобы текст читался поверх картинки */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-teal-950/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-teal-950 via-teal-950/80 to-transparent" />

      {/* Переключатель языка */}
      <button
        onClick={() => setLang(lang === 'ru' ? 'kk' : 'ru')}
        className="absolute top-4 right-4 z-20 rounded-xl border-2 border-white/70 bg-white/20 px-3 py-1.5 text-xs font-black text-white backdrop-blur transition hover:bg-white/40"
      >
        {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
      </button>

      {/* Заголовок и кнопки — внизу */}
      <div className="relative z-10 mt-auto w-full px-6 pb-8">
        <div className="mx-auto w-full max-w-lg">
          <div className="text-center">
            <h1 className="title-shadow text-3xl leading-[1.05] font-black text-white sm:text-4xl">
              {t('menu.titleTop')}
            </h1>
            <h1 className="title-shadow text-4xl leading-[1.05] font-black text-amber-300 sm:text-5xl">
              {t('menu.titleBottom')}
            </h1>
            <p className="mt-2 text-sm/relaxed font-semibold text-white/85 drop-shadow">
              {t('menu.tagline')}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <button
              onClick={onPlay}
              className="w-full rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-6 py-4 text-xl font-black text-amber-950 shadow-xl shadow-amber-900/40 ring-2 ring-white/60 transition hover:from-amber-200 hover:to-amber-400 active:scale-[0.98]"
            >
              ▶ {hasProgress ? t('menu.continue') : t('menu.play')}
            </button>
            <button
              onClick={() => setBookOpen(true)}
              className="w-full rounded-2xl border-2 border-white/70 bg-white/15 px-6 py-3.5 text-base font-black text-white backdrop-blur transition hover:bg-white/35 active:scale-[0.98]"
            >
              📖 {t('menu.book')}
            </button>
          </div>

          {name && (
            <p className="mt-4 text-center text-xs text-white/70 drop-shadow">
              {t('menu.playingAs')} <span className="font-black text-white">{name}</span>
              {' · '}
              <button
                onClick={onLogout}
                className="underline underline-offset-2 hover:text-white"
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

function BookModal({ t, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-teal-950/50 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <Card
        className="max-h-[85dvh] w-full max-w-lg animate-rise overflow-y-auto p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span className="text-4xl">📖</span>
          <div>
            <h3 className="text-lg leading-tight font-extrabold text-teal-950">
              {t('book.title')}
            </h3>
            <p className="text-xs font-bold text-teal-700/70">{t('book.author')}</p>
          </div>
        </div>

        <p className="mt-3 text-sm/relaxed text-teal-900/85">{t('book.about')}</p>

        <div className="mt-4 space-y-2 rounded-2xl bg-teal-50 p-3 text-xs/relaxed text-teal-900/80">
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

        <Button className="mt-4 w-full" onClick={onClose}>
          {t('about.close')}
        </Button>
      </Card>
    </div>
  )
}
