/* UI localization (zh, en, ru; browser locale with a saved-choice override). No build step: load before other scripts.
   Conventions:
   - T('中文', 'English', 'Русский') registers the pair and returns the text for the active locale.
     Call it at render time (inside template/render functions), not at module top level,
     so a language switch is reflected on the next render.
   - Data objects carry parallel fields: cards use `en`, `nameRu`, `textEn`,
     `textRu`; other content uses `<field>En` and `<field>Ru`.
   - Static markup uses data-en/data-ru for text and data-en-<attr>/data-ru-<attr>
     for attributes. Original Chinese content is retained for switching back.
   - Missing Russian content falls back to English, then the Chinese source.
   - Saved artifact.lang overrides the default. The public build defaults to English
     for every visitor; non-browser game engines retain canonical Chinese. */
(function (root) {
'use strict';
const KEY = 'artifact.lang';
const pairs = new Map();
const reverse = new Map();
const subs = [];
const supported = ['en', 'ru', 'zh'];
const russian = new Map();
const russianEnglish = new Map();
const ruSource = new Map();
const uiRu = root.ARTIFACT_RU_UI || (typeof require === 'function' ? (() => { try { return require('./ru-ui.js'); } catch { return {}; } })() : {});
function detectLanguage() {
  // No browser: preserve the engine's canonical Chinese event text.
  if (!root.navigator || (root.process?.versions?.node && !root.document)) return 'zh';
  // English is the fallback default for every visitor. Browsers set to
  // Chinese or Russian still auto-detect their language; a saved choice
  // (artifact.lang) always wins over detection.
  const nav = root.navigator;
  const list = [...(nav.languages || []), nav.language].filter(Boolean).map(v => String(v).toLowerCase());
  for (const code of list) {
    if (code.startsWith('zh')) return 'zh';
    if (code.startsWith('ru')) return 'ru';
  }
  return 'en';
}
let lang = detectLanguage();
try {
  const v = root.localStorage && root.localStorage.getItem(KEY);
  if (supported.includes(v)) lang = v;
} catch (e) { /* Browser locale still works when storage is unavailable. */ }

function T(zh, en, ru) {
  if (en !== undefined && en !== null && en !== '') { pairs.set(zh, en); reverse.set(en, zh); }
  if (ru !== undefined && ru !== null && ru !== '') { russian.set(zh, ru); if (en) russianEnglish.set(en, ru); ruSource.set(ru, zh); }
  if (lang === 'ru') {
    const value = en ? (russianEnglish.get(en) ?? toRu(en)) : (russian.get(zh) ?? toRu(pairs.get(zh) || zh));
    if (value !== zh) ruSource.set(value, zh);
    return value;
  }
  return lang === 'en' ? (pairs.get(zh) ?? zh) : zh;
}

function pick(obj, base) {
  if (!obj) return '';
  if (lang === 'zh') return obj[base];
  const en = obj[base + 'En'] ?? (base === 'name' ? obj.en : undefined) ?? obj[base];
  return lang === 'ru' ? (obj[base + 'Ru'] ?? toRu(en)) : en;
}

const cardName = c => pick(c, 'name');
const cardText = c => pick(c, 'text');

function applyStatic(scope) {
  const rootEl = scope || root.document;
  if (!rootEl || !rootEl.querySelectorAll) return;
  rootEl.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.zh === undefined) el.dataset.zh = el.textContent;
    el.textContent = lang === 'ru' ? (el.dataset.ru || toRu(el.dataset.en)) : lang === 'en' ? el.dataset.en : el.dataset.zh;
  });
  rootEl.querySelectorAll('*').forEach(el => {
    for (const { name, value } of Array.from(el.attributes || [])) {
      if (!name.startsWith('data-en-')) continue;
      const attr = name.slice(8);
      const zhKey = 'zh' + attr.replace(/(^|-)([a-zA-Z])/g, (m, p, c) => c.toUpperCase());
      if (el.dataset[zhKey] === undefined) el.dataset[zhKey] = el.getAttribute(attr) || '';
      el.setAttribute(attr, lang === 'ru' ? (el.getAttribute('data-ru-' + attr) || toRu(value)) : lang === 'en' ? value : el.dataset[zhKey]);
    }
  });
}

function source(text) {
  if (typeof text !== 'string') return text;
  const exact = ruSource.get(text) ?? reverse.get(text);
  if (exact !== undefined) return exact;
  return text.split(/( · | → |; |；)/).map(part => ruSource.get(part) ?? reverse.get(part) ?? part).join('');
}

function onChange(fn) { subs.push(fn); }

/* localize(s) renders stored engine text (event log lines, cast summaries, outcome
   changes, error templates) in the active locale. Engine emitters register both
   directions through T() so exact lookups cover anything emitted this session;
   the pattern rules below cover server-generated Chinese text the client never
   registered (online games) and free compounds of those templates. */
