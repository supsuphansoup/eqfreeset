import { test, expect } from '@playwright/test'
import { matchComparisonLevels, measureChannels, measureLoudness } from '../src/lib/comparison-audio'
import { createCustomDevice, useAudioStore, useTestStore, type DeviceProfile } from '../src/lib/audio-store'
import { EQ_FREQUENCIES } from '../src/lib/eq-processing'
import { validBands } from '../src/lib/result-share'
import { getAllDevices } from '../src/lib/device-db'

const device = (): DeviceProfile => ({
  id: 'test-flat', brand: 'Test', name: 'Test', alias: [], version: 'test-v1',
  baseEQ: EQ_FREQUENCIES.map((frequency, i) => ({ frequency, gain: 0, type: i === 0 ? 'lowshelf' : i === 9 ? 'highshelf' : 'peaking' })),
})

function startTest() {
  useTestStore.getState().resetTest()
  useTestStore.getState().setSelectedDevice(device())
  useTestStore.setState({ currentStep: 'test' })
}

const tone = (frequency: number, amplitude: number, sampleRate = 48000, seconds = 2) =>
  Float32Array.from({ length: sampleRate * seconds }, (_, i) => amplitude * Math.sin(2 * Math.PI * frequency * i / sampleRate))

test('loudness follows ITU-R BS.1770 at every common sample rate', () => {
  for (const rate of [44100, 48000, 96000]) {
    // Reference point of the Recommendation: a 0 dBFS 997 Hz sine in one channel reads -3.01 LUFS.
    expect(measureLoudness([tone(997, 1, rate)], rate)).toBeCloseTo(-3.01, 1)
    expect(measureLoudness([tone(997, 1, rate), tone(997, 1, rate)], rate)).toBeCloseTo(0, 1)
  }
  // Gating: silence after the music must not lower the reading.
  const padded = new Float32Array(48000 * 6)
  padded.set(tone(997, 0.5))
  expect(Math.abs(measureLoudness([padded], 48000) - measureLoudness([tone(997, 0.5)], 48000))).toBeLessThan(0.5)
  expect(measureLoudness([new Float32Array(48000)], 48000)).toBe(-Infinity)
})

test('comparison loudness matches across both channels without gain or sample clipping', () => {
  // Equal RMS would leave the bass-heavy side clearly quieter.
  const a = [tone(50, 0.9), tone(50, 0.9)], b = [tone(3000, 0.4), new Float32Array(96000)]
  const { aLevel, bLevel } = matchComparisonLevels(a, b, 48000)
  expect(aLevel).toBeLessThanOrEqual(1)
  expect(bLevel).toBeLessThanOrEqual(1)
  const apply = (channels: Float32Array[], gain: number) => channels.map(channel => channel.map(value => value * gain))
  const matchedA = apply(a, aLevel), matchedB = apply(b, bLevel)
  expect(measureLoudness(matchedA, 48000)).toBeCloseTo(measureLoudness(matchedB, 48000), 3)
  expect(Math.max(measureChannels(matchedA).peak, measureChannels(matchedB).peak)).toBeLessThanOrEqual(Math.pow(10, -1 / 20) + 1e-6)
  expect(Math.abs(20 * Math.log10(measureChannels(matchedA).rms / measureChannels(matchedB).rms))).toBeGreaterThan(3)
})

test('silence and non-finite samples cannot produce fabricated comparison levels', () => {
  for (const sample of [0, NaN, Infinity]) {
    expect(() => matchComparisonLevels([new Float32Array([sample])], [new Float32Array([0.2])], 48000)).toThrow('comparison-silent')
  }
})

