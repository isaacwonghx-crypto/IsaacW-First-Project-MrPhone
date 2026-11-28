const params = new URLSearchParams(location.search);
const typeKey = DEVICES[params.get('type')] ? params.get('type') : 'phone';
const device  = DEVICES[typeKey];
const budget = device.budgets.find(b => b.id === params.get('budget')) || device.budgets[1];
const needs = (params.get('needs') || '').split(',').filter(n => device.needs.includes(n)).slice(0, 2);
const inBudget = PRODUCTS.filter(p => p.type === typeKey && p.price >= budget.min && p.price < budget.max);
function finalScore(p) {
  if (needs.length === 0) return p.score;
  const needAvg = needs.reduce((sum, n) => sum + p.traits[n], 0) / needs.length;
  return p.score * 0.4 + needAvg * 0.6;
}

const list = [...inBudget].sort((a, b) => finalScore(b) - finalScore(a));


document.getElementById('rKicker').textContent  = 'STEP 3 · ' + device.name;
document.getElementById('rTitle').textContent   = list.length ? `${list.length} ${device.name.toLowerCase()} Picks for You` : 'Nothing in this range yet';
const needText = needs.length ? '. You care about: ' + needs.map(n => NEEDS[n].label).join(', ') : '';
document.getElementById('rSummary').textContent = `Your budget: ${budget.label} (${budget.note})${needText}`;

const money = n => 'RM ' + n.toLocaleString('en-US');

const ICONS = {
  phone:  '<svg viewBox="0 0 80 96"><rect x="22" y="6" width="36" height="84" rx="9"/><circle cx="40" cy="80" r="2.4"/></svg>',
  tablet: '<svg viewBox="0 0 96 96"><rect x="16" y="8" width="64" height="80" rx="9"/><circle cx="48" cy="79" r="2.4"/></svg>',
  laptop: '<svg viewBox="0 0 120 96"><rect x="22" y="20" width="76" height="48" rx="6"/><path d="M8 78H112"/></svg>'
};

const cardsBox = document.getElementById('cards');

if (list.length === 0) {
  cardsBox.innerHTML = '<p class="rEmpty">Try another budget range.</p>';
}

function fitHtml(p) {
  if (needs.length === 0) return '';
  const tags = needs.map(n => `<span class="${p.traits[n] >= 70 ? 'good' : ''}">${NEEDS[n].label} ${p.traits[n]}</span>`);
  return `<p class="fit">${tags.join('')}</p>`;
}

list.forEach((p, i) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.style.setProperty('--i', i);              

  const specRows = p.specs
    .map((value, k) => `<div><dt>${device.specLabels[k]}</dt><dd>${value}</dd></div>`)
    .join('');

  card.innerHTML = `
    ${i === 0 ? '<span class="badge">Top Pick!</span>' : `<span class="badge badgeSoft">No.${i + 1}</span>`}
    <div class="cardArt">${ICONS[typeKey]}</div>
    <h2>${p.name}</h2>
    <p class="price">${money(p.price)}</p>
    ${fitHtml(p)}
    <dl class="specs">${specRows}</dl>
  `;
  cardsBox.appendChild(card);
});

window.addEventListener('pageshow', () => {
  const veil = document.getElementById('veil');
  if (veil) veil.classList.remove('on');
});
