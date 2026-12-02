// Terminal Protocol - Protocols, Relics, Bosses, and Card Pool Constants
export const SAVE_VERSION = 1;
export const STANDARD_TARGET_FLOORS = 15;
export const BOSS_FLOOR_INTERVAL = 5;
export const RELIC_FLOOR_INTERVAL = 3;
export const CARDS_PER_FLOOR = 3;
export const REQUIRED_CARDS_TO_ADVANCE = 2;
export const PROTOCOL_ORDER = ['infiltrator', 'bastion', 'overclock'];
export const PROTOCOLS = {
    infiltrator: {
        id: 'infiltrator',
        nameKey: 'protocol.infiltrator.name',
        taglineKey: 'protocol.infiltrator.tagline',
        passiveKey: 'protocol.infiltrator.passive',
        accent: '#22d3ee',
        maxHp: 24,
        startShield: 2,
        maxShield: 12,
        startRam: 2,
        maxRam: 4,
        baseAtk: 3,
        baseCritChance: 0.25,
        critMultiplier: 1.75,
        scoreMultiplier: 1.0,
        startWeapon: {
            id: 'dagger',
            nameKey: 'weapon.dagger.name',
            power: 5,
            durability: 3,
            maxDurability: 3,
            piercing: true
        }
    },
    bastion: {
        id: 'bastion',
        nameKey: 'protocol.bastion.name',
        taglineKey: 'protocol.bastion.tagline',
        passiveKey: 'protocol.bastion.passive',
        accent: '#f59e0b',
        maxHp: 28,
        startShield: 8,
        maxShield: 16,
        startRam: 2,
        maxRam: 4,
        baseAtk: 2,
        baseCritChance: 0.1,
        critMultiplier: 1.5,
        scoreMultiplier: 1.0,
        startWeapon: {
            id: 'baton',
            nameKey: 'weapon.baton.name',
            power: 4,
            durability: 3,
            maxDurability: 3,
            piercing: false
        }
    },
    overclock: {
        id: 'overclock',
        nameKey: 'protocol.overclock.name',
        taglineKey: 'protocol.overclock.tagline',
        passiveKey: 'protocol.overclock.passive',
        accent: '#e879f9',
        maxHp: 22,
        startShield: 4,
        maxShield: 12,
        startRam: 4,
        maxRam: 6,
        baseAtk: 2,
        baseCritChance: 0.15,
        critMultiplier: 1.6,
        scoreMultiplier: 1.2,
        startWeapon: {
            id: 'script',
            nameKey: 'weapon.script.name',
            power: 4,
            durability: 3,
            maxDurability: 3,
            piercing: false
        }
    }
};
export const RELIC_DEFS = [
    {
        id: 'overflow_combo',
        nameKey: 'relic.overflow_combo.name',
        descKey: 'relic.overflow_combo.desc',
        rarity: 'rare',
        maxStacks: 4,
        iconKind: 'combo'
    },
    {
        id: 'zero_day_pierce',
        nameKey: 'relic.zero_day_pierce.name',
        descKey: 'relic.zero_day_pierce.desc',
        rarity: 'epic',
        maxStacks: 4,
        iconKind: 'pierce'
    },
    {
        id: 'vampiric_cache',
        nameKey: 'relic.vampiric_cache.name',
        descKey: 'relic.vampiric_cache.desc',
        rarity: 'rare',
        maxStacks: 4,
        iconKind: 'vamp'
    },
    {
        id: 'auto_firewall',
        nameKey: 'relic.auto_firewall.name',
        descKey: 'relic.auto_firewall.desc',
        rarity: 'common',
        maxStacks: 5,
        iconKind: 'shield'
    },
    {
        id: 'overclock_crit',
        nameKey: 'relic.overclock_crit.name',
        descKey: 'relic.overclock_crit.desc',
        rarity: 'rare',
        maxStacks: 4,
        iconKind: 'crit'
    },
    {
        id: 'ram_expansion',
        nameKey: 'relic.ram_expansion.name',
        descKey: 'relic.ram_expansion.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'ram'
    },
    {
        id: 'reactive_plating',
        nameKey: 'relic.reactive_plating.name',
        descKey: 'relic.reactive_plating.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'plating'
    },
    {
        id: 'cryo_sink',
        nameKey: 'relic.cryo_sink.name',
        descKey: 'relic.cryo_sink.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'heal'
    },
    {
        id: 'weapon_recycler',
        nameKey: 'relic.weapon_recycler.name',
        descKey: 'relic.weapon_recycler.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'recycle'
    },
    {
        id: 'packet_siphon',
        nameKey: 'relic.packet_siphon.name',
        descKey: 'relic.packet_siphon.desc',
        rarity: 'rare',
        maxStacks: 4,
        iconKind: 'siphon'
    },
    {
        id: 'emp_discharge',
        nameKey: 'relic.emp_discharge.name',
        descKey: 'relic.emp_discharge.desc',
        rarity: 'epic',
        maxStacks: 4,
        iconKind: 'emp'
    },
    {
        id: 'shield_capacitor',
        nameKey: 'relic.shield_capacitor.name',
        descKey: 'relic.shield_capacitor.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'capacitor'
    },
    {
        id: 'ghost_proxy',
        nameKey: 'relic.ghost_proxy.name',
        descKey: 'relic.ghost_proxy.desc',
        rarity: 'rare',
        maxStacks: 4,
        iconKind: 'ghost'
    },
    {
        id: 'root_exploit',
        nameKey: 'relic.root_exploit.name',
        descKey: 'relic.root_exploit.desc',
        rarity: 'epic',
        maxStacks: 4,
        iconKind: 'root'
    },
    {
        id: 'thermal_boost',
        nameKey: 'relic.thermal_boost.name',
        descKey: 'relic.thermal_boost.desc',
        rarity: 'rare',
        maxStacks: 3,
        iconKind: 'thermal'
    },
    {
        id: 'heuristic_scan',
        nameKey: 'relic.heuristic_scan.name',
        descKey: 'relic.heuristic_scan.desc',
        rarity: 'common',
        maxStacks: 4,
        iconKind: 'scan'
    }
];
export const RELIC_MAP = Object.fromEntries(RELIC_DEFS.map((r) => [r.id, r]));
export const ENEMY_TEMPLATES = [
    {
        id: 'daemon',
        nameKey: 'enemy.daemon.name',
        descKey: 'enemy.daemon.desc',
        baseThreat: 4,
        minFloor: 1,
        trait: 'none'
    },
    {
        id: 'worm',
        nameKey: 'enemy.worm.name',
        descKey: 'enemy.worm.desc',
        baseThreat: 3,
        minFloor: 1,
        trait: 'none'
    },
    {
        id: 'trojan',
        nameKey: 'enemy.trojan.name',
        descKey: 'enemy.trojan.desc',
        baseThreat: 5,
        minFloor: 2,
        trait: 'volatile'
    },
    {
        id: 'sentinel',
        nameKey: 'enemy.sentinel.name',
        descKey: 'enemy.sentinel.desc',
        baseThreat: 5,
        minFloor: 3,
        trait: 'armor'
    },
    {
        id: 'siphon',
        nameKey: 'enemy.siphon.name',
        descKey: 'enemy.siphon.desc',
        baseThreat: 5,
        minFloor: 4,
        trait: 'drain'
    },
    {
        id: 'miner',
        nameKey: 'enemy.miner.name',
        descKey: 'enemy.miner.desc',
        baseThreat: 7,
        minFloor: 6,
        trait: 'armor'
    }
];
export const WEAPON_TEMPLATES = [
    {
        id: 'overflow',
        nameKey: 'weapon.overflow.name',
        descKey: 'weapon.overflow.desc',
        basePower: 5,
        durability: 2,
        piercing: false,
        minFloor: 1
    },
    {
        id: 'sqli',
        nameKey: 'weapon.sqli.name',
        descKey: 'weapon.sqli.desc',
        basePower: 4,
        durability: 3,
        piercing: true,
        minFloor: 1
    },
    {
        id: 'kernel_spike',
        nameKey: 'weapon.kernel_spike.name',
        descKey: 'weapon.kernel_spike.desc',
        basePower: 6,
        durability: 3,
        piercing: false,
        minFloor: 4
    },
    {
        id: 'quantum_blade',
        nameKey: 'weapon.quantum_blade.name',
        descKey: 'weapon.quantum_blade.desc',
        basePower: 8,
        durability: 3,
        piercing: true,
        minFloor: 8
    }
];
export const SHIELD_TEMPLATES = [
    {
        id: 'filter',
        nameKey: 'shield.filter.name',
        descKey: 'shield.filter.desc',
        baseValue: 4,
        minFloor: 1
    },
    {
        id: 'aegis',
        nameKey: 'shield.aegis.name',
        descKey: 'shield.aegis.desc',
        baseValue: 6,
        minFloor: 4
    },
    {
        id: 'quantum_wall',
        nameKey: 'shield.quantum_wall.name',
        descKey: 'shield.quantum_wall.desc',
        baseValue: 8,
        minFloor: 9
    }
];
export const HEAL_TEMPLATES = [
    {
        id: 'paste',
        nameKey: 'heal.paste.name',
        descKey: 'heal.paste.desc',
        baseValue: 5,
        minFloor: 1
    },
    {
        id: 'flush',
        nameKey: 'heal.flush.name',
        descKey: 'heal.flush.desc',
        baseValue: 7,
        minFloor: 5
    },
    {
        id: 'patch',
        nameKey: 'heal.patch.name',
        descKey: 'heal.patch.desc',
        baseValue: 9,
        minFloor: 10
    }
];
export const CACHE_TEMPLATES = [
    {
        id: 'vault',
        nameKey: 'cache.vault.name',
        descKey: 'cache.vault.desc',
        baseValue: 3,
        minFloor: 1
    },
    {
        id: 'key',
        nameKey: 'cache.key.name',
        descKey: 'cache.key.desc',
        baseValue: 4,
        minFloor: 1
    },
    {
        id: 'overdrive',
        nameKey: 'cache.overdrive.name',
        descKey: 'cache.overdrive.desc',
        baseValue: 3,
        minFloor: 2
    }
];
export const EVENT_TEMPLATES = [
    {
        id: 'surge',
        nameKey: 'event.surge.name',
        descKey: 'event.surge.desc',
        baseReward: 3,
        baseCost: 2,
        minFloor: 1
    },
    {
        id: 'leak',
        nameKey: 'event.leak.name',
        descKey: 'event.leak.desc',
        baseReward: 2,
        baseCost: 3,
        minFloor: 2
    },
    {
        id: 'trap',
        nameKey: 'event.trap.name',
        descKey: 'event.trap.desc',
        baseReward: 140,
        baseCost: 4,
        minFloor: 3
    }
];
export function getBossTemplateForFloor(floor) {
    if (floor === 5) {
        return {
            id: 'gateway_sentinel',
            nameKey: 'boss.gateway_sentinel.name',
            descKey: 'boss.gateway_sentinel.desc',
            hp: 15,
            atk: 5,
            trait: 'armor',
            scoreReward: 450
        };
    }
    if (floor === 10) {
        return {
            id: 'quantum_auditor',
            nameKey: 'boss.quantum_auditor.name',
            descKey: 'boss.quantum_auditor.desc',
            hp: 24,
            atk: 7,
            trait: 'drain',
            scoreReward: 750
        };
    }
    if (floor === 15) {
        return {
            id: 'root_core',
            nameKey: 'boss.root_core.name',
            descKey: 'boss.root_core.desc',
            hp: 34,
            atk: 9,
            trait: 'volatile',
            scoreReward: 1200
        };
    }
    const tier = Math.max(1, Math.floor((floor - 15) / 5));
    return {
        id: 'apex_daemon',
        nameKey: 'boss.apex_daemon.name',
        descKey: 'boss.apex_daemon.desc',
        hp: 38 + tier * 10,
        atk: 9 + tier * 2,
        trait: tier % 2 === 0 ? 'armor' : 'drain',
        scoreReward: 1400 + tier * 350
    };
}
