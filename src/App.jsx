import { useCallback, useEffect, useMemo, useState } from 'react'
import { makeT } from './i18n'
import { FINALE, LOCATIONS, PROLOGUE } from './data/story'
import { getLastName, loadProfile, saveProfile, setLastName } from './profiles'
import { Button, Card, ProgressBar } from './components/ui'
import Menu from './components/Menu'
import NameGate from './components/NameGate'
import Journey, { PlankShelf } from './components/Journey'
import Dialogue from './components/Dialogue'
import Reward from './components/Reward'
import Finale from './components/Finale'
import Microscope from './components/Microscope'
import Listen from './components/Listen'
import BridgeGame from './components/BridgeGame'
import AskarCheck from './components/AskarCheck'
import KindAnswer from './components/KindAnswer'

const LANG_KEY = 'most-dobroty-lang'

const GAMES = {
  listen: Listen,
  askar: AskarCheck,
  bridge: BridgeGame,
  micro: Microscope,
  kind: KindAnswer,
}

function loadLang() {
  try {
    return localStorage.getItem(LANG_KEY) ?? 'ru'
  } catch {
    return 'ru'
  }
}

// При открытии сайта мы сразу пробуем узнать, кто последний играл на этом
// устройстве (по имени), и подгружаем его прогресс — как "запомнить меня".
function loadSession() {
  const name = getLastName()
  const profile = loadProfile(name)
  if (!name || !profile) return { name: '', done: {}, scores: {}, seenPrologue: false }
  return {
    name,
    done: profile.done ?? {},
    scores: profile.scores ?? {},
    seenPrologue: profile.seenPrologue ?? false,
  }
}

export default function App() {
  const initial = useMemo(loadSession, [])
  const [lang, setLang] = useState(loadLang)
  const [name, setName] = useState(initial.name)
  const [done, setDone] = useState(initial.done)
  const [scores, setScores] = useState(initial.scores)
  const [seenPrologue, setSeenPrologue] = useState(initial.seenPrologue)
  const [scene, setScene] = useState({ t: 'menu' })
  const [aboutOpen, setAboutOpen] = useState(false)

  const t = useMemo(() => makeT(lang), [lang])
  const loc = scene.id ? LOCATIONS.find((l) => l.id === scene.id) : null
  const planks = LOCATIONS.filter((l) => done[l.id]).length

  useEffect(() => {
    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* приватный режим */
    }
  }, [lang])

  // Прогресс сохраняется в профиль текущего имени при каждом изменении
  useEffect(() => {
    if (!name) return
    saveProfile(name, { done, scores, seenPrologue, lang })
  }, [name, done, scores, seenPrologue, lang])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [scene])

  const finishGame = useCallback((id, score) => {
    setScores((s) => ({ ...s, [id]: score }))
    setScene({ t: 'outro', id })
  }, [])

  // Вход по имени: то же имя — продолжаем сохранённый прогресс,
  // новое имя — сказка начинается с самого начала.
  const login = (rawName) => {
    const trimmed = rawName.trim()
    if (!trimmed) return
    const profile = loadProfile(trimmed)
    setName(trimmed)
    setLastName(trimmed)
    if (profile) {
      setDone(profile.done ?? {})
      setScores(profile.scores ?? {})
      setSeenPrologue(profile.seenPrologue ?? false)
      if (profile.lang) setLang(profile.lang)
      setScene(profile.seenPrologue ? { t: 'map' } : { t: 'prologue' })
    } else {
      setDone({})
      setScores({})
      setSeenPrologue(false)
      setScene({ t: 'prologue' })
    }
  }

  // Сменить игрока: прогресс этого имени остаётся сохранённым, просто выходим из него
  const logout = () => {
    setName('')
    setLastName('')
    setDone({})
    setScores({})
    setSeenPrologue(false)
    setScene({ t: 'menu' })
  }

  const reset = () => {
    if (!window.confirm(t('home.resetConfirm'))) return
    setDone({})
    setScores({})
    setSeenPrologue(false)
    setScene({ t: 'prologue' })
  }

  // ——— Заставка: полностью свой экран, без шапки ———
  if (scene.t === 'menu')
    return (
      <Menu
        t={t}
        lang={lang}
        setLang={setLang}
        hasProgress={seenPrologue}
        name={name}
        onLogout={logout}
        onPlay={() => {
          if (name) {
            setScene(seenPrologue ? { t: 'map' } : { t: 'prologue' })
          } else {
            setScene({ t: 'gate' })
          }
        }}
      />
    )

  // ——— Вход по имени ———
  if (scene.t === 'gate')
    return <NameGate t={t} lang={lang} setLang={setLang} onSubmit={login} />

  // ——— Сцены-диалоги идут во весь экран, без лишней обвязки ———
  if (scene.t === 'prologue')
    return (
      <Dialogue
        t={t}
        lang={lang}
        setLang={setLang}
        planks={planks}
        lines={PROLOGUE}
        bg="prologue"
        scene="🌉"
        sky="from-teal-400 to-emerald-200"
        onDone={() => {
          setSeenPrologue(true)
          setScene({ t: 'map' })
        }}
      />
    )

  if (scene.t === 'intro' || scene.t === 'outro')
    return (
      <Dialogue
        t={t}
        lang={lang}
        setLang={setLang}
        planks={planks}
        title={loc.title[lang]}
        lines={scene.t === 'intro' ? loc.intro : loc.outro}
        bg={loc.id}
        scene={loc.scene}
        sky={loc.sky}
        onDone={() => {
          if (scene.t === 'intro') return setScene({ t: 'game', id: loc.id })
          setDone((d) => ({ ...d, [loc.id]: true }))
          setScene({ t: 'reward', id: loc.id })
        }}
      />
    )

  if (scene.t === 'finaleDialog')
    return (
      <Dialogue
        t={t}
        lang={lang}
        setLang={setLang}
        planks={planks}
        lines={FINALE}
        bg="finale"
        scene="🌉"
        sky="from-amber-300 to-emerald-200"
        onDone={() => setScene({ t: 'finale' })}
      />
    )

  if (scene.t === 'map')
    return (
      <>
        <Journey
          t={t}
          lang={lang}
          setLang={setLang}
          done={done}
          onOpen={(id) => setScene({ t: 'intro', id })}
          onFinale={() => setScene({ t: 'finaleDialog' })}
          onAbout={() => setAboutOpen(true)}
          onReset={reset}
          onMenu={() => setScene({ t: 'menu' })}
        />
        {aboutOpen && <AboutModal t={t} onClose={() => setAboutOpen(false)} />}
      </>
    )

  return (
    <Shell
      t={t}
      lang={lang}
      setLang={setLang}
      planks={planks}
      onMap={scene.t !== 'map' ? () => setScene({ t: 'map' }) : null}
      onMenu={() => setScene({ t: 'menu' })}
      title={loc ? loc.title[lang] : null}
    >
      {scene.t === 'game' &&
        (() => {
          const Game = GAMES[loc.game]
          return (
            <>
              <Game t={t} lang={lang} onComplete={(score) => finishGame(loc.id, score)} />
              <PlankShelf t={t} lang={lang} done={done} floating />
            </>
          )
        })()}

      {scene.t === 'reward' && (
        <Reward
          t={t}
          lang={lang}
          loc={loc}
          onDone={() =>
            setScene(
              loc.id === LOCATIONS[LOCATIONS.length - 1].id
                ? { t: 'finaleDialog' }
                : { t: 'map' },
            )
          }
        />
      )}

      {scene.t === 'finale' && (
        <Finale t={t} lang={lang} scores={scores} name={name} onHome={() => setScene({ t: 'map' })} />
      )}

      {aboutOpen && <AboutModal t={t} onClose={() => setAboutOpen(false)} />}
    </Shell>
  )
}