const ZH_LANES = ['上路', '中路', '下路'];
const EN_LANES = ['Top Lane', 'Middle Lane', 'Bottom Lane'];
const ZH_SIDE = { '天辉': 'Radiant', '夜魇': 'Dire' };
const EN_SIDE = { 'Radiant': '天辉', 'Dire': '夜魇' };
const ZH_STATS = { '攻击': 'Attack', '护甲': 'Armor', '生命上限': 'Health', '生命': 'Health', '恢复': 'Regeneration', '溅射': 'Cleave', '反伤': 'Retaliate', '攻城': 'Siege' };
const ZH_FLAGS = { '恐惧翻牌': 'Feared', '暗影之境': 'Shadow Realm', '伤害护盾': 'Damage shield', '眩晕': 'Stunned', '沉默': 'Silenced', '缴械': 'Disarmed', '伤害免疫': 'Damage immune', '缠绕': 'Rooted', '死亡护盾': 'Death shield', '中毒': 'Poisoned', '免疫': 'Immune' };
let namesZhEn = null;
function namePairs() {
  if (namesZhEn) return namesZhEn;
  const m = new Map([['天辉', 'Radiant'], ['夜魇', 'Dire'], ['上路', 'Top Lane'], ['中路', 'Middle Lane'], ['下路', 'Bottom Lane'], ['防御塔', 'tower'], ['遗迹', 'Ancient'], ['近战小兵', 'Melee Creep'], ['杰克斯', 'Jex']]);
  try {
    for (const c of (root.ARTIFACT_CARDS || [])) if (c.name && c.en && c.name !== c.en) m.set(c.name, c.en);
    for (const list of Object.values(root.ArtifactHeroSkills?.all || {})) for (const a of list || []) if (a.name && a.en) m.set(a.name, a.en);
    for (const d of (root.ARTIFACT_DECKS || [])) if (d.name && d.nameEn) m.set(d.name, d.nameEn);
  } catch (e) { /* data not loaded yet */ }
  namesZhEn = [...m.entries()].sort((a, b) => b[0].length - a[0].length);
  return namesZhEn;
}
function swapNames(s, reverseDir) {
  for (const [zh, en] of namePairs()) s = s.split(reverseDir ? en : zh).join(reverseDir ? zh : en);
  return s;
}
/* Ordered zh→en rules for engine templates. Each regex must match only zh text. */
const rules = [
  [/^转移至(上路|中路|下路)$/, m => `Moves to ${seg(m[1])}`],
  [/^第 (\d+) 幕$/, m => `Scene ${m[1]}`],
  [/^第 (\d+) 回合$/, m => `Round ${m[1]}`],
  [/^同行者抽取 (\d+) 张牌$/, m => `Companions draw ${m[1]} cards`],
  [/^悬赏契约 \+(\d+) 旅费，幕末结算$/, m => `Bounty contract +${m[1]} supplies, paid when the scene closes`],
  [/^(.+)装备完成$/, m => `${seg(m[1])} equipped`],
  [/^(.+)准备在下轮闪烁至(上路|中路|下路)追杀(.+)$/, m => `${seg(m[1])} will blink to ${seg(m[2])} and hunt ${seg(m[3])}`],
  [/^第 (\d+) 回合 · (.+)开始$/, m => `Round ${m[1]} · ${seg(m[2])} begins`],
  [/^第 (\d+) 回合 · (.+)$/, m => `Round ${m[1]} · ${seg(m[2])}`],
  [/^(天辉|夜魇)打出 (.*)$/, m => `${ZH_SIDE[m[1]]} plays ${seg(m[2])}`],
  [/^(天辉|夜魇)抽取 (\d+) 张牌$/, m => `${ZH_SIDE[m[1]]} draws ${m[2]} cards`],
  [/^(天辉|夜魇)购买了 (.*)$/, m => `${ZH_SIDE[m[1]]} buys ${seg(m[2])}`],
  [/^(天辉|夜魇)让过$/, m => `${ZH_SIDE[m[1]]} passes`],
  [/^(天辉|夜魇)(上路|中路|下路)受到 (\d+) 点伤害$/, m => `${ZH_SIDE[m[1]]} takes ${m[3]} damage in ${seg(m[2])}`],
  [/^(天辉|夜魇)(上路|中路|下路)防御塔倒塌，遗迹出现$/, m => `${ZH_SIDE[m[1]]}'s ${seg(m[2])} tower falls — the Ancient is exposed`],
  [/^(天辉|夜魇)防御建筑受到 (\d+) 点战斗伤害$/, m => `${ZH_SIDE[m[1]]}'s tower takes ${m[2]} combat damage`],
  [/^(天辉|夜魇)(上路|中路|下路)建筑$/, m => `${ZH_SIDE[m[1]]}'s ${seg(m[2])} tower`],
  [/^双方同时摧毁目标 · 平局$/, () => 'Both objectives destroyed at once · Draw'],
  [/^(天辉|夜魇)胜利$/, m => `${ZH_SIDE[m[1]]} victory`],
  [/^(上路|中路|下路)战斗结算$/, m => `${seg(m[1])} combat resolves`],
  [/^(上路|中路|下路)行动阶段$/, m => `${seg(m[1])} action phase`],
  [/^(上路|中路|下路)召唤位$/, m => `${seg(m[1])} summon slot`],
  [/^(\S[^；：，、→]*?)进入(上路|中路|下路)$/, m => `${seg(m[1])} enters ${seg(m[2])}`],
  [/^(\S[^；：，、→]*?)部署至(上路|中路|下路)$/, m => `${seg(m[1])} deploys to ${seg(m[2])}`],
  [/^(\S[^；：，、→]*?)转移至(上路|中路|下路)$/, m => `${seg(m[1])} moves to ${seg(m[2])}`],
  [/^(\S[^；：，、→]*?)回复 (\d+)$/, m => `${seg(m[1])} heals ${m[2]}`],
  [/^(\S[^；：，、→]*?)受到 (\d+) 点伤害$/, m => `${seg(m[1])} takes ${m[2]} damage`],
  [/^(\S[^；：，、→]*?)受到 (\d+) 点战斗伤害$/, m => `${seg(m[1])} takes ${m[2]} combat damage`],
  [/^(\S[^；：，、→]*?)阵亡$/, m => `${seg(m[1])} dies`],
  [/^(\S[^；：，、→]*?)返回泉水$/, m => `${seg(m[1])} returns to the Fountain`],
  [/^(\S[^；：，、→]*?)消散$/, m => `${seg(m[1])} dissipates`],
  [/^(\S[^；：，、→]*?)被摧毁$/, m => `${seg(m[1])} is destroyed`],
  [/^(\S[^；：，、→]*?)改变阵营$/, m => `${seg(m[1])} changes allegiance`],
  [/^(\S[^；：，、→]*?)移动一格$/, m => `${seg(m[1])} shifts one slot`],
  [/^商店开张 · 使用战斗获得的金币购买物品$/, () => 'Shop opens · spend gold earned in combat'],
  [/^支付 1 金币，保留物品牌组商品$/, () => 'Pays 1 gold to hold the item-deck offer'],
  [/^杰克斯等待下一张技能牌$/, () => 'Jex awaits the next allied spell'],
  [/^(\S[^；：，、→]*?) · 地雷滚滚$/, m => `${seg(m[1])} · Rolling Thunder`],
  [/^甲盾冲击 · 护盾 (\d+)$/, m => `Shield Crash · Shield ${m[1]}`],
  [/^(\S[^；：，、→]*?)使用跳刀：(\S[^；：，、→]*?) → (\S[^；：，、→]*?)$/, m => `${seg(m[1])} uses Blink Dagger: ${seg(m[2])} → ${seg(m[3])}`],
  [/^进入战场$/, () => 'Enters the battlefield'],
  [/^返回泉水$/, () => 'Returns to the Fountain'],
  [/^阵亡$/, () => 'Dies'],
  [/^转为(天辉|夜魇)$/, m => `Turns to ${ZH_SIDE[m[1]]}`],
  [/^(攻击|护甲|生命上限|生命|恢复|溅射|反伤|攻城)([+-]\d+)$/, m => `${ZH_STATS[m[1]]} ${m[2]}`],
  [/^解除(\S[^；：，、→]*)$/, m => `Removes ${seg(m[1])}`],
  [/^装备更新$/, () => 'Equipment updated'],
  [/^状态更新$/, () => 'Status updated'],
  [/^回复 \+(\d+)$/, m => `Heal +${m[1]}`],
  [/^伤害 −(\d+)$/, m => `Damage −${m[1]}`],
  [/^战线强化$/, () => 'lane improvement'],
  [/^(天辉|夜魇)·(\S[^；：，、→]*?)$/, m => `${ZH_SIDE[m[1]]} · ${seg(m[2])}`],
  [/^护盾 (\d+)$/, m => `Shield ${m[1]}`],
  [/^(\S[^；：，、→]*?)变成了(.*)$/, m => `${seg(m[1])} becomes ${seg(m[2])}`],
  [/^(\S[^；：，、→]*?)无法行动，持续 (\d+) 回合$/, m => `${seg(m[1])} cannot act for ${m[2]} more rounds`],
  [/^回合 (\d+)$/, m => `Round ${m[1]}`],
  [/^为武器充能$/, () => 'charges its weapon'],
  [/^能量 (\d+)$/, m => `Energy ${m[1]}`],
  [/^(\S[^；：，、→]*?)出击完成，消散$/, m => `${seg(m[1])} finishes its attacks and vanishes`],
  [/^此后召唤的猴子猴孙攻击永久 \+(\d+)（当前 \+(\d+)）$/, m => `Monkey Soldiers summoned later gain +${m[1]} attack permanently (now +${m[2]})`],
  [/^棒击蓄势需要 3 点能量（当前 (\d+) 点）$/, m => `Primed Strike needs 3 energy (currently ${m[1]})`],
  [/^棒击蓄势需要 3 点能量$/, () => 'Primed Strike needs 3 energy'],
  [/^(\S[^；：，、→]*?)下方埋设了感应地雷$/, m => `A Proximity Mine is planted beneath ${seg(m[1])}`],
  [/^感应地雷引爆$/, () => 'Proximity Mine detonates'],
  [/^(\S[^；：，、→]*?)被活性电击缴械$/, m => `${seg(m[1])} is disarmed by Reactive Tazer`],
  [/^该单位已埋设感应地雷$/, () => 'That unit already carries a Proximity Mine'],
  [/^找不到感应地雷$/, () => 'No such Proximity Mine'],
  [/^(\S[^；：，、→]*?)被装进奇迹魔箱$/, m => `${seg(m[1])} is packed into the wonder box`],
  [/^(\S[^；：，、→]*?)借助魔箱回复 (\d+) 点生命$/, m => `${seg(m[1])} heals ${m[2]} through the box`],
  [/^皮鞭标记了(\S[^；：，、→]*?)$/, m => `The whip marks ${seg(m[1])}`],
  [/^皮鞭抽打(\S[^；：，、→]*?)及其近邻$/, m => `The whip lashes ${seg(m[1])} and its neighbors`],
  [/^(\S[^；：，、→]*?)被奇观轮吸引聚集$/, m => `${seg(m[1])} is drawn to the Wheel of Wonder`],
  [/^奇观轮滚滚而来$/, () => 'The Wheel of Wonder rolls in'],
  [/^奇观轮击退全场敌人$/, () => 'The Wheel of Wonder knocks back every enemy'],
  [/^奇观轮爆炸$/, () => 'The Wheel of Wonder explodes'],
  [/^(\S[^；：，、→]*?)从击退中恢复$/, m => `${seg(m[1])} recovers from the knockback`],
  [/^(\S[^；：，、→]*?)拾取纪念品：(\S[^；：，、→]*?)$/, m => `${seg(m[1])} collects a souvenir: ${seg(m[2])}`],
  [/^该单位已经装箱$/, () => 'That unit is already boxed'],
  [/^奇观轮必须选择敌方英雄$/, () => 'The Wheel of Wonder must target an enemy hero'],
  [/^(.+?)累积 (\d+) 点疯狂$/, m => `${seg(m[1])} is at ${m[2]} Madness`],
  [/^(.+?)发狂攻击友军！$/, m => `${seg(m[1])} goes Mad and attacks its own ally!`],
  [/^(.+?)发狂自残！$/, m => `${seg(m[1])} goes Mad and bites itself!`],
  [/^(.+?)发狂但无力伤人$/, m => `${seg(m[1])} goes Mad harmlessly`],
  [/^波格·舒格斯发出尖啸$/, () => 'Bogg Shuggoth shrieks'],
  [/^触须在(\S[^；：，、→]*?)周围蠕动$/, m => `Tentacles writhe around ${seg(m[1])}`],
  [/^(.+?)被触须缠住$/, m => `${seg(m[1])} is grabbed by tentacles`],
  [/^邪异之握猛然收紧$/, () => 'The Eldritch Grasp violently pulls'],
  [/^邪异之握消散了$/, () => 'The Eldritch Grasp fades'],
  [/^神嚎之沌滚滚而来，吞噬一切$/, () => 'The Howling Mass rolls in, devouring everything'],
  [/^从左端滚入$/, () => 'Rolls in from the left'],
  [/^从右端滚入$/, () => 'Rolls in from the right'],
  [/^点击兵线两端的箭头，选择吞噬魔球滚入方向$/, () => 'Click an arrow at either end of the lane — the mass rolls in from there'],
  [/^吞噬魔球吞灭了(.+?)，愈发疯狂$/, m => `The mass devours ${seg(m[1])}, growing madder`],

];
function seg(s) {
  if (!s || typeof s !== 'string') return s;
  const exact = pairs.get(s);
  if (exact !== undefined) return exact;
  for (const [re, fn] of rules) { const m = s.match(re); if (m) return fn(m); }
  if (s === '抽取新牌') return 'new cards drawn';
  if (s === '当前战线') return 'this lane';
  if (ZH_FLAGS[s]) return ZH_FLAGS[s];
  if (ZH_STATS[s]) return ZH_STATS[s];
  if (ZH_SIDE[s]) return ZH_SIDE[s];
  return swapNames(s, false);
}
/* Mirror rules for en→zh, covering the English templates produced above plus the
   engine's English emits, so stored English text renders back in Chinese. */
