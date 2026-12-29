(() => {
  const all = (q, el = document) => [...el.querySelectorAll(q)];
  const { pet } = window.pixelPal;
  const her = pet(document.getElementById('her'), 'darling', true);
  const bubble = document.getElementById('bubble');
  const say = (text) => { bubble.textContent = text; };
  const SAYS = {
    mac: ['Your Mac? Good. I like title bars.', 'wave'],
    windows: ['A PC. I can sit on the taskbar, too.', 'celebrate'],
    android: ['Your phone? I fold up small.', 'dance'],
    iphone: ['No app for that one. Text me instead.', 'shrug'],
  };

  function pick(device, speak) {
    all('[data-for]').forEach((e) => { e.hidden = e.dataset.for !== device; });
    all('.picker [data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === device)));
    if (speak) { say(SAYS[device][0]); her.gesture(SAYS[device][1]); }
  }
  all('[data-pick]').forEach((b) => b.addEventListener('click', () => pick(b.dataset.pick, true)));

  const ua = navigator.userAgent;
  // An iPad calls itself a Mac, but no Mac has a touch screen.
  const device = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iphone'
    : /Android/.test(ua) ? 'android' : /Windows/.test(ua) ? 'windows' : 'mac';
  pick(device, false);
  setTimeout(() => her.gesture('wave'), 700);

  // Chrome tells the chip, Safari does not. Then Apple chip stays first: every Mac since 2020 has one.
  navigator.userAgentData?.getHighEntropyValues?.(['architecture']).then(({ architecture }) => {
    if (device !== 'mac' || architecture !== 'x86') return;
    const [arm, intel] = ['arm', 'x86'].map((c) => document.querySelector(`[data-chip="${c}"]`));
    arm.classList.add('quiet');
    intel.classList.remove('quiet');
    intel.after(arm);
  }).catch(() => {});

  all('[data-get]').forEach((a) => a.addEventListener('click', () => {
    say('On my way. The steps are further down.');
    her.gesture('celebrate');
  }));

  const cast = all('#cast button').map((b) => ({ b, p: pet(b.querySelector('.stage'), b.dataset.who, false) }));
  const chosen = (id) => cast.forEach(({ b }) => b.setAttribute('aria-pressed', String(b.dataset.who === id)));
  chosen('darling');
  cast.forEach(({ b, p }) => b.addEventListener('click', () => {
    her.be(b.dataset.who);
    chosen(b.dataset.who);
    say(`${b.textContent.trim()} is here now.`);
    p.gesture('wave');
  }));
})();
