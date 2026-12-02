(() => {
  const journey = document.querySelector('[data-journey]');
  if (journey) {
    const buttons = [...journey.querySelectorAll('[data-journey-button]')];
    const panels = [...journey.querySelectorAll('[data-journey-panel]')];
    function select(index, animate = false) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      panels.forEach((panel, i) => { panel.hidden = i !== index; });
      if (animate && document.body.dataset.motion === 'on' &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches &&
          !matchMedia('(forced-colors: active)').matches) {
        panels[index].animate([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'none'}], {duration:240});
      }
    }
    buttons.forEach((button, index) => {
      panels[index].id = 'journey-panel-' + (index + 1);
      button.setAttribute('aria-controls', panels[index].id);
      button.addEventListener('click', () => select(index, true));
    });
    select(0);
    journey.dataset.enhanced = '';
  }
  const byId = id => document.getElementById(id);
  const visitors = byId('hl-visits'), rate = byId('hl-rate'), aov = byId('hl-aov');
  if (visitors && rate && aov) {
    const number = new Intl.NumberFormat('en-IN', {maximumFractionDigits:0});
    const money = value => '₹' + number.format(value);
    function calculate(announce = false) {
      const orders = Number(visitors.value) * Number(rate.value) / 100;
      const revenue = orders * Number(aov.value);
      byId('visits-value').value = number.format(visitors.value);
      byId('rate-value').value = Number(rate.value).toFixed(1) + '%';
      byId('aov-value').value = money(aov.value);
      byId('hl-orders').textContent = number.format(orders);
      byId('hl-revenue').textContent = money(revenue);
      rate.setAttribute('aria-valuetext', byId('rate-value').value);
      aov.setAttribute('aria-valuetext', byId('aov-value').value);
      if (announce) byId('hl-model-status').textContent = number.format(orders) + ' estimated orders. Illustrative revenue ' + money(revenue) + '.';
    }
    [visitors, rate, aov].forEach(input => {
      input.disabled = false;
      input.addEventListener('input', () => calculate());
      input.addEventListener('change', () => calculate(true));
    });
    calculate();
  }
  const form = document.querySelector('[data-audit-form]');
  if (!form) return;
  const fields = [...form.querySelectorAll('[data-audit-field]')];
  const status = form.querySelector('.lm-audit-status');
  function validationMessage(input) {
    const value = input.value.trim();
    if (!value) return {name:'Enter your name.',email:'Enter your work email.',phone:'Enter your phone or WhatsApp number.',website:'Enter your website URL.'}[input.name];
    if (input.name === 'email' && input.validity.typeMismatch) return 'Enter a valid email address.';
    if (input.name === 'phone' && (!/^[+0-9().\s-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g,'')))) return 'Enter a valid phone number with 7 to 15 digits.';
    if (input.name === 'website') {
      try { if (!['http:','https:'].includes(new URL(value).protocol)) throw new Error(); }
      catch { return 'Enter a website URL starting with https:// or http://.'; }
    }
    return '';
  }
  function showError(input, message) {
    const error = byId(input.id + '-error');
    error.textContent = message;
    error.hidden = !message;
    if (message) {
      input.setAttribute('aria-invalid','true');
      input.setAttribute('aria-describedby',error.id);
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(input => {
      const message = validationMessage(input);
      showError(input,message);
      return Boolean(message);
    });
    if (invalid.length) {
      status.textContent = 'Please review the highlighted fields.';
      invalid[0].focus();
    } else {
      status.textContent = 'Preview complete. Your details have not been sent or saved.';
    }
  });
  fields.forEach(input => input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid')) showError(input,validationMessage(input));
    status.textContent = '';
  }));
  form.addEventListener('reset', () => {
    fields.forEach(input => showError(input,''));
    status.textContent = '';
  });
  form.querySelector('[data-audit-controls]').disabled = false;
  document.querySelector('[data-audit-unavailable]').hidden = true;
})();
