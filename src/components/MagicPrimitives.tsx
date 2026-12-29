import { motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { cn } from '../lib/utils'

export function AnimatedGridBackground({ enabled = true }: { enabled?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          enabled ? 'opacity-100' : 'opacity-25',
        )}
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-color) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 25%, #000 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, var(--accent-primary), var(--accent-secondary), transparent 70%)',
        }}
      />
    </div>
  )
}

export function BorderBeamCard({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-colors duration-300',
        className,
      )}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(480px circle at top right, color-mix(in srgb, var(--accent-primary) 16%, transparent), transparent 60%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.section>
  )
}

export function ShimmerButton({
  children,
  onClick,
  className,
  ...rest
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
  [key: string]: unknown
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      {...(rest as Record<string, unknown>)}
      className={cn(
        'relative inline-flex items-center gap-2 overflow-hidden rounded-xl border px-4 py-2 text-sm font-medium shadow-sm transition-all cursor-pointer',
        className,
      )}
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
    >
      <span
        aria-hidden="true"
        className="animate-shimmer-slide pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/15 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  )
}

export function NumberTicker({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let frame = 0
    const totalFrames = 28
    const timer = window.setInterval(() => {
      frame += 1
      const progress = Math.min(frame / totalFrames, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress >= 1) window.clearInterval(timer)
    }, 20)
    return () => window.clearInterval(timer)
  }, [value])

  return (
    <span className="tabular-nums font-semibold">
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}
