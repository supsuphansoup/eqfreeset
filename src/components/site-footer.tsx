'use client'

import Link from '@/components/locale-link'
import { usePathname } from 'next/navigation'
import { useLanguage, type LangCode } from '@/lib/language-context'
import { OPEN_CONSENT_EVENT } from '@/lib/analytics'
import { GUIDES } from '@/lib/guides'

type FooterData = {
  service: string
  guides: string
  site: string
  cookies: string
  trademark: string
  links: {
    home: string
    test: string
    devices: string
    tools: string
    info: string
    allGuides: string
    contact: string
    terms: string
    privacy: string
    license: string
  }
}

const CONTENT: Record<LangCode, FooterData> = {
  ko: {
    service: '서비스',
    guides: '가이드',
    site: '사이트 정보',
    cookies: '쿠키 설정',
    trademark: '제품명과 상표는 각 소유자의 것입니다. EQ FreeSet은 이어폰·헤드폰 제조사와 제휴하거나 후원받지 않는 독립 서비스입니다.',
    links: {
      home: '홈',
      test: '기기 EQ 테스트',
      devices: '기기별 EQ 설정값',
      tools: '이어폰 좌우·마이크 테스트',
      info: 'EQ와 이 서비스에 대해',
      allGuides: '전체 가이드',
      contact: '개발자와 소통',
      terms: '이용약관',
      privacy: '개인정보 처리방침',
      license: '라이선스·데이터 출처',
    },
  },
  en: {
    service: 'Service',
    guides: 'Guides',
    site: 'About',
    cookies: 'Cookie Settings',
    trademark: 'Product names and trademarks belong to their respective owners. EQ FreeSet is an independent service and is not affiliated with or endorsed by any earphone or headphone manufacturer.',
    links: {
      home: 'Home',
      test: 'Device EQ Test',
      devices: 'EQ Settings by Device',
      tools: 'Earphone & Mic Test',
      info: 'About EQ & This Service',
      allGuides: 'All Guides',
      contact: 'Contact the Developer',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      license: 'Licenses & Data Sources',
    },
  },
  zh: {
    service: '服务',
    guides: '指南',
    site: '网站信息',
    cookies: 'Cookie设置',
    trademark: '产品名称和商标归各自所有者所有。EQ FreeSet是独立服务，与任何耳机制造商均无合作或赞助关系。',
    links: {
      home: '首页',
      test: '设备EQ测试',
      devices: '按设备的EQ设置',
      tools: '耳机左右·麦克风测试',
      info: '关于EQ与本服务',
      allGuides: '全部指南',
      contact: '联系开发者',
      terms: '服务条款',
      privacy: '隐私政策',
      license: '许可证与数据来源',
    },
  },
  ja: {
    service: 'サービス',
    guides: 'ガイド',
    site: 'サイト情報',
    cookies: 'Cookie設定',
    trademark: '製品名と商標は各所有者に帰属します。EQ FreeSetは独立したサービスであり、イヤホン・ヘッドホンメーカーとの提携や後援はありません。',
    links: {
      home: 'ホーム',
      test: 'デバイスEQテスト',
      devices: '機器別EQ設定',
      tools: 'イヤホン左右・マイクテスト',
      info: 'EQとこのサービスについて',
      allGuides: 'ガイド一覧',
      contact: '開発者に連絡',
      terms: '利用規約',
      privacy: 'プライバシーポリシー',
      license: 'ライセンス・データ出典',
    },
  },
}

// 테스트 진행·결과 화면은 몰입형 UI라 푸터를 숨김 (BottomNav와 동일한 규칙)
const NO_FOOTER_PATHS = ['/test', '/result']

export function SiteFooter() {
  const pathname = usePathname()
  const { lang, t } = useLanguage()
  const c = CONTENT[lang] ?? CONTENT.ko

  const clean = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  if (NO_FOOTER_PATHS.includes(clean)) return null

  const groups = [
    {
      heading: c.service,
      items: [
        { href: '/', label: c.links.home },
        { href: '/test', label: c.links.test },
        { href: '/eq', label: c.links.devices },
        { href: '/tools', label: c.links.tools },
        { href: '/info', label: c.links.info },
      ],
    },
    {
      heading: c.guides,
      items: [
        ...GUIDES.map((g) => ({ href: `/guide/${g.slug}`, label: g.title[lang] })),
        { href: '/guide', label: c.links.allGuides },
      ],
    },
    {
      heading: c.site,
      items: [
        { href: '/contact', label: c.links.contact },
        { href: '/terms', label: c.links.terms },
        { href: '/privacy', label: c.links.privacy },
        { href: '/license', label: c.links.license },
      ],
    },
  ]

  return (
    <footer className="border-t border-border mt-12">
      <div className="container mx-auto px-4 max-w-3xl py-10 text-xs text-muted-foreground">
        <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
          {groups.map((group) => (
            <div key={group.heading}>
              <p className="font-semibold text-foreground mb-3">{group.heading}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-foreground transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {group.heading === c.site && (
                  <li>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
                      className="hover:text-foreground transition-colors"
                    >
                      {c.cookies}
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </nav>
        <p className="mb-2 leading-relaxed">{c.trademark}</p>
        <p className="text-muted-foreground/60">{t.home.footerSuno}</p>
        <p className="text-muted-foreground/60 mt-0.5">{t.home.footerCopyright}</p>
      </div>
    </footer>
  )
}
