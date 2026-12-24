import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 *  أطلس الجسم — سنتر العريبي
 *  Models: BodyParts3D (DBCLS), CC BY 4.0
 * ------------------------------------------------------------------ */

const $ = (id) => document.getElementById(id);
const canvas = $('gl');

let catalog = null;
let half = 1;
const structures = new Map();      // id -> entry (from catalog)
const systemState = new Map();     // systemId -> {loaded, loading, group, meshes:[]}

const scene = new THREE.Scene();
const body = new THREE.Group();    // holds every loaded system, centred at origin
scene.add(body);

const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 20);

const renderer = new THREE.WebGLRenderer({
  canvas, antialias: window.devicePixelRatio < 1.6, alpha: true, powerPreference: 'high-performance'
});
renderer.setClearColor(0x000000, 0);

// lighting: soft, cheap, no shadows
const hemi = new THREE.HemisphereLight(0xdfefff, 0x33404f, 1.15);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 1.5);
key.position.set(2.2, 3.2, 3.4);
scene.add(key);
const fill = new THREE.DirectionalLight(0x9fc4ff, 0.55);
fill.position.set(-2.6, 1.2, -2.2);
scene.add(fill);

/* ------------------------------ camera orbit ----------------------- */
const cam = { theta: 0.38, phi: 1.42, dist: 2.6, target: new THREE.Vector3(0, 0, 0) };
const DEF = { theta: 0.38, phi: 1.42, dist: 2.6 };

function applyCamera() {
  const sp = Math.sin(cam.phi), cp = Math.cos(cam.phi);
  camera.position.set(
    cam.target.x + cam.dist * sp * Math.sin(cam.theta),
    cam.target.y + cam.dist * cp,
    cam.target.z + cam.dist * sp * Math.cos(cam.theta)
  );
  camera.lookAt(cam.target);
  needsRender = true;
}

let needsRender = true;
let idleFrames = 0;

/* ------------------------------ pointers --------------------------- */
const pts = new Map();
let lastDist = 0, moved = 0, downAt = 0, last = null;

canvas.addEventListener('pointerdown', (e) => {
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
  moved = 0; downAt = performance.now();
  last = { x: e.clientX, y: e.clientY };
  if (pts.size === 2) lastDist = pinchDist();
  hideHint();
});
canvas.addEventListener('pointermove', (e) => {
  if (!pts.has(e.pointerId)) return;
  const p = pts.get(e.pointerId);
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);

  if (pts.size === 1) {
    cam.theta -= dx * 0.0075;
    cam.phi = Math.min(2.72, Math.max(0.32, cam.phi + dy * 0.006));
    applyCamera();
  } else if (pts.size === 2) {
    const d = pinchDist();
    if (lastDist > 0) {
      cam.dist = clamp(cam.dist * (lastDist / d), 0.45, 5.5);
      applyCamera();
    }
    lastDist = d;
  }
});
function endPointer(e) {
  if (!pts.has(e.pointerId)) return;
  const wasTap = pts.size === 1 && moved < 12 && performance.now() - downAt < 420;
  pts.delete(e.pointerId);
  lastDist = 0;
  if (wasTap) pick(e.clientX, e.clientY);
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  cam.dist = clamp(cam.dist * (1 + Math.sign(e.deltaY) * 0.09), 0.45, 5.5);
  applyCamera();
}, { passive: false });

