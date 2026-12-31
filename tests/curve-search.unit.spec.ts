import { test, expect } from '@playwright/test'
import {
  bandGains, createCurveSearch, curveDistance, estimateCurve, mainDifference, nextPair, seededRandom, updateCurveSearch, type CurveAnswer,
} from '../src/lib/curve-search'
import { getAllDevices } from '../src/lib/device-db'
import { clampGain } from '../src/lib/eq-processing'

const measured = getAllDevices().filter(d => !d.unmeasured).map(d => bandGains(d.baseEQ))
const normal = (random: () => number) => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())

/** 가상 청취자: 원하는 곡선에 가까운 쪽을 고르되, 듣는 오차가 있고 10%는 아무렇게나 답한다 */
function listen(a: number[], b: number[], target: number[], random: () => number): CurveAnswer {
  if (random() < 0.1) return random() < 0.5 ? 'A' : 'B'
  const advantage = curveDistance(a, target) - curveDistance(b, target) + normal(random) * 0.6
  return Math.abs(advantage) < 0.15 ? 'similar' : advantage > 0 ? 'B' : 'A'
}

function simulate(useMeasurement: boolean, rounds: number) {
  let before = 0, after = 0
  measured.forEach((device, index) => {
    const random = seededRandom(1000 + index)
    const taste = [3, 1.2, 1.2, 1.5, 3].map(sd => sd * normal(random))
    const target = device.map((gain, i) => clampGain(gain + taste[i >> 1]))
    // 사용자의 기기는 측정값과 조금 다르고, 통계에는 자기 자신을 넣지 않는다
    const unit = [1.6, 1.2, 0.9, 1.1, 0.8, 0.9, 1.7, 1.2, 2.5, 6.4]
    const start = useMeasurement ? device.map((gain, i) => clampGain(gain + unit[i] * normal(random))) : null
    let search = createCurveSearch(start, measured.filter((_, i) => i !== index), random)
    before += curveDistance(start ?? device.map(() => 0), target)
    for (let r = 0; r < rounds; r++) {
      const { A, B } = nextPair(search, random)
      search = updateCurveSearch(search, A, B, listen(A, B, target, random))
    }
    after += curveDistance(estimateCurve(search), target)
  })
  return { before: before / measured.length, after: after / measured.length }
}

// 소프트웨어 모형일 뿐 사람의 청취 정확도가 아니다. 탐색이 망가지면 알아차리기 위한 검사다
for (const [name, useMeasurement, limit] of [['no measurement', false, 0.72], ['a measured correction', true, 0.72]] as const) {
  test(`12 rounds bring a simulated listener clearly closer from ${name}`, async ({}, testInfo) => {
    const { before, after } = simulate(useMeasurement, 12)
    testInfo.annotations.push({ type: 'distance', description: `${before.toFixed(2)} -> ${after.toFixed(2)} dB` })
    console.log(name, before.toFixed(2), '->', after.toFixed(2))
    expect(after / before).toBeLessThan(limit)
  })
}

test('unsure answers change nothing and leave the starting point as it was', () => {
  for (const start of [null, measured[0]]) {
    const search = createCurveSearch(start, measured, seededRandom(1))
    const { A, B } = nextPair(search, seededRandom(2))
    expect(updateCurveSearch(search, A, B, 'unsure')).toBe(search)
    expect(estimateCurve(search)).toEqual(start ?? Array(10).fill(0))
  }
})

test('the same seed and answers always give the same comparison and result', () => {
  const run = () => {
    let search = createCurveSearch(null, measured, seededRandom(5))
    for (let r = 0; r < 6; r++) {
      const { A, B } = nextPair(search, seededRandom(5 + r))
      search = updateCurveSearch(search, A, B, r % 2 ? 'A' : 'B')
    }
    return { estimate: estimateCurve(search), pair: nextPair(search, seededRandom(99)) }
  }
  expect(run()).toEqual(run())
})

test('swapping A and B labels does not change what is learned', () => {
  const search = createCurveSearch(null, measured, seededRandom(8))
  const { A, B } = nextPair(search, seededRandom(9))
  const normalOrder = estimateCurve(updateCurveSearch(search, A, B, 'A'))
  expect(estimateCurve(updateCurveSearch(search, B, A, 'B'))).toEqual(normalOrder)
})

test('pairs stay in range, differ audibly and survive contradictory answers', () => {
  let search = createCurveSearch(measured[3], measured, seededRandom(3))
  for (let r = 0; r < 28; r++) {
    const { A, B } = nextPair(search, seededRandom(r))
    for (const gain of [...A, ...B]) expect(Math.abs(gain) <= 10 && Number.isInteger(gain * 2)).toBe(true)
    expect(curveDistance(A, B)).toBeGreaterThan(0.5)
    search = updateCurveSearch(search, A, B, (['A', 'B', 'similar'] as const)[r % 3])
    expect(search.weights.reduce((sum, w) => sum + w, 0)).toBeCloseTo(1, 9)
    expect(estimateCurve(search).every(Number.isFinite)).toBe(true)
  }
})

test('the main difference ignores overall level', () => {
  const flat = Array(10).fill(0)
  expect(mainDifference([6, 6, 0, 0, 0, 0, 0, 0, 0, 0], flat)).toBe('bass')
  expect(mainDifference([3, 3, 3, 3, 8, 8, 3, 3, 3, 3], flat)).toBe('vocal')
})
