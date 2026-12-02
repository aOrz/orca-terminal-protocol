import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  CACHE_TEMPLATES,
  ENEMY_TEMPLATES,
  EVENT_TEMPLATES,
  HEAL_TEMPLATES,
  PROTOCOLS,
  RELIC_DEFS,
  SHIELD_TEMPLATES,
  WEAPON_TEMPLATES,
  getBossTemplateForFloor
} from '../src/constants.ts'
import {
  SUPPORTED_LOCALES,
  detectLocale,
  getAllMessageKeys,
  getDictionary,
  resolveLocale,
  t,
  type MessageKey
} from '../src/i18n.ts'

function extractPlaceholders(text: string): string[] {
  const matches = text.match(/\{([a-zA-Z0-9_]+)\}/g) ?? []
  return [...new Set(matches)].sort()
}

describe('Terminal Protocol Bilingual i18n', () => {
  it('has 100% key and placeholder parity between zh and en dictionaries', () => {
    const keys = getAllMessageKeys()
    assert.ok(keys.length > 100, 'Expected comprehensive bilingual dictionary')

    const zh = getDictionary('zh')
    const en = getDictionary('en')
    assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort())

    for (const key of keys) {
      for (const locale of SUPPORTED_LOCALES) {
        const value = t(locale, key)
        assert.equal(typeof value, 'string')
        assert.ok(value.trim().length > 0, `Empty translation for ${locale}:${key}`)
      }
      assert.deepEqual(
        extractPlaceholders(zh[key]),
        extractPlaceholders(en[key]),
        `Placeholder mismatch for key "${key}"`
      )
    }
  })

  it('interpolates parameters cleanly in both languages', () => {
    assert.equal(t('zh', 'hud.floorStandard', { floor: 7, target: 15 }), '节点 F7/15')
    assert.equal(t('en', 'hud.floorStandard', { floor: 7, target: 15 }), 'NODE F7/15')
    assert.equal(t('zh', 'relicModal.levelUp', { from: 1, to: 2 }), 'Lv.1 → Lv.2')
    assert.equal(t('en', 'relicModal.levelUp', { from: 1, to: 2 }), 'Lv.1 → Lv.2')
  })

  it('auto-detects locale from query params and navigator languages', () => {
    // Query overrides navigator
    assert.equal(
      detectLocale({ search: '?lang=zh', languages: ['en-US'], language: 'en-US' }),
      'zh'
    )
    assert.equal(
      detectLocale({ search: '?locale=en-GB', languages: ['zh-CN'], language: 'zh-CN' }),
      'en'
    )

    // zh* resolves to zh, everything else resolves to en
    assert.equal(detectLocale({ search: '', languages: ['zh-CN', 'en-US'] }), 'zh')
    assert.equal(detectLocale({ search: '', languages: ['zh-TW'] }), 'zh')
    assert.equal(detectLocale({ search: '', languages: ['en-US', 'zh-CN'] }), 'en')
    assert.equal(detectLocale({ search: '', languages: ['ja-JP', 'zh-CN'] }), 'en')
    assert.equal(detectLocale({ search: '', languages: [], language: 'zh-Hans' }), 'zh')
    assert.equal(detectLocale({ search: '', languages: [], language: 'fr-FR' }), 'en')
    assert.equal(detectLocale({ search: '', languages: [], language: '' }), 'en')
  })

  it('resolves explicit locale preferences and delegates auto mode', () => {
    assert.equal(resolveLocale('zh', { language: 'en-US' }), 'zh')
    assert.equal(resolveLocale('en', { language: 'zh-CN' }), 'en')
    assert.equal(resolveLocale('auto', { language: 'zh-CN' }), 'zh')
    assert.equal(resolveLocale('auto', { language: 'en-US' }), 'en')
  })

  it('covers every protocol, relic, boss, and card template message key', () => {
    const keysToCheck: string[] = []

    for (const p of Object.values(PROTOCOLS)) {
      keysToCheck.push(p.nameKey, p.taglineKey, p.passiveKey, p.startWeapon.nameKey)
    }
    for (const r of RELIC_DEFS) {
      keysToCheck.push(r.nameKey, r.descKey)
    }
    for (const tpl of [
      ...ENEMY_TEMPLATES,
      ...WEAPON_TEMPLATES,
      ...SHIELD_TEMPLATES,
      ...HEAL_TEMPLATES,
      ...CACHE_TEMPLATES,
      ...EVENT_TEMPLATES
    ]) {
      keysToCheck.push(tpl.nameKey, tpl.descKey)
    }
    for (const floor of [5, 10, 15, 20]) {
      const boss = getBossTemplateForFloor(floor)
      keysToCheck.push(boss.nameKey, boss.descKey)
    }

    const zh = getDictionary('zh')
    const en = getDictionary('en')
    for (const key of keysToCheck) {
      assert.ok(key in zh, `Missing zh key: ${key}`)
      assert.ok(key in en, `Missing en key: ${key}`)
      assert.ok(t('zh', key as MessageKey).length > 0)
      assert.ok(t('en', key as MessageKey).length > 0)
    }
  })
})
