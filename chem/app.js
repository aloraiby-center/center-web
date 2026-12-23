/* كيمياء العريبي — أطلس الكيمياء التفاعلي
   بيانات العناصر والتفاعلات في data/ — والواجهة هنا. */

const $ = (id) => document.getElementById(id);
const CENTER = 'https://aloraiby-center.github.io/center-web/';
const LESSON_TITLES = {
  'periodic-table': 'الجدول الدوري لتصنيف العناصر',
  'chemical-equation': 'المعادلة الكيميائية',
  'chemical-reactions': 'التفاعلات الكيميائية',
};

const CATS = {
  alkali: { ar: 'فلز قلوي', color: '#7b3a3f' },
  alkaline: { ar: 'فلز قلوي أرضي', color: '#7d5525' },
  transition: { ar: 'فلز انتقالي', color: '#33506f' },
  post: { ar: 'فلز بعد انتقالي', color: '#2f5763' },
  metalloid: { ar: 'شبه فلز', color: '#356b48' },
  nonmetal: { ar: 'لافلز', color: '#2b6f5f' },
  noble: { ar: 'غاز نبيل', color: '#544a80' },
  lanthanide: { ar: 'لانثانيد', color: '#6e3a56' },
  actinide: { ar: 'أكتينيد', color: '#703f43' },
  unknown: { ar: 'خواص غير مؤكدة', color: '#3a4756' },
};

let elements = [];
let reactions = [];
let byNumber = new Map();
let selected = null;

const sup = (cfg) => String(cfg || '').replace(/([spdf])(\d+)/g, '$1<sup>$2</sup>').replace(/^(\d+)/, '<sup>$1</sup>');
const norm = (s) => String(s || '').trim().toLowerCase();

/* ------------------------------ data ------------------------------ */
async function boot() {
  try {
    const [el, rx] = await Promise.all([
      fetch('data/elements.json').then((r) => r.json()),
      fetch('data/reactions.json').then((r) => r.json()),
    ]);
    elements = el;
    reactions = rx;
  } catch (e) {
    $('pt').innerHTML = '<p class="hintline">مش قادر أحمّل البيانات. جرّب تحديث الصفحة.</p>';
    return;
  }
  byNumber = new Map(elements.map((e) => [e.n, e]));
  buildLegend();
  buildTable();
  buildReactions();
  buildQuiz();
}

/* ------------------------------ table ----------------------------- */
function buildLegend() {
  const wrap = $('legend');
  const seen = new Set(elements.map((e) => e.cat));
  Object.entries(CATS).forEach(([key, c]) => {
    if (!seen.has(key)) return;
    const s = document.createElement('span');
    s.innerHTML = '<i style="background:' + c.color + '"></i>' + c.ar;
    wrap.appendChild(s);
  });
}

function cell(e) {
  const b = document.createElement('button');
  b.className = 'el';
  b.type = 'button';
  b.dataset.cat = e.cat;
  b.dataset.n = e.n;
  b.style.gridColumn = e.x;
  b.style.gridRow = e.y > 8 ? e.y - 1 : e.y;
  b.innerHTML = '<span class="num">' + e.n + '</span><b>' + e.sym + '</b><em>' + e.ar + '</em>';
  b.setAttribute('aria-label', e.ar + ' — ' + e.sym + ' — العدد الذري ' + e.n);
  b.addEventListener('click', () => openCard(e.n));
  return b;
}

function placeholder(col, row, label, target) {
  const d = document.createElement('button');
  d.type = 'button';
  d.className = 'el grp';
  d.style.gridColumn = col;
  d.style.gridRow = row;
  d.innerHTML = '<b>' + label + '</b>';
  d.addEventListener('click', () => {
    const first = elements.find((x) => x.n === target);
    if (first) openCard(first.n);
  });
  return d;
}

function buildTable() {
  const pt = $('pt');
  const frag = document.createDocumentFragment();
  elements.forEach((e) => frag.appendChild(cell(e)));
  frag.appendChild(placeholder(3, 6, '57–71', 57));
  frag.appendChild(placeholder(3, 7, '89–103', 89));
  pt.appendChild(frag);
}

