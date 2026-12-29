import {
  Code2,
  Cpu,
  Database,
  Eraser,
  FolderGit2,
  Globe,
  Layers,
  Orbit,
  PartyPopper,
  Server,
  Sparkles,
  Terminal as TerminalIcon,
  User,
  Zap,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { BorderBeamCard, NumberTicker, ShimmerButton } from './MagicPrimitives'

const MARQUEE_ITEMS = [
  'Magic UI',
  'Radix Primitives',
  'Motion',
  'react-dropzone',
  'Apache ECharts',
  'Anime.js v5',
  'cmdk',
  'Theme Switcher',
]

const DOCK_ICONS = [
  { label: 'Layers', icon: Layers },
  { label: 'Code', icon: Code2 },
  { label: 'Globe', icon: Globe },
  { label: 'Terminal', icon: TerminalIcon },
  { label: 'Git', icon: FolderGit2 },
  { label: 'Sparkles', icon: Sparkles },
]

const TERMINAL_LINES = [
  '$ npx shadcn@latest add "https://magicui.design/r/dock.json"',
  '✔ Checking registry...',
  '✔ Installing motion & tailwind-merge...',
  '✔ Created src/components/magicui/dock.tsx',
  'Ready! 120fps GPU-accelerated UI enabled.',
]

const ROTATE_WORDS = ['Interactive', '120fps Smooth', 'Enterprise', 'Open Source']

export function MagicUIGallery() {
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null)
  const [typedText, setTypedText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [hyperText, setHyperText] = useState('HYPER TEXT')
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false })
  const [confettiBurst, setConfettiBurst] = useState(0)
  const scratchCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [scratchedPct, setScratchedPct] = useState(0)
  const fullPhrase = '고급스러운 빅테크 감성 UI 이펙트 모음'

  useEffect(() => {
    let i = 0
    const timer = window.setInterval(() => {
      i = (i + 1) % (fullPhrase.length + 12)
      setTypedText(fullPhrase.slice(0, Math.min(i, fullPhrase.length)))
    }, 85)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATE_WORDS.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [])

  const initScratchCanvas = () => {
    const canvas = scratchCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.globalCompositeOperation = 'source-over'
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    grad.addColorStop(0, '#6366f1')
    grad.addColorStop(1, '#06b6d4')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 13px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('여기를 마우스로 긁어보세요!', canvas.width / 2, canvas.height / 2 + 5)
    setScratchedPct(0)
  }

  useEffect(() => {
    initScratchCanvas()
  }, [])

  const handleScratch = (e: MouseEvent<HTMLCanvasElement>) => {
    if (e.buttons !== 1) return
    const canvas = scratchCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rect = canvas.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 16, 0, Math.PI * 2)
    ctx.fill()
    setScratchedPct((p) => Math.min(100, p + 4))
  }

  const triggerHyperText = () => {
    const target = 'NEXUS UI'
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let step = 0
    const timer = window.setInterval(() => {
      step += 1
      setHyperText(
        target
          .split('')
          .map((ch, idx) =>
            idx < step / 2
              ? ch
              : chars[Math.floor(Math.random() * chars.length)],
          )
          .join(''),
      )
      if (step > target.length * 2) {
        setHyperText(target)
        window.clearInterval(timer)
      }
    }, 35)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Row 1: Marquee + Dock */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BorderBeamCard className="lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                Magic UI · Marquee &amp; Typing
              </span>
              <h3 className="mt-0.5 text-base font-semibold">
                {typedText}
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-indigo-500 align-middle" />
              </h3>
            </div>
            <ShimmerButton className="px-3 py-1.5 text-xs">
              <Zap className="h-3.5 w-3.5 text-indigo-500" />
              <NumberTicker value={8} suffix=" Stacks" />
            </ShimmerButton>
          </div>

          <div className="mt-4 space-y-2.5 overflow-hidden">
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="flex shrink-0 gap-2.5 pr-2.5"
              >
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
              <motion.div
                animate={{ x: ['-50%', '0%'] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="flex shrink-0 gap-2.5 pr-2.5"
              >
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl border px-3.5 py-1.5 text-xs opacity-75 whitespace-nowrap"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    #{item.toLowerCase().replace(/\s+/g, '-')}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard className="lg:col-span-5">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Interactive Dock
          </span>
          <h3 className="mt-0.5 text-base font-semibold">macOS 스타일 마그네틱 독</h3>
          <p className="mt-1 text-xs opacity-70">
            아이콘 위에 마우스를 올리면 인접 아이콘까지 부드럽게 확대됩니다.
          </p>

          <div className="mt-5 flex justify-center">
            <div
              onMouseLeave={() => setHoveredDockIdx(null)}
              className="inline-flex items-end gap-2 rounded-2xl border px-3.5 py-2.5 shadow-sm"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {DOCK_ICONS.map((item, idx) => {
                const Icon = item.icon
                const dist =
                  hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx)
                const scale = dist === 0 ? 1.42 : dist === 1 ? 1.2 : 1
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    aria-label={item.label}
                    onMouseEnter={() => setHoveredDockIdx(idx)}
                    animate={{ scale, y: dist === 0 ? -6 : dist === 1 ? -2 : 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border shadow-xs"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <Icon className="h-4 w-4 text-indigo-500" />
                  </motion.button>
                )
              })}
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Row 2: Orbiting Circles + Animated Terminal + Meteors */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Orbiting Circles
          </span>
          <h3 className="mt-0.5 text-base font-semibold">궤도 회전 위젯</h3>

          <div className="relative mx-auto mt-4 flex h-44 w-44 items-center justify-center">
            <div
              className="absolute inset-2 rounded-full border border-dashed"
              style={{ borderColor: 'var(--border-subtle)' }}
            />
            <div
              className="absolute inset-9 rounded-full border"
              style={{ borderColor: 'var(--border-subtle)' }}
            />
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500 text-white shadow-md">
              <Cpu className="h-5 w-5" />
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2"
            >
              <div
                className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Orbit className="h-3.5 w-3.5 text-sky-500" />
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-9"
            >
              <div
                className="absolute -bottom-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Sparkles className="h-3 w-3 text-violet-500" />
              </div>
            </motion.div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Terminal
          </span>
          <h3 className="mt-0.5 text-base font-semibold">애니메이션 터미널</h3>

          <div className="mt-3 overflow-hidden rounded-xl bg-slate-900 p-3.5 text-xs text-slate-100 shadow-inner">
            <div className="mb-2.5 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-2 text-[10px] text-slate-400">zsh — magicui</span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
              {TERMINAL_LINES.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className={
                    line.startsWith('✔')
                      ? 'text-emerald-400'
                      : line.startsWith('Ready')
                        ? 'text-sky-400'
                        : 'text-slate-200'
                  }
                >
                  {line}
                </motion.div>
              ))}
            </div>
          </div>
        </BorderBeamCard>

        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Meteors Effect
          </span>
          <h3 className="mt-0.5 text-base font-semibold">유성우(Meteors) 배경 카드</h3>

          <div className="relative mt-3 flex h-44 flex-col justify-end overflow-hidden rounded-xl bg-slate-950 p-4 text-white">
            {Array.from({ length: 7 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ x: -40 + i * 38, y: -20, opacity: 0 }}
                animate={{
                  x: 110 + i * 38,
                  y: 170,
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.8 + (i % 3) * 0.4,
                  repeat: Infinity,
                  delay: i * 0.35,
                  ease: 'linear',
                }}
                className="pointer-events-none absolute top-0 h-0.5 w-14 rotate-[38deg] bg-gradient-to-r from-transparent via-sky-400 to-white"
              />
            ))}
            <div className="relative z-10">
              <div className="text-sm font-bold">Launch-ready Hero Card</div>
              <p className="mt-1 text-xs text-slate-300">
                CTA 배너, 요금제 강조 카드 등에 즉시 적용할 수 있는 유성 이펙트
              </p>
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Row 3: Animated Beam + Globe/Text Effects + Magic Card/Scratch/Confetti */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Animated Beam */}
        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Animated Beam
          </span>
          <h3 className="mt-0.5 text-base font-semibold">노드 간 빛줄기 연결선</h3>

          <div
            className="relative mt-4 flex h-40 items-center justify-between rounded-xl border px-5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <svg className="pointer-events-none absolute inset-0 h-full w-full">
              <line
                x1="48"
                y1="80"
                x2="50%"
                y2="80"
                stroke="var(--border-subtle)"
                strokeWidth="2"
              />
              <line
                x1="50%"
                y1="80"
                x2="88%"
                y2="80"
                stroke="var(--border-subtle)"
                strokeWidth="2"
              />
              <motion.line
                x1="48"
                y1="80"
                x2="88%"
                y2="80"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
                strokeDasharray="24 180"
                animate={{ strokeDashoffset: [204, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
            </svg>

            <div
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <User className="h-4 w-4 text-indigo-500" />
            </div>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500 text-white shadow-md">
              <Server className="h-5 w-5" />
            </div>
            <div
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <Database className="h-4 w-4 text-sky-500" />
            </div>
          </div>
        </BorderBeamCard>

        {/* Word Rotate + Hyper Text + Confetti + Rainbow */}
        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Magic UI · Text &amp; Confetti
          </span>
          <h3 className="mt-0.5 text-base font-semibold">텍스트 &amp; 폭죽 인터랙션</h3>

          <div className="mt-3 space-y-3">
            <div
              className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="text-xs opacity-70">Word Rotate:</span>
              <div className="h-5 overflow-hidden text-xs font-bold text-indigo-500">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ROTATE_WORDS[wordIdx]}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {ROTATE_WORDS[wordIdx]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div
              className="flex items-center justify-between rounded-xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="font-mono text-xs font-bold tracking-wider">
                {hyperText}
              </span>
              <button
                type="button"
                onClick={triggerHyperText}
                className="cursor-pointer rounded-lg bg-indigo-500 px-2.5 py-1 text-[11px] font-medium text-white"
              >
                Hyper Scramble
              </button>
            </div>

            <div className="relative flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setConfettiBurst((c) => c + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform active:scale-95"
              >
                <PartyPopper className="h-3.5 w-3.5" />
                Rainbow + Confetti!
              </button>

              {confettiBurst > 0 && (
                <div key={confettiBurst} className="pointer-events-none relative h-8 w-24">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: (idx - 5) * 14,
                        y: -24 - (idx % 3) * 12,
                        opacity: 0,
                        rotate: idx * 45,
                      }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      className="absolute top-2 left-4 h-2 w-2 rounded-sm"
                      style={{
                        backgroundColor: ['#6366f1', '#06b6d4', '#f43f5e', '#f59e0b'][
                          idx % 4
                        ],
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </BorderBeamCard>

        {/* Magic Spotlight Card + Scratch To Reveal */}
        <BorderBeamCard className="lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                Magic UI · Spotlight &amp; Scratch
              </span>
              <h3 className="mt-0.5 text-base font-semibold">스포트라이트 &amp; 스크래치</h3>
            </div>
            <button
              type="button"
              onClick={initScratchCanvas}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Eraser className="h-3 w-3" />
              초기화
            </button>
          </div>

          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              setSpotlight({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
                active: true,
              })
            }}
            onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
            className="relative mt-3 overflow-hidden rounded-xl border p-3"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {spotlight.active && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(120px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99,102,241,0.22), transparent 70%)`,
                }}
              />
            )}
            <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-lg border" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-center text-xs font-bold text-indigo-500">
                🎉 당첨! 120FPS UI 쿠폰 ({scratchedPct}% 긁음)
              </div>
              <canvas
                ref={scratchCanvasRef}
                width={280}
                height={96}
                onMouseMove={handleScratch}
                className="absolute inset-0 h-full w-full cursor-crosshair"
              />
            </div>
          </div>
        </BorderBeamCard>
      </div>
    </div>
  )
}
