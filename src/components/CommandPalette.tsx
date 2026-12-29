import { Command } from 'cmdk'
import { BarChart3, Palette, Search, Sparkles, Terminal } from 'lucide-react'
import { useEffect } from 'react'
import type { ChartMode } from './EChartsPanel'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectTheme: (theme: string) => void
  onSelectChartMode: (mode: ChartMode) => void
  onOpenStackDialog: () => void
  onToggleAnimations: () => void
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectTheme,
  onSelectChartMode,
  onOpenStackDialog,
  onToggleAnimations,
}: CommandPaletteProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      } else if (e.key === 'Escape' && open) {
        e.preventDefault()
        onOpenChange(false)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [open, onOpenChange])

  if (!open) return null

  const runAndClose = (fn: () => void) => {
    fn()
    onOpenChange(false)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-24 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Global Command Menu">
          <div
            className="flex items-center gap-2 border-b px-4 py-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Search className="h-4 w-4 opacity-60" />
            <Command.Input
              autoFocus
              placeholder="명령어 검색 (테마 전환, 차트 변경, 스택 정보...)"
              className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer rounded border px-1.5 py-0.5 text-[10px] opacity-60 hover:opacity-100"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-72 overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-6 text-center text-xs opacity-60">
              일치하는 명령어가 없습니다.
            </Command.Empty>

            <Command.Group heading="Dynamic Themes (react-css-theme-switcher)" className="px-2 py-1 text-[11px] font-semibold opacity-60">
              {(['obsidian', 'aurora', 'paper'] as const).map((theme) => (
                <Command.Item
                  key={theme}
                  onSelect={() => runAndClose(() => onSelectTheme(theme))}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-indigo-500/20"
                >
                  <Palette className="h-4 w-4" />
                  <span>테마 전환: {theme}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Apache ECharts Mode" className="mt-2 px-2 py-1 text-[11px] font-semibold opacity-60">
              {(['area', 'bar', 'radar'] as const).map((mode) => (
                <Command.Item
                  key={mode}
                  onSelect={() => runAndClose(() => onSelectChartMode(mode))}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-indigo-500/20"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>차트 모드: {mode.toUpperCase()}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Workspace Actions" className="mt-2 px-2 py-1 text-[11px] font-semibold opacity-60">
              <Command.Item
                onSelect={() => runAndClose(onToggleAnimations)}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-indigo-500/20"
              >
                <Sparkles className="h-4 w-4" />
                <span>모션 / 그리드 효과 토글</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(onOpenStackDialog)}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm aria-selected:bg-indigo-500/20"
              >
                <Terminal className="h-4 w-4" />
                <span>8개 오픈소스 스택 상세 보기 (Radix Dialog)</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  )
}
