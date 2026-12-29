import { FileSpreadsheet, Image as ImageIcon, Trash2, UploadCloud } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import type { ChartSeriesPoint } from './EChartsPanel'
import { ShimmerButton } from './MagicPrimitives'

interface UploadedItem {
  name: string
  size: number
  type: string
  previewUrl?: string
}

interface DropzonePanelProps {
  onImportChartData: (points: ChartSeriesPoint[], sourceName: string) => void
}

export function DropzonePanel({ onImportChartData }: DropzonePanelProps) {
  const [files, setFiles] = useState<UploadedItem[]>([])
  const [statusMsg, setStatusMsg] = useState<string>(
    '이미지, JSON 또는 CSV 파일을 드래그 앤 드롭해 보세요.',
  )

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const nextItems: UploadedItem[] = acceptedFiles.map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type || 'unknown',
        previewUrl: file.type.startsWith('image/')
          ? URL.createObjectURL(file)
          : undefined,
      }))

      setFiles((prev) => [...nextItems, ...prev].slice(0, 5))

      const jsonFile = acceptedFiles.find((f) => f.name.endsWith('.json'))
      if (jsonFile) {
        const reader = new FileReader()
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result))
            if (Array.isArray(parsed) && parsed.length > 0) {
              const mapped: ChartSeriesPoint[] = parsed
                .slice(0, 8)
                .map((row, idx) => ({
                  label: String(row.label ?? row.name ?? `Item ${idx + 1}`),
                  value: Number(row.value ?? row.score ?? 75),
                  secondary: Number(row.secondary ?? row.fluidity ?? 65),
                }))
              onImportChartData(mapped, jsonFile.name)
              setStatusMsg(`${jsonFile.name} 데이터를 ECharts에 반영했습니다!`)
            }
          } catch {
            setStatusMsg('JSON 파싱에 실패했습니다. 배열 형식인지 확인해 주세요.')
          }
        }
        reader.readAsText(jsonFile)
      } else {
        setStatusMsg(`${acceptedFiles.length}개 파일이 업로드되었습니다.`)
      }
    },
    [onImportChartData],
  )

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      multiple: true,
      maxSize: 5 * 1024 * 1024,
      accept: {
        'image/*': [],
        'application/json': ['.json'],
        'text/csv': ['.csv'],
      },
    })

  const loadSampleDataset = () => {
    const sample: ChartSeriesPoint[] = [
      { label: 'MagicUI', value: 96, secondary: 92 },
      { label: 'Radix', value: 94, secondary: 88 },
      { label: 'Motion', value: 98, secondary: 95 },
      { label: 'ECharts', value: 91, secondary: 84 },
      { label: 'Anime.js', value: 93, secondary: 97 },
      { label: 'cmdk', value: 95, secondary: 90 },
    ]
    onImportChartData(sample, 'sample-benchmark.json')
    setStatusMsg('샘플 벤치마크 JSON을 ECharts에 적용했습니다!')
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider opacity-70">
            <UploadCloud className="h-3.5 w-3.5" />
            react-dropzone + Motion
          </div>
          <h3 className="mt-0.5 text-base font-semibold">드래그 앤 드롭 에셋/데이터 로더</h3>
        </div>
        <ShimmerButton onClick={loadSampleDataset} className="px-3 py-1.5 text-xs">
          <FileSpreadsheet className="h-3.5 w-3.5" />
          샘플 JSON 차트 반영
        </ShimmerButton>
      </div>

      <div
        {...getRootProps()}
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-all"
        style={{
          borderColor: isDragActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
          backgroundColor: isDragActive
            ? 'color-mix(in srgb, var(--accent-primary) 12%, transparent)'
            : 'var(--bg-elevated)',
        }}
      >
        <input {...getInputProps()} />
        <UploadCloud className="mb-2 h-7 w-7 opacity-80" />
        <p className="text-sm font-medium">
          {isDragActive
            ? '여기에 파일을 놓으세요'
            : '클릭하거나 파일을 여기로 드래그하세요'}
        </p>
        <p className="mt-1 text-xs opacity-65">{statusMsg}</p>
        {fileRejections.length > 0 && (
          <p className="mt-1.5 text-[11px] font-medium text-rose-500">
            거부됨: {fileRejections[0].file.name} (이미지/JSON/CSV · 최대 5MB 제한)
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {files.map((item) => (
            <motion.div
              key={`${item.name}-${item.size}`}
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5 truncate">
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="h-7 w-7 rounded object-cover"
                  />
                ) : (
                  <ImageIcon className="h-4 w-4 shrink-0 opacity-70" />
                )}
                <span className="truncate font-medium">{item.name}</span>
                <span className="opacity-60">
                  {(item.size / 1024).toFixed(1)} KB
                </span>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.name}`}
                onClick={() =>
                  setFiles((prev) => prev.filter((f) => f.name !== item.name))
                }
                className="cursor-pointer rounded p-1 opacity-60 hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
