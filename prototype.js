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
const CX = 600, CY = 600;
const TREE = [
  { id: 'start', name: 'Начало', emoji: '🌟', desc: 'Точка входа в дерево', branch: 'center', angle: 0, radius: 0, effect: {}, maxRank: 1, requires: [] },

  // === WARRIOR (angle 210° = lower-left) ===
  { id: 'w_entry', name: 'Сила', emoji: '💪', desc: 'Сила: +1 СИЛ за ранг. 1 СИЛ = +1 урона оружием и +10 макс. HP.', branch: 'warrior', angle: 210, radius: 80, effect: { str: 1 }, maxRank: 5, requires: ['start'] },
  { id: 'w_s1', name: 'Мощь I', emoji: '⚔️', desc: '+2 к базовому урону за ранг', branch: 'warrior', angle: 190, radius: 150, effect: { flatDamage: 2 }, maxRank: 3, requires: ['w_entry'] },
  { id: 'w_s2', name: 'Крепость', emoji: '❤️', desc: '+20 макс. HP за ранг', branch: 'warrior', angle: 210, radius: 150, effect: { flatMaxHp: 20 }, maxRank: 3, requires: ['w_entry'] },
  { id: 'w_s3', name: 'Мощь II', emoji: '⚔️', desc: '+2 к базовому урону за ранг', branch: 'warrior', angle: 230, radius: 150, effect: { flatDamage: 2 }, maxRank: 3, requires: ['w_entry'] },
  { id: 'w_n1', name: 'Берсерк', emoji: '🔥', desc: 'Урон +15% (множитель)', branch: 'warrior', angle: 210, radius: 220, effect: { dmgMult: 0.15 }, maxRank: 1, requires: ['w_s2'] },
  { id: 'w_s4', name: 'Крит I', emoji: '💥', desc: 'Крит шанс +2% за ранг', branch: 'warrior', angle: 190, radius: 290, effect: { critChance: 0.02 }, maxRank: 3, requires: ['w_n1'] },
  { id: 'w_s5', name: 'Стойкость', emoji: '🛡️', desc: '+30 макс. HP за ранг', branch: 'warrior', angle: 210, radius: 290, effect: { flatMaxHp: 30 }, maxRank: 3, requires: ['w_n1'] },
  { id: 'w_s6', name: 'STR II', emoji: '💪', desc: '+2 СИЛ за ранг', branch: 'warrior', angle: 230, radius: 290, effect: { str: 2 }, maxRank: 3, requires: ['w_n1'] },
  { id: 'w_n2', name: 'Гладиатор', emoji: '⚔️', desc: 'Урон +25% (множитель)', branch: 'warrior', angle: 210, radius: 360, effect: { dmgMult: 0.25 }, maxRank: 1, requires: ['w_s5'] },
  { id: 'w_s7', name: 'Крит II', emoji: '💥', desc: 'Крит урон +10% за ранг', branch: 'warrior', angle: 190, radius: 430, effect: { critDamage: 0.1 }, maxRank: 3, requires: ['w_n2'] },
  { id: 'w_s8', name: 'Мощь III', emoji: '⚔️', desc: '+5 к базовому урону за ранг', branch: 'warrior', angle: 210, radius: 430, effect: { flatDamage: 5 }, maxRank: 2, requires: ['w_n2'] },
  { id: 'w_s9', name: 'HP III', emoji: '❤️', desc: '+50 макс. HP за ранг', branch: 'warrior', angle: 230, radius: 430, effect: { flatMaxHp: 50 }, maxRank: 2, requires: ['w_n2'] },
  { id: 'w_n3', name: 'Владыка войны', emoji: '👑', desc: 'Урон +40% (множитель)', branch: 'warrior', angle: 210, radius: 500, effect: { dmgMult: 0.4 }, maxRank: 1, requires: ['w_s8'] },
  { id: 'w_keystone', name: 'Чемпион', emoji: '🏆', desc: 'Урон +50%, HP +30%', branch: 'warrior', angle: 210, radius: 560, effect: { dmgMult: 0.5, hpMult: 0.3 }, maxRank: 1, requires: ['w_n3'] },
  { id: 'w_side_n', name: 'Ярость', emoji: '😤', desc: 'Скорость атаки +10% (множитель)', branch: 'warrior', angle: 250, radius: 290, effect: { speedMult: 0.1 }, maxRank: 1, requires: ['w_n1'] },
  { id: 'w_side_s', name: 'Неутомимость', emoji: '🏋️', desc: '+15 HP за ранг', branch: 'warrior', angle: 250, radius: 360, effect: { flatMaxHp: 15 }, maxRank: 3, requires: ['w_side_n'] },

  // === ROGUE (angle 330° = lower-right) ===
  { id: 'r_entry', name: 'Ловкость', emoji: '🏃', desc: 'Ловкость: +1 ЛОВ за ранг. 1 ЛОВ = +0.02 атак/с и +1 урона оружием.', branch: 'rogue', angle: 330, radius: 80, effect: { agi: 1 }, maxRank: 5, requires: ['start'] },
  { id: 'r_s1', name: 'Скорость I', emoji: '⚡', desc: 'Скорость атаки +5% за ранг', branch: 'rogue', angle: 310, radius: 150, effect: { attackSpeed: 0.05 }, maxRank: 3, requires: ['r_entry'] },
  { id: 'r_s2', name: 'Точность', emoji: '🎯', desc: 'Крит шанс +2% за ранг', branch: 'rogue', angle: 330, radius: 150, effect: { critChance: 0.02 }, maxRank: 3, requires: ['r_entry'] },
  { id: 'r_s3', name: 'Урон I', emoji: '⚔️', desc: '+2 к базовому урону за ранг', branch: 'rogue', angle: 350, radius: 150, effect: { flatDamage: 2 }, maxRank: 3, requires: ['r_entry'] },
  { id: 'r_n1', name: 'Тень', emoji: '🌙', desc: 'Скорость атаки +15% (множитель)', branch: 'rogue', angle: 330, radius: 220, effect: { speedMult: 0.15 }, maxRank: 1, requires: ['r_s2'] },
  { id: 'r_s4', name: 'Крит I', emoji: '💥', desc: 'Крит урон +10% за ранг', branch: 'rogue', angle: 310, radius: 290, effect: { critDamage: 0.1 }, maxRank: 3, requires: ['r_n1'] },
  { id: 'r_s5', name: 'Ловкость II', emoji: '🏃', desc: '+2 ЛОВ за ранг', branch: 'rogue', angle: 330, radius: 290, effect: { agi: 2 }, maxRank: 3, requires: ['r_n1'] },
  { id: 'r_s6', name: 'Скорость II', emoji: '⚡', desc: 'Скорость атаки +5% за ранг', branch: 'rogue', angle: 350, radius: 290, effect: { attackSpeed: 0.05 }, maxRank: 3, requires: ['r_n1'] },
  { id: 'r_n2', name: 'Ассасин', emoji: '🗡️', desc: 'Крит шанс +10%', branch: 'rogue', angle: 330, radius: 360, effect: { critChance: 0.1 }, maxRank: 1, requires: ['r_s5'] },
  { id: 'r_s7', name: 'Урон II', emoji: '⚔️', desc: '+5 к базовому урону за ранг', branch: 'rogue', angle: 310, radius: 430, effect: { flatDamage: 5 }, maxRank: 2, requires: ['r_n2'] },
  { id: 'r_s8', name: 'Мастерство', emoji: '🎯', desc: 'Крит урон +15% за ранг', branch: 'rogue', angle: 330, radius: 430, effect: { critDamage: 0.15 }, maxRank: 2, requires: ['r_n2'] },
  { id: 'r_s9', name: 'Ловкость III', emoji: '🏃', desc: '+3 ЛОВ за ранг', branch: 'rogue', angle: 350, radius: 430, effect: { agi: 3 }, maxRank: 2, requires: ['r_n2'] },
  { id: 'r_n3', name: 'Скороход', emoji: '💨', desc: 'Скорость атаки +30% (множитель)', branch: 'rogue', angle: 330, radius: 500, effect: { speedMult: 0.3 }, maxRank: 1, requires: ['r_s8'] },
  { id: 'r_keystone', name: 'Тень смерти', emoji: '🌑', desc: 'Крит шанс +15%, крит урон +50%', branch: 'rogue', angle: 330, radius: 560, effect: { critChance: 0.15, critDamage: 0.5 }, maxRank: 1, requires: ['r_n3'] },
  { id: 'r_side_n', name: 'Хитрость', emoji: '🎭', desc: 'Крит урон +15%', branch: 'rogue', angle: 290, radius: 290, effect: { critDamage: 0.15 }, maxRank: 1, requires: ['r_n1'] },
  { id: 'r_side_s', name: 'Проворство', emoji: '🦊', desc: 'Скорость +10% (множитель)', branch: 'rogue', angle: 290, radius: 360, effect: { speedMult: 0.1 }, maxRank: 1, requires: ['r_side_n'] },

  // === MAGE (angle 90° = top) ===
  { id: 'm_entry', name: 'Интеллект', emoji: '🧠', desc: 'Интеллект: +1 ИНТ за ранг. 1 ИНТ = +2% крит. урона и +1 урона оружием.', branch: 'mage', angle: 90, radius: 80, effect: { int: 1 }, maxRank: 5, requires: ['start'] },
  { id: 'm_s1', name: 'Мана I', emoji: '💧', desc: 'Мана реген +1/с за ранг', branch: 'mage', angle: 70, radius: 150, effect: { manaRegen: 1 }, maxRank: 3, requires: ['m_entry'] },
  { id: 'm_s2', name: 'Урон I', emoji: '⚔️', desc: '+2 к базовому урону за ранг', branch: 'mage', angle: 90, radius: 150, effect: { flatDamage: 2 }, maxRank: 3, requires: ['m_entry'] },
  { id: 'm_s3', name: 'Крит урон', emoji: '💥', desc: 'Крит урон +10% за ранг', branch: 'mage', angle: 110, radius: 150, effect: { critDamage: 0.1 }, maxRank: 3, requires: ['m_entry'] },
  { id: 'm_n1', name: 'Чародей', emoji: '✨', desc: 'Урон +20% (множитель)', branch: 'mage', angle: 90, radius: 220, effect: { dmgMult: 0.2 }, maxRank: 1, requires: ['m_s2'] },
  { id: 'm_s4', name: 'Мана II', emoji: '💧', desc: 'Мана реген +2/с за ранг', branch: 'mage', angle: 70, radius: 290, effect: { manaRegen: 2 }, maxRank: 2, requires: ['m_n1'] },
  { id: 'm_s5', name: 'INT II', emoji: '🧠', desc: '+2 ИНТ за ранг', branch: 'mage', angle: 90, radius: 290, effect: { int: 2 }, maxRank: 3, requires: ['m_n1'] },
  { id: 'm_s6', name: 'Урон II', emoji: '⚔️', desc: '+5 к базовому урону за ранг', branch: 'mage', angle: 110, radius: 290, effect: { flatDamage: 5 }, maxRank: 2, requires: ['m_n1'] },
  { id: 'm_n2', name: 'Архимаг', emoji: '🔮', desc: 'Крит урон +30%', branch: 'mage', angle: 90, radius: 360, effect: { critDamage: 0.3 }, maxRank: 1, requires: ['m_s5'] },
  { id: 'm_s7', name: 'Мана III', emoji: '💧', desc: 'Мана реген +3/с за ранг', branch: 'mage', angle: 70, radius: 430, effect: { manaRegen: 3 }, maxRank: 2, requires: ['m_n2'] },
  { id: 'm_s8', name: 'Стоимость', emoji: '🔽', desc: 'Стоимость атаки −5% за ранг', branch: 'mage', angle: 90, radius: 430, effect: { attackCostReducePct: 0.05 }, maxRank: 5, requires: ['m_n2'] },
  { id: 'm_s9', name: 'Мудрость', emoji: '📖', desc: '+3 ИНТ за ранг', branch: 'mage', angle: 110, radius: 430, effect: { int: 3 }, maxRank: 2, requires: ['m_n2'] },
  { id: 'm_n3', name: 'Повелитель маны', emoji: '💠', desc: 'Мана реген +5/с', branch: 'mage', angle: 90, radius: 500, effect: { manaRegen: 5 }, maxRank: 1, requires: ['m_s8'] },
  { id: 'm_keystone', name: 'Архимагистр', emoji: '👑', desc: 'Урон +50%, мана реген +10/с', branch: 'mage', angle: 90, radius: 560, effect: { dmgMult: 0.5, manaRegen: 10 }, maxRank: 1, requires: ['m_n3'] },
  { id: 'm_side_n', name: 'Фокус', emoji: '🎯', desc: 'Мана реген +2/с', branch: 'mage', angle: 130, radius: 290, effect: { manaRegen: 2 }, maxRank: 1, requires: ['m_n1'] },
  { id: 'm_side_s', name: 'Медитация', emoji: '🧘', desc: 'Мана реген +3/с за ранг', branch: 'mage', angle: 130, radius: 360, effect: { manaRegen: 3 }, maxRank: 2, requires: ['m_side_n'] },

  // === SHARED CAPSTONE ===
  { id: 'ascended', name: 'Вознесение', emoji: '⭐', desc: 'Требует 3 кистоуна. +100% урона, +5 ко всем статам', branch: 'center', angle: 270, radius: 520, effect: { dmgMult: 1.0, str: 5, agi: 5, int: 5 }, maxRank: 1, requires: ['w_keystone', 'r_keystone', 'm_keystone'] },
];

