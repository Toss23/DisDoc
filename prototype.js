// ===== Данные =====
const WEAPONS = {
  sword: { name: 'Меч', emoji: '⚔️', attackCost: 3, manaRegen: 0, damage: 10, attackSpeed: 1.0, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Обычная атака', emoji: '⚔️', manaCost: 3, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'slash', name: 'Раскол', emoji: '💥', manaCost: 15, cooldown: 3.5, multiplier: 3 },
      { id: 'counter', name: 'Контрудар', emoji: '🛡️', manaCost: 10, cooldown: 5, multiplier: 2 },
    ] },
  spear: { name: 'Копьё', emoji: '🗡️', attackCost: 5, manaRegen: 0, damage: 14, attackSpeed: 0.9, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Укол', emoji: '🗡️', manaCost: 5, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'pierce', name: 'Пронзание', emoji: '⚡', manaCost: 18, cooldown: 3.5, multiplier: 3.5 },
    ] },
  bow: { name: 'Лук', emoji: '🏹', attackCost: 2, manaRegen: 0, damage: 6, attackSpeed: 1.5, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Выстрел', emoji: '🏹', manaCost: 2, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'volley', name: 'Залп', emoji: '🎯', manaCost: 12, cooldown: 3, multiplier: 2.5 },
    ] },
  staff: { name: 'Посох', emoji: '🔮', attackCost: 10, manaRegen: 12, damage: 20, attackSpeed: 0.7, maxMana: 150,
    skills: [
      { id: 'basic', name: 'Маг. удар', emoji: '✨', manaCost: 10, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'fireball', name: 'Огн. шар', emoji: '🔥', manaCost: 25, cooldown: 4, multiplier: 3.5 },
      { id: 'frost', name: 'Лёд', emoji: '❄️', manaCost: 18, cooldown: 3, multiplier: 2.5 },
    ] },
};

