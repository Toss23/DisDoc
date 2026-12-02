// ===== Данные =====
const WEAPONS = {
  sword: {
    name: 'Меч', emoji: '⚔️',
    attackCost: 3, manaRegen: 3, damage: 10, attackSpeed: 1.0, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Обычная атака', emoji: '⚔️', manaCost: 3, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'slash', name: 'Раскол', emoji: '💥', manaCost: 15, cooldown: 3.5, multiplier: 3 },
      { id: 'counter', name: 'Контрудар', emoji: '🛡️', manaCost: 10, cooldown: 5, multiplier: 2 },
    ]
  },
  spear: {
    name: 'Копьё', emoji: '🗡️',
    attackCost: 5, manaRegen: 5, damage: 14, attackSpeed: 0.9, maxMana: 100,
    skills: [
      { id: 'basic', name: 'Укол', emoji: '🗡️', manaCost: 5, cooldown: 0, multiplier: 1, isBasic: true },
      { id: 'pierce', name: 'Пронзание', emoji: '⚡', manaCost: 18, cooldown: 3.5, multiplier: 3.5 },
    ]
  },
  bow: {
    name: 'Лук', emoji: '🏹',
    attackCost: 2, manaRegen: 3, damage: 6, attackSpeed: 1.5, maxMana: 100,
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

const TUNING = {
  clickBuffPerClick: 0.01,
  clickBuffMax: 0.20,
  clickBuffDecayPerHit: 0.02, // прототип использует 2% (как в дизайне). Уменьши для более щадящего режима
  xpBase: 100,
  xpExponent: 1.5,
  dummyBaseHp: 100,
  dummyHpMultiplier: 2,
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
};

// ===== Инициализация =====
function newPlayer() {
  return {
    level: 1, xp: 0, xpNeeded: TUNING.xpBase,
    hp: 100, maxHp: 100,
    mana: 50, maxMana: 100,
    manaRegen: 3, manaPerClick: 5,
    baseDamage: 10, baseAttackSpeed: 1,
    critChance: 0.05, critDamage: 1.5,
    clickBuff: 0,
    str: 0, agi: 0, int: 0,
    statPoints: 0,
  };
}

function newDummy(level) {
  const hp = TUNING.dummyBaseHp * Math.pow(TUNING.dummyHpMultiplier, level - 1);
  const damage = level === 1 ? 0 : (level - 1) * 3;
  return {
    level, hp, maxHp: hp, damage,
    xpReward: 30 * level,
    goldReward: 5 * level,
  };
}

function initWeapon(weaponId) {
  state.weapon = weaponId;
  const w = WEAPONS[weaponId];
  const p = state.player;
  p.manaRegen = w.manaRegen;
  p.baseDamage = w.damage;
  p.baseAttackSpeed = w.attackSpeed;
  p.maxMana = w.maxMana;
  p.mana = Math.min(p.mana, p.maxMana);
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
  initWeapon('sword');
  renderAll();
}

// ===== Расчёт статов =====
function getDamage() { return state.player.baseDamage + state.player.str; }
function getAttackSpeed() { return state.player.baseAttackSpeed + state.player.agi * 0.02; }
function getCritChance() { return state.player.critChance; }
function getCritDamage() { return state.player.critDamage + state.player.int * 0.02; }

// ===== Игровой цикл =====
function tick(now) {
  const dt = state.lastTickTime ? (now - state.lastTickTime) / 1000 : 0;
  state.lastTickTime = now;

  if (state.meditating) {
    const total = state.meditationEndTime - state.meditationStartTime;
    const elapsed = now - state.meditationStartTime;
    const ratio = Math.min(1, elapsed / total);
    state.player.hp = Math.round(state.player.maxHp * ratio);
    if (now >= state.meditationEndTime) {
      state.meditating = false;
      state.dead = false;
      state.player.hp = state.player.maxHp;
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

  p.mana = Math.min(p.maxMana, p.mana + p.manaRegen * dt);

  state.attackTimer -= dt;
  if (state.attackTimer <= 0) {
    state.attackTimer = 1 / getAttackSpeed();
    const basic = state.skills[0];
    if (basic && p.mana >= basic.manaCost) {
      p.mana -= basic.manaCost;
      dealDamage(basic.multiplier, null);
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
  if (d.hp <= 0) return;

  let dmg = getDamage() * multiplier * (1 + p.clickBuff);
  const isCrit = Math.random() < getCritChance();
  if (isCrit) dmg *= getCritDamage();

  d.hp -= dmg;
  p.clickBuff = Math.max(0, p.clickBuff - TUNING.clickBuffDecayPerHit);

  showDamageNumber(dmg, isCrit);
  hitDummy();

  const prefix = skill ? `${skill.emoji} ${skill.name}` : '⚔️ Удар';
  log(`${prefix}: ${Math.round(dmg)}${isCrit ? ' КРИТ!' : ''}`, isCrit ? 'crit' : (skill ? 'skill' : 'hit'));

  if (d.hp <= 0) killDummy();
}

function killDummy() {
  const p = state.player;
  const d = state.dummy;
  p.xp += d.xpReward;
  state.gold += d.goldReward;
  log(`✓ Манекен убит: +${d.xpReward} XP, +${d.goldReward}💰`, 'reward');

  if (Math.random() < 0.3) rollLoot();
  checkLevelUp();
  state.dummy = newDummy(state.dummyLevel);
  updateUI();
}

function checkLevelUp() {
  const p = state.player;
  let leveled = false;
  while (p.xp >= p.xpNeeded) {
    p.xp -= p.xpNeeded;
    p.level++;
    p.statPoints++;
    p.xpNeeded = Math.floor(TUNING.xpBase * Math.pow(p.level, TUNING.xpExponent));
    p.maxHp += 10;
    p.hp = p.maxHp;
    log(`⭐ Уровень ${p.level}! +1 очко`, 'level');
    leveled = true;
  }
  if (leveled) updateStatPoints();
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
  for (const r of rarities) {
    acc += r.chance;
    if (roll < acc) { picked = r; break; }
  }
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
  p.mana = Math.min(p.maxMana, p.mana + p.manaPerClick);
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
  if (p.mana < s.manaCost) return;
  p.mana -= s.manaCost;
  if (s.cooldown > 0) s.cooldownRemaining = s.cooldown;
  dealDamage(s.multiplier, s);
}

function allocateStat(stat) {
  const p = state.player;
  if (p.statPoints <= 0) return;
  p[stat]++;
  p.statPoints--;
  if (stat === 'str') { p.maxHp += 10; p.hp += 10; }
  updateStatPoints();
  updateUI();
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

// ===== Рендер =====
function renderAll() {
  renderWeaponList();
  renderSkills();
  renderInventory();
  updateStatPoints();
  updateUI();
}

function updateUI() {
  const p = state.player;
  const d = state.dummy;

  document.getElementById('level').textContent = p.level;
  document.getElementById('hpFill').style.width = Math.max(0, p.hp / p.maxHp * 100) + '%';
  document.getElementById('hpText').textContent = `${Math.max(0, Math.round(p.hp))} / ${p.maxHp}`;
  document.getElementById('manaFill').style.width = (p.mana / p.maxMana * 100) + '%';
  document.getElementById('manaText').textContent = `${Math.round(p.mana)} / ${p.maxMana}`;
  document.getElementById('xpFill').style.width = (p.xp / p.xpNeeded * 100) + '%';
  document.getElementById('xpText').textContent = `${Math.round(p.xp)} / ${p.xpNeeded}`;

  document.getElementById('damage').textContent = Math.round(getDamage());
  document.getElementById('attackSpeed').textContent = getAttackSpeed().toFixed(2);
  document.getElementById('critChance').textContent = Math.round(getCritChance() * 100) + '%';
  document.getElementById('critDamage').textContent = Math.round(getCritDamage() * 100) + '%';
  document.getElementById('manaRegen').textContent = p.manaRegen;
  document.getElementById('manaPerClick').textContent = p.manaPerClick;

  document.getElementById('clickBuff').textContent = '+' + Math.round(p.clickBuff * 100) + '%';
  document.getElementById('clickBuffFill').style.width = (p.clickBuff / TUNING.clickBuffMax * 100) + '%';

  document.getElementById('dummyLevel').textContent = d.level;
  document.getElementById('dummyHpFill').style.width = Math.max(0, d.hp / d.maxHp * 100) + '%';
  document.getElementById('dummyHpText').textContent = `${Math.max(0, Math.round(d.hp))} / ${d.maxHp}`;

  document.getElementById('gold').textContent = state.gold;
}

function renderSkills() {
  const container = document.getElementById('skillList');
  container.innerHTML = '';
  state.skills.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'skill-item' + (s.isBasic ? ' basic' : '');
    div.innerHTML = `
      <input type="checkbox" ${s.enabled ? 'checked' : ''} ${s.isBasic ? 'disabled title="Обычная атака всегда включена"' : ''} data-idx="${i}">
      <span class="skill-emoji">${s.emoji}</span>
      <span class="skill-name">${s.name}</span>
      <span class="skill-cost">${s.manaCost}💧</span>
      <button class="skill-cast" data-idx="${i}">▶</button>
    `;
    container.appendChild(div);
  });
  container.querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', e => {
      state.skills[parseInt(e.target.dataset.idx)].enabled = e.target.checked;
    });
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
  if (state.inventory.length === 0) {
    container.innerHTML = '<em>Пусто</em>';
    return;
  }
  container.innerHTML = state.inventory.map(item =>
    `<div style="color:${item.color}">${item.emoji} ${item.name}</div>`
  ).join('');
}

function updateStatPoints() {
  const box = document.getElementById('statPoints');
  const p = state.player;
  if (p.statPoints > 0) {
    box.style.display = 'block';
    document.getElementById('spoints').textContent = p.statPoints;
  } else {
    box.style.display = 'none';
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

  document.querySelectorAll('[data-stat]').forEach(btn => {
    btn.addEventListener('click', () => allocateStat(btn.dataset.stat));
  });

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
