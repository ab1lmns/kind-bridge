import { useEffect, useState } from 'react'

export function Button({ variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 select-none'
  const variants = {
    primary:
      'bg-teal-600 text-white px-5 py-3 shadow-lg shadow-teal-600/25 hover:bg-teal-700 text-base',
    secondary: 'bg-white text-teal-800 px-5 py-3 border-2 border-teal-200 hover:border-teal-400',
    ghost: 'bg-transparent text-teal-800 px-3 py-2 hover:bg-teal-100/70',
    amber:
      'bg-amber-400 text-amber-950 px-5 py-3 shadow-lg shadow-amber-400/30 hover:bg-amber-300 text-base',
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}

export function Card({ className = '', ...props }) {
  return (
    <div
      className={`rounded-3xl bg-white shadow-sm ring-1 ring-teal-900/5 ${className}`}
      {...props}
    />
  )
}

export function ProgressBar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-teal-900/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

export function Screen({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-3xl px-4 pb-28 ${className}`}>
      <div className="animate-rise">{children}</div>
    </div>
  )
}

export function StageHeader({ emoji, title, subtitle }) {
  return (
    <div className="mb-4 flex items-start gap-3 pt-2">
      <div className="text-4xl leading-none">{emoji}</div>
      <div className="min-w-0">
        <h2 className="text-xl leading-tight font-extrabold text-teal-950 sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-teal-800/70">{subtitle}</p>}
      </div>
    </div>
  )
}

// Простое конфетти без библиотек
export function Confetti({ run }) {
  const [pieces, setPieces] = useState([])
  useEffect(() => {
    if (!run) return setPieces([])
    const colors = ['#facc15', '#34d399', '#38bdf8', '#f472b6', '#a78bfa', '#fb923c']
    setPieces(
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 2.2 + Math.random() * 1.6,
        color: colors[i % colors.length],
        size: 6 + Math.random() * 8,
        rotate: Math.random() * 360,
      })),
    )
    const t = setTimeout(() => setPieces([]), 4200)
    return () => clearTimeout(t)
  }, [run])

  if (!pieces.length) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <style>{`@keyframes confetti-fall{to{transform:translateY(105vh) rotate(720deg);opacity:.9}}`}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-5vh] rounded-[2px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.6,
            background: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confetti-fall ${p.duration}s linear ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  )
}
