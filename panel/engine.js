// Terminal Protocol - Pure Deterministic Turn-Based Card Crawler Engine
import { BOSS_FLOOR_INTERVAL, CACHE_TEMPLATES, CARDS_PER_FLOOR, ENEMY_TEMPLATES, EVENT_TEMPLATES, HEAL_TEMPLATES, PROTOCOLS, RELIC_DEFS, RELIC_FLOOR_INTERVAL, RELIC_MAP, REQUIRED_CARDS_TO_ADVANCE, SAVE_VERSION, SHIELD_TEMPLATES, STANDARD_TARGET_FLOORS, WEAPON_TEMPLATES, getBossTemplateForFloor } from "./constants.js";
import { createRandomSeed, getDailySeed, getUtcDateKey, nextInt, nextRand, pickOne } from "./rng.js";
export function getRelicLevel(state, id) {
    return state.relics[id] ?? 0;
}
export function isBossFloor(floor) {
    return floor > 0 && floor % BOSS_FLOOR_INTERVAL === 0;
}
export function getTotalRelicCount(state) {
    let total = 0;
    for (const val of Object.values(state.relics)) {
        if (typeof val === 'number')
            total += val;
    }
    return total;
}
export function getEffectiveStats(state, isBossTarget = false) {
    const proto = PROTOCOLS[state.protocolId];
    const pierceLvl = getRelicLevel(state, 'zero_day_pierce');
    const comboLvl = getRelicLevel(state, 'overflow_combo');
    const critLvl = getRelicLevel(state, 'overclock_crit');
    const rootLvl = getRelicLevel(state, 'root_exploit');
    const thermalLvl = getRelicLevel(state, 'thermal_boost');
    const lowHpActive = state.hp * 2 < state.maxHp;
    const comboBonus = comboLvl * state.comboStreak;
    const unarmedAttack = proto.baseAtk + rootLvl * 2;
    const weaponBase = state.weapon
        ? state.weapon.power + (state.protocolId === 'infiltrator' ? 1 : 0)
        : unarmedAttack;
    const attack = Math.max(1, weaponBase +
        state.tempBonusAtk +
        pierceLvl * 2 +
        comboBonus +
        (isBossTarget ? rootLvl * 3 : 0) +
        (lowHpActive ? thermalLvl * 4 : 0));
    const critChance = Math.min(0.85, proto.baseCritChance + critLvl * 0.15 + (lowHpActive ? thermalLvl * 0.2 : 0));
    const critMultiplier = proto.critMultiplier + critLvl * 0.25;
    const piercing = Boolean(state.weapon?.piercing) || pierceLvl > 0;
    return {
        attack,
        unarmedAttack,
        critChance,
        critMultiplier,
        piercing,
        comboBonus
    };
}
function allocUid(state) {
    state.uidCounter += 1;
    return `c${state.floor}_${state.uidCounter}`;
}
function addScore(state, rawPoints) {
    const mult = PROTOCOLS[state.protocolId].scoreMultiplier;
    const gained = Math.max(0, Math.round(rawPoints * mult));
    state.score += gained;
    return gained;
}
function makeEnemyCard(state) {
    const eligible = ENEMY_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS1] = pickOne(state.rngState, eligible);
    const [jitter, nextS2] = nextInt(nextS1, 0, 2);
    state.rngState = nextS2;
    const scaling = Math.floor((state.floor - 1) * 0.72);
    const threat = Math.max(2, tpl.baseThreat + scaling + jitter);
    return {
        uid: allocUid(state),
        kind: 'enemy',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: threat,
        secondaryValue: 45 + state.floor * 12,
        maxHp: threat,
        trait: tpl.trait,
        resolved: false
    };
}
function makeWeaponCard(state) {
    const eligible = WEAPON_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS1] = pickOne(state.rngState, eligible);
    const [jitter, nextS2] = nextInt(nextS1, 0, 1);
    state.rngState = nextS2;
    const scaling = Math.floor((state.floor - 1) * 0.48);
    const power = Math.max(3, tpl.basePower + scaling + jitter);
    const dur = tpl.durability + getRelicLevel(state, 'weapon_recycler');
    return {
        uid: allocUid(state),
        kind: 'weapon',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: power,
        secondaryValue: dur,
        trait: tpl.piercing ? 'none' : undefined,
        resolved: false
    };
}
function makeShieldCard(state) {
    const eligible = SHIELD_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS1] = pickOne(state.rngState, eligible);
    const [jitter, nextS2] = nextInt(nextS1, 0, 1);
    state.rngState = nextS2;
    const scaling = Math.floor((state.floor - 1) * 0.35);
    const gain = tpl.baseValue + scaling + jitter + getRelicLevel(state, 'shield_capacitor') * 2;
    return {
        uid: allocUid(state),
        kind: 'shield',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: gain,
        secondaryValue: 0,
        resolved: false
    };
}
function makeHealCard(state) {
    const eligible = HEAL_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS1] = pickOne(state.rngState, eligible);
    const [jitter, nextS2] = nextInt(nextS1, 0, 1);
    state.rngState = nextS2;
    const scaling = Math.floor((state.floor - 1) * 0.32);
    const heal = tpl.baseValue + scaling + jitter + getRelicLevel(state, 'cryo_sink') * 2;
    return {
        uid: allocUid(state),
        kind: 'heal',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: heal,
        secondaryValue: 0,
        resolved: false
    };
}
function makeCacheCard(state) {
    const eligible = CACHE_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS] = pickOne(state.rngState, eligible);
    state.rngState = nextS;
    const scaling = Math.floor((state.floor - 1) * 0.25);
    return {
        uid: allocUid(state),
        kind: 'cache',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: tpl.baseValue + scaling,
        secondaryValue: 60 + state.floor * 10,
        resolved: false
    };
}
function makeEventCard(state) {
    const eligible = EVENT_TEMPLATES.filter((t) => t.minFloor <= state.floor);
    const [tpl, nextS] = pickOne(state.rngState, eligible);
    state.rngState = nextS;
    const cost = tpl.baseCost + Math.floor((state.floor - 1) * 0.25);
    const reward = tpl.id === 'trap' ? tpl.baseReward + state.floor * 20 : tpl.baseReward + Math.floor(state.floor / 5);
    return {
        uid: allocUid(state),
        kind: 'event',
        templateId: tpl.id,
        nameKey: tpl.nameKey,
        descKey: tpl.descKey,
        value: reward,
        secondaryValue: cost,
        resolved: false
    };
}
function makeRandomSupplyCard(state, preferCombat = false) {
    const [r, nextS] = nextRand(state.rngState);
    state.rngState = nextS;
    if (preferCombat) {
        if (r < 0.55)
            return makeWeaponCard(state);
        return makeShieldCard(state);
    }
    // Slightly favor heal if player HP is low
    const lowHp = state.hp <= state.maxHp * 0.55;
    if (lowHp && r < 0.34)
        return makeHealCard(state);
    if (r < 0.42)
        return makeWeaponCard(state);
    if (r < 0.74)
        return makeShieldCard(state);
    if (r < 0.9)
        return makeHealCard(state);
    return makeCacheCard(state);
}
function makeWildcard(state) {
    const [r, nextS] = nextRand(state.rngState);
    state.rngState = nextS;
    if (r < 0.36)
        return makeEnemyCard(state);
    if (r < 0.54)
        return makeWeaponCard(state);
    if (r < 0.68)
        return makeShieldCard(state);
    if (r < 0.8)
        return makeHealCard(state);
    if (r < 0.9)
        return makeCacheCard(state);
    return makeEventCard(state);
}
function shuffleCards(state, cards) {
    const arr = [...cards];
    for (let i = arr.length - 1; i > 0; i -= 1) {
        const [j, nextS] = nextInt(state.rngState, 0, i);
        state.rngState = nextS;
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
    return arr;
}
function dealFloorCards(state) {
    state.resolvedThisFloor = 0;
    state.rewritesThisFloor = 0;
    state.ghostProxyUsedThisFloor = false;
    if (isBossFloor(state.floor)) {
        const boss = getBossTemplateForFloor(state.floor);
        const bossCard = {
            uid: allocUid(state),
            kind: 'boss',
            templateId: boss.id,
            nameKey: boss.nameKey,
            descKey: boss.descKey,
            value: boss.hp,
            secondaryValue: boss.atk,
            maxHp: boss.hp,
            trait: boss.trait,
            bossId: boss.id,
            resolved: false
        };
        const flank1 = makeRandomSupplyCard(state, true);
        const flank2 = makeRandomSupplyCard(state, false);
        state.cards = [bossCard, flank1, flank2];
        state.requiredToAdvance = 1;
        return;
    }
    // Normal floor: 1 guaranteed enemy, 1 guaranteed supply, 1 wildcard, then shuffle
    const c1 = makeEnemyCard(state);
    const c2 = makeRandomSupplyCard(state, state.weapon === null);
    const c3 = makeWildcard(state);
    state.cards = shuffleCards(state, [c1, c2, c3]);
    state.requiredToAdvance = REQUIRED_CARDS_TO_ADVANCE;
}
function rollRelicChoices(state) {
    const pool = RELIC_DEFS.filter((def) => getRelicLevel(state, def.id) < def.maxStacks);
    const chosen = [];
    const available = [...pool];
    while (chosen.length < 3 && available.length > 0) {
        const [idx, nextS] = nextInt(state.rngState, 0, available.length - 1);
        state.rngState = nextS;
        const picked = available.splice(idx, 1)[0];
        chosen.push(picked.id);
    }
    return chosen;
}
function applyIncomingDamage(state, rawDamage) {
    let dmg = Math.max(0, Math.floor(rawDamage));
    if (dmg === 0) {
        return { hpLost: 0, shieldBlocked: 0 };
    }
    // Ghost Proxy reduces first incoming damage per floor
    const ghostLvl = getRelicLevel(state, 'ghost_proxy');
    if (ghostLvl > 0 && !state.ghostProxyUsedThisFloor) {
        state.ghostProxyUsedThisFloor = true;
        dmg = Math.max(0, dmg - ghostLvl * 3);
        if (dmg === 0) {
            return { hpLost: 0, shieldBlocked: 0 };
        }
    }
    let shieldBlocked = 0;
    if (state.shield > 0) {
        // Bastion protocol & Reactive Plating mitigate damage while shielded
        const bastionMitigation = state.protocolId === 'bastion' ? 1 : 0;
        const platingLvl = getRelicLevel(state, 'reactive_plating');
        dmg = Math.max(0, dmg - bastionMitigation - platingLvl);
        if (platingLvl > 0) {
            addScore(state, 25 * platingLvl);
        }
        shieldBlocked = Math.min(state.shield, dmg);
        state.shield -= shieldBlocked;
        dmg -= shieldBlocked;
    }
    const hpLost = Math.min(state.hp, dmg);
    state.hp = Math.max(0, state.hp - hpLost);
    return { hpLost, shieldBlocked };
}
function consumeWeaponDurability(state) {
    if (!state.weapon)
        return;
    state.weapon.durability -= 1;
    if (state.weapon.durability <= 0) {
        state.weapon = null;
        const recycleLvl = getRelicLevel(state, 'weapon_recycler');
        if (recycleLvl > 0) {
            state.shield = Math.min(state.maxShield, state.shield + recycleLvl * 3);
        }
    }
}
function triggerEmpSplash(state, sourceIndex) {
    const empLvl = getRelicLevel(state, 'emp_discharge');
    if (empLvl <= 0)
        return;
    const splash = empLvl * 2;
    for (let i = 0; i < state.cards.length; i += 1) {
        if (i === sourceIndex)
            continue;
        const c = state.cards[i];
        if (!c.resolved && (c.kind === 'enemy' || c.kind === 'boss')) {
            c.value = Math.max(1, c.value - splash);
        }
    }
}
export function createNewRun(mode, protocolId, options = {}) {
    const proto = PROTOCOLS[protocolId];
    const dailyDate = mode === 'daily' ? (options.dailyDate ?? getUtcDateKey()) : null;
    const seed = options.seed ??
        (mode === 'daily' && dailyDate ? getDailySeed(dailyDate) : createRandomSeed());
    const state = {
        version: SAVE_VERSION,
        phase: 'playing',
        mode,
        protocolId,
        seed,
        rngState: seed >>> 0,
        dailyDate,
        floor: 1,
        targetFloors: mode === 'endless' ? 0 : STANDARD_TARGET_FLOORS,
        endlessExtended: mode === 'endless',
        hp: proto.maxHp,
        maxHp: proto.maxHp,
        shield: proto.startShield,
        maxShield: proto.maxShield,
        ram: proto.startRam,
        maxRam: proto.maxRam,
        weapon: { ...proto.startWeapon },
        cards: [],
        resolvedThisFloor: 0,
        requiredToAdvance: REQUIRED_CARDS_TO_ADVANCE,
        rewritesThisFloor: 0,
        ghostProxyUsedThisFloor: false,
        tempBonusAtk: 0,
        comboStreak: 0,
        maxCombo: 0,
        score: 0,
        enemiesDefeated: 0,
        bossesDefeated: 0,
        relics: {},
        pendingRelicChoices: [],
        relicSource: null,
        uidCounter: 0,
        lastLog: {
            key: 'log.start',
            params: { protocol: proto.nameKey },
            tone: 'info'
        },
        lastFeedback: null,
        isNewRecord: false
    };
    dealFloorCards(state);
    return state;
}
export function canAdvanceFloor(state) {
    if (state.phase !== 'playing')
        return false;
    if (isBossFloor(state.floor))
        return false;
    return state.resolvedThisFloor >= state.requiredToAdvance;
}
export function canRewriteNode(state) {
    if (state.phase !== 'playing')
        return false;
    if (state.ram < 1)
        return false;
    return state.cards.some((c) => !c.resolved && c.kind !== 'boss');
}
function proceedToNextFloor(state, isFullClear, bonusScore) {
    state.floor += 1;
    state.tempBonusAtk = 0;
    const ramGain = state.protocolId === 'overclock' ? 2 : 1;
    state.ram = Math.min(state.maxRam, state.ram + ramGain);
    const autoShield = getRelicLevel(state, 'auto_firewall') * 3 + (state.protocolId === 'bastion' ? 2 : 0);
    if (autoShield > 0) {
        state.shield = Math.min(state.maxShield, state.shield + autoShield);
    }
    dealFloorCards(state);
    state.lastLog = isFullClear
        ? {
            key: 'log.fullClear',
            params: { floor: state.floor, bonus: bonusScore },
            tone: 'relic'
        }
        : {
            key: 'log.advance',
            params: { floor: state.floor },
            tone: 'info'
        };
    state.lastFeedback = {
        kind: 'advance',
        ramDelta: ramGain,
        scoreDelta: bonusScore
    };
}
export function advanceFloor(state, isFullClear = false) {
    if (state.phase !== 'playing')
        return state;
    if (!isFullClear && !canAdvanceFloor(state))
        return state;
    let bonusScore = 0;
    if (isFullClear) {
        const siphonLvl = getRelicLevel(state, 'packet_siphon');
        bonusScore = addScore(state, 60 + state.floor * 12 + siphonLvl * 80);
        if (siphonLvl > 0) {
            state.ram = Math.min(state.maxRam, state.ram + siphonLvl);
        }
    }
    else {
        addScore(state, 20 + state.floor * 5);
    }
    // Trigger Kernel Module 3-choice every 3 floors (3, 6, 9, 12, ...)
    if (state.floor % RELIC_FLOOR_INTERVAL === 0 && !isBossFloor(state.floor)) {
        const choices = rollRelicChoices(state);
        if (choices.length > 0) {
            state.phase = 'relic';
            state.pendingRelicChoices = choices;
            state.relicSource = 'floor';
            state.lastFeedback = { kind: 'relic', scoreDelta: bonusScore };
            return state;
        }
    }
    proceedToNextFloor(state, isFullClear, bonusScore);
    return state;
}
export function rewriteNode(state) {
    if (!canRewriteNode(state))
        return state;
    state.ram -= 1;
    state.rewritesThisFloor += 1;
    if (state.protocolId === 'overclock') {
        state.shield = Math.min(state.maxShield, state.shield + 1);
    }
    const ramExpLvl = getRelicLevel(state, 'ram_expansion');
    if (ramExpLvl > 0) {
        state.tempBonusAtk += ramExpLvl * 2;
    }
    const scanLvl = getRelicLevel(state, 'heuristic_scan');
    let healed = 0;
    if (scanLvl > 0) {
        const before = state.hp;
        state.hp = Math.min(state.maxHp, state.hp + scanLvl);
        healed = state.hp - before;
    }
    const bossFloorNow = isBossFloor(state.floor);
    let guaranteedPlaced = false;
    for (let i = 0; i < state.cards.length; i += 1) {
        const card = state.cards[i];
        if (card.resolved || card.kind === 'boss')
            continue;
        if (bossFloorNow || (scanLvl > 0 && !guaranteedPlaced)) {
            state.cards[i] = makeRandomSupplyCard(state, true);
            guaranteedPlaced = true;
        }
        else {
            state.cards[i] = makeWildcard(state);
        }
    }
    state.lastLog = { key: 'log.rewrite', tone: 'info' };
    state.lastFeedback = {
        kind: 'rewrite',
        ramDelta: -1,
        healed
    };
    return state;
}
export function playCard(state, cardIndex) {
    if (state.phase !== 'playing')
        return state;
    const card = state.cards[cardIndex];
    if (!card || card.resolved)
        return state;
    if (card.kind === 'enemy') {
        const stats = getEffectiveStats(state, false);
        const [critRoll, nextS] = nextRand(state.rngState);
        state.rngState = nextS;
        const isCrit = critRoll < stats.critChance;
        let attackDmg = isCrit ? Math.round(stats.attack * stats.critMultiplier) : stats.attack;
        if (card.trait === 'armor' && !stats.piercing) {
            attackDmg = Math.max(1, attackDmg - 1);
        }
        let retaliation = Math.max(0, card.value - attackDmg);
        if (card.trait === 'volatile' && retaliation > 0) {
            retaliation += 1;
        }
        consumeWeaponDurability(state);
        const { hpLost, shieldBlocked } = applyIncomingDamage(state, retaliation);
        if (hpLost > 0 && card.trait === 'drain') {
            state.ram = Math.max(0, state.ram - 1);
        }
        card.resolved = true;
        state.resolvedThisFloor += 1;
        state.enemiesDefeated += 1;
        const scoreDelta = addScore(state, card.secondaryValue + (hpLost === 0 ? 25 : 0));
        let healed = 0;
        if (hpLost === 0) {
            state.comboStreak += 1;
            if (state.comboStreak > state.maxCombo)
                state.maxCombo = state.comboStreak;
            const vampLvl = getRelicLevel(state, 'vampiric_cache');
            if (vampLvl > 0) {
                const before = state.hp;
                state.hp = Math.min(state.maxHp, state.hp + vampLvl * 2);
                healed = state.hp - before;
            }
        }
        else {
            state.comboStreak = 0;
        }
        triggerEmpSplash(state, cardIndex);
        if (state.hp <= 0) {
            state.phase = 'gameover';
            state.lastLog = {
                key: 'log.clash',
                params: { name: card.nameKey, atk: attackDmg, blk: shieldBlocked, dmg: hpLost },
                tone: 'damage'
            };
            state.lastFeedback = {
                kind: 'gameover',
                cardIndex,
                damageDealt: attackDmg,
                damageTaken: hpLost,
                shieldBlocked,
                isCrit
            };
            return state;
        }
        if (isCrit) {
            state.lastLog = {
                key: 'log.critKill',
                params: { name: card.nameKey, atk: attackDmg, dmg: hpLost },
                tone: 'crit'
            };
        }
        else if (hpLost === 0 && shieldBlocked === 0) {
            state.lastLog = {
                key: 'log.cleanKill',
                params: { name: card.nameKey, atk: attackDmg },
                tone: 'crit'
            };
        }
        else {
            state.lastLog = {
                key: 'log.clash',
                params: { name: card.nameKey, atk: attackDmg, blk: shieldBlocked, dmg: hpLost },
                tone: hpLost > 0 ? 'damage' : 'shield'
            };
        }
        state.lastFeedback = {
            kind: isCrit ? 'crit' : shieldBlocked > 0 && hpLost === 0 ? 'block' : 'hit',
            cardIndex,
            damageDealt: attackDmg,
            damageTaken: hpLost,
            shieldBlocked,
            healed,
            scoreDelta,
            isCrit
        };
    }
    else if (card.kind === 'boss') {
        const stats = getEffectiveStats(state, true);
        const [critRoll, nextS] = nextRand(state.rngState);
        state.rngState = nextS;
        const isCrit = critRoll < stats.critChance;
        let attackDmg = isCrit ? Math.round(stats.attack * stats.critMultiplier) : stats.attack;
        if (card.trait === 'armor' && !stats.piercing) {
            attackDmg = Math.max(1, attackDmg - 1);
        }
        consumeWeaponDurability(state);
        card.value = Math.max(0, card.value - attackDmg);
        if (card.value > 0) {
            // Boss survives and retaliates
            const { hpLost, shieldBlocked } = applyIncomingDamage(state, card.secondaryValue);
            if (hpLost > 0 && card.trait === 'drain') {
                state.ram = Math.max(0, state.ram - 1);
            }
            if (hpLost > 0) {
                state.comboStreak = 0;
            }
            if (state.hp <= 0) {
                state.phase = 'gameover';
                state.lastLog = {
                    key: 'log.bossHit',
                    params: {
                        name: card.nameKey,
                        atk: attackDmg,
                        hp: card.value,
                        blk: shieldBlocked,
                        dmg: hpLost
                    },
                    tone: 'damage'
                };
                state.lastFeedback = {
                    kind: 'gameover',
                    cardIndex,
                    damageDealt: attackDmg,
                    damageTaken: hpLost,
                    shieldBlocked,
                    isCrit
                };
                return state;
            }
            // Replenish flank supply cards if both flanks are resolved so player never soft-locks
            const flanksResolved = state.cards.slice(1).every((c) => c.resolved);
            if (flanksResolved) {
                state.cards[1] = makeRandomSupplyCard(state, true);
                state.cards[2] = makeRandomSupplyCard(state, false);
            }
            state.lastLog = {
                key: 'log.bossHit',
                params: {
                    name: card.nameKey,
                    atk: attackDmg,
                    hp: card.value,
                    blk: shieldBlocked,
                    dmg: hpLost
                },
                tone: hpLost > 0 ? 'damage' : 'boss'
            };
            state.lastFeedback = {
                kind: 'boss_hit',
                cardIndex,
                damageDealt: attackDmg,
                damageTaken: hpLost,
                shieldBlocked,
                isCrit
            };
            return state;
        }
        // Boss Defeated!
        card.resolved = true;
        state.resolvedThisFloor += 1;
        state.bossesDefeated += 1;
        state.enemiesDefeated += 1;
        state.comboStreak += 1;
        if (state.comboStreak > state.maxCombo)
            state.maxCombo = state.comboStreak;
        const bossTpl = getBossTemplateForFloor(state.floor);
        const scoreDelta = addScore(state, bossTpl.scoreReward);
        state.lastLog = {
            key: 'log.bossDefeat',
            params: { name: card.nameKey, score: scoreDelta },
            tone: 'boss'
        };
        if (state.mode !== 'endless' &&
            !state.endlessExtended &&
            state.floor === state.targetFloors) {
            state.phase = 'victory';
            state.lastFeedback = {
                kind: 'victory',
                cardIndex,
                damageDealt: attackDmg,
                scoreDelta,
                isCrit
            };
            return state;
        }
        const choices = rollRelicChoices(state);
        if (choices.length > 0) {
            state.phase = 'relic';
            state.pendingRelicChoices = choices;
            state.relicSource = 'boss';
            state.lastFeedback = {
                kind: 'boss_defeat',
                cardIndex,
                damageDealt: attackDmg,
                scoreDelta,
                isCrit
            };
            return state;
        }
        proceedToNextFloor(state, true, scoreDelta);
        return state;
    }
    else if (card.kind === 'weapon') {
        const tpl = WEAPON_TEMPLATES.find((w) => w.id === card.templateId);
        const piercing = tpl ? tpl.piercing : false;
        if (state.weapon && state.weapon.id === card.templateId && state.weapon.power >= card.value) {
            state.weapon = {
                id: card.templateId,
                nameKey: card.nameKey,
                power: state.weapon.power + 1,
                durability: card.secondaryValue,
                maxDurability: card.secondaryValue,
                piercing: piercing || state.weapon.piercing
            };
        }
        else {
            state.weapon = {
                id: card.templateId,
                nameKey: card.nameKey,
                power: card.value,
                durability: card.secondaryValue,
                maxDurability: card.secondaryValue,
                piercing
            };
        }
        card.resolved = true;
        state.resolvedThisFloor += 1;
        addScore(state, 20);
        state.lastLog = {
            key: 'log.equip',
            params: {
                name: state.weapon.nameKey,
                atk: state.weapon.power,
                dur: state.weapon.durability
            },
            tone: 'info'
        };
        state.lastFeedback = { kind: 'equip', cardIndex };
    }
    else if (card.kind === 'shield') {
        const before = state.shield;
        const rawTarget = state.shield + card.value;
        const overflow = Math.max(0, rawTarget - state.maxShield);
        state.shield = Math.min(state.maxShield, rawTarget);
        const gained = state.shield - before;
        if (overflow > 0) {
            addScore(state, overflow * 15);
        }
        card.resolved = true;
        state.resolvedThisFloor += 1;
        state.lastLog = {
            key: 'log.shield',
            params: { val: gained > 0 ? gained : card.value },
            tone: 'shield'
        };
        state.lastFeedback = { kind: 'block', cardIndex, shieldGained: gained };
    }
    else if (card.kind === 'heal') {
        const before = state.hp;
        state.hp = Math.min(state.maxHp, state.hp + card.value);
        const healed = state.hp - before;
        card.resolved = true;
        state.resolvedThisFloor += 1;
        state.lastLog = {
            key: 'log.heal',
            params: { val: healed },
            tone: 'heal'
        };
        state.lastFeedback = { kind: 'heal', cardIndex, healed };
    }
    else if (card.kind === 'cache') {
        const siphonLvl = getRelicLevel(state, 'packet_siphon');
        const ramDelta = 1 + siphonLvl;
        state.ram = Math.min(state.maxRam, state.ram + ramDelta);
        const scoreDelta = addScore(state, card.secondaryValue + siphonLvl * 80);
        let shieldGained = 0;
        let healed = 0;
        if (card.templateId === 'vault') {
            const before = state.shield;
            state.shield = Math.min(state.maxShield, state.shield + card.value);
            shieldGained = state.shield - before;
        }
        else if (card.templateId === 'key') {
            const before = state.hp;
            state.hp = Math.min(state.maxHp, state.hp + card.value);
            healed = state.hp - before;
        }
        else {
            state.tempBonusAtk += card.value;
        }
        card.resolved = true;
        state.resolvedThisFloor += 1;
        state.lastLog = {
            key: 'log.cache',
            params: { name: card.nameKey },
            tone: 'relic'
        };
        state.lastFeedback = {
            kind: 'cache',
            cardIndex,
            ramDelta,
            shieldGained,
            healed,
            scoreDelta
        };
    }
    else if (card.kind === 'event') {
        const { hpLost, shieldBlocked } = applyIncomingDamage(state, card.secondaryValue);
        card.resolved = true;
        state.resolvedThisFloor += 1;
        if (state.hp <= 0) {
            state.phase = 'gameover';
            state.lastLog = {
                key: 'log.event',
                params: { name: card.nameKey, dmg: hpLost },
                tone: 'damage'
            };
            state.lastFeedback = {
                kind: 'gameover',
                cardIndex,
                damageTaken: hpLost,
                shieldBlocked
            };
            return state;
        }
        let ramDelta = 0;
        let scoreDelta = 0;
        if (card.templateId === 'surge') {
            state.ram = Math.min(state.maxRam, state.ram + 2);
            ramDelta = 2;
            state.tempBonusAtk += card.value;
        }
        else if (card.templateId === 'leak') {
            state.maxHp += card.value;
            state.hp = Math.min(state.maxHp, state.hp + card.value);
            scoreDelta = addScore(state, 180);
        }
        else {
            scoreDelta = addScore(state, card.value);
        }
        state.lastLog = {
            key: 'log.event',
            params: { name: card.nameKey, dmg: hpLost },
            tone: hpLost > 0 ? 'damage' : 'info'
        };
        state.lastFeedback = {
            kind: 'event',
            cardIndex,
            damageTaken: hpLost,
            shieldBlocked,
            ramDelta,
            scoreDelta
        };
    }
    // On normal floor, resolving all 3 cards auto-advances with Full Clear Bonus
    if (state.phase === 'playing' &&
        !isBossFloor(state.floor) &&
        state.resolvedThisFloor >= CARDS_PER_FLOOR) {
        advanceFloor(state, true);
    }
    return state;
}
export function chooseRelic(state, choiceIndex) {
    if (state.phase !== 'relic')
        return state;
    const relicId = state.pendingRelicChoices[choiceIndex];
    if (!relicId)
        return state;
    const def = RELIC_MAP[relicId];
    const prevLvl = getRelicLevel(state, relicId);
    const newLvl = Math.min(def.maxStacks, prevLvl + 1);
    state.relics[relicId] = newLvl;
    // Immediate acquisition effects
    if (relicId === 'ram_expansion') {
        state.maxRam += 2;
        state.ram = Math.min(state.maxRam, state.ram + 2);
    }
    else if (relicId === 'cryo_sink') {
        state.maxHp += 5;
        state.hp = Math.min(state.maxHp, state.hp + 5);
    }
    else if (relicId === 'shield_capacitor') {
        state.maxShield += 5;
        state.shield = Math.min(state.maxShield, state.shield + 3);
    }
    state.pendingRelicChoices = [];
    state.relicSource = null;
    state.phase = 'playing';
    proceedToNextFloor(state, false, 0);
    state.lastLog = {
        key: 'log.relicPicked',
        params: { name: def.nameKey, lvl: newLvl },
        tone: 'relic'
    };
    state.lastFeedback = { kind: 'relic' };
    return state;
}
export function enterEndlessDive(state) {
    if (state.phase !== 'victory')
        return state;
    state.endlessExtended = true;
    state.phase = 'playing';
    state.hp = Math.min(state.maxHp, state.hp + 6);
    state.shield = Math.min(state.maxShield, state.shield + 4);
    state.ram = Math.min(state.maxRam, state.ram + 2);
    proceedToNextFloor(state, false, 0);
    state.lastLog = {
        key: 'log.endlessStart',
        params: { floor: state.floor },
        tone: 'boss'
    };
    return state;
}
export function createDefaultRecords(today = getUtcDateKey()) {
    return {
        bestStandardFloor: 0,
        bestStandardScore: 0,
        standardClears: 0,
        bestEndlessFloor: 0,
        bestEndlessScore: 0,
        dailyDate: today,
        dailyBestFloor: 0,
        dailyBestScore: 0,
        totalRuns: 0,
        totalDefeated: 0
    };
}
export function updateRecordsFromRun(records, state, isVictory) {
    const next = { ...records };
    let isNewRecord = false;
    next.totalRuns += 1;
    next.totalDefeated += state.enemiesDefeated;
    if (state.mode === 'daily') {
        const dateKey = state.dailyDate ?? getUtcDateKey();
        if (next.dailyDate !== dateKey) {
            next.dailyDate = dateKey;
            next.dailyBestFloor = 0;
            next.dailyBestScore = 0;
        }
        if (state.floor > next.dailyBestFloor ||
            (state.floor === next.dailyBestFloor && state.score > next.dailyBestScore)) {
            next.dailyBestFloor = Math.max(next.dailyBestFloor, state.floor);
            next.dailyBestScore = Math.max(next.dailyBestScore, state.score);
            isNewRecord = true;
        }
    }
    else if (state.mode === 'endless' || state.endlessExtended) {
        if (state.floor > next.bestEndlessFloor ||
            (state.floor === next.bestEndlessFloor && state.score > next.bestEndlessScore)) {
            next.bestEndlessFloor = Math.max(next.bestEndlessFloor, state.floor);
            next.bestEndlessScore = Math.max(next.bestEndlessScore, state.score);
            isNewRecord = true;
        }
    }
    if (state.mode === 'standard') {
        if (isVictory)
            next.standardClears += 1;
        if (state.floor > next.bestStandardFloor ||
            (state.floor === next.bestStandardFloor && state.score > next.bestStandardScore)) {
            next.bestStandardFloor = Math.max(next.bestStandardFloor, state.floor);
            next.bestStandardScore = Math.max(next.bestStandardScore, state.score);
            isNewRecord = true;
        }
    }
    return { records: next, isNewRecord };
}
