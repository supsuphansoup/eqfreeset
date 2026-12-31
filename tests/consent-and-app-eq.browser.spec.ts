import { test, expect, type Page } from '@playwright/test'

// 서비스 워커를 거친 요청은 page.route에 잡히지 않아 '요청 없음'을 확인할 수 없다
test.use({ serviceWorkers: 'block' })

/** 실제 통계 서버로는 보내지 않고, 요청하려 한 주소만 모은다 */
async function collectAnalytics(page: Page) {
  const urls: string[] = []
  await page.route(/googletagmanager\.com|google-analytics\.com|clarity\.ms|googlesyndication\.com/, (route) => {
    urls.push(route.request().url())
    return route.abort()
  })
  return urls
}

const events = (page: Page) => page.evaluate(() =>
  ((window as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? []).filter((e) => e[0] === 'event').map((e) => e[1]))

test.describe('visitors in Europe', () => {
  test.use({ timezoneId: 'Europe/Berlin' })

  test('load no analytics before consent, and remember a refusal', async ({ page }) => {
    const urls = await collectAnalytics(page)
    await page.goto('/en/')
    const banner = page.getByRole('region', { name: 'Analytics cookies' })
    await expect(banner).toBeVisible()
    expect(urls).toEqual([])
    await banner.getByRole('button', { name: 'Decline' }).click()
    await expect(banner).toBeHidden()
    await page.reload()
    await expect(page.getByRole('button', { name: 'Cookie Settings' })).toBeVisible()
    await expect(banner).toBeHidden()
    expect(urls).toEqual([])

    await page.getByRole('button', { name: 'Cookie Settings' }).click()
    await banner.getByRole('button', { name: 'Accept' }).click()
    await expect.poll(() => [...urls].sort()).toEqual([
      'https://www.clarity.ms/tag/wjkoxkdhez', 'https://www.googletagmanager.com/gtag/js?id=G-0PPLGZP5EM',
    ])
  })
})

test('visitors elsewhere get analytics by default and can turn them off', async ({ page }) => {
  const urls = await collectAnalytics(page)
  await page.goto('/')
  await expect.poll(() => urls.length).toBe(2)
  await expect(page.getByRole('region', { name: '방문 통계 쿠키 설정' })).toBeHidden()
  await page.getByRole('button', { name: '쿠키 설정' }).click()
  await page.getByRole('region', { name: '방문 통계 쿠키 설정' }).getByRole('button', { name: '거부' }).click()
  urls.length = 0
  await page.reload()
  await expect(page.getByRole('button', { name: '쿠키 설정' })).toBeVisible()
  expect(urls).toEqual([])
})

test('device page shows app values first and starts the test with that device', async ({ page }) => {
  await collectAnalytics(page)
  await page.goto('/en/eq/sony-wh-1000xm6/')
  const quick = page.getByRole('region', { name: 'Values for the Sony Sound Connect app' })
  await expect(quick).toBeInViewport()
  await expect(quick.locator('dd')).toHaveText(['-5', '-2', '-3', '-1', '-1', '+3', '-1', '-1', '+5', '-10'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

  await quick.getByRole('link', { name: 'Start the test with this device' }).click()
  await expect(page).toHaveURL(/\/en\/test\/$/)
  await expect(page.getByText('WH-1000XM6')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Audio for testing')
  expect(await events(page)).toContain('device_cta_click')
  await page.getByRole('button', { name: /sample/i }).first().click()
  await expect(page.getByText('The sample tracks were created with Suno AI.').first()).toBeVisible()
})

test('an unknown device in the address falls back to the device list', async ({ page }) => {
  await collectAnalytics(page)
  await page.goto('/test/?device=not-a-device')
  await expect(page).toHaveURL(/\/test\/$/)
  await expect(page.getByPlaceholder(/./).first()).toBeVisible()
})
