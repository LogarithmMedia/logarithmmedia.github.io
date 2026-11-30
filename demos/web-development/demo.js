const theme = document.querySelector('#demo-theme');
const saved = localStorage.getItem('lm-demo-theme') || 'system';
theme.value = ['system','light','dark'].includes(saved) ? saved : 'system';
document.documentElement.dataset.theme = theme.value;
theme.addEventListener('change', () => {
  document.documentElement.dataset.theme = theme.value;
  localStorage.setItem('lm-demo-theme', theme.value);
});
document.querySelectorAll('[data-demo-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Demo enquiry confirmed. Nothing was sent or stored.';
    form.reset();
  });
});