// ===== Дерево (50 узлов, PoE-style radial) =====
const CX = 850, CY = 850;
const TREE = [
  { id: 'start', name: 'Начало', emoji: '🌟', desc: 'Точка входа', branch: 'center', angle: 0, radius: 0, effect: {}, maxRank: 1, requires: [] },

  { id: 'c1', name: 'Удар', emoji: '⚔️', desc: '+5 урона', branch: 'center', angle: 10, radius: 120, effect: { flatDamage: 5 }, maxRank: 1, requires: ['start'] },
  { id: 'c2', name: 'Точность', emoji: '🎯', desc: '+5% крит шанс', branch: 'center', angle: 10, radius: 220, effect: { critChance: 0.05 }, maxRank: 1, requires: ['c1'] },
  { id: 'c3', name: 'Жестокость', emoji: '💥', desc: '+20% крит урон', branch: 'center', angle: 10, radius: 320, effect: { critDamage: 0.2 }, maxRank: 1, requires: ['c2'] },
  { id: 'c4', name: 'Мастерство', emoji: '⚔️', desc: '+10 урона', branch: 'center', angle: 10, radius: 440, effect: { flatDamage: 10 }, maxRank: 1, requires: ['c3'] },
  { id: 'c5', name: 'Восстановление', emoji: '❤️‍🩹', desc: '+1 HP/с', branch: 'center', angle: 150, radius: 120, effect: { hpRegen: 1 }, maxRank: 1, requires: ['start'] },
  { id: 'c6', name: 'Стойкость', emoji: '❤️', desc: '+50 HP', branch: 'center', angle: 150, radius: 220, effect: { flatMaxHp: 50 }, maxRank: 1, requires: ['c5'] },
  { id: 'c11', name: 'Стойкость II', emoji: '❤️', desc: '+50 HP', branch: 'center', angle: 150, radius: 320, effect: { flatMaxHp: 50 }, maxRank: 1, requires: ['c6'] },
  { id: 'c7', name: 'Источник', emoji: '💧', desc: '+25 макс. маны', branch: 'center', angle: 270, radius: 120, effect: { maxMana: 25 }, maxRank: 1, requires: ['start'] },
  { id: 'c8', name: 'Поток', emoji: '💧', desc: '+1 мана/с', branch: 'center', angle: 270, radius: 220, effect: { manaRegen: 1 }, maxRank: 1, requires: ['c7'] },
  { id: 'c9', name: 'Вампиризм', emoji: '🩸', desc: '+2% вампиризм', branch: 'center', angle: 270, radius: 320, effect: { hpLeech: 0.02 }, maxRank: 1, requires: ['c8'] },
  { id: 'c10', name: 'Живучесть', emoji: '❤️‍🩹', desc: '+1 HP/с', branch: 'center', angle: 270, radius: 440, effect: { hpRegen: 1 }, maxRank: 1, requires: ['c9'] },

  { id: 'w_entry', name: 'Сила', emoji: '💪', desc: '+5 СИЛ', branch: 'warrior', angle: 210, radius: 120, effect: { str: 5 }, maxRank: 1, requires: ['start'] },
  { id: 'w_s1', name: 'Мощь I', emoji: '⚔️', desc: '+6 урона', branch: 'warrior', angle: 180, radius: 220, effect: { flatDamage: 6 }, maxRank: 1, requires: ['w_entry'] },
  { id: 'w_s2', name: 'Крепость', emoji: '❤️', desc: '+60 HP', branch: 'warrior', angle: 210, radius: 220, effect: { flatMaxHp: 60 }, maxRank: 1, requires: ['w_entry'] },
  { id: 'w_s3', name: 'Мощь II', emoji: '⚔️', desc: '+6 урона', branch: 'warrior', angle: 240, radius: 220, effect: { flatDamage: 6 }, maxRank: 1, requires: ['w_entry'] },
  { id: 'w_n1', name: 'Берсерк', emoji: '🔥', desc: 'Урон +15%', branch: 'warrior', angle: 210, radius: 320, effect: { dmgMult: 0.15 }, maxRank: 1, requires: ['w_s2'] },
  { id: 'w_s4', name: 'Крит I', emoji: '💥', desc: '+6% крит шанс', branch: 'warrior', angle: 190, radius: 440, effect: { critChance: 0.06 }, maxRank: 1, requires: ['w_n1'] },
  { id: 'w_s5', name: 'Стойкость', emoji: '🛡️', desc: '+90 HP', branch: 'warrior', angle: 210, radius: 440, effect: { flatMaxHp: 90 }, maxRank: 1, requires: ['w_n1'] },
  { id: 'w_s6', name: 'Сила II', emoji: '💪', desc: '+6 СИЛ', branch: 'warrior', angle: 230, radius: 440, effect: { str: 6 }, maxRank: 1, requires: ['w_n1'] },
  { id: 'w_s7', name: 'Крит II', emoji: '💥', desc: '+30% крит урон', branch: 'warrior', angle: 190, radius: 710, effect: { critDamage: 0.3 }, maxRank: 1, requires: ['w_s4'] },
  { id: 'w_s8', name: 'Мощь III', emoji: '⚔️', desc: '+10 урона', branch: 'warrior', angle: 210, radius: 710, effect: { flatDamage: 10 }, maxRank: 1, requires: ['w_s7'] },
  { id: 'w_s9', name: 'HP III', emoji: '❤️', desc: '+100 HP', branch: 'warrior', angle: 230, radius: 710, effect: { flatMaxHp: 100 }, maxRank: 1, requires: ['w_side_s'] },
  { id: 'w_side_s', name: 'Неутомимость', emoji: '🏋️', desc: '+45 HP', branch: 'warrior', angle: 250, radius: 710, effect: { flatMaxHp: 45 }, maxRank: 1, requires: ['w_s6'] },
  
  { id: 'r_entry', name: 'Ловкость', emoji: '🏃', desc: '+5 ЛОВ', branch: 'rogue', angle: 330, radius: 120, effect: { agi: 5 }, maxRank: 1, requires: ['start'] },
  { id: 'r_s1', name: 'Скорость I', emoji: '⚡', desc: '+15% скорость', branch: 'rogue', angle: 290, radius: 220, effect: { attackSpeed: 0.15 }, maxRank: 1, requires: ['r_entry'] },
  { id: 'r_s2', name: 'Точность', emoji: '🎯', desc: '+6% крит шанс', branch: 'rogue', angle: 330, radius: 220, effect: { critChance: 0.06 }, maxRank: 1, requires: ['r_entry'] },
  { id: 'r_s3', name: 'Урон I', emoji: '⚔️', desc: '+6 урона', branch: 'rogue', angle: 350, radius: 220, effect: { flatDamage: 6 }, maxRank: 1, requires: ['r_entry'] },
  { id: 'r_s4', name: 'Крит I', emoji: '💥', desc: '+30% крит урон', branch: 'rogue', angle: 310, radius: 440, effect: { critDamage: 0.3 }, maxRank: 1, requires: ['r_s1'] },
  { id: 'r_s5', name: 'Ловкость II', emoji: '🏃', desc: '+6 ЛОВ', branch: 'rogue', angle: 330, radius: 440, effect: { agi: 6 }, maxRank: 1, requires: ['r_s2'] },
  { id: 'r_s6', name: 'Скорость II', emoji: '⚡', desc: '+15% скорость', branch: 'rogue', angle: 350, radius: 440, effect: { attackSpeed: 0.15 }, maxRank: 1, requires: ['r_s2'] },
  { id: 'r_s7', name: 'Урон II', emoji: '⚔️', desc: '+10 урона', branch: 'rogue', angle: 310, radius: 710, effect: { flatDamage: 10 }, maxRank: 1, requires: ['r_s5'] },
  { id: 'r_s8', name: 'Мастерство', emoji: '🎯', desc: '+30% крит урон', branch: 'rogue', angle: 330, radius: 710, effect: { critDamage: 0.3 }, maxRank: 1, requires: ['r_s5'] },
  { id: 'r_s9', name: 'Ловкость III', emoji: '🏃', desc: '+6 ЛОВ', branch: 'rogue', angle: 350, radius: 710, effect: { agi: 6 }, maxRank: 1, requires: ['r_s5'] },
  
  { id: 'm_entry', name: 'Интеллект', emoji: '🧠', desc: '+5 ИНТ', branch: 'mage', angle: 90, radius: 120, effect: { int: 5 }, maxRank: 1, requires: ['start'] },
  { id: 'm_s1', name: 'Мана I', emoji: '💧', desc: '+3 мана/с', branch: 'mage', angle: 60, radius: 220, effect: { manaRegen: 3 }, maxRank: 1, requires: ['m_entry'] },
  { id: 'm_s2', name: 'Урон I', emoji: '⚔️', desc: '+6 урона', branch: 'mage', angle: 90, radius: 220, effect: { flatDamage: 6 }, maxRank: 1, requires: ['m_entry'] },
  { id: 'm_s3', name: 'Крит урон', emoji: '💥', desc: '+30% крит урон', branch: 'mage', angle: 120, radius: 220, effect: { critDamage: 0.3 }, maxRank: 1, requires: ['m_entry'] },
  { id: 'm_s4', name: 'Мана II', emoji: '💧', desc: '+4 мана/с', branch: 'mage', angle: 70, radius: 440, effect: { manaRegen: 4 }, maxRank: 1, requires: ['m_s1'] },
  { id: 'm_s5', name: 'Интеллект II', emoji: '🧠', desc: '+6 ИНТ', branch: 'mage', angle: 90, radius: 440, effect: { int: 6 }, maxRank: 1, requires: ['m_s2'] },
  { id: 'm_s6', name: 'Урон II', emoji: '⚔️', desc: '+10 урона', branch: 'mage', angle: 110, radius: 440, effect: { flatDamage: 10 }, maxRank: 1, requires: ['m_s2'] },
  { id: 'm_s7', name: 'Мана III', emoji: '💧', desc: '+6 мана/с', branch: 'mage', angle: 70, radius: 710, effect: { manaRegen: 6 }, maxRank: 1, requires: ['m_s4'] },
  { id: 'm_s8', name: 'Стоимость маны', emoji: '🔽', desc: '−25% стоимость атаки', branch: 'mage', angle: 90, radius: 710, effect: { attackCostReducePct: 0.25 }, maxRank: 1, requires: ['m_s5'] },
  { id: 'm_s9', name: 'Мудрость', emoji: '📖', desc: '+6 ИНТ', branch: 'mage', angle: 110, radius: 710, effect: { int: 6 }, maxRank: 1, requires: ['m_s5'] },
  { id: 'm_side_s', name: 'Медитация', emoji: '🧘', desc: '+6 мана/с', branch: 'mage', angle: 130, radius: 710, effect: { manaRegen: 6 }, maxRank: 1, requires: ['m_s9'] },

  // Воин — доп. ветка
  { id: 'w_e1', name: 'Живучесть', emoji: '❤️‍🩹', desc: '+1.5 HP/с', branch: 'warrior', angle: 250, radius: 320, effect: { hpRegen: 1.5 }, maxRank: 1, requires: ['w_s2'] },
  { id: 'w_e2', name: 'Вампиризм', emoji: '🩸', desc: '+3% вампиризм', branch: 'warrior', angle: 170, radius: 710, effect: { hpLeech: 0.03 }, maxRank: 1, requires: ['w_s4'] },
  { id: 'w_e3', name: 'Живучесть II', emoji: '❤️‍🩹', desc: '+2 HP/с', branch: 'warrior', angle: 250, radius: 710, effect: { hpRegen: 2 }, maxRank: 1, requires: ['w_side_s'] },
  { id: 'w_e4', name: 'Кровопийца', emoji: '🩸', desc: '+4% вампиризм', branch: 'warrior', angle: 230, radius: 620, effect: { hpLeech: 0.04 }, maxRank: 1, requires: ['w_e2'] },
  { id: 'w_e5', name: 'Ярость', emoji: '🔥', desc: 'Урон +20%', branch: 'warrior', angle: 210, radius: 800, effect: { dmgMult: 0.20 }, maxRank: 1, requires: ['w_s8'] },
  { id: 'w_e6', name: 'Титан', emoji: '🗿', desc: '+150 HP', branch: 'warrior', angle: 230, radius: 800, effect: { flatMaxHp: 150 }, maxRank: 1, requires: ['w_e4'] },
  { id: 'w_e7', name: 'Несокрушимость', emoji: '🛡️', desc: 'HP +10%', branch: 'warrior', angle: 190, radius: 800, effect: { hpMult: 0.10 }, maxRank: 1, requires: ['w_s7'] },
  { id: 'w_e8', name: 'Стойкость II', emoji: '🛡️', desc: '+120 HP', branch: 'warrior', angle: 250, radius: 800, effect: { flatMaxHp: 120 }, maxRank: 1, requires: ['w_e3'] },

  // Разбойник — доп. ветка
  { id: 'r_e1', name: 'Рефлексы', emoji: '⚡', desc: '+10% скорость', branch: 'rogue', angle: 290, radius: 320, effect: { attackSpeed: 0.10 }, maxRank: 1, requires: ['r_s1'] },
  { id: 'r_e2', name: 'Точность II', emoji: '🎯', desc: '+6% крит шанс', branch: 'rogue', angle: 350, radius: 710, effect: { critChance: 0.06 }, maxRank: 1, requires: ['r_s3'] },
  { id: 'r_e3', name: 'Ловкач', emoji: '🏃', desc: '+8 ЛОВ', branch: 'rogue', angle: 330, radius: 710, effect: { agi: 8 }, maxRank: 1, requires: ['r_s5'] },
  { id: 'r_e4', name: 'Кровопускание', emoji: '🩸', desc: '+3% вампиризм', branch: 'rogue', angle: 310, radius: 620, effect: { hpLeech: 0.03 }, maxRank: 1, requires: ['r_s4'] },
  { id: 'r_e5', name: 'Скорость III', emoji: '⚡', desc: '+20% скорость', branch: 'rogue', angle: 350, radius: 800, effect: { attackSpeed: 0.20 }, maxRank: 1, requires: ['r_s9'] },
  { id: 'r_e6', name: 'Крит III', emoji: '💥', desc: '+40% крит урон', branch: 'rogue', angle: 330, radius: 800, effect: { critDamage: 0.40 }, maxRank: 1, requires: ['r_s8'] },
  { id: 'r_e7', name: 'Тень', emoji: '🌑', desc: 'Скорость +15%', branch: 'rogue', angle: 310, radius: 800, effect: { speedMult: 0.15 }, maxRank: 1, requires: ['r_e4'] },
  { id: 'r_e8', name: 'Клинок', emoji: '🗡️', desc: '+12 урона', branch: 'rogue', angle: 350, radius: 620, effect: { flatDamage: 12 }, maxRank: 1, requires: ['r_e2'] },

  // Маг — доп. ветка
  { id: 'm_e1', name: 'Реген HP', emoji: '❤️‍🩹', desc: '+1 HP/с', branch: 'mage', angle: 130, radius: 320, effect: { hpRegen: 1 }, maxRank: 1, requires: ['m_s3'] },
  { id: 'm_e2', name: 'Мана IV', emoji: '💧', desc: '+5 мана/с', branch: 'mage', angle: 70, radius: 710, effect: { manaRegen: 5 }, maxRank: 1, requires: ['m_s4'] },
  { id: 'm_e3', name: 'Мудрец', emoji: '🧠', desc: '+8 ИНТ', branch: 'mage', angle: 110, radius: 710, effect: { int: 8 }, maxRank: 1, requires: ['m_s6'] },
  { id: 'm_e4', name: 'Жизненная сила', emoji: '❤️‍🩹', desc: '+2 HP/с', branch: 'mage', angle: 150, radius: 710, effect: { hpRegen: 2 }, maxRank: 1, requires: ['m_e1'] },
  { id: 'm_e5', name: 'Мана V', emoji: '💧', desc: '+8 мана/с', branch: 'mage', angle: 70, radius: 800, effect: { manaRegen: 8 }, maxRank: 1, requires: ['m_s7'] },
  { id: 'm_e6', name: 'Чародей', emoji: '✨', desc: 'Урон +20%', branch: 'mage', angle: 90, radius: 800, effect: { dmgMult: 0.20 }, maxRank: 1, requires: ['m_s8'] },
  { id: 'm_e7', name: 'Архимаг', emoji: '🔮', desc: '+10 ИНТ', branch: 'mage', angle: 110, radius: 800, effect: { int: 10 }, maxRank: 1, requires: ['m_e3'] },
  { id: 'm_e8', name: 'Пламя', emoji: '🔥', desc: '+2 HP/с', branch: 'mage', angle: 150, radius: 800, effect: { hpRegen: 2 }, maxRank: 1, requires: ['m_e4'] },
];

