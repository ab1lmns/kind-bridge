import { LOCATIONS } from '../data/story'
import { Button, Confetti, Screen } from './ui'

// Награда за локацию: Аскар получает доску моста
export default function Reward({ t, lang, loc, onDone }) {
  const index = LOCATIONS.findIndex((l) => l.id === loc.id)

  return (
    <Screen>
      <Confetti run />
      <div className="mt-6 rounded-3xl bg-gradient-to-br from-amber-200 via-yellow-100 to-emerald-100 p-6 text-center shadow-xl shadow-amber-500/20">
        <div className="text-xs font-black tracking-[0.2em] text-amber-800/70 uppercase">
          {t('reward.got')}
        </div>

        <div className="mt-4 animate-pop">
          <div className="mx-auto flex h-20 w-64 max-w-full items-center justify-center rounded-xl bg-gradient-to-b from-amber-400 to-amber-600 px-3 text-center text-base font-black text-amber-950 shadow-lg ring-4 ring-white/60">
            🪵 {loc.plank[lang]}
          </div>
        </div>

        <div className="mt-4 text-2xl font-black text-teal-950">
          {t('reward.plank')} №{index + 1}
        </div>
        <p className="mt-1 text-sm text-teal-900/70">{t('reward.of')}</p>

        {/* Как выглядит мост прямо сейчас */}
        <div className="mt-5 flex justify-center gap-1.5">
          {LOCATIONS.map((l, i) => (
            <div
              key={l.id}
              className={`h-6 w-9 rounded ${
                i <= index
                  ? 'bg-gradient-to-b from-amber-400 to-amber-600 shadow-inner'
                  : 'border-2 border-dashed border-teal-900/20'
              }`}
            />
          ))}
        </div>
      </div>

      <Button className="mt-5 w-full" variant="amber" onClick={onDone}>
        {index === LOCATIONS.length - 1 ? `${t('reward.toFinale')} →` : `${t('reward.toMap')} →`}
      </Button>
    </Screen>
  )
}
