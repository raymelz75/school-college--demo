/* =========================================================
   School / College demo — designed by Raymelz
   Shared layout, portal + results modals, animations, forms
   ========================================================= */

const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  crest: `<svg viewBox="0 0 48 48"><path d="M24 3l17 6v13c0 11-7.5 19.5-17 23C14.5 41.5 7 33 7 22V9z" fill="#13235b"/><path d="M24 6.5l14 5V22c0 9-6 16.3-14 19.5C16 38.3 10 31 10 22V11.5z" fill="none" stroke="#ffc83d" stroke-width="1.6"/><path d="M15 21c3-1.5 6-1.5 9 0v11c-3-1.5-6-1.5-9 0zM33 21c-3-1.5-6-1.5-9 0v11c3-1.5 6-1.5 9 0z" fill="#fff"/><path d="M24 11l1.5 3 3.3.5-2.4 2.3.6 3.2-3-1.6-3 1.6.6-3.2-2.4-2.3 3.3-.5z" fill="#ffc83d"/></svg>`,
  menu: `<svg ${S}><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
  close: `<svg ${S} stroke-width="2.4"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  arrow: `<svg ${S} stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  user: `<svg ${S}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  award: `<svg ${S}><circle cx="12" cy="8" r="6"/><path d="M8.2 13.4L7 22l5-3 5 3-1.2-8.6"/></svg>`,
  card: `<svg ${S}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`,
  check: `<svg ${S} stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>`,
  ig: `<svg ${S}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>`,
  yt: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.8 15.1V8.9L15.5 12z"/></svg>`,
  li: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>`,
  wa: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 01-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zm8.4-18.2A11.8 11.8 0 001.7 17.8L0 24l6.3-1.7a11.8 11.8 0 005.7 1.4A11.8 11.8 0 0020.4 3.6z"/></svg>`
};
const AV = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=160&q=70`;

function header(page) {
  const a = p => (p === page ? ' class="active"' : '');
  const notices = ['Admissions open for 2027–28: Nursery to Class XI', 'Annual Sports Day on 14 November', 'Class X & XII board results: 100% pass for the 12th year', 'Parent–Teacher Meeting on 24 October', 'Winter uniform mandatory from 1 November', 'Science Exhibition winners announced'];
  const tk = notices.map(n => `<a href="index.html#notices">${n}</a>`).join('');
  return `
  <div class="topbar"><div class="wrap">
    <span class="tk-label"><i></i>Notice</span>
    <div class="ticker"><div class="ticker-track">${tk}${tk}</div></div>
    <div class="util">
      <button data-open="portal">${I.user}Parent Portal</button>
      <button data-open="results">${I.award}Results</button>
      <button data-toast="Online fee payment (UPI, cards, net banking) can be enabled on your live site.">${I.card}Pay Fees</button>
    </div>
  </div></div>
  <header class="header" id="header"><div class="wrap">
    <a href="index.html" class="logo"><span class="crest">${I.crest}</span><span><b>Your School Name</b><small>CBSE · Est. 1998</small></span></a>
    <nav class="nav" id="nav">
      <a href="index.html"${a('home')}>Home</a>
      <a href="about.html"${a('about')}>About</a>
      <a href="academics.html"${a('academics')}>Academics</a>
      <a href="admissions.html"${a('admissions')}>Admissions</a>
      <a href="campus.html"${a('campus')}>Campus Life</a>
      <a href="contact.html"${a('contact')}>Contact</a>
      <a href="#" class="m-cta" data-open="portal">Parent Portal</a>
      <a href="#" class="m-cta" data-open="results">Check Results</a>
    </nav>
    <a href="admissions.html#apply" class="btn btn-sun">Apply Now ${I.arrow}</a>
    <button class="menu-toggle" id="menuToggle" aria-label="Menu">${I.menu}</button>
  </div></header>`;
}

function footer() {
  return `
  <footer class="footer"><div class="wrap">
    <div class="f-grid">
      <div>
        <a href="index.html" class="logo"><span class="crest">${I.crest}</span><span><b>Your School Name</b><small>CBSE · Est. 1998</small></span></a>
        <p>A short line about your school goes here: your values, your vision and why parents trust you with their children's future.</p>
        <div class="socials"><a href="#" aria-label="Facebook">${I.fb}</a><a href="#" aria-label="Instagram">${I.ig}</a><a href="#" aria-label="YouTube">${I.yt}</a><a href="#" aria-label="LinkedIn">${I.li}</a></div>
      </div>
      <div><h4>Explore</h4><ul><li><a href="about.html">About Us</a></li><li><a href="academics.html">Academics</a></li><li><a href="campus.html">Campus Life</a></li><li><a href="campus.html#gallery">Gallery</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Admissions</h4><ul><li><a href="admissions.html">Process</a></li><li><a href="admissions.html#fees">Fee Structure</a></li><li><a href="admissions.html#apply">Apply Online</a></li><li><a href="#" data-open="results">Results</a></li><li><a href="#" data-open="portal">Parent Portal</a></li></ul></div>
      <div><h4>Reach Us</h4><ul><li>+91 98765 43210</li><li>admissions@yourschool.edu.in</li><li>School Road, Your Area,<br>Your City – 600001</li><li>Office: Mon–Sat, 8 AM – 4 PM</li></ul></div>
    </div>
    <div class="f-bottom"><span>© ${new Date().getFullYear()} Your School Name. Affiliated to CBSE, New Delhi.</span><span>Demo website designed &amp; developed by <a href="https://raymelz.com/" target="_blank" rel="noopener">Raymelz</a></span></div>
  </div></footer>`;
}

function extras() {
  return `
  <a class="wa" href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20admission%20details" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
  <div class="toast" id="toast"></div>
  <div class="ribbon" id="ribbon">
    <span class="r-text"><b>Demo website by Raymelz.</b> <span>Want a site like this for your school?</span></span>
    <a class="r-go" href="https://wa.me/918681069650?text=Hi%20Raymelz%2C%20I%20saw%20your%20school%20demo%20website.%20I'd%20like%20one%20for%20my%20school." target="_blank" rel="noopener">WhatsApp us</a>
    <button aria-label="Hide" id="ribbonClose">${I.close.replace('<svg', '<svg width="14" height="14"')}</button>
  </div>

  <div class="modal" id="m-portal"><div class="modal-box" id="portalBox"></div></div>
  <div class="modal" id="m-results"><div class="modal-box" id="resultsBox"></div></div>
  <div class="lightbox" id="lightbox">
    <button class="lb-close" aria-label="Close">${I.close}</button>
    <button class="lb-prev" aria-label="Previous"><svg ${S} stroke-width="2.4"><path d="M15 18l-6-6 6-6"/></svg></button>
    <img alt="">
    <button class="lb-next" aria-label="Next"><svg ${S} stroke-width="2.4"><path d="M9 18l6-6-6-6"/></svg></button>
  </div>`;
}

/* ---------- Mount ---------- */
document.getElementById('site-header').outerHTML = header(document.body.dataset.page);
document.getElementById('site-footer').outerHTML = footer() + extras();
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const closeBtn = `<button class="modal-close" data-close aria-label="Close">${I.close}</button>`;

/* ---------- Toast ---------- */
let tt;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------- Header ---------- */
const headerEl = $('#header'), nav = $('#nav');
addEventListener('scroll', () => headerEl.classList.toggle('scrolled', scrollY > 40), { passive: true });
$('#menuToggle').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  $('#menuToggle').innerHTML = open ? I.close : I.menu;
});

/* ---------- Ribbon ---------- */
const ribbon = $('#ribbon');
try { if (sessionStorage.getItem('ribbonHidden')) ribbon.classList.add('hide'); } catch (e) {}
$('#ribbonClose').addEventListener('click', () => { ribbon.classList.add('hide'); try { sessionStorage.setItem('ribbonHidden', '1'); } catch (e) {} });

/* ---------- Hero: split headline into animated words ---------- */
$$('[data-words]').forEach(h => {
  let i = 0;
  const wrapWords = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part.trim()) return frag.append(part);
        const s = document.createElement('span');
        s.className = 'w'; s.textContent = part; s.style.animationDelay = `${0.1 + i++ * 0.08}s`;
        frag.append(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && !n.classList.contains('scribble')) wrapWords(n);
    else if (n.nodeType === 1) { n.classList.add('w'); n.style.animationDelay = `${0.1 + i++ * 0.08}s`; }
  });
  wrapWords(h);
});

/* ---------- Reveal, counters, rings ---------- */
$$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => { c.classList.add('reveal'); c.style.setProperty('--d', `${i * 0.1}s`); }));
const countUp = el => {
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
  const tick = t => {
    const p = Math.min((t - t0) / 1700, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + suf;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.dataset.count) countUp(e.target);
  $$('[data-count]', e.target).forEach(countUp);
  io.unobserve(e.target);
}), { threshold: 0.15 });
$$('.reveal, .stat, .process, [data-count]:not(.stat [data-count])').forEach(el => io.observe(el));
$$('.stat .ring .fg').forEach(c => c.style.setProperty('--off', 339 * (1 - (+c.dataset.pct || 100) / 100)));

/* ---------- Admission countdown ---------- */
const cd = $('#countdown');
if (cd) {
  const end = new Date(cd.dataset.end + 'T23:59:59');
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const s = Math.max(0, Math.floor((end - new Date()) / 1000));
    cd.querySelector('[data-d]').textContent = Math.floor(s / 86400);
    cd.querySelector('[data-h]').textContent = pad(Math.floor((s % 86400) / 3600));
    cd.querySelector('[data-m]').textContent = pad(Math.floor((s % 3600) / 60));
    cd.querySelector('[data-s]').textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);
}

/* ---------- Generic tabs: [data-tabs] > button[data-tab], sibling .tab-panel[data-panel] ---------- */
$$('[data-tabs]').forEach(group => {
  const scope = group.closest('[data-tab-scope]') || group.parentElement;
  $$('button', group).forEach(b => b.addEventListener('click', () => {
    $$('button', group).forEach(x => x.classList.toggle('on', x === b));
    $$('.tab-panel', scope).forEach(p => p.classList.toggle('on', p.dataset.panel === b.dataset.tab));
  }));
});

/* ---------- Notice board (auto-scroll, duplicated list) ---------- */
$$('.board-list').forEach(l => (l.innerHTML += l.innerHTML));
$$('.board-tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.board-tabs button').forEach(x => x.classList.toggle('on', x === b));
  $$('.board-list').forEach(l => l.classList.toggle('on', l.dataset.list === b.dataset.list));
}));

/* ---------- Toppers carousel ---------- */
const tp = $('.toppers');
if (tp) {
  const step = () => tp.querySelector('.topper').offsetWidth + 22;
  $$('[data-tp]').forEach(b => b.addEventListener('click', () => tp.scrollBy({ left: step() * +b.dataset.tp, behavior: 'smooth' })));
  let auto = setInterval(() => {
    if (tp.scrollLeft + tp.clientWidth >= tp.scrollWidth - 5) tp.scrollTo({ left: 0, behavior: 'smooth' });
    else tp.scrollBy({ left: step(), behavior: 'smooth' });
  }, 3500);
  tp.addEventListener('mouseenter', () => clearInterval(auto));
}

/* ---------- Programs flip on tap (touch devices) ---------- */
$$('.flip').forEach(f => f.addEventListener('click', e => { if (!e.target.closest('a')) f.classList.toggle('flipped'); }));

/* ---------- FAQ ---------- */
$$('.faq-item.open .faq-a').forEach(a => (a.style.maxHeight = a.scrollHeight + 'px'));
document.addEventListener('click', e => {
  const q = e.target.closest('.faq-q');
  if (!q) return;
  const it = q.parentElement, open = it.classList.contains('open');
  $$('.faq-item', it.parentElement).forEach(x => { x.classList.remove('open'); x.querySelector('.faq-a').style.maxHeight = 0; });
  if (!open) { it.classList.add('open'); it.querySelector('.faq-a').style.maxHeight = it.querySelector('.faq-a').scrollHeight + 'px'; }
});

/* ---------- Gallery filter + lightbox ---------- */
$$('.g-filters button').forEach(b => b.addEventListener('click', () => {
  $$('.g-filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.g-item').forEach(g => g.classList.toggle('hide', b.dataset.f !== 'all' && g.dataset.cat !== b.dataset.f));
}));
const lb = $('#lightbox'), lbImg = $('img', lb);
let lbList = [], lbI = 0;
const lbShow = i => { lbI = (i + lbList.length) % lbList.length; lbImg.src = $('img', lbList[lbI]).src.replace(/w=\d+/, 'w=1400'); lbImg.style.animation = 'none'; lbImg.offsetHeight; lbImg.style.animation = ''; };
$$('.g-item').forEach(g => g.addEventListener('click', () => { lbList = $$('.g-item:not(.hide)'); lb.classList.add('show'); lbShow(lbList.indexOf(g)); }));
$('.lb-close', lb).onclick = () => lb.classList.remove('show');
$('.lb-prev', lb).onclick = e => { e.stopPropagation(); lbShow(lbI - 1); };
$('.lb-next', lb).onclick = e => { e.stopPropagation(); lbShow(lbI + 1); };
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('show'); });

/* ---------- Document checklist ---------- */
const docs = $$('.docs li');
const docsBar = $('.docs-progress i');
docs.forEach(li => {
  li.prepend(Object.assign(document.createElement('i'), { textContent: '✓' }));
  li.addEventListener('click', () => {
    li.classList.toggle('ok');
    const done = docs.filter(d => d.classList.contains('ok')).length;
    docsBar.style.width = `${(done / docs.length) * 100}%`;
    if (done === docs.length) toast('All documents ready. You can apply now! 🎉');
  });
});

/* ---------- Confetti ---------- */
function confetti() {
  const box = Object.assign(document.createElement('div'), { className: 'confetti' });
  const colors = ['#ffc83d', '#ff6b57', '#4fb3ff', '#2bc48a', '#13235b'];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement('i');
    c.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % 5]};animation-duration:${2 + Math.random() * 2.5}s;animation-delay:${Math.random() * .6}s;transform:rotate(${Math.random() * 360}deg)`;
    box.append(c);
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 5500);
}

