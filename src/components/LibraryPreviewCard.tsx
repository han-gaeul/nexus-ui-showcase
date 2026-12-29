import { BarChart3, Check, Command, Eye, Layers, MousePointerClick, Search, Sparkles, UploadCloud } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

export function LibraryPreviewCard({ id }: { id: string }) {
  const [motionToggle, setMotionToggle] = useState(false)
  const [radixTab, setRadixTab] = useState<'tab1' | 'tab2'>('tab1')

  return (
    <div
      className="rounded-2xl border p-3.5"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider opacity-65">
        <span className="inline-flex items-center gap-1.5">
          <Eye className="h-3.5 w-3.5" />
          UX/UI 시각적 미리보기
        </span>
        <span className="rounded bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-medium text-indigo-600 dark:text-indigo-400">
          Interactive Preview
        </span>
      </div>

      <div
        className="flex min-h-[124px] items-center justify-center rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {id === 'magicui' && (
          <div className="flex w-full flex-col items-center gap-3">
            <div className="relative overflow-hidden rounded-xl border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 via-sky-500/10 to-indigo-500/10 px-4 py-2 text-xs font-semibold shadow-sm">
              <span className="animate-shimmer-slide pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
              <span className="relative inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                Shimmer &amp; Glow Card UI
              </span>
            </div>
            <div className="grid w-full max-w-sm grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-lg border p-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="font-bold text-indigo-500">99.9%</div>
                <div className="opacity-65">Bento</div>
              </div>
              <div className="rounded-lg border p-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="font-bold text-sky-500">120fps</div>
                <div className="opacity-65">Marquee</div>
              </div>
              <div className="rounded-lg border p-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="font-bold text-violet-500">Beam</div>
                <div className="opacity-65">Border</div>
              </div>
            </div>
          </div>
        )}

        {id === 'radix' && (
          <div className="flex w-full max-w-sm flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div
                className="inline-flex rounded-lg border p-0.5 text-[11px]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <button
                  type="button"
                  onClick={() => setRadixTab('tab1')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                    radixTab === 'tab1' ? 'bg-indigo-500 text-white' : 'opacity-70'
                  }`}
                >
                  Account
                </button>
                <button
                  type="button"
                  onClick={() => setRadixTab('tab2')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                    radixTab === 'tab2' ? 'bg-indigo-500 text-white' : 'opacity-70'
                  }`}
                >
                  Security
                </button>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                ARIA 접근성 내장
              </span>
            </div>
            <div
              className="rounded-lg border p-2.5 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {radixTab === 'tab1'
                ? 'Tabs / Dialog / Switch / Tooltip 등 키보드 내비게이션이 완벽한 헤드리스 UI'
                : '원하는 Tailwind 스타일을 그대로 입혀 엔터프라이즈 디자인 시스템 구축'}
            </div>
          </div>
        )}

        {id === 'motion' && (
          <div className="flex w-full max-w-sm items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setMotionToggle((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium shadow-sm"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <MousePointerClick className="h-3.5 w-3.5 text-indigo-500" />
              클릭해 보기
            </button>
            <div
              className="flex h-12 flex-1 items-center rounded-xl border p-1.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                className={`flex h-9 w-24 items-center justify-center rounded-lg bg-indigo-500 text-[11px] font-semibold text-white shadow ${
                  motionToggle ? 'ml-auto' : 'mr-auto'
                }`}
              >
                Spring UI
              </motion.div>
            </div>
          </div>
        )}

        {id === 'dropzone' && (
          <div className="flex w-full max-w-sm items-center gap-3 rounded-xl border-2 border-dashed border-indigo-400/50 bg-indigo-500/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-500">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div className="flex-1 text-xs">
              <div className="font-semibold">파일을 여기에 드래그</div>
              <div className="mt-1 flex gap-1.5 text-[10px]">
                <span className="rounded bg-slate-500/15 px-1.5 py-0.5">report.json</span>
                <span className="rounded bg-slate-500/15 px-1.5 py-0.5">preview.png</span>
              </div>
            </div>
          </div>
        )}

        {id === 'echarts' && (
          <div className="flex w-full max-w-sm flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <BarChart3 className="h-3.5 w-3.5 text-indigo-500" />
                실시간 차트 캔버스
              </span>
              <span className="text-[11px] opacity-65">Line · Bar · Radar</span>
            </div>
            <div className="flex h-16 items-end gap-2 rounded-lg border px-3 py-2" style={{ borderColor: 'var(--border-subtle)' }}>
              {[42, 68, 54, 88, 74, 96, 82].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500 to-sky-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {id === 'animejs' && (
          <div className="flex w-full max-w-sm items-center justify-between gap-4">
            <div className="grid grid-cols-4 gap-1.5">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  animate={{ scale: [1, 0.55, 1], opacity: [0.95, 0.4, 0.95] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    delay: i * 0.08,
                  }}
                  className="h-4 w-4 rounded bg-gradient-to-br from-indigo-500 to-cyan-400"
                />
              ))}
            </div>
            <div className="flex-1 text-xs">
              <div className="font-semibold">Stagger &amp; SVG Timeline</div>
              <p className="mt-0.5 text-[11px] opacity-70">
                격자/SVG 패스/타임라인 기반의 정교한 시퀀스 모션
              </p>
            </div>
          </div>
        )}

        {id === 'cmdk' && (
          <div
            className="w-full max-w-sm overflow-hidden rounded-xl border shadow-md"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div
              className="flex items-center gap-2 border-b px-3 py-1.5 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Search className="h-3.5 w-3.5 opacity-60" />
              <span className="opacity-60">명령어 검색...</span>
              <span className="ml-auto inline-flex items-center gap-0.5 rounded border px-1 py-0.5 text-[10px] opacity-60">
                <Command className="h-2.5 w-2.5" />K
              </span>
            </div>
            <div className="space-y-1 p-1.5 text-[11px]">
              <div className="flex items-center justify-between rounded-md bg-indigo-500/15 px-2 py-1 font-medium text-indigo-600">
                <span>테마 전환: aurora</span>
                <span>↵</span>
              </div>
              <div className="rounded-md px-2 py-1 opacity-70">차트 모드: RADAR</div>
            </div>
          </div>
        )}

        {id === 'themeswitcher' && (
          <div className="grid w-full max-w-sm grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border border-slate-300 bg-white p-2.5 text-slate-900 shadow-sm">
              <div className="flex items-center justify-between font-semibold">
                <span>Paper</span>
                <Check className="h-3 w-3 text-indigo-600" />
              </div>
              <div className="mt-1.5 flex gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
              </div>
            </div>
            <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-2.5 text-zinc-100">
              <div className="flex items-center gap-1 font-semibold">
                <Layers className="h-3 w-3" />
                Obsidian
              </div>
              <div className="mt-1.5 flex gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </div>
            </div>
            <div className="rounded-xl border border-sky-500/40 bg-slate-950 p-2.5 text-sky-100">
              <div className="font-semibold">Aurora</div>
              <div className="mt-1.5 flex gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-purple-400" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
