# Terminal Protocol · 终端协议

![Terminal Protocol Cover](./assets/cover.png)

**Terminal Protocol (《终端协议》)** is a 100% original, turn-based cyber-terminal card-crawling roguelite designed specifically for the **Orca** right sidebar (`300px–360px`), with built-in **Simplified Chinese / English bilingual support** (`Auto / 中文 / EN`), procedural Web Audio cyber sound effects, and zero external dependencies.

> **3 minutes per run · Pure turn-based · Zero switch-back penalty · Auto-save & one-click resume**

---

## Preview · 运行预览

![Terminal Protocol Gameplay](./assets/screenshot-gameplay.png)

---

## Core Gameplay · 核心玩法

You are a security researcher breaching a 15-layer fortified system (**Node F1 → Node F15 Root Core**):

- **3-Card Node Encounters**: Every floor deals 3 cyber encounter cards — **Hostile Processes** (Daemons, Worms, Trojans, Sentries, RAM Siphons, Darknet Golems), **Exploit Weapons**, **Firewall Patches**, **Thermal Coolers**, **Encrypted Caches**, and **Overflow Anomalies**.
- **3-Choose-2 Tactical Progression**: Resolve **2 cards** on a normal floor to unlock **Advance (`Space`)** and bypass a dangerous 3rd threat — or clear all **3 cards** for a **Full Clear Score & RAM Bonus**!
- **Tactical Combat & Durability**: Equip an Exploit Weapon to neutralize hostiles cleanly with **0 damage taken** and build your **Combo Streak**, or soak counter-damage with your **Firewall Shield**. Spend **1 RAM** to **Rewrite (`R`)** unresolved cards on the current node.
- **Elite & Boss Nodes (F5 / F10 / F15 / Endless)**: Face **Gateway Sentinel · MK-V**, **Quantum Auditor · Q10**, **Root Core · SYSTEM-0**, and evolving **Abyssal Cores** in Endless Dive.
- **16 Stackable Kernel Modules (内核遗物三选一)**: Unlock a 3-choice Kernel Module every 3 floors (F3 / F6 / F9 / F12) and after Boss clears to forge distinct builds — *Overflow Combo*, *Zero-Day Pierce*, *Vampiric Cache*, *Auto Firewall*, *Overclock Crit*, *EMP Discharge*, *Ghost Proxy*, *Heuristic Scan*, and more.

---

## 3 Starter Protocols · 三大初始协议

| Protocol | 协议 | Focus | Passive |
| --- | --- | --- | --- |
| **Infiltrator** | **渗透协议** | High Offense & Crit Pierce | `25%` Crit (`1.75x`), `+1` Weapon ATK, starts with Piercing Zero-Day Dagger |
| **Bastion** | **堡垒协议** | Heavy Firewall & Reflect | `+2` Shield every floor, `-1` counter-damage whenever Shield blocks |
| **Overclock** | **超频协议** | High RAM & Deck Control | `+1` extra RAM per floor, Rewrite grants `+1` Shield, `+20%` Score |

---

## Game Modes · 游戏模式

- **Standard Breach (标准爬塔)**: 15-floor ascent ending with the **Root Core** boss fight. Defeating F15 unlocks one-click entry into **Endless Dive (F16+)**.
- **Daily Seed (每日种子)**: Deterministic deck order seeded by UTC date (`YYYY-MM-DD`) with daily high-score tracking.
- **Endless Dive (无尽深潜)**: Infinite depth scaling with evolving Bosses every 5 floors.

---

## Controls & Shortcuts · 快捷键

| Key | Action | 说明 |
| --- | --- | --- |
| `1` / `2` / `3` | Play card / Pick Kernel Module | 选择第 1 / 2 / 3 张卡或内核遗物 |
| `R` | Rewrite Node (1 RAM) | 消耗 1 算力重写当前节点牌组 |
| `Space` / `Enter` | Advance Floor (when ready) | 推进至下一层节点 |
| `B` | Toggle Build Telemetry Drawer | 查看当前构筑与已装载遗物 |
| `M` | Toggle Procedural SFX Mute | 开启 / 静音程序化音效 |
| `Esc` | Close Drawer / Return to Run | 关闭抽屉或返回对局 |

---

## Bilingual Support · 中英双语

- Built-in **Simplified Chinese (`zh`)** and **English (`en`)** with `'auto' | 'zh' | 'en'` preference.
- Auto-detects URL query (`?lang=` / `?locale=`) and browser locale (`zh*` → Chinese, others → English).
- Switch languages anytime in the top bar without interrupting an active run.

---

## Security & Permissions · 权限与安全

- `execution`: `"sandboxed-ui"`
- `capabilities`: `[]` (no host capabilities requested)
- **Zero external network requests**, **zero CDN fonts/images**, **zero runtime npm dependencies**. All graphics are pure CSS + inline SVG and all audio is synthesized locally via Web Audio API.

---

## Development · 开发与测试

```bash
npm install
npm run build        # Compile src/*.ts -> panel/*.js (pure ESM)
npm run typecheck    # Strict TypeScript check across src/ and test/
npm test             # Run Node built-in test runner (engine + i18n)
```

Validate with Orca CLI:

```bash
orca plugin validate . --json
orca plugin check . --json
orca plugin inspect . --json
```

---

## License

[MIT](./LICENSE) © 2026 [aOrz](https://github.com/aOrz)
