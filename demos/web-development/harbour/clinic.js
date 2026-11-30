const serviceSelect = document.querySelector('#clinic-service');
document.querySelectorAll('[data-service]').forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => {
    serviceSelect.value = button.dataset.service;
    serviceSelect.focus();
  });
});
document.querySelector('[data-demo-form] button').disabled = false;