test('unsure answers leave the device correction exactly as it was', () => {
  for (const profile of getAllDevices()) {
    if (!['sony-wh-1000xm6', 'apple-airpods-pro-3'].includes(profile.id)) continue
    startTest()
    useTestStore.getState().setSelectedDevice(profile)
    const { search } = useTestStore.getState()
    for (let i = 0; i < 12; i++) useTestStore.getState().processResponse('unsure')
    const state = useTestStore.getState()
    expect(state.search).toBe(search)
    expect(state.testResult).toMatchObject({ completedRounds: 12, earlyStop: false, finalEQ: profile.baseEQ })
    expect(state.testResult!.personalizationDelta.every(band => band.gain === 0)).toBe(true)
  }
})

test('new results retain independent base and final EQ snapshots and segment evidence', () => {
  startTest()
  useTestStore.getState().setManualMode(true)
  useTestStore.getState().setSelectedSegment({ start: 12, duration: 10 })
  for (let i = 0; i < 12; i++) useTestStore.getState().processResponse('similar')
  const state = useTestStore.getState(), result = state.testResult!
  expect(result).toMatchObject({ schemaVersion: 2, algorithmVersion: 'curve-v1', deviceVersion: 'test-v1' })
  expect(result).not.toHaveProperty('confidence')
  expect(result.responses[0]).toMatchObject({ segmentStart: 12, segmentDuration: 10 })
  const finalEQ = structuredClone(result.finalEQ)
  state.selectedDevice!.baseEQ[0].gain = 9
  expect(result.baseEQSnapshot![0].gain).toBe(0)
  expect(result.finalEQ).toEqual(finalEQ)
})

for (const polarity of [1, -1]) {
  test(`stereo analysis retains right-only and anti-phase signals (${polarity})`, async () => {
    const sampleRate = 24000, frames = sampleRate * 12
    const right = Float32Array.from({ length: frames }, (_, i) => 0.2 * Math.sin(2 * Math.PI * 4000 * i / sampleRate))
    const left = polarity === 1 ? new Float32Array(frames) : right.map(value => -value)
    useAudioStore.setState({ currentBuffer: { sampleRate, duration: 12, numberOfChannels: 2, getChannelData: (c: number) => c === 0 ? left : right } as AudioBuffer })
    try {
      const segments = await useAudioStore.getState().analyzeSegments()
      const scores = segments[0].axisScores
      expect(scores.brightness).toBeGreaterThan(0)
      expect(Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]).toBe('brightness')
    } finally { useAudioStore.setState({ currentBuffer: null }) }
  })
}

test('answers move the final EQ towards the preferred sound', () => {
  const profile = getAllDevices().find(d => d.id === 'sony-wh-1000xm6')! // 16 kHz is already near -10 dB
  for (const direction of [-1, 1]) {
    startTest()
    useTestStore.getState().setSelectedDevice(profile)
    useTestStore.setState({ searchSeed: 7 })
    const bass = (curve: number[]) => (curve[0] + curve[1]) / 2 - curve.slice(2, 8).reduce((sum, gain) => sum + gain, 0) / 6
    for (let i = 0; i < 12; i++) {
      const { pair, processResponse } = useTestStore.getState()
      processResponse(direction * (bass(pair!.A) - bass(pair!.B)) > 0 ? 'A' : 'B')
    }
    const { finalEQ, baseEQSnapshot } = useTestStore.getState().testResult!
    const change = bass(finalEQ!.map(b => b.gain)) - bass(baseEQSnapshot!.map(b => b.gain))
    expect(change * direction).toBeGreaterThan(2)
    expect(finalEQ!.every(b => Math.abs(b.gain) <= 10)).toBe(true)
  }
})

test('a device that is not in the list can be tested from scratch', () => {
  useTestStore.getState().resetTest()
  useTestStore.getState().setSelectedDevice(createCustomDevice(`  ${'긴 이름'.repeat(40)}  `))
  useTestStore.setState({ currentStep: 'test' })
  finishSearch()
  const result = useTestStore.getState().testResult!
  expect(result.deviceId).toBe('custom')
  expect(result.deviceName!.length).toBeLessThanOrEqual(60)
  expect(result.baseEQSnapshot!.every(b => b.gain === 0)).toBe(true)
  expect(validBands(result.finalEQ)).toBe(true)
  expect(validBands(result.personalizationDelta)).toBe(true)
})

