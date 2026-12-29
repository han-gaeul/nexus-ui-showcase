import * as Dialog from '@radix-ui/react-dialog'
import * as Switch from '@radix-ui/react-switch'
import * as Tabs from '@radix-ui/react-tabs'
import * as Tooltip from '@radix-ui/react-tooltip'
import {
  BarChart3,
  BookOpen,
  Command as CommandIcon,
  Component,
  Info,
  Layers,
  Palette,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react'
import { motion, useScroll } from 'motion/react'
import { useState } from 'react'
import { useThemeSwitcher } from 'react-css-theme-switcher'
import { CommandPalette } from './components/CommandPalette'
import { DropzonePanel } from './components/DropzonePanel'
import {
  EChartsPanel,
  type ChartMode,
  type ChartSeriesPoint,
} from './components/EChartsPanel'
import {
  AnimatedGridBackground,
  BorderBeamCard,
  NumberTicker,
  ShimmerButton,
} from './components/MagicPrimitives'
import { MagicUIGallery } from './components/MagicUIGallery'
import { MotionAndAnimeGallery } from './components/MotionAndAnimeGallery'
import { RadixGallery } from './components/RadixGallery'
import { UsageGuidePanel } from './components/UsageGuidePanel'

type CategoryTab = 'magicui' | 'radix' | 'echarts' | 'motion' | 'utilities'

const INITIAL_DATA: ChartSeriesPoint[] = [
  { label: 'Mon', value: 78, secondary: 66 },
  { label: 'Tue', value: 84, secondary: 72 },
  { label: 'Wed', value: 91, secondary: 85 },
  { label: 'Thu', value: 88, secondary: 79 },
  { label: 'Fri', value: 96, secondary: 92 },
  { label: 'Sat', value: 94, secondary: 90 },
]

const CATEGORIES: { id: CategoryTab; label: string; icon: typeof Sparkles }[] = [
  { id: 'magicui', label: 'Magic UI 이펙트', icon: Wand2 },
  { id: 'radix', label: 'Radix 컴포넌트', icon: Component },
  { id: 'echarts', label: 'ECharts 시각화', icon: BarChart3 },
  { id: 'motion', label: 'Motion & Anime.js', icon: Sparkles },
  { id: 'utilities', label: 'Dropzone · 가이드', icon: BookOpen },
]

const STACK_LIST = [
  {
    name: 'Magic UI',
    role: '고급 UI 모션/이펙트',
    usage: 'Marquee, Dock, Orbiting Circles, Terminal, Meteors, Shimmer, NumberTicker',
  },
  {
    name: 'Radix Primitives',
    role: '엔터프라이즈 인터랙티브 UI',
    usage: 'Accordion, Select, Popover, Slider, Dialog, Tabs, Switch, Tooltip',
  },
  {
    name: 'Motion',
    role: '전문 애니메이션 엔진',
    usage: 'Drag 물리, layoutId 공유 트랜지션, AnimatePresence, 스프링 호버',
  },
  {
    name: 'react-dropzone',
    role: '파일 드래그 앤 드롭',
    usage: '이미지/JSON 드롭 업로드 및 ECharts 실시간 반영',
  },
  {
    name: 'Apache ECharts',
    role: '데이터 시각화',
    usage: 'Area, Bar, Radar, Pie, Heatmap, Gauge, Scatter (7종 차트)',
  },
  {
    name: 'Anime.js v5',
    role: '크리에이티브 애니메이션',
    usage: '6×6 스태거 그리드, SVG 패스 드로우, 텍스트 웨이브',
  },
  {
    name: 'cmdk',
    role: '전역 커맨드 팔레트',
    usage: 'Cmd+K / Ctrl+K 검색 및 테마·차트 즉시 제어',
  },
  {
    name: 'react-css-theme-switcher',
    role: '동적 테마 전환',
    usage: 'paper / obsidian / aurora CSS 파일 런타임 교체',
  },
]

export default function App() {
  const { switcher, currentTheme, status } = useThemeSwitcher()
  const { scrollYProgress } = useScroll()
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('magicui')
  const [cmdOpen, setCmdOpen] = useState(false)
  const [stackOpen, setStackOpen] = useState(false)
  const [chartMode, setChartMode] = useState<ChartMode>('area')
  const [chartData, setChartData] = useState<ChartSeriesPoint[]>(INITIAL_DATA)
  const [dataSource, setDataSource] = useState('default-telemetry')
  const [animationsEnabled, setAnimationsEnabled] = useState(true)

  const activeTheme = currentTheme ?? 'paper'

  const handleThemeChange = (theme: string) => {
    switcher({ theme })
    window.localStorage.setItem('nexus-theme', theme)
  }

  return (
    <Tooltip.Provider delayDuration={180}>
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
        className="fixed top-0 right-0 left-0 z-50 h-1 bg-gradient-to-r from-indigo-500 to-sky-400"
      />
      <div className="min-h-screen px-4 py-6 sm:px-8">
        <AnimatedGridBackground enabled={animationsEnabled} />

        <div className="mx-auto flex max-w-6xl flex-col gap-5">
          {/* Top Navigation Bar */}
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-5 py-3.5 backdrop-blur-xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight">
                  NEXUS UI Studio
                </h1>
                <p className="text-xs opacity-65">
                  8개 오픈소스 프론트엔드 스택 카테고리별 올인원 쇼케이스
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Theme Switcher Pills */}
              <div
                className="inline-flex items-center gap-1 rounded-xl border p-1 text-xs"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Palette className="ml-1.5 h-3.5 w-3.5 opacity-65" />
                {(['paper', 'obsidian', 'aurora'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleThemeChange(t)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 font-medium capitalize transition-all ${
                      activeTheme === t
                        ? 'bg-indigo-500 text-white shadow-sm'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Radix Switch */}
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <label
                    className="flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5 opacity-75" />
                    <span>FX</span>
                    <Switch.Root
                      checked={animationsEnabled}
                      onCheckedChange={setAnimationsEnabled}
                      className="relative h-5 w-9 cursor-pointer rounded-full bg-slate-400 transition-colors data-[state=checked]:bg-indigo-500"
                    >
                      <Switch.Thumb className="block h-4 w-4 translate-x-0.5 rounded-full bg-white transition-transform data-[state=checked]:translate-x-4" />
                    </Switch.Root>
                  </label>
                </Tooltip.Trigger>
                <Tooltip.Content
                  sideOffset={6}
                  className="z-50 rounded-lg bg-zinc-900 px-2.5 py-1 text-xs text-white shadow-md"
                >
                  배경 그리드 및 Anime.js 효과 토글
                </Tooltip.Content>
              </Tooltip.Root>

              {/* cmdk Trigger */}
              <ShimmerButton onClick={() => setCmdOpen(true)} className="px-3 py-1.5 text-xs">
                <CommandIcon className="h-3.5 w-3.5" />
                <span>Cmd + K</span>
              </ShimmerButton>

              {/* Radix Dialog Trigger */}
              <Dialog.Root open={stackOpen} onOpenChange={setStackOpen}>
                <Dialog.Trigger asChild>
                  <ShimmerButton className="px-3 py-1.5 text-xs">
                    <Info className="h-3.5 w-3.5" />
                    <span>8개 스택</span>
                  </ShimmerButton>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
                  <Dialog.Content
                    className="fixed top-1/2 left-1/2 z-50 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-6 shadow-2xl"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <Dialog.Title className="text-lg font-bold">
                        통합된 8개 오픈소스 라이브러리
                      </Dialog.Title>
                      <Dialog.Close className="cursor-pointer rounded-lg p-1.5 opacity-70 hover:opacity-100">
                        <X className="h-4 w-4" />
                      </Dialog.Close>
                    </div>
                    <Dialog.Description className="mt-1 text-xs opacity-70">
                      현재 5개 카테고리 탭에서 실제로 동작 중인 컴포넌트 목록입니다.
                    </Dialog.Description>

                    <div className="mt-4 grid max-h-[60vh] grid-cols-1 gap-2.5 overflow-y-auto sm:grid-cols-2">
                      {STACK_LIST.map((lib) => (
                        <div
                          key={lib.name}
                          className="rounded-xl border p-3 text-xs"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="flex items-center justify-between font-semibold">
                            <span>{lib.name}</span>
                            <span className="opacity-60">{lib.role}</span>
                          </div>
                          <p className="mt-1 opacity-75">{lib.usage}</p>
                        </div>
                      ))}
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </motion.header>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <BorderBeamCard delay={0.03}>
              <div className="text-xs opacity-65">통합 라이브러리</div>
              <div className="mt-1 text-2xl">
                <NumberTicker value={8} suffix=" / 8" />
              </div>
            </BorderBeamCard>
            <BorderBeamCard delay={0.06}>
              <div className="text-xs opacity-65">활성 테마</div>
              <div className="mt-1 text-xl font-semibold capitalize">
                {activeTheme}{' '}
                <span className="text-xs font-normal opacity-60">({status})</span>
              </div>
            </BorderBeamCard>
            <BorderBeamCard delay={0.09}>
              <div className="text-xs opacity-65">ECharts 차트</div>
              <div className="mt-1 text-xl font-semibold uppercase">
                {chartMode}{' '}
                <span className="text-xs font-normal opacity-60">({dataSource})</span>
              </div>
            </BorderBeamCard>
            <BorderBeamCard delay={0.12}>
              <div className="text-xs opacity-65">목표 프레임레이트</div>
              <div className="mt-1 text-2xl">
                <NumberTicker value={120} suffix=" FPS" />
              </div>
            </BorderBeamCard>
          </div>

          {/* 5 Category Tabs (Radix Tabs + Motion layoutId) */}
          <Tabs.Root
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as CategoryTab)}
            className="flex flex-col gap-5"
          >
            <Tabs.List
              className="flex flex-wrap gap-1.5 rounded-2xl border p-1.5 backdrop-blur-xl"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon
                const isActive = activeCategory === cat.id
                return (
                  <Tabs.Trigger
                    key={cat.id}
                    value={cat.id}
                    className="relative flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-indigo-500 shadow-sm"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 ${
                        isActive ? 'text-white' : 'opacity-70'
                      }`}
                    />
                    <span
                      className={`relative z-10 ${
                        isActive ? 'text-white' : 'opacity-80'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </Tabs.Trigger>
                )
              })}
            </Tabs.List>

            <Tabs.Content value="magicui" className="outline-none">
              <MagicUIGallery />
            </Tabs.Content>

            <Tabs.Content value="radix" className="outline-none">
              <RadixGallery />
            </Tabs.Content>

            <Tabs.Content value="echarts" className="outline-none">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <BorderBeamCard className="lg:col-span-8">
                  <EChartsPanel
                    mode={chartMode}
                    onModeChange={setChartMode}
                    data={chartData}
                    themeKey={`${activeTheme}-${status}`}
                  />
                </BorderBeamCard>
                <BorderBeamCard className="lg:col-span-4">
                  <DropzonePanel
                    onImportChartData={(points, sourceName) => {
                      setChartData(points)
                      setDataSource(sourceName)
                    }}
                  />
                </BorderBeamCard>
              </div>
            </Tabs.Content>

            <Tabs.Content value="motion" className="outline-none">
              <MotionAndAnimeGallery animationsEnabled={animationsEnabled} />
            </Tabs.Content>

            <Tabs.Content value="utilities" className="outline-none">
              <div className="flex flex-col gap-5">
                <BorderBeamCard>
                  <DropzonePanel
                    onImportChartData={(points, sourceName) => {
                      setChartData(points)
                      setDataSource(sourceName)
                      setActiveCategory('echarts')
                    }}
                  />
                </BorderBeamCard>
                <BorderBeamCard>
                  <UsageGuidePanel />
                </BorderBeamCard>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>

        <CommandPalette
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          onSelectTheme={handleThemeChange}
          onSelectChartMode={(mode) => {
            setChartMode(mode)
            setActiveCategory('echarts')
          }}
          onOpenStackDialog={() => setStackOpen(true)}
          onToggleAnimations={() => setAnimationsEnabled((v) => !v)}
        />
      </div>
    </Tooltip.Provider>
  )
}
