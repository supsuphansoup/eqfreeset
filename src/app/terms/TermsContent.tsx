'use client'

import { Card, CardContent } from '@/components/ui/card'
import { useLanguage, type LangCode } from '@/lib/language-context'

type TermsData = {
  title: string
  effectiveDate: string
  articles: { heading: string; body: string[] }[]
}

const CONTENT: Record<LangCode, TermsData> = {
  ko: {
    title: '이용약관',
    effectiveDate: '본 약관은 2027년 1월 8일부터 시행됩니다. (이전 시행일: 2026년 5월 1일)',
    articles: [
      {
        heading: '제1조 (목적)',
        body: ['본 약관은 EQ FreeSet(이하 "서비스")이 제공하는 오디오 이퀄라이저 최적화 테스트 및 관련 서비스의 이용과 관련하여, 서비스와 사용자 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.'],
      },
      {
        heading: '제2조 (약관의 효력 및 변경)',
        body: [
          '① 본 약관은 서비스를 이용하고자 하는 모든 사용자에게 효력이 발생합니다.',
          '② 약관을 변경할 때는 시행일과 내용을 시행 7일 전부터 이 페이지에 알립니다. 이용자에게 불리하거나 중요한 변경은 30일 전부터 알립니다.',
        ],
      },
      {
        heading: '제3조 (서비스 제공 및 한계)',
        body: [
          '① 서비스는 사용자의 청각적 특성과 기기별 주파수 응답을 기반으로 이퀄라이저 설정값을 추천하는 기능을 제공합니다.',
          '② 서비스가 제공하는 설정값은 사용자의 주관적 만족도를 높이기 위한 참고 자료일 뿐, 청력 보호나 의학적 효능을 보장하지 않습니다.',
          '③ 과도한 볼륨이나 극단적인 이퀄라이저 설정은 청력 손상 및 청각 기기 고장의 원인이 될 수 있으며, 낮은 볼륨에서 시작해 천천히 조절해 주세요.',
        ],
      },
      {
        heading: '제4조 (사용자의 의무)',
        body: [
          '사용자는 서비스를 이용함에 있어 다음 각 호의 행위를 하여서는 안 됩니다.',
          '1. 서비스의 정상적인 운영을 방해하는 행위',
          '2. 서비스의 시스템에 비정상적인 방법으로 접근하거나 부하를 유발하는 행위',
          '3. 기타 불법적이거나 부당한 행위',
        ],
      },
      {
        heading: '제5조 (책임 제한)',
        body: [
          '① 서비스는 무료로 있는 그대로 제공되며, 운영자의 고의 또는 중대한 과실이 없는 한 법이 허용하는 범위에서 서비스 이용으로 생긴 손해에 대해 책임을 지지 않습니다.',
          '② 서비스는 사용자의 귀책사유로 인한 서비스 이용 장애에 대하여 책임을 지지 않습니다.',
          '③ 서비스는 사용자 간 또는 사용자와 제3자 상호 간에 본 서비스를 매개로 발생한 분쟁에 대해 개입할 의무가 없으며 이로 인한 손해를 배상할 책임이 없습니다.',
        ],
      },
      {
        heading: '제6조 (지식재산권과 상표)',
        body: [
          '① 사용자가 테스트에 쓰는 음악 파일은 사용자의 브라우저에서만 처리되며 서버에 저장되지 않습니다. 이용할 권리가 있는 파일만 사용해 주세요.',
          '② 이 사이트의 제품명과 상표는 기기를 구분하기 위해서만 표시하며 각 소유자의 것입니다. 서비스는 해당 제조사와 제휴하거나 후원받지 않습니다.',
          '③ 이 사이트의 내용이 권리를 침해한다고 생각하면 "개발자와 소통" 페이지로 알려 주세요. 확인 후 고치거나 내리겠습니다.',
        ],
      },
    ],
  },
  en: {
    title: 'Terms of Service',
    effectiveDate: 'These Terms are effective as of January 8, 2027. (Previous version: May 1, 2026)',
    articles: [
      {
        heading: 'Article 1 (Purpose)',
        body: ['These Terms of Service govern the rights, obligations, and responsibilities between EQ FreeSet (the "Service") and users regarding the use of the audio equalizer optimization test and related services.'],
      },
      {
        heading: 'Article 2 (Effectiveness and Changes)',
        body: [
          '① These Terms apply to all users who intend to use the Service.',
          '② Changes and their effective date are announced on this page at least 7 days in advance, or 30 days in advance if they are significant or unfavorable to users.',
        ],
      },
      {
        heading: 'Article 3 (Service Scope and Limitations)',
        body: [
          '① The Service provides equalizer setting recommendations based on the user\'s hearing characteristics and device frequency response.',
          '② The settings provided are for reference purposes only to improve subjective satisfaction and do not guarantee hearing protection or medical benefits.',
          '③ Excessive volume or extreme equalizer settings may damage hearing or audio devices. Start at a low volume and adjust gradually.',
        ],
      },
      {
        heading: 'Article 4 (User Obligations)',
        body: [
          'Users must not engage in any of the following activities when using the Service:',
          '1. Acts that interfere with the normal operation of the Service',
          '2. Unauthorized access to Service systems or acts that cause excessive load',
          '3. Any other illegal or improper acts',
        ],
      },
      {
        heading: 'Article 5 (Limitation of Liability)',
        body: [
          '① The Service is provided free of charge and as is. To the extent permitted by law, the operator is not liable for damages arising from use of the Service unless caused by the operator\'s intent or gross negligence.',
          '② The Service is not liable for service disruptions caused by the user\'s own actions.',
          '③ The Service has no obligation to intervene in disputes between users or between users and third parties arising through the Service, and bears no liability for resulting damages.',
        ],
      },
      {
        heading: 'Article 6 (Intellectual Property and Trademarks)',
        body: [
          '① Music files you use in the test are processed only in your browser and are not stored on a server. Please use only files you have the right to use.',
          '② Product names and trademarks are shown only to identify devices and belong to their respective owners. The Service is not affiliated with or endorsed by those manufacturers.',
          '③ If you believe content on this site infringes your rights, please let us know through the Contact page. We will review it and correct or remove it.',
        ],
      },
    ],
  },
  zh: {
    title: '服务条款',
    effectiveDate: '本条款自2027年1月8日起生效。（上一版本：2026年5月1日）',
    articles: [
      {
        heading: '第一条（目的）',
        body: ['本条款旨在规定EQ FreeSet（以下简称"服务"）与用户在使用音频均衡器优化测试及相关服务过程中的权利、义务和责任事项。'],
      },
      {
        heading: '第二条（条款效力及变更）',
        body: [
          '① 本条款对所有意图使用本服务的用户生效。',
          '② 修改条款时，将至少提前7天在本页面公布内容和生效日期；重大或对用户不利的修改将提前30天公布。',
        ],
      },
      {
        heading: '第三条（服务提供及限制）',
        body: [
          '① 本服务根据用户的听觉特性和设备频率响应提供均衡器设置推荐功能。',
          '② 本服务提供的设置值仅为提高用户主观满意度的参考资料，不保证听力保护或医疗效果。',
          '③ 过高的音量或极端的均衡器设置可能导致听力损伤或音频设备损坏，请从低音量开始逐步调节。',
        ],
      },
      {
        heading: '第四条（用户义务）',
        body: [
          '用户在使用本服务时不得进行以下行为：',
          '1. 妨碍服务正常运营的行为',
          '2. 以异常方式访问服务系统或造成过载的行为',
          '3. 其他违法或不当行为',
        ],
      },
      {
        heading: '第五条（责任限制）',
        body: [
          '① 本服务按现状免费提供。除运营者故意或重大过失外，在法律允许的范围内，对因使用本服务产生的损害不承担责任。',
          '② 本服务对因用户原因造成的服务使用障碍不承担责任。',
          '③ 本服务对以本服务为媒介发生的用户间或用户与第三方间的纠纷无介入义务，且对因此造成的损害不承担赔偿责任。',
        ],
      },
      {
        heading: '第六条（知识产权与商标）',
        body: [
          '① 用户在测试中使用的音乐文件仅在浏览器内处理，不会存储在服务器上。请仅使用您有权使用的文件。',
          '② 本网站上的产品名称和商标仅用于识别设备，归各自所有者所有。本服务与相关制造商无合作或赞助关系。',
          '③ 如果您认为本网站内容侵犯了您的权利，请通过"联系开发者"页面告知，我们会在核实后更正或删除。',
        ],
      },
    ],
  },
  ja: {
    title: '利用規約',
    effectiveDate: '本規約は2027年1月8日より施行されます。（前回の施行日：2026年5月1日）',
    articles: [
      {
        heading: '第1条（目的）',
        body: ['本規約は、EQ FreeSet（以下「サービス」）が提供するオーディオイコライザー最適化テストおよび関連サービスの利用に関して、サービスとユーザーとの間の権利、義務および責任事項を定めることを目的とします。'],
      },
      {
        heading: '第2条（規約の効力および変更）',
        body: [
          '① 本規約は、サービスを利用しようとするすべてのユーザーに効力が発生します。',
          '② 規約を変更する場合は、内容と施行日を施行の7日前までに本ページでお知らせします。重要な変更や利用者に不利な変更は30日前までにお知らせします。',
        ],
      },
      {
        heading: '第3条（サービスの提供および限界）',
        body: [
          '① サービスは、ユーザーの聴覚特性とデバイスの周波数特性に基づいてイコライザー設定値を推薦する機能を提供します。',
          '② サービスが提供する設定値は、ユーザーの主観的な満足度を高めるための参考情報であり、聴力保護や医学的効果を保証するものではありません。',
          '③ 過度な音量や極端なイコライザー設定は、聴力障害やオーディオ機器の故障の原因となる可能性があり、小さな音量から始めて少しずつ調整してください。',
        ],
      },
      {
        heading: '第4条（ユーザーの義務）',
        body: [
          'ユーザーはサービスを利用するにあたり、以下の行為を行ってはなりません。',
          '1. サービスの正常な運営を妨げる行為',
          '2. サービスのシステムに不正な方法でアクセスしたり、過負荷を引き起こす行為',
          '3. その他の違法または不当な行為',
        ],
      },
      {
        heading: '第5条（責任制限）',
        body: [
          '① サービスは現状のまま無料で提供されます。運営者の故意または重大な過失による場合を除き、法令で認められる範囲で、サービスの利用により生じた損害について責任を負いません。',
          '② サービスは、ユーザーの帰責事由によるサービス利用障害について責任を負いません。',
          '③ サービスは、ユーザー間またはユーザーと第三者との間でサービスを媒介として生じた紛争に介入する義務はなく、それによる損害を賠償する責任もありません。',
        ],
      },
      {
        heading: '第6条（知的財産権と商標）',
        body: [
          '① テストに使う音楽ファイルはブラウザ内だけで処理され、サーバーには保存されません。利用する権利のあるファイルのみを使用してください。',
          '② 本サイトの製品名と商標は機器を識別するためにのみ表示しており、各所有者に帰属します。サービスは各メーカーと提携・後援関係にありません。',
          '③ 本サイトの内容が権利を侵害していると思われる場合は、「開発者に連絡」ページからお知らせください。確認のうえ修正または削除します。',
        ],
      },
    ],
  },
}

export default function TermsContent() {
  const { lang } = useLanguage()
  const c = CONTENT[lang] ?? CONTENT.ko

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">{c.title}</h1>
      <Card>
        <CardContent className="p-6 prose dark:prose-invert max-w-none space-y-6">
          {c.articles.map((article, i) => (
            <section key={i}>
              <h2 className="text-xl font-bold mb-2">{article.heading}</h2>
              {article.body.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </section>
          ))}
          <p className="text-sm text-muted-foreground pt-4 border-t border-border">{c.effectiveDate}</p>
        </CardContent>
      </Card>
    </main>
  )
}
