// ===== Прогресс-бар и навигация =====

const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrolled + '%';
  let current = '';
  document.querySelectorAll('section').forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ===== Чек-лист (localStorage) =====

const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
const counter = document.getElementById('counter');
function updateCounter() {
  const checked = document.querySelectorAll('.check-item input:checked').length;
  counter.textContent = checked + ' / ' + checkboxes.length;
}
checkboxes.forEach(cb => {
  const saved = localStorage.getItem('tyh_' + cb.dataset.id);
  if (saved === 'true') cb.checked = true;
  cb.addEventListener('change', () => {
    localStorage.setItem('tyh_' + cb.dataset.id, cb.checked);
    updateCounter();
  });
});
updateCounter();
