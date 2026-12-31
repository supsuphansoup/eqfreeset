import type { EQBand, TestAxis } from './audio-store'
import { AXIS_FREQUENCIES, EQ_FREQUENCIES, clampGain } from './eq-processing'

/*
 * 10밴드 곡선 전체를 A/B 응답으로 추정한다 (ALGORITHM.md 참고).
 * 가능한 곡선을 표본으로 많이 만들어 두고, 고른 소리에 가까운 표본의 가중치를 높인다.
 * 표본은 사용자가 원하는 "최종 EQ"이므로 기기 보정과 취향을 나누지 않는다.
 */
export type CurveAnswer = 'A' | 'B' | 'similar' | 'unsure'
export type Curve = number[]
export interface CurveSearch {
  points: Float64Array   // POINTS × BANDS
  weights: Float64Array
  start: Curve           // 유효한 답이 없을 때 그대로 돌려주는 값
  answers: number
}

const BANDS = EQ_FREQUENCIES.length
const POINTS = 2500
const PAIR_CHOICES = 30
// 들리는 정도의 가정: 양 끝 대역은 이어폰·나이·음원에 따라 덜 들린다. 합은 1
const AUDIBILITY = [0.6, 1, 1, 1, 1, 1, 1, 1, 0.8, 0.4].map((w, _, all) => w / all.reduce((a, b) => a + b, 0))
// 같은 기기를 다른 측정자가 쟀을 때의 차이에서 구한 측정 1회의 표준편차 (dB)
const MEASUREMENT_SD = [1.6, 1.2, 0.9, 1.1, 0.8, 0.9, 1.7, 1.2, 2.5, 6.4]
// 취향의 표준편차 (dB). 취향 차이는 주로 저음과 고음에서 크다
const TASTE_SD = [3, 3, 1.2, 1.2, 1.2, 1.2, 1.5, 1.5, 3, 3]

// 같은 시드면 같은 순서가 나오는 난수. 직전 선택 취소 때 같은 표본을 다시 만든다
export function seededRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function cholesky(matrix: number[][]) {
  const lower = matrix.map(row => row.map(() => 0))
  for (let i = 0; i < BANDS; i++) for (let j = 0; j <= i; j++) {
    let sum = matrix[i][j]
    for (let k = 0; k < j; k++) sum -= lower[i][k] * lower[j][k]
    lower[i][j] = i === j ? Math.sqrt(Math.max(sum, 1e-9)) : sum / lower[j][j]
  }
  return lower
}

// measured: 이 기기의 측정 보정값. 없으면 측정된 다른 기기들의 평균과 퍼짐에서 시작한다
export function createCurveSearch(measured: Curve | null, population: Curve[], random: () => number): CurveSearch {
  const mean = measured ?? EQ_FREQUENCIES.map((_, i) => population.reduce((sum, c) => sum + c[i], 0) / population.length)
  const covariance = mean.map((_, i) => mean.map((_, j) => {
    const samePair = i >> 1 === j >> 1
    const device = measured
      ? (i === j ? MEASUREMENT_SD[i] ** 2 : 0)
      : population.reduce((sum, c) => sum + (c[i] - mean[i]) * (c[j] - mean[j]), 0) / (population.length - 1)
    return device + (samePair ? TASTE_SD[i] * TASTE_SD[j] : 0) + (i === j ? 0.3 : 0)
  }))
  const lower = cholesky(covariance)
  const points = new Float64Array(POINTS * BANDS)
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())
  // 평균을 중심으로 대칭인 표본을 짝지어 만들어 표본 평균이 한쪽으로 쏠리지 않게 한다
  for (let p = 0; p < POINTS; p += 2) {
    const z = mean.map(normal)
    for (let i = 0; i < BANDS; i++) {
      let offset = 0
      for (let k = 0; k <= i; k++) offset += lower[i][k] * z[k]
      points[p * BANDS + i] = clampGain(mean[i] + offset)
      points[(p + 1) * BANDS + i] = clampGain(mean[i] - offset)
    }
  }
  return { points, weights: new Float64Array(POINTS).fill(1 / POINTS), start: measured ? [...measured] : mean.map(() => 0), answers: 0 }
}

