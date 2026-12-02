// Terminal Protocol - Deterministic PRNG & UTC Daily Seed Utilities

/**
 * Pure stateless step for Mulberry32 PRNG.
 * Returns [float in [0, 1), nextState].
 */
export function nextRand(state: number): [number, number] {
  let s = (state + 0x6d2b79f5) | 0
  let t = Math.imul(s ^ (s >>> 15), 1 | s)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  const val = ((t ^ (t >>> 14)) >>> 0) / 4294967296
  return [val, s >>> 0]
}

export function nextInt(state: number, min: number, max: number): [number, number] {
  const [r, next] = nextRand(state)
  const clampedMin = Math.floor(min)
  const clampedMax = Math.floor(max)
  if (clampedMax <= clampedMin) {
    return [clampedMin, next]
  }
  return [clampedMin + Math.floor(r * (clampedMax - clampedMin + 1)), next]
}

export function pickOne<T>(state: number, items: readonly T[]): [T, number] {
  const [idx, next] = nextInt(state, 0, items.length - 1)
  return [items[idx]!, next]
}

export function hashStringToSeed(input: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return h === 0 ? 0x9e3779b9 : h
}

export function getUtcDateKey(date: Date = new Date()): string {
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getDailySeed(dateKey: string): number {
  return hashStringToSeed(`terminal-protocol-daily::${dateKey}`)
}

export function createRandomSeed(): number {
  const raw = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0
  return raw === 0 ? 0x1337c0de : raw
}