// ===== Редкости оружия =====
const RARITY_TIERS = {
  common:    { name: 'Обычный',     emoji: '⚪', color: '#b0b0b0', tier: 1, statCount: 1, mult: 1.0, weight: 60 },
  magic:     { name: 'Магический',  emoji: '🔵', color: '#4a8eff', tier: 2, statCount: 2, mult: 1.6, weight: 25 },
  mythic:    { name: 'Мифический',  emoji: '🟣', color: '#c084fc', tier: 3, statCount: 3, mult: 2.4, weight: 10 },
  legendary: { name: 'Легендарный', emoji: '🟡', color: '#ffd700', tier: 4, statCount: 4, mult: 3.5, weight: 4 },
  artifact:  { name: 'Артефакт',    emoji: '🔴', color: '#ff4d4d', tier: 5, statCount: 5, mult: 5.0, weight: 1 },
};

const WEAPON_STAT_POOL = {
  sword: ['damage', 'flatMaxHp', 'str', 'critChance', 'attackSpeed', 'hpLeech'],
  spear: ['damage', 'critChance', 'critDamage', 'agi', 'attackSpeed', 'hpLeech'],
  bow:   ['damage', 'attackSpeed', 'critChance', 'agi', 'critDamage', 'hpRegen'],
  staff: ['damage', 'manaRegen', 'critDamage', 'int', 'attackCostReducePct', 'hpRegen'],
};

const STAT_RANGES = {
  damage: [5, 20],
  critChance: [0.02, 0.06],
  critDamage: [0.10, 0.40],
  attackSpeed: [0.05, 0.20],
  manaRegen: [1, 4],
  attackCostReducePct: [0.03, 0.10],
  flatMaxHp: [20, 100],
  str: [1, 5],
  agi: [1, 5],
  int: [1, 5],
  hpRegen: [0.5, 3],
  hpLeech: [0.01, 0.05],
};

const TUNING = {
  clickBuffPerClick: 0.01, clickBuffMax: 0.20, clickBuffDecayPerHit: 0.02,
  xpBase: 100, xpExponent: 1.5,
  dummyHp: 1000000, dummyMaxLevel: 10,
  deathXpLoss30: 0.10, deathXpLoss50: 0.20,
  maxInventory: 20,
  maxLevel: 50,
};

// ===== Состояние =====
const state = {
  player: null, weapon: 'sword', equipped: null, skills: [], dummy: null, dummyLevel: 1,
  dead: false, meditating: false, meditationStartTime: 0, meditationEndTime: 0,
  attackTimer: 0, dummyAttackTimer: 0, lastTickTime: 0,
  inventory: [], gold: 0, nodeRanks: {},
  nextItemId: 1, maxUnlockedDummyLevel: 1,
  autosell: { enabled: false, rarity: 'common' },
  treeZoom: 1,
  treePanX: 0,
  treePanY: 0,
};

function newPlayer() {
  return {
    level: 1, xp: 0, xpNeeded: TUNING.xpBase,
    hp: 100, baseMaxHp: 100,
    mana: 50, baseMaxMana: 100,
    baseManaRegen: 0, manaPerClick: 5,
    baseDamage: 10, baseAttackSpeed: 1,
    baseCritChance: 0.05, baseCritDamage: 1.5,
    clickBuff: 0, str: 0, agi: 0, int: 0, statPoints: 0,
    bonuses: { flatDamage: 0, flatMaxHp: 0, critChance: 0, critDamage: 0, attackSpeed: 0, manaRegen: 0, maxMana: 0, attackCostReducePct: 0, dmgMult: 0, speedMult: 0, hpMult: 0, hpRegen: 0, hpLeech: 0 },
  };
}

function newDummy(level) {
  const hp = TUNING.dummyHp * Math.pow(2, level - 1);
  return { level, hp, maxHp: hp, damage: level === 1 ? 0 : (level - 1) * 3 };
}

