import { useMemo, useState } from 'react'
import cover from '../assets/cover.jpg'
import { listProfileNames } from '../profiles'

// Экран входа по имени — вместо логина/почты. Прогресс запоминается за именем:
// то же имя продолжает сказку с того же места, новое имя начинает её с начала.
export default function NameGate({ t, lang, setLang, onSubmit }) {
  const [value, setValue] = useState('')
  const known = useMemo(listProfileNames, [])

  const submit = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    onSubmit(trimmed)
  }

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-teal-900">
      <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-teal-950/75 backdrop-blur-[2px]" />

      <button
        onClick={() => setLang(lang === 'ru' ? 'kk' : 'ru')}
        className="absolute top-4 right-4 z-20 rounded-xl border-2 border-white/70 bg-white/20 px-3 py-1.5 text-xs font-black text-white backdrop-blur transition hover:bg-white/40"
      >
        {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
      </button>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm rounded-3xl border-2 border-white/25 bg-white/97 p-6 shadow-2xl animate-rise">
          <div className="text-center text-4xl">🧒</div>
          <h1 className="mt-2 text-center text-xl font-black text-teal-950">{t('gate.title')}</h1>
          <p className="mt-1.5 text-center text-sm/relaxed text-teal-800/70">{t('gate.subtitle')}</p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              submit(value)
            }}
          >
            <input
              autoFocus
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t('gate.placeholder')}
              maxLength={30}
              className="mt-4 w-full rounded-2xl border-2 border-teal-200 px-4 py-3 text-center text-lg font-bold text-teal-950 outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              disabled={!value.trim()}
              className="mt-3 w-full rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 px-6 py-3.5 text-lg font-black text-amber-950 shadow-lg shadow-amber-900/20 transition hover:from-amber-200 hover:to-amber-400 active:scale-[0.98] disabled:opacity-40"
            >
              {t('gate.enter')} →
            </button>
          </form>

          {known.length > 0 && (
            <div className="mt-5">
              <div className="text-center text-[11px] font-bold tracking-wide text-teal-700/50 uppercase">
                {t('gate.known')}
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {known.map((n) => (
                  <button
                    key={n}
                    onClick={() => submit(n)}
                    className="rounded-full border-2 border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-bold text-teal-800 transition hover:border-teal-400 hover:bg-teal-100 active:scale-95"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="mt-4 text-center text-[11px] leading-relaxed text-teal-700/50">
            {t('gate.newHint')}
          </p>
        </div>
      </div>
    </div>
  )
}