function finishSearch() {
  while (useTestStore.getState().currentStep === 'test') {
    const { pair, processResponse } = useTestStore.getState()
    processResponse(pair!.A[0] > pair!.B[0] ? 'A' : 'B')
  }
}

for (const flipped of [false, true]) for (const choice of ['A', 'B', 'unsure'] as const) {
  test(`final review saves the actual selected EQ (${flipped}, ${choice})`, () => {
    startTest()
    useTestStore.getState().setManualMode(true)
    useTestStore.getState().setSelectedSegment({ start: 3, duration: 10 })
    finishSearch()
    useTestStore.setState({ reviewFlipped: flipped })
    const draft = useTestStore.getState().testResult!
    const proposed = structuredClone(draft.finalEQ!)
    expect(useTestStore.getState().isTestComplete).toBe(false)
    useTestStore.getState().confirmResult(choice)
    const result = useTestStore.getState().testResult!
    const expected = choice === 'unsure' ? 'unsure' : (choice === 'A') === flipped ? 'personalized' : 'base'
    expect(result.finalReview).toEqual({ choice: expected, aIsPersonalized: flipped, segmentStart: 3, segmentDuration: 10 })
    expect(result.proposedEQ).toEqual(proposed)
    expect(result.finalEQ).toEqual(expected === 'base' ? result.baseEQSnapshot : proposed)
    expect(result.personalizationDelta.every(b => b.gain === 0)).toBe(expected === 'base')
    expect(useTestStore.getState().isTestComplete).toBe(true)
    useTestStore.getState().confirmResult(choice === 'A' ? 'B' : 'A')
    expect(useTestStore.getState().testResult).toBe(result)
    useTestStore.getState().undoLastResponse()
    expect(useTestStore.getState().currentStep).toBe('result')
  })
}

test('undo restores the exact evidence, candidates and segment even from final review', () => {
  startTest()
  useTestStore.getState().setSegments([
    { start: 5, duration: 10, energy: 1, label: 'first', axisScores: { bass: 1, warmth: 1, vocal: 1, brightness: 1 } },
    { start: 25, duration: 10, energy: 1, label: 'second', axisScores: { bass: 1, warmth: 1, vocal: 1, brightness: 1 } },
  ])
  for (let round = 1; round <= 12; round++) {
    const before = useTestStore.getState(), pair = before.pair, segment = before.getCurrentSegment()
    before.processResponse('B')
    useTestStore.getState().undoLastResponse()
    const restored = useTestStore.getState()
    expect(restored.search).toEqual(before.search)
    expect(restored.responses).toEqual(before.responses)
    expect(restored.currentRound).toBe(before.currentRound)
    expect(restored.currentAxis).toBe(before.currentAxis)
    expect(restored.pair).toEqual(pair)
    expect(restored.getCurrentSegment()).toEqual(segment)
    expect(restored.testResult).toBeNull()
    restored.processResponse('A')
  }
  expect(useTestStore.getState().currentStep).toBe('review')
})

test('additional comparisons preserve evidence, stop at 28 and reset back to 12', () => {
  startTest()
  for (const budget of [12, 20, 28]) {
    finishSearch()
    const before = useTestStore.getState()
    expect(before.responses).toHaveLength(budget)
    expect(before.testResult!.roundBudget).toBe(budget)
    before.extendTest()
    expect(useTestStore.getState().search).toBe(before.search)
    expect(useTestStore.getState().responses).toBe(before.responses)
    expect(useTestStore.getState().currentStep).toBe(budget < 28 ? 'test' : 'review')
  }
  useTestStore.getState().resetTestProgress()
  expect(useTestStore.getState().roundBudget).toBe(12)
  expect(useTestStore.getState().responses).toEqual([])
})
