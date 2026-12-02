(() => {
  const root = document.body;
  const preference = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const toggle = document.querySelector('[data-motion-toggle]');
  const active = new Map();
  const played = new WeakSet();
  let enabled = true;
  const allowed = () => enabled && preference.matches && !document.hidden;
  function animate(target, frames, duration) {
    if (!allowed() || !target.animate || target.contains(document.activeElement)) return;
    active.get(target)?.cancel();
    const animation = target.animate(frames, {duration, easing:'cubic-bezier(.2,.7,.2,1)'});
    active.set(target, animation);
    animation.finished.catch(() => {}).finally(() => {
      if (active.get(target) === animation) active.delete(target);
    });
  }
  function update() {
    root.dataset.motion = allowed() ? 'on' : 'off';
    toggle.hidden = !preference.matches;
    toggle.textContent = enabled ? 'Pause motion' : 'Resume motion';
    toggle.setAttribute('aria-pressed', String(!enabled));
    if (!allowed()) active.forEach(animation => animation.cancel());
  }
  toggle.addEventListener('click', () => { enabled = !enabled; update(); });
  preference.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  document.addEventListener('focusin', event => {
    active.forEach((animation, target) => { if (target.contains(event.target)) animation.cancel(); });
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !allowed() || played.has(entry.target)) continue;
        played.add(entry.target);
        animate(entry.target, [{opacity:.75,transform:'translateY(18px)'},{opacity:1,transform:'none'}], 650);
      }
    }, {threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(target => observer.observe(target));
  }
  update();

  const select = document.getElementById('hero-direction');
  const directions = JSON.parse(document.getElementById('hero-data').textContent);
  const art = document.querySelector('.hero-art');
  const title = document.getElementById('visual-title');
  const description = document.getElementById('visual-desc');
  const counter = document.querySelector('.float-top .mono:last-child');
  const keys = Object.keys(directions);
  function choose(key) {
    if (!Object.hasOwn(directions, key)) return;
    const choice = directions[key];
    art.src = choice.src;
    art.alt = choice.alt;
    title.textContent = choice.label;
    description.textContent = choice.description;
    counter.textContent = `${String(keys.indexOf(key)+1).padStart(2,'0')} / ${String(keys.length).padStart(2,'0')}`;
    select.value = key;
    animate(art, [{opacity:.65,transform:'scale(.98)'},{opacity:1,transform:'none'}], 450);
  }
  const url = new URL(location.href);
  if (url.searchParams.has('hero')) choose(url.searchParams.get('hero'));
  select.addEventListener('change', () => {
    choose(select.value);
    const updated = new URL(location.href);
    if (select.value === keys[0]) updated.searchParams.delete('hero');
    else updated.searchParams.set('hero', select.value);
    history.replaceState(null, '', updated);
  });

  const form = document.getElementById('commerce-contact');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const body = [...data].filter(([,value]) => value.trim()).map(([label,value]) => `${label}: ${value.trim()}`).join('\n\n');
    const subject = encodeURIComponent('E-commerce development enquiry');
    const draft = `mailto:contact@logarithmmedia.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    form.querySelector('[role=status]').textContent = 'Your email app should open with your enquiry. Review and send it there.';
    location.href = draft;
  });
})();
