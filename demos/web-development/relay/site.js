const category = document.querySelector('#category');
const cards = Array.from(document.querySelectorAll('[data-category]'));
category.addEventListener('change', () => {
  for (const card of cards) card.hidden = category.value !== 'all' && category.value !== card.dataset.category;
  const count = cards.filter(card => !card.hidden).length;
  document.querySelector('#filter-status').textContent = count + (count === 1 ? ' option shown' : ' options shown');
});
const choice = document.querySelector('#choice');
for (const button of document.querySelectorAll('[data-choice]')) {
  button.disabled = false;
  button.addEventListener('click', () => {
    choice.value = button.dataset.choice;
    choice.focus();
  });
}
document.querySelector('[data-demo-form] button').disabled = false;
