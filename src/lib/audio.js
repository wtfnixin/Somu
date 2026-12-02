import { Howl, Howler } from 'howler'

/**
 * Generates a gentle, warm lo-fi Rhodes/music-box WAV blob URL in memory
 * so Howler.js works cleanly out-of-the-box with zero 404 console errors
 * before real MP3 files are dropped into `public/audio/`.
 */
function createWarmSynthWavUrl(notes, stepSec = 0.55, volumeScale = 0.2) {
  const sampleRate = 22050
  const totalDuration = notes.length * stepSec + 1.2
  const numSamples = Math.floor(sampleRate * totalDuration)
  const buffer = new ArrayBuffer(44 + numSamples * 2)
  const view = new DataView(buffer)

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i))
    }
  }

  writeStr(0, 'RIFF')
  view.setUint32(4, 36 + numSamples * 2, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeStr(36, 'data')
  view.setUint32(40, numSamples * 2, true)

  const samples = new Float32Array(numSamples)

  notes.forEach((freq, idx) => {
    if (!freq) return
    const startSample = Math.floor(idx * stepSec * sampleRate)
    const noteDur = stepSec * 2.1
    const noteLen = Math.floor(noteDur * sampleRate)
    for (let i = 0; i < noteLen && startSample + i < numSamples; i += 1) {
      const t = i / sampleRate
      const attack = Math.min(1, t / 0.045)
      const decay = Math.exp(-t * 2.3)
      const fundamental = Math.sin(2 * Math.PI * freq * t)
      const harmonic = 0.25 * Math.sin(2 * Math.PI * freq * 2 * t)
      const warmth = 0.1 * Math.sin(2 * Math.PI * (freq * 0.5) * t)
      samples[startSample + i] += (fundamental + harmonic + warmth) * attack * decay * volumeScale
    }
  })

  for (let i = 0; i < numSamples; i += 1) {
    const clamped = Math.max(-0.92, Math.min(0.92, samples[i]))
    view.setInt16(44 + i * 2, clamped * 32767, true)
  }

  const blob = new Blob([buffer], { type: 'audio/wav' })
  return URL.createObjectURL(blob)
}

const DEMO_MELODIES = {
  ambient: [
    261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23,
    440.0, 523.25, 440.0, 349.23, 329.63, 392.0, 493.88, 587.33,
  ],
  track0: [
    293.66, 369.99, 440.0, 554.37, 440.0, 369.99, 329.63, 440.0,
    493.88, 587.33, 554.37, 440.0, 392.0, 493.88, 587.33, 440.0,
  ],
  track1: [
    261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63,
    220.0, 261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66,
  ],
  track2: [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 493.88,
    587.33, 523.25, 440.0, 392.0, 349.23, 440.0, 523.25, 440.0,
  ],
  track3: [
    246.94, 329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 293.66,
    261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 261.63,
  ],
  voice: [392.0, 440.0, 523.25, 659.25, 523.25, 392.0],
}

const cachedBlobUrls = {}

function getDemoUrl(key, stepSec = 0.55) {
  if (!cachedBlobUrls[key]) {
    const notes = DEMO_MELODIES[key] || DEMO_MELODIES.ambient
    cachedBlobUrls[key] = createWarmSynthWavUrl(notes, stepSec)
  }
  return cachedBlobUrls[key]
}

class AudioCoordinator {
  constructor() {
    this.ambientHowl = null
    this.trackHowl = null
    this.voiceHowl = null
    this.ambientPausedByOverlay = false
    this.volume = 0.55
  }

  setGlobalVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol))
    Howler.volume(this.volume)
  }

  initAmbient(sourceUrl) {
    if (this.ambientHowl) return this.ambientHowl
    const src = sourceUrl || getDemoUrl('ambient', 0.65)
    this.ambientHowl = new Howl({
      src: [src],
      format: sourceUrl ? undefined : ['wav'],
      loop: true,
      volume: 0.45,
    })
    return this.ambientHowl
  }

  startAmbient(sourceUrl) {
    const howl = this.initAmbient(sourceUrl)
    if (!howl.playing()) {
      howl.play()
    }
    this.ambientPausedByOverlay = false
  }

  toggleAmbient(sourceUrl) {
    const howl = this.initAmbient(sourceUrl)
    if (howl.playing()) {
      howl.pause()
      this.ambientPausedByOverlay = false
      return false
    }
    this.stopTrack()
    this.stopVoice()
    howl.play()
    return true
  }

  pauseAmbientForOverlay() {
    if (this.ambientHowl && this.ambientHowl.playing()) {
      this.ambientHowl.pause()
      this.ambientPausedByOverlay = true
    }
  }

  resumeAmbientIfPausedByOverlay() {
    if (this.ambientHowl && this.ambientPausedByOverlay && !this.ambientHowl.playing()) {
      this.ambientHowl.play()
      this.ambientPausedByOverlay = false
    }
  }

  playTrack(trackIndex, sourceUrl, callbacks = {}) {
    this.stopVoice()
    this.pauseAmbientForOverlay()
    if (this.trackHowl) {
      this.trackHowl.unload()
      this.trackHowl = null
    }
    const key = `track${trackIndex % 4}`
    const src = sourceUrl || getDemoUrl(key, 0.52)
    this.trackHowl = new Howl({
      src: [src],
      format: sourceUrl ? undefined : ['wav'],
      volume: 0.75,
      onload: () => callbacks.onLoad?.(this.trackHowl?.duration() || 0),
      onend: () => callbacks.onEnd?.(),
    })
    this.trackHowl.play()
    return this.trackHowl
  }

  pauseTrack() {
    if (this.trackHowl && this.trackHowl.playing()) {
      this.trackHowl.pause()
    }
  }

  resumeTrack() {
    if (this.trackHowl && !this.trackHowl.playing()) {
      this.stopVoice()
      this.pauseAmbientForOverlay()
      this.trackHowl.play()
    }
  }

  seekTrack(seconds) {
    if (this.trackHowl) {
      this.trackHowl.seek(seconds)
    }
  }

  getTrackProgress() {
    if (!this.trackHowl) return { seek: 0, duration: 0 }
    const seekVal = this.trackHowl.seek()
    return {
      seek: typeof seekVal === 'number' ? seekVal : 0,
      duration: this.trackHowl.duration() || 0,
    }
  }

  stopTrack() {
    if (this.trackHowl) {
      this.trackHowl.stop()
      this.trackHowl.unload()
      this.trackHowl = null
    }
  }

  playVoice(sourceUrl, onEnd) {
    this.stopTrack()
    this.pauseAmbientForOverlay()
    if (this.voiceHowl) {
      this.voiceHowl.unload()
      this.voiceHowl = null
    }
    const src = sourceUrl || getDemoUrl('voice', 0.5)
    this.voiceHowl = new Howl({
      src: [src],
      format: sourceUrl ? undefined : ['wav'],
      volume: 0.85,
      onend: () => {
        this.resumeAmbientIfPausedByOverlay()
        onEnd?.()
      },
    })
    this.voiceHowl.play()
  }

  stopVoice() {
    if (this.voiceHowl) {
      this.voiceHowl.stop()
      this.voiceHowl.unload()
      this.voiceHowl = null
    }
  }
}

export const audioManager = new AudioCoordinator()
