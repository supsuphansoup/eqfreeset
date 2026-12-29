import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(__dirname, '..')

function pngSize(file: string) {
  const buf = readFileSync(file)
  expect(buf.subarray(1, 4).toString('ascii')).toBe('PNG')
  return `${buf.readUInt32BE(16)}x${buf.readUInt32BE(20)}`
}

test('manifest icons are real PNGs matching their declared sizes, with a maskable icon', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'public/manifest.json'), 'utf8'))
  for (const icon of manifest.icons) {
    expect(pngSize(join(root, 'public', icon.src))).toBe(icon.sizes)
  }
  expect(manifest.icons.some((icon: { purpose: string }) => icon.purpose === 'maskable')).toBe(true)
})

test('favicon is an SVG and the apple touch icon is 180px', () => {
  expect(readFileSync(join(root, 'src/app/icon.svg'), 'utf8')).toContain('<svg')
  expect(pngSize(join(root, 'src/app/apple-icon.png'))).toBe('180x180')
})

test('share image matches the 1200x630 size declared in metadata', () => {
  expect(pngSize(join(root, 'public/og-image.png'))).toBe('1200x630')
})
