// Terminal Protocol - Zero-Dependency Strongly-Typed Bilingual i18n (zh / en)
export const SUPPORTED_LOCALES = ['zh', 'en'];
export const LOCALE_PREFS = ['auto', 'zh', 'en'];
export const HTML_LANG_BY_LOCALE = {
    zh: 'zh-CN',
    en: 'en'
};
const ZH_MESSAGES = {
    // App & Header
    'app.pageTitle': '终端协议 · Terminal Protocol',
    'app.brand': '终端协议',
    'app.brandSub': 'TERMINAL PROTOCOL',
    // Language Switcher
    'lang.ariaLabel': '切换界面语言',
    'lang.auto': 'Auto',
    'lang.zh': '中文',
    'lang.en': 'EN',
    'lang.autoTitle': '自动检测语言（当前：{lang}）',
    // Modes
    'mode.standard': '标准爬塔',
    'mode.standardSub': '15 层主控突破',
    'mode.daily': '每日种子',
    'mode.dailySub': '{date} 固定牌序',
    'mode.endless': '无尽深潜',
    'mode.endlessSub': '无限层极限挑战',
    'mode.badgeStandard': '标准',
    'mode.badgeDaily': '每日',
    'mode.badgeEndless': '无尽',
    // Protocols (3 Starter Builds)
    'protocol.infiltrator.name': '渗透协议',
    'protocol.infiltrator.tagline': '高攻速 · 暴击穿透',
    'protocol.infiltrator.passive': '25% 暴击率 (1.75x) · 基础攻击 +1',
    'protocol.bastion.name': '堡垒协议',
    'protocol.bastion.tagline': '高护盾 · 格挡反伤',
    'protocol.bastion.passive': '每层 +2 防火墙 · 护盾反击减伤 1',
    'protocol.overclock.name': '超频协议',
    'protocol.overclock.tagline': '高算力 · 刷新操控',
    'protocol.overclock.passive': '过层额外 +1 算力 · 重写 +1 盾 · 分数 +20%',
    // HUD
    'hud.floorStandard': '节点 F{floor}/{target}',
    'hud.floorEndless': '深潜 F{floor} ∞',
    'hud.score': '分数',
    'hud.combo': '连击',
    'hud.hp': '完整度',
    'hud.shield': '防火墙',
    'hud.ram': '算力',
    'hud.weaponSlot': '漏洞槽',
    'hud.unarmed': '徒手指令 (ATK {atk})',
    'hud.weaponStats': 'ATK {atk} · 耐久 {dur}/{max}',
    'hud.pierceTag': '穿透',
    'hud.relicsBtn': '遗物 {count}',
    'hud.bossAlert': '警报 · 精英首领节点',
    'hud.floorProgress': '已处理 {done}/{req} 张',
    'hud.floorReady': '可推进下一层（清场有额外加分）',
    'hud.bossObjective': '击破首领完整度以突破当前节点',
    // Action Bar & Controls
    'action.rewrite': '重写节点',
    'action.rewriteCost': '1 算力',
    'action.rewriteTitle': '消耗 1 算力刷新未处理卡片 (R)',
    'action.advance': '推进下层',
    'action.advanceLocked': '需处理 {rem} 张',
    'action.advanceTitle': '推进到下一层节点 (Space / Enter)',
    'action.build': '构筑',
    'action.buildTitle': '查看当前协议与内核遗物 (B)',
    'action.muteTitle': '开启或静音音效 (M)',
    'action.menuTitle': '返回主菜单',
    'action.soundOn': '音效',
    'action.soundMuted': '静音',
    // Menu Overlay
    'menu.title': '终端协议',
    'menu.subtitle': '3 分钟极速赛博卡牌爬塔 · 纯回合随时暂停',
    'menu.resumeBtn': '继续上次入侵',
    'menu.resumeMeta': '{mode} · {protocol} · F{floor} · HP {hp}/{maxHp}',
    'menu.selectMode': '入侵模式',
    'menu.selectProtocol': '选择初始协议',
    'menu.startBtn': '启动入侵协议',
    'menu.recordStandard': '最高 F{floor} · {score}分 · 通关 {clears}次',
    'menu.recordDaily': '{date} · 最高 F{floor} · {score}分',
    'menu.recordEndless': '最高 F{floor} · {score}分',
    'menu.shortcutsHint': '快捷键：1/2/3 选卡 · R 重写 · Space 推进 · M 静音',
    'menu.backToGame': '返回对局',
    // Card Kinds & Badges
    'card.kind.enemy': '敌对进程',
    'card.kind.boss': '首领核心',
    'card.kind.weapon': '漏洞武器',
    'card.kind.shield': '防火墙',
    'card.kind.heal': '散热包',
    'card.kind.cache': '加密宝箱',
    'card.kind.event': '异常事件',
    'card.resolved': '已处理',
    'card.stat.threat': '威胁 {val}',
    'card.stat.bossHp': 'HP {val}/{max}',
    'card.stat.bossAtk': '反击 {val}',
    'card.stat.atk': 'ATK {val}',
    'card.stat.dur': '耐久 {val}',
    'card.stat.shield': '+{val} 盾',
    'card.stat.heal': '+{val} HP',
    'card.stat.cache': '+1 算力',
    'card.stat.eventRisk': '风险 {val}',
    'card.trait.armor': '装甲 -1伤',
    'card.trait.drain': '噬能 -1RAM',
    'card.trait.volatile': '过载 +1反伤',
    // Enemies
    'enemy.daemon.name': '巡逻守护进程',
    'enemy.daemon.desc': '标准监控节点，无武器时将硬吃全额反击。',
    'enemy.worm.name': '蠕虫嗅探器',
    'enemy.worm.desc': '高速扫描进程，击破可获得稳定积分。',
    'enemy.trojan.name': '特洛伊木马',
    'enemy.trojan.desc': '伪装恶意程序，携带易爆过载模块。',
    'enemy.sentinel.name': '哨戒防火墙',
    'enemy.sentinel.desc': '强化装甲进程，非穿透攻击减伤 1 点。',
    'enemy.siphon.name': '算力虹吸虫',
    'enemy.siphon.desc': '若对你造成生命伤害，将抽走 1 点算力。',
    'enemy.miner.name': '暗网算力傀儡',
    'enemy.miner.desc': '高威胁高回报重型节点，建议先装配武器。',
    // Bosses
    'boss.gateway_sentinel.name': '网关哨兵 · MK-V',
    'boss.gateway_sentinel.desc': '第 5 层守门精英。拥有厚重装甲，每次受击将反击。',
    'boss.quantum_auditor.name': '量子审计官 · Q10',
    'boss.quantum_auditor.desc': '第 10 层安全审计首领。破盾反击会抽取算力。',
    'boss.root_core.name': '根权限核心 · ROOT',
    'boss.root_core.desc': '第 15 层终极主控！击毁核心即夺取最高终端权限。',
    'boss.apex_daemon.name': '深渊迭代核心 · ∞',
    'boss.apex_daemon.desc': '无尽深潜高维守护者，每 5 层自我进化。',
    // Weapons
    'weapon.dagger.name': '零日短刃',
    'weapon.dagger.desc': '轻型渗透脚本，附带护甲穿透特性。',
    'weapon.baton.name': '脉冲震荡棍',
    'weapon.baton.desc': '稳健防御型攻击指令，耐用可靠。',
    'weapon.script.name': '超频注入器',
    'weapon.script.desc': '高效攻击指令，适合快速清场。',
    'weapon.overflow.name': '栈溢出冲击',
    'weapon.overflow.desc': '高爆发漏洞武器，迅速压低敌方反击。',
    'weapon.sqli.name': 'SQL 穿透矛',
    'weapon.sqli.desc': '无视敌方装甲减伤的精准注入武器。',
    'weapon.kernel_spike.name': '内核尖刺',
    'weapon.kernel_spike.desc': '高危提权武器，专克重甲与首领。',
    'weapon.quantum_blade.name': '量子解构刃',
    'weapon.quantum_blade.desc': '顶级穿透漏洞武器，耐久高伤害猛。',
    // Shields
    'shield.filter.name': '封包过滤器',
    'shield.filter.desc': '快速补充防火墙护盾，吸收后续反击伤害。',
    'shield.aegis.name': '神盾代理层',
    'shield.aegis.desc': '高强度加密护盾，大幅提升生存空间。',
    'shield.quantum_wall.name': '量子隔离墙',
    'shield.quantum_wall.desc': '顶级防火墙补给，满盾时额外转化积分。',
    // Heals
    'heal.paste.name': '液态散热膏',
    'heal.paste.desc': '修复终端系统完整度（HP）。',
    'heal.flush.name': '冷媒循环包',
    'heal.flush.desc': '深度降温维护，大幅恢复完整度。',
    'heal.patch.name': '内核热补丁',
    'heal.patch.desc': '紧急修复核心损伤，稳住危急血线。',
    // Caches
    'cache.vault.name': '加密数据箱',
    'cache.vault.desc': '安全解密：获得 +1 算力、+{val} 防火墙与积分。',
    'cache.key.name': '密钥碎片库',
    'cache.key.desc': '安全解密：获得 +1 算力、+{val} 完整度与积分。',
    'cache.overdrive.name': '超频核心盒',
    'cache.overdrive.desc': '安全解密：获得 +1 算力与本层 +{val} 临时攻击。',
    // Events
    'event.surge.name': '电压超频脉冲',
    'event.surge.desc': '承受 {cost} 点热伤（可护盾格挡），换取 +2 算力与本层 +{val} 攻击。',
    'event.leak.name': '内存溢出漏洞',
    'event.leak.desc': '承受 {cost} 点反噬，永久提升 +{val} 最大完整度并获 180 分。',
    'event.trap.name': '蜜罐陷阱节点',
    'event.trap.desc': '触发将承受 {cost} 点伤害并获得 {val} 分，可选择绕过或重写！',
    // 16 Kernel Modules (Relics)
    'relic.rarity.common': '常规',
    'relic.rarity.rare': '稀有',
    'relic.rarity.epic': '核心',
    'relic.overflow_combo.name': '溢出连击',
    'relic.overflow_combo.desc': '连续无伤击杀敌对进程时，每层连击提供 +1 攻击（受生命伤害重置）。',
    'relic.zero_day_pierce.name': '零日穿透',
    'relic.zero_day_pierce.desc': '所有攻击 +2 伤害，且无视敌方装甲减伤。',
    'relic.vampiric_cache.name': '吸血缓存',
    'relic.vampiric_cache.desc': '无生命损伤击破敌对进程时，恢复 +2 完整度。',
    'relic.auto_firewall.name': '自动防火墙',
    'relic.auto_firewall.desc': '每进入新的一层自动获得 +3 防火墙护盾。',
    'relic.overclock_crit.name': '过载暴击',
    'relic.overclock_crit.desc': '暴击率 +15%，暴击倍率 +0.25x。',
    'relic.ram_expansion.name': '算力扩容',
    'relic.ram_expansion.desc': '最大算力 +2 并立即恢复 +2；重写节点额外 +2 本层攻击。',
    'relic.reactive_plating.name': '反制装甲',
    'relic.reactive_plating.desc': '护盾格挡时减少 1 点最终伤害并额外获得 +25 分。',
    'relic.cryo_sink.name': '液氮散热',
    'relic.cryo_sink.desc': '最大完整度 +5 并回血 +5；散热包额外回复 +2 HP。',
    'relic.weapon_recycler.name': '武器回收',
    'relic.weapon_recycler.desc': '新装备武器耐久 +1；武器耗尽碎裂时获得 +3 防火墙。',
    'relic.packet_siphon.name': '数据包虹吸',
    'relic.packet_siphon.desc': '开启加密宝箱或全清当前层时，额外获得 +1 算力与 +80 分。',
    'relic.emp_discharge.name': 'EMP 脉冲',
    'relic.emp_discharge.desc': '击破敌对进程时，对本层其余敌人造成 2 点连锁削弱。',
    'relic.shield_capacitor.name': '护盾电容',
    'relic.shield_capacitor.desc': '防火墙上限 +5；护盾卡额外提供 +2 防火墙。',
    'relic.ghost_proxy.name': '幽灵代理',
    'relic.ghost_proxy.desc': '每层首次受到的伤害降低 3 点。',
    'relic.root_exploit.name': '提权脚本',
    'relic.root_exploit.desc': '对首领节点攻击 +3；徒手攻击伤害 +2。',
    'relic.thermal_boost.name': '热能超频',
    'relic.thermal_boost.desc': '当完整度低于 50% 时，获得 +4 攻击与 +20% 暴击率。',
    'relic.heuristic_scan.name': '启发式扫描',
    'relic.heuristic_scan.desc': '重写节点必出武器或护盾，并恢复 +1 完整度。',
    // Modals: Relic Picker
    'relicModal.titleFloor': '节点突破 · 内核遗物三选一',
    'relicModal.titleBoss': '首领击破 · 核心遗物奖励',
    'relicModal.subtitle': '选择 1 项可叠加内核遗物（点击或按 1 / 2 / 3）',
    'relicModal.levelNew': 'NEW',
    'relicModal.levelUp': 'Lv.{from} → Lv.{to}',
    // Modals: Build Drawer
    'buildModal.title': '当前入侵构筑',
    'buildModal.statsAtk': '当前有效攻击',
    'buildModal.statsCrit': '暴击率 / 倍率',
    'buildModal.statsCombo': '当前连击加成',
    'buildModal.statsKills': '击破进程 / 首领',
    'buildModal.relicsTitle': '已装载内核遗物',
    'buildModal.relicsEmpty': '暂未装载内核遗物（每 3 层及首领层解锁三选一）',
    'buildModal.close': '关闭',
    // Modals: Victory & Game Over
    'endModal.victoryTitle': 'ROOT 权限已夺取！',
    'endModal.victorySub': '成功突破全部 15 层系统节点，瓦解主控核心。',
    'endModal.gameoverTitle': '入侵连接中断',
    'endModal.gameoverSub': '终端完整度归零，安全协议强制断开了你的会话。',
    'endModal.newRecord': '新纪录！',
    'endModal.statFloor': '抵达层级',
    'endModal.statScore': '最终得分',
    'endModal.statKills': '击破进程',
    'endModal.statCombo': '最高连击',
    'endModal.enterEndless': '继续无尽深潜 (F16+)',
    'endModal.retry': '原协议再来一局',
    'endModal.backMenu': '返回主菜单',
    // Combat / Terminal Log Messages
    'log.start': '会话初始化完成：{protocol} 已接入节点 F1。',
    'log.cleanKill': '干净击破 [{name}]（造成 {atk} 伤，0 损伤）！',
    'log.critKill': '[暴击!] 击破 [{name}]（造成 {atk} 伤，承伤 {dmg}）。',
    'log.clash': '交战 [{name}]：造成 {atk} 伤，格挡 {blk}，承伤 {dmg}。',
    'log.bossHit': '攻击首领 [{name}] 造成 {atk} 伤（剩余 HP {hp}），格挡 {blk} 承伤 {dmg}。',
    'log.bossDefeat': '首领 [{name}] 核心瓦解！+{score} 分！',
    'log.equip': '已装载漏洞武器 [{name}]（ATK {atk} / 耐久 {dur}）。',
    'log.shield': '防火墙强化：+{val} 护盾。',
    'log.heal': '系统散热完成：恢复 +{val} 完整度。',
    'log.cache': '解密 [{name}] 成功：+1 算力并获得补给！',
    'log.event': '触发异常 [{name}]：承伤 {dmg}，协议已结算。',
    'log.rewrite': '消耗 1 算力重写当前节点牌组。',
    'log.advance': '突破进入节点 F{floor}（+1 算力）。',
    'log.fullClear': '全清突破进入节点 F{floor}（奖励 +{bonus} 分）！',
    'log.relicPicked': '内核遗物 [{name}] 已装载（Lv.{lvl}）。',
    'log.endlessStart': '已突破主控限制，进入无尽深潜 F{floor}！'
};
const EN_MESSAGES = {
    // App & Header
    'app.pageTitle': 'Terminal Protocol · Cyber Card Crawler',
    'app.brand': 'TERMINAL PROTOCOL',
    'app.brandSub': 'CYBER CARD CRAWLER',
    // Language Switcher
    'lang.ariaLabel': 'Switch interface language',
    'lang.auto': 'Auto',
    'lang.zh': '中文',
    'lang.en': 'EN',
    'lang.autoTitle': 'Auto-detect language (active: {lang})',
    // Modes
    'mode.standard': 'Standard Breach',
    'mode.standardSub': '15-Floor Root Run',
    'mode.daily': 'Daily Seed',
    'mode.dailySub': '{date} Fixed Deck',
    'mode.endless': 'Endless Dive',
    'mode.endlessSub': 'Infinite Depth Run',
    'mode.badgeStandard': 'STD',
    'mode.badgeDaily': 'DAILY',
    'mode.badgeEndless': 'ENDLESS',
    // Protocols (3 Starter Builds)
    'protocol.infiltrator.name': 'Infiltrator',
    'protocol.infiltrator.tagline': 'High Offense · Crit Pierce',
    'protocol.infiltrator.passive': '25% Crit (1.75x) · +1 Base ATK',
    'protocol.bastion.name': 'Bastion',
    'protocol.bastion.tagline': 'Heavy Shield · Reflect',
    'protocol.bastion.passive': '+2 Shield/Floor · -1 Blocked DMG',
    'protocol.overclock.name': 'Overclock',
    'protocol.overclock.tagline': 'High RAM · Deck Control',
    'protocol.overclock.passive': '+1 RAM/Floor · Rewrite +1 SHD · +20% Score',
    // HUD
    'hud.floorStandard': 'NODE F{floor}/{target}',
    'hud.floorEndless': 'DIVE F{floor} ∞',
    'hud.score': 'SCORE',
    'hud.combo': 'COMBO',
    'hud.hp': 'HP',
    'hud.shield': 'SHIELD',
    'hud.ram': 'RAM',
    'hud.weaponSlot': 'EXPLOIT',
    'hud.unarmed': 'Bare Shell (ATK {atk})',
    'hud.weaponStats': 'ATK {atk} · DUR {dur}/{max}',
    'hud.pierceTag': 'PIERCE',
    'hud.relicsBtn': 'RELICS {count}',
    'hud.bossAlert': 'ALERT · BOSS NODE DETECTED',
    'hud.floorProgress': 'Resolved {done}/{req}',
    'hud.floorReady': 'Ready to advance (clear all 3 for bonus)',
    'hud.bossObjective': 'Destroy Boss Integrity to breach this node',
    // Action Bar & Controls
    'action.rewrite': 'Rewrite',
    'action.rewriteCost': '1 RAM',
    'action.rewriteTitle': 'Spend 1 RAM to reroll remaining cards (R)',
    'action.advance': 'Next Floor',
    'action.advanceLocked': 'Need {rem} more',
    'action.advanceTitle': 'Advance to next node floor (Space / Enter)',
    'action.build': 'Build',
    'action.buildTitle': 'Inspect protocol & kernel relics (B)',
    'action.muteTitle': 'Toggle sound effects (M)',
    'action.menuTitle': 'Open main menu',
    'action.soundOn': 'SFX',
    'action.soundMuted': 'Muted',
    // Menu Overlay
    'menu.title': 'TERMINAL PROTOCOL',
    'menu.subtitle': '3-min turn-based cyber card crawler · pause anytime',
    'menu.resumeBtn': 'Resume Active Breach',
    'menu.resumeMeta': '{mode} · {protocol} · F{floor} · HP {hp}/{maxHp}',
    'menu.selectMode': 'BREACH MODE',
    'menu.selectProtocol': 'STARTER PROTOCOL',
    'menu.startBtn': 'INITIATE BREACH',
    'menu.recordStandard': 'Best F{floor} · {score} pts · {clears} clears',
    'menu.recordDaily': '{date} · Best F{floor} · {score} pts',
    'menu.recordEndless': 'Best F{floor} · {score} pts',
    'menu.shortcutsHint': 'Keys: 1/2/3 Card · R Rewrite · Space Next · M Mute',
    'menu.backToGame': 'Back to Run',
    // Card Kinds & Badges
    'card.kind.enemy': 'HOSTILE',
    'card.kind.boss': 'BOSS CORE',
    'card.kind.weapon': 'EXPLOIT',
    'card.kind.shield': 'FIREWALL',
    'card.kind.heal': 'COOLER',
    'card.kind.cache': 'CACHE',
    'card.kind.event': 'ANOMALY',
    'card.resolved': 'CLEARED',
    'card.stat.threat': 'THREAT {val}',
    'card.stat.bossHp': 'HP {val}/{max}',
    'card.stat.bossAtk': 'ATK {val}',
    'card.stat.atk': 'ATK {val}',
    'card.stat.dur': 'DUR {val}',
    'card.stat.shield': '+{val} SHD',
    'card.stat.heal': '+{val} HP',
    'card.stat.cache': '+1 RAM',
    'card.stat.eventRisk': 'DMG {val}',
    'card.trait.armor': 'ARMOR -1',
    'card.trait.drain': 'DRAIN RAM',
    'card.trait.volatile': 'VOLATILE +1',
    // Enemies
    'enemy.daemon.name': 'Patrol Daemon',
    'enemy.daemon.desc': 'Standard watchdog process. Retaliates hard if unarmed.',
    'enemy.worm.name': 'Packet Worm',
    'enemy.worm.desc': 'Fast scanner node. Clean purge yields steady score.',
    'enemy.trojan.name': 'Trojan Payload',
    'enemy.trojan.desc': 'Disguised malware carrying a volatile feedback spike.',
    'enemy.sentinel.name': 'Sentry Firewall',
    'enemy.sentinel.desc': 'Armored defender: reduces non-piercing hits by 1.',
    'enemy.siphon.name': 'RAM Siphon',
    'enemy.siphon.desc': 'Drains 1 RAM if its counter-attack damages your HP.',
    'enemy.miner.name': 'Darknet Golem',
    'enemy.miner.desc': 'Heavy threat with high score yield. Equip an exploit first.',
    // Bosses
    'boss.gateway_sentinel.name': 'Gateway Sentinel · MK-V',
    'boss.gateway_sentinel.desc': 'Floor 5 Gatekeeper. Armored hull that counters every strike.',
    'boss.quantum_auditor.name': 'Quantum Auditor · Q10',
    'boss.quantum_auditor.desc': 'Floor 10 Boss. Unshielded retaliation drains your RAM.',
    'boss.root_core.name': 'Root Core · SYSTEM-0',
    'boss.root_core.desc': 'Floor 15 Final Boss! Destroy its integrity to claim root.',
    'boss.apex_daemon.name': 'Abyssal Core · ∞',
    'boss.apex_daemon.desc': 'Endless Dive guardian evolving every 5 floors.',
    // Weapons
    'weapon.dagger.name': 'Zero-Day Dagger',
    'weapon.dagger.desc': 'Nimble exploit blade with built-in Armor Pierce.',
    'weapon.baton.name': 'Shock Baton',
    'weapon.baton.desc': 'Reliable defensive strike tool with solid durability.',
    'weapon.script.name': 'Pulse Script',
    'weapon.script.desc': 'Crisp automated exploit built for fast sweeps.',
    'weapon.overflow.name': 'Buffer Overflow',
    'weapon.overflow.desc': 'High-burst exploit that crushes enemy counter-damage.',
    'weapon.sqli.name': 'SQLi Lance',
    'weapon.sqli.desc': 'Precision injection lance that ignores enemy Armor.',
    'weapon.kernel_spike.name': 'Kernel Spike',
    'weapon.kernel_spike.desc': 'Heavy privilege-escalation spike built for bosses.',
    'weapon.quantum_blade.name': 'Quantum Blade',
    'weapon.quantum_blade.desc': 'Top-tier piercing exploit with huge power & durability.',
    // Shields
    'shield.filter.name': 'Packet Filter',
    'shield.filter.desc': 'Restores Firewall Shield to absorb incoming retaliation.',
    'shield.aegis.name': 'Aegis Proxy',
    'shield.aegis.desc': 'Reinforced encryption barrier for heavy encounters.',
    'shield.quantum_wall.name': 'Quantum Wall',
    'shield.quantum_wall.desc': 'Elite firewall patch; excess converts to bonus score.',
    // Heals
    'heal.paste.name': 'Cryo Paste',
    'heal.paste.desc': 'Restores terminal Integrity (HP).',
    'heal.flush.name': 'Coolant Flush',
    'heal.flush.desc': 'Deep thermal cycle restoring substantial HP.',
    'heal.patch.name': 'Kernel Hotfix',
    'heal.patch.desc': 'Emergency integrity repair for critical runs.',
    // Caches
    'cache.vault.name': 'Encrypted Vault',
    'cache.vault.desc': 'Safe decrypt: +1 RAM, +{val} Shield, and bonus score.',
    'cache.key.name': 'Key Fragment Box',
    'cache.key.desc': 'Safe decrypt: +1 RAM, +{val} HP, and bonus score.',
    'cache.overdrive.name': 'Overdrive Crate',
    'cache.overdrive.desc': 'Safe decrypt: +1 RAM and +{val} temp ATK this floor.',
    // Events
    'event.surge.name': 'Voltage Surge',
    'event.surge.desc': 'Take {cost} heat DMG (shieldable) for +2 RAM & +{val} floor ATK.',
    'event.leak.name': 'Memory Leak',
    'event.leak.desc': 'Take {cost} backlash for +{val} Max HP and +180 score.',
    'event.trap.name': 'Honeypot Mine',
    'event.trap.desc': 'Triggers {cost} DMG for {val} pts. Bypass or Rewrite to avoid!',
    // 16 Kernel Modules (Relics)
    'relic.rarity.common': 'COMMON',
    'relic.rarity.rare': 'RARE',
    'relic.rarity.epic': 'KERNEL',
    'relic.overflow_combo.name': 'Overflow Combo',
    'relic.overflow_combo.desc': 'Consecutive clean kills grant +1 stacking ATK (resets on HP hit).',
    'relic.zero_day_pierce.name': 'Zero-Day Pierce',
    'relic.zero_day_pierce.desc': '+2 ATK on all attacks and ignore enemy Armor.',
    'relic.vampiric_cache.name': 'Vampiric Cache',
    'relic.vampiric_cache.desc': 'Neutralizing an enemy with 0 HP lost restores +2 HP.',
    'relic.auto_firewall.name': 'Auto Firewall',
    'relic.auto_firewall.desc': 'Gain +3 Firewall Shield at the start of every floor.',
    'relic.overclock_crit.name': 'Overclock Crit',
    'relic.overclock_crit.desc': '+15% Crit Chance and +0.25x Crit Multiplier.',
    'relic.ram_expansion.name': 'RAM Expansion',
    'relic.ram_expansion.desc': '+2 Max RAM & +2 RAM now; Rewriting grants +2 floor ATK.',
    'relic.reactive_plating.name': 'Reactive Plating',
    'relic.reactive_plating.desc': 'When Shield blocks, reduce damage by 1 and gain +25 score.',
    'relic.cryo_sink.name': 'Cryo Sink',
    'relic.cryo_sink.desc': '+5 Max HP & heal 5 now; Coolers restore +2 extra HP.',
    'relic.weapon_recycler.name': 'Weapon Recycler',
    'relic.weapon_recycler.desc': 'New exploits gain +1 Max DUR; breaking one gives +3 Shield.',
    'relic.packet_siphon.name': 'Packet Siphon',
    'relic.packet_siphon.desc': 'Encrypted Caches & Full Clears grant +1 RAM and +80 score.',
    'relic.emp_discharge.name': 'EMP Discharge',
    'relic.emp_discharge.desc': 'Defeating an enemy deals 2 splash damage to other enemies here.',
    'relic.shield_capacitor.name': 'Shield Capacitor',
    'relic.shield_capacitor.desc': '+5 Max Shield; Firewall cards grant +2 extra Shield.',
    'relic.ghost_proxy.name': 'Ghost Proxy',
    'relic.ghost_proxy.desc': 'First damage taken each floor is reduced by 3.',
    'relic.root_exploit.name': 'Root Exploit',
    'relic.root_exploit.desc': '+3 ATK vs Bosses and +2 unarmed strike ATK.',
    'relic.thermal_boost.name': 'Thermal Boost',
    'relic.thermal_boost.desc': 'Below 50% HP, gain +4 ATK and +20% Crit Chance.',
    'relic.heuristic_scan.name': 'Heuristic Scan',
    'relic.heuristic_scan.desc': 'Rewriting guarantees a Weapon or Shield card and heals +1 HP.',
    // Modals: Relic Picker
    'relicModal.titleFloor': 'NODE BREACHED · KERNEL MODULE',
    'relicModal.titleBoss': 'BOSS PURGED · KERNEL REWARD',
    'relicModal.subtitle': 'Choose 1 stackable module (Click or press 1 / 2 / 3)',
    'relicModal.levelNew': 'NEW',
    'relicModal.levelUp': 'Lv.{from} → Lv.{to}',
    // Modals: Build Drawer
    'buildModal.title': 'ACTIVE BUILD TELEMETRY',
    'buildModal.statsAtk': 'Effective ATK',
    'buildModal.statsCrit': 'Crit Rate / Mult',
    'buildModal.statsCombo': 'Combo Bonus',
    'buildModal.statsKills': 'Purged / Bosses',
    'buildModal.relicsTitle': 'Loaded Kernel Modules',
    'buildModal.relicsEmpty': 'No kernel modules yet (unlock every 3 floors & bosses)',
    'buildModal.close': 'Close',
    // Modals: Victory & Game Over
    'endModal.victoryTitle': 'ROOT ACCESS GRANTED!',
    'endModal.victorySub': 'Breached all 15 system nodes and neutralized Root Core.',
    'endModal.gameoverTitle': 'CONNECTION TERMINATED',
    'endModal.gameoverSub': 'Terminal Integrity dropped to zero. Security severed your link.',
    'endModal.newRecord': 'NEW RECORD!',
    'endModal.statFloor': 'Floor Reached',
    'endModal.statScore': 'Final Score',
    'endModal.statKills': 'Hostiles Purged',
    'endModal.statCombo': 'Best Combo',
    'endModal.enterEndless': 'Enter Endless Dive (F16+)',
    'endModal.retry': 'Retry Protocol',
    'endModal.backMenu': 'Main Menu',
    // Combat / Terminal Log Messages
    'log.start': 'Session online: {protocol} connected to Node F1.',
    'log.cleanKill': 'Clean purge [{name}] ({atk} ATK, 0 DMG taken)!',
    'log.critKill': '[CRIT!] Purged [{name}] ({atk} ATK, {dmg} DMG taken).',
    'log.clash': 'Clashed [{name}]: {atk} ATK, {blk} blocked, {dmg} HP lost.',
    'log.bossHit': 'Struck [{name}] for {atk} (HP {hp} left), {blk} blocked, {dmg} HP lost.',
    'log.bossDefeat': 'Boss [{name}] neutralized! +{score} pts!',
    'log.equip': 'Equipped [{name}] (ATK {atk} / DUR {dur}).',
    'log.shield': 'Firewall boosted: +{val} Shield.',
    'log.heal': 'Thermal cycle complete: +{val} HP restored.',
    'log.cache': 'Decrypted [{name}]: +1 RAM & bonus supply!',
    'log.event': 'Anomaly [{name}]: {dmg} DMG taken, protocol resolved.',
    'log.rewrite': 'Spent 1 RAM to rewrite remaining node cards.',
    'log.advance': 'Advanced to Node F{floor} (+1 RAM).',
    'log.fullClear': 'Full clear! Advanced to F{floor} (+{bonus} pts)!',
    'log.relicPicked': 'Loaded Kernel Module [{name}] (Lv.{lvl}).',
    'log.endlessStart': 'Root limits bypassed! Entering Endless Dive F{floor}!'
};
const DICTIONARIES = {
    zh: ZH_MESSAGES,
    en: EN_MESSAGES
};
export function normalizeLocaleTag(tag) {
    if (!tag)
        return null;
    const lower = tag.trim().toLowerCase();
    if (lower.startsWith('zh'))
        return 'zh';
    if (lower.startsWith('en'))
        return 'en';
    return null;
}
export function isLocalePref(value) {
    return value === 'auto' || value === 'zh' || value === 'en';
}
export function parseQueryLocale(search) {
    if (!search)
        return null;
    const raw = search.startsWith('?') ? search.slice(1) : search;
    if (!raw)
        return null;
    const params = new URLSearchParams(raw);
    const candidate = params.get('lang') ?? params.get('locale');
    return normalizeLocaleTag(candidate);
}
export function detectLocale(env) {
    const source = env ??
        {
            search: typeof window !== 'undefined' ? window.location.search : null,
            languages: typeof navigator !== 'undefined' ? navigator.languages : null,
            language: typeof navigator !== 'undefined' ? navigator.language : null
        };
    const fromQuery = parseQueryLocale(source.search);
    if (fromQuery)
        return fromQuery;
    if (source.languages && source.languages.length > 0) {
        for (const tag of source.languages) {
            const normalized = normalizeLocaleTag(tag);
            if (normalized)
                return normalized;
            // First non-empty non-zh language maps to English per specification
            if (tag && tag.trim().length > 0)
                return 'en';
        }
    }
    if (source.language) {
        const normalized = normalizeLocaleTag(source.language);
        return normalized ?? 'en';
    }
    return 'en';
}
export function resolveLocale(pref, env) {
    if (pref === 'zh' || pref === 'en')
        return pref;
    return detectLocale(env);
}
export function t(locale, key, params) {
    const dict = DICTIONARIES[locale] ?? EN_MESSAGES;
    const template = dict[key] ?? EN_MESSAGES[key] ?? key;
    if (!params)
        return template;
    return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (full, name) => {
        const val = params[name];
        return val === undefined ? full : String(val);
    });
}
export function getAllMessageKeys() {
    return Object.keys(ZH_MESSAGES);
}
export function getDictionary(locale) {
    return DICTIONARIES[locale];
}
