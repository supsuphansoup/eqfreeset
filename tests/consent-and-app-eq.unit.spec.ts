import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { needsConsent } from '../src/lib/analytics'
import { getAppEq } from '../src/lib/app-eq'
import { ADSENSE_CONFIG } from '../src/lib/ad-config'
import { findDeviceById } from '../src/lib/device-db'
import { FEATURED_DEVICES, buildDeviceContent } from '../src/lib/device-guides'

const LANGS = ['ko', 'en', 'zh', 'ja'] as const
const appEq = (id: string) => getAppEq(id, findDeviceById(id)!.baseEQ)

test('analytics wait for consent in Europe and when the region is unknown', () => {
  for (const zone of ['Europe/Berlin', 'Europe/London', 'Europe/Zurich', 'Atlantic/Canary', 'Asia/Nicosia', 'UTC', 'Etc/UTC', undefined]) {
    expect(needsConsent(zone), String(zone)).toBe(true)
  }
  for (const zone of ['Asia/Seoul', 'Asia/Tokyo', 'America/New_York', 'Australia/Sydney']) expect(needsConsent(zone), zone).toBe(false)
})

test('app slider values match each app layout and stay whole numbers in range', () => {
  expect(appEq('sony-wh-1000xm6')!.sliders.map((s) => s.gain)).toEqual([-5, -2, -3, -1, -1, 3, -1, -1, 5, -10])
  expect(appEq('sony-wh-1000xm5')!.sliders.map((s) => s.label)).toEqual(['Clear Bass', '400', '1k', '2.5k', '6.3k', '16k'])
  expect(appEq('sennheiser-momentum-4')!.sliders.map((s) => s.label)).toEqual(['Low', 'Low-Mid', 'Mid', 'High-Mid', 'High'])
  expect(appEq('sennheiser-momentum-4')!.approximate).toBe(true)
  for (const { id } of FEATURED_DEVICES) {
    for (const { gain } of appEq(id)?.sliders ?? []) {
      expect(Number.isInteger(gain) && !Object.is(gain, -0) && Math.abs(gain) <= 10, `${id} ${gain}`).toBe(true)
    }
  }
  expect(appEq('apple-airpods-pro-2nd-gen')).toBeNull() // 밴드 구성을 확인하지 못한 기기
})

test('device pages describe the right Sony equalizer and safe advice for apps without a preamp', () => {
  const steps = (id: string, lang: (typeof LANGS)[number]) => {
    const block = buildDeviceContent(id)![lang].sections[2].blocks[0]
    return block.type === 'list' ? block.items.join('\n') : ''
  }
  for (const lang of LANGS) {
    expect(steps('sony-wh-1000xm6', lang)).not.toContain('Clear Bass')
    expect(steps('sony-wh-1000xm6', lang)).toContain('Wavelet')
    expect(steps('sony-wh-1000xm5', lang)).toContain('Clear Bass')
    expect(JSON.stringify(buildDeviceContent('sony-wh-1000xm6')![lang].sections[1])).toContain('0 dB')
  }
  expect(JSON.stringify(buildDeviceContent('sony-wh-1000xm6')!.en)).toContain('lower every band by the same amount')
})

test('ads stay off and third-party licences ship with the site', () => {
  expect(ADSENSE_CONFIG.ENABLED).toBe(false)
  const notices = readFileSync('public/third-party-notices.txt', 'utf8')
  for (const name of ['AutoEq', 'SIL OPEN FONT LICENSE', 'react@', 'lucide-react@', 'html2canvas@']) expect(notices).toContain(name)
})