/* ---------- Multi-step application form ---------- */
const apply = $('#applyForm');
if (apply) {
  const steps = $$('.a-step', apply), bars = $$('.apply-steps > div');
  let cur = 0;
  const show = n => {
    cur = n;
    steps.forEach((s, i) => s.classList.toggle('on', i === n));
    bars.forEach((b, i) => { b.classList.toggle('on', i === n); b.classList.toggle('done', i < n); });
    if (n === steps.length - 1) {
      const f = apply.elements;
      $('#reviewBox').innerHTML = [['Student', f.sname.value], ['Applying for', f.sclass.value], ['Date of birth', f.dob.value], ['Gender', f.gender.value],
        ['Parent', f.pname.value], ['Phone', f.phone.value], ['Email', f.email.value || '–'], ['Previous school', f.prev.value || '–']]
        .map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
    }
  };
  apply.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) {
      const inputs = $$('input, select', steps[cur]);
      if (inputs.every(i => i.reportValidity())) show(cur + 1);
    }
    if (e.target.closest('[data-prev]')) show(cur - 1);
  });
  apply.addEventListener('submit', e => {
    e.preventDefault();
    if (!$$('input, select', steps[cur]).every(i => i.reportValidity())) return;
    const id = 'ADM' + new Date().getFullYear() + Math.floor(1000 + Math.random() * 9000);
    apply.style.display = 'none';
    const ok = $('#applyOk');
    $('[data-app-id]', ok).textContent = id;
    $('[data-app-name]', ok).textContent = apply.elements.sname.value.split(' ')[0];
    ok.classList.add('show');
    confetti();
  });
}

