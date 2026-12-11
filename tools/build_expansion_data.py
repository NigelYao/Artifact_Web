"""Maintain the explicitly custom Dota 2 expansion (names/assets are Valve's)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ART = 'assets/dota2/'

def expansion_cards():
    def card(key, name, en, kind, color, **extra):
        return dict(id=90000 + len(cards), key=key, name=name, en=en, type=kind,
                    color=color, mana=0, gold=0, attack=0, armor=0, health=0,
                    text='', textEn='Custom Threefold rules; not an Artifact Classic card.',
                    rarity='Rare', itemType=None, signature=None, signatureOf=None,
                    token=False, cross=False, initiative=False, abilities=[],
                    art=ART + key + '.png', artist='Valve Corporation', expansion='dota2', **extra)
    cards = []
    def add(key, name, en, kind, color, **extra):
        c = card(key, name, en, kind, color)
        c.update(extra)
        cards.append(c)
    crash = '跃起冲击，对正对及左右相邻的敌人各造成2点伤害。每个实际受伤的英雄提供2点护盾，小兵提供1点护盾；护盾吸收伤害，本回合有效。'
    shadow = '进入暗影之境，无法被攻击。下次攻击额外造成1点伤害，期间每使用一张与自身英雄颜色相同的卡牌再增加1点，额外伤害最多3点；攻击后结束。'
    add('pangolier', '石鳞剑士', 'Pangolier', 'Hero', 'Red', attack=4, health=9,
        signature='pangolier_lucky_shot', text=crash,
        aliases='滚滚', abilities=[dict(name='甲盾冲击', en='Shield Crash', text=crash, cooldown=1)])
    add('pangolier_lucky_shot', '幸运一击', 'Lucky Shot', 'Spell', 'Red', mana=2,
        signatureOf='pangolier', text='对一个敌人造成2点伤害，有50%概率使其缴械至本回合结束。')
    add('pangolier_gyroshell', '地雷滚滚', 'Rolling Thunder', 'Spell', 'Red', mana=5,
        requiredHero='pangolier', text='需要本路可行动且未被缠绕的石鳞剑士。选择本路己方空位，卷成球沿随机曲线滚动，对沿途其他单位每次造成1点伤害，每个单位最多受伤2次；受伤单位左右有空位时随机移动一格，终点保留给石鳞剑士。')
    add('dark_willow', '邪影芳灵', 'Dark Willow', 'Hero', 'Black', attack=3, health=6,
        signature='dark_willow_bramble_maze', aliases='花仙子 小仙女', text=shadow,
        abilities=[dict(name='暗影之境', en='Shadow Realm', text=shadow, cooldown=2)])
    add('dark_willow_bramble_maze', '荆棘迷宫', 'Bramble Maze', 'Spell', 'Black', mana=3,
        signatureOf='dark_willow', text='用0攻击、1生命的荆棘填满本路现有己方空位。荆棘在下回合开始时消失；被攻击时使攻击者受到1点透甲伤害并缠绕至本回合结束，无法移动、使用闪烁匕首或回城。')
    add('dark_willow_terrorize', '恐吓', 'Terrorize', 'Spell', 'Black', mana=5,
        requiredHero='dark_willow', text='选择本路己方位置释放杰克斯；下次使用技能牌结算后触发并消失（召唤本身不计入）。对正对敌人造成2点伤害并缴械；若召唤处有荆棘，改为3点伤害并恐惧翻牌至本回合结束。翻牌单位无法选中、施法、攻击或被攻击；正对英雄改为对塔造成一半伤害。')
    add('dark_willow_bramble', '荆棘', 'Bramble', 'Creep', 'Black', health=1, token=True,
        art=ART+'dark_willow_bramble_maze.png', text='本回合存在。被攻击时对攻击者造成1点透甲伤害并缠绕一回合。')
    strike = '被动：齐天大圣每次攻击获得1点能量。主动：消耗3点能量，对一个单位造成4点伤害；此后召唤的猴子猴孙永久+1攻击，可叠加。'
    soldier_text = '猴子猴孙衍生生物。不会攻击建筑；每次攻击记录出击次数；出击两次后立即消散，不触发阵亡效果，也不提供赏金。'
    add('monkey_king', '齐天大圣', 'Monkey King', 'Hero', 'Green', attack=4, health=8,
        signature='monkey_king_command', aliases='孙悟空 大圣 mk',
        text=strike, textEn='Passive: gains 1 energy each time he attacks. Active: spend 3 energy to deal 4 damage to a unit; all Monkey Soldiers summoned afterwards gain +1 attack permanently (stacks).',
        abilities=[dict(key='monkey_king', name='棒击蓄势', en='Primed Strike', text=strike,
                        textEn='Passive: gains 1 energy each time he attacks. Active: spend 3 energy to deal 4 damage to a unit; all Monkey Soldiers summoned afterwards gain +1 attack permanently (stacks).', cooldown=0)])
    add('monkey_king_command', '猴子猴孙', "Wukong's Command", 'Spell', 'Green', mana=5,
        signatureOf='monkey_king', requiredHero='monkey_king',
        art=ART+'monkey_king_wukongs_command.png',
        text='需要本路可行动的齐天大圣。以猴子猴孙填满本路己方空位；猴子猴孙不会攻击建筑，出击两次后消散，不触发阵亡效果，也不提供赏金。',
        textEn='Requires an enabled Monkey King in this lane. Fill every empty friendly slot here with Monkey Soldiers; they never attack buildings, vanish after attacking twice, and grant no bounty or death triggers.')
    add('tree_dance', '就地腾挪', 'Nimble Shift', 'Spell', 'Green', mana=3,
        art=ART+'monkey_king_tree_dance.png', aliases='丛林一跃 树舞 tree dance',
        text='选择本路一名己方英雄，将其移至本路一个己方空位，并在其原位置召唤一个1攻击、1生命的猴子猴孙。',
        textEn='Choose an allied hero in this lane, move it to an empty friendly slot here, and summon a 1/1 Monkey Soldier where it stood.')
    add('monkey_soldier', '猴子猴孙', 'Monkey Soldier', 'Creep', 'Green', attack=1, health=1,
        token=True, art=ART+'monkey_king_wukongs_command.png',
        text=soldier_text,
        textEn='Summoned Monkey Soldier. It never attacks buildings; each attack is counted and after attacking twice it vanishes immediately, without bounty or death triggers.')
    blast = '选择一个单位，造成等同于炸弹人当前生命值一半（向上取整）的透甲伤害；炸弹人受到同等数值的伤害，但生命最低维持1点。'
    add('techies', '炸弹人', 'Techies', 'Hero', 'Red', attack=2, health=8,
        signature='proximity_mines', aliases='炸弹 工程师 地精 techies', text=blast,
        textEn="Choose a unit: deal piercing damage equal to half of Techies' current health (rounded up). Techies takes the same amount of damage but always keeps at least 1 health.",
        abilities=[dict(key='techies', name='爆破起飞', en='Blast Off', text=blast,
                        textEn="Deal piercing damage to a unit equal to half of Techies' current health (rounded up); Techies takes the same amount but keeps at least 1 health.", cooldown=2)])
    add('proximity_mines', '感应地雷', 'Proximity Mines', 'Spell', 'Red', mana=4,
        signatureOf='techies',
        art=ART+'techies_proximity_mines.png',
        text='在本路一名友方单位下方埋设感应地雷，敌方不可见；每个单位至多埋设一颗。该单位被敌方卡牌或技能选中、该单位死亡，或被活性电击命中时自动引爆：对邻近的敌方单位各造成8点伤害。友方施法和普通攻击命中不会直接引爆，不能手动引爆。',
        textEn='Plant a Proximity Mine beneath an allied unit in this lane, hidden from the enemy (one mine per unit). It automatically detonates when that unit is targeted by an enemy card or ability, dies, or is struck by Reactive Tazer, dealing 8 damage to each adjacent enemy unit. Friendly spells and ordinary attack hits do not directly trigger it, and it cannot be detonated manually.')
    add('reactive_tazer', '活性电击', 'Reactive Tazer', 'Spell', 'Red', mana=2,
        art=ART+'techies_reactive_tazer.png',
        text='随机缴械本路一个友方单位，并随机缴械至多两个敌方单位，持续一回合。若被缴械的友方单位携有感应地雷，则引爆该地雷。',
        textEn='Disarm a random allied unit and up to two random enemy units in this lane for one round. If the disarmed ally carries a Proximity Mine, it detonates.')
    cookie = '对本路一名友方单位喂食饼干：对其造成2点透甲伤害，使其向前猛冲一格，并晕眩其正对的敌方单位至本回合结束。被喂食的单位获得饼干标记，持续到回合结束。'
    shredder = '快速射击：对正对的1个敌方单位快速攻击3次，每次造成1点透甲伤害（无视护甲）。第5回合起升级：改为对正对的至多3个相邻敌方单位各快速攻击3次。'
    kisses = '莫蒂默喷吐熔岩：只能吐向相邻的另一条分路，吐两次，每次随机选择该路一个目标，对其及其友方近邻造成4点伤害。若本分路有携带饼干标记的单位，则随机将其中一个吐向该路随机位置。需要本路一名可行动的红色英雄。'
    add('snapfire', '电炎绝手', 'Snapfire', 'Hero', 'Red', attack=3, health=7,
        signature='snapfire_cookie', aliases='老太婆 老奶奶 饼干 火婆 snapfire',
        text=shredder,
        textEn='Lil\' Shredder: rapidly strike the opposing unit 3 times, each hit dealing 1 piercing damage that ignores armor. From round 5 it upgrades to hit up to 3 opposing neighbors.',
        abilities=[dict(key='snapfire', name='快速攻击', en="Lil' Shredder", text=shredder,
                        textEn='Rapidly attack the opposing unit 3 times for 1 piercing damage each, ignoring armor. From round 5 it hits up to 3 opposing neighbors.', cooldown=2)])
    add('snapfire_cookie', '炎灼饼干', 'Firesnap Cookie', 'Spell', 'Red', mana=2,
        signatureOf='snapfire',
        art=ART+'snapfire_firesnap_cookie.png',
        text=cookie,
        textEn='Feed a cookie to an allied unit in this lane: deal 2 piercing damage to it, hop it one slot forward, and stun the enemy unit it faces until end of round. The fed unit gains a Cookie marker that lasts until end of round.')
    add('mortimer_kisses', '莫蒂默之吻', 'Mortimer Kisses', 'Spell', 'Red', mana=6,
        art=ART+'snapfire_mortimer_kisses.png',
        text=kisses,
        textEn='Mortimer spits lava: it can only target an adjacent lane, spitting twice, each time choosing a random target there and dealing 4 damage to it and its allied neighbors. If this lane has a unit with a Cookie marker, one random marked unit is tossed to a random position in that lane. Requires a ready red hero in this lane.')
    lick = '驱散本路所有友方单位的负面状态（沉默、缴械、眩晕、恐惧翻牌、缠绕、中毒、减攻减甲等），每净化1个单位朗戈回复1点生命，并把友方单位拉向靠近朗戈的空位。每次使用青蛙能量+1（上限5点）。'
    lick_en = 'Purge every allied unit in this lane of negative effects (silence, disarm, stun, fear-flip, root, poison, negative attack/armor). Heal Largo 1 per unit cleansed, then pull allies toward the empty slots beside him. Grants +1 Frog Energy per use (cap 5).'
    add('largo', '朗戈', 'Largo', 'Hero', 'Red', attack=2, health=9,
        signature='frog_toss', aliases='青蛙 蛤蟆 蛙哥 舔一下 吸一下 largo',
        text=lick, textEn=lick_en,
        abilities=[dict(key='largo', name='动人之舐', en='Catchy Lick', text=lick, textEn=lick_en, cooldown=2)])
    add('frog_toss', '蛙力千钧', 'Frogstomp', 'Spell', 'Red', mana=3,
        signatureOf='largo',
        art=ART+'largo_frogstomp.png',
        text='把青蛙丢到对面：在本路敌方单位之间来回弹跳，基础弹跳2次，每次造成1点伤害。每点已积累的青蛙能量增加1次弹跳；使用后消耗全部青蛙能量（能量上限5点）。',
        textEn='Toss a frog across: it ricochets between enemy units in this lane, dealing 1 damage per bounce — 2 bounces base, plus 1 per stored Frog Energy. Spends all Frog Energy on use (energy caps at 5).')
    add('amphibian_rhapsody', '两栖狂想曲', 'Amphibian Rhapsody', 'Spell', 'Red', mana=5,
        art=ART+'largo_amphibian_rhapsody.png', aliases='琴瑟和鸣 朗戈大招 和鸣 狂想曲',
        text='需要本路有可行动的红色英雄。本回合内你之后打出的每张非物品卡牌触发共鸣：本路友方回复1点生命、敌方受到1点伤害、友方本回合+1攻击；若该卡牌指向朗戈本体，回复与伤害改为2点。生效期间敌方小兵阵亡使青蛙能量+1，敌方英雄阵亡使青蛙能量+2。',
        textEn='Requires a ready Red hero in this lane. For the rest of the round, each non-item card you play resonates: allies in this lane heal 1, enemies take 1 damage, allies gain +1 attack this round; a card aimed at Largo himself doubles the heal and damage to 2. While it plays, each enemy creep death grants +1 Frog Energy and each enemy hero death +2.')
    barker = '被动 · 黑色嘉年华叫卖：本路有敌方英雄阵亡时，随机获得一张价值不超过3金币的物品卡入手牌。'
    add('ringmaster', '百戏大王', 'Ringmaster', 'Hero', 'Blue', attack=2, health=7,
        signature='wheel_of_wonder', aliases='马戏团长 环master ringmaster',
        text=barker,
        textEn='Passive · Dark Carnival Barker: when an enemy hero dies in this lane, add a random item card worth 3 gold or less to your hand.')
    add('escape_act', '逃生技', 'Escape Act', 'Spell', 'Blue', mana=3,
        art=ART+'ringmaster_escape_act.png',
        text='将本路一名己方单位装进奇迹魔箱：该单位翻面至本回合结束，无法被选中、攻击、施法或移动。装箱期间，与其对位的敌人对建筑的伤害减半；每当敌方对该路我方建筑造成伤害，该单位回复该伤害一半（向上取整）的生命值。',
        textEn='Pack an allied unit in this lane into the wonder box: it flips face down until end of round and cannot be targeted, attack, cast or move. While boxed, opposing attackers deal half damage to buildings; whenever the enemy damages your tower in that lane, the boxed unit heals for half that damage (rounded up).')
    add('tame_the_beasts', '驯兽术', 'Tame the Beasts', 'Spell', 'Blue', mana=2,
        art=ART+'ringmaster_tame_the_beasts.png',
        text='对本路一个敌方单位造成1点伤害并施加皮鞭标记。接下来的两个回合中，你每施放一张法术牌，结算后对该单位及其左右相邻单位各造成1点伤害。',
        textEn='Deal 1 damage to an enemy unit in this lane and mark it with the whip. For the next two rounds, whenever you cast a spell, deal 1 damage to that unit and its adjacent units after the spell resolves.')
    add('wheel_of_wonder', '奇观轮', 'Wheel of Wonder', 'Spell', 'Blue', mana=6,
        signatureOf='ringmaster',
        art=ART+'ringmaster_wheel_of_wonder.png',
        text='向本路一名敌方英雄掷出奇观轮：该路所有敌方英雄聚集到目标的相邻位置（被占据时与占据者交换位置），对目标及其相邻单位各造成1点透甲伤害。下个回合开始时，该路所有敌方单位被击退一回合：可以施法但不能攻击，被其所属方的卡牌或技能选中后提前恢复（加血、装备、技能等均可），回合结束自动恢复。再下个回合开始时，对目标及其相邻单位各造成3点透甲伤害，奇观轮爆炸消失。',
        textEn='Roll the Wheel of Wonder at an enemy hero in this lane: all enemy heroes here gather adjacent to it (swapping with occupants), taking 1 piercing damage with its neighbors. At the start of next round, every enemy unit in the lane is knocked back for a round: it may cast but cannot attack, recovering early when its own side targets it with a card or ability (healing, equipment, skills all count), or at round end. At the start of the round after, the wheel explodes for 3 piercing damage to the target and its neighbors, then vanishes.')
    madness = '被动 · 疯狂之渊：贝格至友的攻击命中敌方英雄时施加1点疯狂（护甲无法阻挡心智）；你的法术牌对本路敌方英雄造成伤害时也施加1点疯狂。英雄累积3点疯狂立即发狂：对最近的友方单位造成一半攻击（向上取整）的伤害，无友军则改为自残，随后疯狂清零且本回合免疫。每回合开始时所有疯狂值减少1点。'
    add('bex_and_bogg', '贝格至友', 'Bex & Bogg', 'Hero', 'Black', attack=1, health=7,
        signature='the_howling_mass', aliases='小贝 波格 舒格斯 挚友 至友 bex bogg',
        text=madness,
        textEn="Passive · Mouth of Madness: Bex & Bogg's attacks that hit an enemy hero apply 1 Madness (armor cannot shield the mind); enemy heroes in this lane that take damage from your spells also gain 1 Madness. A hero at 3 Madness immediately goes Mad — it deals half its attack (rounded up) as damage to its nearest allied unit, or to itself if alone, then resets to 0 and becomes immune for the round. All Madness decays by 1 at the start of each round.")
    add('shriek_of_shuggoth', '舒格斯尖啸', 'Shriek of Shuggoth', 'Spell', 'Black', mana=3,
        art=ART+'bex_shriek_of_shuggoth.png', aliases='尖啸 舒格斯 shriek',
        text='波格·舒格斯向锥形区域尖啸：对本路一个敌方单位造成2点透甲伤害，其相邻单位受到1点透甲伤害；受到伤害的英雄+1疯狂。',
        textEn='Bogg Shuggoth screams in a cone: deal 2 piercing damage to an enemy unit in this lane and 1 piercing damage to its neighbors; heroes damaged this way gain 1 Madness.')
    add('eldritch_grasp', '邪异之握', 'Eldritch Grasp', 'Spell', 'Black', mana=2,
        art=ART+'bex_eldritch_grasp.png', aliases='触手 邪异 之握 grasp',
        text='小贝在一名本路己方单位周围召唤触须：相邻的敌方单位被缠绕一回合，其中的英雄+1疯狂。下个回合开始时，仍与其相邻的敌方单位受到2点伤害，其中的英雄再+1疯狂。',
        textEn='Bex manifests tentacles around an allied unit in this lane: adjacent enemy units are rooted for a round and enemy heroes among them gain 1 Madness. At the start of the next round, enemies still adjacent take 2 damage and their heroes gain 1 more Madness.')
    add('cosmic_horror', '寰宇魔物', 'Cosmic Horror', 'Creep', 'Black', mana=2, attack=1, health=3,
        art=ART+'bex_cosmic_horror.png', aliases='魔物 寰宇 horror',
        text='寰宇魔物的攻击命中敌方英雄时，+1疯狂。',
        textEn="The Cosmic Horror's attacks that hit an enemy hero apply 1 Madness.")
    add('the_howling_mass', '神嚎之沌', 'The Howling Mass', 'Spell', 'Black', mana=6,
        signatureOf='bex_and_bogg',
        art=ART+'bex_the_howling_mass.png', aliases='大招 吞噬 滚球 鲸吞 howling mass',
        text='选择本路一端滚入吞噬魔球，横穿整条兵路：沿途对每个敌方单位造成2点透甲伤害，命中的每位英雄+1疯狂。滚动期间每吞灭一个敌方小兵，后续英雄额外+1疯狂；每吞灭一个敌方英雄，后续英雄额外+2疯狂。',
        textEn='Send the devouring mass rolling in from one end of this lane, crossing the whole lane: each enemy unit along the way takes 2 piercing damage and each hero hit gains 1 Madness. Every enemy creep devoured during the roll adds +1 Madness to later heroes; every enemy hero devoured adds +2.')
    from localize_cards import localize_cards
    return localize_cards(cards)

if __name__ == '__main__':
    cards = json.loads((ROOT/'dist/cards.json').read_text(encoding='utf8'))
    cards = [c for c in cards if c.get('expansion') != 'dota2'] + expansion_cards()
    (ROOT/'dist/cards.json').write_text(json.dumps(cards, ensure_ascii=False, indent=2), encoding='utf8')
    (ROOT/'dist/data.js').write_text('/* Classic cards and explicitly custom Dota 2 expansion. */\nwindow.ARTIFACT_CARDS = '+json.dumps(cards, ensure_ascii=False, separators=(',', ':'))+';\n', encoding='utf8')
    print('Cards:', len(cards), 'Heroes:', sum(c['type']=='Hero' for c in cards))