function initWeapon(weaponId) {
  state.weapon = weaponId;
  const w = WEAPONS[weaponId];
  const p = state.player;
  p.baseManaRegen = w.manaRegen;
  p.baseDamage = w.damage;
  p.baseAttackSpeed = w.attackSpeed;
  p.baseMaxMana = w.maxMana;
  p.mana = Math.min(p.mana, getMaxMana());
  state.skills = w.skills.map(s => ({ ...s, enabled: true, cooldownRemaining: 0 }));
}

function resetGame() {
  state.player = newPlayer();
  state.dummyLevel = 1;
  state.dummy = newDummy(1);
  state.dead = false;
  state.meditating = false;
  state.attackTimer = 0;
  state.dummyAttackTimer = 0;
  state.gold = 0;
  state.inventory = [];
  state.equipped = null;
  state.nodeRanks = { start: 1 };
  state.nextItemId = 1;
  state.maxUnlockedDummyLevel = 1;
  initWeapon('sword');
  renderAll();
  saveState();
}

// ===== Предметы =====
function itemStats(item) {
  const mult = 1 + (item.level - 1) * 0.1;
  const out = {};
  for (const k in item.baseStats) out[k] = item.baseStats[k] * mult;
  return out;
}

function getItemStats() {
  if (!state.equipped) return {};
  const item = state.inventory.find(i => i.id === state.equipped);
  if (!item) return {};
  return itemStats(item);
}
function getItemStat(key) { return getItemStats()[key] || 0; }

function rollStat(statKey, mult) {
  const [min, max] = STAT_RANGES[statKey];
  return (min + Math.random() * (max - min)) * mult;
}

function createWeaponItem(weaponType, rarityKey) {
  const rarity = RARITY_TIERS[rarityKey];
  const pool = [...WEAPON_STAT_POOL[weaponType]];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const chosen = pool.slice(0, rarity.statCount);
  const stats = {};
  chosen.forEach(k => stats[k] = rollStat(k, rarity.mult));
  return { id: state.nextItemId++, type: weaponType, rarity: rarityKey, level: 1, baseStats: stats };
}

function upgradeCost(item) { return 50 * item.level * RARITY_TIERS[item.rarity].tier; }
function rerollCost(item) { return 30 * item.level * RARITY_TIERS[item.rarity].tier; }
function sellValue(item) { return 10 * item.level * RARITY_TIERS[item.rarity].tier; }

function equipItem(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  if (state.equipped === id) {
    state.equipped = null;
    log('⚙️ Снято', 'info');
  } else {
    state.equipped = id;
    if (state.weapon !== item.type) initWeapon(item.type);
    log(`⚙️ Экипировано: ${WEAPONS[item.type].name}`, 'info');
  }
  clampHp();
  renderAll();
}

function upgradeItem(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  const cost = upgradeCost(item);
  if (state.gold < cost) return;
  state.gold -= cost;
  item.level++;
  log(`⬆️ ${WEAPONS[item.type].name} → Ур.${item.level}`, 'level');
  renderInventory();
  renderSkills();
  updateUI();
}

function rerollItem(id) {
  const item = state.inventory.find(i => i.id === id);
  if (!item) return;
  const cost = rerollCost(item);
  if (state.gold < cost) return;
  state.gold -= cost;
  const pool = [...WEAPON_STAT_POOL[item.type]];
  const rarity = RARITY_TIERS[item.rarity];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const chosen = pool.slice(0, rarity.statCount);
  const newStats = {};
  chosen.forEach(k => newStats[k] = rollStat(k, rarity.mult));
  item.baseStats = newStats;
  log(`🎲 Перероллено: ${WEAPONS[item.type].name}`, 'skill');
  renderInventory();
  renderSkills();
  updateUI();
}

function sellItem(id) {
  const idx = state.inventory.findIndex(i => i.id === id);
  if (idx < 0) return;
  const item = state.inventory[idx];
  const gold = sellValue(item);
  state.gold += gold;
  if (state.equipped === id) { state.equipped = null; clampHp(); }
  state.inventory.splice(idx, 1);
  log(`💰 Продано: +${gold}💰`, 'loot');
  renderInventory();
  renderSkills();
  updateUI();
}

function clampHp() {
  const max = getMaxHp();
  if (state.player.hp > max) state.player.hp = max;
}

// ===== Статы =====
function getTotalStr() { return state.player.str + getItemStat('str'); }
function getTotalAgi() { return state.player.agi + getItemStat('agi'); }
function getTotalInt() { return state.player.int + getItemStat('int'); }

function getDamage() {
  const p = state.player;
  let bonus = p.bonuses.flatDamage + getItemStat('damage');
  if (state.weapon === 'sword' || state.weapon === 'spear') bonus += getTotalStr();
  if (state.weapon === 'spear' || state.weapon === 'bow') bonus += getTotalAgi();
  if (state.weapon === 'staff') bonus += getTotalInt();
  return (p.baseDamage + bonus) * (1 + p.bonuses.dmgMult);
}
function getAttackSpeed() {
  const p = state.player;
  const base = p.baseAttackSpeed + getTotalAgi() * 0.02 + p.bonuses.attackSpeed + getItemStat('attackSpeed');
  return base * (1 + p.bonuses.speedMult);
}
function getCritChance() { return state.player.baseCritChance + state.player.bonuses.critChance + getItemStat('critChance'); }
function getCritDamage() { return state.player.baseCritDamage + getTotalInt() * 0.02 + state.player.bonuses.critDamage + getItemStat('critDamage'); }
function getMaxHp() {
  const p = state.player;
  const base = p.baseMaxHp + getTotalStr() * 10 + p.bonuses.flatMaxHp + getItemStat('flatMaxHp');
  return Math.round(base * (1 + p.bonuses.hpMult));
}
function getMaxMana() { return state.player.baseMaxMana + state.player.bonuses.maxMana; }
function getManaRegen() { return state.player.baseManaRegen + state.player.bonuses.manaRegen + getItemStat('manaRegen'); }
function getHpRegen() { return state.player.bonuses.hpRegen + getItemStat('hpRegen'); }
function getHpLeech() { return state.player.bonuses.hpLeech + getItemStat('hpLeech'); }
function getSkillCost(skill) {
  if (skill.isBasic) {
    const reduce = Math.min(0.9, (state.player.bonuses.attackCostReducePct || 0) + getItemStat('attackCostReducePct'));
    return Math.max(1, Math.round(skill.manaCost * (1 - reduce)));
  }
  return skill.manaCost;
}