function pinchDist() {
  const [a, b] = [...pts.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------ loaders ---------------------------- */
const raycaster = new THREE.Raycaster();
const pointerV = new THREE.Vector2();

async function loadSystem(id) {
  const st = systemState.get(id);
  if (!st || st.loaded || st.loading) return st?.loading;
  st.loading = true;
  showLoading(true);
  try {
    // models ship gzipped too (about 25% smaller); fall back to the plain file
    let buf = null;
    if (typeof DecompressionStream === 'function') {
      try {
        const gz = await fetch(`models/${id}.bin.gz`);
        if (gz.ok) buf = await new Response(gz.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      } catch (e) { buf = null; }
    }
    if (!buf) {
      const res = await fetch(`models/${id}.bin`);
      buf = await res.arrayBuffer();
    }
    const dv = new DataView(buf);
    const hlen = dv.getUint16(0, true);
    const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 2, hlen)));
    const base = 2 + hlen;

    let pOff = base, nOff = 0, iOff = 0;
    // offsets in the header are relative to their own section; compute section starts
    const posStart = base;
    let posBytes = 0, nrmBytes = 0, idxBytes = 0;
    for (const s of header.structures) {
      posBytes = Math.max(posBytes, s.pos + s.v * 6);
      nrmBytes = Math.max(nrmBytes, s.nrm + s.v * 3);
      idxBytes = Math.max(idxBytes, s.idx + s.t * 3 * s.dt);
    }
    const nrmStart = posStart + posBytes;
    const idxStart = nrmStart + nrmBytes;

    const group = new THREE.Group();
    for (const s of header.structures) {
      const meta = structures.get(s.id);
      if (!meta) continue;
      const pos = new Float32Array(s.v * 3);
      const sp = new Int16Array(buf.slice(posStart + s.pos, posStart + s.pos + s.v * 6));
      for (let i = 0; i < s.v * 3; i++) pos[i] = (sp[i] / 32767) * half;

      const nrm = new Float32Array(s.v * 3);
      const sn = new Int8Array(buf.slice(nrmStart + s.nrm, nrmStart + s.nrm + s.v * 3));
      for (let i = 0; i < s.v * 3; i++) nrm[i] = Math.max(-1, sn[i] / 127);

      const idx = s.dt === 2
        ? new Uint16Array(buf.slice(idxStart + s.idx, idxStart + s.idx + s.t * 3 * 2))
        : new Uint32Array(buf.slice(idxStart + s.idx, idxStart + s.idx + s.t * 3 * 4));

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingSphere();

      const mat = new THREE.MeshLambertMaterial({
        color: new THREE.Color(meta.color),
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.id = s.id;
      mesh.renderOrder = meta.system === 'skeleton' ? 0 : 1;
      group.add(mesh);
      st.meshes.push(mesh);
      // remember the structure centre in body space (normalised units)
      meta._center = new THREE.Vector3(meta.center[0], meta.center[1], meta.center[2]);
    }
    group.visible = true;
    body.add(group);
    st.group = group;
    st.loaded = true;
    applyExplode();
    if (xrayOn) applyXray();
    needsRender = true;
  } catch (err) {
    console.error('load failed', id, err);
  } finally {
    st.loading = false;
    showLoading(false);
  }
}

/* ------------------------------ selection -------------------------- */
let selected = null;

function pick(cx, cy) {
  const r = canvas.getBoundingClientRect();
  pointerV.x = ((cx - r.left) / r.width) * 2 - 1;
  pointerV.y = -((cy - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointerV, camera);
  const hits = raycaster.intersectObjects(body.children, true);
  for (const h of hits) {
    if (h.object.visible && h.object.material.opacity > 0.35) {
      select(h.object.userData.id);
      return;
    }
  }
  select(null);
}

function resetFade() {
  for (const st of systemState.values()) {
    if (!st.group) continue;
    for (const mm of st.meshes) {
      if (structures.get(mm.userData.id).system === 'skeleton') continue;
      mm.material.opacity = 1;
      mm.material.depthWrite = true;
      mm.material.needsUpdate = true;
    }
  }
}

function select(id) {
  if (selected === id) return;
  if (selected) {
    const m = meshOf(selected);
    if (m) m.material.emissive.setHex(0x000000);
  }
  resetFade();
  selected = id;
  if (!id) {
    $('card').hidden = true;
    try { if (location.hash.indexOf('#o/') === 0) history.replaceState(null, '', location.pathname); } catch (e) {}
    const sk0 = systemState.get('skeleton');
    if (sk0 && sk0.group && !xrayOn) {
      for (const b of sk0.meshes) { b.material.opacity = 1; b.material.depthWrite = true; b.material.needsUpdate = true; }
    }
    needsRender = true;
    return;
  }
  const meta = structures.get(id);
  const m = meshOf(id);
  if (m) { m.material.emissive.copy(m.material.color).multiplyScalar(0.45); m.material.needsUpdate = true; }
  // an organ inside another organ (a valve inside the heart, the lens inside the eye):
  // fade its neighbours in the same system so the student can see it
  const sib = systemState.get(meta.system);
  if (sib && sib.group && meta.system !== 'skeleton') {
    for (const b of sib.meshes) {
      if (b.userData.id === id) continue;
      b.material.opacity = 0.3;
      b.material.depthWrite = false;
      b.material.needsUpdate = true;
    }
  }
  // an organ inside the body: let the bones go see-through so it is visible
  const inside = meta.system !== 'skeleton';
  const sk = systemState.get('skeleton');
  if (sk && sk.group) {
    for (const b of sk.meshes) {
      b.material.opacity = inside ? 0.2 : 1;
      b.material.depthWrite = !inside;
      b.material.needsUpdate = true;
    }
  }
  $('cardAr').textContent = meta.ar;
  $('cardEn').textContent = meta.en;
  $('cardDesc').textContent = meta.desc;
  $('cardSystem').textContent = systemAr(meta.system);
  let dis = document.getElementById('cardDiseases');
  if (!dis) {
    dis = document.createElement('p');
    dis.id = 'cardDiseases';
    dis.style.cssText = 'font-size:13px;line-height:1.6;color:#dbe6f2;border:1px dashed var(--line);border-radius:11px;padding:8px 11px;margin-top:8px';
    $('cardDesc').insertAdjacentElement('afterend', dis);
  }
  if (meta.diseases) {
    dis.innerHTML = '<b style="color:#ff9c8a">أمراض شائعة: </b>' + meta.diseases;
    dis.hidden = false;
  } else {
    dis.hidden = true;
  }
  cardThumb(meta);
  // deep link: /atlas/#o/<id> so a teacher can send a student straight to an organ
  try { history.replaceState(null, '', '#o/' + encodeURIComponent(id)); } catch (e) {}
  let sh = document.getElementById('cardShare');
  if (!sh) {
    sh = document.createElement('button');
    sh.id = 'cardShare';
    sh.className = 'ghostbtn';
    sh.style.cssText = 'font-size:12px;padding:6px 10px;border-radius:9px;margin:0 0 0 6px';
    sh.textContent = '🔗 انسخ لينك العضو';
    sh.addEventListener('click', async () => {
      const url = location.origin + location.pathname + '#o/' + encodeURIComponent(selected);
      try {
        await navigator.clipboard.writeText(url);
        sh.textContent = '✓ اتنسخ';
      } catch (e) {
        sh.textContent = url;
      }
      setTimeout(() => { sh.textContent = '🔗 انسخ لينك العضو'; }, 1800);
    });
    const f = document.querySelector('#card .cardfoot');
    if (f) f.appendChild(sh);
  }
  let oq = document.getElementById('cardOrganQuiz');
  if (!oq) {
    oq = document.createElement('button');
    oq.id = 'cardOrganQuiz';
    oq.className = 'ghostbtn';
    oq.style.cssText = 'font-size:12px;padding:6px 10px;border-radius:9px;margin:0 0 0 6px';
    oq.textContent = '🎯 اختبرني على العضو';
    oq.dataset.base = '🎯 اختبرني على العضو';
    oq.addEventListener('click', () => startOrganQuiz(selected));
    const f2 = document.querySelector('#card .cardfoot');
    if (f2) f2.appendChild(oq);
  }
  if (oq) {
    let b0 = 0;
    try { b0 = Number(localStorage.getItem('atlasOQ:' + id) || 0); } catch (e) {}
    oq.textContent = b0 ? '🎯 اختبرني (أحسن: ' + b0 + '/2)' : '🎯 اختبرني على العضو';
  }
  const les = lessonFor(meta);
  const lessonA = $('cardLesson');
  if (les) {
    lessonA.href = CENTER + '#/lesson/' + les.slug;
    lessonA.textContent = 'شرح الدرس: ' + les.ar + ' ←';
    lessonA.hidden = false;
    let note = document.getElementById('cardGuestNote');
    if (!note) {
      note = document.createElement('p');
      note.id = 'cardGuestNote';
      note.style.cssText = 'font-size:11px;line-height:1.5;color:#9fb0c4;margin-top:6px;padding:0';
      note.textContent = 'لو ظهرت صفحة تسجيل دخول: اختار «تصفح المنصة كزائر من غير حساب».';
      const foot = lessonA.closest('.cardfoot') || lessonA;
      foot.insertAdjacentElement('afterend', note);
    }
    note.hidden = false;
  } else {
    lessonA.hidden = true;
    const n = document.getElementById('cardGuestNote');
    if (n) n.hidden = true;
  }
  $('card').hidden = false;
  needsRender = true;
  hideHint();
}

function meshOf(id) {
  for (const st of systemState.values()) {
    if (!st.meshes) continue;
    const m = st.meshes.find((x) => x.userData.id === id);
    if (m) return m;
  }
  return null;
}
const systemAr = (sid) => (catalog.systems.find((s) => s.id === sid) || {}).ar || '';

/* ------------------------------------------------------------------ *
 *  صور الأعضاء: شيت صور واحد (اتعمل من نفس الموديلات) بيتقص بالموضع
 * ------------------------------------------------------------------ */
const THUMB = { cols: 8, rows: 14, url: 'img/organs.webp?v=29' };
const thumbIndex = new Map();

function ensureThumbStyles() {
  if (document.getElementById('thumbStyle')) return;
  const st = document.createElement('style');
  st.id = 'thumbStyle';
  st.textContent = [
    '.cardthumb{position:absolute;top:48px;left:14px;width:96px;height:96px;border-radius:16px;',
    'background:#0e1926 center/' + (THUMB.cols * 100) + '% ' + (THUMB.rows * 100) + '% no-repeat;border:1px solid var(--line);',
    'background-image:url(' + THUMB.url + ')}',
    '#cardAr,#cardEn,#cardDesc{padding-left:108px}',
    '.allquiz{background:var(--accent)!important;color:#07231a!important;font-weight:800}',
    '.rthumb{width:34px;height:34px;border-radius:9px;flex:none;background:#0e1926 center/' + (THUMB.cols * 100) + '% ' + (THUMB.rows * 100) + '% no-repeat;',
    'border:1px solid var(--line);background-image:url(' + THUMB.url + ')}',
  ].join('');
  document.head.appendChild(st);
}

function thumbPos(el, i) {
  const col = i % THUMB.cols;
  const row = Math.floor(i / THUMB.cols);
  el.style.backgroundPosition = ((col / (THUMB.cols - 1)) * 100).toFixed(2) + '% ' + ((row / (THUMB.rows - 1)) * 100).toFixed(2) + '%';
}

function cardThumb(meta) {
  let t = document.getElementById('cardThumb');
  if (!t) {
    ensureThumbStyles();
    t = document.createElement('div');
    t.id = 'cardThumb';
    t.className = 'cardthumb';
    $('card').appendChild(t);
  }
  const i = thumbIndex.get(meta.id);
  if (i === undefined) { t.hidden = true; return; }
  t.hidden = false;
  thumbPos(t, i);
}

/* ------------------------------------------------------------------ *
 *  دروس المنصة — الصيغة الحقيقية: #/lesson/<slug> (اتأكدت من الموقع)
 * ------------------------------------------------------------------ */
const CENTER = 'https://aloraiby-center.github.io/center-web/';
const LESSONS = {
  'body-system': { slug: 'body-system', ar: 'الجسم كنظام' },
  'food-chemistry': { slug: 'food-chemistry', ar: 'كيمياء التغذية' },
  microbes: { slug: 'microbes', ar: 'الميكروبات' },
};
// الجهاز اللي بيشرحه درس معيّن؛ وأي عضو تاني بيروح لدرس «الجسم كنظام»
const SYSTEM_LESSON = { digestive: 'food-chemistry', immune: 'microbes' };
const lessonFor = (meta) => LESSONS[SYSTEM_LESSON[meta.system] || 'body-system'] || null;

/* ------------------------------ systems UI ------------------------- */
function buildChips() {
  const wrap = $('chips');
  catalog.systems.forEach((sys) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.setAttribute('aria-pressed', 'false');
    b.dataset.system = sys.id;
    b.innerHTML = `<span class="dot"></span>${sys.ar}`;
    b.addEventListener('click', () => toggleSystem(sys.id));
    wrap.appendChild(b);
    systemState.set(sys.id, { loaded: false, loading: false, group: null, meshes: [] });
  });
}

async function toggleSystem(id) {
  const st = systemState.get(id);
  const btn = document.querySelector(`.chip[data-system="${id}"]`);
  if (!st.loaded) {
    await loadSystem(id);
    if (!st.group) return;
    st.group.visible = true;
    btn.setAttribute('aria-pressed', 'true');
  } else {
    st.group.visible = !st.group.visible;
    btn.setAttribute('aria-pressed', String(st.group.visible));
  }
  if (st.group && !st.group.visible && selected && structures.get(selected).system === id) select(null);
  needsRender = true;
}

/* ------------------------------ explode / xray --------------------- */
const explodeEl = $('explode');
function applyExplode() {
  const t = explodeEl.value / 100;
  for (const st of systemState.values()) {
    if (!st.group) continue;
    for (const m of st.meshes) {
      const c = structures.get(m.userData.id)._center;
      const dir = new THREE.Vector3(c.x, 0, c.z);
      if (dir.lengthSq() < 1e-6) dir.set(0, 0, 0); else dir.normalize();
      m.position.set(dir.x * t * 0.75, 0, dir.z * t * 0.75);
    }
  }
  needsRender = true;
}
explodeEl.addEventListener('input', applyExplode);

let xrayOn = false;
function applyXray() {
  for (const st of systemState.values()) {
    if (!st.group) continue;
    for (const m of st.meshes) {
      const isBone = structures.get(m.userData.id).system === 'skeleton';
      m.material.opacity = xrayOn && isBone ? 0.18 : 1;
      m.material.depthWrite = !(xrayOn && isBone);
      m.material.needsUpdate = true;
    }
  }
  needsRender = true;
}
$('btnXray').addEventListener('click', (e) => {
  xrayOn = !xrayOn;
  e.currentTarget.setAttribute('aria-pressed', String(xrayOn));
  applyXray();
});

$('btnReset').addEventListener('click', () => {
  Object.assign(cam, DEF);
  applyCamera();
  explodeEl.value = 0;
  applyExplode();
  select(null);
});

/* ------------------------------ labels ----------------------------- */
let labelsOn = false;
const labelBox = $('labels');
const labelEls = new Map();

$('btnLabels').addEventListener('click', (e) => {
  labelsOn = !labelsOn;
  e.currentTarget.setAttribute('aria-pressed', String(labelsOn));
  labelBox.style.display = labelsOn ? '' : 'none';
  if (!labelsOn) { labelEls.forEach((el) => el.remove()); labelEls.clear(); }
  needsRender = true;
});

function updateLabels() {
  if (!labelsOn) return;
  const r = canvas.getBoundingClientRect();
  const v = new THREE.Vector3();
  const seen = new Set();
  const placed = [];
  for (const st of systemState.values()) {
    if (!st.group || !st.group.visible) continue;
    for (const m of st.meshes) {
      const id = m.userData.id;
      const meta = structures.get(id);
      v.copy(meta._center).multiplyScalar(1).add(m.position);
      v.project(camera);
      if (v.z > 1) continue;
      const x = (v.x * 0.5 + 0.5) * r.width;
      const y = (-v.y * 0.5 + 0.5) * r.height;
      if (x < 6 || y < 6 || x > r.width - 6 || y > r.height - 6) continue;
      // keep labels readable: skip one that would land on top of another
      const w = meta.ar.length * 7 + 16;
      const box = [x - w / 2, y - 11, x + w / 2, y + 11];
      if (placed.some((b) => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) continue;
      placed.push(box);
      seen.add(id);
      let el = labelEls.get(id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'lbl';
        el.textContent = meta.ar;
        labelBox.appendChild(el);
        labelEls.set(id, el);
      }
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.opacity = id === selected ? 1 : 0.82;
    }
  }
  labelEls.forEach((el, id) => { if (!seen.has(id)) { el.remove(); labelEls.delete(id); } });
}

/* ------------------------------ search ----------------------------- */
const norm = (s) => (s || '')
  .replace(/[\u064B-\u0652\u0670]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/[ؤئ]/g, 'ء').toLowerCase().trim();

ensureThumbStyles();
const searchInput = $('search');
const resultsEl = $('results');

$('btnSearch').addEventListener('click', () => {
  const w = $('searchWrap');
  w.hidden = !w.hidden;
  if (!w.hidden) { searchInput.focus(); hideHint(); renderResults(''); }
});
$('searchClose').addEventListener('click', () => {
  $('searchWrap').hidden = true;
  resultsEl.innerHTML = '';
  searchInput.value = '';
});

searchInput.addEventListener('input', () => renderResults(searchInput.value));

function renderResults(raw) {
  const q = norm(raw);
  resultsEl.innerHTML = '';
  // with no query, show every organ so students can browse the whole atlas
  const hits = q.length < 1
    ? catalog.structures
    : catalog.structures.filter((s) => norm(s.ar).includes(q) || norm(s.en).includes(q) || norm(s.diseases || '').includes(q) || norm(s.desc || '').includes(q)).slice(0, 12);
  for (const s of hits) {
    const li = document.createElement('li');
    li.innerHTML = '<span class="rthumb" aria-hidden="true"></span><b>' + s.ar + '</b><small>' + s.en + '</small>';
    thumbPos(li.querySelector('.rthumb'), thumbIndex.get(s.id) || 0);
    li.addEventListener('click', async () => {
      $('searchWrap').hidden = true;
      resultsEl.innerHTML = '';
      searchInput.value = '';
      const st = systemState.get(s.system);
      if (!st.loaded) await loadSystem(s.system);
      st.group.visible = true;
      document.querySelector(`.chip[data-system="${s.system}"]`).setAttribute('aria-pressed', 'true');
      select(s.id);
      focusOn(s);
    });
    resultsEl.appendChild(li);
  }
}

function focusOn(s) {
  const c = s._center;
  if (!c) return;
  const d = new THREE.Vector3(c.x, c.y, c.z);
  cam.target.copy(d);
  cam.target.y -= 0.12;   // keep the organ above the info card
  cam.dist = 1.35;
  applyCamera();
}


/* ------------------------------ quiz ------------------------------- */
let quizData = null;
const Q = { system: null, list: [], i: 0, score: 0 };

async function openQuiz() {
  $('quiz').hidden = false;
  $('quizPick').hidden = false;
  $('quizPlay').hidden = true;
  $('quizEnd').hidden = true;
  $('quizTitle').textContent = 'اختبر نفسي — اختار جهاز';
  if (!quizData) {
    try { quizData = await (await fetch('data/quiz.json')).json(); }
    catch (e) { quizData = {}; }
  }
  const pick = $('quizPick');
  pick.innerHTML = '';
  const study = document.createElement('button');
  study.textContent = 'اختبرني على ١٠ أعضاء (بالصور)';
  study.className = 'allquiz';
  study.addEventListener('click', startStudy);
  pick.appendChild(study);
  const all = document.createElement('button');
  all.textContent = 'شامل — من كل الأجهزة';
  all.className = 'allquiz';
  all.addEventListener('click', () => startQuiz('__all'));
  pick.appendChild(all);
  catalog.systems.forEach((sys) => {
    if (!quizData[sys.id]) return;
    const b = document.createElement('button');
    b.textContent = sys.ar;
    b.addEventListener('click', () => startQuiz(sys.id));
    pick.appendChild(b);
  });
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function startStudy() {
  const pool = shuffle(catalog.structures).slice(0, 10);
  Q.system = '__study';
  Q.list = pool.map((s) => {
    const others = shuffle(catalog.structures.filter((x) => x.id !== s.id)).slice(0, 3);
    const opts = shuffle([s, ...others]);
    return {
      q: 'العضو اللي في الصورة اسمه إيه؟',
      img: thumbIndex.get(s.id),
      o: opts.map((x) => x.ar),
      a: opts.findIndex((x) => x.id === s.id),
      why: s.ar + ' — ' + systemAr(s.system) + '. ' + (s.desc || ''),
    };
  });
  Q.i = 0; Q.score = 0;
  $('quizPick').hidden = true;
  $('quizEnd').hidden = true;
  $('quizPlay').hidden = false;
  $('quizTitle').textContent = 'اختبرني على ١٠ أعضاء';
  renderQuestion();
}

function startQuiz(systemId) {
  Q.system = systemId;
  if (systemId === '__all') {
    const pool = [];
    Object.keys(quizData).forEach((k) => { pool.push(...(quizData[k] || [])); });
    Q.list = shuffle(pool).slice(0, 12);
  } else {
    Q.list = (quizData[systemId] || []).slice();
  }
  Q.i = 0; Q.score = 0;
  $('quizPick').hidden = true;
  $('quizEnd').hidden = true;
  $('quizPlay').hidden = false;
  $('quizTitle').textContent = systemId === '__all' ? 'اختبار شامل' : systemAr(systemId);
  renderQuestion();
}

function renderQuestion() {
  const q = Q.list[Q.i];
  $('quizProg').textContent = `سؤال ${Q.i + 1} من ${Q.list.length}`;
  $('quizScore').textContent = `صح ${Q.score}`;
  let qimg = document.getElementById('quizImg');
  if (!qimg) {
    qimg = document.createElement('div');
    qimg.id = 'quizImg';
    qimg.style.cssText = 'width:230px;height:230px;margin:0 auto 12px;border-radius:14px;border:1px solid var(--line);background:#0e1926 center/' +
      (THUMB.cols * 100) + '% ' + (THUMB.rows * 100) + '% no-repeat;background-image:url(' + THUMB.url + ')';
    $('quizQ').insertAdjacentElement('beforebegin', qimg);
  }
  if (q.img === undefined) { qimg.hidden = true; }
  else { qimg.hidden = false; thumbPos(qimg, q.img); }
  $('quizQ').textContent = q.q;
  $('quizWhy').hidden = true;
  $('quizNext').hidden = true;
  const opts = $('quizOpts');
  opts.innerHTML = '';
  const order = shuffle(q.o.map((_, i) => i));
  Q.right = order.indexOf(q.a);
  order.forEach((origIdx, pos) => {
    const b = document.createElement('button');
    b.textContent = q.o[origIdx];
    b.addEventListener('click', () => answer(pos, b));
    opts.appendChild(b);
  });
}

function answer(idx, btn) {
  const q = Q.list[Q.i];
  const btns = [...$('quizOpts').children];
  btns.forEach((b) => { b.disabled = true; });
  const right = Q.right;
  if (idx === right) {
    btn.classList.add('ok');
    Q.score++;
  } else {
    btn.classList.add('no');
    if (btns[right]) btns[right].classList.add('ok');
  }
  $('quizScore').textContent = `صح ${Q.score}`;
  $('quizWhy').textContent = q.why;
  $('quizWhy').hidden = false;
  const next = $('quizNext');
  next.hidden = false;
  next.textContent = Q.i === Q.list.length - 1 ? 'شوف النتيجة ←' : 'اللي بعده ←';
}

function nextQuestion() {
  if (Q.i < Q.list.length - 1) {
    Q.i++;
    renderQuestion();
  } else {
    $('quizPlay').hidden = true;
    $('quizEnd').hidden = false;
    const total = Q.list.length;
    const pct = Math.round((Q.score / total) * 100);
    if (Q.system === '__organ') {
      let best = 0;
      try {
        best = Number(localStorage.getItem('atlasOQ:' + Q.id) || 0);
        if (Q.score > best) { best = Q.score; localStorage.setItem('atlasOQ:' + Q.id, String(best)); }
      } catch (e) {}
      $('quizResult').textContent = `نتيجتك ${Q.score} من ${total}. ` +
        (Q.score === total ? 'تمام، فاهم وظيفته كويس.' : 'راجع وظيفة العضو في الكارت وارجع جرّب تاني.') +
        (best ? ' · أحسن نتيجة ليك: ' + best + '/' + total : '');
      $('quizAgain').textContent = 'جرّب تاني على نفس العضو';
      return;
    }
    let line = pct === 100 ? 'ممتاز! جاوبت كل حاجة صح.' :
               pct >= 60 ? 'كويس. راجع اللي غلطت فيه وارجع للأطلس.' :
               'محتاج مراجعة. افتح الجهاز في الأطلس واقرا الكارت بتاع كل عضو.';
    let bestLine = '';
    if (Q.system === '__study') {
      try {
        const best = Number(localStorage.getItem('atlasStudyBest') || 0);
        if (Q.score > best) {
          localStorage.setItem('atlasStudyBest', String(Q.score));
          bestLine = ' · أحسن نتيجة ليك لحد دلوقتي: ' + Q.score + '/10';
        } else {
          bestLine = ' · أحسن نتيجة ليك: ' + best + '/10';
        }
      } catch (e) {}
    }
    $('quizResult').textContent = `نتيجتك ${Q.score} من ${total} (${pct}%). ${line}${bestLine}`;
  }
}

/* -------------------- per-organ quick quiz (2 questions) ------------ */
let fqData = null;
async function startOrganQuiz(id) {
  const meta = structures.get(id);
  if (!meta) return;
  if (!fqData) {
    try { const r = await fetch('data/funcquiz.json'); fqData = await r.json(); } catch (e) { fqData = {}; }
  }
  const qs = (fqData[id] || []).slice(0, 2);
  if (!qs.length) return;
  Q.system = '__organ';
  Q.id = id;
  Q.list = qs.map((q) => ({ q: q.q, o: q.o, a: q.a, why: '«' + meta.ar + '»: ' + meta.desc }));
  Q.i = 0; Q.score = 0;
  $('quiz').hidden = false;
  $('quizPick').hidden = true;
  $('quizEnd').hidden = true;
  $('quizPlay').hidden = false;
  $('quizTitle').textContent = 'اختبرني: ' + meta.ar;
  renderQuestion();
}

$('btnQuiz').addEventListener('click', openQuiz);
$('quizClose').addEventListener('click', () => { $('quiz').hidden = true; });
$('quizNext').addEventListener('click', nextQuestion);
$('quizAgain').addEventListener('click', () => { if (Q.system === '__organ' && Q.id) startOrganQuiz(Q.id); else openQuiz(); });

/* ------------------------------ loading UI ------------------------- */
function showLoading(on) { $('loading').hidden = !on; }
let hintTimer = setTimeout(() => $('hint').classList.add('gone'), 7000);
function hideHint() { $('hint').classList.add('gone'); clearTimeout(hintTimer); }

/* ------------------------------ resize + loop ---------------------- */
function resize() {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setSize(r.width, r.height, false);
  camera.aspect = r.width / r.height;
  // keep the whole body in view on tall phones
  cam.dist = DEF.dist * (camera.aspect < 0.75 ? 0.95 : 0.95);
  camera.updateProjectionMatrix();
  applyCamera();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));

function loop() {
  requestAnimationFrame(loop);
  if (needsRender) {
    renderer.render(scene, camera);
    updateLabels();
    needsRender = false;
    idleFrames = 0;
  } else if (idleFrames < 3) {
    // a couple of extra frames settle label positions after a resize
    renderer.render(scene, camera);
    updateLabels();
    idleFrames++;
  }
}

/* ------------------------------ boot ------------------------------- */
(async function boot() {
  const res = await fetch('data/catalog.json');
  catalog = await res.json();
  catalog.structures.forEach((s, i) => thumbIndex.set(s.id, i));
  half = catalog.half;
  catalog.structures.forEach((s) => structures.set(s.id, s));

  // centre the body: use the catalog bounding box of every structure
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  catalog.structures.forEach((s) => {
    const b = s.bbox;
    for (let i = 0; i < 3; i++) {
      lo[i] = Math.min(lo[i], b[i]);
      hi[i] = Math.max(hi[i], b[i + 3]);
    }
  });
  const c = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
  body.position.set(-c[0] * half, -c[1] * half, -c[2] * half);

  buildChips();
  resize();
  loop();

  // open with the skeleton, then the organs that make it useful straight away
  await toggleSystem('skeleton');
  // the rest loads in the background so the first screen is fast on mobile data
  setTimeout(() => {
    ['circulatory', 'respiratory', 'digestive'].forEach((id) => {
      const st = systemState.get(id);
      if (st && !st.loaded) { loadSystem(id).then(() => { if (st.group) st.group.visible = true; document.querySelector(`.chip[data-system="${id}"]`).setAttribute('aria-pressed','true'); needsRender = true; }); }
    });
  }, 1200);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  // open a deep link straight away (shared organ link)
  (async function openDeepLink() {
    const m = /^#o\/(.+)$/.exec(location.hash || '');
    if (!m) return;
    const sid = decodeURIComponent(m[1]);
    const meta = structures.get(sid);
    if (!meta) return;
    const st = systemState.get(meta.system);
    if (st && !st.loaded) { await loadSystem(meta.system); if (st.group) st.group.visible = true; }
    select(sid);
    focusOn(meta);
  })();

  window.__ready = true;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
      .then((reg) => { reg.update().catch(() => {}); })
      .catch(() => {});
  }
})();
