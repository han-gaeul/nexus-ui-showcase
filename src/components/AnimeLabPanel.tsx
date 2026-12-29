import { animate, createTimeline, stagger } from 'animejs'
import { Sparkles, Waves, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ShimmerButton } from './MagicPrimitives'

type KineticPreset = 'ripple' | 'orbit' | 'cascade'

export function AnimeLabPanel({ enabled = true }: { enabled?: boolean }) {
  const gridRef = useRef<HTMLDivElement | null>(null)
  const svgPathRef = useRef<SVGPathElement | null>(null)
  const [preset, setPreset] = useState<KineticPreset>('ripple')

  const triggerAnimation = (nextPreset: KineticPreset) => {
    setPreset(nextPreset)
    if (!gridRef.current || !enabled) return
    const cells = gridRef.current.querySelectorAll('.kinetic-cell')

    if (nextPreset === 'ripple') {
      animate(cells, {
        scale: [
          { to: 0.35, ease: 'outSine', duration: 220 },
          { to: 1.15, ease: 'inOutQuad', duration: 320 },
          { to: 1, ease: 'outElastic(1, .6)', duration: 480 },
        ],
        rotate: { to: 90, ease: 'outExpo', duration: 600 },
        delay: stagger(35, { grid: [6, 6], from: 'center' }),
      })
    } else if (nextPreset === 'orbit') {
      const tl = createTimeline({ defaults: { duration: 420 } })
      tl.add(cells, {
        translateY: -10,
        scale: 1.18,
        borderRadius: '9999px',
        delay: stagger(25, { from: 'first' }),
      }).add(cells, {
        translateY: 0,
        scale: 1,
        borderRadius: '6px',
        delay: stagger(20, { from: 'last' }),
      })
    } else {
      animate(cells, {
        translateX: [
          { to: 8, duration: 200 },
          { to: -8, duration: 200 },
          { to: 0, duration: 280 },
        ],
        opacity: [
          { to: 0.35, duration: 180 },
          { to: 1, duration: 320 },
        ],
        delay: stagger(28, { grid: [6, 6], from: 'first' }),
      })
    }

    if (svgPathRef.current) {
      animate(svgPathRef.current, {
        strokeDashoffset: [220, 0],
        duration: 900,
        ease: 'outQuad',
      })
    }
  }

  useEffect(() => {
    if (enabled) {
      triggerAnimation('ripple')
    }
  }, [enabled])

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider opacity-70">
            <Sparkles className="h-3.5 w-3.5" />
            Anime.js v5 Kinetic Lab
          </div>
          <h3 className="mt-0.5 text-base font-semibold">
            스태거 그리드 &amp; 타임라인 엔진
          </h3>
        </div>
        <span className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium opacity-80" style={{ borderColor: 'var(--border-subtle)' }}>
          Preset: {preset}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto]">
        <div
          ref={gridRef}
          className="mx-auto grid w-fit grid-cols-6 gap-2 rounded-2xl border p-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {Array.from({ length: 36 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Trigger cell ${idx + 1}`}
              onClick={() => triggerAnimation(preset)}
              className="kinetic-cell h-6 w-6 cursor-pointer rounded-md transition-colors"
              style={{
                background:
                  idx % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                opacity: 0.9,
              }}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <ShimmerButton onClick={() => triggerAnimation('ripple')}>
            <Waves className="h-3.5 w-3.5" />
            Ripple
          </ShimmerButton>
          <ShimmerButton onClick={() => triggerAnimation('orbit')}>
            <Sparkles className="h-3.5 w-3.5" />
            Orbit Timeline
          </ShimmerButton>
          <ShimmerButton onClick={() => triggerAnimation('cascade')}>
            <Zap className="h-3.5 w-3.5" />
            Cascade
          </ShimmerButton>
        </div>
      </div>

      <svg viewBox="0 0 320 36" className="h-8 w-full overflow-visible">
        <path
          ref={svgPathRef}
          d="M 4 18 Q 44 2, 84 18 T 164 18 T 244 18 T 316 18"
          fill="none"
          stroke="var(--accent-secondary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="220"
        />
      </svg>
    </div>
  )
}