/* ---------- Simple forms (contact / enquiry) ---------- */
$$('.js-form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.style.display = 'none';
  f.nextElementSibling.classList.add('show');
}));

/* ---------- Parent portal (demo) ---------- */
function portalLogin() {
  $('#portalBox').innerHTML = `${closeBtn}
    <h3>Parent Portal</h3><p class="sub">Track attendance, fees, homework and exam results in one place.</p>
    <div class="demo-creds">Demo login is pre-filled. Just click "Sign in".</div>
    <form id="portalForm" class="form-grid">
      <div class="field full"><label>Admission number</label><input value="YS2024-0458" required></div>
      <div class="field full"><label>Password</label><input type="password" value="demo1234" required></div>
      <div class="field full"><button class="btn btn-navy" type="submit">Sign in ${I.arrow}</button></div>
    </form>
    <div class="note" style="margin-top:18px"><b>Raymelz note:</b> A real parent portal is an add-on we can build for your school.</div>`;
  $('#portalForm').addEventListener('submit', e => {
    e.preventDefault();
    $('#portalBox').innerHTML = `${closeBtn}<div class="loader"></div><p class="sub" style="text-align:center">Loading dashboard…</p>`;
    setTimeout(portalDash, 900);
  });
}
function portalDash() {
  const box = $('#portalBox');
  box.parentElement.querySelector('.modal-box').classList.add('wide');
  const ring = (pct, color) => `<svg class="mini-ring" viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" stroke="#e9e4d6"/><circle cx="35" cy="35" r="28" stroke="${color}" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="176" transform="rotate(-90 35 35)" data-ring="${176 * (1 - pct / 100)}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.2,.7,.2,1)"/></svg>`;
  box.innerHTML = `${closeBtn}
    <div class="dash-head"><img src="${AV('1594608661623-aa0bd3a69d98')}" alt=""><div><h3>Hi, Mrs. Sharma 👋</h3><span>Aarav Sharma · Class VI-B · Roll No. 14</span></div></div>
    <div class="dash-grid">
      <div class="dash-card">${ring(94, '#2bc48a')}<small>Attendance</small><b>94%</b></div>
      <div class="dash-card">${ring(88, '#4fb3ff')}<small>Last exam</small><b>88%</b></div>
      <div class="dash-card" style="background:#fff6df;border-color:#f3e2b0"><small>Fee due</small><b>₹18,500</b><br><button class="btn btn-sun btn-sm" style="margin-top:8px" data-toast="UPI / card payment gateway can be connected on your live site.">Pay now</button></div>
    </div>
    <div class="dash-two">
      <div class="dash-card"><small>Today's homework</small><ul class="dash-list">
        <li>Maths: Ex 4.2, Q1–10 <span class="tag" style="background:#ffe4df;color:#ff6b57">Due tmrw</span></li>
        <li>English: Essay on "My Hero" <span class="tag" style="background:#fff1c7;color:#b07d00">Fri</span></li>
        <li>Science: Draw plant cell <span class="tag" style="background:#dcf6ec;color:#16996a">Done</span></li></ul></div>
      <div class="dash-card"><small>Upcoming</small><ul class="dash-list">
        <li>Parent–Teacher Meeting <span class="tag" style="background:#e2f2ff;color:#1d86d6">24 Oct</span></li>
        <li>Half-yearly exams begin <span class="tag" style="background:#e4e8f7;color:#13235b">2 Dec</span></li>
        <li>Annual Sports Day <span class="tag" style="background:#ffe4df;color:#ff6b57">14 Nov</span></li></ul></div>
    </div>`;
  requestAnimationFrame(() => setTimeout(() => $$('[data-ring]', box).forEach(c => (c.style.strokeDashoffset = c.dataset.ring)), 60));
}

