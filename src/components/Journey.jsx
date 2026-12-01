import { LOCATIONS } from '../data/story'

// Карта путешествия Аскара — страница сказочной книги.
// На телефоне страница вертикальная, на большом экране — разворот во всю ширину.
// Следующая остановка открывается только после предыдущей: это сюжет, а не меню.

// Точки на тропинке (в процентах от картинки карты)
const SPOTS_TALL = [
  { x: 18, y: 85 },
  { x: 74, y: 77 },
  { x: 24, y: 61 },
  { x: 75, y: 43 },
  { x: 27, y: 26 },
]
const FINALE_TALL = { x: 70, y: 11 }

const SPOTS_WIDE = [
  { x: 11, y: 78 },
  { x: 30, y: 60 },
  { x: 49, y: 77 },
  { x: 66, y: 55 },
  { x: 80, y: 32 },
]
const FINALE_WIDE = { x: 88, y: 15 }

export default function Journey({
  t,
  lang,
  done,
  onOpen,
  onFinale,
  onAbout,
  onReset,
  setLang,
  onMenu,
}) {
  const planks = LOCATIONS.filter((l) => done[l.id]).length
  const currentIndex = LOCATIONS.findIndex((l) => !done[l.id])
  const allDone = planks === LOCATIONS.length

  const board = (variant) => (
    <MapBoard
      variant={variant}
      t={t}
      lang={lang}
      done={done}
      currentIndex={currentIndex}
      allDone={allDone}
      onOpen={onOpen}
      onFinale={onFinale}
    />
  )

  return (
    <div className="min-h-dvh bg-[#3a2515] bg-[radial-gradient(ellipse_at_center,#4a3020_0%,#2b1a0e_100%)] px-2 py-3 sm:px-4 sm:py-5">
      {/* Обложка книги */}
      <div className="animate-scale-in mx-auto w-full max-w-md rounded-[26px] bg-gradient-to-b from-[#7a4f28] to-[#5c3a1c] p-2 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.15)] ring-2 ring-[#2f1d0f] lg:max-w-7xl lg:p-3">
        {/* Страница */}
        <div className="paper-grain relative overflow-hidden rounded-[18px] bg-[#f7e8c9] shadow-[inset_0_0_40px_rgba(140,95,40,0.25)] ring-1 ring-[#c9a227]/50">
          <PageTexture />

          <div className="stagger relative px-3 pt-3 pb-4 lg:px-6 lg:pt-4 lg:pb-5">
            <ScrollHeader
              t={t}
              lang={lang}
              setLang={setLang}
              onMenu={onMenu}
              planks={planks}
              total={LOCATIONS.length}
            />

            {/* Телефон: записка сверху, карта столбиком */}
            <div className="lg:hidden">
              <Note t={t} onAbout={onAbout} />
              <div className="mt-3">{board('tall')}</div>
            </div>

            {/* Большой экран: книжный разворот */}
            <div className="mt-4 hidden lg:grid lg:grid-cols-[320px_1fr] lg:gap-6">
              <div className="relative pr-6">
                <Note t={t} onAbout={onAbout} />
                <CurrentCard
                  t={t}
                  lang={lang}
                  currentIndex={currentIndex}
                  allDone={allDone}
                  onOpen={onOpen}
                  onFinale={onFinale}
                />
                <Legend t={t} />
                {/* сгиб книги */}
                <span className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#c9a227]/60 to-transparent" />
              </div>
              <div>{board('wide')}</div>
            </div>

            <PlankShelf t={t} lang={lang} done={done} />

            {planks > 0 && (
              <div className="mt-3 text-center">
                <button
                  onClick={onReset}
                  className="font-serif text-[11px] text-[#7a5230]/70 underline underline-offset-4 hover:text-[#7a5230]"
                >
                  {t('home.reset')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ——— Поле карты с тропинкой и остановками ———
function MapBoard({ variant, t, lang, done, currentIndex, allDone, onOpen, onFinale }) {
  const wide = variant === 'wide'
  const spots = wide ? SPOTS_WIDE : SPOTS_TALL
  const finaleSpot = wide ? FINALE_WIDE : FINALE_TALL

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl shadow-[inset_0_0_30px_rgba(90,60,20,0.25),0_8px_20px_-12px_rgba(90,60,20,0.6)] ring-2 ring-[#a9762f]/40 ${
        wide ? 'aspect-[700/460]' : 'aspect-[400/700]'
      }`}
    >
      {wide ? <MapArtWide /> : <MapArtTall />}

      {LOCATIONS.map((loc, i) => (
        <Spot
          key={loc.id}
          t={t}
          spot={spots[i]}
          emoji={loc.emoji}
          title={loc.title[lang]}
          hint={loc.task[lang]}
          state={done[loc.id] ? 'done' : i === currentIndex ? 'current' : 'locked'}
          onClick={() => onOpen(loc.id)}
          delay={0.15 + i * 0.09}
        />
      ))}

      <Spot
        t={t}
        spot={finaleSpot}
        emoji="🌉"
        title={t('journey.finale')}
        hint={allDone ? t('journey.finaleReady') : t('journey.finaleLocked')}
        state={allDone ? 'current' : 'locked'}
        onClick={onFinale}
        delay={0.15 + LOCATIONS.length * 0.09}
        big
      />
    </div>
  )
}

// ——— Шапка-свиток ———
function ScrollHeader({ t, lang, setLang, onMenu, planks, total }) {
  return (
    <div className="relative mx-auto flex max-w-[92%] items-center gap-2 rounded-lg border-y-4 border-[#b8863b] bg-gradient-to-b from-[#f3dfae] to-[#e6cd94] px-3 py-2 shadow-md lg:max-w-2xl">
      <span className="absolute top-0 -left-3 h-full w-3 rounded-l-full bg-[#c9973f] shadow-inner" />
      <span className="absolute top-0 -right-3 h-full w-3 rounded-r-full bg-[#c9973f] shadow-inner" />

      <button
        onClick={onMenu}
        aria-label={t('app.title')}
        className="shrink-0 text-xl transition duration-300 hover:scale-110 hover:-rotate-6 active:scale-95"
      >
        📕
      </button>
      <div className="min-w-0 flex-1 text-center">
        <div className="font-serif text-base leading-tight font-black tracking-wide text-[#6b3f16] uppercase lg:text-xl">
          {t('app.title')}
        </div>
        <div className="font-serif text-[11px] leading-tight text-[#8a5c2c]">
          {planks}/{total} · {t('journey.planks')}
        </div>
      </div>
      <button
        onClick={() => setLang(lang === 'ru' ? 'kk' : 'ru')}
        className="shrink-0 rounded-md border-2 border-[#b8863b] bg-[#fdf3dc] px-2 py-1 font-serif text-[11px] font-black text-[#6b3f16] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white active:scale-95"
      >
        {lang === 'ru' ? 'ҚАЗ' : 'РУС'}
      </button>
    </div>
  )
}

// ——— Записка с целью путешествия ———
function Note({ t, onAbout }) {
  return (
    <div className="mt-3 rounded-xl border-2 border-[#c9a227]/60 bg-[#fdf3dc]/90 px-3 py-2.5 shadow-sm lg:mt-0 lg:px-4 lg:py-4">
      <h1 className="font-serif text-sm font-black text-[#6b3f16] lg:text-lg">
        {t('journey.title')}
      </h1>
      <p className="mt-1 font-serif text-[12px]/relaxed text-[#5c4326] lg:mt-2 lg:text-sm/relaxed">
        {t('journey.goal')}
      </p>
      <button
        onClick={onAbout}
        className="mt-2 rounded-full border-2 border-[#b8863b] bg-gradient-to-b from-[#f3dfae] to-[#e2c68a] px-3 py-1 font-serif text-[11px] font-black text-[#6b3f16] transition hover:brightness-105 active:scale-95 lg:mt-3 lg:px-4 lg:py-1.5 lg:text-xs"
      >
        {t('home.about')}
      </button>
    </div>
  )
}

// Что делать прямо сейчас — видно на левой странице разворота
function CurrentCard({ t, lang, currentIndex, allDone, onOpen, onFinale }) {
  const loc = allDone ? null : LOCATIONS[currentIndex]
  return (
    <div className="mt-4 rounded-xl border-2 border-[#b8863b] bg-gradient-to-b from-[#fdf3dc] to-[#f3e3c0] p-4 shadow-md">
      <div className="font-serif text-[11px] font-black tracking-widest text-[#a2701f] uppercase">
        {allDone ? t('journey.finaleReady') : `${t('journey.stop')} ${currentIndex + 1}`}
      </div>
      <div className="mt-2 flex items-center gap-3">
        <span className="animate-bounce-soft grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#ffd66b] to-[#e8a020] text-2xl shadow ring-4 ring-[#a86a12]">
          {allDone ? '🌉' : loc.emoji}
        </span>
        <div className="min-w-0">
          <div className="font-serif text-sm leading-tight font-black text-[#5c3a12]">
            {allDone ? t('journey.finale') : loc.title[lang]}
          </div>
          <div className="font-serif text-xs text-[#6b5330]">
            {allDone ? '' : loc.task[lang]}
          </div>
        </div>
      </div>
      <button
        onClick={() => (allDone ? onFinale() : onOpen(loc.id))}
        className="sheen mt-3 w-full rounded-lg border-2 border-[#8a5a2c] bg-gradient-to-b from-[#efc48a] to-[#c58c46] py-2 font-serif text-sm font-black text-[#4a2c0c] shadow-[0_6px_14px_-6px_rgba(74,44,12,0.7),inset_0_1px_0_rgba(255,255,255,0.45)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:scale-[0.98]"
      >
        ▶ {t('nav.go')}
      </button>
    </div>
  )
}

// Пояснение к значкам — помещается только на большом экране
function Legend({ t }) {
  const rows = [
    ['🔒', t('journey.lockedHint')],
    ['⭐', t('journey.here')],
    ['🪵', t('journey.planksHint')],
  ]
  return (
    <div className="mt-4 space-y-1.5">
      {rows.map(([icon, text]) => (
        <div key={text} className="flex items-center gap-2 font-serif text-xs text-[#6b5330]">
          <span className="text-base">{icon}</span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  )
}

// ——— Точка на карте ———
function Spot({ t, spot, emoji, title, hint, state, onClick, big, delay = 0 }) {
  const locked = state === 'locked'
  const current = state === 'current'
  const rings = {
    done: 'from-[#a6e47f] to-[#4e9a3a] ring-[#2f6b22]',
    current: 'from-[#ffe08a] to-[#e8a020] ring-[#a86a12]',
    locked: 'from-[#d8cdb6] to-[#a3947b] ring-[#7c6f5a]',
  }
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
    >
      <button
        onClick={onClick}
        disabled={locked}
        className="group animate-pop relative flex w-28 flex-col items-center focus:outline-none disabled:cursor-not-allowed lg:w-32"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="relative">
          {current && (
            <>
              <span className="animate-ring absolute inset-0 rounded-full bg-[#ffd66b]" />
              <span className="animate-ring absolute inset-0 rounded-full bg-[#ffd66b] [animation-delay:1s]" />
            </>
          )}
          <span
            className={`relative grid place-items-center rounded-full bg-gradient-to-b shadow-[0_8px_16px_-6px_rgba(60,40,10,0.6),inset_0_2px_0_rgba(255,255,255,0.45)] ring-4 transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              rings[state]
            } ${big ? 'size-16 text-3xl lg:size-20 lg:text-4xl' : 'size-14 text-2xl lg:size-16 lg:text-3xl'} ${
              current ? 'animate-bounce-soft' : ''
            } ${locked ? 'grayscale-[0.4]' : 'group-hover:scale-115 group-hover:-rotate-6 group-active:scale-95'}`}
          >
            {locked ? '🔒' : emoji}
            {state === 'done' && (
              <span className="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full bg-white text-[11px] shadow ring-2 ring-[#4e9a3a]">
                ✓
              </span>
            )}
          </span>
        </span>

        <span
          className={`mt-1.5 max-w-full rounded-md border px-1.5 py-0.5 text-center font-serif text-[11px] leading-tight font-black shadow-sm transition duration-300 lg:text-xs ${
            locked
              ? 'border-[#a3947b]/50 bg-[#efe6d2]/85 text-[#6d6152]'
              : 'border-[#b8863b]/70 bg-[#fdf3dc]/95 text-[#5c3a12] group-hover:-translate-y-0.5 group-hover:shadow-md'
          }`}
        >
          {title}
        </span>
        {current && (
          <span className="mt-0.5 rounded-full bg-gradient-to-b from-[#f5b53a] to-[#d98c12] px-2 py-0.5 font-serif text-[9px] font-black tracking-wide text-white shadow lg:text-[10px]">
            {t('journey.here')}
          </span>
        )}
        {current && !big && (
          <span className="animate-float pointer-events-none absolute -top-5 -right-2 text-2xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] lg:text-3xl">
            🧒
          </span>
        )}
        {!locked && (
          <span className="mt-0.5 max-w-full rounded bg-white/75 px-1 text-center font-serif text-[9px] leading-tight text-[#6b5330] backdrop-blur-sm lg:text-[10px]">
            {hint}
          </span>
        )}
      </button>
    </div>
  )
}

// ——— Полка с досками моста ———
export function PlankShelf({ t, lang, done, floating }) {
  const planks = LOCATIONS.filter((l) => done[l.id]).length
  return (
    <div
      className={
        floating
          ? 'fixed inset-x-0 bottom-0 z-30 border-t-4 border-[#5c3a1c] bg-gradient-to-b from-[#8a5a2c] to-[#6b4423] px-3 py-2 shadow-[0_-4px_12px_rgba(0,0,0,0.25)]'
          : 'mt-3 rounded-xl border-2 border-[#5c3a1c] bg-gradient-to-b from-[#8a5a2c] to-[#6b4423] px-3 py-2 shadow-md lg:mt-4 lg:px-5 lg:py-3'
      }
    >
      <div className="mx-auto flex w-full max-w-md items-center justify-between font-serif text-[11px] font-black text-[#f7e8c9] lg:max-w-3xl lg:text-sm">
        <span>
          🪵 {t('journey.planks')}: {planks}/{LOCATIONS.length}
        </span>
        <span className="rounded-full bg-[#f3dfae] px-2 py-0.5 text-[#6b3f16]">
          {t('journey.planksHint')}
        </span>
      </div>
      <div className="mx-auto mt-1.5 flex w-full max-w-md gap-1.5 lg:max-w-3xl lg:gap-3">
        {LOCATIONS.map((loc) => (
          <div
            key={loc.id}
            title={loc.plank[lang]}
            className={`relative h-9 flex-1 overflow-hidden rounded-md transition-all duration-500 lg:h-12 ${
              done[loc.id]
                ? 'animate-drop border border-[#8a5a2c] bg-gradient-to-b from-[#efc48a] via-[#d09a55] to-[#b87d3c] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_3px_6px_rgba(0,0,0,0.3)] hover:-translate-y-0.5'
                : 'border-2 border-dashed border-[#f7e8c9]/30'
            }`}
            style={{ animationDelay: `${LOCATIONS.indexOf(loc) * 0.08}s` }}
          >
            {done[loc.id] && (
              <>
                <span className="absolute inset-x-1 top-1.5 h-px bg-[#b3813f]/60" />
                <span className="absolute inset-x-1 bottom-1.5 h-px bg-[#b3813f]/60" />
                <span className="absolute top-1 left-1 size-1 rounded-full bg-[#8a5a2c]" />
                <span className="absolute right-1 bottom-1 size-1 rounded-full bg-[#8a5a2c]" />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function PageTexture() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-40"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 15%, rgba(180,140,80,.18) 0, transparent 45%), radial-gradient(circle at 85% 70%, rgba(160,120,60,.16) 0, transparent 40%)',
      }}
    />
  )
}

// ——— Общие детали пейзажа ———
function MapDefs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#cdeaf7" />
        <stop offset="1" stopColor="#eaf7e2" />
      </linearGradient>
      <linearGradient id={`${id}-grass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a5d267" />
        <stop offset="1" stopColor="#6fae46" />
      </linearGradient>
      <linearGradient id={`${id}-water`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8fd8ec" />
        <stop offset="1" stopColor="#4bb4d8" />
      </linearGradient>
    </defs>
  )
}

function Road({ d }) {
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke="#cbb083" strokeWidth="26" />
      <path d={d} stroke="#eddcb6" strokeWidth="18" />
      <path d={d} stroke="#ffffff" strokeWidth="2" strokeDasharray="10 14" opacity="0.6" className="road-flow" />
    </g>
  )
}

function Trees({ list }) {
  return (
    <g>
      {list.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-4" y="-18" width="8" height="26" rx="3" fill="#8a5a2c" />
          <circle cx="0" cy="-34" r="20" fill="#4f9a3a" />
          <circle cx="-14" cy="-24" r="14" fill="#5cae43" />
          <circle cx="14" cy="-24" r="14" fill="#438932" />
          <circle cx="0" cy="-46" r="13" fill="#5cae43" />
        </g>
      ))}
    </g>
  )
}

function Bushes({ list }) {
  return (
    <g>
      {list.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="0" rx="12" ry="7" fill="#5f9e3c" opacity="0.75" />
          <circle cx="-4" cy="-4" r="2" fill="#fde68a" />
          <circle cx="5" cy="-3" r="2" fill="#fca5a5" />
        </g>
      ))}
    </g>
  )
}

