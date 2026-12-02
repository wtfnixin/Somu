import { create } from 'zustand'
import { audioManager } from '../lib/audio'
import { content } from '../data/content'

const STORAGE_KEYS = {
  bucket: 'bday_os_bucket_checked_v1',
  openWhen: 'bday_os_open_when_v1',
  visited: 'bday_os_visited_apps_v1',
  theme: 'bday_os_theme_mode_v1',
  wallpaper: 'bday_os_wallpaper_v1',
}

function loadJson(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function saveJson(key, value) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore quota/storage errors
  }
}

const DEFAULT_WINDOWS = {
  welcome: {
    id: 'welcome',
    title: 'Welcome.txt',
    isOpen: false,
    isMinimized: false,
    zIndex: 21,
    defaultSize: { width: 520, height: 470 },
    defaultPosition: { x: 180, y: 56 },
    minWidth: 360,
    minHeight: 340,
  },
  letter: {
    id: 'letter',
    title: 'Letter.doc',
    isOpen: false,
    isMinimized: false,
    zIndex: 22,
    defaultSize: { width: 590, height: 540 },
    defaultPosition: { x: 240, y: 40 },
    minWidth: 380,
    minHeight: 380,
  },
  scrapbook: {
    id: 'scrapbook',
    title: 'Scrapbook',
    isOpen: false,
    isMinimized: false,
    zIndex: 23,
    activeTab: 'polaroids',
    defaultSize: { width: 720, height: 560 },
    defaultPosition: { x: 170, y: 36 },
    minWidth: 420,
    minHeight: 400,
  },
  mixtape: {
    id: 'mixtape',
    title: 'Mixtape.app',
    isOpen: false,
    isMinimized: false,
    zIndex: 24,
    defaultSize: { width: 540, height: 500 },
    defaultPosition: { x: 290, y: 64 },
    minWidth: 360,
    minHeight: 380,
  },
  someday: {
    id: 'someday',
    title: 'Someday.app',
    isOpen: false,
    isMinimized: false,
    zIndex: 25,
    activeTab: 'openwhen',
    defaultSize: { width: 640, height: 530 },
    defaultPosition: { x: 220, y: 52 },
    minWidth: 400,
    minHeight: 380,
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    isOpen: false,
    isMinimized: false,
    zIndex: 26,
    defaultSize: { width: 420, height: 430 },
    defaultPosition: { x: 320, y: 90 },
    minWidth: 320,
    minHeight: 340,
  },
}

const prefersReducedInitial =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const initialBootPhase = (() => {
  if (typeof window === 'undefined') return 'boot'
  try {
    return window.sessionStorage.getItem('bday_os_booted') === '1' ? 'login' : 'boot'
  } catch {
    return 'boot'
  }
})()