/* ---------- Results lookup (demo) ---------- */
function resultsForm() {
  $('#resultsBox').classList.remove('wide');
  $('#resultsBox').innerHTML = `${closeBtn}
    <h3>Check Exam Results</h3><p class="sub">Enter the roll number to view the result instantly.</p>
    <div class="demo-creds">Try any roll number, e.g. 2026XII042</div>
    <form id="resForm" class="form-grid">
      <div class="field"><label>Class</label><select><option>Class XII</option><option>Class X</option><option>Class VIII</option></select></div>
      <div class="field"><label>Exam</label><select><option>Board Exam 2026</option><option>Half-Yearly 2026</option></select></div>
      <div class="field full"><label>Roll number</label><input name="roll" required placeholder="e.g. 2026XII042"></div>
      <div class="field full"><button class="btn btn-navy" type="submit">View Result ${I.arrow}</button></div>
    </form>`;
  $('#resForm').addEventListener('submit', e => {
    e.preventDefault();
    const roll = e.target.roll.value.toUpperCase();
    $('#resultsBox').innerHTML = `${closeBtn}<div class="loader"></div><p class="sub" style="text-align:center">Fetching result…</p>`;
    setTimeout(() => showResult(roll), 1000);
  });
}
function showResult(roll) {
  const subs = [['English', 94], ['Mathematics', 98], ['Physics', 91], ['Chemistry', 95], ['Computer Sci.', 99]];
  const total = subs.reduce((a, [, m]) => a + m, 0);
  $('#resultsBox').innerHTML = `${closeBtn}
    <h3 style="margin-bottom:16px">Result 🎉</h3>
    <div class="result-card">
      <div class="rc-head"><div><b>Ananya Krishnan</b><span>Roll No. ${roll} · Class XII Science</span></div><div class="rc-grade">A1</div></div>
      <div class="rc-body">${subs.map(([s, m]) => `<div class="subj"><span>${s}</span><div class="bar"><i data-w="${m}"></i></div><b>${m}</b></div>`).join('')}</div>
      <div class="rc-foot"><span>Total: ${total} / 500</span><span>${(total / 5).toFixed(1)}% · PASS</span></div>
    </div>
    <div class="cta-row" style="margin-top:18px"><button class="btn btn-sun btn-sm" data-toast="Downloadable PDF marksheets can be generated on your live site.">Download PDF</button><button class="btn btn-line btn-sm" id="resAgain">Check another</button></div>`;
  setTimeout(() => $$('[data-w]', $('#resultsBox')).forEach(b => (b.style.width = b.dataset.w + '%')), 80);
  $('#resAgain').onclick = resultsForm;
  confetti();
}

/* ---------- Global click handlers: open/close modals, toasts ---------- */
document.addEventListener('click', e => {
  const op = e.target.closest('[data-open]');
  if (op) {
    e.preventDefault();
    nav.classList.remove('open');
    const which = op.dataset.open;
    if (which === 'portal') { $('#portalBox').classList.remove('wide'); portalLogin(); }
    if (which === 'results') resultsForm();
    $('#m-' + which).classList.add('show');
  }
  if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) $$('.modal').forEach(m => m.classList.remove('show'));
  const t = e.target.closest('[data-toast]');
  if (t) toast(t.dataset.toast);
});
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  $$('.modal').forEach(m => m.classList.remove('show'));
  lb.classList.remove('show');
});
