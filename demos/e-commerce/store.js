"use strict";
const $ = (selector) => document.querySelector(selector);
const products = JSON.parse($("#product-data").textContent);
const money = new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0});
const bag = [];
let selected = 0;
const detail = $("#detail");
const cart = $("#cart");
const form = $("#detail-form");
$("#theme").addEventListener("change", (event) => {
  document.documentElement.dataset.theme = event.target.value;
});
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  const category = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  let count = 0;
  document.querySelectorAll(".product").forEach(product => {
    product.hidden = category !== "All" && category !== product.dataset.category;
    if (!product.hidden) count++;
  });
  $("#filter-status").textContent = count + (count === 1 ? " product" : " products");
}));
document.querySelectorAll("[data-product]").forEach(button => button.addEventListener("click", () => {
  selected = Number(button.dataset.product);
  const product = products[selected];
  $("#detail-image").src = product.image + ".webp";
  $("#detail-image").alt = product.alt;
  $("#detail-title").textContent = product.name;
  $("#detail-category").textContent = product.category;
  $("#detail-price").textContent = money.format(product.price);
  $("#detail-description").textContent = product.description;
  $("#options").replaceChildren();
  Object.entries(product.options).forEach(([name, values]) => {
    const label = document.createElement("label");
    label.textContent = name;
    const select = document.createElement("select");
    select.name = name;
    values.forEach(value => select.add(new Option(value, value)));
    label.append(select);
    $("#options").append(label);
  });
  form.elements.quantity.value = 1;
  detail.showModal();
}));
function renderBag() {
  const items = $("#cart-items");
  items.replaceChildren();
  let quantity = 0;
  let total = 0;
  bag.forEach((item, index) => {
    const product = products[item.product];
    quantity += item.quantity;
    total += product.price * item.quantity;
    const row = document.createElement("div");
    row.className = "cart-row";
    const summary = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = product.name;
    const variant = document.createElement("p");
    variant.textContent = item.variant + " · Qty " + item.quantity + " · " + money.format(product.price * item.quantity);
    summary.append(title, variant);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + product.name + " " + item.variant);
    remove.addEventListener("click", () => {
      bag.splice(index, 1);
      renderBag();
      const next = items.querySelector("button");
      (next || $("#checkout") || cart.querySelector(".close")).focus();
      if (!bag.length) cart.querySelector(".close").focus();
    });
    row.append(summary, remove);
    items.append(row);
  });
  if (!bag.length) items.textContent = "Your demo bag is empty.";
  $("#cart-count").textContent = quantity;
  $("#cart-total").textContent = "Sample subtotal: " + money.format(total);
  $("#checkout").disabled = !bag.length;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const variant = Array.from($("#options").querySelectorAll("select"), select => select.name + ": " + select.value).join(" / ");
  const quantity = Number(form.elements.quantity.value);
  const existing = bag.find(item => item.product === selected && item.variant === variant);
  if (existing) existing.quantity += quantity;
  else bag.push({product:selected,variant,quantity});
  renderBag();
  $("#announcement").textContent = products[selected].name + " added to demo bag.";
  detail.close();
});
$("#cart-open").addEventListener("click", () => {
  $("#cart-status").textContent = "";
  renderBag();
  cart.showModal();
});
$("#checkout").addEventListener("click", () => {
  bag.length = 0;
  renderBag();
  $("#cart-status").textContent = "Demo complete. No order placed and no payment collected.";
  cart.querySelector(".close").focus();
});
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => {
  document.getElementById(button.dataset.close).close();
}));
renderBag();