export const useOSStore = create((set, get) => ({
  phase: initialBootPhase,
  windows: DEFAULT_WINDOWS,
  focusedWindowId: null,
  topZIndex: 30,
  startMenuOpen: false,
  toast: null,

  wallpaper: loadJson(STORAGE_KEYS.wallpaper, 'blush'),
  themeMode: loadJson(STORAGE_KEYS.theme, 'paper'),
  reducedMotion: Boolean(prefersReducedInitial),
  volume: 0.55,
  isAmbientPlaying: false,

  mixtape: {
    trackIndex: 0,
    isPlaying: false,
    seek: 0,
    duration: 0,
  },
  playingVoiceId: null,

  visitedApps: loadJson(STORAGE_KEYS.visited, []),
  bucketChecked: loadJson(STORAGE_KEYS.bucket, []),
  openedOpenWhenIds: loadJson(STORAGE_KEYS.openWhen, []),
  letterUnsealed: false,
  letterEasyRead: false,
  easterEggOpen: false,

  setPhase: (phase) => {
    if (phase === 'login' && typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('bday_os_booted', '1')
      } catch {
        // Ignore
      }
    }
    if (phase === 'shutdown') {
      audioManager.stopTrack()
      audioManager.stopVoice()
    }
    set({ phase, startMenuOpen: false })
  },

  openWindow: (id, tab) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return

    const openCount = Object.values(state.windows).filter((w) => w.isOpen && w.id !== id).length
    const cascadeOffset = (openCount % 5) * 24

    const nextZ = state.topZIndex + 1
    const nextVisited =
      id !== 'settings' && !state.visitedApps.includes(id)
        ? [...state.visitedApps, id]
        : state.visitedApps

    if (nextVisited !== state.visitedApps) {
      saveJson(STORAGE_KEYS.visited, nextVisited)
    }

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800
    const maxW = Math.max(320, vw - 48)
    const maxH = Math.max(320, vh - 96)
    const width = Math.min(target.defaultSize.width, maxW)
    const height = Math.min(target.defaultSize.height, maxH)
    const x = Math.max(24, Math.min(target.defaultPosition.x + cascadeOffset, vw - width - 24))
    const y = Math.max(20, Math.min(target.defaultPosition.y + cascadeOffset, vh - height - 72))

    set({
      windows: {
        ...state.windows,
        [id]: {
          ...target,
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
          activeTab: tab || target.activeTab,
          position: target.isOpen ? target.position : { x, y },
          size: target.isOpen ? target.size : { width, height },
        },
      },
      focusedWindowId: id,
      topZIndex: nextZ,
      startMenuOpen: false,
      visitedApps: nextVisited,
    })
  },

  closeWindow: (id) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return

    const updated = {
      ...state.windows,
      [id]: { ...target, isOpen: false, isMinimized: false },
    }
    const remainingOpen = Object.values(updated)
      .filter((w) => w.isOpen && !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex)

    set({
      windows: updated,
      focusedWindowId: remainingOpen[0]?.id ?? null,
    })
  },

  minimizeWindow: (id) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return

    const updated = {
      ...state.windows,
      [id]: { ...target, isMinimized: true },
    }
    const remainingOpen = Object.values(updated)
      .filter((w) => w.isOpen && !w.isMinimized)
      .sort((a, b) => b.zIndex - a.zIndex)

    set({
      windows: updated,
      focusedWindowId: remainingOpen[0]?.id ?? null,
    })
  },

  focusWindow: (id) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return
    const nextZ = state.topZIndex + 1
    set({
      windows: {
        ...state.windows,
        [id]: { ...target, isMinimized: false, zIndex: nextZ },
      },
      focusedWindowId: id,
      topZIndex: nextZ,
      startMenuOpen: false,
    })
  },

  updateWindowRect: (id, position, size) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return
    set({
      windows: {
        ...state.windows,
        [id]: {
          ...target,
          position: position || target.position,
          size: size || target.size,
        },
      },
    })
  },

  setWindowTab: (id, activeTab) => {
    const state = get()
    const target = state.windows[id]
    if (!target) return
    set({
      windows: {
        ...state.windows,
        [id]: { ...target, activeTab },
      },
    })
  },

  closeFocusedWindow: () => {
    const { focusedWindowId, startMenuOpen, easterEggOpen } = get()
    if (startMenuOpen) {
      set({ startMenuOpen: false })
      return
    }
    if (easterEggOpen) {
      set({ easterEggOpen: false })
      return
    }
    if (focusedWindowId) {
      get().closeWindow(focusedWindowId)
    }
  },

  toggleStartMenu: () => set((s) => ({ startMenuOpen: !s.startMenuOpen })),
  setStartMenuOpen: (open) => set({ startMenuOpen: open }),

  showToast: (message, subtext = '') => {
    const id = Date.now()
    set({ toast: { id, message, subtext } })
  },
  dismissToast: () => set({ toast: null }),

  setWallpaper: (wallpaper) => {
    saveJson(STORAGE_KEYS.wallpaper, wallpaper)
    set({ wallpaper })
  },

  toggleThemeMode: () => {
    const next = get().themeMode === 'paper' ? 'lamp' : 'paper'
    saveJson(STORAGE_KEYS.theme, next)
    set({ themeMode: next })
  },

  setReducedMotion: (reducedMotion) => set({ reducedMotion }),

  setVolume: (volume) => {
    audioManager.setGlobalVolume(volume)
    set({ volume })
  },

  startSessionAudio: () => {
    const { volume } = get()
    audioManager.setGlobalVolume(volume)
    audioManager.startAmbient(content.ambientAudioUrl)
    set({ isAmbientPlaying: true })
  },

  toggleAmbient: () => {
    const isPlaying = audioManager.toggleAmbient(content.ambientAudioUrl)
    set((s) => ({
      isAmbientPlaying: isPlaying,
      mixtape: isPlaying ? { ...s.mixtape, isPlaying: false } : s.mixtape,
      playingVoiceId: isPlaying ? null : s.playingVoiceId,
    }))
  },

  playMixtapeTrack: (trackIndex) => {
    const songs = content.songs || []
    const song = songs[trackIndex]
    if (!song) return

    audioManager.playTrack(trackIndex, song.audioUrl, {
      onLoad: (duration) => {
        set((s) => ({ mixtape: { ...s.mixtape, duration } }))
      },
      onEnd: () => {
        const nextIndex = (trackIndex + 1) % songs.length
        get().playMixtapeTrack(nextIndex)
      },
    })

    set({
      isAmbientPlaying: false,
      playingVoiceId: null,
      mixtape: {
        trackIndex,
        isPlaying: true,
        seek: 0,
        duration: audioManager.getTrackProgress().duration,
      },
    })
  },

  toggleMixtapePlay: () => {
    const { mixtape } = get()
    if (mixtape.isPlaying) {
      audioManager.pauseTrack()
      set({ mixtape: { ...mixtape, isPlaying: false } })
    } else if (audioManager.trackHowl) {
      audioManager.resumeTrack()
      set({
        isAmbientPlaying: false,
        playingVoiceId: null,
        mixtape: { ...mixtape, isPlaying: true },
      })
    } else {
      get().playMixtapeTrack(mixtape.trackIndex)
    }
  },

  seekMixtape: (seconds) => {
    audioManager.seekTrack(seconds)
    set((s) => ({ mixtape: { ...s.mixtape, seek: seconds } }))
  },

  syncMixtapeProgress: () => {
    const { mixtape } = get()
    if (!mixtape.isPlaying) return
    const { seek, duration } = audioManager.getTrackProgress()
    set({ mixtape: { ...mixtape, seek, duration } })
  },

  toggleVoiceNote: (id, audioUrl) => {
    const { playingVoiceId } = get()
    if (playingVoiceId === id) {
      audioManager.stopVoice()
      audioManager.resumeAmbientIfPausedByOverlay()
      set({
        playingVoiceId: null,
        isAmbientPlaying: Boolean(audioManager.ambientHowl?.playing()),
      })
      return
    }

    audioManager.playVoice(audioUrl, () => {
      set({
        playingVoiceId: null,
        isAmbientPlaying: Boolean(audioManager.ambientHowl?.playing()),
      })
    })
    set((s) => ({
      playingVoiceId: id,
      isAmbientPlaying: false,
      mixtape: { ...s.mixtape, isPlaying: false },
    }))
  },

  toggleBucketItem: (id) => {
    const current = get().bucketChecked
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
    saveJson(STORAGE_KEYS.bucket, next)
    set({ bucketChecked: next })
  },

  markOpenWhenOpened: (id) => {
    const current = get().openedOpenWhenIds
    if (current.includes(id)) return
    const next = [...current, id]
    saveJson(STORAGE_KEYS.openWhen, next)
    set({ openedOpenWhenIds: next })
  },

  unsealLetter: () => set({ letterUnsealed: true }),
  toggleLetterEasyRead: () => set((s) => ({ letterEasyRead: !s.letterEasyRead })),
  toggleEasterEgg: () => set((s) => ({ easterEggOpen: !s.easterEggOpen })),
}))
