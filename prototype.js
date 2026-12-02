// ===== Данные =====
const WEAPONS = {
  sword: {
    name: 'Меч', emoji: '⚔️',
    attackCost: 3, manaRegen: 0, damage: 10, attackSpeed: 1.0, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Обычная атака', emoji: '⚔️', manaCost: 3, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'slash', name: 'Раскол', emoji: '💥', manaCost: 15, cooldown: 3.5, multiplier: 3 },
      { id: 'counter', name: 'Контрудар', emoji: '🛡️', manaCost: 10, cooldown: 5, multiplier: 2 },
    ]
  },
  spear: {
    name: 'Копьё', emoji: '🗡️',
    attackCost: 5, manaRegen: 0, damage: 14, attackSpeed: 0.9, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Укол', emoji: '🗡️', manaCost: 5, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'pierce', name: 'Пронзание', emoji: '⚡', manaCost: 18, cooldown: 3.5, multiplier: 3.5 },
    ]
  },
  bow: {
    name: 'Лук', emoji: '🏹',
    attackCost: 2, manaRegen: 0, damage: 6, attackSpeed: 1.5, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Выстрел', emoji: '🏹', manaCost: 2, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'volley', name: 'Залп', emoji: '🎯', manaCost: 12, cooldown: 3, multiplier: 2.5 },
    ]
  },
  staff: {
    name: 'Посох', emoji: '🔮',
    attackCost: 10, manaRegen: 12, damage: 20, attackSpeed: 0.7, maxMana: 150,
    skills: [
      { id: 'basic', name: 'Маг. удар', emoji: '✨', manaCost: 10, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'fireball', name: 'Огн. шар', emoji: '🔥', manaCost: 25, cooldown: 4, multiplier: 3.5 },
      { id: 'frost', name: 'Лёд', emoji: '❄️', manaCost: 18, cooldown: 3, multiplier: 2.5 },
    ]
  },
};

// ===== Дерево =====
const TREE = [
  { id: 'w_str', branch: 'warrior', emoji: '💪', name: 'Сила', maxRank: 10, requires: null,
    desc: 'Сила: +1 СИЛ за ранг. 1 СИЛ = +1 урона оружием и +10 макс. HP.',
    effect: { str: 1 } },
  { id: 'w_dmg', branch: 'warrior', emoji: '⚔️', name: 'Урон', maxRank: 10, requires: 'w_str',
    desc: 'Урон: +2 к базовому урону за ранг (влияет на все атаки и скиллы).',
    effect: { flatDamage: 2 } },
  { id: 'w_hp', branch: 'warrior', emoji: '❤️', name: 'Здоровье', maxRank: 10, requires: 'w_dmg',
    desc: 'Здоровье: +20 макс. HP за ранг.',
    effect: { flatMaxHp: 20 } },

  { id: 'r_agi', branch: 'rogue', emoji: '🏃', name: 'Ловкость', maxRank: 10, requires: null,
    desc: 'Ловкость: +1 ЛОВ за ранг. 1 ЛОВ = +0.02 атак/с и +1 урона оружием.',
    effect: { agi: 1 } },
  { id: 'r_speed', branch: 'rogue', emoji: '⚡', name: 'Скорость', maxRank: 10, requires: 'r_agi',
    desc: 'Скорость атаки: +3% за ранг.',
    effect: { attackSpeed: 0.03 } },
  { id: 'r_crit', branch: 'rogue', emoji: '💥', name: 'Крит шанс', maxRank: 10, requires: 'r_speed',
    desc: 'Крит шанс: +2% за ранг (базовый 5%).',
    effect: { critChance: 0.02 } },

  { id: 'm_int', branch: 'mage', emoji: '🧠', name: 'Интеллект', maxRank: 10, requires: null,
    desc: 'Интеллект: +1 ИНТ за ранг. 1 ИНТ = +2% крит. урона и +1 урона оружием.',
    effect: { int: 1 } },
  { id: 'm_regen', branch: 'mage', emoji: '💧', name: 'Мана реген', maxRank: 10, requires: 'm_int',
    desc: 'Мана-реген: +1 маны в секунду за ранг (позволяет автоатаковать без кликов).',
    effect: { manaRegen: 1 } },
  { id: 'm_cost', branch: 'mage', emoji: '🔽', name: 'Мана за удар', maxRank: 10, requires: 'm_regen',
    desc: 'Мана за удар: −5% к стоимости обычной атаки за ранг (минимум 1 мана).',
    effect: { attackCostReducePct: 0.05 } },
];

const TUNING = {
  clickBuffPerClick: 0.01,
  clickBuffMax: 0.20,
  clickBuffDecayPerHit: 0.02,
  xpBase: 100,
  xpExponent: 1.5,
  dummyHp: 1000000,
  dummyMaxLevel: 10,
  deathXpLoss30: 0.10,
  deathXpLoss50: 0.20,
};

