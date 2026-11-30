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
const account = document.getElementById("account");
document.getElementById("account-open").addEventListener("click", () => {
  document.getElementById("account-count").textContent = document.getElementById("cart-count").textContent;
  account.showModal();
});
const checkout = document.getElementById("checkout");
// Capture a local summary before the shared simulation clears the bag.
checkout.addEventListener("click", () => {
  const units = bag.reduce((sum, item) => sum + item.quantity, 0);
  const total = bag.reduce((sum, item) => sum + products[item.product].price * item.quantity, 0);
  checkout.dataset.summary = units + " sample packs · " + money.format(total);
}, true);
checkout.addEventListener("click", () => {
  document.getElementById("cart-status").textContent = "Simulated quote: " + checkout.dataset.summary + ". No order placed and no payment collected.";
});
