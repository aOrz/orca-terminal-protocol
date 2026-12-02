// Terminal Protocol - Safe Persistent Storage (Run State, Records, Settings)

import { SAVE_VERSION } from './constants.ts'
import { createDefaultRecords } from './engine.ts'
import { isLocalePref } from './i18n.ts'
import type { GameMode, GameState, ProtocolId, RecordsData, SettingsData } from './types.ts'

export const STORAGE_KEYS = {
  run: 'terminal_protocol_run_v1',
  records: 'terminal_protocol_records_v1',
  settings: 'terminal_protocol_settings_v1'
} as const

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

function getStorage(custom?: StorageLike | null): StorageLike | null {
  if (custom !== undefined) return custom
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
  } catch {
    return null
  }
  return null
}

function isProtocolId(val: unknown): val is ProtocolId {
  return val === 'infiltrator' || val === 'bastion' || val === 'overclock'
}

function isGameMode(val: unknown): val is GameMode {
  return val === 'standard' || val === 'daily' || val === 'endless'
}

export function createDefaultSettings(): SettingsData {
  return {
    muted: false,
    localePref: 'auto',
    lastProtocol: 'infiltrator',
    lastMode: 'standard'
  }
}

export function loadSettings(storage?: StorageLike | null): SettingsData {
  const store = getStorage(storage)
  const fallback = createDefaultSettings()
  if (!store) return fallback
  try {
    const raw = store.getItem(STORAGE_KEYS.settings)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<SettingsData>
    return {
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : fallback.muted,
      localePref: isLocalePref(parsed.localePref) ? parsed.localePref : fallback.localePref,
      lastProtocol: isProtocolId(parsed.lastProtocol) ? parsed.lastProtocol : fallback.lastProtocol,
      lastMode: isGameMode(parsed.lastMode) ? parsed.lastMode : fallback.lastMode
    }
  } catch {
    return fallback
  }
}

export function saveSettings(settings: SettingsData, storage?: StorageLike | null): void {
  const store = getStorage(storage)
  if (!store) return
  try {
    store.setItem(STORAGE_KEYS.settings, JSON.stringify(settings))
  } catch {
    // Ignore quota / sandbox errors
  }
}

export function loadRecords(storage?: StorageLike | null): RecordsData {
  const store = getStorage(storage)
  const fallback = createDefaultRecords()
  if (!store) return fallback
  try {
    const raw = store.getItem(STORAGE_KEYS.records)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<RecordsData>
    return {
      bestStandardFloor: Number(parsed.bestStandardFloor) || 0,
      bestStandardScore: Number(parsed.bestStandardScore) || 0,
      standardClears: Number(parsed.standardClears) || 0,
      bestEndlessFloor: Number(parsed.bestEndlessFloor) || 0,
      bestEndlessScore: Number(parsed.bestEndlessScore) || 0,
      dailyDate: typeof parsed.dailyDate === 'string' ? parsed.dailyDate : fallback.dailyDate,
      dailyBestFloor: Number(parsed.dailyBestFloor) || 0,
      dailyBestScore: Number(parsed.dailyBestScore) || 0,
      totalRuns: Number(parsed.totalRuns) || 0,
      totalDefeated: Number(parsed.totalDefeated) || 0
    }
  } catch {
    return fallback
  }
}

export function saveRecords(records: RecordsData, storage?: StorageLike | null): void {
  const store = getStorage(storage)
  if (!store) return
  try {
    store.setItem(STORAGE_KEYS.records, JSON.stringify(records))
  } catch {
    // Ignore storage failures
  }
}

export function isValidSavedRun(candidate: unknown): candidate is GameState {
  if (!candidate || typeof candidate !== 'object') return false
  const s = candidate as Partial<GameState>
  if (s.version !== SAVE_VERSION) return false
  if (s.phase !== 'playing' && s.phase !== 'relic') return false
  if (!isGameMode(s.mode) || !isProtocolId(s.protocolId)) return false
  if (typeof s.floor !== 'number' || s.floor < 1) return false
  if (typeof s.hp !== 'number' || s.hp <= 0) return false
  if (!Array.isArray(s.cards) || s.cards.length === 0) return false
  return true
}

export function loadSavedRun(storage?: StorageLike | null): GameState | null {
  const store = getStorage(storage)
  if (!store) return null
  try {
    const raw = store.getItem(STORAGE_KEYS.run)
    if (!raw) return null
    const parsed = JSON.parse(raw) as unknown
    return isValidSavedRun(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveActiveRun(state: GameState, storage?: StorageLike | null): void {
  const store = getStorage(storage)
  if (!store) return
  if (state.phase === 'playing' || state.phase === 'relic') {
    try {
      store.setItem(STORAGE_KEYS.run, JSON.stringify(state))
    } catch {
      // Ignore storage failures
    }
  } else {
    clearSavedRun(store)
  }
}

export function clearSavedRun(storage?: StorageLike | null): void {
  const store = getStorage(storage)
  if (!store) return
  try {
    store.removeItem(STORAGE_KEYS.run)
  } catch {
    // Ignore storage failures
  }
}
