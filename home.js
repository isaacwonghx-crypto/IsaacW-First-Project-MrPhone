import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const canvas    = document.getElementById('stage');
const panel     = document.getElementById('panel');
const budgetBox = document.getElementById('budgetList');
const goBtn     = document.getElementById('goBtn');
const backBtn   = document.getElementById('backBtn');
const veil      = document.getElementById('veil');
const labelEls  = {};
document.querySelectorAll('.label').forEach(el => labelEls[el.dataset.id] = el);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));       
renderer.toneMapping = THREE.ACESFilmicToneMapping;          

const scene  = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100); 
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const key = new THREE.DirectionalLight(0xffe2d0, 1.6); key.position.set(3, 5, 6); scene.add(key);
const rim = new THREE.DirectionalLight(0x8fa8ff, 1.0); rim.position.set(-5, 2, -4); scene.add(rim);

function screenTexture(c1, c2, w, h, kind) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, w, h);         
  grad.addColorStop(0, c1); grad.addColorStop(1, c2);
  g.fillStyle = grad; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.18)';                   
  const n = kind === 'laptop' ? 6 : 4;
  for (let i = 0; i < n * 2; i++) {
    const s = Math.min(w, h) * 0.13;
    const x = w * 0.1 + (i % n) * (s * 1.45);
    const y = h * (i < n ? 0.12 : 0.26);
    g.beginPath(); g.roundRect(x, y, s, s, s * 0.28); g.fill();
  }
  g.fillStyle = 'rgba(255,255,255,.85)';                 
  g.font = `700 ${h * 0.12}px sans-serif`;
  g.fillText('9:41', w * 0.1, h * 0.72);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const screenMat = (c1, c2, w, h, kind) =>
  new THREE.MeshBasicMaterial({ map: screenTexture(c1, c2, w, h, kind), toneMapped: false });

const bodyMat = (color) => new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.28 });

function makePhone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.0, 2.05, 0.12, 4, 0.14), bodyMat(0x2b2f45));
  g.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.95), screenMat('#ff6b4a', '#6a3df0', 256, 540, 'phone'));
  scr.position.z = 0.062; g.add(scr);                                   
  const cam = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 24), bodyMat(0x0c0d14));
  cam.rotation.x = Math.PI / 2; cam.position.set(-0.25, 0.8, -0.08); g.add(cam);   
  return g;
}

function makeTablet() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.95, 2.6, 0.11, 4, 0.12), bodyMat(0x3a3f5c));
  g.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.45), screenMat('#37d6c4', '#2848d8', 400, 540, 'tablet'));
  scr.position.z = 0.057; g.add(scr);
  return g;
}

function makeLaptop() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new RoundedBoxGeometry(2.7, 0.1, 1.8, 3, 0.04), bodyMat(0x4a4f6d));
  base.position.y = -0.55; g.add(base);
  const keys = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.9), new THREE.MeshStandardMaterial({ color: 0x15172a, roughness: 0.8 }));
  keys.rotation.x = -Math.PI / 2; keys.position.set(0, -0.495, 0.15); g.add(keys);

 
  const lid = new THREE.Group();
  lid.position.set(0, -0.5, -0.88);
  lid.rotation.x = -0.18;                                                 
  const shell = new THREE.Mesh(new RoundedBoxGeometry(2.7, 1.75, 0.07, 3, 0.04), bodyMat(0x4a4f6d));
  shell.position.y = 0.88; lid.add(shell);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 1.6), screenMat('#ffb347', '#e0407a', 640, 400, 'laptop'));
  scr.position.set(0, 0.88, 0.04); lid.add(scr);
  g.add(lid);
  g.position.y = 0;
  return g;
}

function radialTexture(inner, outer) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, inner); rg.addColorStop(1, outer);
  g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}
const haloTex   = radialTexture('rgba(255,120,80,0.9)', 'rgba(255,120,80,0)');
const shadowTex = radialTexture('rgba(0,0,0,0.55)', 'rgba(0,0,0,0)');


const DEFS = [
  { id: 'phone',  make: makePhone,  x: -6.2, size: 4.4, base: 0.0 },
  { id: 'tablet', make: makeTablet, x:  0,   size: 5.6, base: 0.0 },
  { id: 'laptop', make: makeLaptop, x:  6.6, size: 5.6, base: 0.0 }
];

