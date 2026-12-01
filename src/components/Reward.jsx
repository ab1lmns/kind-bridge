import { LOCATIONS } from '../data/story'
import { Button, Confetti, Screen } from './ui'

// Награда за локацию: Аскар получает доску моста
export default function Reward({ t, lang, loc, onDone }) {
  const index = LOCATIONS.findIndex((l) => l.id === loc.id)

  return (
    <Screen>
      <Confetti run />
      <div className="relative mt-6 overflow-hidden rounded-[32px] bg-gradient-to-br from-amber-200 via-yellow-50 to-emerald-100 p-7 text-center shadow-[0_30px_60px_-20px_rgba(217,119,6,0.45)] ring-1 ring-white">
        {/* лучи света за доской */}
        <div
          className="animate-spin-slow pointer-events-none absolute top-1/2 left-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 opacity-40"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.9) 0deg 8deg, transparent 8deg 22deg)',
            maskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
          }}
        />

        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-[11px] font-black tracking-[0.2em] text-amber-800 uppercase shadow-sm backdrop-blur">
            ✨ {t('reward.got')}
          </div>

          <div className="animate-drop mt-6 [animation-delay:0.15s]">
            <div className="animate-float">
              <div className="sheen sheen-auto relative mx-auto flex h-20 w-64 max-w-full items-center justify-center rounded-xl border-2 border-[#8a5a2c] bg-gradient-to-b from-[#f3cd92] via-[#d9a560] to-[#b87d3c] px-3 text-center font-serif text-lg font-bold text-[#4a2c0c] shadow-[0_20px_40px_-12px_rgba(120,70,20,0.65),inset_0_2px_0_rgba(255,255,255,0.45)]">
                <span className="absolute inset-x-3 top-2.5 h-px bg-[#8a5a2c]/30" />
                <span className="absolute inset-x-3 bottom-2.5 h-px bg-[#8a5a2c]/30" />
                <span className="absolute top-2 left-2 size-1.5 rounded-full bg-[#6b4423]" />
                <span className="absolute top-2 right-2 size-1.5 rounded-full bg-[#6b4423]" />
                <span className="absolute bottom-2 left-2 size-1.5 rounded-full bg-[#6b4423]" />
                <span className="absolute right-2 bottom-2 size-1.5 rounded-full bg-[#6b4423]" />
                🪵 {loc.plank[lang]}
              </div>
            </div>
          </div>

          <div className="animate-rise mt-6 text-2xl font-black tracking-tight text-teal-950 [animation-delay:0.4s]">
            {t('reward.plank')} №{index + 1}
          </div>
          <p className="animate-rise mt-1 text-sm text-teal-900/70 [animation-delay:0.5s]">
            {t('reward.of')}
          </p>

          {/* Как выглядит мост прямо сейчас */}
          <div className="mt-5 flex justify-center gap-1.5">
            {LOCATIONS.map((l, i) => (
              <div
                key={l.id}
                style={{ animationDelay: `${0.6 + i * 0.08}s` }}
                className={`animate-pop h-6 w-9 rounded-md ${
                  i <= index
                    ? 'bg-gradient-to-b from-[#efc48a] to-[#b87d3c] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_4px_rgba(0,0,0,0.2)] ring-1 ring-[#8a5a2c]/50'
                    : 'border-2 border-dashed border-teal-900/20'
                } ${i === index ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-yellow-50' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      <Button className="mt-5 w-full" variant="amber" onClick={onDone}>
        {index === LOCATIONS.length - 1 ? `${t('reward.toFinale')} →` : `${t('reward.toMap')} →`}
      </Button>
    </Screen>
  )
}