/* ------------------------------ card ------------------------------ */
function openCard(n) {
  const e = byNumber.get(n);
  if (!e) return;
  if (selected) {
    const prev = document.querySelector('.el[data-sel="1"]');
    if (prev) prev.removeAttribute('data-sel');
  }
  selected = n;
  const cellEl = document.querySelector('.el[data-n="' + n + '"]');
  if (cellEl) cellEl.setAttribute('data-sel', '1');

  $('cardSym').textContent = e.sym;
  $('cardSym').style.background = (CATS[e.cat] || CATS.unknown).color;
  $('cardAr').textContent = e.ar;
  $('cardEn').textContent = e.en;
  $('cardNum').textContent = e.n;
  $('cardMass').innerHTML = '<bdi>' + e.m + ' u</bdi>';
  $('cardPhase').textContent = e.ph;
  $('cardCfg').innerHTML = sup(e.cfg) || '—';
  $('cardCat').textContent = (CATS[e.cat] || CATS.unknown).ar;
  $('cardLesson').textContent = 'الدرس: ' + LESSON_TITLES['periodic-table'] + ' ←';
  const use = $('cardUse');
  if (e.use) { use.textContent = e.use; use.hidden = false; } else { use.hidden = true; }
  $('card').hidden = false;
}

function closeCard() {
  $('card').hidden = true;
  if (selected) {
    const prev = document.querySelector('.el[data-sel="1"]');
    if (prev) prev.removeAttribute('data-sel');
  }
  selected = null;
}

/* ------------------------------ search ---------------------------- */
function setupSearch() {
  const input = $('search');
  const list = $('results');
  const open = () => {
    $('searchWrap').hidden = false;
    input.focus();
  };
  const close = () => {
    $('searchWrap').hidden = true;
    list.hidden = true;
    input.value = '';
  };
  $('btnSearch').addEventListener('click', open);
  $('searchClose').addEventListener('click', close);
  input.addEventListener('input', () => {
    const q = norm(input.value);
    if (!q) { list.hidden = true; list.innerHTML = ''; return; }
    const hits = elements.filter((e) => norm(e.ar).includes(q) || norm(e.en).includes(q) || norm(e.sym) === q || norm(e.sym).includes(q)).slice(0, 12);
    list.innerHTML = '';
    if (!hits.length) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'مفيش عنصر بالاسم ده';
      list.appendChild(li);
    } else {
      hits.forEach((e) => {
        const li = document.createElement('li');
        li.innerHTML = '<span>' + e.ar + ' <span class="sym">' + e.sym + '</span></span><span class="sym">' + e.n + '</span>';
        li.addEventListener('click', () => { close(); openCard(e.n); });
        list.appendChild(li);
      });
    }
    list.hidden = false;
  });
}

/* ---------------------------- reactions --------------------------- */
function buildReactions() {
  const types = ['الكل'].concat([...new Set(reactions.map((r) => r.type))]);
  const chips = $('rxChips');
  types.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.textContent = t;
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.addEventListener('click', () => {
      chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      renderRx(t);
    });
    chips.appendChild(b);
  });
  renderRx('الكل');
}

function renderRx(type) {
  const list = $('rxList');
  list.innerHTML = '';
  reactions.filter((r) => type === 'الكل' || r.type === type).forEach((r) => {
    const card = document.createElement('article');
    card.className = 'rx';
    const title = LESSON_TITLES[r.lesson] || '';
    card.innerHTML =
      '<span class="tag">' + r.type + '</span>' +
      '<h3>' + r.ar + '</h3>' +
      '<div class="eq">' + r.eq + '</div>' +
      (r.cond ? '<p class="cond">الظروف: ' + r.cond + '</p>' : '') +
      '<p><b>اللي بتشوفه:</b> ' + r.obs + '</p>' +
      '<p style="margin-top:6px"><b>ليه بيحصل:</b> ' + r.why + '</p>' +
      (title ? '<a href="' + CENTER + '#/lesson/' + r.lesson + '" target="_blank" rel="noopener">الدرس: ' + title + ' ←</a>' : '');
    list.appendChild(card);
  });
}

