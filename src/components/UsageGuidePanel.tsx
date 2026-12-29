import * as Tabs from '@radix-ui/react-tabs'
import { BookOpen, Check, Copy, ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { LibraryPreviewCard } from './LibraryPreviewCard'

interface LibraryGuide {
  id: string
  name: string
  badge: string
  repoUrl: string
  docsUrl: string
  howToFind: string
  howToUse: string
  localFile: string
  installCmd: string
  snippet: string
}

const LIBRARY_GUIDES: LibraryGuide[] = [
  {
    id: 'magicui',
    name: 'Magic UI',
    badge: '복붙 / CLI',
    repoUrl: 'https://github.com/magicuidesign/magicui',
    docsUrl: 'https://magicui.design/docs/components',
    howToFind:
      'magicui.design/docs/components 에서 원하는 효과(Marquee, Dock, Meteors, Globe 등)를 고른 뒤 Code 탭 또는 CLI 명령어를 확인합니다.',
    howToUse:
      'npm 패키지 하나를 통째로 설치하는 방식이 아니라, 원하는 컴포넌트 코드만 src/components/에 복사하거나 shadcn CLI로 추가해 Tailwind + Motion과 함께 사용합니다.',
    localFile: 'src/components/MagicPrimitives.tsx',
    installCmd: 'npx shadcn@latest add "https://magicui.design/r/marquee.json"',
    snippet: `// src/components/MagicPrimitives.tsx 참고
<BorderBeamCard>
  <ShimmerButton onClick={handleAction}>
    <NumberTicker value={120} suffix=" FPS" />
  </ShimmerButton>
</BorderBeamCard>`,
  },
  {
    id: 'radix',
    name: 'Radix Primitives',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/radix-ui/primitives',
    docsUrl: 'https://www.radix-ui.com/primitives/docs/overview/introduction',
    howToFind:
      'radix-ui.com/primitives 에서 필요한 UI(Dialog, Tabs, Accordion, Select, Popover 등)를 선택해 Anatomy와 예제를 확인합니다.',
    howToUse:
      '필요한 프리미티브만 @radix-ui/react-<이름>으로 설치합니다. 스타일이 없는 헤드리스 컴포넌트이므로 className에 Tailwind 클래스를 자유롭게 입혀 사용합니다.',
    localFile: 'src/App.tsx / src/components/EChartsPanel.tsx',
    installCmd: 'npm install @radix-ui/react-accordion @radix-ui/react-select',
    snippet: `import * as Dialog from '@radix-ui/react-dialog'

<Dialog.Root>
  <Dialog.Trigger asChild><button>열기</button></Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 bg-black/60" />
    <Dialog.Content className="fixed top-1/2 left-1/2 ...">내용</Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>`,
  },
  {
    id: 'motion',
    name: 'Motion',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/motiondivision/motion',
    docsUrl: 'https://motion.dev/docs/react-quick-start',
    howToFind:
      'motion.dev/examples 에서 레이아웃 트랜지션, 스크롤 연동, 제스처, AnimatePresence 예제를 찾습니다.',
    howToUse:
      'motion/react에서 motion과 AnimatePresence를 import해 일반 HTML 태그를 motion.div 등으로 바꾸고 initial, animate, exit, whileHover를 지정합니다.',
    localFile: 'src/components/MagicPrimitives.tsx / DropzonePanel.tsx',
    installCmd: 'npm install motion',
    snippet: `import { motion, AnimatePresence } from 'motion/react'

<AnimatePresence>
  {visible && (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      whileHover={{ scale: 1.02 }}
    />
  )}
</AnimatePresence>`,
  },
  {
    id: 'dropzone',
    name: 'react-dropzone',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/react-dropzone/react-dropzone',
    docsUrl: 'https://react-dropzone.js.org/',
    howToFind:
      'react-dropzone.js.org 의 Examples(Accept, Previews, Max size 등)에서 필요한 옵션 조합을 찾습니다.',
    howToUse:
      'useDropzone({ onDrop, accept, maxSize }) 훅이 반환하는 getRootProps()와 getInputProps()를 드롭 영역 div와 hidden input에 스프레드합니다.',
    localFile: 'src/components/DropzonePanel.tsx',
    installCmd: 'npm install react-dropzone',
    snippet: `import { useDropzone } from 'react-dropzone'

const { getRootProps, getInputProps, isDragActive } = useDropzone({
  onDrop: (files) => console.log(files),
  accept: { 'application/json': ['.json'], 'image/*': [] },
})

<div {...getRootProps()}>
  <input {...getInputProps()} />
  {isDragActive ? '여기에 놓으세요' : '파일을 드래그하세요'}
</div>`,
  },
  {
    id: 'echarts',
    name: 'Apache ECharts',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/apache/echarts',
    docsUrl: 'https://echarts.apache.org/examples/en/index.html',
    howToFind:
      'echarts.apache.org/examples 에서 원하는 차트(Line, Bar, Radar, Pie, Heatmap 등)를 클릭해 우측 코드의 option 객체를 확인합니다.',
    howToUse:
      'DOM ref에 echarts.init(ref.current)로 인스턴스를 만들고 chart.setOption(option)을 호출합니다. ResizeObserver를 붙이면 반응형으로 리사이즈됩니다.',
    localFile: 'src/components/EChartsPanel.tsx',
    installCmd: 'npm install echarts',
    snippet: `import * as echarts from 'echarts'

const chart = echarts.init(containerRef.current)
chart.setOption({
  xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
  yAxis: { type: 'value' },
  series: [{ type: 'line', smooth: true, data: [78, 84, 91] }],
})`,
  },
  {
    id: 'animejs',
    name: 'Anime.js v5',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/juliangarnier/anime',
    docsUrl: 'https://animejs.com/documentation/',
    howToFind:
      'animejs.com/documentation 에서 Stagger, Timeline, SVG Path, Draggable 예제를 참고합니다.',
    howToUse:
      'v5에서는 animate(), createTimeline(), stagger()를 import해 DOM 셀렉터나 ref에 직접 적용합니다. 그리드/SVG 모션에 특히 강합니다.',
    localFile: 'src/components/AnimeLabPanel.tsx',
    installCmd: 'npm install animejs',
    snippet: `import { animate, stagger } from 'animejs'

animate('.kinetic-cell', {
  scale: [{ to: 0.4, duration: 200 }, { to: 1, duration: 400 }],
  rotate: 90,
  delay: stagger(35, { grid: [6, 6], from: 'center' }),
})`,
  },
  {
    id: 'cmdk',
    name: 'cmdk',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/pacocoursey/cmdk',
    docsUrl: 'https://cmdk.paco.me/',
    howToFind:
      'cmdk.paco.me 에서 중첩 메뉴, 비동기 검색, 테마 예제를 확인합니다.',
    howToUse:
      'Command, Command.Input, Command.List, Command.Group, Command.Item을 조합하고 window keydown 리스너로 Cmd+K / Ctrl+K 단축키를 연결합니다.',
    localFile: 'src/components/CommandPalette.tsx',
    installCmd: 'npm install cmdk',
    snippet: `import { Command } from 'cmdk'

<Command>
  <Command.Input placeholder="명령어 검색..." />
  <Command.List>
    <Command.Group heading="테마">
      <Command.Item onSelect={() => setTheme('aurora')}>Aurora</Command.Item>
    </Command.Group>
  </Command.List>
</Command>`,
  },
  {
    id: 'themeswitcher',
    name: 'react-css-theme-switcher',
    badge: 'npm 패키지',
    repoUrl: 'https://github.com/JoseRFelix/react-css-theme-switcher',
    docsUrl: 'https://github.com/JoseRFelix/react-css-theme-switcher#readme',
    howToFind:
      'GitHub README에서 themeMap 설정과 useThemeSwitcher() 훅 API를 확인합니다.',
    howToUse:
      'public/themes/*.css 파일마다 :root CSS 변수를 정의하고, 앱 루트를 ThemeSwitcherProvider로 감싼 뒤 switcher({ theme })로 런타임에 CSS를 교체합니다.',
    localFile: 'src/main.tsx / public/themes/*.css',
    installCmd: 'npm install react-css-theme-switcher --legacy-peer-deps',
    snippet: `import { useThemeSwitcher } from 'react-css-theme-switcher'

const { switcher, currentTheme } = useThemeSwitcher()
<button onClick={() => switcher({ theme: 'aurora' })}>
  현재: {currentTheme}
</button>`,
  },
]

export function UsageGuidePanel() {
  const [selectedId, setSelectedId] = useState(LIBRARY_GUIDES[0].id)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const activeGuide =
    LIBRARY_GUIDES.find((g) => g.id === selectedId) ?? LIBRARY_GUIDES[0]

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1600)
    } catch {
      // Clipboard API might be unavailable in restricted contexts
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider opacity-70">
            <BookOpen className="h-3.5 w-3.5" />
            Usage Guide &amp; Source Recipes
          </div>
          <h3 className="mt-0.5 text-base font-semibold">
            원하는 소스 찾아서 바로 적용하는 방법 (8종 가이드)
          </h3>
        </div>
        <span
          className="rounded-full border px-2.5 py-0.5 text-[11px] opacity-75"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          패키지 7종 설치 완료 · Magic UI는 코드 복붙/CLI 방식
        </span>
      </div>

      <Tabs.Root value={selectedId} onValueChange={setSelectedId}>
        <Tabs.List className="flex flex-wrap gap-1.5">
          {LIBRARY_GUIDES.map((guide) => (
            <Tabs.Trigger
              key={guide.id}
              value={guide.id}
              className="cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition-all data-[state=active]:border-indigo-500 data-[state=active]:bg-indigo-500 data-[state=active]:text-white"
              style={{
                backgroundColor:
                  selectedId === guide.id ? undefined : 'var(--bg-elevated)',
                borderColor:
                  selectedId === guide.id ? undefined : 'var(--border-subtle)',
              }}
            >
              {guide.name}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <motion.div
          key={activeGuide.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <div
            className="flex flex-col justify-between gap-3 rounded-2xl border p-4 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">{activeGuide.name}</span>
                <span
                  className="rounded-md border px-2 py-0.5 text-[11px] font-medium"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {activeGuide.badge}
                </span>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
                  1. 어디서 소스를 찾나요?
                </div>
                <p className="mt-1 text-xs leading-relaxed opacity-85">
                  {activeGuide.howToFind}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
                  2. 어떻게 적용하나요?
                </div>
                <p className="mt-1 text-xs leading-relaxed opacity-85">
                  {activeGuide.howToUse}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-60">
                  3. 현재 프로젝트 연결 파일
                </div>
                <code
                  className="mt-1 block rounded-lg border px-2.5 py-1.5 text-[11px]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {activeGuide.localFile}
                </code>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={activeGuide.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium hover:opacity-85"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                공식 문서/예제
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={activeGuide.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium hover:opacity-85"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                GitHub 저장소
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-7">
            <LibraryPreviewCard id={activeGuide.id} />

            <div
              className="rounded-2xl border p-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider opacity-65">
                <span>설치 / 추가 명령어</span>
                <button
                  type="button"
                  onClick={() => copyText(activeGuide.installCmd, 'cmd')}
                  className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 hover:bg-white/10"
                >
                  {copiedKey === 'cmd' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      복사
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-2.5 text-xs text-slate-100">
                <code>{activeGuide.installCmd}</code>
              </pre>
            </div>

            <div
              className="flex-1 rounded-2xl border p-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider opacity-65">
                <span>기본 사용 코드 스니펫</span>
                <button
                  type="button"
                  onClick={() => copyText(activeGuide.snippet, 'snippet')}
                  className="inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 hover:bg-white/10"
                >
                  {copiedKey === 'snippet' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      복사
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs leading-relaxed text-slate-100">
                <code>{activeGuide.snippet}</code>
              </pre>
            </div>
          </div>
        </motion.div>
      </Tabs.Root>
    </div>
  )
}