function Shell({ t, lang, setLang, planks, onMap, onMenu, title, bare, children }) {
  return (
    <div className="min-h-dvh bg-[radial-gradient(ellipse_at_top,#e6fffa_0%,#f0f9f6_45%,#eef7ff_100%)]">
      <header className="no-print sticky top-0 z-40 border-b border-teal-900/5 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-2">
          <button
            onClick={onMenu}
            aria-label={t('app.title')}
            className="shrink-0 rounded-lg text-2xl transition hover:scale-110"
          >
            🌉
          </button>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm leading-tight font-extrabold text-teal-950">
              {title || t('app.title')}
            </span>
            <span className="block text-[11px] leading-tight text-teal-700/60">
              🪵 {planks}/{LOCATIONS.length} · {t('journey.planks')}
            </span>
          </span>

          {onMap && (
            <Button variant="ghost" onClick={onMap} className="shrink-0 text-sm">
              🗺️ <span className="hidden sm:inline">{t('journey.map')}</span>
            </Button>
          )}
          <button
            onClick={() => setLang(lang === 'ru' ? 'kk' : 'ru')}
            className="shrink-0 rounded-xl border-2 border-teal-200 px-3 py-1.5 text-xs font-bold text-teal-800 transition hover:border-teal-400"
          >
            {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
          </button>
        </div>
        {!bare && (
          <div className="mx-auto max-w-3xl px-4 pb-2">
            <ProgressBar value={planks} max={LOCATIONS.length} />
          </div>
        )}
      </header>
      <main>{children}</main>
    </div>
  )
}

function AboutModal({ t, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-teal-950/40 p-3 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <Card className="w-full max-w-lg animate-rise p-5" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-extrabold text-teal-950">{t('about.title')}</h3>
        <p className="mt-2 text-sm/relaxed text-teal-900/80">{t('about.text')}</p>
        <Button className="mt-4 w-full" onClick={onClose}>
          {t('about.close')}
        </Button>
      </Card>
    </div>
  )
}