const items = DEFS.map((d, i) => {
  const holder = new THREE.Group();         
  const model = d.make();
  holder.add(model);
  holder.position.set(d.x, d.base, 0);
  scene.add(holder);


  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  halo.scale.set(d.size, d.size, 1);
  halo.position.z = -0.6;
  holder.add(halo);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 3.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(d.x, -1.75, 0);
  scene.add(shadow);

  return { ...d, holder, model, halo, shadow, hover: 0, phase: i * 1.7, scale: 1 };
});

let state = 'home';
let focusItem = null;
let hoverItem = null;
let labelHover = null;       
let chosenBudget = null;
let chosenNeeds = [];          
const mouse = new THREE.Vector2(9, 9);        

let portrait = false;
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  portrait = w < 900 || h > w;             
  const k = portrait ? 0.52 : 1;
  items.forEach(it => { it.holder.position.x = it.x * k; it.shadow.position.x = it.x * k; it.k = k; });
}
addEventListener('resize', resize);
resize();

const homePose = () => ({
  pos:  new THREE.Vector3(0, 0.35, portrait ? 26 : 12.5),
  look: new THREE.Vector3(0, -0.1, 0)
});
function focusPose(it) {
  const p = it.holder.position;
  const base = it.id === 'phone' ? 6.4 : it.id === 'tablet' ? 8.2 : 8.8;
  const dist = portrait ? base * 2.0 : base;       
  const look = portrait ? new THREE.Vector3(p.x, p.y - dist * 0.15, 0) : new THREE.Vector3(p.x + 1.7, p.y, 0);
  const pos  = new THREE.Vector3(look.x, look.y + 0.25, dist);
  return { pos, look };
}

let target = homePose();
const camPos  = target.pos.clone();
const camLook = target.look.clone();
camera.position.copy(camPos);

const raycaster = new THREE.Raycaster();
function pick() {
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(items.map(i => i.model), true);   
  if (!hits.length) return null;
  let o = hits[0].object;
  while (o && !items.some(i => i.model === o)) o = o.parent;               
  return items.find(i => i.model === o) || null;
}

canvas.addEventListener('pointermove', e => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});
canvas.addEventListener('pointerleave', () => mouse.set(9, 9));

canvas.addEventListener('click', () => {
  if (state !== 'home') return;
  const it = pick();
  if (it) enterFocus(it);
});

Object.entries(labelEls).forEach(([id, el]) => {
  el.addEventListener('click', () => state === 'home' && enterFocus(items.find(i => i.id === id)));
  el.addEventListener('pointerenter', () => { labelHover = items.find(i => i.id === id); });
  el.addEventListener('pointerleave', () => { labelHover = null; });
});

function setStep(n) {
  document.querySelectorAll('.steps li').forEach(li => {
    const s = +li.dataset.step;
    li.classList.toggle('is-active', s === n);
    li.classList.toggle('is-done', s < n);
  });
}

function enterFocus(it) {
  state = 'focus';
  focusItem = it;
  chosenBudget = null;
  chosenNeeds = [];
  target = focusPose(it);                       
  document.body.classList.add('is-focus');      
  panel.setAttribute('aria-hidden', 'false');
  setStep(2);
  buildBudgets(it.id);
}

function leaveFocus() {
  state = 'home';
  focusItem = null;
  target = homePose();
  document.body.classList.remove('is-focus');
  panel.setAttribute('aria-hidden', 'true');
  setStep(1);
}
backBtn.addEventListener('click', leaveFocus);
addEventListener('keydown', e => { if (e.key === 'Escape' && state === 'focus') leaveFocus(); });