// ===== Тик =====
function tick(now) {
  const dt = state.lastTickTime ? (now - state.lastTickTime) / 1000 : 0;
  state.lastTickTime = now;
  if (!state._lastSave || now - state._lastSave > 2000) {
    state._lastSave = now;
    if (state.player) saveState();
  }

  if (state.meditating) {
    const total = state.meditationEndTime - state.meditationStartTime;
    const ratio = Math.min(1, (now - state.meditationStartTime) / total);
    state.player.hp = Math.round(getMaxHp() * ratio);
    if (now >= state.meditationEndTime) {
      state.meditating = false;
      state.dead = false;
      state.player.hp = getMaxHp();
      state.dummy = newDummy(state.dummyLevel);
      state.attackTimer = 0;
      state.dummyAttackTimer = 0;
      log('✨ Герой очнулся после медитации', 'info');
    }
    updateUI();
    requestAnimationFrame(tick);
    return;
  }

  if (state.dead) { requestAnimationFrame(tick); return; }

  const p = state.player;
  const d = state.dummy;
  p.mana = Math.min(getMaxMana(), p.mana + getManaRegen() * dt);
  const hpRegen = getHpRegen();
  if (hpRegen > 0) p.hp = Math.min(getMaxHp(), p.hp + hpRegen * dt);

  state.attackTimer -= dt;
  if (state.attackTimer <= 0) {
    state.attackTimer = 1 / getAttackSpeed();
    const basic = state.skills[0];
    if (basic) {
      const cost = getSkillCost(basic);
      if (p.mana >= cost) { p.mana -= cost; dealDamage(basic.multiplier, null); }
    }
  }

  for (let i = 1; i < state.skills.length; i++) {
    const s = state.skills[i];
    s.cooldownRemaining = Math.max(0, s.cooldownRemaining - dt);
    if (s.enabled && s.cooldownRemaining <= 0 && p.mana >= s.manaCost) {
      p.mana -= s.manaCost;
      s.cooldownRemaining = s.cooldown;
      dealDamage(s.multiplier, s);
    }
  }

  if (d.damage > 0 && d.hp > 0) {
    state.dummyAttackTimer -= dt;
    if (state.dummyAttackTimer <= 0) {
      state.dummyAttackTimer = 1;
      p.hp -= d.damage;
      log(`Манекен бьёт: -${d.damage} HP`, 'dmg-in');
      if (p.hp <= 0) { onDeath(); requestAnimationFrame(tick); return; }
    }
  }

  updateUI();
  requestAnimationFrame(tick);
}

// ===== Урон =====
function dealDamage(multiplier, skill) {
  const p = state.player, d = state.dummy;
  let dmg = getDamage() * multiplier * (1 + p.clickBuff);
  const isCrit = Math.random() < getCritChance();
  if (isCrit) dmg *= getCritDamage();
  d.hp = Math.max(0, d.hp - dmg);
  const leech = getHpLeech();
  if (leech > 0) p.hp = Math.min(getMaxHp(), p.hp + dmg * leech);
  p.clickBuff = Math.max(0, p.clickBuff - TUNING.clickBuffDecayPerHit);
  p.xp += dmg;
  state.gold += Math.round(dmg);
  showDamageNumber(dmg, isCrit);
  hitDummy();
  const prefix = skill ? `${skill.emoji} ${skill.name}` : '⚔️ Удар';
  log(`${prefix}: ${Math.round(dmg)}${isCrit ? ' КРИТ!' : ''}`, isCrit ? 'crit' : (skill ? 'skill' : 'hit'));
  rollLootByDamage(dmg);
  checkLevelUp();
  if (d.hp <= 0) {
    const oldLevel = d.level;
    if (oldLevel >= state.maxUnlockedDummyLevel && oldLevel < TUNING.dummyMaxLevel) {
      state.maxUnlockedDummyLevel = oldLevel + 1;
      log(`🔓 Открыт манекен ур. ${oldLevel + 1}`, 'level');
    }
    log(`💥 Манекен разрушен — новый ур. ${oldLevel}`, 'reward');
    state.dummy = newDummy(oldLevel);
  }
}

function checkLevelUp() {
  const p = state.player;
  let leveled = false;
  while (p.xp >= p.xpNeeded && p.level < TUNING.maxLevel) {
    p.xp -= p.xpNeeded;
    p.level++;
    p.statPoints++;
    p.xpNeeded = Math.floor(TUNING.xpBase * Math.pow(p.level, TUNING.xpExponent));
    p.baseMaxHp += 10;
    p.hp = getMaxHp();
    log(`⭐ Уровень ${p.level}! +1 очко`, 'level');
    leveled = true;
  }
  if (p.level >= TUNING.maxLevel) p.xp = Math.min(p.xp, p.xpNeeded);
  if (leveled) { renderTree(); renderSkills(); }
}

const DROP_THRESHOLDS = { common: 100, magic: 1000, mythic: 15000, legendary: 100000, artifact: 500000 };
const DROP_ORDER = ['artifact', 'legendary', 'mythic', 'magic', 'common'];

function rollLootByDamage(dmg) {
  let chosen = null;
  for (const rarity of DROP_ORDER) {
    const threshold = DROP_THRESHOLDS[rarity];
    const chance = Math.min(1, dmg / threshold);
    if (Math.random() < chance) { chosen = rarity; break; }
  }
  if (!chosen) return;

  const types = ['sword', 'spear', 'bow', 'staff'];
  const weaponType = types[Math.floor(Math.random() * types.length)];

  if (state.autosell.enabled) {
    const targetTier = RARITY_TIERS[state.autosell.rarity].tier;
    if (RARITY_TIERS[chosen].tier <= targetTier) {
      const goldGain = 10 * RARITY_TIERS[chosen].tier;
      state.gold += goldGain;
      log(`💰 Автопродажа: ${RARITY_TIERS[chosen].emoji} ${WEAPONS[weaponType].name} +${goldGain}💰`, 'loot');
      return;
    }
  }

  const item = createWeaponItem(weaponType, chosen);
  state.inventory.push(item);
  if (state.inventory.length > TUNING.maxInventory) {
    const idx = state.inventory.findIndex(i => i.id !== state.equipped);
    const removed = state.inventory.splice(idx >= 0 ? idx : 0, 1)[0];
    if (state.equipped === removed.id) { state.equipped = null; clampHp(); }
    if (removed) log(`⚠️ Инвентарь переполнен — убран предмет`, 'info');
  }
  log(`${RARITY_TIERS[chosen].emoji} Дроп: ${WEAPONS[weaponType].name} (${RARITY_TIERS[chosen].name})`, 'loot');
  renderInventory();
}

function onDeath() {
  const p = state.player;
  state.dead = true;
  let lossRatio = 0;
  if (p.level >= 50) lossRatio = TUNING.deathXpLoss50;
  else if (p.level >= 30) lossRatio = TUNING.deathXpLoss30;
  const xpLost = Math.floor(p.xpNeeded * lossRatio);
  p.xp = Math.max(0, p.xp - xpLost);
  p.hp = 0;
  const duration = 20 + 10 * p.level;
  state.meditating = true;
  state.meditationStartTime = performance.now();
  state.meditationEndTime = state.meditationStartTime + duration * 1000;
  log(`💀 Смерть! -${xpLost} XP. Медитация ${duration} сек`, 'death');
}

// ===== Действия =====
function clickAction() {
  if (state.dead || state.meditating) return;
  const p = state.player;
  p.mana = Math.min(getMaxMana(), p.mana + p.manaPerClick);
  p.clickBuff = Math.min(TUNING.clickBuffMax, p.clickBuff + TUNING.clickBuffPerClick);
  const btn = document.getElementById('clickBtn');
  btn.classList.add('active');
  setTimeout(() => btn.classList.remove('active'), 80);
  updateUI();
}

function manualCast(idx) {
  if (state.dead || state.meditating) return;
  const s = state.skills[idx];
  const p = state.player;
  const cost = getSkillCost(s);
  if (p.mana < cost) return;
  p.mana -= cost;
  if (s.cooldown > 0) s.cooldownRemaining = s.cooldown;
  dealDamage(s.multiplier, s);
}

function switchWeapon(weaponId) {
  if (state.weapon === weaponId) return;
  if (state.equipped) {
    const eq = state.inventory.find(i => i.id === state.equipped);
    if (eq && eq.type !== weaponId) {
      state.equipped = null;
      log('⚙️ Экипировка снята (смена типа)', 'info');
    }
  }
  initWeapon(weaponId);
  state.attackTimer = 0;
  clampHp();
  log(`Смена оружия: ${WEAPONS[weaponId].name}`, 'info');
  renderAll();
}

