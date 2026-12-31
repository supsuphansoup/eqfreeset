'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { useLanguage, type LangCode } from '@/lib/language-context'

type LicenseData = {
  title: string
  intro: string
  data: string
  dataText: string
  request: string
  contact: string
  samples: string
  notices: string
}

// DEVICE_SOURCES.md에 적힌 AutoEq 측정 출처 (측정값이 많은 순)
const MEASURERS = [
  'DHRME', 'Regan Cipher', 'oratory1990', 'crinacle', 'Filk', 'Kuulokenurkka', 'Super Review',
  'HypetheSonics', 'Harpo', 'Kazi', 'kr0mka', 'Auriculares Argentina',
]

const CONTENT: Record<LangCode, LicenseData> = {
  ko: {
    title: '오픈소스 라이선스',
    intro: 'EQ FreeSet은 다양한 훌륭한 오픈소스 프로젝트들의 도움으로 만들어졌습니다. 아래는 본 서비스에 사용된 주요 오픈소스 라이브러리와 데이터에 대한 고지사항입니다.',
    data: '측정 데이터와 권리',
    dataText: 'EQ 보정값은 AutoEq가 계산해 공개한 값을 ±10 dB로 제한한 것입니다. AutoEq는 아래 측정자들이 공개한 주파수 응답을 바탕으로 합니다. 원본 측정의 권리는 각 측정자에게 있으며, 이들이 EQ FreeSet을 보증하거나 후원하는 것은 아닙니다.',
    request: '권리자의 요청이 있으면 해당 값을 고치거나 내립니다.',
    contact: '개발자와 소통',
    samples: '샘플 음원',
    notices: '폰트·라이브러리 라이선스 전문 보기',
  },
  en: {
    title: 'Open Source Licenses',
    intro: 'EQ FreeSet was built with the help of many excellent open-source projects. The following are notices for the major open-source libraries and data used in this service.',
    data: 'Measurement Data and Rights',
    dataText: 'The EQ corrections are values calculated and published by AutoEq, limited to ±10 dB. AutoEq builds on frequency responses published by the measurers below. The original measurements belong to them, and they do not endorse or sponsor EQ FreeSet.',
    request: 'If you are a rights holder and want values corrected or removed, please contact us.',
    contact: 'Contact',
    samples: 'Sample Tracks',
    notices: 'Full license texts for fonts and libraries',
  },
  zh: {
    title: '开源许可证',
    intro: 'EQ FreeSet借助众多优秀的开源项目构建而成。以下是本服务使用的主要开源库和数据的许可声明。',
    data: '测量数据与权利',
    dataText: 'EQ校正值来自AutoEq计算并公开的数值，并限制在±10 dB以内。AutoEq以下列测量者公开的频率响应为基础。原始测量的权利归各测量者所有，他们并未为EQ FreeSet背书或提供赞助。',
    request: '如权利人提出要求，我们会更正或删除相应数值。',
    contact: '联系开发者',
    samples: '示例音源',
    notices: '查看字体与库的许可证全文',
  },
  ja: {
    title: 'オープンソースライセンス',
    intro: 'EQ FreeSetは多くの優れたオープンソースプロジェクトの助けを借りて作られました。以下は、本サービスで使用している主なオープンソースライブラリとデータに関する告知事項です。',
    data: '測定データと権利',
    dataText: 'EQ補正値は、AutoEqが計算・公開した値を±10 dBに制限したものです。AutoEqは以下の測定者が公開した周波数特性に基づいています。元の測定の権利は各測定者にあり、各測定者がEQ FreeSetを保証・後援するものではありません。',
    request: '権利者からのご依頼があれば、該当する値を修正または削除します。',
    contact: '開発者に連絡',
    samples: 'サンプル音源',
    notices: 'フォント・ライブラリのライセンス全文を見る',
  },
}

export default function LicenseContent() {
  const { lang, t } = useLanguage()
  const c = CONTENT[lang] ?? CONTENT.ko

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">{c.title}</h1>
      <Card>
        <CardContent className="p-6 max-w-none text-sm leading-relaxed [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-5 [&_h3]:mb-1 [&_h3]:font-semibold [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
          <p>{c.intro}</p>

          <h2>1. AutoEq</h2>
          <ul>
            <li><strong>Project:</strong> <a href="https://github.com/jaakkopasanen/AutoEq" target="_blank" rel="noopener noreferrer">AutoEq</a></li>
            <li><strong>License:</strong> MIT License</li>
            <li><strong>Copyright:</strong> Copyright (c) 2018-2022 Jaakko Pasanen</li>
          </ul>
          <h3>{c.data}</h3>
          <p>{c.dataText}</p>
          <p>{MEASURERS.join(', ')}</p>
          <p>{c.request} <Link href="/contact">{c.contact}</Link></p>

          <h3>{c.samples}</h3>
          <p>{t.home.footerSuno}</p>

          <h2>2. Next.js &amp; React</h2>
          <ul>
            <li><strong>Project:</strong> <a href="https://nextjs.org/" target="_blank" rel="noopener noreferrer">Next.js</a>, React</li>
            <li><strong>License:</strong> MIT License</li>
            <li><strong>Copyright:</strong> Copyright (c) Vercel, Inc., Meta Platforms, Inc. and affiliates.</li>
          </ul>

          <h2>3. UI Components &amp; Libraries</h2>
          <ul>
            <li><strong>shadcn/ui:</strong> MIT License (Copyright (c) 2023 shadcn)</li>
            <li><strong>Lucide Icons:</strong> ISC License</li>
            <li><strong>Tailwind CSS:</strong> MIT License (Copyright (c) Tailwind Labs, Inc.)</li>
            <li><strong>Zustand, Radix UI, html2canvas, tw-animate-css:</strong> MIT License</li>
            <li><strong>Inter:</strong> SIL Open Font License 1.1</li>
          </ul>
          <p><a href="/third-party-notices.txt">{c.notices}</a></p>

          <div className="mt-8 p-4 bg-muted rounded-lg text-sm">
            <h3 className="text-lg font-semibold mb-2 mt-0">The MIT License (MIT)</h3>
            <p>
              Permission is hereby granted, free of charge, to any person obtaining a copy
              of this software and associated documentation files (the &ldquo;Software&rdquo;), to deal
              in the Software without restriction, including without limitation the rights
              to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
              copies of the Software, and to permit persons to whom the Software is
              furnished to do so, subject to the following conditions:
            </p>
            <p>
              The above copyright notice and this permission notice shall be included in all
              copies or substantial portions of the Software.
            </p>
            <p>
              THE SOFTWARE IS PROVIDED &ldquo;AS IS&rdquo;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
              IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
              FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
              AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
              LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
              OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
              SOFTWARE.
            </p>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
