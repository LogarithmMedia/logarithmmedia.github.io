"use strict";
const searchInput = document.getElementById("search");
function applySearch() {
  const category = document.querySelector(".filter[aria-pressed=true]").dataset.filter;
  const query = searchInput.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll(".product").forEach((card, index) => {
    const item = products[index];
    const matches = (item.name + " " + item.category + " " + item.description).toLowerCase().includes(query);
    card.hidden = !matches || (category !== "All" && category !== item.category);
    if (!card.hidden) count++;
  });
  document.getElementById("filter-status").textContent = count + (count === 1 ? " product" : " products");
}
searchInput.addEventListener("input", applySearch);
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", applySearch));
const compareButton = document.getElementById("compare-open");
const choices = Array.from(document.querySelectorAll("[data-compare]"));
function chosenProducts() {
  return choices.filter(choice => choice.checked).map(choice => products[Number(choice.dataset.compare)]);
}
choices.forEach(choice => choice.addEventListener("change", () => {
  const count = chosenProducts().length;
  compareButton.textContent = "Compare selected (" + count + ")";
  compareButton.disabled = count < 2;
}));
compareButton.addEventListener("click", () => {
  const items = document.getElementById("comparison-items");
  items.replaceChildren();
  chosenProducts().forEach(product => {
    const article = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = product.name;
    const price = document.createElement("p");
    price.textContent = money.format(product.price);
    const details = document.createElement("p");
    details.textContent = product.description;
    article.append(title, price, details);
    items.append(article);
  });
  document.getElementById("comparison").showModal();
});
