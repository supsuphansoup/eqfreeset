import { defineConfig } from '@playwright/test'

const selectedProjects = process.argv.filter(arg => arg.startsWith('--project='))
// 테스트 방문이 실제 통계에 섞이지 않도록 통계 서버 주소를 막는다 (서비스 워커의 요청도 막힌다)
const BLOCKED_HOSTS = ['*.google-analytics.com', '*.googletagmanager.com', '*.clarity.ms', '*.googlesyndication.com']
const launchOptions = { args: [`--host-resolver-rules=${BLOCKED_HOSTS.map(host => `MAP ${host} ~NOTFOUND`).join(',')}`] }
const unitOnly = selectedProjects.length === 1 && selectedProjects[0] === '--project=unit'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 90000,
  expect: { timeout: 10000 },
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4173', trace: 'retain-on-failure', actionTimeout: 15000, timezoneId: 'Asia/Seoul', launchOptions },
  projects: [
    { name: 'unit', testMatch: '**/*.unit.spec.ts', outputDir: 'test-results/unit' },
    { name: 'desktop', testMatch: '**/*.browser.spec.ts', use: { browserName: 'chromium', viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', testMatch: '**/*.browser.spec.ts', use: { browserName: 'chromium', viewport: { width: 320, height: 812 }, isMobile: true, hasTouch: true } },
  ],
  webServer: unitOnly ? undefined : {
    command: 'python tests/serve-static.py',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    stdout: 'ignore',
    stderr: 'ignore',
  },
})
