// Terminal Protocol - Core Type Definitions

export type Locale = 'zh' | 'en'
export type LocalePref = 'auto' | Locale

export type GameMode = 'standard' | 'daily' | 'endless'
export type ProtocolId = 'infiltrator' | 'bastion' | 'overclock'
export type GamePhase = 'menu' | 'playing' | 'relic' | 'victory' | 'gameover'

export type CardKind = 'enemy' | 'weapon' | 'shield' | 'heal' | 'cache' | 'event' | 'boss'
export type EnemyTrait = 'none' | 'armor' | 'drain' | 'volatile'
export type BossId = 'gateway_sentinel' | 'quantum_auditor' | 'root_core' | 'apex_daemon'
export type RelicRarity = 'common' | 'rare' | 'epic'

export type RelicId =
  | 'overflow_combo'
  | 'zero_day_pierce'
  | 'vampiric_cache'
  | 'auto_firewall'
  | 'overclock_crit'
  | 'ram_expansion'
  | 'reactive_plating'
  | 'cryo_sink'
  | 'weapon_recycler'
  | 'packet_siphon'
  | 'emp_discharge'
  | 'shield_capacitor'
  | 'ghost_proxy'
  | 'root_exploit'
  | 'thermal_boost'
  | 'heuristic_scan'

export type LogTone = 'info' | 'crit' | 'shield' | 'heal' | 'damage' | 'relic' | 'boss'

export interface WeaponState {
  id: string
  nameKey: string
  power: number
  durability: number
  maxDurability: number
  piercing: boolean
}

export interface NodeCard {
  uid: string
  kind: CardKind
  templateId: string
  nameKey: string
  descKey: string
  /** Primary numeric value: enemy HP/threat, weapon ATK, shield gain, heal amount, event power */
  value: number
  /** Secondary numeric value: weapon durability, boss attack, event heat cost, bonus score */
  secondaryValue: number
  /** Max HP for boss / damaged enemy tracking */
  maxHp?: number
  trait?: EnemyTrait
  bossId?: BossId
  resolved: boolean
}

export interface ProtocolDef {
  id: ProtocolId
  nameKey: string
  taglineKey: string
  passiveKey: string
  accent: string
  maxHp: number
  startShield: number
  maxShield: number
  startRam: number
  maxRam: number
  baseAtk: number
  baseCritChance: number
  critMultiplier: number
  scoreMultiplier: number
  startWeapon: WeaponState
}

export interface RelicDef {
  id: RelicId
  nameKey: string
  descKey: string
  rarity: RelicRarity
  maxStacks: number
  iconKind: string
}

export interface LogEntry {
  key: string
  params?: Record<string, string | number>
  tone: LogTone
}

export interface ActionFeedback {
  kind:
    | 'hit'
    | 'crit'
    | 'block'
    | 'heal'
    | 'equip'
    | 'cache'
    | 'event'
    | 'boss_hit'
    | 'boss_defeat'
    | 'rewrite'
    | 'advance'
    | 'relic'
    | 'victory'
    | 'gameover'
  cardIndex?: number
  damageTaken?: number
  shieldBlocked?: number
  damageDealt?: number
  healed?: number
  shieldGained?: number
  ramDelta?: number
  scoreDelta?: number
  isCrit?: boolean
}

export interface GameState {
  version: number
  phase: GamePhase
  mode: GameMode
  protocolId: ProtocolId
  seed: number
  rngState: number
  dailyDate: string | null
  floor: number
  targetFloors: number
  endlessExtended: boolean
  hp: number
  maxHp: number
  shield: number
  maxShield: number
  ram: number
  maxRam: number
  weapon: WeaponState | null
  cards: NodeCard[]
  resolvedThisFloor: number
  requiredToAdvance: number
  rewritesThisFloor: number
  ghostProxyUsedThisFloor: boolean
  tempBonusAtk: number
  comboStreak: number
  maxCombo: number
  score: number
  enemiesDefeated: number
  bossesDefeated: number
  relics: Partial<Record<RelicId, number>>
  pendingRelicChoices: RelicId[]
  relicSource: 'floor' | 'boss' | null
  uidCounter: number
  lastLog: LogEntry
  lastFeedback: ActionFeedback | null
  isNewRecord: boolean
}

export interface RecordsData {
  bestStandardFloor: number
  bestStandardScore: number
  standardClears: number
  bestEndlessFloor: number
  bestEndlessScore: number
  dailyDate: string
  dailyBestFloor: number
  dailyBestScore: number
  totalRuns: number
  totalDefeated: number
}

export interface SettingsData {
  muted: boolean
  localePref: LocalePref
  lastProtocol: ProtocolId
  lastMode: GameMode
}