const TUNING = {
  clickBuffPerClick: 0.01, clickBuffMax: 0.20, clickBuffDecayPerHit: 0.02,
  xpBase: 100, xpExponent: 1.5,
  dummyHp: 1000000, dummyMaxLevel: 10,
  deathXpLoss30: 0.10, deathXpLoss50: 0.20,
};

// ===== Состояние =====
const state = {
  player: null, weapon: 'sword', skills: [], dummy: null, dummyLevel: 1,
  dead: false, meditating: false, meditationStartTime: 0, meditationEndTime: 0,
  attackTimer: 0, dummyAttackTimer: 0, lastTickTime: 0,
  inventory: [], gold: 0, nodeRanks: {},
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
    bonuses: { flatDamage: 0, flatMaxHp: 0, critChance: 0, critDamage: 0, attackSpeed: 0, manaRegen: 0, maxMana: 0, attackCostReducePct: 0, dmgMult: 0, speedMult: 0, hpMult: 0 },
  };
}

function newDummy(level) {
  return { level, hp: TUNING.dummyHp, maxHp: TUNING.dummyHp, damage: level === 1 ? 0 : (level - 1) * 3 };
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
  state.nodeRanks = { start: 1 };
  initWeapon('sword');
  renderAll();
}

// ===== Статы =====
function getDamage() {
  const p = state.player;
  let bonus = p.bonuses.flatDamage;
  if (state.weapon === 'sword' || state.weapon === 'spear') bonus += p.str;
  if (state.weapon === 'spear' || state.weapon === 'bow') bonus += p.agi;
  if (state.weapon === 'staff') bonus += p.int;
  return (p.baseDamage + bonus) * (1 + p.bonuses.dmgMult);
}
function getAttackSpeed() {
  const p = state.player;
  const base = p.baseAttackSpeed + p.agi * 0.02 + p.bonuses.attackSpeed;
  return base * (1 + p.bonuses.speedMult);
}
function getCritChance() { return state.player.baseCritChance + state.player.bonuses.critChance; }
function getCritDamage() { return state.player.baseCritDamage + state.player.int * 0.02 + state.player.bonuses.critDamage; }
function getMaxHp() {
  const p = state.player;
  const base = p.baseMaxHp + p.str * 10 + p.bonuses.flatMaxHp;
  return Math.round(base * (1 + p.bonuses.hpMult));
}
function getMaxMana() { return state.player.baseMaxMana + state.player.bonuses.maxMana; }
function getManaRegen() { return state.player.baseManaRegen + state.player.bonuses.manaRegen; }
function getSkillCost(skill) {
  if (skill.isBasic) {
    const reduce = Math.min(0.9, state.player.bonuses.attackCostReducePct || 0);
    return Math.max(1, Math.round(skill.manaCost * (1 - reduce)));
  }
  return skill.manaCost;
}

