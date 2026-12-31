'use client'

import { Card, CardContent } from '@/components/ui/card'
import { useLanguage, type LangCode } from '@/lib/language-context'

type Section = { heading: string; body: string[] }

type PrivacyData = {
  title: string
  effectiveDate: string
  sections: Section[]
}

const CONTENT: Record<LangCode, PrivacyData> = {
  ko: {
    title: '개인정보 처리방침',
    effectiveDate: '시행일자: 2027년 1월 1일 (이전 시행일자: 2026년 5월 1일)',
    sections: [
      {
        heading: '1. 처리하는 정보와 목적',
        body: [
          'EQ FreeSet은 회원가입이나 로그인을 요구하지 않습니다. 다만 아래 정보는 외부 서비스를 통해 처리됩니다.',
          '방문 통계 (Google Analytics, Microsoft Clarity): 방문한 페이지와 시각, 유입 경로, 브라우저·기기 종류, 대략적인 지역, 쿠키 식별자, 클릭·스크롤 등 화면 사용 기록, 테스트 시작·완료, 고른 이어폰 모델과 마지막 비교에서 고른 쪽. 서비스 개선과 이용 통계에 씁니다. IP 주소는 접속 과정에서 각 서비스에 전달됩니다.',
          '문의 (Formspree): 문의 내용과 선택 입력한 이메일 주소. 답변에만 씁니다.',
          '사이트 제공 (Cloudflare): 접속 과정에서 IP 주소 등 접속 기록이 처리될 수 있습니다. 사이트 전송과 보안에 필요합니다.',
        ],
      },
      {
        heading: '2. 기기 안에서만 처리하는 정보',
        body: [
          '업로드한 음악 파일과 마이크 테스트 소리는 브라우저 안에서만 처리하며 서버로 보내지 않습니다.',
          '테스트 결과(EQ 값), 언어·테마·쿠키 선택은 브라우저 저장소(Local Storage 등)에만 저장됩니다. 브라우저에서 사이트 데이터를 지우면 함께 삭제됩니다. 결과 공유 링크에는 기기 이름과 EQ 값이 들어 있으므로 링크를 받은 사람은 볼 수 있습니다.',
        ],
      },
      {
        heading: '3. 보관 기간과 파기',
        body: [
          'Google Analytics의 사용자 단위 데이터는 속성 설정에 따라 2개월 또는 14개월, Microsoft Clarity의 화면 기록은 약 30일(일부 기록과 히트맵은 최대 9개월) 보관된 뒤 각 서비스에서 삭제됩니다.',
          '문의 내용은 답변을 마치고 더 필요하지 않으면 삭제합니다. 그 전에도 요청하면 삭제합니다.',
        ],
      },
      {
        heading: '4. 처리 위탁과 국외 이전',
        body: [
          '위 정보는 접속하거나 문의를 보낼 때 네트워크를 통해 다음 업체로 전송되어 미국 등에서 처리됩니다. 정보를 판매하지 않습니다.',
          'Google LLC (미국): 방문 통계 — https://policies.google.com/privacy',
          'Microsoft Corporation (미국): 방문 통계 — https://privacy.microsoft.com/privacystatement',
          'Formspree, Inc. (미국): 문의 접수 — https://formspree.io/legal/privacy-policy',
          'Cloudflare, Inc. (미국): 사이트 호스팅 — https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        heading: '5. 쿠키와 거부 방법',
        body: [
          '유럽경제지역·영국·스위스에서 접속한 것으로 보이면 동의하기 전까지 통계 도구를 불러오지 않습니다. 다른 지역에서는 기본으로 사용하며, 화면 아래쪽의 "쿠키 설정"에서 언제든 거부하거나 선택을 바꿀 수 있습니다. 거부해도 모든 기능을 쓸 수 있습니다.',
          '브라우저 설정에서 쿠키를 막거나 Google의 차단 도구(https://tools.google.com/dlpage/gaoptout)를 쓸 수도 있습니다.',
        ],
      },
      {
        heading: '6. 광고 (Google AdSense)',
        body: [
          '현재 이 사이트는 광고를 게재하지 않습니다. 앞으로 Google AdSense 광고를 게재하면 이 방침을 고쳐 알리고, 필요한 지역에서는 먼저 동의를 받습니다.',
          '광고를 게재하는 경우 Google을 포함한 제3자 공급업체는 쿠키를 사용하여 사용자가 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 게재할 수 있습니다. 맞춤 광고는 Google 광고 설정(https://adssettings.google.com)이나 www.aboutads.info/choices 에서 해제할 수 있습니다.',
        ],
      },
      {
        heading: '7. 이용자의 권리와 문의처',
        body: [
          '자신의 정보에 대한 열람·정정·삭제·처리 정지를 요청할 수 있습니다. 로그인이 없어 통계 기록은 누구의 것인지 확인하지 못할 수 있습니다.',
          '개인정보 보호 담당: EQ FreeSet 운영자. "개발자와 소통" 페이지(/contact)로 연락해 주세요. 만 14세 미만은 보호자의 동의 없이 이메일 주소를 입력하지 말아 주세요.',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    effectiveDate: 'Effective January 1, 2027 (previous version: May 1, 2026)',
    sections: [
      {
        heading: '1. What Is Processed and Why',
        body: [
          'EQ FreeSet has no accounts or login. The following information is processed through external services.',
          'Visit statistics (Google Analytics, Microsoft Clarity): pages and times visited, referrer, browser and device type, approximate region, cookie identifiers, on-page usage such as clicks and scrolling, test starts and completions, the earphone model you choose, and which side you pick in the final comparison. Used to improve the service and measure usage. Your IP address is transmitted to these services when you connect.',
          'Contact form (Formspree): your message and, if you enter one, your email address. Used only to reply.',
          'Site delivery (Cloudflare): connection logs such as IP addresses may be processed to deliver and secure the site.',
        ],
      },
      {
        heading: '2. What Stays on Your Device',
        body: [
          'Music files you upload and microphone test audio are processed only in your browser and are never sent to a server.',
          'Test results (EQ values) and your language, theme and cookie choices are kept only in browser storage. Clearing site data removes them. A shared result link contains the device name and EQ values, so anyone with the link can see them.',
        ],
      },
      {
        heading: '3. Retention',
        body: [
          'User-level Google Analytics data is kept for 2 or 14 months depending on the property setting. Microsoft Clarity recordings are kept for about 30 days (some recordings and heatmaps for up to 9 months). Each service then deletes them.',
          'Contact messages are deleted once they have been answered and are no longer needed, or earlier if you ask.',
        ],
      },
      {
        heading: '4. Service Providers and International Transfers',
        body: [
          'The information above is sent over the network to these companies when you visit or submit the form, and is processed in the United States and other countries. We do not sell your information.',
          'Google LLC (USA): visit statistics — https://policies.google.com/privacy',
          'Microsoft Corporation (USA): visit statistics — https://privacy.microsoft.com/privacystatement',
          'Formspree, Inc. (USA): contact form — https://formspree.io/legal/privacy-policy',
          'Cloudflare, Inc. (USA): site hosting — https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        heading: '5. Cookies and Your Choices',
        body: [
          'If you appear to be visiting from the European Economic Area, the UK or Switzerland, analytics tools are not loaded until you agree. Elsewhere they are on by default, and you can decline or change your choice at any time under "Cookie Settings" at the bottom of the page. Everything works the same if you decline.',
          'You can also block cookies in your browser settings or use Google’s opt-out tool (https://tools.google.com/dlpage/gaoptout).',
        ],
      },
      {
        heading: '6. Advertising (Google AdSense)',
        body: [
          'This site does not currently show ads. If Google AdSense ads are added, we will update this policy and ask for consent first where it is required.',
          'When ads are shown, third-party vendors, including Google, may use cookies to serve ads based on your visits to this and other websites. You can turn off personalized ads in Google Ads Settings (https://adssettings.google.com) or at www.aboutads.info/choices.',
        ],
      },
      {
        heading: '7. Your Rights and Contact',
        body: [
          'You may ask to access, correct, delete or restrict the processing of your information, withdraw consent, or complain to your local data protection authority. Because there is no login, we may be unable to tell which statistics belong to you.',
          'Contact: the operator of EQ FreeSet, through the Contact page (/contact). If you are under 14, please do not enter an email address without a guardian’s consent.',
        ],
      },
    ],
  },
  zh: {
    title: '隐私政策',
    effectiveDate: '生效日期：2027年1月1日（上一版本：2026年5月1日）',
    sections: [
      {
        heading: '1. 处理的信息与目的',
        body: [
          'EQ FreeSet不要求注册或登录，但以下信息会通过外部服务处理。',
          '访问统计（Google Analytics、Microsoft Clarity）：访问的页面与时间、来源、浏览器与设备类型、大致地区、Cookie标识符、点击和滚动等页面使用记录、测试的开始与完成、所选的耳机型号，以及最后比较中的选择。用于改进服务和统计使用情况。连接时IP地址会传送给这些服务。',
          '联系表单（Formspree）：留言内容，以及您选填的邮箱地址。仅用于回复。',
          '网站传输（Cloudflare）：为传输和保护网站，可能处理IP地址等连接记录。',
        ],
      },
      {
        heading: '2. 仅在您的设备上处理的信息',
        body: [
          '您上传的音乐文件和麦克风测试声音仅在浏览器内处理，不会发送到服务器。',
          '测试结果（EQ数值）以及语言、主题和Cookie选择仅保存在浏览器存储中，清除网站数据即会删除。分享链接包含设备名称和EQ数值，收到链接的人可以看到。',
        ],
      },
      {
        heading: '3. 保存期限',
        body: [
          'Google Analytics的用户级数据按媒体资源设置保存2个月或14个月；Microsoft Clarity的录制内容保存约30天（部分录制和热图最长9个月），之后由各服务删除。',
          '联系内容在回复完毕且不再需要后删除，您也可以要求提前删除。',
        ],
      },
      {
        heading: '4. 委托处理与跨境传输',
        body: [
          '当您访问网站或提交表单时，上述信息会通过网络发送给以下公司，并在美国等地处理。我们不出售您的信息。',
          'Google LLC（美国）：访问统计 — https://policies.google.com/privacy',
          'Microsoft Corporation（美国）：访问统计 — https://privacy.microsoft.com/privacystatement',
          'Formspree, Inc.（美国）：联系表单 — https://formspree.io/legal/privacy-policy',
          'Cloudflare, Inc.（美国）：网站托管 — https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        heading: '5. Cookie与拒绝方法',
        body: [
          '如果您看起来是从欧洲经济区、英国或瑞士访问，在您同意之前不会加载统计工具。其他地区默认启用，您可随时在页面底部的"Cookie设置"中拒绝或更改选择。拒绝后所有功能仍可正常使用。',
          '您也可以在浏览器设置中阻止Cookie，或使用Google的停用工具（https://tools.google.com/dlpage/gaoptout）。',
        ],
      },
      {
        heading: '6. 广告（Google AdSense）',
        body: [
          '本网站目前不展示广告。今后如投放Google AdSense广告，我们会更新本政策，并在需要的地区事先征得同意。',
          '投放广告时，包括Google在内的第三方供应商可能使用Cookie，根据您对本网站及其他网站的访问记录展示广告。您可以在Google广告设置（https://adssettings.google.com）或 www.aboutads.info/choices 停用个性化广告。',
        ],
      },
      {
        heading: '7. 您的权利与联系方式',
        body: [
          '您可以要求查阅、更正、删除您的信息或停止处理。由于没有登录功能，我们可能无法确认哪些统计记录属于您。',
          '联系人：EQ FreeSet运营者，请通过"联系开发者"页面（/contact）联系。未满14周岁者请勿在未经监护人同意的情况下填写邮箱。',
        ],
      },
    ],
  },
  ja: {
    title: 'プライバシーポリシー',
    effectiveDate: '施行日：2027年1月1日（前回の施行日：2026年5月1日）',
    sections: [
      {
        heading: '1. 取り扱う情報と目的',
        body: [
          'EQ FreeSetは会員登録やログインを必要としません。ただし、以下の情報は外部サービスを通じて処理されます。',
          'アクセス統計（Google Analytics、Microsoft Clarity）：閲覧したページと日時、参照元、ブラウザ・端末の種類、おおよその地域、Cookie識別子、クリックやスクロールなどの画面利用記録、テストの開始・完了、選択したイヤホンの機種、最終比較で選んだ側。サービス改善と利用統計に使用します。IPアドレスは接続時に各サービスへ送信されます。',
          'お問い合わせ（Formspree）：お問い合わせ内容と、任意で入力したメールアドレス。返信のみに使用します。',
          'サイトの配信（Cloudflare）：サイトの配信と保護のため、IPアドレスなどの接続記録が処理される場合があります。',
        ],
      },
      {
        heading: '2. 端末内だけで処理する情報',
        body: [
          'アップロードした音楽ファイルとマイクテストの音声はブラウザ内だけで処理し、サーバーには送信しません。',
          'テスト結果（EQ値）と、言語・テーマ・Cookieの選択はブラウザのストレージにのみ保存されます。サイトデータを消去すると削除されます。結果の共有リンクには機器名とEQ値が含まれるため、リンクを受け取った人は閲覧できます。',
        ],
      },
      {
        heading: '3. 保存期間と削除',
        body: [
          'Google Analyticsのユーザー単位のデータはプロパティの設定により2か月または14か月、Microsoft Clarityの画面記録は約30日（一部の記録とヒートマップは最長9か月）保存された後、各サービスで削除されます。',
          'お問い合わせ内容は、返信が終わり不要になった時点で削除します。それ以前でもご依頼があれば削除します。',
        ],
      },
      {
        heading: '4. 外部送信先と国外移転',
        body: [
          '上記の情報は、サイトの閲覧時またはフォームの送信時にネットワークを通じて以下の事業者へ送信され、米国などで処理されます。情報の販売は行いません。',
          'Google LLC（米国）：アクセス統計 — https://policies.google.com/privacy',
          'Microsoft Corporation（米国）：アクセス統計 — https://privacy.microsoft.com/privacystatement',
          'Formspree, Inc.（米国）：お問い合わせの受付 — https://formspree.io/legal/privacy-policy',
          'Cloudflare, Inc.（米国）：サイトのホスティング — https://www.cloudflare.com/privacypolicy/',
        ],
      },
      {
        heading: '5. Cookieと拒否の方法',
        body: [
          '欧州経済領域・英国・スイスからのアクセスと見られる場合、同意いただくまで解析ツールを読み込みません。その他の地域では初期設定で使用し、ページ下部の「Cookie設定」からいつでも拒否・変更できます。拒否してもすべての機能を使えます。',
          'ブラウザの設定でCookieをブロックするか、Googleのオプトアウトツール（https://tools.google.com/dlpage/gaoptout）を利用することもできます。',
        ],
      },
      {
        heading: '6. 広告（Google AdSense）',
        body: [
          '現在、本サイトは広告を掲載していません。今後Google AdSenseの広告を掲載する場合は本ポリシーを更新してお知らせし、必要な地域では事前に同意を得ます。',
          '広告を掲載する場合、Googleなどの第三者配信事業者がCookieを使用し、本サイトや他のサイトへのアクセス情報に基づいて広告を配信することがあります。パーソナライズ広告は、Googleの広告設定（https://adssettings.google.com）または www.aboutads.info/choices で無効にできます。',
        ],
      },
      {
        heading: '7. 利用者の権利とお問い合わせ先',
        body: [
          'ご自身の情報の開示・訂正・削除・利用停止を求めることができます。ログイン機能がないため、統計記録がどなたのものか確認できない場合があります。',
          '担当：EQ FreeSet運営者。「開発者に連絡」ページ（/contact）からご連絡ください。14歳未満の方は、保護者の同意なしにメールアドレスを入力しないでください。',
        ],
      },
    ],
  },
}

export default function PrivacyContent() {
  const { lang } = useLanguage()
  const c = CONTENT[lang] ?? CONTENT.ko

  return (
    <main className="min-h-screen container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">{c.title}</h1>
      <p className="text-muted-foreground text-sm mb-8">{c.effectiveDate}</p>
      <Card>
        <CardContent className="p-6 prose dark:prose-invert max-w-none space-y-6">
          {c.sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-bold mb-2">{section.heading}</h2>
              {section.body.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </section>
          ))}
        </CardContent>
      </Card>
    </main>
  )
}
