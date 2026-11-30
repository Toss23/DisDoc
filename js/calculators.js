// ===== Калькулятор брони =====

const armorDmgSlider = document.getElementById('armorDmgSlider');
const armorDmgInput = document.getElementById('armorDmgInput');
const armorValSlider = document.getElementById('armorValSlider');
const armorValInput = document.getElementById('armorValInput');
const armorReductionRes = document.getElementById('armorReductionRes');
const armorFinalDmgRes = document.getElementById('armorFinalDmgRes');

const ctxArmor = document.getElementById('armorChart').getContext('2d');
let armorChart = new Chart(ctxArmor, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Полученный урон', data: [], borderColor: '#ffb800', backgroundColor: 'rgba(255, 184, 0, 0.1)', borderWidth: 2, fill: true, pointRadius: 0, tension: 0.4
    }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { title: { display: true, text: 'Броня (A)' } },
      y: { title: { display: true, text: 'Урон' }, beginAtZero: true }
    }
  }
});

function updateArmor() {
  let D = parseFloat(armorDmgInput.value);
  let A = parseFloat(armorValInput.value);
  let reduction = A / (A + D);
  let finalDmg = D * (1 - reduction);

  armorReductionRes.textContent = (reduction * 100).toFixed(1) + '%';
  armorFinalDmgRes.textContent = finalDmg.toFixed(0);

  let labels = [];
  let data = [];
  for(let i = 0; i <= 5000; i += 250) {
    labels.push(i);
    let red = i / (i + D);
    data.push(D * (1 - red));
  }
  armorChart.data.labels = labels;
  armorChart.data.datasets[0].data = data;
  armorChart.data.datasets[0].label = 'Урон при входящем = ' + D;
  armorChart.update();
}

syncInputs(armorDmgSlider, armorDmgInput, updateArmor);
syncInputs(armorValSlider, armorValInput, updateArmor);
updateArmor();

// ===== Калькулятор удачи =====

const luckSlider = document.getElementById('luckSlider');
const luckInput = document.getElementById('luckInput');
const enemyLuckSlider = document.getElementById('enemyLuckSlider');
const enemyLuckInput = document.getElementById('enemyLuckInput');
const luckAlphaRes = document.getElementById('luckAlphaRes');
const luckCommonRes = document.getElementById('luckCommonRes');
const luckLegendaryRes = document.getElementById('luckLegendaryRes');

const ctxLuck = document.getElementById('luckChart').getContext('2d');
let luckChart = new Chart(ctxLuck, {
  type: 'bar',
  data: {
    labels: ['Обычный', 'Магический', 'Мифический', 'Легендарный', 'Артефакт'],
    datasets: [{
      label: 'Шанс выпадения (%)', data: [0, 0, 0, 0, 0],
      backgroundColor: ['#b0b0b0', '#4a8eff', '#c084fc', '#ffd700', '#ff4d4d'], borderWidth: 0, borderRadius: 4
    }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { type: 'logarithmic', title: { display: true, text: 'Шанс (%)' }, min: 0.0001 } }
  }
});

const weightInputs = [
  document.getElementById('weightCommon'),
  document.getElementById('weightMagic'),
  document.getElementById('weightRare'),
  document.getElementById('weightEpic'),
  document.getElementById('weightLegendary')
];

function updateLuck() {
  let L = parseFloat(luckInput.value);
  let K = parseFloat(enemyLuckInput.value);
  let cappedLuck = Math.min(L, 1000);
  let alpha = K / (K + cappedLuck);
  
  let baseWeights = weightInputs.map(input => Math.max(1, parseFloat(input.value) || 1));
  let adjusted = baseWeights.map(w => Math.pow(w, alpha));
  let sum = adjusted.reduce((a, b) => a + b, 0);
  let chances = adjusted.map(w => (w / sum) * 100);

  luckAlphaRes.textContent = alpha.toFixed(3);
  luckCommonRes.textContent = chances[0].toFixed(2) + '%';
  luckLegendaryRes.textContent = chances[4].toFixed(4) + '%';

  luckChart.data.datasets[0].data = chances;
  luckChart.update();
}

syncInputs(luckSlider, luckInput, updateLuck);
syncInputs(enemyLuckSlider, enemyLuckInput, updateLuck);

weightInputs.forEach(input => {
  const saved = localStorage.getItem('tyh_' + input.id);
  if (saved !== null) {
    input.value = saved;
  }

  input.addEventListener('input', () => {
    let val = parseFloat(input.value);
    if (isNaN(val) || val < 1) {
      input.value = 1;
    }
    localStorage.setItem('tyh_' + input.id, input.value);
    updateLuck();
  });
});

updateLuck();

// ===== Кривая опыта =====

const xpStartSlider = document.getElementById('xpStartSlider');
const xpStartInput = document.getElementById('xpStartInput');
const xpExpSlider = document.getElementById('xpExpSlider');
const xpExpInput = document.getElementById('xpExpInput');
const xpChartCanvas = document.getElementById('xpChart').getContext('2d');

const xpChart = new Chart(xpChartCanvas, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Опыт для перехода на следующий уровень',
      data: [],
      borderColor: '#a855f7',
      backgroundColor: 'rgba(168, 85, 247, 0.1)',
      borderWidth: 2,
      fill: true,
      pointRadius: 0,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { title: { display: true, text: 'Уровень' } },
      y: {
        title: { display: true, text: 'Опыт' },
        beginAtZero: true,
        ticks: {
          callback: function(value) { return value.toLocaleString('ru-RU'); }
        }
      }
    }
  }
});

function updateXp() {
  const startXP = parseFloat(xpStartInput.value) || 100;
  const exp = parseFloat(xpExpInput.value) || 1.5;
  const labels = [];
  const data = [];
  for (let n = 1; n <= 69; n++) {
    labels.push(n);
    data.push(startXP * Math.pow(n, exp));
  }
  xpChart.data.labels = labels;
  xpChart.data.datasets[0].data = data;
  xpChart.update();

  for (let n = 1; n <= 5; n++) {
    const el = document.getElementById('xpL' + n);
    if (el) el.textContent = formatNum(startXP * Math.pow(n, exp));
  }
  const el69 = document.getElementById('xpL69');
  if (el69) el69.textContent = formatNum(startXP * Math.pow(69, exp));
}

syncInputs(xpStartSlider, xpStartInput, updateXp);
syncInputs(xpExpSlider, xpExpInput, updateXp);
updateXp();
