// Terminal Protocol - Main UI Controller & Cyber Terminal Renderer
import { CyberAudio } from "./audio.js";
import { PROTOCOLS, PROTOCOL_ORDER, RELIC_MAP, STANDARD_TARGET_FLOORS } from "./constants.js";
import { advanceFloor, canAdvanceFloor, canRewriteNode, chooseRelic, createNewRun, enterEndlessDive, getEffectiveStats, getRelicLevel, getTotalRelicCount, isBossFloor, playCard, rewriteNode, updateRecordsFromRun } from "./engine.js";
import { HTML_LANG_BY_LOCALE, LOCALE_PREFS, resolveLocale, t } from "./i18n.js";
import { ADVANCE_SVG, BRAND_SVG, MENU_SVG, RELIC_SVG, REWRITE_SVG, SOUND_OFF_SVG, SOUND_ON_SVG, getCardIconSvg, getProtocolIconSvg } from "./icons.js";
import { getUtcDateKey } from "./rng.js";
import { clearSavedRun, loadRecords, loadSavedRun, loadSettings, saveActiveRun, saveRecords, saveSettings } from "./storage.js";
function escapeHtml(raw) {
    return raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
class TerminalProtocolApp {
    root;
    settings;
    records;
    audio;
    locale;
    state = null;
    savedRun = null;
    showMenu = true;
    showBuild = false;
    selectedMode;
    selectedProtocol;
    fxTimer = null;
    constructor(root) {
        this.root = root;
        this.settings = loadSettings();
        this.records = loadRecords();
        this.audio = new CyberAudio(this.settings.muted);
        this.locale = resolveLocale(this.settings.localePref);
        this.selectedMode = this.settings.lastMode;
        this.selectedProtocol = this.settings.lastProtocol;
        this.savedRun = loadSavedRun();
        this.applyDocumentLang();
        this.bindGlobalEvents();
        this.render();
    }
    applyDocumentLang() {
        document.documentElement.lang = HTML_LANG_BY_LOCALE[this.locale];
        document.title = t(this.locale, 'app.pageTitle');
    }
    setLocalePref(pref) {
        this.audio.play('click');
        this.settings = { ...this.settings, localePref: pref };
        this.locale = resolveLocale(pref);
        saveSettings(this.settings);
        this.applyDocumentLang();
        this.render();
    }
    toggleMute() {
        const nextMuted = !this.settings.muted;
        this.settings = { ...this.settings, muted: nextMuted };
        this.audio.setMuted(nextMuted);
        saveSettings(this.settings);
        if (!nextMuted) {
            this.audio.play('click');
        }
        this.render();
    }
    triggerFx(cls) {
        this.root.classList.remove('fx-damage', 'fx-crit', 'fx-shield');
        // Force reflow so rapid consecutive clicks replay animation
        void this.root.offsetWidth;
        this.root.classList.add(cls);
        if (this.fxTimer !== null) {
            window.clearTimeout(this.fxTimer);
        }
        this.fxTimer = window.setTimeout(() => {
            this.root.classList.remove('fx-damage', 'fx-crit', 'fx-shield');
            this.fxTimer = null;
        }, 340);
    }
    syncRunCompletion(prevPhase) {
        if (!this.state)
            return;
        if ((this.state.phase === 'gameover' || this.state.phase === 'victory') &&
            prevPhase !== this.state.phase) {
            const { records, isNewRecord } = updateRecordsFromRun(this.records, this.state, this.state.phase === 'victory');
            this.records = records;
            this.state.isNewRecord = isNewRecord;
            saveRecords(this.records);
            clearSavedRun();
            this.savedRun = null;
        }
        else if (this.state.phase === 'playing' || this.state.phase === 'relic') {
            saveActiveRun(this.state);
            this.savedRun = this.state;
        }
    }
    startNewRun(mode = this.selectedMode, protocolId = this.selectedProtocol) {
        this.audio.unlock();
        this.audio.play('advance');
        this.selectedMode = mode;
        this.selectedProtocol = protocolId;
        this.settings = { ...this.settings, lastMode: mode, lastProtocol: protocolId };
        saveSettings(this.settings);
        this.state = createNewRun(mode, protocolId);
        this.showMenu = false;
        this.showBuild = false;
        saveActiveRun(this.state);
        this.savedRun = this.state;
        this.render();
    }
    resumeRun() {
        const target = this.state ?? this.savedRun;
        if (!target)
            return;
        this.audio.unlock();
        this.audio.play('click');
        this.state = target;
        this.showMenu = false;
        this.showBuild = false;
        this.render();
    }
    handleCardClick(index) {
        if (!this.state || this.state.phase !== 'playing')
            return;
        const prevPhase = this.state.phase;
        const prevFloor = this.state.floor;
        playCard(this.state, index);
        const fb = this.state.lastFeedback;
        if (fb) {
            if (fb.kind === 'victory') {
                this.audio.play('victory');
                this.triggerFx('fx-crit');
            }
            else if (fb.kind === 'gameover') {
                this.audio.play('gameover');
                this.triggerFx('fx-damage');
            }
            else if (fb.kind === 'boss_defeat') {
                this.audio.play('boss_defeat');
                this.triggerFx('fx-crit');
            }
            else if (fb.kind === 'crit') {
                this.audio.play('crit');
                this.triggerFx('fx-crit');
            }
            else if (fb.kind === 'block') {
                this.audio.play('block');
                this.triggerFx('fx-shield');
            }
            else if (fb.kind === 'heal') {
                this.audio.play('heal');
            }
            else if (fb.kind === 'equip') {
                this.audio.play('equip');
            }
            else if (fb.kind === 'cache') {
                this.audio.play('cache');
            }
            else if (fb.kind === 'event') {
                this.audio.play('event');
                if ((fb.damageTaken ?? 0) > 0)
                    this.triggerFx('fx-damage');
            }
            else if (fb.kind === 'advance') {
                this.audio.play('advance');
            }
            else if (fb.kind === 'relic') {
                this.audio.play('relic');
            }
            else {
                this.audio.play('hit');
                if ((fb.damageTaken ?? 0) > 0) {
                    this.triggerFx('fx-damage');
                }
                else if ((fb.shieldBlocked ?? 0) > 0) {
                    this.triggerFx('fx-shield');
                }
            }
        }
        if (this.state.floor !== prevFloor && isBossFloor(this.state.floor)) {
            this.audio.play('boss_alert');
        }
        this.syncRunCompletion(prevPhase);
        this.render();
    }
    handleRewrite() {
        if (!this.state || !canRewriteNode(this.state))
            return;
        rewriteNode(this.state);
        this.audio.play('rewrite');
        saveActiveRun(this.state);
        this.savedRun = this.state;
        this.render();
    }
    handleAdvance() {
        if (!this.state || !canAdvanceFloor(this.state))
            return;
        const prevFloor = this.state.floor;
        advanceFloor(this.state, false);
        if (this.state.phase === 'relic') {
            this.audio.play('relic');
        }
        else if (this.state.floor !== prevFloor && isBossFloor(this.state.floor)) {
            this.audio.play('boss_alert');
        }
        else {
            this.audio.play('advance');
        }
        saveActiveRun(this.state);
        this.savedRun = this.state;
        this.render();
    }
    handleChooseRelic(index) {
        if (!this.state || this.state.phase !== 'relic')
            return;
        chooseRelic(this.state, index);
        if (isBossFloor(this.state.floor)) {
            this.audio.play('boss_alert');
        }
        else {
            this.audio.play('relic');
        }
        saveActiveRun(this.state);
        this.savedRun = this.state;
        this.render();
    }
    handleEnterEndless() {
        if (!this.state || this.state.phase !== 'victory')
            return;
        enterEndlessDive(this.state);
        this.audio.play('advance');
        saveActiveRun(this.state);
        this.savedRun = this.state;
        this.render();
    }
    formatLogText(state) {
        const rawParams = state.lastLog.params ?? {};
        const translatedParams = {};
        for (const [k, v] of Object.entries(rawParams)) {
            if (typeof v === 'string' && (k === 'name' || k === 'protocol')) {
                translatedParams[k] = t(this.locale, v);
            }
            else {
                translatedParams[k] = v;
            }
        }
        return t(this.locale, state.lastLog.key, translatedParams);
    }
    renderLangSwitcher() {
        const activeLangLabel = this.locale === 'zh' ? t(this.locale, 'lang.zh') : t(this.locale, 'lang.en');
        return `<div class="lang-switch" role="group" aria-label="${escapeHtml(t(this.locale, 'lang.ariaLabel'))}">
      ${LOCALE_PREFS.map((pref) => {
            const label = pref === 'auto'
                ? t(this.locale, 'lang.auto')
                : pref === 'zh'
                    ? t(this.locale, 'lang.zh')
                    : t(this.locale, 'lang.en');
            const active = this.settings.localePref === pref ? 'active' : '';
            const titleAttr = pref === 'auto'
                ? ` title="${escapeHtml(t(this.locale, 'lang.autoTitle', { lang: activeLangLabel }))}"`
                : '';
            return `<button type="button" class="lang-btn ${active}" data-action="set-locale" data-pref="${pref}" aria-pressed="${this.settings.localePref === pref}"${titleAttr}>${escapeHtml(label)}</button>`;
        }).join('')}
    </div>`;
    }
    renderTopbar() {
        const muteClass = this.settings.muted ? 'icon-btn muted' : 'icon-btn';
        const muteSvg = this.settings.muted ? SOUND_OFF_SVG : SOUND_ON_SVG;
        return `<header class="topbar">
      <div class="brand-wrap">
        <span class="brand-icon">${BRAND_SVG}</span>
        <span class="brand-title">${escapeHtml(t(this.locale, 'app.brand'))}</span>
      </div>
      <div class="topbar-controls">
        ${this.renderLangSwitcher()}
        <button type="button" class="${muteClass}" data-action="toggle-mute" title="${escapeHtml(t(this.locale, 'action.muteTitle'))}" aria-label="${escapeHtml(t(this.locale, 'action.muteTitle'))}">${muteSvg}</button>
        <button type="button" class="icon-btn" data-action="open-menu" title="${escapeHtml(t(this.locale, 'action.menuTitle'))}" aria-label="${escapeHtml(t(this.locale, 'action.menuTitle'))}">${MENU_SVG}</button>
      </div>
    </header>`;
    }
    renderCard(card, index, state) {
        const resolvedCls = card.resolved ? 'resolved' : '';
        const kindLabel = t(this.locale, `card.kind.${card.kind}`);
        const cardName = t(this.locale, card.nameKey);
        let cardDesc;
        if (card.kind === 'cache') {
            cardDesc = t(this.locale, card.descKey, { val: card.value });
        }
        else if (card.kind === 'event') {
            cardDesc = t(this.locale, card.descKey, {
                val: card.value,
                cost: card.secondaryValue
            });
        }
        else {
            cardDesc = t(this.locale, card.descKey);
        }
        let primaryStat = '';
        let secondaryStat = '';
        if (card.resolved) {
            primaryStat = t(this.locale, 'card.resolved');
        }
        else if (card.kind === 'enemy') {
            primaryStat = t(this.locale, 'card.stat.threat', { val: card.value });
        }
        else if (card.kind === 'boss') {
            primaryStat = t(this.locale, 'card.stat.bossHp', {
                val: card.value,
                max: card.maxHp ?? card.value
            });
            secondaryStat = t(this.locale, 'card.stat.bossAtk', { val: card.secondaryValue });
        }
        else if (card.kind === 'weapon') {
            primaryStat = t(this.locale, 'card.stat.atk', { val: card.value });
            secondaryStat = t(this.locale, 'card.stat.dur', { val: card.secondaryValue });
        }
        else if (card.kind === 'shield') {
            primaryStat = t(this.locale, 'card.stat.shield', { val: card.value });
        }
        else if (card.kind === 'heal') {
            primaryStat = t(this.locale, 'card.stat.heal', { val: card.value });
        }
        else if (card.kind === 'cache') {
            primaryStat = t(this.locale, 'card.stat.cache');
        }
        else if (card.kind === 'event') {
            primaryStat = t(this.locale, 'card.stat.eventRisk', { val: card.secondaryValue });
        }
        const traitHtml = !card.resolved && card.trait && card.trait !== 'none'
            ? `<div class="card-trait-row"><span class="trait-chip">${escapeHtml(t(this.locale, `card.trait.${card.trait}`))}</span></div>`
            : '';
        const bossHpHtml = card.kind === 'boss' && !card.resolved && card.maxHp
            ? `<div class="boss-hp-bar"><div class="boss-hp-fill" style="width:${Math.max(0, Math.min(100, Math.round((card.value / card.maxHp) * 100)))}%"></div></div>`
            : '';
        const disabled = card.resolved || state.phase !== 'playing' ? 'disabled' : '';
        return `<button type="button" class="node-card kind-${card.kind} ${resolvedCls}" data-action="play-card" data-index="${index}" ${disabled}>
      <div class="card-icon-wrap">${getCardIconSvg(card.kind)}</div>
      <div class="card-body">
        <div class="card-top-line">
          <span class="card-kind-tag">${escapeHtml(kindLabel)}</span>
          <span class="card-title">${escapeHtml(cardName)}</span>
        </div>
        <div class="card-desc">${escapeHtml(cardDesc)}</div>
        ${traitHtml}
        ${bossHpHtml}
      </div>
      <div class="card-right">
        <span class="card-stat-badge">${escapeHtml(primaryStat)}</span>
        ${secondaryStat ? `<span class="card-sub-stat">${escapeHtml(secondaryStat)}</span>` : ''}
        <span class="hotkey-pill">${index + 1}</span>
      </div>
    </button>`;
    }
    renderGameView(state) {
        const modeBadgeKey = state.mode === 'daily'
            ? 'mode.badgeDaily'
            : state.mode === 'endless' || state.endlessExtended
                ? 'mode.badgeEndless'
                : 'mode.badgeStandard';
        const modeCls = state.mode === 'daily'
            ? 'daily'
            : state.mode === 'endless' || state.endlessExtended
                ? 'endless'
                : 'standard';
        const floorLabel = state.mode === 'endless' || state.endlessExtended
            ? t(this.locale, 'hud.floorEndless', { floor: state.floor })
            : t(this.locale, 'hud.floorStandard', {
                floor: state.floor,
                target: state.targetFloors || STANDARD_TARGET_FLOORS
            });
        const hpPct = Math.max(0, Math.min(100, Math.round((state.hp / Math.max(1, state.maxHp)) * 100)));
        const shieldPct = Math.max(0, Math.min(100, Math.round((state.shield / Math.max(1, state.maxShield)) * 100)));
        const lowHpCls = state.hp * 2 < state.maxHp ? 'low' : '';
        const stats = getEffectiveStats(state, isBossFloor(state.floor));
        const weaponHtml = state.weapon
            ? `<div class="weapon-pill">
          <span class="weapon-dot"></span>
          <div class="weapon-info">
            <div class="weapon-name-row">
              <span class="weapon-name">${escapeHtml(t(this.locale, state.weapon.nameKey))}</span>
              ${stats.piercing ? `<span class="pierce-badge">${escapeHtml(t(this.locale, 'hud.pierceTag'))}</span>` : ''}
            </div>
            <div class="weapon-meta">${escapeHtml(t(this.locale, 'hud.weaponStats', {
                atk: stats.attack,
                dur: state.weapon.durability,
                max: state.weapon.maxDurability
            }))}</div>
          </div>
        </div>`
            : `<div class="weapon-pill unarmed">
          <span class="weapon-dot"></span>
          <div class="weapon-info">
            <div class="weapon-name-row">
              <span class="weapon-name">${escapeHtml(t(this.locale, 'hud.weaponSlot'))}</span>
              ${stats.piercing ? `<span class="pierce-badge">${escapeHtml(t(this.locale, 'hud.pierceTag'))}</span>` : ''}
            </div>
            <div class="weapon-meta">${escapeHtml(t(this.locale, 'hud.unarmed', { atk: stats.attack }))}</div>
          </div>
        </div>`;
        const ramPips = Array.from({ length: state.maxRam }, (_, i) => {
            return `<span class="ram-pip ${i < state.ram ? 'filled' : ''}"></span>`;
        }).join('');
        const bossNow = isBossFloor(state.floor);
        const readyAdvance = canAdvanceFloor(state);
        const remNeeded = Math.max(0, state.requiredToAdvance - state.resolvedThisFloor);
        const bannerHtml = bossNow
            ? `<div class="stage-banner boss">
          <span class="stage-banner-text">${escapeHtml(t(this.locale, 'hud.bossAlert'))}</span>
        </div>`
            : `<div class="stage-banner">
          <span class="stage-banner-text">${escapeHtml(readyAdvance ? t(this.locale, 'hud.floorReady') : t(this.locale, 'hud.floorProgress', { done: state.resolvedThisFloor, req: state.requiredToAdvance }))}</span>
          <span class="stage-banner-progress">${state.resolvedThisFloor}/${state.cards.length}</span>
        </div>`;
        const rewriteEnabled = canRewriteNode(state);
        const relicCount = getTotalRelicCount(state);
        return `<main class="game-shell">
      <section class="hud-panel" aria-label="Telemetry">
        <div class="hud-row-top">
          <div class="floor-pill">
            <span class="mode-badge ${modeCls}">${escapeHtml(t(this.locale, modeBadgeKey))}</span>
            <span class="floor-text">${escapeHtml(floorLabel)}</span>
          </div>
          <div class="score-combo">
            ${state.comboStreak > 1 ? `<span class="combo-chip">x${state.comboStreak}</span>` : ''}
            <span class="score-val">${state.score}</span>
          </div>
        </div>

        <div class="bars-grid">
          <div class="stat-meter">
            <div class="stat-meter-head">
              <span class="stat-label-hp ${lowHpCls}">${escapeHtml(t(this.locale, 'hud.hp'))}</span>
              <span class="stat-num">${state.hp}/${state.maxHp}</span>
            </div>
            <div class="bar-track"><div class="bar-fill hp ${lowHpCls}" style="width:${hpPct}%"></div></div>
          </div>
          <div class="stat-meter">
            <div class="stat-meter-head">
              <span class="stat-label-shield">${escapeHtml(t(this.locale, 'hud.shield'))}</span>
              <span class="stat-num">${state.shield}/${state.maxShield}</span>
            </div>
            <div class="bar-track"><div class="bar-fill shield" style="width:${shieldPct}%"></div></div>
          </div>
        </div>

        <div class="equip-ram-row">
          ${weaponHtml}
          <div class="ram-box">
            <span class="ram-head">${escapeHtml(t(this.locale, 'hud.ram'))} ${state.ram}/${state.maxRam}</span>
            <div class="ram-pips">${ramPips}</div>
          </div>
        </div>
      </section>

      <div class="terminal-log tone-${state.lastLog.tone}" role="status" aria-live="polite">${escapeHtml(this.formatLogText(state))}</div>

      ${bannerHtml}

      <section class="cards-stack" aria-label="Node Encounters">
        ${state.cards.map((card, idx) => this.renderCard(card, idx, state)).join('')}
      </section>

      <footer class="action-dock">
        <button type="button" class="dock-btn rewrite" data-action="rewrite" ${rewriteEnabled ? '' : 'disabled'} title="${escapeHtml(t(this.locale, 'action.rewriteTitle'))}">
          <span class="dock-btn-main">${REWRITE_SVG}${escapeHtml(t(this.locale, 'action.rewrite'))}</span>
          <span class="dock-btn-sub">${escapeHtml(t(this.locale, 'action.rewriteCost'))} [R]</span>
        </button>

        <button type="button" class="dock-btn advance ${readyAdvance ? 'ready' : ''}" data-action="advance" ${readyAdvance ? '' : 'disabled'} title="${escapeHtml(t(this.locale, 'action.advanceTitle'))}">
          <span class="dock-btn-main">${escapeHtml(t(this.locale, 'action.advance'))}${ADVANCE_SVG}</span>
          <span class="dock-btn-sub">${escapeHtml(bossNow
            ? 'BOSS'
            : readyAdvance
                ? '[Space]'
                : t(this.locale, 'action.advanceLocked', { rem: remNeeded }))}</span>
        </button>

        <button type="button" class="dock-btn build" data-action="toggle-build" title="${escapeHtml(t(this.locale, 'action.buildTitle'))}">
          <span class="dock-btn-main">${RELIC_SVG}${escapeHtml(t(this.locale, 'action.build'))}</span>
          <span class="dock-btn-sub">${escapeHtml(t(this.locale, 'hud.relicsBtn', { count: relicCount }))}</span>
        </button>
      </footer>
    </main>`;
    }
    renderMenuView() {
        const today = getUtcDateKey();
        const resumable = this.state && (this.state.phase === 'playing' || this.state.phase === 'relic')
            ? this.state
            : this.savedRun;
        const resumeHtml = resumable
            ? `<button type="button" class="resume-card" data-action="resume-run">
          <span class="resume-title">${escapeHtml(t(this.locale, 'menu.resumeBtn'))}</span>
          <span class="resume-meta">${escapeHtml(t(this.locale, 'menu.resumeMeta', {
                mode: t(this.locale, resumable.mode === 'daily'
                    ? 'mode.daily'
                    : resumable.mode === 'endless' || resumable.endlessExtended
                        ? 'mode.endless'
                        : 'mode.standard'),
                protocol: t(this.locale, PROTOCOLS[resumable.protocolId].nameKey),
                floor: resumable.floor,
                hp: resumable.hp,
                maxHp: resumable.maxHp
            }))}</span>
        </button>`
            : '';
        const recordText = this.selectedMode === 'standard'
            ? t(this.locale, 'menu.recordStandard', {
                floor: this.records.bestStandardFloor,
                score: this.records.bestStandardScore,
                clears: this.records.standardClears
            })
            : this.selectedMode === 'daily'
                ? t(this.locale, 'menu.recordDaily', {
                    date: today,
                    floor: this.records.dailyDate === today ? this.records.dailyBestFloor : 0,
                    score: this.records.dailyDate === today ? this.records.dailyBestScore : 0
                })
                : t(this.locale, 'menu.recordEndless', {
                    floor: this.records.bestEndlessFloor,
                    score: this.records.bestEndlessScore
                });
        const modes = [
            {
                id: 'standard',
                title: t(this.locale, 'mode.standard'),
                sub: t(this.locale, 'mode.standardSub')
            },
            {
                id: 'daily',
                title: t(this.locale, 'mode.daily'),
                sub: today
            },
            {
                id: 'endless',
                title: t(this.locale, 'mode.endless'),
                sub: t(this.locale, 'mode.endlessSub')
            }
        ];
        return `<main class="menu-screen">
      <section class="menu-hero">
        <div class="menu-hero-top">
          <span class="menu-hero-title">${escapeHtml(t(this.locale, 'menu.title'))}</span>
          <span class="mode-badge">v1.0</span>
        </div>
        <div class="menu-hero-sub">${escapeHtml(t(this.locale, 'menu.subtitle'))}</div>
      </section>

      ${resumeHtml}

      <div>
        <div class="section-label">${escapeHtml(t(this.locale, 'menu.selectMode'))}</div>
        <div class="mode-grid">
          ${modes
            .map((m) => `<button type="button" class="mode-card ${this.selectedMode === m.id ? 'selected' : ''}" data-action="select-mode" data-mode="${m.id}">
              <span class="mode-card-title">${escapeHtml(m.title)}</span>
              <span class="mode-card-sub">${escapeHtml(m.sub)}</span>
            </button>`)
            .join('')}
        </div>
      </div>

      <div class="record-strip">${escapeHtml(recordText)}</div>

      <div>
        <div class="section-label">${escapeHtml(t(this.locale, 'menu.selectProtocol'))}</div>
        <div class="protocol-list">
          ${PROTOCOL_ORDER.map((pid) => {
            const p = PROTOCOLS[pid];
            const selected = this.selectedProtocol === pid ? 'selected' : '';
            return `<button type="button" class="protocol-card ${selected}" style="--proto-accent:${p.accent}" data-action="select-protocol" data-protocol="${pid}">
              <div class="proto-icon">${getProtocolIconSvg(pid)}</div>
              <div class="proto-info">
                <div class="proto-head">
                  <span class="proto-name">${escapeHtml(t(this.locale, p.nameKey))}</span>
                  <span class="proto-tag">${escapeHtml(t(this.locale, p.taglineKey))}</span>
                </div>
                <div class="proto-passive">${escapeHtml(t(this.locale, p.passiveKey))}</div>
              </div>
            </button>`;
        }).join('')}
        </div>
      </div>

      <button type="button" class="primary-cta" data-action="start-run">${escapeHtml(t(this.locale, 'menu.startBtn'))}</button>

      <div class="shortcuts-foot">${escapeHtml(t(this.locale, 'menu.shortcutsHint'))}</div>
    </main>`;
    }
    renderRelicModal(state) {
        const titleKey = state.relicSource === 'boss' ? 'relicModal.titleBoss' : 'relicModal.titleFloor';
        return `<div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-title">${escapeHtml(t(this.locale, titleKey))}</div>
        <div class="modal-sub">${escapeHtml(t(this.locale, 'relicModal.subtitle'))}</div>
        <div class="relic-choice-list">
          ${state.pendingRelicChoices
            .map((rid, idx) => {
            const def = RELIC_MAP[rid];
            const cur = getRelicLevel(state, rid);
            const lvlText = cur === 0
                ? t(this.locale, 'relicModal.levelNew')
                : t(this.locale, 'relicModal.levelUp', { from: cur, to: cur + 1 });
            return `<button type="button" class="relic-option rarity-${def.rarity}" data-action="pick-relic" data-index="${idx}">
                <div class="relic-option-head">
                  <span class="relic-option-name">[${idx + 1}] ${escapeHtml(t(this.locale, def.nameKey))}</span>
                  <span class="relic-option-meta">
                    <span class="rarity-tag">${escapeHtml(t(this.locale, `relic.rarity.${def.rarity}`))}</span>
                    <span>${escapeHtml(lvlText)}</span>
                  </span>
                </div>
                <div class="relic-option-desc">${escapeHtml(t(this.locale, def.descKey))}</div>
              </button>`;
        })
            .join('')}
        </div>
      </div>
    </div>`;
    }
    renderBuildModal(state) {
        const stats = getEffectiveStats(state, isBossFloor(state.floor));
        const ownedEntries = Object.entries(state.relics).filter(([, lvl]) => lvl > 0);
        return `<div class="modal-backdrop" data-action="close-build-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-title">${escapeHtml(t(this.locale, 'buildModal.title'))}</div>
        <div class="modal-sub">${escapeHtml(t(this.locale, PROTOCOLS[state.protocolId].nameKey))} · ${escapeHtml(t(this.locale, PROTOCOLS[state.protocolId].passiveKey))}</div>

        <div class="summary-grid">
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'buildModal.statsAtk'))}</span>
            <span class="summary-val">${stats.attack}</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'buildModal.statsCrit'))}</span>
            <span class="summary-val">${Math.round(stats.critChance * 100)}% / ${stats.critMultiplier.toFixed(2)}x</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'buildModal.statsCombo'))}</span>
            <span class="summary-val">+${stats.comboBonus}</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'buildModal.statsKills'))}</span>
            <span class="summary-val">${state.enemiesDefeated} / ${state.bossesDefeated}</span>
          </div>
        </div>

        <div class="section-label">${escapeHtml(t(this.locale, 'buildModal.relicsTitle'))}</div>
        <div class="relic-owned-list">
          ${ownedEntries.length === 0
            ? `<div class="modal-sub">${escapeHtml(t(this.locale, 'buildModal.relicsEmpty'))}</div>`
            : ownedEntries
                .map(([rid, lvl]) => {
                const def = RELIC_MAP[rid];
                return `<div class="relic-owned-item">
                      <div class="relic-owned-head">
                        <span>${escapeHtml(t(this.locale, def.nameKey))}</span>
                        <span class="relic-owned-lvl">Lv.${lvl}</span>
                      </div>
                      <div class="relic-owned-desc">${escapeHtml(t(this.locale, def.descKey))}</div>
                    </div>`;
            })
                .join('')}
        </div>

        <button type="button" class="secondary-cta" data-action="close-build">${escapeHtml(t(this.locale, 'buildModal.close'))}</button>
      </div>
    </div>`;
    }
    renderEndModal(state) {
        const isVictory = state.phase === 'victory';
        const titleKey = isVictory ? 'endModal.victoryTitle' : 'endModal.gameoverTitle';
        const subKey = isVictory ? 'endModal.victorySub' : 'endModal.gameoverSub';
        return `<div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-card ${isVictory ? 'victory' : 'gameover'}">
        <div class="modal-title">${escapeHtml(t(this.locale, titleKey))}</div>
        <div class="modal-sub">${escapeHtml(t(this.locale, subKey))}</div>
        ${state.isNewRecord ? `<span class="record-badge">${escapeHtml(t(this.locale, 'endModal.newRecord'))}</span>` : ''}

        <div class="summary-grid">
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'endModal.statFloor'))}</span>
            <span class="summary-val">F${state.floor}</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'endModal.statScore'))}</span>
            <span class="summary-val">${state.score}</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'endModal.statKills'))}</span>
            <span class="summary-val">${state.enemiesDefeated}</span>
          </div>
          <div class="summary-cell">
            <span class="summary-label">${escapeHtml(t(this.locale, 'endModal.statCombo'))}</span>
            <span class="summary-val">x${state.maxCombo}</span>
          </div>
        </div>

        <div class="modal-actions">
          ${isVictory
            ? `<button type="button" class="primary-cta" data-action="enter-endless">${escapeHtml(t(this.locale, 'endModal.enterEndless'))}</button>`
            : ''}
          <button type="button" class="${isVictory ? 'secondary-cta' : 'primary-cta'}" data-action="retry-run">${escapeHtml(t(this.locale, 'endModal.retry'))}</button>
          <button type="button" class="secondary-cta" data-action="open-menu">${escapeHtml(t(this.locale, 'endModal.backMenu'))}</button>
        </div>
      </div>
    </div>`;
    }
    render() {
        const showingGame = !this.showMenu && this.state !== null;
        let modalHtml = '';
        if (showingGame && this.state) {
            if (this.state.phase === 'relic') {
                modalHtml = this.renderRelicModal(this.state);
            }
            else if (this.state.phase === 'victory' || this.state.phase === 'gameover') {
                modalHtml = this.renderEndModal(this.state);
            }
            else if (this.showBuild) {
                modalHtml = this.renderBuildModal(this.state);
            }
        }
        this.root.innerHTML = `
      ${this.renderTopbar()}
      ${showingGame && this.state ? this.renderGameView(this.state) : this.renderMenuView()}
      ${modalHtml}
    `;
    }
    bindGlobalEvents() {
        this.root.addEventListener('click', (ev) => {
            const target = ev.target;
            if (!target)
                return;
            const backdrop = target.closest('[data-action="close-build-backdrop"]');
            if (backdrop && target === backdrop) {
                this.showBuild = false;
                this.render();
                return;
            }
            const btn = target.closest('[data-action]');
            if (!btn)
                return;
            const action = btn.dataset.action;
            switch (action) {
                case 'set-locale': {
                    const pref = btn.dataset.pref;
                    if (pref)
                        this.setLocalePref(pref);
                    break;
                }
                case 'toggle-mute':
                    this.toggleMute();
                    break;
                case 'open-menu':
                    this.audio.play('click');
                    this.showBuild = false;
                    this.showMenu = !this.showMenu || !this.state || this.state.phase === 'gameover' || this.state.phase === 'victory';
                    if (this.state && (this.state.phase === 'playing' || this.state.phase === 'relic')) {
                        saveActiveRun(this.state);
                        this.savedRun = this.state;
                    }
                    this.render();
                    break;
                case 'select-mode': {
                    const mode = btn.dataset.mode;
                    if (mode) {
                        this.audio.play('click');
                        this.selectedMode = mode;
                        this.render();
                    }
                    break;
                }
                case 'select-protocol': {
                    const pid = btn.dataset.protocol;
                    if (pid) {
                        this.audio.play('click');
                        this.selectedProtocol = pid;
                        this.render();
                    }
                    break;
                }
                case 'start-run':
                    this.startNewRun(this.selectedMode, this.selectedProtocol);
                    break;
                case 'resume-run':
                    this.resumeRun();
                    break;
                case 'play-card': {
                    const idx = Number(btn.dataset.index);
                    if (!Number.isNaN(idx))
                        this.handleCardClick(idx);
                    break;
                }
                case 'rewrite':
                    this.handleRewrite();
                    break;
                case 'advance':
                    this.handleAdvance();
                    break;
                case 'toggle-build':
                    this.audio.play('click');
                    this.showBuild = !this.showBuild;
                    this.render();
                    break;
                case 'close-build':
                    this.audio.play('click');
                    this.showBuild = false;
                    this.render();
                    break;
                case 'pick-relic': {
                    const idx = Number(btn.dataset.index);
                    if (!Number.isNaN(idx))
                        this.handleChooseRelic(idx);
                    break;
                }
                case 'enter-endless':
                    this.handleEnterEndless();
                    break;
                case 'retry-run':
                    if (this.state) {
                        this.startNewRun(this.state.mode, this.state.protocolId);
                    }
                    break;
            }
        });
        window.addEventListener('keydown', (ev) => {
            if (ev.metaKey || ev.ctrlKey || ev.altKey)
                return;
            const key = ev.key.toLowerCase();
            if (key === 'm') {
                ev.preventDefault();
                this.toggleMute();
                return;
            }
            if (key === 'escape') {
                if (this.showBuild) {
                    this.showBuild = false;
                    this.render();
                }
                else if (this.showMenu && this.state && (this.state.phase === 'playing' || this.state.phase === 'relic')) {
                    this.showMenu = false;
                    this.render();
                }
                return;
            }
            if (this.showMenu || !this.state)
                return;
            if (this.state.phase === 'relic') {
                if (key === '1' || key === '2' || key === '3') {
                    ev.preventDefault();
                    this.handleChooseRelic(Number(key) - 1);
                }
                return;
            }
            if (this.state.phase !== 'playing')
                return;
            if (key === 'b') {
                ev.preventDefault();
                this.showBuild = !this.showBuild;
                this.render();
                return;
            }
            if (this.showBuild)
                return;
            if (key === '1' || key === '2' || key === '3') {
                ev.preventDefault();
                this.handleCardClick(Number(key) - 1);
            }
            else if (key === 'r') {
                ev.preventDefault();
                this.handleRewrite();
            }
            else if (key === ' ' || key === 'enter') {
                if (canAdvanceFloor(this.state)) {
                    ev.preventDefault();
                    this.handleAdvance();
                }
            }
        });
    }
}
const rootEl = document.getElementById('app');
if (rootEl) {
    new TerminalProtocolApp(rootEl);
}