function buildBudgets(id) {
  const dev = DEVICES[id];
  document.getElementById('panelKicker').textContent = 'STEP 2 · ' + dev.name.toUpperCase();
  document.getElementById('panelTitle').textContent = `What is your ${dev.name.toLowerCase()} budget?`;
  budgetBox.innerHTML = '';
  goBtn.disabled = true;
  dev.budgets.forEach(b => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'budget';
    btn.innerHTML = `<span><b>${b.label}</b><small>${b.note}</small></span>`;
    btn.addEventListener('click', () => {
      chosenBudget = b;
      budgetBox.querySelectorAll('.budget').forEach(x => x.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      goBtn.disabled = false;
    });
    budgetBox.appendChild(btn);
  });


  const needBox = document.getElementById('needList');
  needBox.innerHTML = '';
  dev.needs.forEach(id => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'need';
    chip.textContent = NEEDS[id].label;
    chip.addEventListener('click', () => {
      if (chosenNeeds.includes(id)) {
        chosenNeeds = chosenNeeds.filter(n => n !== id);            
      } else {
        chosenNeeds = [...chosenNeeds, id].slice(-2);               
      }
      needBox.querySelectorAll('.need').forEach((el, k) => el.classList.toggle('is-selected', chosenNeeds.includes(dev.needs[k])));
    });
    needBox.appendChild(chip);
  });
}

goBtn.addEventListener('click', () => {
  if (!chosenBudget || !focusItem) return;
  const url = `results.html?type=${focusItem.id}&budget=${chosenBudget.id}&needs=${chosenNeeds.join(',')}`;
  veil.classList.add('on');
  setTimeout(() => { location.href = url; }, 480);
});
addEventListener('pageshow', () => veil.classList.remove('on')); 


const tmp = new THREE.Vector3();
function placeLabels() {
  items.forEach(it => {
    tmp.set(it.holder.position.x, -1.95, 0).project(camera);
    const x = (tmp.x * 0.5 + 0.5) * innerWidth;
    const y = (-tmp.y * 0.5 + 0.5) * innerHeight;
    labelEls[it.id].style.transform = `translate(-50%, 0) translate(${x}px, ${y}px)`;
    labelEls[it.id].classList.toggle('is-hover', hoverItem === it);
  });
}

const clock = new THREE.Clock();
let announced = false;

function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  const t = clock.elapsedTime;
  const ease = (speed) => 1 - Math.exp(-dt * speed);

  if (state === 'home') {
    const fromRay = pick();
    hoverItem = fromRay || labelHover;
    canvas.style.cursor = fromRay ? 'pointer' : 'default';
  } else {
    hoverItem = null;
    canvas.style.cursor = 'default';
  }

  items.forEach(it => {
    it.hover += ((hoverItem === it ? 1 : 0) - it.hover) * ease(8);

    const dimmed = state === 'focus' && focusItem !== it;
    const s = (1 + it.hover * 0.08) * (focusItem === it ? 1.04 : 1);
    it.holder.scale.setScalar(s);

    const bob = Math.sin(t * 0.9 + it.phase) * 0.14;
    it.holder.position.y = it.base + bob;

    it.model.rotation.y = Math.sin(t * 0.5 + it.phase) * (0.28 + it.hover * 0.1) + (it.id === 'phone' ? 0.25 : it.id === 'laptop' ? -0.25 : 0);
    it.model.rotation.x = Math.sin(t * 0.7 + it.phase) * 0.04;

    it.halo.material.opacity = it.hover * (0.85 + Math.sin(t * 3) * 0.1);

    const lift = (bob + 0.14) / 0.28;
    it.shadow.scale.setScalar((1.0 - lift * 0.12) * (it.id === 'tablet' ? 1.25 : 1));
    it.shadow.material.opacity = (dimmed ? 0.4 : 1) * (0.85 - lift * 0.25);
  });

  camPos.lerp(target.pos, ease(3.2));
  camLook.lerp(target.look, ease(3.2));
  camera.position.copy(camPos);
  camera.lookAt(camLook);

  items.forEach(it => {
    const hide = state === 'focus' && focusItem !== it;
    it.holder.visible = true;
    const want = hide ? 0 : 1;
    it.fade = (it.fade ?? 1) + (want - (it.fade ?? 1)) * ease(6);
    it.model.traverse(o => {
      if (o.material && !o.isSprite) {
        o.material.transparent = true;
        o.material.opacity = it.fade;
      }
    });
    it.shadow.visible = it.fade > 0.05;
  });

  placeLabels();
  renderer.render(scene, camera);

  if (!announced) {
    announced = true;
    window.dispatchEvent(new Event('showroom-ready'));
  }
  requestAnimationFrame(frame);
}
frame();
