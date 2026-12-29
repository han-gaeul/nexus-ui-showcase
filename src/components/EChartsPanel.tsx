import * as Tabs from '@radix-ui/react-tabs'
import * as echarts from 'echarts'
import { BarChart3 } from 'lucide-react'
import { useEffect, useRef } from 'react'

export type ChartMode =
  | 'area'
  | 'bar'
  | 'radar'
  | 'pie'
  | 'heatmap'
  | 'gauge'
  | 'scatter'
  | 'candlestick'
  | 'treemap'
  | 'sankey'
  | 'funnel'
  | 'graph'

export interface ChartSeriesPoint {
  label: string
  value: number
  secondary: number
}

interface EChartsPanelProps {
  mode: ChartMode
  onModeChange: (mode: ChartMode) => void
  data: ChartSeriesPoint[]
  themeKey: string
}

const CHART_MODES: ChartMode[] = [
  'area',
  'bar',
  'radar',
  'pie',
  'heatmap',
  'gauge',
  'scatter',
  'candlestick',
  'treemap',
  'sankey',
  'funnel',
  'graph',
]

export function EChartsPanel({
  mode,
  onModeChange,
  data,
  themeKey,
}: EChartsPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const chartRef = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!containerRef.current) return
    const chart = echarts.init(containerRef.current)
    chartRef.current = chart

    const observer = new ResizeObserver(() => {
      chart.resize()
    })
    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
      chart.dispose()
      chartRef.current = null
    }
  }, [])

  useEffect(() => {
    const chart = chartRef.current
    if (!chart) return

    const styles = getComputedStyle(document.documentElement)
    const textMuted = styles.getPropertyValue('--text-muted').trim() || '#475569'
    const textPrimary = styles.getPropertyValue('--text-primary').trim() || '#0f172a'
    const accent = styles.getPropertyValue('--accent-primary').trim() || '#4f46e5'
    const secondary = styles.getPropertyValue('--accent-secondary').trim() || '#0284c7'
    const border = styles.getPropertyValue('--border-subtle').trim() || 'rgba(15,23,42,0.12)'

    const labels = data.map((d) => d.label)
    const primaryVals = data.map((d) => d.value)
    const secondaryVals = data.map((d) => d.secondary)
    const avgScore = Math.round(
      primaryVals.reduce((acc, n) => acc + n, 0) / Math.max(primaryVals.length, 1),
    )

    let option: echarts.EChartsOption

    if (mode === 'radar') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, textStyle: { color: textMuted, fontSize: 11 } },
        radar: {
          indicator: labels.map((name) => ({ name, max: 100 })),
          axisName: { color: textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: border } },
          splitArea: { show: false },
        },
        series: [
          {
            type: 'radar',
            data: [
              {
                value: primaryVals,
                name: 'Performance',
                areaStyle: { color: accent, opacity: 0.25 },
                lineStyle: { color: accent, width: 2 },
                itemStyle: { color: accent },
              },
              {
                value: secondaryVals,
                name: 'Fluidity',
                areaStyle: { color: secondary, opacity: 0.2 },
                lineStyle: { color: secondary, width: 2 },
                itemStyle: { color: secondary },
              },
            ],
          },
        ],
      }
    } else if (mode === 'pie') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, textStyle: { color: textMuted, fontSize: 11 } },
        series: [
          {
            name: 'Performance Share',
            type: 'pie',
            radius: ['42%', '72%'],
            center: ['50%', '45%'],
            itemStyle: { borderRadius: 8, borderWidth: 2, borderColor: 'transparent' },
            label: { color: textPrimary, fontSize: 11 },
            data: data.map((d) => ({ name: d.label, value: d.value })),
          },
        ],
      }
    } else if (mode === 'heatmap') {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
      const slots = ['09h', '12h', '15h', '18h', '21h']
      const heatData = days.flatMap((_, x) =>
        slots.map((_, y) => [x, y, Math.round(35 + ((x * 17 + y * 23) % 65))]),
      )
      option = {
        backgroundColor: 'transparent',
        tooltip: { position: 'top' },
        grid: { top: 18, right: 20, bottom: 48, left: 42 },
        xAxis: {
          type: 'category',
          data: days,
          axisLabel: { color: textMuted, fontSize: 11 },
          axisLine: { lineStyle: { color: border } },
        },
        yAxis: {
          type: 'category',
          data: slots,
          axisLabel: { color: textMuted, fontSize: 11 },
          axisLine: { lineStyle: { color: border } },
        },
        visualMap: {
          min: 20,
          max: 100,
          orient: 'horizontal',
          left: 'center',
          bottom: 0,
          inRange: { color: ['#e0e7ff', secondary, accent] },
          textStyle: { color: textMuted, fontSize: 10 },
        },
        series: [{ type: 'heatmap', data: heatData, label: { show: true, fontSize: 10 } }],
      }
    } else if (mode === 'gauge') {
      option = {
        backgroundColor: 'transparent',
        series: [
          {
            type: 'gauge',
            startAngle: 200,
            endAngle: -20,
            min: 0,
            max: 100,
            progress: { show: true, width: 14, itemStyle: { color: accent } },
            axisLine: { lineStyle: { width: 14, color: [[1, border]] } },
            axisTick: { show: false },
            splitLine: { length: 8, lineStyle: { width: 2, color: textMuted } },
            axisLabel: { distance: 18, color: textMuted, fontSize: 10 },
            pointer: { itemStyle: { color: secondary } },
            detail: {
              valueAnimation: true,
              formatter: '{value}%',
              color: textPrimary,
              fontSize: 24,
              offsetCenter: [0, '35%'],
            },
            data: [{ value: avgScore, name: 'Avg UI Score' }],
            title: { color: textMuted, fontSize: 12, offsetCenter: [0, '60%'] },
          },
        ],
      }
    } else if (mode === 'scatter') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        grid: { top: 24, right: 20, bottom: 28, left: 38 },
        xAxis: {
          type: 'value',
          min: 50,
          max: 100,
          axisLabel: { color: textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: border, type: 'dashed' } },
        },
        yAxis: {
          type: 'value',
          min: 50,
          max: 100,
          axisLabel: { color: textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: border, type: 'dashed' } },
        },
        series: [
          {
            type: 'scatter',
            symbolSize: (val: number[]) => Math.max(14, val[1] / 3),
            itemStyle: { color: accent, opacity: 0.85 },
            data: data.map((d) => [d.value, d.secondary, d.label]),
          },
        ],
      }
    } else if (mode === 'candlestick') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'axis' },
        grid: { top: 20, right: 16, bottom: 28, left: 40 },
        xAxis: {
          data: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6'],
          axisLabel: { color: textMuted, fontSize: 11 },
          axisLine: { lineStyle: { color: border } },
        },
        yAxis: {
          scale: true,
          axisLabel: { color: textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: border, type: 'dashed' } },
        },
        series: [
          {
            type: 'candlestick',
            data: [
              [72, 81, 68, 84],
              [81, 77, 74, 86],
              [77, 89, 75, 92],
              [89, 85, 82, 93],
              [85, 95, 84, 98],
              [95, 92, 88, 99],
            ],
            itemStyle: {
              color: '#10b981',
              color0: '#f43f5e',
              borderColor: '#10b981',
              borderColor0: '#f43f5e',
            },
          },
        ],
      }
    } else if (mode === 'treemap') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'treemap',
            roam: false,
            label: { show: true, formatter: '{b}\n{c}' },
            itemStyle: { borderColor: 'transparent', borderWidth: 2, borderRadius: 6 },
            data: data.map((d) => ({ name: d.label, value: d.value })),
          },
        ],
      }
    } else if (mode === 'sankey') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'sankey',
            emphasis: { focus: 'adjacency' },
            label: { color: textPrimary, fontSize: 11 },
            lineStyle: { color: 'gradient', curveness: 0.5 },
            data: [
              { name: 'Visitors' },
              { name: 'Landing' },
              { name: 'Docs' },
              { name: 'Signup' },
              { name: 'Active' },
            ],
            links: [
              { source: 'Visitors', target: 'Landing', value: 70 },
              { source: 'Visitors', target: 'Docs', value: 30 },
              { source: 'Landing', target: 'Signup', value: 45 },
              { source: 'Docs', target: 'Signup', value: 22 },
              { source: 'Signup', target: 'Active', value: 52 },
            ],
          },
        ],
      }
    } else if (mode === 'funnel') {
      option = {
        backgroundColor: 'transparent',
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'funnel',
            left: '12%',
            width: '76%',
            top: 16,
            bottom: 16,
            sort: 'descending',
            label: { show: true, position: 'inside', color: '#fff', fontSize: 11 },
            data: [
              { value: 100, name: 'Impressions (100%)' },
              { value: 76, name: 'Clicks (76%)' },
              { value: 54, name: 'Trial (54%)' },
              { value: 32, name: 'Converted (32%)' },
            ],
          },
        ],
      }
    } else if (mode === 'graph') {
      option = {
        backgroundColor: 'transparent',
        tooltip: {},
        series: [
          {
            type: 'graph',
            layout: 'circular',
            roam: false,
            label: { show: true, position: 'right', color: textPrimary, fontSize: 11 },
            edgeSymbol: ['circle', 'arrow'],
            edgeSymbolSize: [4, 8],
            itemStyle: { color: accent },
            lineStyle: { color: secondary, width: 1.5, curveness: 0.25 },
            data: [
              { name: 'App', symbolSize: 28 },
              { name: 'MagicUI', symbolSize: 22 },
              { name: 'Radix', symbolSize: 22 },
              { name: 'Motion', symbolSize: 22 },
              { name: 'ECharts', symbolSize: 22 },
              { name: 'cmdk', symbolSize: 20 },
            ],
            links: [
              { source: 'App', target: 'MagicUI' },
              { source: 'App', target: 'Radix' },
              { source: 'App', target: 'Motion' },
              { source: 'App', target: 'ECharts' },
              { source: 'App', target: 'cmdk' },
              { source: 'MagicUI', target: 'Motion' },
            ],
          },
        ],
      }
    } else {
      option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(15, 23, 42, 0.92)',
          borderColor: border,
          textStyle: { color: '#f8fafc', fontSize: 12 },
        },
        grid: { top: 24, right: 16, bottom: 28, left: 36 },
        xAxis: {
          type: 'category',
          data: labels,
          axisLine: { lineStyle: { color: border } },
          axisLabel: { color: textMuted, fontSize: 11 },
        },
        yAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: border, type: 'dashed' } },
          axisLabel: { color: textMuted, fontSize: 11 },
        },
        series: [
          {
            name: 'Performance',
            type: mode === 'bar' ? 'bar' : 'line',
            smooth: true,
            data: primaryVals,
            itemStyle: { color: accent, borderRadius: [6, 6, 0, 0] },
            lineStyle: { color: accent, width: 2.5 },
            areaStyle:
              mode === 'area'
                ? {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      { offset: 0, color: `${accent}66` },
                      { offset: 1, color: `${accent}05` },
                    ]),
                  }
                : undefined,
          },
          {
            name: 'Fluidity',
            type: mode === 'bar' ? 'bar' : 'line',
            smooth: true,
            data: secondaryVals,
            itemStyle: { color: secondary, borderRadius: [6, 6, 0, 0] },
            lineStyle: { color: secondary, width: 2 },
          },
        ],
        textStyle: { color: textPrimary },
      }
    }

    chart.setOption(option, true)
  }, [data, mode, themeKey])

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider opacity-70">
            <BarChart3 className="h-3.5 w-3.5" />
            Apache ECharts Suite (12 Modes)
          </div>
          <h3 className="mt-0.5 text-base font-semibold">실시간 데이터 시각화 갤러리</h3>
        </div>

        <Tabs.Root value={mode} onValueChange={(v) => onModeChange(v as ChartMode)}>
          <Tabs.List
            className="inline-flex flex-wrap gap-1 rounded-xl border p-1 text-[11px]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {CHART_MODES.map((tab) => (
              <Tabs.Trigger
                key={tab}
                value={tab}
                className="cursor-pointer rounded-lg px-2 py-1 font-medium capitalize transition-all data-[state=active]:bg-indigo-500 data-[state=active]:text-white"
              >
                {tab}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>
      </div>

      <div ref={containerRef} className="h-72 w-full" />
    </div>
  )
}