// ——— Карта для телефона ———
function MapArtTall() {
  const road =
    'M72 596 C 156 592 254 586 296 540 C 336 484 180 470 96 430 C 20 392 190 340 300 302 C 372 276 240 216 108 182 C 60 168 200 120 280 78'
  return (
    <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <MapDefs id="t" />
      <rect width="400" height="190" fill="url(#t-sky)" />
      <path d="M0 150 L60 92 L104 132 L150 74 L214 150 Z" fill="#b7c9d6" />
      <path d="M150 74 L182 108 L214 150 L150 150 Z" fill="#9fb3c4" />
      <path d="M240 150 L296 96 L352 150 Z" fill="#c3d3de" />
      <g fill="#ffffff" opacity="0.9" className="cloud-drift">
        <ellipse cx="70" cy="46" rx="30" ry="13" />
        <ellipse cx="96" cy="38" rx="20" ry="11" />
        <ellipse cx="300" cy="52" rx="26" ry="11" />
      </g>

      <path d="M0 150 Q120 128 220 156 T400 146 L400 700 L0 700 Z" fill="url(#t-grass)" />
      <path d="M0 300 Q110 268 210 300 T400 288 L400 700 L0 700 Z" fill="#8cc457" opacity="0.55" />
      <path d="M0 470 Q120 442 230 472 T400 460 L400 700 L0 700 Z" fill="#7cb84c" opacity="0.5" />

      <path d="M400 96 C 350 130 372 190 344 240 C 316 292 356 330 400 356 L400 96 Z" fill="url(#t-water)" />
      <path d="M400 110 C 362 140 380 192 356 240" stroke="#ffffff" strokeWidth="3" fill="none" className="water-shine" />
      <g>
        <path d="M318 112 Q356 76 396 108" stroke="#f2ead6" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M318 118 Q356 84 396 114" stroke="#cbbb99" strokeWidth="3" fill="none" />
        <line x1="330" y1="112" x2="330" y2="126" stroke="#f2ead6" strokeWidth="3" />
        <line x1="356" y1="98" x2="356" y2="112" stroke="#f2ead6" strokeWidth="3" />
        <line x1="382" y1="106" x2="382" y2="120" stroke="#f2ead6" strokeWidth="3" />
      </g>

      <Road d={road} />
      <Trees
        list={[
          [34, 648, 1.1],
          [96, 672, 1.2],
          [16, 588, 0.9],
          [356, 660, 1],
          [372, 520, 0.85],
          [24, 360, 0.8],
          [378, 236, 0.75],
        ]}
      />
      <Bushes
        list={[
          [40, 520],
          [340, 600],
          [200, 660],
          [360, 430],
          [30, 250],
          [220, 200],
          [150, 520],
        ]}
      />
      <g fill="#b9b2a2">
        <ellipse cx="120" cy="470" rx="14" ry="9" />
        <ellipse cx="146" cy="480" rx="9" ry="6" />
      </g>
    </svg>
  )
}