/* ------------------------------ quiz ------------------------------ */
const QUIZ = [
  { q: 'إيه رمز عنصر الحديد؟', opts: ['Ir', 'Fe', 'Fr', 'F'], a: 1, why: 'الحديد Fe، والرمز جاي من الاسم اللاتيني ferrum.' },
  { q: 'العنصر اللي عدده الذري ١١ هو…', opts: ['الصوديوم', 'البوتاسيوم', 'الماغنسيوم', 'الليثيوم'], a: 0, why: 'الصوديوم Na عدده الذري ١١، ورمزه من كلمة natrium.' },
  { q: 'الغاز النبيل اللي بيتملي بيه البالونات هو…', opts: ['النيون', 'الأرجون', 'الهيليوم', 'الكريبتون'], a: 2, why: 'الهيليوم أخف من الهواء وأمان، فبيستخدم في البالونات والمناطيد.' },
  { q: 'تفاعل حمض مع قاعدة اسمه…', opts: ['احتراق', 'تعادل', 'تحلل', 'ترسيب'], a: 1, why: 'التعادل بينتج ملح وماء، والمحلول بيقرب من pH ٧.' },
  { q: 'نواتج تسخين كربونات الكالسيوم بشدة…', opts: ['CaO + CO₂', 'Ca + O₂', 'Ca(OH)₂', 'CaCl₂ + H₂O'], a: 0, why: 'CaCO₃ → CaO + CO₂، وده أساس صناعة الجير والأسمنت.' },
  { q: 'أكتر غاز موجود في الغلاف الجوي هو…', opts: ['الأكسجين', 'النيتروجين', 'ثاني أكسيد الكربون', 'الأرجون'], a: 1, why: 'النيتروجين حوالي ٧٨٪ من الهواء، والأكسجين حوالي ٢١٪.' },
  { q: 'عند تفاعل الصوديوم مع الماء ينطلق غاز…', opts: ['الأكسجين', 'الكلور', 'الهيدروجين', 'النيتروجين'], a: 2, why: '2Na + 2H₂O → 2NaOH + H₂، والغاز بيتولّع بشرارة.' },
  { q: 'الفلز السائل في درجة حرارة الغرفة هو…', opts: ['الزئبق', 'الرصاص', 'القصدير', 'البروم'], a: 0, why: 'الزئبق سائل، والبروم لافلز سائل — فرق مهم في الامتحان.' },
  { q: 'تفاعل الزنك مع حمض الهيدروكلوريك نوعه…', opts: ['اتحاد', 'تحلل', 'إحلال بسيط', 'تعادل'], a: 2, why: 'الزنك بيحلّ محل الهيدروجين في الحمض: Zn + 2HCl → ZnCl₂ + H₂.' },
  { q: 'عدد عناصر الدورة الأولى في الجدول الدوري…', opts: ['عنصرين', '٨ عناصر', '١٨ عنصر', '٣٢ عنصر'], a: 0, why: 'الدورة الأولى فيها الهيدروجين والهيليوم بس.' },
];

let qi = 0;
let score = 0;
let answered = false;

function buildQuiz() { qi = 0; score = 0; renderQuiz(); }

function renderQuiz() {
  const box = $('quizBox');
  if (qi >= QUIZ.length) {
    box.innerHTML = '<div class="quiz"><div class="score"><b>' + score + ' / ' + QUIZ.length + '</b>' +
      (score === QUIZ.length ? 'ممتاز! كل الإجابات صح.' : score >= 7 ? 'كويس جدًا، راجع اللي غلطت فيه.' : 'راجع الدرس تاني وجرّب مرة كمان.') +
      '</div><button class="next" id="qAgain">جرّب تاني</button></div>';
    $('qAgain').addEventListener('click', buildQuiz);
    return;
  }
  const item = QUIZ[qi];
  answered = false;
  const order = item.opts.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = order[i]; order[i] = order[j]; order[j] = t;
  }
  const rightIdx = order.indexOf(item.a);
  box.innerHTML = '<div class="quiz"><div class="bar"><span>سؤال ' + (qi + 1) + ' من ' + QUIZ.length + '</span><span>' + score + ' نقطة</span></div>' +
    '<p class="q">' + item.q + '</p>' +
    order.map((oi, i) => '<button class="opt" data-i="' + i + '">' + item.opts[oi] + '</button>').join('') +
    '<p class="fb" id="fb"></p><button class="next" id="qNext" hidden>التالي ←</button></div>';

  box.querySelectorAll('.opt').forEach((b) => {
    b.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const i = Number(b.dataset.i);
      const right = i === rightIdx;
      if (right) score += 1;
      b.dataset.state = right ? 'right' : 'wrong';
      if (!right) box.querySelector('.opt[data-i="' + rightIdx + '"]').dataset.state = 'right';
      $('fb').innerHTML = (right ? '<b style="color:#3ddc97">صح ✓</b> ' : '<b style="color:#ff8a7a">غلط ✗</b> ') + item.why;
      const next = $('qNext');
      next.hidden = false;
      next.textContent = qi === QUIZ.length - 1 ? 'شوف النتيجة' : 'التالي ←';
      next.addEventListener('click', () => { qi += 1; renderQuiz(); });
    });
  });
}

/* ------------------------------ views ----------------------------- */
function setupTabs() {
  const tabs = $('tabs');
  tabs.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-view]');
    if (!b) return;
    tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    ['table', 'rx', 'quiz'].forEach((v) => { $('view-' + v).hidden = v !== b.dataset.view; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------ start ----------------------------- */
$('cardClose').addEventListener('click', closeCard);
$('cardLesson').addEventListener('click', () => {});
setupSearch();
setupTabs();
boot();

/* offline */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
