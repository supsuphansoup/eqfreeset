import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import {
  FEATURED_DEVICES, buildDeviceContent, getDeviceDisplayName, getDeviceHighlights, getDeviceTraits, getTraitLevel,
} from '../src/lib/device-guides'
import { findDeviceById, getAllDevices, searchDevices } from '../src/lib/device-db'
import { GUIDES } from '../src/lib/guides'
import eqApps from '../src/lib/guides/content/eq-apps'
import {
  SLIDER_STEPS, SWEEP_MAX_HZ, SWEEP_MIN_HZ, SWEEP_SECONDS,
  frequencyToSlider, levelFromSamples, sliderToFrequency, sweepFrequencyAt,
} from '../src/lib/tone-tools'
import type { DeviceProfile, EQBand } from '../src/lib/audio-store'

const LANGS = ['ko', 'en', 'zh', 'ja'] as const

test('every featured device exists in the DB and builds a page in all languages', () => {
  expect(new Set(FEATURED_DEVICES.map((d) => d.id)).size).toBe(FEATURED_DEVICES.length)
  for (const { id } of FEATURED_DEVICES) {
    const device = findDeviceById(id)
    expect(device, id).not.toBeNull()
    expect(device!.unmeasured, id).toBeUndefined() // 보정값이 없으면 추천 페이지를 만들지 않는다
    const content = buildDeviceContent(id)
    expect(content, id).not.toBeNull()
    for (const lang of LANGS) {
      const article = content![lang]
      expect(article.title).toContain(getDeviceDisplayName(id, lang))
      const eqTable = article.sections[1].blocks.find((b) => b.type === 'table')
      expect(eqTable && eqTable.type === 'table' ? eqTable.rows.length : 0).toBe(10)
      const applyList = article.sections[2].blocks[0]
      expect(applyList.type === 'list' ? applyList.items.length : 0, `${id} ${lang} apply steps`).toBeGreaterThan(0)
      expect(getDeviceHighlights(id, lang).length).toBeGreaterThan(0)
    }
  }
})

test('unknown device ids do not build pages', () => {
  expect(buildDeviceContent('not-a-device')).toBeNull()
  expect(buildDeviceContent('jbl-wave-beam')).toBeNull() // DB에는 있지만 페이지 대상이 아님
  // 이미 공개했다가 내린 주소는 목록으로 보낸다. 페이지가 다시 생기면 이동 규칙도 지워야 한다
  const moved = [...readFileSync('public/_redirects', 'utf8').matchAll(/^\/eq\/([^\s/]+)\/ \/eq\/ 302$/gm)].map((m) => m[1])
  expect(moved).toEqual(['samsung-galaxy-buds4-pro', 'apple-airpods-4'])
  for (const id of moved) expect(buildDeviceContent(id), id).toBeNull()
})

test('traits invert the correction relative to the overall level: a bass cut means extra bass', () => {
  const band = (frequency: number, gain: number, type: EQBand['type'] = 'peaking'): EQBand => ({ frequency, gain, type })
  const device: DeviceProfile = {
    id: 'x', brand: 'X', name: 'X', alias: [], version: '1',
    baseEQ: [
      band(32, -6, 'lowshelf'), band(64, -4), band(125, 0), band(250, 0),
      band(500, 0), band(1000, 0), band(2000, 5), band(4000, 5), band(8000, 5), band(16000, 5, 'highshelf'),
    ],
  }
  const traits = getDeviceTraits(device)
  expect(traits).toEqual({ bass: 5, warmth: 0, vocal: 0, brightness: -5 })
  expect(getTraitLevel(traits.bass)).toBe('more')
  expect(getTraitLevel(traits.warmth)).toBe('close')
  expect(getTraitLevel(traits.brightness)).toBe('less')

  // 모든 밴드를 같은 양만큼 깎는 보정(전체 음량 차이)은 성향으로 나타나지 않아야 함
  const levelOnly = getDeviceTraits({ ...device, baseEQ: device.baseEQ.map((b) => ({ ...b, gain: -7 })) })
  expect(levelOnly).toEqual({ bass: 0, warmth: 0, vocal: 0, brightness: 0 })
})

test('eq-apps guide is registered and has content in every language', () => {
  expect(GUIDES.some((g) => g.slug === 'eq-apps')).toBe(true)
  for (const lang of LANGS) {
    expect(eqApps[lang].sections.length).toBeGreaterThanOrEqual(5)
    expect(GUIDES.find((g) => g.slug === 'eq-apps')!.title[lang]).toBe(eqApps[lang].title)
  }
})

