import { useMemo, useState } from 'react'
import cover from '../assets/cover.jpg'
import { listProfileNames } from '../profiles'
import { LangPill, Sparkles } from './Menu'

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
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-teal-950">
      <img
        src={cover}
        alt=""
        className="animate-kenburns absolute inset-0 h-full w-full scale-110 object-cover blur-[3px]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-teal-950/70 via-teal-950/75 to-teal-950/90" />
      <Sparkles count={12} />

      <LangPill lang={lang} setLang={setLang} />

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-10">
        <div className="animate-scale-in w-full max-w-sm rounded-[28px] border border-white/40 bg-white/95 p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="stagger">
            <div className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-amber-100 via-white to-teal-100 text-5xl shadow-inner ring-4 ring-amber-200/60">
              <span className="animate-sway inline-block origin-bottom">🧒</span>
            </div>
            <h1 className="mt-4 text-center text-2xl font-black tracking-tight text-teal-950">
              {t('gate.title')}
            </h1>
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
                className="mt-5 w-full rounded-2xl border-2 border-teal-100 bg-teal-50/50 px-4 py-3.5 text-center text-lg font-bold text-teal-950 transition duration-300 outline-none placeholder:font-semibold placeholder:text-teal-800/35 focus:border-teal-400 focus:bg-white focus:shadow-[0_0_0_5px_rgba(45,212,191,0.18)]"
              />
              <button
                type="submit"
                disabled={!value.trim()}
                className="sheen mt-3 w-full rounded-2xl bg-gradient-to-b from-amber-200 via-amber-300 to-amber-500 px-6 py-3.5 text-lg font-black text-amber-950 shadow-[0_12px_28px_-10px_rgba(217,119,6,0.7),inset_0_1px_0_rgba(255,255,255,0.6)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98] disabled:translate-y-0 disabled:opacity-40 disabled:saturate-50"
              >
                {t('gate.enter')} →
              </button>
            </form>

            {known.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 text-[11px] font-black tracking-wider text-teal-700/50 uppercase">
                  <span className="h-px flex-1 bg-teal-900/10" />
                  {t('gate.known')}
                  <span className="h-px flex-1 bg-teal-900/10" />
                </div>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {known.map((n) => (
                    <button
                      key={n}
                      onClick={() => submit(n)}
                      className="rounded-full border-2 border-teal-100 bg-white px-3.5 py-1.5 text-sm font-bold text-teal-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50 hover:shadow-md active:scale-95"
                    >
                      🧒 {n}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-5 text-center text-[11px] leading-relaxed text-teal-700/50">
              {t('gate.newHint')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