// ===== Тик =====
function tick(now) {
  const dt = state.lastTickTime ? (now - state.lastTickTime) / 1000 : 0;
  state.lastTickTime = now;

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
  p.clickBuff = Math.max(0, p.clickBuff - TUNING.clickBuffDecayPerHit);
  p.xp += dmg;
  state.gold += Math.round(dmg);
  showDamageNumber(dmg, isCrit);
  hitDummy();
  const prefix = skill ? `${skill.emoji} ${skill.name}` : '⚔️ Удар';
  log(`${prefix}: ${Math.round(dmg)}${isCrit ? ' КРИТ!' : ''}`, isCrit ? 'crit' : (skill ? 'skill' : 'hit'));
  checkLevelUp();
  if (d.hp <= 0) {
    log(`💥 Манекен разрушен — новый ур. ${d.level}`, 'reward');
    state.dummy = newDummy(d.level);
  }
}

function checkLevelUp() {
  const p = state.player;
  let leveled = false;
  while (p.xp >= p.xpNeeded) {
    p.xp -= p.xpNeeded;
    p.level++;
    p.statPoints++;
    p.xpNeeded = Math.floor(TUNING.xpBase * Math.pow(p.level, TUNING.xpExponent));
    p.baseMaxHp += 10;
    p.hp = getMaxHp();
    log(`⭐ Уровень ${p.level}! +1 очко`, 'level');
    rollLoot();
    leveled = true;
  }
  if (leveled) { renderTree(); renderSkills(); }
}

