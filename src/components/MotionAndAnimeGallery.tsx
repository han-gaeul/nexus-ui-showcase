import { animate, stagger } from 'animejs'
import { GripVertical, Move, Plus, Shapes, Sparkles, Trash2 } from 'lucide-react'
import { AnimatePresence, motion, Reorder, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { AnimeLabPanel } from './AnimeLabPanel'
import { BorderBeamCard, ShimmerButton } from './MagicPrimitives'

const MORPH_SHAPES = [
  'M 60 12 L 104 44 L 88 94 L 32 94 L 16 44 Z',
  'M 60 10 C 90 10, 110 30, 110 58 C 110 86, 90 104, 60 104 C 30 104, 10 86, 10 58 C 10 30, 30 10, 60 10 Z',
  'M 60 8 L 74 40 L 108 44 L 82 68 L 90 102 L 60 84 L 30 102 L 38 68 L 12 44 L 46 40 Z',
]

export function MotionAndAnimeGallery({
  animationsEnabled,
}: {
  animationsEnabled: boolean
}) {
  const dragBoxRef = useRef<HTMLDivElement | null>(null)
  const waveTextRef = useRef<HTMLDivElement | null>(null)
  const [motionTab, setMotionTab] = useState<'spring' | 'inertia' | 'snap'>('spring')
  const [items, setItems] = useState(['GPU Compositing', 'Layout Projection', 'Gesture Drag'])
  const [reorderList, setReorderList] = useState([
    '1. Magic UI Visuals',
    '2. Radix Accessibility',
    '3. Motion Physics',
    '4. Apache ECharts',
  ])
  const [shapeIdx, setShapeIdx] = useState(0)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-60, 60], [14, -14]), {
    stiffness: 260,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-120, 120], [-14, 14]), {
    stiffness: 260,
    damping: 20,
  })

  const triggerTextWave = () => {
    if (!waveTextRef.current || !animationsEnabled) return
    const chars = waveTextRef.current.querySelectorAll('.wave-char')
    animate(chars, {
      translateY: [
        { to: -14, ease: 'outExpo', duration: 280 },
        { to: 0, ease: 'outBounce', duration: 520 },
      ],
      rotate: [
        { to: -8, duration: 200 },
        { to: 0, duration: 400 },
      ],
      delay: stagger(35),
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Motion Physics & Shared Layout */}
        <BorderBeamCard className="lg:col-span-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Motion · Drag · layoutId · AnimatePresence
          </span>
          <h3 className="mt-0.5 text-base font-semibold">
            물리 드래그 &amp; 공유 레이아웃 엔진
          </h3>

          <div
            className="mt-3 inline-flex rounded-xl border p-1 text-xs"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {(['spring', 'inertia', 'snap'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMotionTab(tab)}
                className="relative cursor-pointer px-3 py-1 font-medium capitalize"
              >
                {motionTab === tab && (
                  <motion.span
                    layoutId="motion-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-indigo-500"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    motionTab === tab ? 'text-white' : 'opacity-75'
                  }`}
                >
                  {tab}
                </span>
              </button>
            ))}
          </div>

          <div
            ref={dragBoxRef}
            className="relative mt-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-dashed"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <motion.div
              drag
              dragConstraints={dragBoxRef}
              dragElastic={0.25}
              whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
              whileHover={{ scale: 1.04 }}
              className="flex cursor-grab items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg select-none"
            >
              <Move className="h-3.5 w-3.5" />
              이 카드를 드래그해 보세요 ({motionTab})
            </motion.div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-75">
                AnimatePresence 동적 리스트
              </span>
              <ShimmerButton
                onClick={() =>
                  setItems((prev) => [
                    `Motion Item #${prev.length + 1}`,
                    ...prev.slice(0, 3),
                  ])
                }
                className="px-2.5 py-1 text-[11px]"
              >
                <Plus className="h-3 w-3" />
                추가
              </ShimmerButton>
            </div>
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between rounded-lg border px-3 py-1.5 text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => setItems((prev) => prev.filter((x) => x !== item))}
                    className="cursor-pointer opacity-60 hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </BorderBeamCard>

        {/* Right: Anime.js v5 Grid + Text Wave */}
        <BorderBeamCard className="lg:col-span-6">
          <div className="flex flex-col gap-5">
            <AnimeLabPanel enabled={animationsEnabled} />

            <div
              className="rounded-xl border p-3.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div ref={waveTextRef} className="flex flex-wrap text-sm font-bold tracking-wide">
                  {'ANIME.JS KINETIC WAVE'.split('').map((ch, idx) => (
                    <span key={idx} className="wave-char inline-block">
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </div>
                <ShimmerButton onClick={triggerTextWave} className="px-3 py-1 text-xs">
                  <Sparkles className="h-3 w-3" />
                  텍스트 웨이브
                </ShimmerButton>
              </div>
            </div>
          </div>
        </BorderBeamCard>
      </div>

      {/* Row 2: Motion Reorder + Motion 3D Tilt + SVG Shape Morph */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Motion Reorder */}
        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Motion · Reorder.Group
          </span>
          <h3 className="mt-0.5 text-base font-semibold">드래그 순서 재정렬</h3>
          <p className="mt-1 text-xs opacity-70">항목을 위아래로 끌어 순서를 바꿔보세요.</p>

          <Reorder.Group
            axis="y"
            values={reorderList}
            onReorder={setReorderList}
            className="mt-3 space-y-2"
          >
            {reorderList.map((item) => (
              <Reorder.Item
                key={item}
                value={item}
                className="flex cursor-grab items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium active:cursor-grabbing"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <GripVertical className="h-3.5 w-3.5 opacity-55" />
                <span>{item}</span>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </BorderBeamCard>

        {/* Motion 3D Tilt Card */}
        <BorderBeamCard className="lg:col-span-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
            Motion · useMotionValue &amp; 3D Tilt
          </span>
          <h3 className="mt-0.5 text-base font-semibold">3D 마우스 틸트 카드</h3>

          <div
            className="mt-4 flex justify-center"
            style={{ perspective: 700 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              mouseX.set(e.clientX - rect.left - rect.width / 2)
              mouseY.set(e.clientY - rect.top - rect.height / 2)
            }}
            onMouseLeave={() => {
              mouseX.set(0)
              mouseY.set(0)
            }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="flex h-36 w-full max-w-xs flex-col justify-between rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 p-4 text-white shadow-xl"
            >
              <div className="text-xs font-medium opacity-80">NEXUS 3D Card</div>
              <div>
                <div className="text-base font-bold">마우스를 움직여 보세요</div>
                <div className="text-[11px] opacity-80">
                  useSpring 기반 실시간 3D 원근 회전
                </div>
              </div>
            </motion.div>
          </div>
        </BorderBeamCard>

        {/* SVG Shape Morph */}
        <BorderBeamCard className="lg:col-span-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
                SVG Morphing
              </span>
              <h3 className="mt-0.5 text-base font-semibold">도형 모핑 애니메이션</h3>
            </div>
            <ShimmerButton
              onClick={() => setShapeIdx((i) => (i + 1) % MORPH_SHAPES.length)}
              className="px-3 py-1.5 text-xs"
            >
              <Shapes className="h-3.5 w-3.5" />
              변형하기
            </ShimmerButton>
          </div>

          <div className="mt-4 flex justify-center">
            <svg viewBox="0 0 120 116" className="h-36 w-36">
              <motion.path
                d={MORPH_SHAPES[shapeIdx]}
                animate={{ d: MORPH_SHAPES[shapeIdx] }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                fill="var(--accent-primary)"
                fillOpacity={0.22}
                stroke="var(--accent-primary)"
                strokeWidth="3"
              />
            </svg>
          </div>
        </BorderBeamCard>
      </div>
    </div>
  )
}
