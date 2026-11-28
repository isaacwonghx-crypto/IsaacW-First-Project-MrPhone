const loaderEl  = document.getElementById('loader');
const fillEl    = document.getElementById('ldFill');
const percentEl = document.getElementById('ldPercent');
const textEl    = document.getElementById('ldText');


const MESSAGES = ['Warming up the showroom', 'Polishing the screens', 'Hanging the lights', 'Almost ready'];

let shown = 0;
let ready = false;           
let finished = false;        
const startTime = performance.now();
const MIN_TIME = 2200;      

function tick(now) {
  const elapsed = now - startTime;
  let target = Math.min(elapsed / MIN_TIME, 1) * 100;
  if (!ready) target = Math.min(target, 90);
  if (elapsed < MIN_TIME) target = Math.min(target, 99);
  shown += (target - shown) * 0.12;
  if (target - shown < 0.4) shown = target;

  const n = Math.round(shown);
  percentEl.textContent = String(n).padStart(3, '0') + '%';
  fillEl.style.width = n + '%';
  textEl.textContent = MESSAGES[Math.min(MESSAGES.length - 1, Math.floor(n / 26))];

  if (ready && elapsed >= MIN_TIME && n >= 100) {
    finish();
  } else {
    requestAnimationFrame(tick);
  }
}
requestAnimationFrame(tick);

function finish() {
  if (finished) return;
  finished = true;
  loaderEl.classList.add('is-done');                 
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
  window.dispatchEvent(new Event('loader-done'));
  setTimeout(() => loaderEl.classList.add('is-gone'), 1300);
}

window.addEventListener('showroom-ready', () => { ready = true; });
setTimeout(() => { ready = true; }, 8000);