function switchDummy(delta) {
  const next = state.dummyLevel + delta;
  if (next < 1 || next > state.maxUnlockedDummyLevel) return;
  state.dummyLevel = next;
  state.dummy = newDummy(next);
  state.attackTimer = 0;
  state.dummyAttackTimer = 0;
  updateUI();
}

// ===== Дерево =====
function canRankUp(node) {
  const rank = state.nodeRanks[node.id] || 0;
  if (rank >= node.maxRank) return false;
  if (state.player.statPoints < 1) return false;
  return node.requires.every(reqId => {
    const parent = TREE.find(n => n.id === reqId);
    if (!parent) return true;
    return (state.nodeRanks[parent.id] || 0) >= parent.maxRank;
  });
}

function applyEffect(eff) {
  const p = state.player;
  if (eff.str) p.str += eff.str;
  if (eff.agi) p.agi += eff.agi;
  if (eff.int) p.int += eff.int;
  if (eff.flatDamage) p.bonuses.flatDamage += eff.flatDamage;
  if (eff.flatMaxHp) p.bonuses.flatMaxHp += eff.flatMaxHp;
  if (eff.critChance) p.bonuses.critChance += eff.critChance;
  if (eff.critDamage) p.bonuses.critDamage += eff.critDamage;
  if (eff.attackSpeed) p.bonuses.attackSpeed += eff.attackSpeed;
  if (eff.manaRegen) p.bonuses.manaRegen += eff.manaRegen;
  if (eff.maxMana) p.bonuses.maxMana += eff.maxMana;
  if (eff.attackCostReducePct) p.bonuses.attackCostReducePct += eff.attackCostReducePct;
  if (eff.hpRegen) p.bonuses.hpRegen += eff.hpRegen;
  if (eff.hpLeech) p.bonuses.hpLeech += eff.hpLeech;
  if (eff.dmgMult) p.bonuses.dmgMult += eff.dmgMult;
  if (eff.speedMult) p.bonuses.speedMult += eff.speedMult;
  if (eff.hpMult) p.bonuses.hpMult += eff.hpMult;
}

function rankUpNode(nodeId) {
  const node = TREE.find(n => n.id === nodeId);
  if (!node || !canRankUp(node)) return;
  state.player.statPoints--;
  state.nodeRanks[nodeId] = (state.nodeRanks[nodeId] || 0) + 1;
  applyEffect(node.effect || {});
  log(`🌟 ${node.name} → ${state.nodeRanks[nodeId]}/${node.maxRank}`, 'level');
  renderTree();
  renderSkills();
  updateUI();
}

// ===== Рендер =====
function renderAll() {
  renderWeaponList();
  renderSkills();
  renderInventory();
  renderTree();
  updateUI();
}

function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

function updateInventoryButtons() {
  document.querySelectorAll('.inv-item').forEach(el => {
    const id = parseInt(el.dataset.id);
    const item = state.inventory.find(i => i.id === id);
    if (!item) return;
    const upBtn = el.querySelector('[data-action="upgrade"]');
    const reBtn = el.querySelector('[data-action="reroll"]');
    if (upBtn) upBtn.disabled = state.gold < upgradeCost(item);
    if (reBtn) reBtn.disabled = state.gold < rerollCost(item);
  });
}

function updateUI() {
  const p = state.player, d = state.dummy;
  document.getElementById('level').textContent = p.level;
  document.getElementById('hpFill').style.width = Math.max(0, p.hp / getMaxHp() * 100) + '%';
  document.getElementById('hpText').textContent = `${Math.max(0, Math.round(p.hp))} / ${getMaxHp()}`;
  document.getElementById('manaFill').style.width = (p.mana / getMaxMana() * 100) + '%';
  document.getElementById('manaText').textContent = `${Math.round(p.mana)} / ${getMaxMana()}`;
  document.getElementById('xpFill').style.width = (p.xp / p.xpNeeded * 100) + '%';
  document.getElementById('xpText').textContent = `${fmt(p.xp)} / ${fmt(p.xpNeeded)}`;
  document.getElementById('damage').textContent = Math.round(getDamage());
  document.getElementById('attackSpeed').textContent = getAttackSpeed().toFixed(2);
  document.getElementById('critChance').textContent = Math.round(getCritChance() * 100) + '%';
  document.getElementById('critDamage').textContent = Math.round(getCritDamage() * 100) + '%';
  document.getElementById('manaRegen').textContent = fmtStat(getManaRegen());
  document.getElementById('manaPerClick').textContent = p.manaPerClick;
  document.getElementById('hpRegen').textContent = fmtStat(getHpRegen());
  document.getElementById('hpLeech').textContent = fmtStat(getHpLeech() * 100) + '%';
  document.getElementById('statStr').textContent = p.str;
  document.getElementById('statAgi').textContent = p.agi;
  document.getElementById('statInt').textContent = p.int;
  document.getElementById('clickBuff').textContent = '+' + Math.round(p.clickBuff * 100) + '%';
  document.getElementById('clickBuffFill').style.width = (p.clickBuff / TUNING.clickBuffMax * 100) + '%';
  document.getElementById('dummyLevel').textContent = d.level;
  document.getElementById('prevDummy').disabled = state.dummyLevel <= 1;
  document.getElementById('nextDummy').disabled = state.dummyLevel >= state.maxUnlockedDummyLevel;
  document.getElementById('dummyHpFill').style.width = Math.max(0, d.hp / d.maxHp * 100) + '%';
  document.getElementById('dummyHpText').textContent = `${fmt(Math.max(0, d.hp))} / ${fmt(d.maxHp)}`;
  if (state._lastGold !== state.gold) {
    state._lastGold = state.gold;
    document.getElementById('gold').textContent = state.gold;
    updateInventoryButtons();
  }

  const eqEl = document.getElementById('equippedInfo');
  if (eqEl) {
    if (state.equipped) {
      const it = state.inventory.find(i => i.id === state.equipped);
      if (it) {
        const r = RARITY_TIERS[it.rarity];
        eqEl.innerHTML = `Экипировано: <span style="color:${r.color};font-weight:600">${r.emoji} ${WEAPONS[it.type].name} Ур.${it.level}</span>`;
        return;
      }
    }
    eqEl.innerHTML = `<span style="color:var(--text-dim)">Экипировано: базовое</span>`;
  }
}

function renderSkills() {
  const container = document.getElementById('skillList');
  container.innerHTML = '';
  state.skills.forEach((s, i) => {
    const dmg = Math.round(getDamage() * s.multiplier);
    const cost = getSkillCost(s);
    const div = document.createElement('div');
    div.className = 'skill-item' + (s.isBasic ? ' basic' : '');
    div.innerHTML = `
      <input type="checkbox" ${s.enabled ? 'checked' : ''} ${s.isBasic ? 'disabled' : ''} data-idx="${i}">
      <span class="skill-emoji">${s.emoji}</span>
      <div class="skill-info">
        <div class="skill-name">${s.name}</div>
        <div class="skill-meta"><span class="skill-damage">${dmg}⚔️</span><span class="skill-cost">${cost}💧</span></div>
      </div>
      <button class="skill-cast" data-idx="${i}">▶</button>
    `;
    container.appendChild(div);
  });
  container.querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', e => { state.skills[parseInt(e.target.dataset.idx)].enabled = e.target.checked; });
  });
  container.querySelectorAll('.skill-cast').forEach(btn => {
    btn.addEventListener('click', e => manualCast(parseInt(e.target.dataset.idx)));
  });
}

