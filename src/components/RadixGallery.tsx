import * as Accordion from '@radix-ui/react-accordion'
import * as Avatar from '@radix-ui/react-avatar'
import * as Checkbox from '@radix-ui/react-checkbox'
import * as ContextMenu from '@radix-ui/react-context-menu'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as HoverCard from '@radix-ui/react-hover-card'
import * as Popover from '@radix-ui/react-popover'
import * as Progress from '@radix-ui/react-progress'
import * as Select from '@radix-ui/react-select'
import * as Slider from '@radix-ui/react-slider'
import * as Toast from '@radix-ui/react-toast'
import {
  Bell,
  Check,
  ChevronDown,
  MoreHorizontal,
  MousePointer,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { BorderBeamCard, ShimmerButton } from './MagicPrimitives'

const ACCORDION_ITEMS = [
  {
    value: 'a11y',
    title: '접근성(ARIA) & 키보드 내비게이션 기본 내장',
    body: '화살표 키, Tab, Esc, 포커스 트랩 등이 WAI-ARIA 표준에 맞춰 자동으로 동작합니다.',
  },
  {
    value: 'unstyled',
    title: 'Unstyled 헤드리스 구조 + Tailwind 100% 호환',
    body: '고정된 CSS 테마를 강제하지 않아, 현재 앱의 디자인 토큰(paper / obsidian / aurora)을 그대로 입힐 수 있습니다.',
  },
  {
    value: 'tree-shake',
    title: '필요한 프리미티브만 개별 설치',
    body: 'Dialog, Tabs, Accordion, Select, Popover, Slider, Toast 등 원하는 패키지만 골라 번들 크기를 최적화할 수 있습니다.',
  },
]

export function RadixGallery() {
  const [framework, setFramework] = useState('react-19')
  const [sliderVal, setSliderVal] = useState([72])
  const [checks, setChecks] = useState([true, true, false])
  const [toastOpen, setToastOpen] = useState(false)
  const [lastAction, setLastAction] = useState('없음')

  const progressPct = Math.round(
    (checks.filter(Boolean).length / checks.length) * 100,
  )

  return (
    <Toast.Provider swipeDirection="right">
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Radix Accordion */}
          <BorderBeamCard className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
              Radix · Accordion
            </span>
            <h3 className="mt-0.5 text-base font-semibold">아코디언 (FAQ / 설정 패널)</h3>

            <Accordion.Root
              type="single"
              defaultValue="a11y"
              collapsible
              className="mt-4 space-y-2"
            >
              {ACCORDION_ITEMS.map((item) => (
                <Accordion.Item
                  key={item.value}
                  value={item.value}
                  className="overflow-hidden rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-semibold">
                      <span>{item.title}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 opacity-65 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-4 pb-3 text-xs leading-relaxed opacity-75">
                    {item.body}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </BorderBeamCard>

          {/* 2. Radix Select + Slider + Popover */}
          <BorderBeamCard className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
              Radix · Select · Slider · Popover
            </span>
            <h3 className="mt-0.5 text-base font-semibold">
              엔터프라이즈 폼 &amp; 컨트롤 프리미티브
            </h3>

            <div className="mt-4 space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium opacity-75">
                  Radix Select (타겟 프레임워크)
                </label>
                <Select.Root value={framework} onValueChange={setFramework}>
                  <Select.Trigger
                    className="inline-flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-medium outline-none"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <Select.Value />
                    <Select.Icon>
                      <ChevronDown className="h-4 w-4 opacity-60" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content
                      position="popper"
                      sideOffset={6}
                      className="z-50 min-w-[220px] overflow-hidden rounded-xl border p-1 shadow-xl"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Select.Viewport>
                        {[
                          { value: 'react-19', label: 'React 19 + Vite' },
                          { value: 'nextjs-15', label: 'Next.js App Router' },
                          { value: 'remix', label: 'React Router / Remix' },
                        ].map((opt) => (
                          <Select.Item
                            key={opt.value}
                            value={opt.value}
                            className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs outline-none data-[highlighted]:bg-indigo-500/15"
                          >
                            <Select.ItemText>{opt.label}</Select.ItemText>
                            <Select.ItemIndicator>
                              <Check className="h-3.5 w-3.5 text-indigo-500" />
                            </Select.ItemIndicator>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium opacity-75">
                    Radix Slider (렌더 품질 강도)
                  </span>
                  <span className="font-semibold text-indigo-500">{sliderVal[0]}%</span>
                </div>
                <Slider.Root
                  value={sliderVal}
                  onValueChange={setSliderVal}
                  max={100}
                  step={1}
                  className="relative flex h-5 w-full touch-none items-center select-none"
                >
                  <Slider.Track
                    className="relative h-2 w-full grow overflow-hidden rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <Slider.Range className="absolute h-full bg-indigo-500" />
                  </Slider.Track>
                  <Slider.Thumb
                    aria-label="Render Quality"
                    className="block h-4 w-4 cursor-pointer rounded-full border-2 border-indigo-500 bg-white shadow focus:outline-none"
                  />
                </Slider.Root>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs opacity-75">
                  Radix Popover (버튼 클릭 시 플로팅 카드)
                </span>
                <Popover.Root>
                  <Popover.Trigger asChild>
                    <ShimmerButton className="px-3 py-1.5 text-xs">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      상세 옵션 열기
                    </ShimmerButton>
                  </Popover.Trigger>
                  <Popover.Portal>
                    <Popover.Content
                      sideOffset={8}
                      className="z-50 w-64 rounded-2xl border p-4 text-xs shadow-xl"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <div className="flex items-center gap-1.5 font-semibold">
                        <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                        현재 선택 요약
                      </div>
                      <p className="mt-1.5 opacity-75">
                        프레임워크: <strong>{framework}</strong>
                        <br />
                        품질 강도: <strong>{sliderVal[0]}%</strong>
                      </p>
                      <Popover.Arrow className="fill-current opacity-20" />
                    </Popover.Content>
                  </Popover.Portal>
                </Popover.Root>
              </div>
            </div>
          </BorderBeamCard>
        </div>

        {/* Row 2: Context Menu + Dropdown Menu + HoverCard/Avatar + Checkbox/Progress + Toast */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Context Menu & Dropdown Menu */}
          <BorderBeamCard className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
              Radix · Context &amp; Dropdown Menu
            </span>
            <h3 className="mt-0.5 text-base font-semibold">우클릭 &amp; 드롭다운 메뉴</h3>

            <ContextMenu.Root>
              <ContextMenu.Trigger
                className="mt-3 flex h-24 cursor-context-menu flex-col items-center justify-center rounded-xl border-2 border-dashed text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <MousePointer className="mb-1 h-4 w-4 text-indigo-500" />
                이 박스 위에서 우클릭해 보세요
                <span className="mt-1 text-[11px] opacity-60">
                  최근 실행: {lastAction}
                </span>
              </ContextMenu.Trigger>
              <ContextMenu.Portal>
                <ContextMenu.Content
                  className="z-50 min-w-[170px] rounded-xl border p-1 text-xs shadow-xl"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {['컴포넌트 복사', '테마 복제', 'JSON 내보내기'].map((act) => (
                    <ContextMenu.Item
                      key={act}
                      onSelect={() => setLastAction(act)}
                      className="cursor-pointer rounded-lg px-3 py-1.5 outline-none data-[highlighted]:bg-indigo-500/15"
                    >
                      {act}
                    </ContextMenu.Item>
                  ))}
                </ContextMenu.Content>
              </ContextMenu.Portal>
            </ContextMenu.Root>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs opacity-70">클릭형 드롭다운:</span>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <ShimmerButton className="px-3 py-1.5 text-xs">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                    액션 메뉴
                  </ShimmerButton>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    sideOffset={6}
                    className="z-50 min-w-[160px] rounded-xl border p-1 text-xs shadow-xl"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {['새 탭에서 열기', '코드 포맷팅', '설정 초기화'].map((act) => (
                      <DropdownMenu.Item
                        key={act}
                        onSelect={() => setLastAction(act)}
                        className="cursor-pointer rounded-lg px-3 py-1.5 outline-none data-[highlighted]:bg-indigo-500/15"
                      >
                        {act}
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </BorderBeamCard>

          {/* Checkbox + Progress */}
          <BorderBeamCard className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
              Radix · Checkbox &amp; Progress
            </span>
            <h3 className="mt-0.5 text-base font-semibold">체크리스트 &amp; 진행률 바</h3>

            <div className="mt-3 space-y-2.5">
              {['디자인 토큰 연결', '접근성 키보드 테스트', '프로덕션 번들 검증'].map(
                (label, idx) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-2.5 text-xs"
                  >
                    <Checkbox.Root
                      checked={checks[idx]}
                      onCheckedChange={(checked) =>
                        setChecks((prev) =>
                          prev.map((v, i) => (i === idx ? Boolean(checked) : v)),
                        )
                      }
                      className="flex h-4 w-4 items-center justify-center rounded border border-indigo-500 data-[state=checked]:bg-indigo-500 data-[state=checked]:text-white"
                    >
                      <Checkbox.Indicator>
                        <Check className="h-3 w-3" />
                      </Checkbox.Indicator>
                    </Checkbox.Root>
                    <span className={checks[idx] ? 'line-through opacity-60' : ''}>
                      {label}
                    </span>
                  </label>
                ),
              )}

              <div className="pt-2">
                <div className="mb-1 flex justify-between text-[11px] opacity-75">
                  <span>완료율</span>
                  <span className="font-semibold text-indigo-500">{progressPct}%</span>
                </div>
                <Progress.Root
                  value={progressPct}
                  className="h-2.5 w-full overflow-hidden rounded-full border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <Progress.Indicator
                    className="h-full bg-indigo-500 transition-transform duration-300"
                    style={{ transform: `translateX(-${100 - progressPct}%)` }}
                  />
                </Progress.Root>
              </div>
            </div>
          </BorderBeamCard>

          {/* HoverCard + Avatar + Toast */}
          <BorderBeamCard className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-65">
              Radix · HoverCard · Avatar · Toast
            </span>
            <h3 className="mt-0.5 text-base font-semibold">프로필 카드 &amp; 토스트 알림</h3>

            <div className="mt-4 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <HoverCard.Root openDelay={150}>
                  <HoverCard.Trigger asChild>
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Avatar.Root className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-indigo-500 text-[10px] font-bold text-white">
                        <Avatar.Fallback>NX</Avatar.Fallback>
                      </Avatar.Root>
                      <span>@nexus-ui (마우스 올려보기)</span>
                    </button>
                  </HoverCard.Trigger>
                  <HoverCard.Portal>
                    <HoverCard.Content
                      sideOffset={8}
                      className="z-50 w-64 rounded-2xl border p-4 text-xs shadow-xl"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <div className="font-bold">NEXUS Design System</div>
                      <p className="mt-1 opacity-75">
                        8개 오픈소스 스택을 결합한 프로덕션 프론트엔드 키트입니다.
                      </p>
                    </HoverCard.Content>
                  </HoverCard.Portal>
                </HoverCard.Root>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs opacity-70">우측 하단 알림:</span>
                <ShimmerButton
                  onClick={() => {
                    setToastOpen(false)
                    window.setTimeout(() => setToastOpen(true), 20)
                  }}
                  className="px-3 py-1.5 text-xs"
                >
                  <Bell className="h-3.5 w-3.5 text-indigo-500" />
                  Toast 띄우기
                </ShimmerButton>
              </div>
            </div>
          </BorderBeamCard>
        </div>
      </div>

      <Toast.Root
        open={toastOpen}
        onOpenChange={setToastOpen}
        className="fixed right-6 bottom-6 z-50 flex w-80 items-start justify-between gap-3 rounded-2xl border p-4 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
      >
        <div>
          <Toast.Title className="text-xs font-bold">
            Radix Toast 알림
          </Toast.Title>
          <Toast.Description className="mt-1 text-xs opacity-75">
            오른쪽으로 스와이프하거나 닫기 버튼으로 닫을 수 있습니다.
          </Toast.Description>
        </div>
        <Toast.Close className="cursor-pointer rounded p-1 opacity-60 hover:opacity-100">
          <X className="h-3.5 w-3.5" />
        </Toast.Close>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  )
}
