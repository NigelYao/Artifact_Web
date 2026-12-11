/* Artifact Classic innate abilities: rules from bundled latest Valve card texts. */
(function(root){'use strict';
const all={
  "farvhan_the_dreamer": [
    {
      "key": "farvhan_the_dreamer",
      "k": "farvhan_the_dreamer",
      "id": 4001,
      "name": "兽群领袖",
      "en": "Pack Leadership",
      "type": "passive",
      "description": "梦者法夫涵的友方近邻+1护甲。",
      "descriptionEn": "Farvhan the Dreamer's allied neighbors have +1 Armor.",
      "cooldown": 0,
      "icon": "assets/hero-skills/farvhan_the_dreamer.webp"
    }
  ],
  "keefe_the_bold": [
    {
      "key": "keefe_the_bold",
      "k": "keefe_the_bold",
      "name": "无本体技能",
      "en": "No innate ability",
      "type": "none",
      "description": "该英雄在 Artifact Classic 中没有本体技能；其专属卡牌从手牌使用。",
      "descriptionEn": "This hero has no innate ability in Artifact Classic; its signature cards are played from hand.",
      "cooldown": 0,
      "icon": null
    }
  ],
  "debbi_the_cunning": [
    {
      "key": "debbi_the_cunning",
      "k": "debbi_the_cunning",
      "id": 4006,
      "name": "缜密策士",
      "en": "Work the Knife",
      "type": "passive",
      "description": "诈者德比攻击英雄或塔时，造成+2伤害。",
      "descriptionEn": "Debbi the Cunning deals +2 damage when attacking a hero or tower.",
      "cooldown": 0,
      "icon": "assets/hero-skills/debbi_the_cunning.webp"
    }
  ],
  "jmuy_the_wise": [
    {
      "key": "jmuy_the_wise",
      "k": "jmuy_the_wise",
      "id": 4009,
      "name": "长者的智慧",
      "en": "Wisdom of the Elders",
      "type": "active",
      "description": "抽一张牌。",
      "descriptionEn": "Draw a card.",
      "cooldown": 4,
      "icon": "assets/hero-skills/jmuy_the_wise.webp"
    }
  ],
  "venomancer": [
    {
      "key": "venomancer",
      "k": "venomancer",
      "id": 10491,
      "name": "剧毒本性",
      "en": "Venomous Nature",
      "type": "passive",
      "description": "每次部署阶段，召唤一名瘟疫守卫至剧毒术士的兵线。",
      "descriptionEn": "Summon a Plague Ward into Venomancer's lane each deployment phase.",
      "cooldown": 0,
      "icon": "assets/hero-skills/venomancer.webp"
    }
  ],
  "meepo": [
    {
      "key": "meepo",
      "k": "meepo",
      "id": 10429,
      "name": "忽悠",
      "en": "Poof",
      "type": "active",
      "description": "将米波移至友方米波的兵线，对新的敌方近邻造成2伤害。",
      "descriptionEn": "Move Meepo to an allied Meepo's lane. Deal 2 damage to the new enemy neighbors.",
      "cooldown": 2,
      "icon": "assets/hero-skills/meepo.webp"
    },
    {
      "key": "meepo",
      "k": "meepo",
      "id": 10490,
      "name": "合则倒",
      "en": "United We Fall",
      "type": "passive",
      "description": "米波具有灵魂束缚。（如果米波死亡，每条兵线上的所有其他友方米波也会死亡。）",
      "descriptionEn": "Meepo has Soulbound. (If Meepo dies, other allied Meepos in every lane also die.)",
      "cooldown": 0,
      "icon": "assets/hero-skills/meepo.webp"
    }
  ],
  "luna": [
    {
      "key": "luna",
      "k": "luna",
      "id": 10489,
      "name": "月光",
      "en": "Lucent Beam",
      "type": "passive",
      "description": "行动阶段前，对一个随机敌人造成1透甲伤害，并使你手牌和牌组中的三张随机月蚀卡牌增加1能量。",
      "descriptionEn": "Before the action phase, deal 1 piercing damage to a random enemy and add a charge to three random Eclipse cards in your hand or deck.",
      "cooldown": 0,
      "icon": "assets/hero-skills/luna.webp"
    }
  ],
  "winter_wyvern": [
    {
      "key": "winter_wyvern",
      "k": "winter_wyvern",
      "id": 10430,
      "name": "严寒烧灼",
      "en": "Arctic Burn",
      "type": "active",
      "description": "将寒冬飞龙移至一个空白战斗位置，并使其在本回合+4攻击。",
      "descriptionEn": "Move Winter Wyvern to an empty combat position and give it +4 Attack this round.",
      "cooldown": 2,
      "icon": "assets/hero-skills/winter_wyvern.webp"
    }
  ],
  "lycan": [
    {
      "key": "lycan",
      "k": "lycan",
      "id": 10494,
      "name": "野性驱使",
      "en": "Feral Impulse",
      "type": "passive",
      "description": "狼人的友方近邻+2攻击。",
      "descriptionEn": "Lycan's allied neighbors have +2 Attack.",
      "cooldown": 0,
      "icon": "assets/hero-skills/lycan.webp"
    }
  ],
  "abaddon": [
    {
      "key": "abaddon",
      "k": "abaddon",
      "id": 10431,
      "name": "回光返照",
      "en": "Borrowed Time",
      "type": "active",
      "description": "完整治疗亚巴顿，并使其在本回合获得伤害免疫。",
      "descriptionEn": "Fully heal Abaddon and give it Damage Immunity this round.",
      "cooldown": 2,
      "icon": "assets/hero-skills/abaddon.webp"
    }
  ],
  "chen": [
    {
      "key": "chen",
      "k": "chen",
      "id": 10432,
      "name": "神圣劝化",
      "en": "Holy Persuasion",
      "type": "active",
      "description": "控制一名敌方小兵。",
      "descriptionEn": "Get control of an enemy creep.",
      "cooldown": 4,
      "icon": "assets/hero-skills/chen.webp"
    }
  ],
  "bloodseeker": [
    {
      "key": "bloodseeker",
      "k": "bloodseeker",
      "id": 10496,
      "name": "屠戮",
      "en": "Blood Bath",
      "type": "passive",
      "description": "当阻挡其前的单位死亡后，完整治疗血魔。",
      "descriptionEn": "Fully heal Bloodseeker after a unit blocking it dies.",
      "cooldown": 0,
      "icon": "assets/hero-skills/bloodseeker.webp"
    }
  ],
  "axe": [
    {
      "key": "axe",
      "k": "axe",
      "name": "无本体技能",
      "en": "No innate ability",
      "type": "none",
      "description": "该英雄在 Artifact Classic 中没有本体技能；其专属卡牌从手牌使用。",
      "descriptionEn": "This hero has no innate ability in Artifact Classic; its signature cards are played from hand.",
      "cooldown": 0,
      "icon": null
    }
  ],
  "centaur_warrunner": [
    {
      "key": "centaur_warrunner",
      "k": "centaur_warrunner",
      "id": 10497,
      "name": "反击",
      "en": "Return",
      "type": "passive",
      "description": "半人马战行者+2反伤。",
      "descriptionEn": "Centaur Warrunner has +2 Retaliate.",
      "cooldown": 0,
      "icon": "assets/hero-skills/centaur_warrunner.webp"
    }
  ],
  "timbersaw": [
    {
      "key": "timbersaw",
      "k": "timbersaw",
      "id": 10498,
      "name": "活性护甲",
      "en": "Reactive Armor",
      "type": "passive",
      "description": "每有一个攻击者，伐木机便+1护甲。伐木机的攻击者-1护甲。",
      "descriptionEn": "Timbersaw has +1 Armor for each of its attackers. Timbersaw's attackers have -1 Armor.",
      "cooldown": 0,
      "icon": "assets/hero-skills/timbersaw.webp"
    }
  ],
  "bounty_hunter": [
    {
      "key": "bounty_hunter",
      "k": "bounty_hunter",
      "id": 10499,
      "name": "忍术",
      "en": "Jinada",
      "type": "passive",
      "description": "行动阶段前，赏金猎人在本回合有50%几率+4攻击。",
      "descriptionEn": "Before the action phase, there is a 50% chance to give Bounty Hunter +4 Attack this round.",
      "cooldown": 0,
      "icon": "assets/hero-skills/bounty_hunter.webp"
    }
  ],
  "tidehunter": [
    {
      "key": "tidehunter",
      "k": "tidehunter",
      "id": 10434,
      "name": "毁灭",
      "en": "Ravage",
      "type": "active",
      "description": "在本回合晕眩潮汐猎人的敌方近邻，其他敌人也有50%几率被晕眩。",
      "descriptionEn": "Stun Tidehunter's enemy neighbors this round and each other enemy has a 50% chance of being stunned this round.",
      "cooldown": 4,
      "icon": "assets/hero-skills/tidehunter.webp"
    }
  ],
  "tinker": [
    {
      "key": "tinker",
      "k": "tinker",
      "id": 10435,
      "name": "激光",
      "en": "Laser",
      "type": "active",
      "description": "对一个单位造成3伤害，并在本回合使其缴械。",
      "descriptionEn": "Deal 3 damage to a unit and disarm it this round.",
      "cooldown": 3,
      "icon": "assets/hero-skills/tinker.webp"
    }
  ],
  "rix": [
    {
      "key": "rix",
      "k": "rix",
      "id": 10500,
      "name": "不懈叛军",
      "en": "Relentless Rebel",
      "type": "passive",
      "description": "瑞克斯具有快速部署。",
      "descriptionEn": "Rix has Rapid Deployment.",
      "cooldown": 0,
      "icon": "assets/hero-skills/rix.webp"
    }
  ],
  "viper": [
    {
      "key": "viper",
      "k": "viper",
      "id": 10501,
      "name": "腐蚀皮肤",
      "en": "Corrosive Skin",
      "type": "passive",
      "description": "当一个单位对冥界亚龙造成战斗伤害时，修改该单位，使其-1攻击。",
      "descriptionEn": "When a unit deals battle damage to Viper, modify that unit with -1 Attack.",
      "cooldown": 0,
      "icon": "assets/hero-skills/viper.webp"
    }
  ],
  "beastmaster": [
    {
      "key": "beastmaster",
      "k": "beastmaster",
      "id": 10437,
      "name": "野性呼唤",
      "en": "Call of the Wild",
      "type": "active",
      "description": "召唤一头忠诚野兽。",
      "descriptionEn": "Summon a Loyal Beast.",
      "cooldown": 3,
      "icon": "assets/hero-skills/beastmaster.webp"
    }
  ],
  "bristleback": [
    {
      "key": "bristleback",
      "k": "bristleback",
      "id": 10502,
      "name": "酒馆醉拳",
      "en": "Barroom Brawler",
      "type": "passive",
      "description": "当阻挡其前的英雄死亡后，修改钢背兽，使其+2护甲。",
      "descriptionEn": "Modify Bristleback with +2 Armor after a hero blocking it dies.",
      "cooldown": 0,
      "icon": "assets/hero-skills/bristleback.webp"
    }
  ],
  "kanna": [
    {
      "key": "kanna",
      "k": "kanna",
      "id": 10503,
      "name": "征服使者",
      "en": "Bringer of Conquest",
      "type": "passive",
      "description": "将随机友方近战小兵部署至卡娜的兵线。",
      "descriptionEn": "The random allied Melee Creeps are deployed into Kanna's lane.",
      "cooldown": 0,
      "icon": "assets/hero-skills/kanna.webp"
    }
  ],
  "drow_ranger": [
    {
      "key": "drow_ranger",
      "k": "drow_ranger",
      "id": 10504,
      "name": "精准灵气",
      "en": "Precision Aura",
      "type": "passive",
      "description": "所有兵线上的其他友方单位+1攻击。",
      "descriptionEn": "Other allies in all lanes have +1 Attack.",
      "cooldown": 0,
      "icon": "assets/hero-skills/drow_ranger.webp"
    }
  ],
  "earthshaker": [
    {
      "key": "earthshaker",
      "k": "earthshaker",
      "id": 10438,
      "name": "沟壑",
      "en": "Fissure",
      "type": "active",
      "description": "在本回合晕眩撼地者的敌方近邻。",
      "descriptionEn": "Stun Earthshaker's enemy neighbors this round.",
      "cooldown": 4,
      "icon": "assets/hero-skills/earthshaker.webp"
    }
  ],
  "enchantress": [
    {
      "key": "enchantress",
      "k": "enchantress",
      "id": 10506,
      "name": "自然之助",
      "en": "Nature's Attendants",
      "type": "passive",
      "description": "魅惑魔女+2恢复。魅惑魔女的友方近邻+2恢复。",
      "descriptionEn": "Enchantress has +2 Regeneration. Enchantress's allied neighbors have +2 Regeneration.",
      "cooldown": 0,
      "icon": "assets/hero-skills/enchantress.webp"
    }
  ],
  "lich": [
    {
      "key": "lich",
      "k": "lich",
      "id": 10440,
      "name": "献祭",
      "en": "Sacrifice",
      "type": "active",
      "description": "惩处另一个友方单位并抽一张牌。如果该友方单位的攻击为6或以上，则多抽一张牌。",
      "descriptionEn": "Condemn another ally and draw a card. If that ally has 6 or more Attack, draw an extra card.",
      "cooldown": 2,
      "icon": "assets/hero-skills/lich.webp"
    }
  ],
  "ogre_magi": [
    {
      "key": "ogre_magi",
      "k": "ogre_magi",
      "id": 10509,
      "name": "多重施法",
      "en": "Multicast",
      "type": "passive",
      "description": "打出一张蓝色法术后，有25%几率将该卡牌的基础副本加入你的手牌。",
      "descriptionEn": "After you play a [color:blue[blue spell]], there is a 25% chance to put a base copy of that card into your hand.",
      "cooldown": 0,
      "icon": "assets/hero-skills/ogre_magi.webp"
    }
  ],
  "omniknight": [
    {
      "key": "omniknight",
      "k": "omniknight",
      "id": 10443,
      "name": "洗礼",
      "en": "Purification",
      "type": "active",
      "description": "对一个单位进行3治疗。",
      "descriptionEn": "Heal a unit 3.",
      "cooldown": 2,
      "icon": "assets/hero-skills/omniknight.webp"
    }
  ],
  "outworld_devourer": [
    {
      "key": "outworld_devourer",
      "k": "outworld_devourer",
      "id": 10511,
      "name": "精华灵气",
      "en": "Essence Aura",
      "type": "passive",
      "description": "打出一张蓝色卡牌后，有50%几率恢复2魔力。",
      "descriptionEn": "After you play a blue card, there is a 50% chance to restore 2 Mana.",
      "cooldown": 0,
      "icon": "assets/hero-skills/outworld_devourer.webp"
    }
  ],
  "phantom_assassin": [
    {
      "key": "phantom_assassin",
      "k": "phantom_assassin",
      "id": 10512,
      "name": "杀戮高手",
      "en": "Efficient Killer",
      "type": "passive",
      "description": "幻影刺客攻击英雄时，造成+4伤害。",
      "descriptionEn": "Phantom Assassin deals +4 damage when attacking a hero.",
      "cooldown": 0,
      "icon": "assets/hero-skills/phantom_assassin.webp"
    }
  ],
  "pugna": [
    {
      "key": "pugna",
      "k": "pugna",
      "id": 10444,
      "name": "幽冥爆轰",
      "en": "Nether Blast",
      "type": "active",
      "description": "惩处一个随机敌方强化。",
      "descriptionEn": "Condemn a random enemy improvement.",
      "cooldown": 3,
      "icon": "assets/hero-skills/pugna.webp"
    }
  ],
  "sniper": [
    {
      "key": "sniper",
      "k": "sniper",
      "id": 10446,
      "name": "爆头",
      "en": "Headshot",
      "type": "active",
      "description": "对一个单位造成5伤害。",
      "descriptionEn": "Deal 5 damage to a unit.",
      "cooldown": 3,
      "icon": "assets/hero-skills/sniper.webp"
    }
  ],
  "mazzie": [
    {
      "key": "mazzie",
      "k": "mazzie",
      "name": "无本体技能",
      "en": "No innate ability",
      "type": "none",
      "description": "该英雄在 Artifact Classic 中没有本体技能；其专属卡牌从手牌使用。",
      "descriptionEn": "This hero has no innate ability in Artifact Classic; its signature cards are played from hand.",
      "cooldown": 0,
      "icon": null
    }
  ],
  "prellex": [
    {
      "key": "prellex",
      "k": "prellex",
      "id": 10523,
      "name": "信仰使者",
      "en": "Bringer of the Faithful",
      "type": "passive",
      "description": "每次部署阶段，召唤一名近战小兵至普瑞蕾斯的兵线。",
      "descriptionEn": "Summon a Melee Creep into Prellex's lane each deployment phase.",
      "cooldown": 0,
      "icon": "assets/hero-skills/prellex.webp"
    }
  ],
  "sven": [
    {
      "key": "sven",
      "k": "sven",
      "id": 10513,
      "name": "巨力挥舞",
      "en": "Great Cleave",
      "type": "passive",
      "description": "斯温+X顺势，X为其攻击的一半。",
      "descriptionEn": "Sven has +X Cleave where X is equal to half its Attack.",
      "cooldown": 0,
      "icon": "assets/hero-skills/sven.webp"
    }
  ],
  "treant_protector": [
    {
      "key": "treant_protector",
      "k": "treant_protector",
      "id": 10514,
      "name": "钢铁树枝",
      "en": "Branches of Iron",
      "type": "passive",
      "description": "树精卫士的友方近邻+2护甲。",
      "descriptionEn": "Treant Protector's allied neighbors have +2 Armor.",
      "cooldown": 0,
      "icon": "assets/hero-skills/treant_protector.webp"
    }
  ],
  "sorla_khan": [
    {
      "key": "sorla_khan",
      "k": "sorla_khan",
      "id": 10516,
      "name": "好战者",
      "en": "Warmonger",
      "type": "passive",
      "description": "索尔拉可汗攻击塔时，造成+4伤害。",
      "descriptionEn": "Sorla Khan deals +4 damage when attacking a tower.",
      "cooldown": 0,
      "icon": "assets/hero-skills/sorla_khan.webp"
    }
  ],
  "necrophos": [
    {
      "key": "necrophos",
      "k": "necrophos",
      "id": 10517,
      "name": "施虐之心",
      "en": "Sadist",
      "type": "passive",
      "description": "一个敌方近邻死亡后，修改瘟疫法师，使其+1生命。",
      "descriptionEn": "Modify Necrophos with +1 Health after an enemy neighbor dies.",
      "cooldown": 0,
      "icon": "assets/hero-skills/necrophos.webp"
    }
  ],
  "lion": [
    {
      "key": "lion",
      "k": "lion",
      "id": 10449,
      "name": "死亡之指",
      "en": "Finger of Death",
      "type": "active",
      "description": "对一个单位造成8透甲伤害。加速（减少1冷却，但不会低于1）。",
      "descriptionEn": "Deal 8 piercing damage to a unit. Quicken (reduce cooldown by 1, but not below 1).",
      "cooldown": 4,
      "icon": "assets/hero-skills/lion.webp"
    }
  ],
  "skywrath_mage": [
    {
      "key": "skywrath_mage",
      "k": "skywrath_mage",
      "id": 10451,
      "name": "震荡光弹",
      "en": "Concussive Shot",
      "type": "active",
      "description": "在本回合使一名英雄及其友方近邻-2护甲。",
      "descriptionEn": "Give a hero and its allied neighbors -2 Armor this round.",
      "cooldown": 2,
      "icon": "assets/hero-skills/skywrath_mage.webp"
    }
  ],
  "crystal_maiden": [
    {
      "key": "crystal_maiden",
      "k": "crystal_maiden",
      "id": 10518,
      "name": "奥术灵气",
      "en": "Arcane Aura",
      "type": "passive",
      "description": "在各兵线上首次打出友方法术后，该兵线上的塔恢复2魔力。",
      "descriptionEn": "After the first time an allied spell is played in each lane, restore 2 Mana to the tower in that lane.",
      "cooldown": 0,
      "icon": "assets/hero-skills/crystal_maiden.webp"
    }
  ],
  "zeus": [
    {
      "key": "zeus",
      "k": "zeus",
      "id": 10519,
      "name": "静电场",
      "en": "Static Field",
      "type": "passive",
      "description": "打出一张蓝色法术后，对宙斯的敌方近邻造成1透甲伤害。",
      "descriptionEn": "Deal 1 piercing damage to Zeus's enemy neighbors after you play a [color:blue[blue spell]].",
      "cooldown": 0,
      "icon": "assets/hero-skills/zeus.webp"
    }
  ],
  "magnus": [
    {
      "key": "magnus",
      "k": "magnus",
      "name": "无本体技能",
      "en": "No innate ability",
      "type": "none",
      "description": "该英雄在 Artifact Classic 中没有本体技能；其专属卡牌从手牌使用。",
      "descriptionEn": "This hero has no innate ability in Artifact Classic; its signature cards are played from hand.",
      "cooldown": 0,
      "icon": null
    }
  ],
  "dark_seer": [
    {
      "key": "dark_seer",
      "k": "dark_seer",
      "id": 10452,
      "name": "奔腾",
      "en": "Surge",
      "type": "active",
      "description": "将另一个友方单位移至另一条兵线。",
      "descriptionEn": "Move another ally to another lane.",
      "cooldown": 2,
      "icon": "assets/hero-skills/dark_seer.webp"
    }
  ],
  "legion_commander": [
    {
      "key": "legion_commander",
      "k": "legion_commander",
      "id": 10520,
      "name": "勇气之霎",
      "en": "Moment of Courage",
      "type": "passive",
      "description": "军团指挥官+2反伤。",
      "descriptionEn": "Legion Commander has +2 Retaliate.",
      "cooldown": 0,
      "icon": "assets/hero-skills/legion_commander.webp"
    }
  ],
  "ursa": [
    {
      "key": "ursa",
      "k": "ursa",
      "id": 10521,
      "name": "怒意狂击",
      "en": "Fury Swipes",
      "type": "passive",
      "description": "当熊战士对一个单位造成战斗伤害时，修改该单位，使其-1护甲。",
      "descriptionEn": "When Ursa deals battle damage to a unit, modify that unit with -1 Armor.",
      "cooldown": 0,
      "icon": "assets/hero-skills/ursa.webp"
    }
  ],
  "storm_spirit": [
    {
      "key": "storm_spirit",
      "k": "storm_spirit",
      "id": 10537,
      "name": "超负荷",
      "en": "Overload",
      "type": "passive",
      "description": "在任意兵线上打出一张黑色卡牌后，使风暴之灵+2攻击，直至其下个战斗阶段结束为止。",
      "descriptionEn": "Give Storm Spirit +2 Attack until end of its next combat phase after you play a black card in any lane.",
      "cooldown": 0,
      "icon": "assets/hero-skills/storm_spirit.webp"
    }
  ]
};
const api={all,get:key=>all[key]?.[0]||null,list:key=>all[key]||[]};
all.pangolier=[{key:'pangolier',k:'pangolier',name:'甲盾冲击',en:'Shield Crash',type:'active',description:'跃起对正对及相邻敌人造成2点伤害。每个实际受伤的英雄提供2点护盾，小兵提供1点护盾，本回合有效。',descriptionEn:'Deal 2 damage to the enemy blocking Pangolier and its neighbors. Each hero actually damaged grants 2 Shield and each creep grants 1 Shield this round.',cooldown:1,icon:'assets/dota2/pangolier_shield_crash.png'}];
all.dark_willow=[{key:'dark_willow',k:'dark_willow',name:'暗影之境',en:'Shadow Realm',type:'active',description:'无法被攻击；下次攻击额外造成1点伤害，期间每使用一张与自身英雄颜色相同的卡牌再+1，额外伤害最多3点。攻击后结束。',descriptionEn:'Cannot be attacked. Her next attack deals +1 bonus damage, plus +1 more for each card played matching her color while this is active (max +3). Ends after she attacks.',cooldown:2,icon:'assets/dota2/dark_willow_shadow_realm.png'}];
all.monkey_king=[{key:'monkey_king',k:'monkey_king',name:'棒击蓄势',en:'Primed Strike',type:'active',description:'齐天大圣每次攻击获得1点能量，能量随回合保留。能量达到3点后可主动施放：消耗3点能量对一个单位造成4点伤害，此后召唤的猴子猴孙永久+1攻击，可叠加。',descriptionEn:'Monkey King gains 1 energy per attack, persisting across rounds. At 3+ energy he may cast: spend 3 energy to deal 4 damage to a unit; Monkey Soldiers summoned afterwards gain +1 attack permanently, stacking.',cooldown:0,counter:'charges',icon:'assets/dota2/monkey_king_boundless_strike.png'}];
all.techies=[{key:'techies',k:'techies',name:'爆破起飞',en:'Blast Off',type:'active',description:'选择一个单位，造成等同于炸弹人当前生命值一半（向上取整）的透甲伤害；炸弹人受到同等数值的伤害，但生命最低维持1点。',descriptionEn:"Choose a unit: deal piercing damage equal to half of Techies' current health (rounded up); Techies takes the same amount but keeps at least 1 health.",cooldown:2,icon:'assets/dota2/techies_blast_off.png'}];
all.snapfire=[{key:'snapfire',k:'snapfire',name:'快速攻击',en:"Lil' Shredder",type:'active',description:'对正对的1个敌方单位快速攻击3次，每次造成1点透甲伤害（无视护甲）。第5回合起升级：改为对正对的至多3个相邻敌方单位各快速攻击3次。',descriptionEn:"Rapidly attack the opposing unit 3 times for 1 piercing damage each, ignoring armor. From round 5 it hits up to 3 opposing neighbors.",cooldown:2,icon:'assets/dota2/snapfire_lil_shredder.png'}];
all.largo=[{key:'largo',k:'largo',name:'动人之舐',en:'Catchy Lick',type:'active',description:'驱散本路所有友方单位的负面状态（沉默、缴械、眩晕、恐惧翻牌、缠绕、中毒、减攻减甲等），每净化1个单位朗戈回复1点生命，并把友方单位拉向靠近朗戈的空位。每次使用青蛙能量+1（上限5点）。',descriptionEn:'Purge every allied unit in this lane of negative effects (silence, disarm, stun, fear-flip, root, poison, negative attack/armor). Heal Largo 1 per unit cleansed, then pull allies toward the empty slots beside him. Grants +1 Frog Energy per use (cap 5).',cooldown:2,icon:'assets/dota2/largo_catchy_lick.png',counter:'frog'}];
all.bex_and_bogg=[{key:'bex_and_bogg',k:'bex_and_bogg',name:'疯狂之渊',en:'Mouth of Madness',type:'passive',description:'贝格至友的攻击命中敌方英雄时施加1点疯狂（护甲无法阻挡）；你的法术牌对本路敌方英雄造成伤害时也施加1点疯狂。累积3点疯狂的英雄立即发狂：对最近的友方单位造成一半攻击（向上取整）的伤害，无友军则改为自残，随后疯狂清零且本回合免疫。每回合开始时所有疯狂值减少1点。',descriptionEn:"Bex and Bogg's attacks that hit an enemy hero apply 1 Madness (armor cannot protect the mind); enemy heroes in this lane that take damage from your spells also gain 1 Madness. A hero at 3 Madness immediately goes Mad, dealing half its attack (rounded up) as damage to its nearest allied unit, or to itself if alone, then resets to 0 and becomes immune for the round. All Madness decays by 1 at the start of each round.",cooldown:0,icon:'assets/dota2/bex_mouth_of_madness.png'}];
all.ringmaster=[{key:'ringmaster',k:'ringmaster',name:'黑色嘉年华叫卖',en:'Dark Carnival Barker',type:'passive',description:'本路有敌方英雄阵亡时，随机获得一张价值不超过3金币的物品卡入手牌。',descriptionEn:'When an enemy hero dies in this lane, add a random item card worth 3 gold or less to your hand.',cooldown:0,icon:'assets/dota2/ringmaster_dark_carnival_barker.png'}];
const ru={"farvhan_the_dreamer":[{"nameRu":"Вожак стаи","descriptionRu":"Соседние с Фарваном союзники получают +1 к броне."}],"keefe_the_bold":[{"nameRu":"Нет врождённой способности","descriptionRu":"У этого героя нет врождённой способности в Artifact Classic; его персональные карты разыгрываются из руки."}],"debbi_the_cunning":[{"nameRu":"Искусство ножа","descriptionRu":"Дебби наносит на 2 больше урона при атаке героя или башни."}],"jmuy_the_wise":[{"nameRu":"Мудрость старейшин","descriptionRu":"Возьмите карту."}],"venomancer":[{"nameRu":"Ядовитая природа","descriptionRu":"В каждую фазу размещения призовите Чумной тотем на линию Веномансера."}],"meepo":[{"nameRu":"Пуф","descriptionRu":"Переместите Мипо на линию союзного Мипо. Нанесите новым соседним врагам 2 урона."},{"nameRu":"Вместе падём","descriptionRu":"Мипо связан душой с другими Мипо: если он погибает, погибают и все остальные союзные Мипо на всех линиях."}],"luna":[{"nameRu":"Лунный луч","descriptionRu":"Перед фазой действий нанесите случайному врагу 1 чистого урона и добавьте по заряду трём случайным картам «Затмение» в руке или колоде."}],"winter_wyvern":[{"nameRu":"Арктический ожог","descriptionRu":"Переместите Зимнюю виверну на свободную боевую позицию и дайте ей +4 к атаке до конца раунда."}],"lycan":[{"nameRu":"Звериный порыв","descriptionRu":"Соседние с Ликаном союзники получают +2 к атаке."}],"abaddon":[{"nameRu":"Одолженное время","descriptionRu":"Полностью исцелите Абаддона и дайте ему неуязвимость к урону до конца раунда."}],"chen":[{"nameRu":"Святое убеждение","descriptionRu":"Получите контроль над вражеским крипом."}],"bloodseeker":[{"nameRu":"Кровавая баня","descriptionRu":"Полностью исцелите Бладсикера после гибели блокирующего его юнита."}],"axe":[{"nameRu":"Нет врождённой способности","descriptionRu":"У этого героя нет врождённой способности в Artifact Classic; его персональные карты разыгрываются из руки."}],"centaur_warrunner":[{"nameRu":"Возмездие","descriptionRu":"Кентавр Воитель получает +2 к ответному урону."}],"timbersaw":[{"nameRu":"Реактивная броня","descriptionRu":"Тимберсоу получает +1 к броне за каждого атакующего его юнита. Атакующие Тимберсоу юниты получают −1 к броне."}],"bounty_hunter":[{"nameRu":"Джинада","descriptionRu":"Перед фазой действий с вероятностью 50% Охотник за головами получает +4 к атаке до конца раунда."}],"tidehunter":[{"nameRu":"Опустошение","descriptionRu":"Оглушите соседних с Тайдхантером врагов до конца раунда. Каждый другой враг также оглушается до конца раунда с вероятностью 50%."}],"tinker":[{"nameRu":"Лазер","descriptionRu":"Нанесите юниту 3 урона и обезоружьте его до конца раунда."}],"rix":[{"nameRu":"Неутомимый мятежник","descriptionRu":"Рикс обладает быстрым развёртыванием."}],"viper":[{"nameRu":"Едкая кожа","descriptionRu":"Когда юнит наносит Вайперу боевой урон, он навсегда получает −1 к атаке."}],"beastmaster":[{"nameRu":"Зов природы","descriptionRu":"Призовите Верного зверя."}],"bristleback":[{"nameRu":"Завсегдатай потасовок","descriptionRu":"После гибели блокирующего его героя Бристлбэк навсегда получает +2 к броне."}],"kanna":[{"nameRu":"Вестница завоеваний","descriptionRu":"Случайные союзные крипы ближнего боя размещаются на линии Канны."}],"drow_ranger":[{"nameRu":"Аура меткости","descriptionRu":"Остальные союзники на всех линиях получают +1 к атаке."}],"earthshaker":[{"nameRu":"Разлом","descriptionRu":"Оглушите соседних с Шейкером врагов до конца раунда."}],"enchantress":[{"nameRu":"Помощники природы","descriptionRu":"Чаровница и соседние с ней союзники получают +2 к регенерации."}],"lich":[{"nameRu":"Жертвоприношение","descriptionRu":"Уничтожьте другого союзника и возьмите карту. Если его атака была не меньше 6, возьмите ещё одну карту."}],"ogre_magi":[{"nameRu":"Мультикаст","descriptionRu":"После розыгрыша синего заклинания с вероятностью 25% добавьте в руку базовую копию этой карты."}],"omniknight":[{"nameRu":"Очищение","descriptionRu":"Восстановите юниту 3 здоровья."}],"outworld_devourer":[{"nameRu":"Аура сущности","descriptionRu":"После розыгрыша синей карты с вероятностью 50% восстановите 2 маны."}],"phantom_assassin":[{"nameRu":"Искусная убийца","descriptionRu":"Фантомная убийца наносит на 4 больше урона при атаке героя."}],"pugna":[{"nameRu":"Взрыв из преисподней","descriptionRu":"Уничтожьте случайное вражеское улучшение."}],"sniper":[{"nameRu":"Выстрел в голову","descriptionRu":"Нанесите юниту 5 урона."}],"mazzie":[{"nameRu":"Нет врождённой способности","descriptionRu":"У этого героя нет врождённой способности в Artifact Classic; его персональные карты разыгрываются из руки."}],"prellex":[{"nameRu":"Вестница верных","descriptionRu":"В каждую фазу размещения призовите Крипа ближнего боя на линию Преллекс."}],"sven":[{"nameRu":"Великий раскол","descriptionRu":"Свен получает рассечение, равное половине его атаки."}],"treant_protector":[{"nameRu":"Железные ветви","descriptionRu":"Соседние с Трентом союзники получают +2 к броне."}],"sorla_khan":[{"nameRu":"Разжигательница войны","descriptionRu":"Сорла Хан наносит на 4 больше урона при атаке башни."}],"necrophos":[{"nameRu":"Садист","descriptionRu":"После гибели соседнего врага Некрофос навсегда получает +1 к здоровью."}],"lion":[{"nameRu":"Палец смерти","descriptionRu":"Нанесите юниту 8 чистого урона. Ускорение: уменьшите перезарядку на 1, но не ниже 1."}],"skywrath_mage":[{"nameRu":"Оглушающий выстрел","descriptionRu":"Герой и соседние с ним союзники получают −2 к броне до конца раунда."}],"crystal_maiden":[{"nameRu":"Аура маны","descriptionRu":"После первого союзного заклинания на каждой линии восстановите башне на этой линии 2 маны."}],"zeus":[{"nameRu":"Статическое поле","descriptionRu":"После розыгрыша синего заклинания нанесите соседним с Зевсом врагам 1 чистого урона."}],"magnus":[{"nameRu":"Нет врождённой способности","descriptionRu":"У этого героя нет врождённой способности в Artifact Classic; его персональные карты разыгрываются из руки."}],"dark_seer":[{"nameRu":"Ускорение","descriptionRu":"Переместите другого союзника на другую линию."}],"legion_commander":[{"nameRu":"Момент отваги","descriptionRu":"Командир легиона получает +2 к ответному урону."}],"ursa":[{"nameRu":"Яростные удары","descriptionRu":"Когда Урса наносит юниту боевой урон, тот навсегда получает −1 к броне."}],"storm_spirit":[{"nameRu":"Перегрузка","descriptionRu":"После розыгрыша чёрной карты на любой линии Дух бури получает +2 к атаке до конца своей следующей фазы боя."}],"pangolier":[{"nameRu":"Удар щитом","descriptionRu":"Подпрыгните и нанесите по 2 урона врагу напротив и соседним с ним врагам. Каждый герой, получивший урон, даёт 2 щита, а крип — 1. Щит поглощает урон и действует до конца раунда."}],"dark_willow":[{"nameRu":"Царство теней","descriptionRu":"Герой не может быть атакован. Следующая атака наносит на 1 больше урона; каждая сыгранная за это время карта цвета героя увеличивает прибавку ещё на 1, максимум до 3. Эффект заканчивается после атаки."}],"monkey_king":[{"nameRu":"Заряженный удар","descriptionRu":"За каждую атаку Король обезьян получает 1 энергию, которая сохраняется между раундами. Накопив не меньше 3 энергии, он может потратить 3 энергии и нанести юниту 4 урона. Все Обезьяны-воины, призванные после этого, навсегда получают +1 к атаке; эффект складывается."}],"techies":[{"nameRu":"Взрывной прыжок","descriptionRu":"Выберите юнита: нанесите ему чистый урон, равный половине текущего здоровья Подрывников с округлением вверх. Подрывники получают столько же урона, но сохраняют не меньше 1 здоровья."}],"snapfire":[{"nameRu":"Маленький крошитель","descriptionRu":"Трижды быстро атакуйте юнита напротив, нанося каждым попаданием 1 чистого урона, игнорирующего броню. С пятого раунда способность атакует до трёх соседних врагов напротив."}],"largo":[{"nameRu":"Цепкий язык","descriptionRu":"Снимите с каждого союзника на этой линии отрицательные эффекты: безмолвие, обезоруживание, оглушение, переворот от страха, обездвиживание, яд, снижение атаки и брони. Восстановите Ларго 1 здоровья за каждого очищенного юнита, затем притяните союзников к свободным позициям рядом с ним. Каждое применение даёт 1 лягушачью энергию, максимум 5."}],"bex_and_bogg":[{"nameRu":"Пасть безумия","descriptionRu":"Атаки Бекс и Богг, попавшие по вражескому герою, добавляют 1 безумие (броня не защищает разум); вражеские герои на этой линии, получившие урон от ваших заклинаний, также получают 1 безумие. Герой с 3 безумия немедленно сходит с ума: атакует ближайшего союзного юнита, а если союзников нет — кусает себя на половину атаки, затем безумие обнуляется и герой получает иммунитет до конца раунда. В начале каждого раунда всё безумие уменьшается на 1."}],"ringmaster":[{"nameRu":"Зазывала чёрного карнавала","descriptionRu":"Когда вражеский герой погибает на этой линии, добавьте в руку случайную карту предмета стоимостью не более 3 золота."}]};
for(const [key,entries] of Object.entries(ru)) entries.forEach((entry,i)=>Object.assign(all[key][i],entry));
root.ArtifactHeroSkills=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
