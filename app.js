// 星空：隨機撒星
const starField = document.getElementById('stars');
const frag = document.createDocumentFragment();
for (let i = 0; i < 90; i++) {
  const s = document.createElement('span');
  s.className = 'star';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.setProperty('--o', (0.25 + Math.random() * 0.6).toFixed(2));
  s.style.setProperty('--d', (2 + Math.random() * 4).toFixed(1) + 's');
  const size = Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1;
  s.style.width = s.style.height = size + 'px';
  frag.appendChild(s);
}
starField.appendChild(frag);

// 滑鼠高光 + 卡片微傾斜（手機觸控則跟著手指）
const card = document.getElementById('card');
const root = document.documentElement;
const fine = matchMedia('(pointer: fine)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function track(clientX, clientY) {
  const r = card.getBoundingClientRect();
  const x = clientX - r.left;
  const y = clientY - r.top;
  root.style.setProperty('--mx', (x / r.width * 100).toFixed(1) + '%');
  root.style.setProperty('--my', (y / r.height * 100).toFixed(1) + '%');
  if (fine && !reduced) {
    const ry = ((x / r.width) - 0.5) * 6;   // 左右 ±3deg
    const rx = (0.5 - (y / r.height)) * 5;  // 上下 ±2.5deg
    card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
  }
}

card.addEventListener('pointermove', e => track(e.clientX, e.clientY));
card.addEventListener('pointerleave', () => {
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
});