// ——— Карта для большого экрана: разворот в ширину ———
function MapArtWide() {
  const road =
    'M77 359 C 120 340 165 292 210 276 C 258 259 322 312 343 354 C 362 390 428 300 462 253 C 492 212 520 178 560 147 C 585 128 604 100 616 69'
  return (
    <svg viewBox="0 0 700 460" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <MapDefs id="w" />
      <rect width="700" height="150" fill="url(#w-sky)" />
      <path d="M40 130 L110 58 L162 106 L214 44 L288 130 Z" fill="#b7c9d6" />
      <path d="M214 44 L252 84 L288 130 L214 130 Z" fill="#9fb3c4" />
      <path d="M330 130 L392 66 L454 130 Z" fill="#c3d3de" />
      <g fill="#ffffff" opacity="0.9" className="cloud-drift">
        <ellipse cx="120" cy="40" rx="34" ry="14" />
        <ellipse cx="150" cy="32" rx="22" ry="11" />
        <ellipse cx="520" cy="44" rx="30" ry="12" />
        <ellipse cx="556" cy="38" rx="20" ry="9" />
      </g>

      <path d="M0 120 Q160 96 330 128 T700 116 L700 460 L0 460 Z" fill="url(#w-grass)" />
      <path d="M0 230 Q180 200 350 232 T700 220 L700 460 L0 460 Z" fill="#8cc457" opacity="0.5" />
      <path d="M0 340 Q200 312 380 344 T700 330 L700 460 L0 460 Z" fill="#7cb84c" opacity="0.5" />

      {/* река справа и мост к родному берегу */}
      <path d="M700 20 C 660 80 690 150 656 210 C 622 272 664 350 700 400 L700 20 Z" fill="url(#w-water)" />
      <path d="M700 40 C 668 92 692 156 662 212" stroke="#ffffff" strokeWidth="3" fill="none" className="water-shine" />
      <g>
        <path d="M604 74 Q652 34 700 62" stroke="#f2ead6" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M604 81 Q652 42 700 69" stroke="#cbbb99" strokeWidth="3" fill="none" />
        <line x1="618" y1="76" x2="618" y2="92" stroke="#f2ead6" strokeWidth="3" />
        <line x1="652" y1="58" x2="652" y2="74" stroke="#f2ead6" strokeWidth="3" />
        <line x1="686" y1="62" x2="686" y2="78" stroke="#f2ead6" strokeWidth="3" />
      </g>

      <Road d={road} />
      <Trees
        list={[
          [36, 420, 1.1],
          [96, 440, 1.15],
          [18, 356, 0.85],
          [150, 430, 0.95],
          [268, 436, 1],
          [430, 428, 0.9],
          [560, 414, 0.85],
          [640, 300, 0.75],
          [300, 180, 0.7],
        ]}
      />
      <Bushes
        list={[
          [70, 300],
          [260, 236],
          [400, 400],
          [520, 250],
          [610, 380],
          [180, 380],
          [470, 130],
        ]}
      />
      <g fill="#b9b2a2">
        <ellipse cx="366" cy="292" rx="15" ry="9" />
        <ellipse cx="392" cy="300" rx="9" ry="6" />
      </g>
    </svg>
  )
}
