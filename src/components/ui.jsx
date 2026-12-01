import { useEffect, useState } from 'react'

export function Button({ variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl font-extrabold tracking-[0.01em] select-none ' +
    'transition-[transform,box-shadow,background-color,border-color,filter,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ' +
    'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ' +
    'disabled:opacity-40 disabled:hover:translate-y-0 disabled:active:scale-100 disabled:saturate-50'
  const variants = {
    primary:
      'bg-gradient-to-b from-teal-500 to-teal-700 text-white px-5 py-3 text-base ' +
      'shadow-[0_10px_24px_-10px_rgba(13,148,136,0.75),inset_0_1px_0_rgba(255,255,255,0.25)] ' +
      'hover:shadow-[0_16px_30px_-10px_rgba(13,148,136,0.85),inset_0_1px_0_rgba(255,255,255,0.3)] hover:brightness-110',
    secondary:
      'bg-white text-teal-800 px-5 py-3 border-2 border-teal-200 shadow-sm ' +
      'hover:border-teal-400 hover:shadow-[0_10px_22px_-12px_rgba(13,148,136,0.5)]',
    ghost:
      'bg-transparent text-teal-800 px-3 py-2 hover:bg-teal-100/70 hover:translate-y-0',
    amber:
      'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 px-5 py-3 text-base ring-1 ring-amber-600/20 ' +
      'shadow-[0_10px_24px_-10px_rgba(217,119,6,0.75),inset_0_1px_0_rgba(255,255,255,0.6)] ' +
      'hover:shadow-[0_16px_32px_-10px_rgba(217,119,6,0.85),inset_0_1px_0_rgba(255,255,255,0.7)] hover:brightness-105',
  }
  const sheen = variant === 'ghost' ? '' : 'sheen'
  return <button className={`${base} ${sheen} ${variants[variant]} ${className}`} {...props} />
}

export function Card({ className = '', ...props }) {
  return (
    <div
      className={
        'rounded-3xl bg-white/95 ring-1 ring-teal-900/[0.06] ' +
        'shadow-[0_1px_2px_rgba(15,60,55,0.04),0_8px_24px_-12px_rgba(15,60,55,0.18)] ' +
        'transition-shadow duration-300 ' +
        className
      }
      {...props}
    />
  )
}

export function ProgressBar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-teal-900/10 shadow-inner">
      <div
        className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-lime-300 transition-[width] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: `${pct}%` }}
      >
        {pct > 0 && (
          <span className="animate-shimmer absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        )}
      </div>
    </div>
  )
}

// Экран: дети появляются по очереди, мягко «всплывая»
export function Screen({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-3xl px-4 pt-2 pb-28 ${className}`}>
      <div className="stagger">{children}</div>
    </div>
  )
}

export function StageHeader({ emoji, title, subtitle }) {
  return (
    <div className="mb-5 flex items-start gap-3.5 pt-3">
      <div className="relative shrink-0">
        <span className="absolute inset-0 rounded-2xl bg-amber-300/50 blur-md" />
        <div className="animate-bounce-soft relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-100 via-white to-teal-100 text-3xl leading-none shadow-[0_8px_20px_-10px_rgba(15,60,55,0.45)] ring-1 ring-white">
          {emoji}
        </div>
      </div>
      <div className="min-w-0 pt-0.5">
        <h2 className="text-xl leading-tight font-black tracking-tight text-teal-950 sm:text-2xl">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-sm/relaxed text-teal-800/70">{subtitle}</p>}
      </div>
    </div>
  )
}

// Модальное окно: фон плавно затемняется, карточка мягко «выезжает»
export function Modal({ onClose, children, className = '' }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="animate-fade fixed inset-0 z-50 flex items-end justify-center bg-teal-950/45 p-3 backdrop-blur-md sm:items-center"
      onClick={onClose}
    >
      <Card
        className={`animate-scale-in w-full max-w-lg p-6 shadow-2xl ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </Card>
    </div>
  )
}

// Конфетти без библиотек: кусочки разной формы, кружатся и покачиваются
export function Confetti({ run }) {
  const [pieces, setPieces] = useState([])
  useEffect(() => {
    if (!run) return setPieces([])
    const colors = ['#facc15', '#34d399', '#38bdf8', '#f472b6', '#a78bfa', '#fb923c', '#f87171']
    setPieces(
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.6 + Math.random() * 2,
        color: colors[i % colors.length],
        size: 6 + Math.random() * 8,
        rotate: Math.random() * 360,
        sway: (Math.random() - 0.5) * 160,
        round: i % 3 === 0,
      })),
    )
    const t = setTimeout(() => setPieces([]), 5200)
    return () => clearTimeout(t)
  }, [run])

  if (!pieces.length) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <style>{`@keyframes confetti-fall{0%{transform:translate3d(0,0,0) rotate(0)}100%{transform:translate3d(var(--sway),110vh,0) rotate(900deg);opacity:.85}}`}</style>
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-6vh]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 1.6,
            borderRadius: p.round ? '9999px' : '2px',
            background: p.color,
            rotate: `${p.rotate}deg`,
            '--sway': `${p.sway}px`,
            animation: `confetti-fall ${p.duration}s cubic-bezier(0.25,0.6,0.5,1) ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  )
}
