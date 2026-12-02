import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { PROTOCOLS, RELIC_DEFS, STANDARD_TARGET_FLOORS } from '../src/constants.ts'
import {
  advanceFloor,
  canAdvanceFloor,
  canRewriteNode,
  chooseRelic,
  createDefaultRecords,
  createNewRun,
  enterEndlessDive,
  getEffectiveStats,
  getRelicLevel,
  isBossFloor,
  playCard,
  rewriteNode,
  updateRecordsFromRun
} from '../src/engine.ts'
import { getDailySeed, getUtcDateKey } from '../src/rng.ts'
import {
  clearSavedRun,
  loadRecords,
  loadSavedRun,
  loadSettings,
  saveActiveRun,
  saveRecords,
  saveSettings,
  type StorageLike
} from '../src/storage.ts'

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>()
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v)
    },
    removeItem: (k) => {
      map.delete(k)
    }
  }
}

describe('Terminal Protocol Engine', () => {
  it('initializes all 3 starter protocols with correct stats and 3 floor cards', () => {
    for (const pid of ['infiltrator', 'bastion', 'overclock'] as const) {
      const state = createNewRun('standard', pid, { seed: 424242 })
      const proto = PROTOCOLS[pid]
      assert.equal(state.phase, 'playing')
      assert.equal(state.floor, 1)
      assert.equal(state.targetFloors, STANDARD_TARGET_FLOORS)
      assert.equal(state.hp, proto.maxHp)
      assert.equal(state.shield, proto.startShield)
      assert.equal(state.ram, proto.startRam)
      assert.equal(state.cards.length, 3)
      assert.ok(state.weapon !== null)
      assert.equal(state.weapon?.power, proto.startWeapon.power)
    }
  })

  it('handles combat damage, shield absorption, clean kills, and weapon durability', () => {
    const state = createNewRun('standard', 'infiltrator', { seed: 1001 })
    state.weapon = {
      id: 'dagger',
      nameKey: 'weapon.dagger.name',
      power: 5,
      durability: 2,
      maxDurability: 2,
      piercing: true
    }
    state.shield = 3
    state.hp = 20
    // Infiltrator gets +1 base weapon bonus -> effective attack >= 6
    state.cards = [
      {
        uid: 'e1',
        kind: 'enemy',
        templateId: 'daemon',
        nameKey: 'enemy.daemon.name',
        descKey: 'enemy.daemon.desc',
        value: 5,
        secondaryValue: 50,
        trait: 'none',
        resolved: false
      },
      {
        uid: 'e2',
        kind: 'enemy',
        templateId: 'miner',
        nameKey: 'enemy.miner.name',
        descKey: 'enemy.miner.desc',
        value: 14,
        secondaryValue: 80,
        trait: 'none',
        resolved: false
      },
      {
        uid: 'h1',
        kind: 'heal',
        templateId: 'paste',
        nameKey: 'heal.paste.name',
        descKey: 'heal.paste.desc',
        value: 5,
        secondaryValue: 0,
        resolved: false
      }
    ]

    // Card 0: clean kill (threat 5 vs >=6 attack) -> 0 damage taken, combo 1, dur 1
    playCard(state, 0)
    assert.equal(state.cards[0]!.resolved, true)
    assert.equal(state.hp, 20)
    assert.equal(state.shield, 3)
    assert.equal(state.comboStreak, 1)
    assert.equal(state.weapon?.durability, 1)

    // Card 1: heavy enemy -> shield blocks part, remainder hits HP, weapon breaks
    const hpBefore = state.hp
    playCard(state, 1)
    assert.equal(state.cards[1]!.resolved, true)
    assert.equal(state.weapon, null)
    assert.ok(state.shield < 3 || state.hp < hpBefore)
    assert.equal(canAdvanceFloor(state), true)
  })

  it('applies shield, heal, cache, and event cards accurately', () => {
    const state = createNewRun('standard', 'bastion', { seed: 2026 })
    state.hp = 15
    state.maxHp = 28
    state.shield = 2
    state.maxShield = 16
    state.ram = 1
    state.maxRam = 4
    state.cards = [
      {
        uid: 's1',
        kind: 'shield',
        templateId: 'filter',
        nameKey: 'shield.filter.name',
        descKey: 'shield.filter.desc',
        value: 6,
        secondaryValue: 0,
        resolved: false
      },
      {
        uid: 'h1',
        kind: 'heal',
        templateId: 'paste',
        nameKey: 'heal.paste.name',
        descKey: 'heal.paste.desc',
        value: 5,
        secondaryValue: 0,
        resolved: false
      },
      {
        uid: 'c1',
        kind: 'cache',
        templateId: 'overdrive',
        nameKey: 'cache.overdrive.name',
        descKey: 'cache.overdrive.desc',
        value: 3,
        secondaryValue: 70,
        resolved: false
      }
    ]

    playCard(state, 0)
    assert.equal(state.shield, 8)
    assert.equal(canAdvanceFloor(state), false)

    playCard(state, 1)
    assert.equal(state.hp, 20)
    assert.equal(canAdvanceFloor(state), true)

    // Resolving the 3rd card triggers full clear and auto-advances to Floor 2!
    playCard(state, 2)
    assert.equal(state.floor, 2)
    assert.ok(state.score >= 100)
    assert.ok(state.ram >= 3)
  })

  it('supports node rewrite with RAM cost and relic synergies', () => {
    const state = createNewRun('standard', 'overclock', { seed: 777 })
    state.relics.ram_expansion = 1
    state.relics.heuristic_scan = 1
    state.hp = 18
    state.shield = 2
    const initialUids = state.cards.map((c) => c.uid)

    assert.equal(canRewriteNode(state), true)
    const ramBefore = state.ram
    rewriteNode(state)

    assert.equal(state.ram, ramBefore - 1)
    assert.equal(state.shield, 3) // Overclock passive +1 Shield on rewrite
    assert.equal(state.tempBonusAtk, 2) // ram_expansion +2 temp ATK
    assert.equal(state.hp, 19) // heuristic_scan +1 HP
    assert.notDeepEqual(
      state.cards.map((c) => c.uid),
      initialUids
    )
    assert.ok(state.cards.some((c) => c.kind === 'weapon' || c.kind === 'shield'))
  })

  it('triggers Kernel Module 3-choice on Floor 3 and stacks relics properly', () => {
    const state = createNewRun('standard', 'infiltrator', { seed: 999 })
    state.floor = 3
    state.resolvedThisFloor = 2
    state.requiredToAdvance = 2

    advanceFloor(state, false)
    assert.equal(state.phase, 'relic')
    assert.equal(state.relicSource, 'floor')
    assert.equal(state.pendingRelicChoices.length, 3)
    // All 3 choices must be distinct
    assert.equal(new Set(state.pendingRelicChoices).size, 3)

    const pickedId = state.pendingRelicChoices[1]!
    chooseRelic(state, 1)
    assert.equal(state.phase, 'playing')
    assert.equal(state.floor, 4)
    assert.equal(getRelicLevel(state, pickedId), 1)
    assert.equal(RELIC_DEFS.length, 16)
  })

  it('applies relic combat effects: vampiric_cache, emp_discharge, ghost_proxy, zero_day_pierce', () => {
    const state = createNewRun('standard', 'bastion', { seed: 31415 })
    state.hp = 15
    state.maxHp = 28
    state.shield = 0
    state.relics.vampiric_cache = 2 // +4 HP on clean kill
    state.relics.emp_discharge = 1 // 2 splash damage to other enemies
    state.relics.zero_day_pierce = 1 // +2 ATK + piercing
    state.relics.ghost_proxy = 1 // -3 first damage per floor
    state.weapon = {
      id: 'baton',
      nameKey: 'weapon.baton.name',
      power: 5,
      durability: 3,
      maxDurability: 3,
      piercing: false
    }

    const stats = getEffectiveStats(state, false)
    assert.equal(stats.piercing, true)
    assert.equal(stats.attack, 7)

    state.cards = [
      {
        uid: 'e1',
        kind: 'enemy',
        templateId: 'sentinel',
        nameKey: 'enemy.sentinel.name',
        descKey: 'enemy.sentinel.desc',
        value: 6,
        secondaryValue: 60,
        trait: 'armor',
        resolved: false
      },
      {
        uid: 'e2',
        kind: 'enemy',
        templateId: 'daemon',
        nameKey: 'enemy.daemon.name',
        descKey: 'enemy.daemon.desc',
        value: 11,
        secondaryValue: 60,
        trait: 'none',
        resolved: false
      },
      {
        uid: 's1',
        kind: 'shield',
        templateId: 'filter',
        nameKey: 'shield.filter.name',
        descKey: 'shield.filter.desc',
        value: 4,
        secondaryValue: 0,
        resolved: false
      }
    ]

    // Kill armored enemy cleanly (piercing ignores armor!) -> vampiric heals +4, EMP splashes e2 from 11 -> 9
    playCard(state, 0)
    assert.equal(state.hp, 19)
    assert.equal(state.cards[1]!.value, 9)

    // Attack e2 (threat 9 vs 7 ATK -> 2 retaliation, Ghost Proxy absorbs 3 -> 0 damage taken!)
    playCard(state, 1)
    assert.equal(state.ghostProxyUsedThisFloor, true)
    assert.equal(state.hp, 23) // Healed another +4 from clean kill!
  })

  it('handles Floor 15 Root Core Boss fight, victory, and entering Endless Dive', () => {
    const state = createNewRun('standard', 'infiltrator', { seed: 5555 })
    state.floor = 14
    state.resolvedThisFloor = 2
    state.requiredToAdvance = 2
    advanceFloor(state, false)

    assert.equal(state.floor, 15)
    assert.equal(isBossFloor(state.floor), true)
    assert.equal(state.cards[0]!.kind, 'boss')
    assert.equal(state.cards[0]!.bossId, 'root_core')

    // Chip the boss with weapon, verify flank replenishment when flanks are used
    state.weapon = {
      id: 'quantum_blade',
      nameKey: 'weapon.quantum_blade.name',
      power: 10,
      durability: 5,
      maxDurability: 5,
      piercing: true
    }
    state.shield = 12
    playCard(state, 1)
    playCard(state, 2)
    assert.equal(state.cards[1]!.resolved, true)
    assert.equal(state.cards[2]!.resolved, true)

    // Strike boss while it survives -> flanks refresh so no soft-lock!
    playCard(state, 0)
    assert.equal(state.phase, 'playing')
    assert.equal(state.cards[1]!.resolved, false)
    assert.equal(state.cards[2]!.resolved, false)

    // Finish the Root Core
    state.cards[0]!.value = 5
    playCard(state, 0)
    assert.equal(state.phase, 'victory')
    assert.equal(state.bossesDefeated, 1)

    // Enter Endless Dive -> Floor 16+
    enterEndlessDive(state)
    assert.equal(state.phase, 'playing')
    assert.equal(state.endlessExtended, true)
    assert.equal(state.floor, 16)
  })

  it('produces deterministic runs for Daily Seed mode by UTC date', () => {
    const dateA = '2026-12-02'
    const dateB = '2026-12-03'
    assert.equal(getDailySeed(dateA), getDailySeed(dateA))
    assert.notEqual(getDailySeed(dateA), getDailySeed(dateB))

    const run1 = createNewRun('daily', 'infiltrator', { dailyDate: dateA })
    const run2 = createNewRun('daily', 'infiltrator', { dailyDate: dateA })
    assert.equal(run1.seed, run2.seed)
    assert.deepEqual(run1.cards, run2.cards)

    playCard(run1, 0)
    playCard(run2, 0)
    assert.equal(run1.hp, run2.hp)
    assert.equal(run1.score, run2.score)
    assert.equal(run1.rngState, run2.rngState)
    assert.match(getUtcDateKey(new Date('2026-12-02T11:00:00Z')), /^2026-12-02$/)
  })

  it('persists and restores active runs, settings, and records cleanly', () => {
    const store = createMemoryStorage()
    const run = createNewRun('standard', 'overclock', { seed: 888 })
    playCard(run, 0)
    saveActiveRun(run, store)

    const restored = loadSavedRun(store)
    assert.ok(restored !== null)
    assert.equal(restored?.floor, run.floor)
    assert.equal(restored?.score, run.score)
    assert.equal(restored?.protocolId, 'overclock')
    assert.deepEqual(restored?.cards, run.cards)

    saveSettings(
      { muted: true, localePref: 'zh', lastProtocol: 'bastion', lastMode: 'daily' },
      store
    )
    const loadedSettings = loadSettings(store)
    assert.equal(loadedSettings.muted, true)
    assert.equal(loadedSettings.localePref, 'zh')
    assert.equal(loadedSettings.lastProtocol, 'bastion')
    assert.equal(loadedSettings.lastMode, 'daily')

    const baseRec = createDefaultRecords('2026-12-02')
    const { records: nextRec, isNewRecord } = updateRecordsFromRun(baseRec, run, true)
    assert.equal(isNewRecord, true)
    assert.equal(nextRec.standardClears, 1)
    saveRecords(nextRec, store)
    assert.equal(loadRecords(store).standardClears, 1)

    clearSavedRun(store)
    assert.equal(loadSavedRun(store), null)
  })
})
