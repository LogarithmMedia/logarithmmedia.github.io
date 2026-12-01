(() => {
  const hero = document.querySelector('.ppc-hero');
  const motionButton = hero.querySelector('.ppc-motion-button');
  const motionPreference = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  let motionEnabled = true;

  function syncMotion() {
    motionButton.hidden = !motionPreference.matches;
    motionButton.textContent = motionEnabled ? 'Pause motion' : 'Resume motion';
    document.body.dataset.ppcMotion = motionEnabled && motionPreference.matches && !document.hidden ? 'on' : 'off';
  }

  motionButton.addEventListener('click', () => {
    motionEnabled = !motionEnabled;
    syncMotion();
  });
  motionPreference.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  syncMotion();

  const heroObserver = new IntersectionObserver(([entry]) => {
    hero.toggleAttribute('data-in-view', entry.isIntersecting);
  });
  heroObserver.observe(hero);

  const stepObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.setAttribute('data-seen', '');
      observer.unobserve(entry.target);
    }
  }, { threshold: .35 });
  document.querySelectorAll('.ppc-process li').forEach(step => stepObserver.observe(step));

  const goals = document.querySelector('.ppc-goals');
  const routes = document.querySelectorAll('.ppc-route');
  const goalStatus = document.querySelector('[data-goal-status]');

  function showGoal(goal, announce = false) {
    for (const route of routes) {
      const selected = route.dataset.goal === goal;
      route.hidden = !selected;
      route.toggleAttribute('data-selected', selected && announce);
      if (selected && announce) {
        goalStatus.textContent = route.querySelector('h3').textContent + ' campaign example shown below.';
      }
    }
  }

  goals.addEventListener('change', event => showGoal(event.target.value, true));
  showGoal(goals.querySelector(':checked').value);
  goals.hidden = false;

  const inputs = document.querySelector('.ppc-inputs');
  const spend = document.querySelector('#ppc-spend');
  const cpc = document.querySelector('#ppc-cpc');
  const rate = document.querySelector('#ppc-rate');
  const spendValue = document.querySelector('#spend-value');
  const cpcValue = document.querySelector('#cpc-value');
  const rateValue = document.querySelector('#rate-value');
  const clicksValue = document.querySelector('#clicks-value');
  const conversionsValue = document.querySelector('#conversions-value');
  const costValue = document.querySelector('#cost-value');
  const modelStatus = document.querySelector('[data-model-status]');
  const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const approximate = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 });

  function updateModel() {
    const clicks = spend.valueAsNumber / cpc.valueAsNumber;
    const conversionRate = rate.valueAsNumber / 100;
    spendValue.textContent = rupees.format(spend.valueAsNumber);
    cpcValue.textContent = rupees.format(cpc.valueAsNumber);
    rateValue.textContent = rate.value + '%';
    spend.setAttribute('aria-valuetext', spend.value + ' rupees');
    cpc.setAttribute('aria-valuetext', cpc.value + ' rupees');
    rate.setAttribute('aria-valuetext', rate.value + ' percent');
    clicksValue.textContent = approximate.format(clicks);
    conversionsValue.textContent = approximate.format(clicks * conversionRate);
    costValue.textContent = rupees.format(cpc.valueAsNumber / conversionRate);
  }

  inputs.addEventListener('input', updateModel);
  inputs.addEventListener('change', () => {
    modelStatus.textContent = 'Illustrative estimates: ' + clicksValue.textContent + ' clicks and ' +
      conversionsValue.textContent + ' conversions per day, at ' + costValue.textContent + ' per conversion.';
  });
  updateModel();
  document.querySelector(".ppc-model-fallback").hidden = true;
  inputs.hidden = false;
})();
