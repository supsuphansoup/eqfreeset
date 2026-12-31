/**
 * 방문 통계(Google Analytics, Microsoft Clarity)와 동의 처리
 * - 동의가 필요한 지역(EEA·영국·스위스)으로 보이면 동의하기 전까지 스크립트를 불러오지 않는다.
 * - 그 외 지역은 바로 불러오되, 푸터의 '쿠키 설정'에서 언제든 끌 수 있다.
 */
export const GA_ID = 'G-0PPLGZP5EM'
const CLARITY_ID = 'wjkoxkdhez'
const CONSENT_KEY = 'v2_analytics-consent'

export type Consent = 'granted' | 'denied'

type AnalyticsWindow = {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  [key: `ga-disable-${string}`]: boolean | undefined
}

// 시간대로만 추정하므로 넉넉하게 잡는다 (유럽 시간대 전체 + EU에 속한 섬·해외 영토)
const EXTRA_CONSENT_ZONES = new Set([
  'Arctic/Longyearbyen', 'Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Faroe', 'Atlantic/Faeroe',
  'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Iceland', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta',
  'America/Cayenne', 'America/Guadeloupe', 'America/Marigot', 'America/Martinique',
  'Indian/Mayotte', 'Indian/Reunion', 'GB', 'Eire', 'Portugal', 'Poland',
])

export function needsConsent(timeZone: string | undefined) {
  // 시간대를 알 수 없거나 UTC로 가려져 있으면 동의가 필요한 쪽으로 본다
  if (!timeZone || /^(Etc\/|UTC$|GMT$)/.test(timeZone)) return true
  return timeZone.startsWith('Europe/') || EXTRA_CONSENT_ZONES.has(timeZone)
}

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

/** 저장된 선택이 있으면 그대로, 없으면 지역에 따라 'granted' 또는 '아직 묻지 않음'(null) */
export function initialConsent(): Consent | null {
  const saved = readConsent()
  if (saved) return saved
  return needsConsent(Intl.DateTimeFormat().resolvedOptions().timeZone) ? null : 'granted'
}

let loaded = false

function addScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function sendConsent(w: AnalyticsWindow, consent: Consent, command: 'default' | 'update') {
  // 광고용 저장소와 개인 맞춤 광고는 쓰지 않는다
  w.gtag?.('consent', command, {
    analytics_storage: consent, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  })
  w.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: consent })
}

function load() {
  // 개발 서버에서 연 화면은 통계에 넣지 않는다
  if (loaded || process.env.NODE_ENV === 'development') return
  loaded = true
  const w = window as unknown as AnalyticsWindow
  const dataLayer = (w.dataLayer = w.dataLayer || [])
  // gtag는 배열이 아닌 arguments 객체를 받아야 명령으로 처리한다
  w.gtag = function gtag() {
    dataLayer.push(arguments)
  }
  const clarity: NonNullable<AnalyticsWindow['clarity']> = (...args) => { (clarity.q = clarity.q || []).push(args) }
  w.clarity = w.clarity || clarity

  sendConsent(w, 'granted', 'default')
  w.gtag('js', new Date())
  w.gtag('config', GA_ID)
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`)
}

function clearCookies() {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_clck|_clsk)/.test(n))
  const host = location.hostname
  const domains = ['', `;domain=${host}`, `;domain=.${host}`, `;domain=.${host.split('.').slice(-2).join('.')}`]
  for (const name of names) for (const domain of domains) document.cookie = `${name}=;max-age=0;path=/${domain}`
}

export function applyConsent(consent: Consent) {
  const w = window as unknown as AnalyticsWindow
  w[`ga-disable-${GA_ID}`] = consent === 'denied'
  if (consent === 'granted') {
    if (loaded) sendConsent(w, 'granted', 'update')
    else load()
    return
  }
  if (loaded) sendConsent(w, 'denied', 'update')
  clearCookies()
}

export function saveConsent(consent: Consent) {
  try { localStorage.setItem(CONSENT_KEY, consent) } catch { /* 저장이 막힌 환경에서는 이번 방문에만 적용 */ }
  applyConsent(consent)
}

export type AnalyticsEvent = 'device_cta_click' | 'eq_copy' | 'test_start' | 'test_complete' | 'eq_download' | 'result_share'

/** 동의하지 않았으면 아무것도 보내지 않는다. 파일 이름이나 입력 내용은 넘기지 말 것 */
export function track(event: AnalyticsEvent, params: Record<string, string | number | boolean> = {}) {
  const w = window as unknown as AnalyticsWindow
  if (w[`ga-disable-${GA_ID}`]) return
  w.gtag?.('event', event, params)
}

export const OPEN_CONSENT_EVENT = 'eqfreeset:open-consent'
