import type { EQBand } from './audio-store'
import { EQ_Q } from './eq-processing'

export function measureChannels(channels: Float32Array[]) {
  let sum = 0, peak = 0, count = 0
  for (const channel of channels) {
    for (const sample of channel) {
      sum += sample * sample
      peak = Math.max(peak, Math.abs(sample))
    }
    count += channel.length
  }
  return { rms: Math.sqrt(sum / Math.max(1, count)), peak }
}

// Integrated loudness (LUFS) of a mono or stereo clip per ITU-R BS.1770: K-weighting,
// 400 ms blocks with 75% overlap, then the -70 LUFS and -10 LU gates.
export function measureLoudness(channels: Float32Array[], sampleRate: number) {
  const biquad = (frequency: number, q: number, shelfDb: number | null) => {
    const k = Math.tan(Math.PI * frequency / sampleRate), a0 = 1 + k / q + k * k
    const feedback = [2 * (k * k - 1) / a0, (1 - k / q + k * k) / a0]
    if (shelfDb === null) return [1, -2, 1, ...feedback]
    const high = Math.pow(10, shelfDb / 20), middle = Math.pow(high, 0.4996667741545416)
    return [(high + middle * k / q + k * k) / a0, 2 * (k * k - high) / a0, (high - middle * k / q + k * k) / a0, ...feedback]
  }
  // Analog prototypes behind the 48 kHz coefficients in the Recommendation, so other rates match too.
  const [s0, s1, s2, s3, s4] = biquad(1681.974450955533, 0.7071752369554196, 3.999843853973347)
  const [h0, h1, h2, h3, h4] = biquad(38.13547087602444, 0.5003270373238773, null)
  const length = channels[0]?.length ?? 0
  const step = Math.max(1, Math.round(sampleRate * 0.1))
  const energy = new Float64Array(Math.ceil(length / step)) // summed over channels per 100 ms
  for (const channel of channels) {
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0
    for (let i = 0; i < length; i++) {
      const x = channel[i]
      const y = s0 * x + s1 * x1 + s2 * x2 - s3 * y1 - s4 * y2
      const z = h0 * y + h1 * y1 + h2 * y2 - h3 * z1 - h4 * z2
      x2 = x1; x1 = x; y2 = y1; y1 = y; z2 = z1; z1 = z
      energy[Math.floor(i / step)] += z * z
    }
  }
  const blocks: number[] = []
  if (length < 4 * step) blocks.push(energy.reduce((sum, e) => sum + e, 0) / Math.max(1, length)) // too short to gate
  else for (let i = 0; (i + 4) * step <= length; i++) blocks.push((energy[i] + energy[i + 1] + energy[i + 2] + energy[i + 3]) / (4 * step))
  const lufs = (power: number) => -0.691 + 10 * Math.log10(power)
  const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length
  const audible = blocks.filter(power => lufs(power) > -70)
  if (!audible.length) return -Infinity
  const gate = lufs(mean(audible)) - 10
  return lufs(mean(audible.filter(power => lufs(power) > gate)))
}

// Match perceived loudness without boosting either candidate, so the louder one is not
// preferred just for being louder. Equal RMS left bass-heavy curves audibly quieter.
export function matchComparisonLevels(a: Float32Array[], b: Float32Array[], sampleRate: number) {
  const am = measureChannels(a), bm = measureChannels(b)
  const al = measureLoudness(a, sampleRate), bl = measureLoudness(b, sampleRate)
  if (![am.rms, bm.rms, am.peak, bm.peak, al, bl].every(Number.isFinite) || Math.min(am.rms, bm.rms) < 1e-6) {
    throw new Error('comparison-silent')
  }
  const target = Math.min(al, bl)
  const aLevel = Math.pow(10, (target - al) / 20), bLevel = Math.pow(10, (target - bl) / 20)
  const headroom = Math.min(1, Math.pow(10, -1 / 20) / Math.max(am.peak * aLevel, bm.peak * bLevel))
  return { aLevel: aLevel * headroom, bLevel: bLevel * headroom }
}

async function renderCandidate(buffer: AudioBuffer, bands: EQBand[], start: number, duration: number, sampleRate: number) {
  const offline = new OfflineAudioContext(buffer.numberOfChannels, Math.ceil(duration * sampleRate), sampleRate)
  const source = offline.createBufferSource()
  source.buffer = buffer
  let previous: AudioNode = source
  for (const band of bands) {
    const filter = offline.createBiquadFilter()
    filter.type = band.type
    filter.frequency.value = Math.min(band.frequency, sampleRate * 0.499)
    filter.Q.value = EQ_Q
    filter.gain.value = band.gain
    previous.connect(filter)
    previous = filter
  }
  previous.connect(offline.destination)
  source.start(0, start, duration)
  const rendered = await offline.startRendering()
  // Identical 10 ms edge fades avoid click cues from abrupt starts/stops.
  const fade = Math.min(Math.round(sampleRate * 0.01), Math.floor(rendered.length / 2))
  for (let c = 0; c < rendered.numberOfChannels; c++) {
    const data = rendered.getChannelData(c)
    for (let i = 0; i < fade; i++) {
      data[i] *= i / fade
      data[data.length - 1 - i] *= i / fade
    }
  }
  return rendered
}

// Retain only the latest pair for each source buffer. Replays use identical PCM.
const cache = new WeakMap<AudioBuffer, { key: string; value: Promise<{ A: AudioBuffer; B: AudioBuffer }> }>()

export function prepareComparison(buffer: AudioBuffer, a: EQBand[], b: EQBand[], start: number, duration: number, sampleRate: number) {
  const safeStart = Math.max(0, Math.min(start, buffer.duration - 0.01))
  const safeDuration = Math.min(10, duration, buffer.duration - safeStart)
  if (!Number.isFinite(safeStart) || !Number.isFinite(safeDuration) || safeDuration <= 0) throw new Error('comparison-silent')
  const key = JSON.stringify([a, b, safeStart, safeDuration, sampleRate])
  const existing = cache.get(buffer)
  if (existing?.key === key) return existing.value
  const value = Promise.all([
    renderCandidate(buffer, a, safeStart, safeDuration, sampleRate),
    renderCandidate(buffer, b, safeStart, safeDuration, sampleRate),
  ]).then(([A, B]) => {
    const channels = (audio: AudioBuffer) => Array.from({ length: audio.numberOfChannels }, (_, c) => audio.getChannelData(c))
    const ac = channels(A), bc = channels(B)
    const { aLevel, bLevel } = matchComparisonLevels(ac, bc, sampleRate)
    for (const [data, gain] of [[ac, aLevel], [bc, bLevel]] as const) {
      for (const channel of data) for (let i = 0; i < channel.length; i++) channel[i] *= gain
    }
    return { A, B }
  }).catch(error => {
    if (cache.get(buffer)?.key === key) cache.delete(buffer)
    throw error
  })
  cache.set(buffer, { key, value })
  return value
}