// 음량 차이를 뺀 두 곡선의 거리(dB). A/B 음량은 재생할 때 맞추기 때문이다
export function curveDistance(a: ArrayLike<number>, b: ArrayLike<number>, offset = 0) {
  let mean = 0, square = 0
  for (let i = 0; i < BANDS; i++) {
    const d = a[offset + i] - b[i]
    mean += AUDIBILITY[i] * d
    square += AUDIBILITY[i] * d * d
  }
  return Math.sqrt(Math.max(0, square - mean * mean))
}

// 표본 p가 원하는 소리일 때 B를 고를 확률. 5%씩은 실수로 답한다고 본다
function chanceOfB(search: CurveSearch, p: number, a: Curve, b: Curve) {
  const advantage = curveDistance(search.points, a, p * BANDS) - curveDistance(search.points, b, p * BANDS)
  return 0.05 + 0.9 / (1 + Math.exp(-advantage / 0.6))
}

const entropy = (p: number) => -(p * Math.log(p) + (1 - p) * Math.log(1 - p))
const toHalfDb = (gain: number) => clampGain(Math.round(gain * 2) / 2) || 0

// 답을 들었을 때 가장 많이 알게 되는 두 소리를 고른다
export function nextPair(search: CurveSearch, random: () => number): { A: Curve; B: Curve } {
  const pick = (): Curve => {
    let target = random(), p = 0
    while (p < POINTS - 1 && (target -= search.weights[p]) > 0) p++
    return Array.from(search.points.subarray(p * BANDS, (p + 1) * BANDS), toHalfDb)
  }
  let best = { A: pick(), B: pick() }, bestGain = -Infinity
  for (let n = 0; n < PAIR_CHOICES; n++) {
    const pair = { A: pick(), B: pick() }
    let average = 0, expected = 0
    for (let p = 0; p < POINTS; p++) {
      const chance = chanceOfB(search, p, pair.A, pair.B)
      average += search.weights[p] * chance
      expected += search.weights[p] * entropy(chance)
    }
    const gain = entropy(average) - expected
    if (gain > bestGain) { best = pair; bestGain = gain }
  }
  return best
}

export function updateCurveSearch(search: CurveSearch, a: Curve, b: Curve, answer: CurveAnswer): CurveSearch {
  if (answer === 'unsure') return search
  let total = 0
  const weights = search.weights.map((weight, p) => {
    const chance = chanceOfB(search, p, a, b)
    const next = weight * (answer === 'B' ? chance : answer === 'A' ? 1 - chance : 4 * chance * (1 - chance) + 0.1)
    total += next
    return next
  })
  return { ...search, weights: weights.map(weight => weight / total), answers: search.answers + 1 }
}

export function estimateCurve(search: CurveSearch): Curve {
  if (search.answers === 0) return [...search.start]
  return EQ_FREQUENCIES.map((_, i) => {
    let mean = 0
    for (let p = 0; p < POINTS; p++) mean += search.weights[p] * search.points[p * BANDS + i]
    return toHalfDb(mean)
  })
}

// 두 소리가 가장 많이 다른 음역. 안내 문구와 들려줄 구간을 고르는 데 쓴다
export function mainDifference(a: Curve, b: Curve): TestAxis {
  const difference = a.map((gain, i) => gain - b[i])
  const level = difference.reduce((sum, d, i) => sum + AUDIBILITY[i] * d, 0)
  const size = (axis: TestAxis) => {
    const bands = AXIS_FREQUENCIES[axis].map(f => Math.abs(difference[EQ_FREQUENCIES.indexOf(f)] - level))
    return bands.reduce((sum, d) => sum + d, 0) / bands.length
  }
  return (Object.keys(AXIS_FREQUENCIES) as TestAxis[]).reduce((x, y) => size(y) > size(x) ? y : x)
}

export const bandGains = (bands: EQBand[]): Curve => bands.map(band => band.gain)