function rollLoot() {
  const rarities = [
    { name: 'Обычный', emoji: '⚪', color: '#b0b0b0', chance: 0.60 },
    { name: 'Магический', emoji: '🔵', color: '#4a8eff', chance: 0.25 },
    { name: 'Мифический', emoji: '🟣', color: '#c084fc', chance: 0.10 },
    { name: 'Легендарный', emoji: '🟡', color: '#ffd700', chance: 0.04 },
    { name: 'Артефакт', emoji: '🔴', color: '#ff4d4d', chance: 0.01 },
  ];
  const roll = Math.random();
  let acc = 0, picked = rarities[0];
  for (const r of rarities) { acc += r.chance; if (roll < acc) { picked = r; break; } }
  state.inventory.push({ ...picked });
  if (state.inventory.length > 20) state.inventory.shift();
  log(`${picked.emoji} Дроп: ${picked.name}`, 'loot');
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
  initWeapon(weaponId);
  state.attackTimer = 0;
  log(`Смена оружия: ${WEAPONS[weaponId].name}`, 'info');
  renderAll();
}

function switchDummy(delta) {
  const next = state.dummyLevel + delta;
  if (next < 1 || next > TUNING.dummyMaxLevel) return;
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
  document.getElementById('manaRegen').textContent = getManaRegen();
  document.getElementById('manaPerClick').textContent = p.manaPerClick;
  document.getElementById('statStr').textContent = p.str;
  document.getElementById('statAgi').textContent = p.agi;
  document.getElementById('statInt').textContent = p.int;
  document.getElementById('clickBuff').textContent = '+' + Math.round(p.clickBuff * 100) + '%';
  document.getElementById('clickBuffFill').style.width = (p.clickBuff / TUNING.clickBuffMax * 100) + '%';
  document.getElementById('dummyLevel').textContent = d.level;
  document.getElementById('dummyHpFill').style.width = Math.max(0, d.hp / d.maxHp * 100) + '%';
  document.getElementById('dummyHpText').textContent = `${fmt(Math.max(0, d.hp))} / ${fmt(d.maxHp)}`;
  document.getElementById('gold').textContent = state.gold;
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

function renderInventory() {
  const container = document.getElementById('inventory');
  if (state.inventory.length === 0) { container.innerHTML = '<em>Пусто</em>'; return; }
  container.innerHTML = state.inventory.map(item => `<div style="color:${item.color}">${item.emoji} ${item.name}</div>`).join('');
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

  // Draw connections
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

  // Draw nodes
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

    const text = svgEl('text', {
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      'font-size': n.id === 'start' || n.id === 'ascended' ? 24 : 18,
      opacity: maxed || available ? 1 : 0.5,
    });
    text.textContent = n.emoji;
    g.appendChild(text);

    if (n.maxRank > 1) {
      const rankText = svgEl('text', {
        'text-anchor': 'middle', y: 34, 'font-size': 12,
        fill: maxed ? '#10b981' : available ? '#ffb800' : '#9494a8',
      });
      rankText.textContent = `${rank}/${n.maxRank}`;
      g.appendChild(rankText);
    }

    if (available) {
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => rankUpNode(n.id));
    }
    svg.appendChild(g);
  });
}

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

// ===== Старт =====
function init() {
  resetGame();
  document.getElementById('clickBtn').addEventListener('click', clickAction);
  document.getElementById('prevDummy').addEventListener('click', () => switchDummy(-1));
  document.getElementById('nextDummy').addEventListener('click', () => switchDummy(1));
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('Сбросить прогресс?')) { logs.length = 0; resetGame(); }
  });
  document.addEventListener('keydown', e => {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      clickAction();
    }
  });
  requestAnimationFrame(tick);
}

init();
