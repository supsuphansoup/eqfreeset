'use client'

import { useState } from 'react'
import Link from '@/components/locale-link'
import { Button } from '@/components/ui/button'
import { track } from '@/lib/analytics'
import { getAppEq } from '@/lib/app-eq'
import type { DeviceProfile } from '@/lib/audio-store'
import { getPreampDb } from '@/lib/eq-processing'
import { useLanguage, type LangCode } from '@/lib/language-context'

const COPY: Record<LangCode, {
  app: (app: string) => string
  bands: string
  approximate: string
  clipping: string
  copy: string
  copied: string
  copyFailed: string
  test: string
}> = {
  ko: {
    app: (app) => `${app} 앱에 넣을 값`,
    bands: '10밴드 EQ 값 (dB)',
    approximate: '앱이 슬라이더 주파수를 공개하지 않아 비슷한 대역끼리 묶은 근삿값입니다.',
    clipping: '슬라이더가 그만큼 움직이지 않으면 끝까지만 옮기세요. 소리가 찢어지면 모든 슬라이더를 같은 만큼 내리세요.',
    copy: '10밴드 값 복사', copied: '복사했습니다', copyFailed: '복사하지 못했습니다. 아래 표를 이용해 주세요.',
    test: '이 기기로 테스트 시작',
  },
  en: {
    app: (app) => `Values for the ${app} app`,
    bands: '10-band EQ values (dB)',
    approximate: 'The app does not publish its slider frequencies, so these are approximations grouped by range.',
    clipping: 'If a slider does not go that far, stop at its limit. If you hear distortion, lower every slider by the same amount.',
    copy: 'Copy 10-band values', copied: 'Copied', copyFailed: 'Could not copy. Please use the table below.',
    test: 'Start the test with this device',
  },
  zh: {
    app: (app) => `${app}应用设置值`,
    bands: '10段EQ数值（dB）',
    approximate: '该应用未公开滑块频率，因此这是按相近频段归并的近似值。',
    clipping: '如果滑块调不到该数值，调到极限即可。如果出现破音，请将所有滑块同时调低相同的量。',
    copy: '复制10段数值', copied: '已复制', copyFailed: '复制失败，请使用下方表格。',
    test: '用此设备开始测试',
  },
  ja: {
    app: (app) => `${app}アプリに入れる値`,
    bands: '10バンドEQ値（dB）',
    approximate: 'アプリがスライダーの周波数を公開していないため、近い帯域をまとめたおおよその値です。',
    clipping: 'スライダーがそこまで動かない場合は端まで動かしてください。音割れする場合は、すべてのスライダーを同じ量だけ下げてください。',
    copy: '10バンド値をコピー', copied: 'コピーしました', copyFailed: 'コピーできませんでした。下の表をご利用ください。',
    test: 'この機器でテストを始める',
  },
}

const signed = (gain: number) => `${gain > 0 ? '+' : ''}${gain}`
const shortHz = (hz: number) => (hz >= 1000 ? `${hz / 1000}k` : `${hz}`)

/** 검색으로 들어온 사람이 바로 쓸 값을 페이지 맨 위에 보여준다 */
export function DeviceQuickEq({ device }: { device: DeviceProfile }) {
  const { lang } = useLanguage()
  const c = COPY[lang]
  const [status, setStatus] = useState('')
  const appEq = getAppEq(device.id, device.baseEQ)
  const values = appEq?.sliders ?? device.baseEQ.map((b) => ({ label: shortHz(b.frequency), gain: b.gain }))

  const copy = async () => {
    const lines = device.baseEQ.map((b) => `${b.frequency}Hz ${signed(b.gain)}dB`)
    try {
      await navigator.clipboard.writeText([device.name, `Preamp ${getPreampDb(device.baseEQ)}dB`, ...lines].join('\n'))
      setStatus(c.copied)
      track('eq_copy', { device_id: device.id })
    } catch {
      setStatus(c.copyFailed)
    }
  }

  return (
    <section className="surface mb-8 p-5" aria-labelledby="quick-eq">
      <h2 id="quick-eq" className="text-base font-semibold text-foreground">{appEq ? c.app(appEq.app) : c.bands}</h2>
      <dl className={`mt-4 grid gap-x-2 gap-y-4 text-center ${values.length === 10 ? 'grid-cols-5 sm:grid-cols-10' : values.length === 6 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-3 sm:grid-cols-5'}`}>
        {values.map((v) => (
          <div key={v.label}>
            <dt className="text-xs text-muted-foreground">{v.label}</dt>
            <dd className={`mt-1 text-lg font-semibold tabular-nums ${v.gain > 0 ? 'text-primary' : 'text-foreground'}`}>{signed(v.gain)}</dd>
          </div>
        ))}
      </dl>
      {appEq && (
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {appEq.approximate && `${c.approximate} `}{c.clipping}
        </p>
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button asChild className="h-11">
          <Link
            href={`/test/?device=${device.id}`}
            onClick={() => track('device_cta_click', { device_id: device.id, position: 'top' })}
          >
            {c.test}
          </Link>
        </Button>
        <Button variant="outline" className="h-11" onClick={copy}>{c.copy}</Button>
      </div>
      <p role="status" className={status ? 'mt-3 text-center text-xs text-primary' : ''}>{status}</p>
    </section>
  )
}
