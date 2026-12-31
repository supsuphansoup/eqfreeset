// 배포되는 라이브러리의 라이선스 원문을 public/third-party-notices.txt로 모은다.
// 의존성을 추가하거나 올린 뒤 실행: npm run notices
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// 빌드·서버에서만 쓰여 방문자에게 전달되지 않는 패키지
const SKIP = /^(@img\/|sharp$|@next\/swc|caniuse-lite$|postcss$|detect-libc$|semver$|source-map-js$|picocolors$|nanoid$|baseline-browser-mapping$|@types\/|typescript$|@playwright\/|playwright)/

const paths = execSync('npm ls --omit=dev --all --parseable', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  .split(/\r?\n/).filter((p) => p.includes('node_modules'))

const packages = new Map()
for (const dir of paths) {
  const { name, version, license, author } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  if (SKIP.test(name)) continue
  const file = readdirSync(dir).find((f) => /^licen[sc]e(\.|$)/i.test(f))
  const text = file ? readFileSync(join(dir, file), 'utf8').trim()
    : `License: ${license}${license === 'MIT' ? ' (see the MIT License text under AutoEq above)' : ''}${author ? `\nAuthor: ${typeof author === 'string' ? author : author.name}` : ''}`
  packages.set(`${name}@${version}`, text)
}

const extra = existsSync('scripts/extra-notices.txt') ? readFileSync('scripts/extra-notices.txt', 'utf8').trim() : ''
const body = [...packages].sort(([a], [b]) => a.localeCompare(b)).map(([id, text]) => `${id}\n\n${text}`)
const line = `\n\n${'-'.repeat(72)}\n\n`
writeFileSync('public/third-party-notices.txt', `${['EQ FreeSet - Third-party notices', extra, ...body].filter(Boolean).join(line)}\n`)
console.log(`${packages.size} packages`)
