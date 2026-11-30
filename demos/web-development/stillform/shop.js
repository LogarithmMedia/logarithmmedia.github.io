const products = {single:{name:'Form Tray · Navy',price:1490},pair:{name:'Form Tray · Pair',price:2690}};
const quantities = {single:0,pair:0};
const money = value => '₹' + value.toLocaleString('en-IN');
const lines = document.querySelector('#cart-lines');
const status = document.querySelector('#cart-status');
const checkout = document.querySelector('#checkout');
function renderCart(focusKey, focusAction) {
  lines.replaceChildren();
  let count=0,total=0;
  for (const [key,product] of Object.entries(products)) {
    const quantity=quantities[key];
    if (!quantity) continue;
    count+=quantity; total+=quantity*product.price;
    const row=document.createElement('div'); row.className='cart-line';
    const text=document.createElement('div');
    const heading=document.createElement('strong');heading.textContent=product.name;
    const price=document.createElement('p');price.textContent=quantity+' × '+money(product.price);
    text.append(heading,price);row.append(text);
    const controls=document.createElement('div');controls.className='shop-actions';
    for(const [action,label,delta] of [['decrease','−',-1],['increase','+',1]]) {
      const button=document.createElement('button');button.type='button';button.textContent=label;
      button.setAttribute('aria-label',action+' '+product.name+' quantity');
      button.dataset.key=key;button.dataset.action=action;
      button.addEventListener('click',()=>{quantities[key]=Math.max(0,quantities[key]+delta);renderCart(key,action);});
      controls.append(button);
    }
    row.append(controls);lines.append(row);
  }
  if(!count){const empty=document.createElement('p');empty.textContent='Your bag is empty.';lines.append(empty);}
  document.querySelector('#bag-count').textContent=count;
  document.querySelector('#cart-total').textContent=money(total);
  checkout.disabled=!count;
  document.querySelector('#checkout-status').textContent='';
  if(focusKey){const target=lines.querySelector('[data-key="'+focusKey+'"][data-action="'+focusAction+'"]');(target||document.querySelector('[data-add="'+focusKey+'"]')).focus();}
}
document.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.add;quantities[key]++;renderCart();status.textContent=products[key].name+' added to bag.';}));
document.querySelector('#product-filter').addEventListener('change',event=>{document.querySelectorAll('[data-product]').forEach(card=>card.hidden=event.target.value!=='all'&&card.dataset.product!==event.target.value);});
checkout.addEventListener('click',()=>{document.querySelector('#checkout-status').textContent='Checkout preview complete. No order or payment was submitted.';});
renderCart();
