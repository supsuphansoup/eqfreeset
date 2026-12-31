'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { OPEN_CONSENT_EVENT, applyConsent, initialConsent, saveConsent, type Consent } from '@/lib/analytics'
import { useLanguage, type LangCode } from '@/lib/language-context'

const COPY: Record<LangCode, { title: string; body: string; accept: string; decline: string; more: string }> = {
  ko: {
    title: '방문 통계 쿠키 설정',
    body: '서비스를 개선하려고 Google Analytics와 Microsoft Clarity로 방문 통계와 화면 사용 기록을 모읍니다. 거부해도 모든 기능을 그대로 쓸 수 있습니다.',
    accept: '허용', decline: '거부', more: '개인정보 처리방침',
  },
  en: {
    title: 'Analytics cookies',
    body: 'We use Google Analytics and Microsoft Clarity to collect visit statistics and on-page usage, so we can improve the service. Everything works the same if you decline.',
    accept: 'Accept', decline: 'Decline', more: 'Privacy Policy',
  },
  zh: {
    title: '统计Cookie设置',
    body: '为改进服务，我们使用Google Analytics和Microsoft Clarity收集访问统计与页面使用记录。拒绝后所有功能仍可正常使用。',
    accept: '允许', decline: '拒绝', more: '隐私政策',
  },
  ja: {
    title: 'アクセス解析Cookieの設定',
    body: 'サービス改善のため、Google AnalyticsとMicrosoft Clarityでアクセス統計と画面の利用記録を収集します。拒否してもすべての機能をそのまま使えます。',
    accept: '許可', decline: '拒否', more: 'プライバシーポリシー',
  },
}

export function AnalyticsConsent() {
  const { lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const c = COPY[lang]

  useEffect(() => {
    const consent = initialConsent()
    if (consent) applyConsent(consent)
    // The visitor's region and saved choice are only known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else setOpen(true)
    const show = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT_EVENT, show)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, show)
  }, [])

  if (!open) return null

  const choose = (consent: Consent) => { saveConsent(consent); setOpen(false) }

  return (
    <section
      aria-label={c.title}
      className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-xl border border-border bg-card p-4 shadow-lg"
    >
      <p className="text-sm font-semibold text-foreground">{c.title}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {c.body} <Link href="/privacy" className="underline">{c.more}</Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="outline" className="h-11" onClick={() => choose('denied')}>{c.decline}</Button>
        <Button variant="outline" className="h-11" onClick={() => choose('granted')}>{c.accept}</Button>
      </div>
    </section>
  )
}
