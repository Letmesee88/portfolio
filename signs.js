(() => {
  const signs = [
    ['star', 'Звёздочка'],
    ['cat', 'Манэки-нэко'],
    ['orbit', 'Планета'],
    ['flower', 'Цветок'],
    ['ghost', 'Привидение'],
    ['coin', 'Монета'],
    ['eye', 'Глаз'],
    ['fan', 'Вертушка'],
    ['heart', 'Сердце']
  ];
  // Встроенные SVG доступны и при открытии страницы с диска.
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<g id="star" stroke="currentColor" stroke-width="10"><path d="M32 0v64M0 32h64M9.37 9.37l45.26 45.26M9.37 54.63 54.63 9.37"/></g>
<g id="cat" transform="rotate(-9 32 32)">
<path fill-rule="evenodd" d="M5 26Q3 16 7 4Q10 1 22 13Q32 10 42 13Q54 1 57 4Q61 16 59 26C72 47 54 60 32 60S-8 47 5 26ZM16 35a4 6 0 1 0 8 0 4 6 0 1 0-8 0M40 35a4 6 0 1 0 8 0 4 6 0 1 0-8 0M27 42q5 10 10 0Q32 39 27 42"/>
</g>
<g id="orbit" transform="rotate(-32 32 32)">
  <path d="M10 31a22 22 0 0 1 44 0Q32 41 10 31ZM13 43Q32 48 51 43A22 22 0 0 1 13 43Z"/>
  <path d="M8 24C-14 26-9 43 32 43S78 26 56 24L57 29C74 36 4 41 5 31Q5 30 7 29Z"/>
</g>
<g id="flower" fill-rule="evenodd">
<path d="M32 9C41-6 59 4 52 20C69 20 69 44 52 44C59 60 41 70 32 55C23 70 5 60 12 44C-5 44-5 20 12 20C5 4 23-6 32 9ZM23.5 32a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0"/>
</g>
<g id="ghost" transform="rotate(12 32 32)" fill-rule="evenodd">
  <path d="M6 31C6-6 55-8 56 27Q56 38 62 45C67 54 56 61 48 55Q43 51 39 57Q31 67 23 57Q19 51 14 56C6 63-4 55 2 45Q6 39 6 31ZM17 24a4 6 0 1 0 8 0a4 6 0 1 0-8 0M34 24a4 6 0 1 0 8 0a4 6 0 1 0-8 0M19 34Q29 40 40 34C39 47 20 47 19 34Z"/>
</g>
<g id="coin" transform="rotate(18 32 32)" fill-rule="evenodd">
<path d="M29 2a26 30 0 1 0 .1 0M19 23a3.3 6 0 1 0 6.6 0 3.3 6 0 1 0-6.6 0M32 23a3.3 6 0 1 0 6.6 0 3.3 6 0 1 0-6.6 0M12 34Q29 53 46 34C41 58 17 58 12 34ZM43 3C70 9 70 55 43 61C63 50 63 14 43 3Z"/>
</g>
<g id="eye" fill-rule="evenodd">
  <path d="M0 37Q32-4 64 37Q32 78 0 37ZM17 37a15 15 0 1 0 30 0a15 15 0 1 0-30 0"/>
  <path d="M40 33a9 9 0 1 1-7-5a5 5 0 0 0 7 5"/>
  <path stroke="currentColor" stroke-width="5.5" stroke-linecap="round" d="M32 10V3M17 14l-4-6M47 14l4-6"/>
</g>
<g id="fan">
<path id="blade" d="M32 32C15 26 21 5 46 1Q33 12 32 32Z"/>
<use href="#blade" transform="rotate(60 32 32)"/><use href="#blade" transform="rotate(120 32 32)"/><use href="#blade" transform="rotate(180 32 32)"/><use href="#blade" transform="rotate(240 32 32)"/><use href="#blade" transform="rotate(300 32 32)"/>
</g>
<g id="heart" transform="rotate(-12 32 32)" fill-rule="evenodd">
  <path d="M32 13C19-4 0 7 1 24C2 40 20 55 29 60Q32 62 35 60C44 55 62 40 63 24C64 7 45-4 32 13ZM9 24C8 18 13 12 19 12C23 12 24 17 20 18Q16 19 15 24C14 28 9 28 9 24Z"/>
</g>
  </defs></svg>`);

  const sign = document.querySelector('#sign');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('#toggle');
  const tempo = document.querySelector('#tempo');
  const list = document.querySelector('#list');
  let current = 0;
  let playing = !reduce.matches;
  let delay = 1500;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (playing && !document.hidden) timer = setTimeout(() => show(current + 1), delay);
    toggle.setAttribute('aria-label', playing ? 'Остановить смену знаков' : 'Запустить смену знаков');
    if (list) {
      toggle.querySelector('span').textContent = playing ? 'Пауза' : 'Запустить';
      toggle.querySelector('path').setAttribute('d', playing ? 'M2 1h3.5v12H2ZM8.5 1H12v12H8.5Z' : 'M2 0L14 7 2 14Z');
    }
  }

  function show(index, manual = false) {
    if (manual) playing = false;
    current = (index + signs.length) % signs.length;
    const [id, name] = signs[current];
    if (list) {
      document.querySelector('#label').textContent = name;
      document.querySelector('#num').textContent = String(current + 1).padStart(2, '0') + ' / ' + String(signs.length).padStart(2, '0');
      Array.from(list.children).forEach((el, i) => el.setAttribute('aria-pressed', i === current));
    }
    const last = sign.lastElementChild;
    if (last.getAttribute('href') !== '#' + id) {
      sign.replaceChildren(last);
      last.getAnimations().forEach(a => a.cancel());
      const next = last.cloneNode();
      next.setAttribute('href', '#' + id);
      sign.append(next);
      if (reduce.matches) last.remove();
      else {
        const motion = { easing: 'cubic-bezier(.22,.7,.25,1)', fill: 'both' };
        const out = last.animate([
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'rotate(26deg) scale(.4)', opacity: 0 }
        ], { ...motion, duration: 150 });
        out.onfinish = () => last.remove();
        next.animate([
          { transform: 'rotate(-28deg) scale(.4)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 }
        ], { ...motion, duration: 280, delay: 80 });
      }
    }
    schedule();
  }

  toggle.onclick = () => { playing = !playing; schedule(); };
  if (list) {
    signs.forEach(([id, name], i) => {
      const button = document.createElement('button');
      button.innerHTML = `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><use href="#${id}"/></svg>`;
      button.title = name;
      button.setAttribute('aria-label', name);
      button.onclick = () => show(i, true);
      list.append(button);
    });
    tempo.onclick = () => {
      delay = delay === 2500 ? 4000 : delay === 4000 ? 1500 : 2500;
      tempo.textContent = (delay / 1000).toLocaleString('ru') + ' с';
      schedule();
    };
    document.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        show(current + (event.key === 'ArrowRight' ? 1 : -1), true);
      }
    });
  }
  document.addEventListener('visibilitychange', schedule);
  reduce.onchange = () => { playing = !reduce.matches; schedule(); };
  show(0);
})();