test('log sweep and slider mapping cover 20 Hz to 20 kHz', () => {
  expect(sweepFrequencyAt(0)).toBeCloseTo(SWEEP_MIN_HZ)
  expect(sweepFrequencyAt(SWEEP_SECONDS)).toBeCloseTo(SWEEP_MAX_HZ)
  expect(sweepFrequencyAt(SWEEP_SECONDS / 2)).toBeCloseTo(Math.sqrt(SWEEP_MIN_HZ * SWEEP_MAX_HZ))
  expect(sweepFrequencyAt(-1)).toBeCloseTo(SWEEP_MIN_HZ)
  expect(sweepFrequencyAt(SWEEP_SECONDS * 2)).toBeCloseTo(SWEEP_MAX_HZ)
  expect(sliderToFrequency(0)).toBe(SWEEP_MIN_HZ)
  expect(sliderToFrequency(SLIDER_STEPS)).toBe(SWEEP_MAX_HZ)
  for (const hz of [20, 100, 1000, 8000, 20000]) {
    expect(Math.abs(sliderToFrequency(frequencyToSlider(hz)) - hz) / hz).toBeLessThan(0.01)
  }
})

test('mic level meter maps silence to 0 and full scale to 1', () => {
  expect(levelFromSamples(new Float32Array(512))).toBe(0)
  expect(levelFromSamples(new Float32Array(512).fill(1))).toBe(1)
  const quiet = levelFromSamples(new Float32Array(512).fill(0.01)) // -40 dBFS
  expect(quiet).toBeCloseTo(1 / 3, 2)
})

test('base EQ is centred on the target and never copied from another device', () => {
  // GraphicEQ에서 뽑은 값은 프리앰프가 섞여 모든 밴드가 음수가 된다
  for (const device of getAllDevices()) {
    if (device.unmeasured) expect(device.baseEQ.every((b) => b.gain === 0), device.id).toBe(true)
    else expect(device.baseEQ.some((b) => b.gain > 0), device.id).toBe(true)
  }
  const gains = (id: string) => findDeviceById(id)!.baseEQ.map((b) => b.gain)
  for (const [a, b] of [
    ['soundcore-liberty-4', 'soundcore-liberty-4-pro'],
    ['beats-powerbeats-pro', 'beats-powerbeats-pro-2'],
    ['sony-linkbuds', 'sony-linkbuds-fit'],
    ['bose-quietcomfort-earbuds', 'bose-quietcomfort-earbuds-2024'],
  ]) expect(gains(a), a).not.toEqual(gains(b))
})

test('no correction comes from RTINGS, whose terms forbid reuse', () => {
  const rows = readFileSync('DEVICE_SOURCES.md', 'utf8').match(/^\| `.*Rtings\/.*$/gm)!
  expect(rows.length).toBe(31)
  for (const row of rows) {
    const device = findDeviceById(row.split('`')[1])!
    expect(device.unmeasured, row).toBe(true)
    expect(device.baseEQ.every((band) => band.gain === 0), row).toBe(true)
  }
})

test('every device has a provenance row', () => {
  const lines = readFileSync('DEVICE_SOURCES.md', 'utf8').match(/^\| `.*$/gm)!
  expect(lines.map((l) => l.split('`')[1])).toEqual(getAllDevices().map((d) => d.id))
  expect(lines.filter((l) => /\| (측정 없음|허락 대기) \|$/.test(l)).map((l) => l.split('`')[1]))
    .toEqual(getAllDevices().filter((d) => d.unmeasured).map((d) => d.id))
})

test('devices can be found by Korean names, with or without spaces', () => {
  const ids = (query: string) => searchDevices(query).map((d) => d.id)
  for (const { id, koName } of FEATURED_DEVICES) expect(ids(koName), koName).toContain(id)
  expect(ids('에어팟').length).toBe(getAllDevices().filter((d) => d.name.startsWith('AirPods')).length)
  expect(ids('버즈4프로')).toEqual(['samsung-galaxy-buds4-pro'])
  expect(ids('갤럭시 버즈 온')).toEqual(['samsung-galaxy-buds-on'])
  expect(ids('삼성 버즈4')).toEqual(['samsung-galaxy-buds4-pro', 'samsung-galaxy-buds4']) // 가운데 단어를 생략한 검색
  expect(ids('낫싱 헤드폰')).toContain('nothing-headphone-1')
  expect(ids('버즈 플러스')).toContain('samsung-galaxy-buds-plus')
})

test('English search keeps working and unknown or symbol-only queries match nothing', () => {
  expect(searchDevices('')).toHaveLength(getAllDevices().length)
  expect(searchDevices('WH-1000XM5').map((d) => d.id)).toEqual(['sony-wh-1000xm5'])
  expect(searchDevices('airpods 5').map((d) => d.id)).toEqual(['apple-airpods-5'])
  expect(searchDevices('not-a-real-model')).toEqual([])
  expect(searchDevices('없는기기')).toEqual([])
  expect(searchDevices('!!!')).toEqual([])
})