function renderWeaponList() {
  const container = document.getElementById('weaponList');
  container.innerHTML = '';
  Object.entries(WEAPONS).forEach(([id, w]) => {
    const btn = document.createElement('button');
    btn.className = 'weapon-btn' + (id === state.weapon ? ' active' : '');
    btn.innerHTML = `${w.emoji} ${w.name}`;
    btn.addEventListener('click', () => switchWeapon(id));
    container.appendChild(btn);
  });
}

function fmtStat(n) {
  const r = Math.round(n * 100) / 100;
  if (Number.isInteger(r)) return String(r);
  return r.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

function formatStatValue(key, value) {
  switch (key) {
    case 'damage': return '+' + fmtStat(value) + '⚔️';
    case 'flatMaxHp': return '+' + fmtStat(value) + '❤️';
    case 'str': return '+' + fmtStat(value) + '💪';
    case 'agi': return '+' + fmtStat(value) + '🏃';
    case 'int': return '+' + fmtStat(value) + '🧠';
    case 'critChance': return '+' + fmtStat(value * 100) + '%💥';
    case 'critDamage': return '+' + fmtStat(value * 100) + '%💥';
    case 'attackSpeed': return '+' + fmtStat(value * 100) + '%⚡';
    case 'manaRegen': return '+' + fmtStat(value) + '💧';
    case 'attackCostReducePct': return '−' + fmtStat(value * 100) + '%🔽';
    case 'hpRegen': return '+' + fmtStat(value) + '❤️‍🩹';
    case 'hpLeech': return '+' + fmtStat(value * 100) + '%🩸';
    default: return '+' + fmtStat(value);
  }
}

function statTitle(key, value) {
  const map = {
    damage: `Урон: ${fmtStat(value)}`,
    flatMaxHp: `HP: +${fmtStat(value)}`,
    str: `Сила: +${fmtStat(value)} (каждая = +1 урон оружием и +10 HP)`,
    agi: `Ловкость: +${fmtStat(value)} (каждая = +0.02 атак/с и +1 урон оружием)`,
    int: `Интеллект: +${fmtStat(value)} (каждый = +2% крит. урона и +1 урон оружием)`,
    critChance: `Крит шанс: +${fmtStat(value * 100)}%`,
    critDamage: `Крит урон: +${fmtStat(value * 100)}%`,
    attackSpeed: `Скорость атаки: +${fmtStat(value * 100)}%`,
    manaRegen: `Мана реген: +${fmtStat(value)}/с`,
    attackCostReducePct: `Стоимость обычной атаки: −${fmtStat(value * 100)}%`,
    hpRegen: `Реген HP: +${fmtStat(value)}/с`,
    hpLeech: `Вампиризм: +${fmtStat(value * 100)}% от урона`,
  };
  return map[key] || key;
}

function renderInventory() {
  const container = document.getElementById('inventory');
  if (state.inventory.length === 0) {
    container.innerHTML = '<em>Пусто</em>';
    return;
  }

  const sorted = [...state.inventory].sort((a, b) => {
    const aEq = state.equipped === a.id ? 1 : 0;
    const bEq = state.equipped === b.id ? 1 : 0;
    if (aEq !== bEq) return bEq - aEq;
    const tierDiff = RARITY_TIERS[b.rarity].tier - RARITY_TIERS[a.rarity].tier;
    if (tierDiff !== 0) return tierDiff;
    return b.level - a.level;
  });

  container.innerHTML = sorted.map(item => {
    const r = RARITY_TIERS[item.rarity];
    const w = WEAPONS[item.type];
    const isEq = state.equipped === item.id;
    const stats = itemStats(item);
    const statsHtml = Object.entries(stats).map(([k, v]) =>
      `<span title="${statTitle(k, v)}">${formatStatValue(k, v)}</span>`
    ).join(' ');
    const uc = upgradeCost(item);
    const rc = rerollCost(item);
    const sv = sellValue(item);
    return `
      <div class="inv-item ${isEq ? 'equipped' : ''}" style="--rarity-color:${r.color}" data-id="${item.id}">
        <div class="inv-header">
          <span class="inv-emoji">${r.emoji}${w.emoji}</span>
          <span class="inv-name">${w.name}</span>
          <span class="inv-level">Ур.${item.level}${isEq ? ' ✓' : ''}</span>
        </div>
        <div class="inv-stats">${statsHtml}</div>
        <div class="inv-actions">
          <button data-action="equip" class="${isEq ? 'active' : ''}">${isEq ? '✓' : 'Экип.'}</button>
          <button data-action="upgrade" ${state.gold < uc ? 'disabled' : ''}>⬆️${uc}</button>
          <button data-action="reroll" ${state.gold < rc ? 'disabled' : ''}>🎲${rc}</button>
          <button data-action="sell" class="sell">💰${sv}</button>
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.inv-item').forEach(el => {
    const id = parseInt(el.dataset.id);
    el.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const action = btn.dataset.action;
        if (action === 'equip') equipItem(id);
        else if (action === 'upgrade') upgradeItem(id);
        else if (action === 'reroll') rerollItem(id);
        else if (action === 'sell') sellItem(id);
      });
    });
  });
}

function branchColor(branch) {
  return { warrior: '#ff8c42', rogue: '#4a8eff', mage: '#c084fc', center: '#ffb800' }[branch] || '#ffb800';
}

function nodePos(n) {
  const rad = n.angle * Math.PI / 180;
  return { x: CX + n.radius * Math.cos(rad), y: CY - n.radius * Math.sin(rad) };
}

const SVG_NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}

function renderTree() {
  const svg = document.getElementById('treeSvg');
  svg.innerHTML = '';
  document.getElementById('treePoints').textContent = `⭐ Очков: ${state.player.statPoints}`;

  TREE.forEach(n => {
    const pos = nodePos(n);
    n.requires.forEach(reqId => {
      const parent = TREE.find(t => t.id === reqId);
      if (!parent) return;
      const ppos = nodePos(parent);
      const parentMaxed = (state.nodeRanks[parent.id] || 0) >= parent.maxRank;
      const line = svgEl('line', {
        x1: ppos.x, y1: ppos.y, x2: pos.x, y2: pos.y,
        stroke: parentMaxed ? branchColor(n.branch) : '#2a2a45',
        'stroke-width': parentMaxed ? 3 : 1.5,
        opacity: parentMaxed ? 0.9 : 0.4,
      });
      svg.appendChild(line);
    });
  });

  TREE.forEach(n => {
    const pos = nodePos(n);
    const rank = state.nodeRanks[n.id] || 0;
    const maxed = rank >= n.maxRank;
    const available = !maxed && canRankUp(n);
    const color = branchColor(n.branch);
    const g = svgEl('g', { class: `node ${maxed ? 'maxed' : available ? 'available' : 'locked'}`, transform: `translate(${pos.x}, ${pos.y})` });
    const title = svgEl('title', {});
    title.textContent = `${n.name} (${rank}/${n.maxRank})\n${n.desc}`;
    g.appendChild(title);
    const r = n.id === 'start' || n.id === 'ascended' ? 26 : 22;
    const circle = svgEl('circle', {
      r: r,
      fill: maxed ? color : (available ? '#1c1c35' : '#0a0a15'),
      stroke: color,
      'stroke-width': maxed ? 3 : 2,
      opacity: maxed ? 1 : (available ? 1 : 0.4),
    });
    g.appendChild(circle);
    const text = svgEl('text', { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': n.id === 'start' || n.id === 'ascended' ? 24 : 18, opacity: maxed || available ? 1 : 0.5 });
    text.textContent = n.emoji;
    g.appendChild(text);
    if (n.maxRank > 1) {
      const rankText = svgEl('text', { 'text-anchor': 'middle', y: 34, 'font-size': 12, fill: maxed ? '#10b981' : available ? '#ffb800' : '#9494a8' });
      rankText.textContent = `${rank}/${n.maxRank}`;
      g.appendChild(rankText);
    }
    if (available) {
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => { if (panMoved) return; rankUpNode(n.id); });
    }
    svg.appendChild(g);
  });
}

function updateTreeViewBox() {
  const svg = document.getElementById('treeSvg');
  if (!svg) return;
  const w = 1700 / state.treeZoom;
  const x = 850 - w / 2 + state.treePanX;
  const y = 850 - w / 2 + state.treePanY;
  svg.setAttribute('viewBox', `${x} ${y} ${w} ${w}`);
}

function setTreeZoom(z) {
  state.treeZoom = Math.max(0.4, Math.min(4, z));
  updateTreeViewBox();
  const lbl = document.getElementById('treeZoomLevel');
  if (lbl) lbl.textContent = Math.round(state.treeZoom * 100) + '%';
}

// ===== Панорамирование дерева =====
let panState = null;
let panMoved = false;

// ===== Лог =====
const logs = [];
function log(msg, type = 'info') {
  logs.push({ msg, type });
  if (logs.length > 8) logs.shift();
  const container = document.getElementById('combatLog');
  container.innerHTML = logs.map(l => `<div class="log-${l.type}">${l.msg}</div>`).join('');
  container.scrollTop = container.scrollHeight;
}

function showDamageNumber(dmg, isCrit) {
  const area = document.getElementById('dummyArea');
  const el = document.createElement('div');
  el.className = 'damage-float' + (isCrit ? ' crit' : '');
  el.textContent = Math.round(dmg) + (isCrit ? '!' : '');
  el.style.left = (25 + Math.random() * 50) + '%';
  area.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

function hitDummy() {
  const el = document.getElementById('dummyEmoji');
  el.style.transform = 'scale(1.1) rotate(-6deg)';
  setTimeout(() => el.style.transform = '', 100);
}

// ===== Сохранение =====
const STORAGE_KEY = 'tyh_save_v1';

function saveState() {
  try {
    const data = {
      player: state.player,
      weapon: state.weapon,
      equipped: state.equipped,
      skills: state.skills.map(s => ({ id: s.id, enabled: s.enabled })),
      dummyLevel: state.dummyLevel,
      dummy: { level: state.dummy.level, hp: state.dummy.hp, maxHp: state.dummy.maxHp, damage: state.dummy.damage },
      dead: state.dead,
      inventory: state.inventory,
      gold: state.gold,
      nodeRanks: state.nodeRanks,
      nextItemId: state.nextItemId,
      maxUnlockedDummyLevel: state.maxUnlockedDummyLevel,
      autosell: state.autosell,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) { console.warn('saveState failed', e); }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data || !data.player) return false;
    const def = newPlayer();
    state.player = { ...def, ...data.player, bonuses: { ...def.bonuses, ...(data.player.bonuses || {}) } };
    state.weapon = data.weapon || 'sword';
    const w = WEAPONS[state.weapon];
    const savedEnabled = (data.skills || []).reduce((m, s) => { m[s.id] = s.enabled; return m; }, {});
    state.skills = w.skills.map(s => ({ ...s, enabled: savedEnabled[s.id] !== undefined ? savedEnabled[s.id] : true, cooldownRemaining: 0 }));
    state.dummyLevel = data.dummyLevel || 1;
    state.dummy = data.dummy || newDummy(state.dummyLevel);
    state.dead = !!data.dead;
    state.inventory = data.inventory || [];
    state.equipped = data.equipped || null;
    if (state.equipped && !state.inventory.find(i => i.id === state.equipped)) state.equipped = null;
    state.gold = data.gold || 0;
    state.nodeRanks = data.nodeRanks || { start: 1 };
    state.nextItemId = data.nextItemId || 1;
    state.maxUnlockedDummyLevel = data.maxUnlockedDummyLevel || 1;
    state.autosell = data.autosell || { enabled: false, rarity: 'common' };
    state.meditating = false;
    state.attackTimer = 0;
    state.dummyAttackTimer = 0;
    state.lastTickTime = 0;
    if (state.dead || state.player.hp <= 0) {
      state.dead = false;
      state.player.hp = getMaxHp();
    }
    return true;
  } catch (e) { console.warn('loadState failed', e); return false; }
}

// ===== Старт =====
function init() {
  if (!loadState()) {
    resetGame();
  } else {
    renderAll();
    log('💾 Прогресс загружен', 'info');
  }
  document.getElementById('clickBtn').addEventListener('click', clickAction);
  document.getElementById('prevDummy').addEventListener('click', () => switchDummy(-1));
  document.getElementById('nextDummy').addEventListener('click', () => switchDummy(1));
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('Сбросить прогресс?')) { logs.length = 0; resetGame(); }
  });
  const asEnabled = document.getElementById('autosellEnabled');
  const asRarity = document.getElementById('autosellRarity');
  asEnabled.checked = state.autosell.enabled;
  asRarity.value = state.autosell.rarity;
  asEnabled.addEventListener('change', e => { state.autosell.enabled = e.target.checked; saveState(); });
  asRarity.addEventListener('change', e => { state.autosell.rarity = e.target.value; saveState(); });
  document.addEventListener('keydown', e => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      clickAction();
    }
  });
  document.getElementById('treeZoomIn').addEventListener('click', () => setTreeZoom(state.treeZoom + 0.2));
  document.getElementById('treeZoomOut').addEventListener('click', () => setTreeZoom(state.treeZoom - 0.2));
  const treeSvgEl = document.getElementById('treeSvg');
  treeSvgEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    setTreeZoom(state.treeZoom + (e.deltaY > 0 ? -0.15 : 0.15));
  }, { passive: false });

  treeSvgEl.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    panState = { startX: e.clientX, startY: e.clientY, panX: state.treePanX, panY: state.treePanY };
    panMoved = false;
    treeSvgEl.style.cursor = 'grabbing';
    e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (!panState) return;
    const dx = e.clientX - panState.startX;
    const dy = e.clientY - panState.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) panMoved = true;
    const rect = treeSvgEl.getBoundingClientRect();
    const scale = (1700 / state.treeZoom) / rect.width;
    state.treePanX = panState.panX - dx * scale;
    state.treePanY = panState.panY - dy * scale;
    updateTreeViewBox();
  });
  window.addEventListener('mouseup', () => {
    if (!panState) return;
    panState = null;
    treeSvgEl.style.cursor = '';
    setTimeout(() => { panMoved = false; }, 0);
  });

  treeSvgEl.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    panState = { startX: e.touches[0].clientX, startY: e.touches[0].clientY, panX: state.treePanX, panY: state.treePanY };
    panMoved = false;
  }, { passive: true });
  window.addEventListener('touchmove', e => {
    if (!panState || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - panState.startX;
    const dy = e.touches[0].clientY - panState.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) panMoved = true;
    const rect = treeSvgEl.getBoundingClientRect();
    const scale = (1700 / state.treeZoom) / rect.width;
    state.treePanX = panState.panX - dx * scale;
    state.treePanY = panState.panY - dy * scale;
    updateTreeViewBox();
    if (panMoved) e.preventDefault();
  }, { passive: false });
  window.addEventListener('touchend', () => {
    if (!panState) return;
    panState = null;
    setTimeout(() => { panMoved = false; }, 0);
  });

  updateTreeViewBox();
  window.addEventListener('beforeunload', saveState);
  requestAnimationFrame(tick);
}

init();
