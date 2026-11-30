const propertyFilter = document.querySelector('#property-filter');
const propertySelect = document.querySelector('#property-select');
propertyFilter.addEventListener('change', () => {
  let count = 0;
  document.querySelectorAll('[data-property]').forEach(listing => {
    listing.hidden = propertyFilter.value !== 'all' && propertyFilter.value !== listing.dataset.property;
    if (!listing.hidden) count += 1;
  });
  document.querySelector('#filter-status').textContent = count + (count === 1 ? ' residence shown' : ' residences shown');
});
document.querySelectorAll('[data-enquire]').forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => {
    propertySelect.value = button.dataset.enquire;
    propertySelect.focus();
  });
});
document.querySelector('[data-demo-form] button').disabled = false;
