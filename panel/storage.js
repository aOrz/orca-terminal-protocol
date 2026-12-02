// Terminal Protocol - Safe Persistent Storage (Run State, Records, Settings)
import { SAVE_VERSION } from "./constants.js";
import { createDefaultRecords } from "./engine.js";
import { isLocalePref } from "./i18n.js";
export const STORAGE_KEYS = {
    run: 'terminal_protocol_run_v1',
    records: 'terminal_protocol_records_v1',
    settings: 'terminal_protocol_settings_v1'
};
function getStorage(custom) {
    if (custom !== undefined)
        return custom;
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            return window.localStorage;
        }
    }
    catch {
        return null;
    }
    return null;
}
function isProtocolId(val) {
    return val === 'infiltrator' || val === 'bastion' || val === 'overclock';
}
function isGameMode(val) {
    return val === 'standard' || val === 'daily' || val === 'endless';
}
export function createDefaultSettings() {
    return {
        muted: false,
        localePref: 'auto',
        lastProtocol: 'infiltrator',
        lastMode: 'standard'
    };
}
export function loadSettings(storage) {
    const store = getStorage(storage);
    const fallback = createDefaultSettings();
    if (!store)
        return fallback;
    try {
        const raw = store.getItem(STORAGE_KEYS.settings);
        if (!raw)
            return fallback;
        const parsed = JSON.parse(raw);
        return {
            muted: typeof parsed.muted === 'boolean' ? parsed.muted : fallback.muted,
            localePref: isLocalePref(parsed.localePref) ? parsed.localePref : fallback.localePref,
            lastProtocol: isProtocolId(parsed.lastProtocol) ? parsed.lastProtocol : fallback.lastProtocol,
            lastMode: isGameMode(parsed.lastMode) ? parsed.lastMode : fallback.lastMode
        };
    }
    catch {
        return fallback;
    }
}
export function saveSettings(settings, storage) {
    const store = getStorage(storage);
    if (!store)
        return;
    try {
        store.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    }
    catch {
        // Ignore quota / sandbox errors
    }
}
export function loadRecords(storage) {
    const store = getStorage(storage);
    const fallback = createDefaultRecords();
    if (!store)
        return fallback;
    try {
        const raw = store.getItem(STORAGE_KEYS.records);
        if (!raw)
            return fallback;
        const parsed = JSON.parse(raw);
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
        };
    }
    catch {
        return fallback;
    }
}
export function saveRecords(records, storage) {
    const store = getStorage(storage);
    if (!store)
        return;
    try {
        store.setItem(STORAGE_KEYS.records, JSON.stringify(records));
    }
    catch {
        // Ignore storage failures
    }
}
export function isValidSavedRun(candidate) {
    if (!candidate || typeof candidate !== 'object')
        return false;
    const s = candidate;
    if (s.version !== SAVE_VERSION)
        return false;
    if (s.phase !== 'playing' && s.phase !== 'relic')
        return false;
    if (!isGameMode(s.mode) || !isProtocolId(s.protocolId))
        return false;
    if (typeof s.floor !== 'number' || s.floor < 1)
        return false;
    if (typeof s.hp !== 'number' || s.hp <= 0)
        return false;
    if (!Array.isArray(s.cards) || s.cards.length === 0)
        return false;
    return true;
}
export function loadSavedRun(storage) {
    const store = getStorage(storage);
    if (!store)
        return null;
    try {
        const raw = store.getItem(STORAGE_KEYS.run);
        if (!raw)
            return null;
        const parsed = JSON.parse(raw);
        return isValidSavedRun(parsed) ? parsed : null;
    }
    catch {
        return null;
    }
}
export function saveActiveRun(state, storage) {
    const store = getStorage(storage);
    if (!store)
        return;
    if (state.phase === 'playing' || state.phase === 'relic') {
        try {
            store.setItem(STORAGE_KEYS.run, JSON.stringify(state));
        }
        catch {
            // Ignore storage failures
        }
    }
    else {
        clearSavedRun(store);
    }
}
export function clearSavedRun(storage) {
    const store = getStorage(storage);
    if (!store)
        return;
    try {
        store.removeItem(STORAGE_KEYS.run);
    }
    catch {
        // Ignore storage failures
    }
}
