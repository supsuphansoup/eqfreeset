'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useTestStore, EQBand, TestResult } from '@/lib/audio-store'
import { combineEQ, EQ_Q, getPreampDb } from '@/lib/eq-processing'
import { decodeSharedEQ, encodeSharedEQ, validBands } from '@/lib/result-share'
import { experienceCopy } from '@/lib/experience-copy'
import { track } from '@/lib/analytics'
import { useLanguage } from '@/lib/language-context'
import { findDeviceById } from '@/lib/device-db'
import { findFeaturedIdByDeviceName, getDeviceLinkText } from '@/lib/device-guides'
import { Download, Share2, RotateCcw, Home, Loader2 } from 'lucide-react'

interface EQResult {
  axis: string
  preference: 'A' | 'B' | 'similar'
  description: string
}

interface OptimalEQ {
  device: string
  bands: EQBand[]
}

const defaultEqBands: EQBand[] = [
  { frequency: 32, gain: 0, type: 'lowshelf' },
  { frequency: 64, gain: 0, type: 'peaking' },
  { frequency: 125, gain: 0, type: 'peaking' },
  { frequency: 250, gain: 0, type: 'peaking' },
  { frequency: 500, gain: 0, type: 'peaking' },
  { frequency: 1000, gain: 0, type: 'peaking' },
  { frequency: 2000, gain: 0, type: 'peaking' },
  { frequency: 4000, gain: 0, type: 'peaking' },
  { frequency: 8000, gain: 0, type: 'peaking' },
  { frequency: 16000, gain: 0, type: 'highshelf' }
]

function buildResults(
  device: { name: string; baseEQ: EQBand[] } | null,
  personalizationDelta: EQBand[] | undefined,
  axisDesc: Record<string, { B: string; A: string; similar: string }>,
  finalEQ?: EQBand[]
) {
  if (finalEQ !== undefined && !validBands(finalEQ)) throw new Error('Invalid saved EQ snapshot')
  const THRESHOLD = 1.5
  const deltaByAxis: Record<string, number> = {
    bass:       personalizationDelta ? ((personalizationDelta[0]?.gain ?? 0) + (personalizationDelta[1]?.gain ?? 0)) / 2 : 0,
    warmth:     personalizationDelta ? ((personalizationDelta[2]?.gain ?? 0) + (personalizationDelta[3]?.gain ?? 0)) / 2 : 0,
    vocal:      personalizationDelta ? ((personalizationDelta[4]?.gain ?? 0) + (personalizationDelta[5]?.gain ?? 0)) / 2 : 0,
    brightness: personalizationDelta ? ((personalizationDelta[6]?.gain ?? 0) + (personalizationDelta[7]?.gain ?? 0) + (personalizationDelta[8]?.gain ?? 0) + (personalizationDelta[9]?.gain ?? 0)) / 4 : 0,
  }

  const results: EQResult[] = ['bass', 'warmth', 'vocal', 'brightness'].map(axis => {
    const gain = deltaByAxis[axis] ?? 0
    let preference: 'A' | 'B' | 'similar' = 'similar'
    if (gain > THRESHOLD) preference = 'B'
    else if (gain < -THRESHOLD) preference = 'A'
    return { axis, preference, description: axisDesc[axis]?.[preference] ?? '' }
  })

  const baseBands = device?.baseEQ ?? defaultEqBands
  const bands = finalEQ ?? combineEQ(baseBands, personalizationDelta ?? [])

  return { results, optimalEQ: { device: device?.name ?? 'Unknown Device', bands } as OptimalEQ }
}

function ResultPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t, lang } = useLanguage()
  const c = experienceCopy[lang]
  const r = t.result
  const [eqResults, setEqResults] = useState<EQResult[]>([])
  const [optimalEQ, setOptimalEQ] = useState<OptimalEQ | null>(null)
  // 인기 기기라면 기기별 EQ 페이지로 이어서 볼 수 있게 한다
  const featuredDeviceId = optimalEQ ? findFeaturedIdByDeviceName(optimalEQ.device) : null
  const [isCapturing, setIsCapturing] = useState(false)
  const captureRef = useRef<HTMLDivElement>(null)
  const { selectedDevice, isTestComplete, resetTest, testResult, resultPersisted, retrySaveResult } = useTestStore()

  const [displayedResult, setDisplayedResult] = useState<TestResult | null>(null)
  const [isShared, setIsShared] = useState(false)
  const [isRestored, setIsRestored] = useState(false)
  const [shareFeedback, setShareFeedback] = useState<string | null>(null)

  useEffect(() => {
    // Rehydrate result data from URL and browser storage after static export.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEqResults([])
    setOptimalEQ(null)
    setDisplayedResult(null)
    setIsShared(false)
    setIsRestored(true)
    const sharedValue = new URLSearchParams(window.location.hash.slice(1)).get('eq')
    if (sharedValue !== null) {
      const shared = decodeSharedEQ(sharedValue)
      if (shared) {
        const { results } = buildResults(null, shared.delta, r.axis)
        setEqResults(results)
        setOptimalEQ({ device: shared.device, bands: shared.bands })
        setIsShared(true)
      }
      return
    }
    const id = searchParams.get('id')

    // The current confirmed result remains usable when browser storage is full.
    // An explicit ID still has to match exactly.
    if (isTestComplete && selectedDevice && testResult && (!id || id === testResult.id)) {
      try {
        sessionStorage.setItem('eq_last_result', JSON.stringify({ device: selectedDevice, testResult }))
      } catch {}
      const { results, optimalEQ } = buildResults(selectedDevice, testResult.personalizationDelta, r.axis, testResult.finalEQ)
      setEqResults(results)
      setOptimalEQ(optimalEQ)
      setDisplayedResult(testResult)
      return
    }

    // 1) 만약 URL에 id 파라미터가 있다면 localStorage에서 로드 시도
    if (id) {
      try {
        const stored = localStorage.getItem('eqfreeset.results')
        const parsed = stored ? JSON.parse(stored) : []
        const results = Array.isArray(parsed) ? parsed : []
        const found = results.find((item: any) => item && typeof item === 'object' && item.id === id)
        if (found) {
          const device = findDeviceById(found.deviceId) || {
            id: found.deviceId,
            brand: 'Unknown',
            name: found.deviceName || 'Unknown Device',
            alias: [],
            baseEQ: defaultEqBands.map(b => ({ ...b })),
            version: '1.0.0'
          }
          const { results: viewResults, optimalEQ: viewOptimal } = buildResults(device, found.personalizationDelta, r.axis, found.finalEQ)
          setEqResults(viewResults)
          setOptimalEQ(viewOptimal)
          setDisplayedResult(found)
          return
        }
      } catch (e) {
        console.error('Failed to restore result from localStorage:', e)
      }
      // An explicit missing ID must never fall back to somebody else's latest result.
      return
    }

    // 3) Zustand 미완료 → sessionStorage 복구 시도
    try {
      const cached = sessionStorage.getItem('eq_last_result')
      if (cached) {
        const { device, testResult: cachedResult } = JSON.parse(cached)
        if (device && cachedResult) {
          const { results, optimalEQ } = buildResults(device, cachedResult.personalizationDelta, r.axis, cachedResult.finalEQ)
          setEqResults(results)
          setOptimalEQ(optimalEQ)
          setDisplayedResult(cachedResult)
          return
        }
      }
    } catch {}

    // 4) 최신 결과 자동 로드 (localStorage의 최신값)
    try {
      const stored = localStorage.getItem('eqfreeset.results')
      const parsed = stored ? JSON.parse(stored) : []
      const results = Array.isArray(parsed) ? parsed : []
      if (results.length > 0) {
        const latest = results[0]
        const device = findDeviceById(latest.deviceId) || {
          id: latest.deviceId,
          brand: 'Unknown',
          name: latest.deviceName || 'Unknown Device',
          alias: [],
          baseEQ: defaultEqBands.map(b => ({ ...b })),
          version: '1.0.0'
        }
        const { results: viewResults, optimalEQ: viewOptimal } = buildResults(device, latest.personalizationDelta, r.axis, latest.finalEQ)
        setEqResults(viewResults)
        setOptimalEQ(viewOptimal)
        setDisplayedResult(latest)
      }
    } catch (e) {
      console.error('Failed to load latest result from localStorage:', e)
    }
  }, [searchParams, isTestComplete, selectedDevice, testResult, r.axis])

  const getInsightMessage = (results: EQResult[]) => {
    const strong = results.filter(res => res.preference !== 'similar')
    if (strong.length === 0) return r.insightFlat
    return `${r.insightPrefix}${strong.map(res => res.description).join(', ')}${r.insightSuffix}`
  }

  // 한 음역씩 비교하던 과거 기록은 음역별로, 전체 곡선을 비교한 기록은 한꺼번에 판단한다
  const axisUndetermined = (axis: string) => displayedResult?.schemaVersion === 2 &&
    !displayedResult.responses.some(response => (response.aCurve || response.axis === axis) && response.choice !== 'unsure')

  const handleDownloadEQ = () => {
    if (!optimalEQ) return
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({
      schemaVersion: 1, device: optimalEQ.device, preampDb: getPreampDb(optimalEQ.bands),
      referenceSampleRate: 48000, bands: optimalEQ.bands.map(band => ({ ...band, ...(band.type === 'peaking' ? { Q: EQ_Q } : { S: 1 }) })),
    }, null, 2))
    const a = document.createElement('a')
    a.setAttribute('href', dataUri)
    a.setAttribute('download', `${optimalEQ.device}_eq_profile.json`)
    track('eq_download')
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleShare = async () => {
    if (!captureRef.current || isCapturing) return
    setIsCapturing(true)
    track('result_share')
    try {
      const html2canvas = (await import('html2canvas')).default
      const isDark = document.documentElement.classList.contains('dark')
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: isDark ? '#111b22' : '#f5f8fa',
        scale: 2,
        useCORS: true,
        logging: false,
      })
      const blob: Blob = await new Promise((resolve, reject) =>
        canvas.toBlob((b) => {
          if (b) resolve(b)
          else reject(new Error('canvas.toBlob returned null'))
        }, 'image/png')
      )
      const filename = `${optimalEQ?.device ?? 'eq'}_result.png`

      if (!optimalEQ) return
      const delta = displayedResult?.personalizationDelta ?? defaultEqBands
      const existingShare = decodeSharedEQ(new URLSearchParams(window.location.hash.slice(1)).get('eq') ?? '')
      const payload = encodeSharedEQ({ v: 1, device: optimalEQ.device, bands: optimalEQ.bands, delta: existingShare?.delta ?? delta })
      const shareUrl = `${window.location.origin}/result/#eq=${payload}`
      const shareTextContent = `${optimalEQ?.device ?? '기기'}${r.shareText.replace('{url}', shareUrl)}`

      // Web Share API with files (mobile)
      if (
        navigator.canShare &&
        navigator.canShare({ files: [new File([blob], filename, { type: 'image/png' })] })
      ) {
        await navigator.share({
          title: r.shareTitle,
          text: shareTextContent,
          files: [new File([blob], filename, { type: 'image/png' })],
        })
      } else {
        // Fallback: download image + copy link to clipboard
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = filename
        a.click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)

        // Clipboard copy
        try {
          await navigator.clipboard.writeText(shareUrl)
          setShareFeedback(c.copied)
        } catch {
          setShareFeedback(c.imageSaved)
        }
        setTimeout(() => setShareFeedback(null), 3000)
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setShareFeedback(c.shareError)
    } finally {
      setIsCapturing(false)
    }
  }

  const handleRetest = () => {
    resetTest()
    router.push('/test')
  }

  if (!isRestored) return <div className="page-shell items-center justify-center" role="status"><Loader2 className="h-6 w-6 animate-spin text-primary" aria-label={t.genre.downloading} /></div>

  /* ─── No result state (Zustand 미완료 + sessionStorage 복구도 없음) ─── */
  if (!displayedResult && !optimalEQ) return (
    <div className="page-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <button onClick={() => router.push('/')} className="text-muted-foreground hover:text-foreground transition-colors">
            <Home className="w-4 h-4" />
            <span className="sr-only">{t.common.home}</span>
          </button>
          <h2 className="text-sm font-semibold text-foreground absolute left-1/2 -translate-x-1/2">{r.pageTitle}</h2>
          <div className="w-6" />
        </div>
      </header>
      <main className="container mx-auto px-4 max-w-lg py-20 flex-1 flex flex-col items-center justify-center text-center">
        <h1 className="text-xl font-bold mb-2">{r.noResult}</h1>
        <p className="text-sm text-muted-foreground mb-6">{searchParams.has('id') || (typeof window !== 'undefined' && window.location.hash) ? c.invalidShare : r.noResultDesc}</p>
        <Button onClick={() => { resetTest(); router.push('/test') }} className="btn-primary">
          {r.goToTest}
        </Button>
      </main>
    </div>
  )

  return (
    <div className="page-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <button onClick={() => router.push('/')} className="text-muted-foreground hover:text-foreground transition-colors">
            <Home className="w-4 h-4" />
            <span className="sr-only">{t.common.home}</span>
          </button>
          <h2 className="text-sm font-semibold text-foreground absolute left-1/2 -translate-x-1/2">{r.finalTitle}</h2>
          <div className="w-6" />
        </div>
      </header>

      <main className="result-content fade-up flex-1 pb-20" ref={captureRef}>
        {/* Completion Header */}
        <div className="mb-8">
          <p className="badge-blue mb-4">{isShared ? c.shared : r.complete}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">
            {optimalEQ?.device ?? ''}{r.optimizedFor}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {getInsightMessage(eqResults)}
          </p>
          {/* 라운드 수 + 조기종료 배지 */}
          <div className="flex items-center gap-2 flex-wrap">
            {displayedResult?.completedRounds != null && (
              <Badge variant="secondary" className="text-xs">
                {displayedResult.completedRounds}/{displayedResult.roundBudget ?? 16} {r.rounds}
              </Badge>
            )}
            {displayedResult?.earlyStop && (
              <Badge className="text-xs bg-emerald-500/20 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20">
                ⚡ {r.earlyStop}
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mt-4">{c.resultNote}</p>
          {resultPersisted === false && displayedResult?.id === testResult?.id && <div className="surface p-4 mt-4" role="alert">
            <p className="text-sm leading-relaxed">{c.saveFailed}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Button variant="outline" onClick={handleDownloadEQ}>{r.download}</Button>
              <Button onClick={retrySaveResult}>{c.retrySave}</Button>
            </div>
          </div>}
          {displayedResult?.finalReview?.choice === 'base' && <p className="info-box text-xs mt-3">{c.baseChosen}</p>}
          {displayedResult?.finalReview?.choice === 'unsure' && <p className="info-box text-xs mt-3">{c.reviewUnsure}</p>}
          {displayedResult?.responses?.some(response => response.choice === 'unsure') && <p className="text-xs text-muted-foreground leading-relaxed mt-3" role="status">{c.uncertainResult}</p>}
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* Analysis */}
        <div className="mb-8">
          <p className="label-xs mb-4">{r.analysisTitle}</p>
          <div className="space-y-5">
            {eqResults.map((result) => (
              <div key={result.axis}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {t.test.axis[result.axis as keyof typeof t.test.axis]?.title ?? result.axis}
                  </span>
                  <Badge
                    variant={result.preference === 'similar' ? 'secondary' : 'default'}
                    className="text-xs"
                  >
                    {axisUndetermined(result.axis) ? c.notEnough : result.preference === 'B' ? r.boosted : result.preference === 'A' ? r.reduced : r.balanced}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{axisUndetermined(result.axis) ? c.untestedAxis : result.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8" />

        {/* EQ Graph */}
        {optimalEQ && (
          <div className="mb-8">
            <p className="label-xs mb-4">{r.eqTitle}</p>

            {/* Bar chart */}
            <div className="surface p-5 mb-4" role="img" aria-label={`${r.eqTitle}: ${optimalEQ.bands.map(b => `${b.frequency}Hz ${b.gain.toFixed(1)}dB`).join(', ')}`}>
              <div className="w-full h-48 relative">
                {/* 0dB line */}
                <div className="absolute left-0 right-0 top-1/2 h-px bg-border z-10" />
                <span className="absolute right-0 top-1/2 -translate-y-4 text-[10px] text-muted-foreground z-10 select-none">0dB</span>
                <div className="flex h-full px-1 gap-2">
                  {optimalEQ.bands.map((band, i) => {
                    const g = Math.max(-10, Math.min(10, band.gain))
                    const pct = Math.abs(g) / 10 * 50
                    const pos = g >= 0
                    return (
                      <div key={band.frequency} className="flex-1 relative flex flex-col h-full">
                        <div className="flex-1 relative">
                          {pos && (
                            <div
                              className="eq-bar-boost bar-grow-up absolute bottom-0 left-0 right-0"
                              style={{ height: `${pct * 2}%`, animationDelay: `${i * 45}ms` }}
                            />
                          )}
                        </div>
                        <div className="flex-1 relative">
                          {!pos && (
                            <div
                              className="eq-bar-cut bar-grow-down absolute top-0 left-0 right-0"
                              style={{ height: `${pct * 2}%`, animationDelay: `${i * 45}ms` }}
                            />
                          )}
                        </div>
                        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground leading-none whitespace-nowrap">
                          {band.frequency >= 1000 ? `${band.frequency / 1000}k` : band.frequency}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Band values */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-x-2 gap-y-4 mb-6 mt-8">
              {optimalEQ.bands.map((band) => {
                const g = parseFloat(band.gain.toFixed(1))
                return (
                  <div key={band.frequency} className="text-center">
                    <div className="text-[10px] text-muted-foreground mb-0.5">
                      {band.frequency >= 1000 ? `${band.frequency / 1000}k` : band.frequency}Hz
                    </div>
                    <div className={`text-sm font-semibold tabular-nums ${g > 0 ? 'text-primary' : g < 0 ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {g > 0 ? '+' : ''}{g}<span className="text-xs font-normal">dB</span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="info-box mb-6 flex items-start justify-between gap-4"><div><p className="text-sm font-medium text-foreground">{c.preamp}</p><p className="text-xs leading-relaxed mt-1">{c.preampNote}</p></div><span className="text-lg font-semibold text-primary whitespace-nowrap tabular-nums">{getPreampDb(optimalEQ.bands).toFixed(1)} dB</span></div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Button onClick={handleDownloadEQ} className="w-full h-12 text-sm">
                  <Download className="h-4 w-4 mr-2" />{r.download}
                </Button>
                <p className="text-xs text-muted-foreground text-center leading-relaxed">{r.downloadTip}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <Button variant="outline" onClick={handleShare} disabled={isCapturing} className="w-full h-12 text-sm border-border hover:border-primary/40">
                  {isCapturing
                    ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    : <Share2 className="h-4 w-4 mr-2" />
                  }
                  {isCapturing ? '...' : r.share}
                </Button>
                <p className="text-xs text-muted-foreground text-center leading-relaxed">{r.shareTip}</p>
              </div>
            </div>
            {shareFeedback && (
              <p key={shareFeedback} role="status" className="text-xs text-primary text-center mt-3 font-medium fade-up">
                {shareFeedback}
              </p>
            )}
          </div>
        )}

        <section className="preparation-panel !block mb-8"><h2 className="font-semibold text-lg">{c.apply}</h2><p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-3">{c.applyDesc}</p><div className="flex flex-wrap gap-x-5"><Link href="/guide/apply-eq" className="text-sm text-primary inline-block py-2 font-medium">{c.applyGuide}</Link>{featuredDeviceId && <Link href={`/eq/${featuredDeviceId}`} className="text-sm text-primary inline-block py-2 font-medium">{getDeviceLinkText(featuredDeviceId, lang)}</Link>}</div></section>

        {/* Divider */}
        <div className="border-t border-border mb-6" />

        {/* Retest */}
        <div className="text-center">
          <button
            onClick={handleRetest}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />{r.retest}
          </button>
          <p className="text-xs text-muted-foreground mt-2">{r.retestDesc}</p>
        </div>
      </main>
    </div>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="page-shell items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <ResultPageContent />
    </Suspense>
  )
}