// ===== Состояние =====
const state = {
  player: null,
  weapon: 'sword',
  skills: [],
  dummy: null,
  dummyLevel: 1,
  dead: false,
  meditating: false,
  meditationStartTime: 0,
  meditationEndTime: 0,
  attackTimer: 0,
  dummyAttackTimer: 0,
  lastTickTime: 0,
  inventory: [],
  gold: 0,
  nodeRanks: {},
};

function newPlayer() {
  return {
    level: 1, xp: 0, xpNeeded: TUNING.xpBase,
    hp: 100, baseMaxHp: 100,
    mana: 50, baseMaxMana: 100,
    baseManaRegen: 0, manaPerClick: 5,
    baseDamage: 10, baseAttackSpeed: 1,
    baseCritChance: 0.05, baseCritDamage: 1.5,
    clickBuff: 0,
    str: 0, agi: 0, int: 0,
    statPoints: 0,
    bonuses: {
      flatDamage: 0, critChance: 0, critDamage: 0, attackSpeed: 0,
      manaRegen: 0, maxMana: 0, attackCostReducePct: 0,
    },
  };
}

function newDummy(level) {
  return {
    level,
    hp: TUNING.dummyHp,
    maxHp: TUNING.dummyHp,
    damage: level === 1 ? 0 : (level - 1) * 3,
  };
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
  state.nodeRanks = {};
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
  return p.baseDamage + bonus;
}
function getAttackSpeed() { return state.player.baseAttackSpeed + state.player.agi * 0.02 + state.player.bonuses.attackSpeed; }
function getCritChance() { return state.player.baseCritChance + state.player.bonuses.critChance; }
function getCritDamage() { return state.player.baseCritDamage + state.player.int * 0.02 + state.player.bonuses.critDamage; }
function getMaxHp() { return state.player.baseMaxHp + state.player.str * 10; }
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
    const elapsed = now - state.meditationStartTime;
    const ratio = Math.min(1, elapsed / total);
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
      if (p.mana >= cost) {
        p.mana -= cost;
        dealDamage(basic.multiplier, null);
      }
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
  const p = state.player;
  const d = state.dummy;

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
  if (leveled) {
    renderTree();
    renderSkills();
  }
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
  const currentRank = state.nodeRanks[node.id] || 0;
  if (currentRank >= node.maxRank) return false;
  if (state.player.statPoints < 1) return false;
  if (node.requires) {
    const prevNode = TREE.find(n => n.id === node.requires);
    const prevRank = state.nodeRanks[node.requires] || 0;
    if (prevRank < prevNode.maxRank) return false;
  }
  return true;
}

function applyEffect(eff) {
  const p = state.player;
  if (eff.str) p.str += eff.str;
  if (eff.agi) p.agi += eff.agi;
  if (eff.int) p.int += eff.int;
  if (eff.flatDamage) p.bonuses.flatDamage += eff.flatDamage;
  if (eff.critChance) p.bonuses.critChance += eff.critChance;
  if (eff.critDamage) p.bonuses.critDamage += eff.critDamage;
  if (eff.attackSpeed) p.bonuses.attackSpeed += eff.attackSpeed;
  if (eff.manaRegen) p.bonuses.manaRegen += eff.manaRegen;
  if (eff.maxMana) p.bonuses.maxMana += eff.maxMana;
  if (eff.attackCostReducePct) p.bonuses.attackCostReducePct += eff.attackCostReducePct;
  if (eff.flatMaxHp) { p.baseMaxHp += eff.flatMaxHp; p.hp += eff.flatMaxHp; }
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
  const p = state.player;
  const d = state.dummy;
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

function renderTree() {
  const container = document.getElementById('treeBranches');
  document.getElementById('treePoints').textContent = `⭐ Очков: ${state.player.statPoints}`;
  container.innerHTML = '';

  const branchNames = { warrior: '⚔️ Воин', rogue: '🏃 Разбойник', mage: '🔮 Маг' };

  ['warrior', 'rogue', 'mage'].forEach(branch => {
    const col = document.createElement('div');
    col.className = 'tree-branch';
    const title = document.createElement('div');
    title.className = 'branch-title';
    title.textContent = branchNames[branch];
    col.appendChild(title);

    TREE.filter(n => n.branch === branch).forEach(n => {
      const rank = state.nodeRanks[n.id] || 0;
      const maxed = rank >= n.maxRank;
      const available = !maxed && canRankUp(n);
      const locked = !available && !maxed;

      const el = document.createElement('div');
      el.className = 'tree-node ' + (maxed ? 'maxed' : available ? 'available' : 'locked');
      el.title = n.desc;
      el.innerHTML = `
        <div class="node-emoji">${n.emoji}</div>
        <div class="node-name">${n.name}</div>
        <div class="node-rank">${rank}/${n.maxRank}</div>
      `;
      if (available) el.addEventListener('click', () => rankUpNode(n.id));
      col.appendChild(el);
    });

    container.appendChild(col);
  });

  const legend = document.getElementById('treeLegend');
  if (legend) {
    legend.innerHTML = TREE.map(n => `<div><strong>${n.emoji} ${n.name}</strong> — ${n.desc}</div>`).join('');
  }
}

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
