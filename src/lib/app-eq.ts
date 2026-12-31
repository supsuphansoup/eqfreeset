import type { EQBand } from '@/lib/audio-store'
import { filterCoefficients, responseDb } from '@/lib/eq-processing'

/**
 * 제조사 앱 슬라이더에 바로 넣을 값
 * - 10밴드 앱은 밴드 값을 그대로, 밴드가 적은 앱은 보정을 모두 합친 곡선을 슬라이더가 맡는 대역에서 읽어 1 단위로 반올림한다.
 * - 밴드 구성이 확인된 기기만 넣는다. 확인하지 못한 기기는 10밴드 값만 보여준다.
 *   WH-1000XM6 10밴드: What Hi-Fi(2025-05-23) / Sony 5밴드+Clear Bass: Sony 커뮤니티 안내
 *   Momentum 4 5밴드(Low~High, 주파수 비공개): Sennheiser 보도자료(2023-05-09)
 */
type Slider = { label: string; from: number; to: number }
type AppLayout = { app: string; approximate: boolean; sliders: Slider[] }

const at = (label: string, hz: number): Slider => ({ label, from: hz, to: hz })

const SONY_5_BAND: AppLayout = {
  app: 'Sony Sound Connect',
  approximate: false,
  sliders: [
    { label: 'Clear Bass', from: 32, to: 100 },
    at('400', 400), at('1k', 1000), at('2.5k', 2500), at('6.3k', 6300), at('16k', 16000),
  ],
}

const SONY_10_BAND: AppLayout = {
  app: 'Sony Sound Connect',
  approximate: false,
  sliders: [
    at('31', 32), at('63', 64), at('125', 125), at('250', 250), at('500', 500),
    at('1k', 1000), at('2k', 2000), at('4k', 4000), at('8k', 8000), at('16k', 16000),
  ],
}

// 슬라이더 주파수가 공개되지 않아 10밴드를 두 개씩 나눠 맡긴다
const SENNHEISER_5_BAND: AppLayout = {
  app: 'Sennheiser Smart Control',
  approximate: true,
  sliders: [
    { label: 'Low', from: 32, to: 64 }, { label: 'Low-Mid', from: 125, to: 250 }, { label: 'Mid', from: 500, to: 1000 },
    { label: 'High-Mid', from: 2000, to: 4000 }, { label: 'High', from: 8000, to: 16000 },
  ],
}

const APP_LAYOUTS: Record<string, AppLayout> = {
  'sony-wh-1000xm6': SONY_10_BAND,
  'sony-wh-1000xm5': SONY_5_BAND,
  'sennheiser-momentum-4': SENNHEISER_5_BAND,
}

const SAMPLE_RATE = 48000

function averageResponse(bands: EQBand[], from: number, to: number) {
  const coefficients = bands.map((b) => filterCoefficients(b, SAMPLE_RATE))
  const steps = from === to ? 0 : 16
  let sum = 0
  for (let i = 0; i <= steps; i++) {
    const hz = steps ? from * Math.pow(to / from, i / steps) : from
    sum += coefficients.reduce((total, c) => total + responseDb(c, hz, SAMPLE_RATE), 0)
  }
  return sum / (steps + 1)
}

export type AppEq = { app: string; approximate: boolean; sliders: { label: string; gain: number }[] }

export function getAppEq(deviceId: string, bands: EQBand[]): AppEq | null {
  const layout = APP_LAYOUTS[deviceId]
  if (!layout) return null
  const sameGrid = layout.sliders.length === bands.length
  return {
    app: layout.app,
    approximate: layout.approximate,
    sliders: layout.sliders.map(({ label, from, to }, i) => ({
      label,
      // -0을 0으로 바꾼다
      gain: Math.max(-10, Math.min(10, Math.round(sameGrid ? bands[i].gain : averageResponse(bands, from, to)))) || 0,
    })),
  }
}
