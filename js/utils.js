// ===== Общие утилиты =====

function syncInputs(slider, input, callback) {
  const saved = localStorage.getItem('tyh_' + input.id);
  if (saved !== null) {
    slider.value = saved;
    input.value = saved;
  }

  slider.addEventListener('input', () => { 
    input.value = slider.value; 
    localStorage.setItem('tyh_' + input.id, slider.value);
    callback(); 
  });
  
  input.addEventListener('input', () => { 
    let val = parseFloat(input.value);
    if(isNaN(val)) val = slider.min;
    if(val < slider.min) val = slider.min;
    if(val > slider.max) val = slider.max;
    slider.value = val; 
    input.value = val;
    localStorage.setItem('tyh_' + input.id, val);
    callback(); 
  });
}

function formatNum(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// Chart.js — глобальные настройки (применяются ко всем графикам)
Chart.defaults.color = '#9494a8';
Chart.defaults.font.family = 'system-ui';
Chart.defaults.scale.grid.color = '#2a2a45';