const backRules = [
  [/^Round (\d+) · (.+) begins$/, m => `第 ${m[1]} 回合 · ${segZh(m[2])}开始`],
  [/^Round (\d+) · (.+)$/, m => `第 ${m[1]} 回合 · ${segZh(m[2])}`],
  [/^(Radiant|Dire) plays (.*)$/, m => `${EN_SIDE[m[1]]}打出 ${segZh(m[2])}`],
  [/^(Radiant|Dire) draws (\d+) cards$/, m => `${EN_SIDE[m[1]]}抽取 ${m[2]} 张牌`],
  [/^(Radiant|Dire) buys (.*)$/, m => `${EN_SIDE[m[1]]}购买了 ${segZh(m[2])}`],
  [/^(Radiant|Dire) passes$/, m => `${EN_SIDE[m[1]]}让过`],
  [/^(Radiant|Dire) takes (\d+) damage in (Top|Middle|Bottom) Lane$/, m => `${EN_SIDE[m[1]]}${EN_LANES[['Top','Middle','Bottom'].indexOf(m[3])]}受到 ${m[2]} 点伤害`],
  [/^(Radiant|Dire)'s (Top|Middle|Bottom) Lane tower falls — the Ancient is exposed$/, m => `${EN_SIDE[m[1]]}${segZh(m[2] + ' Lane')}防御塔倒塌，遗迹出现`],
  [/^(Radiant|Dire)'s tower takes (\d+) combat damage$/, m => `${EN_SIDE[m[1]]}防御建筑受到 ${m[2]} 点战斗伤害`],
  [/^(Radiant|Dire)'s (Top|Middle|Bottom) Lane tower$/, m => `${EN_SIDE[m[1]]}${segZh(m[2] + ' Lane')}建筑`],
  [/^Both objectives destroyed at once · Draw$/, () => '双方同时摧毁目标 · 平局'],
  [/^(Radiant|Dire) victory$/, m => `${EN_SIDE[m[1]]}胜利`],
  [/^(Top|Middle|Bottom) Lane combat resolves$/, m => `${segZh(m[1] + ' Lane')}战斗结算`],
  [/^(Top|Middle|Bottom) Lane action phase$/, m => `${segZh(m[1] + ' Lane')}行动阶段`],
  [/^(Top|Middle|Bottom) Lane summon slot$/, m => `${segZh(m[1] + ' Lane')}召唤位`],
  [/^(\S[^；：，、→]*?) enters (Top|Middle|Bottom) Lane$/, m => `${segZh(m[1])}进入${segZh(m[2] + ' Lane')}`],
  [/^(\S[^；：，、→]*?) deploys to (Top|Middle|Bottom) Lane$/, m => `${segZh(m[1])}部署至${segZh(m[2] + ' Lane')}`],
  [/^(\S[^；：，、→]*?) moves to (Top|Middle|Bottom) Lane$/, m => `${segZh(m[1])}转移至${segZh(m[2] + ' Lane')}`],
  [/^(\S[^；：，、→]*?) heals (\d+)$/, m => `${segZh(m[1])}回复 ${m[2]}`],
  [/^(\S[^；：，、→]*?) takes (\d+) damage$/, m => `${segZh(m[1])}受到 ${m[2]} 点伤害`],
  [/^(\S[^；：，、→]*?) takes (\d+) combat damage$/, m => `${segZh(m[1])}受到 ${m[2]} 点战斗伤害`],
  [/^(\S[^；：，、→]*?) dies$/, m => `${segZh(m[1])}阵亡`],
  [/^(\S[^；：，、→]*?) returns to the Fountain$/, m => `${segZh(m[1])}返回泉水`],
  [/^(\S[^；：，、→]*?) dissipates$/, m => `${segZh(m[1])}消散`],
  [/^(\S[^；：，、→]*?) is destroyed$/, m => `${segZh(m[1])}被摧毁`],
  [/^(\S[^；：，、→]*?) changes allegiance$/, m => `${segZh(m[1])}改变阵营`],
  [/^(\S[^；：，、→]*?) shifts one slot$/, m => `${segZh(m[1])}移动一格`],
  [/^Shop opens · spend gold earned in combat$/, () => '商店开张 · 使用战斗获得的金币购买物品'],
  [/^Pays 1 gold to hold the item-deck offer$/, () => '支付 1 金币，保留物品牌组商品'],
  [/^Turns to (Radiant|Dire)$/, m => `转为${EN_SIDE[m[1]]}`],
  [/^(Attack|Armor|Health|Regeneration|Cleave|Retaliate|Siege) ([+-]\d+)$/, m => `${{ Attack: '攻击', Armor: '护甲', Health: '生命上限', Regeneration: '恢复', Cleave: '溅射', Retaliate: '反伤', Siege: '攻城' }[m[1]]}${m[2]}`],
  [/^Removes (\S[^；：，、→]*)$/, m => `解除${segZh(m[1])}`],
  [/^Equipment updated$/, () => '装备更新'],
  [/^Status updated$/, () => '状态更新'],
  [/^Heal \+(\d+)$/, m => `回复 +${m[1]}`],
  [/^Damage −(\d+)$/, m => `伤害 −${m[1]}`],
  [/^Energy (\d+)$/, m => `能量 ${m[1]}`],
  [/^(\S[^;：，、→]*?) finishes its attacks and vanishes$/, m => `${segZh(m[1])}出击完成，消散`],
  [/^Monkey Soldiers summoned later gain \+(\d+) attack permanently \(now \+(\d+)\)$/, m => `此后召唤的猴子猴孙攻击永久 +${m[1]}（当前 +${m[2]}）`],
  [/^Primed Strike needs 3 energy \(currently (\d+)\)$/, m => `棒击蓄势需要 3 点能量（当前 ${m[1]} 点）`],
  [/^Primed Strike needs 3 energy$/, () => '棒击蓄势需要 3 点能量'],
  [/^A Proximity Mine is planted beneath (\S[^;：，、→]*?)$/, m => `${segZh(m[1])}下方埋设了感应地雷`],
  [/^Proximity Mine detonates$/, () => '感应地雷引爆'],
  [/^(\S[^;：，、→]*?) is disarmed by Reactive Tazer$/, m => `${segZh(m[1])}被活性电击缴械`],
  [/^That unit already carries a Proximity Mine$/, () => '该单位已埋设感应地雷'],
  [/^No such Proximity Mine$/, () => '找不到感应地雷'],
  [/^(\S[^;：，、→]*?) is packed into the wonder box$/, m => `${segZh(m[1])}被装进奇迹魔箱`],
  [/^(\S[^;：，、→]*?) heals (\d+) through the box$/, m => `${segZh(m[1])}借助魔箱回复 ${m[2]} 点生命`],
  [/^The whip marks (\S[^;：，、→]*?)$/, m => `皮鞭标记了${segZh(m[1])}`],
  [/^The whip lashes (\S[^;：，、→]*?) and its neighbors$/, m => `皮鞭抽打${segZh(m[1])}及其近邻`],
  [/^(\S[^;：，、→]*?) is drawn to the Wheel of Wonder$/, m => `${segZh(m[1])}被奇观轮吸引聚集`],
  [/^The Wheel of Wonder rolls in$/, () => '奇观轮滚滚而来'],
  [/^The Wheel of Wonder knocks back every enemy$/, () => '奇观轮击退全场敌人'],
  [/^The Wheel of Wonder explodes$/, () => '奇观轮爆炸'],
  [/^(\S[^;：，、→]*?) recovers from the knockback$/, m => `${segZh(m[1])}从击退中恢复`],
  [/^(\S[^;：，、→]*?) collects a souvenir: (\S[^;：，、→]*?)$/, m => `${segZh(m[1])}拾取纪念品：${segZh(m[2])}`],
  [/^That unit is already boxed$/, () => '该单位已经装箱'],
  [/^The Wheel of Wonder must target an enemy hero$/, () => '奇观轮必须选择敌方英雄'],
];
function segZh(s) {
  if (!s || typeof s !== 'string') return s;
  const back = reverse.get(s);
  if (back !== undefined) return back;
  for (const [re, fn] of backRules) { const m = s.match(re); if (m) return fn(m); }
  const flags = { 'Feared': '恐惧翻牌', 'Shadow Realm': '暗影之境', 'Damage shield': '伤害护盾', 'Stunned': '眩晕', 'Silenced': '沉默', 'Disarmed': '缴械', 'Damage immune': '伤害免疫', 'Rooted': '缠绕', 'Death shield': '死亡护盾', 'Dies': '阵亡', 'Enters the battlefield': '进入战场', 'Returns to the Fountain': '返回泉水', 'Equipment updated': '装备更新', 'Status updated': '状态更新', 'lane improvement': '战线强化', 'Top Lane': '上路', 'Middle Lane': '中路', 'Bottom Lane': '下路' };
  if (flags[s]) return flags[s];
  if (EN_SIDE[s]) return EN_SIDE[s];
  const lane = { 'Top Lane': '上路', 'Middle Lane': '中路', 'Bottom Lane': '下路' };
  if (lane[s]) return lane[s];
  return swapNames(s, true);
}
// Server logs remain language-neutral to clients: translate their stored text at render time.
const ruTerms = {
  'this lane':'эта линия','new cards drawn':'получены новые карты',
  'Radiant':'Силы Света','Dire':'Силы Тьмы','Top Lane':'Верхняя линия','Middle Lane':'Средняя линия','Bottom Lane':'Нижняя линия',
  'tower':'башня','Ancient':'Древний','Melee Creep':'Крип ближнего боя','Jex':'Джекс',
  'Attack':'Атака','Armor':'Броня','Health':'Здоровье','Regeneration':'Регенерация','Cleave':'Рассечение','Retaliate':'Ответный урон','Siege':'Осада',
  'Feared':'Страх','Shadow Realm':'Мир теней','Damage shield':'Щит от урона','Stunned':'Оглушение','Silenced':'Безмолвие','Disarmed':'Обезоруживание','Damage immune':'Неуязвимость к урону','Rooted':'Оцепенение','Death shield':'Щит от смерти','Poisoned':'Отравление','Immune':'Невосприимчивость',
  'Dies':'Погибает','Enters the battlefield':'Выходит на поле боя','Returns to the Fountain':'Возвращается к фонтану','Equipment updated':'Снаряжение обновлено','Status updated':'Состояние обновлено','lane improvement':'Улучшение линии',
  'Both objectives destroyed at once · Draw':'Обе цели уничтожены одновременно · Ничья',
  'Shop opens · spend gold earned in combat':'Магазин открыт · потратьте заработанное в бою золото',
  'Pays 1 gold to hold the item-deck offer':'Платит 1 золото, чтобы сохранить предложение колоды предметов',
  'Jex awaits the next allied spell':'Джекс ждёт следующее заклинание союзника',
  'charges its weapon':'Заряжает оружие','Primed Strike needs 3 energy':'Для подготовленного удара нужно 3 энергии',
  'Proximity Mine detonates':'Контактная мина взрывается','That unit already carries a Proximity Mine':'На этом бойце уже установлена контактная мина','No such Proximity Mine':'Контактная мина не найдена'
};
function ruNames(text) {
  const entries = Object.entries(ruTerms);
  const add = c => { if (c && c.nameRu) { if (c.en || c.nameEn) entries.push([c.en || c.nameEn,c.nameRu]); if (c.name) entries.push([c.name,c.nameRu]); } };
  for (const c of root.ARTIFACT_CARDS || []) add(c);
  for (const list of Object.values(root.ArtifactHeroSkills?.all || {})) for (const a of list || []) add(a);
  for (const d of root.ARTIFACT_DECKS || []) add(d);
  for (const list of ['heroes','units','cards']) for (const c of root.ArtifactCampaignData?.[list] || []) add(c);
  // One pass avoids translating fragments of a name that was already replaced.
  entries.sort((a,b) => b[0].length - a[0].length);
  const values = new Map(entries);
  if (!values.size) return text;
  const escaped = [...values.keys()].map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.replace(new RegExp(escaped.join('|'), 'g'), value => values.get(value));
}
const ruRules = [
  [/^Moves to (.+)$/, m => `Переход на линию: ${toRu(m[1])}`],
  [/^Scene (\d+)$/, m => `Сцена ${m[1]}`],
  [/^Companions draw (\d+) cards$/, m => `Спутники: взято карт — ${m[1]}`],
  [/^Bounty contract \+(\d+) supplies, paid when the scene closes$/, m => `Контракт: +${m[1]} припасов после сцены`],
  [/^(.+) equipped$/, m => `Снаряжение надето: ${toRu(m[1])}`],
  [/^(.+) will blink to (.+) and hunt (.+)$/, m => `${toRu(m[1])}: прыжок на линию ${toRu(m[2])} и охота на ${toRu(m[3])}`],
  [/^Round (\d+) · (.+) begins$/, m => `Раунд ${m[1]} · ${toRu(m[2])}: начало`],
  [/^Round (\d+) · (.+)$/, m => `Раунд ${m[1]} · ${toRu(m[2])}`],
  [/^(Radiant|Dire) plays (.*)$/, m => `${toRu(m[1])} разыгрывают: ${toRu(m[2])}`],
  [/^(Radiant|Dire) draws (\d+) cards$/, m => `${toRu(m[1])} берут карты: ${m[2]}`],
  [/^(Radiant|Dire) buys (.*)$/, m => `${toRu(m[1])} покупают: ${toRu(m[2])}`],
  [/^(Radiant|Dire) passes$/, m => `${toRu(m[1])} пропускают ход`],
  [/^(Radiant|Dire) takes (\d+) damage in (.+)$/, m => `${toRu(m[1])}: ${m[2]} урона · ${toRu(m[3])}`],
  [/^(Radiant|Dire)'s (.+) tower falls — the Ancient is exposed$/, m => `${toRu(m[1])} · ${toRu(m[2])}: башня разрушена, Древний открыт`],
  [/^(Radiant|Dire)'s tower takes (\d+) combat damage$/, m => `${toRu(m[1])}: башня получает ${m[2]} боевого урона`],
  [/^(Radiant|Dire)'s (.+) tower$/, m => `${toRu(m[1])} · ${toRu(m[2])}: башня`],
  [/^(Radiant|Dire) victory$/, m => `Победа · ${toRu(m[1])}`],
  [/^(.+) combat resolves$/, m => `${toRu(m[1])}: бой`],
  [/^(.+) action phase$/, m => `${toRu(m[1])}: фаза действий`],
  [/^(.+) summon slot$/, m => `${toRu(m[1])}: место призыва`],
  [/^(.+) enters (.+ Lane)$/, m => `${toRu(m[1])} выходит на линию: ${toRu(m[2])}`],
  [/^(.+) deploys to (.+ Lane)$/, m => `${toRu(m[1])}: размещение · ${toRu(m[2])}`],
  [/^(.+) moves to (.+ Lane)$/, m => `${toRu(m[1])}: перемещение · ${toRu(m[2])}`],
  [/^(.+) heals (\d+)$/, m => `${toRu(m[1])}: восстановлено здоровья — ${m[2]}`],
  [/^(.+) takes (\d+) (combat )?damage$/, m => `${toRu(m[1])}: получено ${m[2]} ${m[3] ? 'боевого ' : ''}урона`],
  [/^(.+) dies$/, m => `${toRu(m[1])}: гибель`],
  [/^(.+) returns to the Fountain$/, m => `${toRu(m[1])}: возвращение к фонтану`],
  [/^(.+) dissipates$/, m => `${toRu(m[1])}: исчезновение`],
  [/^(.+) is destroyed$/, m => `${toRu(m[1])}: уничтожение`],
  [/^(.+) changes allegiance$/, m => `${toRu(m[1])}: смена стороны`],
  [/^(.+) shifts one slot$/, m => `${toRu(m[1])}: сдвиг на одну позицию`],
  [/^(.+) · Rolling Thunder$/, m => `${toRu(m[1])} · Раскаты грома`],
  [/^Shield Crash · Shield (\d+)$/, m => `Удар щитом · Щит ${m[1]}`],
  [/^(.+) uses Blink Dagger: (.+) → (.+)$/, m => `${toRu(m[1])} использует Кинжал скачка: ${toRu(m[2])} → ${toRu(m[3])}`],
  [/^Turns to (Radiant|Dire)$/, m => `Переходит на сторону: ${toRu(m[1])}`],
  [/^(Attack|Armor|Health|Regeneration|Cleave|Retaliate|Siege) ([+-]\d+)$/, m => `${toRu(m[1])} ${m[2]}`],
  [/^Removes (.+)$/, m => `Снято: ${toRu(m[1])}`],
  [/^Heal \+(\d+)$/, m => `Лечение +${m[1]}`],
  [/^Damage −(\d+)$/, m => `Урон −${m[1]}`],
  [/^Shield (\d+)$/, m => `Щит ${m[1]}`],
  [/^(.+) becomes (.+)$/, m => `${toRu(m[1])}: превращение в ${toRu(m[2])}`],
  [/^(.+) cannot act for (\d+) more rounds$/, m => `${toRu(m[1])} не может действовать ещё ${m[2]} раунд(а)`],
  [/^Round (\d+)$/, m => `Раунд ${m[1]}`],
  [/^Energy (\d+)$/, m => `Энергия ${m[1]}`],
  [/^(.+) finishes its attacks and vanishes$/, m => `${toRu(m[1])} завершает атаки и исчезает`],
  [/^Monkey Soldiers summoned later gain \+(\d+) attack permanently \(now \+(\d+)\)$/, m => `Следующие обезьяны-воины навсегда получают +${m[1]} к атаке (сейчас +${m[2]})`],
  [/^Primed Strike needs 3 energy \(currently (\d+)\)$/, m => `Для подготовленного удара нужно 3 энергии (сейчас ${m[1]})`],
  [/^A Proximity Mine is planted beneath (.+)$/, m => `Контактная мина установлена под бойцом: ${toRu(m[1])}`],
  [/^(.+) is disarmed by Reactive Tazer$/, m => `${toRu(m[1])}: обезоруживание реактивным разрядом`]
];
let campaignIndexSource;
const campaignRu = new Map();
function indexCampaign() {
  const data = root.ArtifactCampaignData;
  if (!data || data === campaignIndexSource) return;
  campaignIndexSource = data;
  const visit = value => {
    if (!value || typeof value !== 'object') return;
    for (const [key, ru] of Object.entries(value)) {
      if (key.endsWith('Ru') && typeof ru === 'string') {
        const base = key.slice(0, -2), zh = value[base], en = value[base + 'En'] ?? (base === 'name' ? value.en : undefined);
        if (typeof zh === 'string') { campaignRu.set(zh, ru); russian.set(zh, ru); ruSource.set(ru, zh); }
        if (typeof en === 'string') { campaignRu.set(en, ru); if (typeof zh === 'string') { pairs.set(zh, en); reverse.set(en, zh); } }
      } else if (value[key] && typeof value[key] === 'object') visit(value[key]);
    }
  };
  visit(data);
}
function toRu(text) {
  if (typeof text !== 'string' || !text) return text;
  indexCampaign();
  if (campaignRu.has(text)) return campaignRu.get(text);
  if (Object.prototype.hasOwnProperty.call(uiRu, text)) return uiRu[text];
  if (Object.prototype.hasOwnProperty.call(ruTerms, text)) return ruTerms[text];
  if (russianEnglish.has(text)) return russianEnglish.get(text);
  if (russian.has(text)) return russian.get(text);
  for (const [re, fn] of ruRules) { const m = text.match(re); if (m) return fn(m); }
  const parts = text.split(/(; |；| → | · )/);
  if (parts.length > 1) return parts.map((part,i) => i % 2 ? part : toRu(part)).join('');
  return ruNames(text);
}

function toEnglish(text) {
  indexCampaign();
  const SEP = /(；|; |：|: | → | \/ |、|, |，| · )/;
    const exact = pairs.get(text);
    if (exact !== undefined) return exact;
    for (const [re, fn] of rules) { const m = text.match(re); if (m) return fn(m); }
    const ZH_SEP = { '；': '; ', '：': ': ', ' / ': ' / ', '、': ', ', '，': ', ' };
    return text.split(SEP).map(part => SEP.test(part) ? (ZH_SEP[part] ?? part) : seg(part)).join('');
}
function localize(text) {
  indexCampaign();
  if (typeof text !== 'string' || !text) return text;
  text = ruSource.get(text) ?? text;
  if (lang === 'ru') {
    if (russian.has(text)) return russian.get(text);
    return toRu(toEnglish(text));
  }
  const SEP = /(；|; |：|: | → | \/ |、|, |，| · )/;
  if (lang === 'en') {
    const exact = pairs.get(text);
    if (exact !== undefined) return exact;
    for (const [re, fn] of rules) { const m = text.match(re); if (m) return fn(m); }
    const ZH_SEP = { '；': '; ', '：': ': ', ' / ': ' / ', '、': ', ', '，': ', ' };
    return text.split(SEP).map(part => SEP.test(part) ? (ZH_SEP[part] ?? part) : seg(part)).join('');
  }
  const back = reverse.get(text);
  if (back !== undefined) return back;
  for (const [re, fn] of backRules) { const m = text.match(re); if (m) return fn(m); }
  return text.split(SEP).map(part => SEP.test(part) ? part : segZh(part)).join('');
}


function setLang(next) {
  if (!supported.includes(next)) return;
  lang = next;
  try { root.localStorage && root.localStorage.setItem(KEY, next); } catch (e) {}
  if (root.document) {
    root.document.documentElement.lang = next === 'zh' ? 'zh-CN' : next;
    root.document.documentElement.dataset.locale = next;
    applyStatic(root.document);
  }
  subs.forEach(fn => { try { fn(next); } catch (e) { /* keep other subscribers alive */ } });
}

let switcher = null;
function mountSwitcher(host) {
  if (!root.document) return null;
  if (!switcher) {
    const btn = root.document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-toggle';
    btn.setAttribute('aria-label', 'Язык / Language / 语言');
    const paint = () => { btn.textContent = { en: 'EN', ru: 'RU', zh: '中文' }[lang]; btn.title = { en: 'Change language', ru: 'Сменить язык', zh: '切换语言' }[lang]; };
    btn.addEventListener('click', () => { setLang(supported[(supported.indexOf(lang) + 1) % supported.length]); paint(); });
    paint();
    onChange(paint);
    switcher = btn;
  }
  if (host && host.appendChild) {
    switcher.style.cssText = 'cursor:pointer;font:600 12px/1 system-ui,sans-serif;letter-spacing:.08em;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(10,16,18,.55);color:#dfe8e6;';
    host.appendChild(switcher);
  } else {
    switcher.style.cssText = 'cursor:pointer;font:600 12px/1 system-ui,sans-serif;letter-spacing:.08em;padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(10,16,18,.55);color:#dfe8e6;position:fixed;top:10px;right:10px;z-index:9999;';
    root.document.body.appendChild(switcher);
  }
  return switcher;
}

root.ArtifactI18n = { source, T, t: T, pick, cardName, cardText, localize, lang: () => lang, setLang, onChange, mountSwitcher, applyStatic };
if (root.document) {
  root.document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  root.document.documentElement.dataset.locale = lang;
  const boot = () => { applyStatic(root.document); mountSwitcher(root.document.querySelector('.header-tools')); };
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
if (typeof module !== 'undefined') module.exports = root.ArtifactI18n;
})(typeof window === 'undefined' ? globalThis : window);
