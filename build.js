/* Build a navigable, fully-responsive DESKTOP static site from the LongSorb canvas. */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const src = fs.readFileSync(path.join(ROOT, '_source_canvas.html'), 'utf8');

/* ---------- 1. extract the <style> design system ---------- */
const baseCss = src.match(/<style>([\s\S]*?)<\/style>/)[1].trim();

/* ---------- 2. extract the SVG icon sprite + add the brand logomark ---------- */
const sprite = src.match(/<svg width="0" height="0"[\s\S]*?<\/svg>/)[0];
// LongSorb brand mark: open rounded-square bracket (currentColor) + orange dot
const LOGO_SYMBOL = '<symbol id="i-logo" viewBox="0 0 100 100">' +
  '<path d="M58 12 L36 12 Q12 12 12 36 L12 64 Q12 88 36 88 L64 88 Q88 88 88 64 L88 42" ' +
  'fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<circle cx="67" cy="67" r="10" fill="#D97757"/></symbol>';
const spriteWithLogo = sprite.replace('</svg>', LOGO_SYMBOL + '</svg>');

/* ---------- 3. parse frames by counting <div> depth ---------- */
function extractFrames(html) {
  const frames = [];
  const re = /<div class="frame ([md])"([^>]*)>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const kind = m[1], attrs = m[2];
    const label = (attrs.match(/data-screen-label="([^"]*)"/) || [])[1] || 'screen';
    const style = (attrs.match(/style="([^"]*)"/) || [])[1] || '';
    let i = re.lastIndex, depth = 1, end = -1, t;
    const tok = /<div\b|<\/div>/g; tok.lastIndex = i;
    while ((t = tok.exec(html)) !== null) {
      if (t[0] === '</div>') { if (--depth === 0) { end = t.index; break; } }
      else depth++;
    }
    frames.push({ kind, label, style, inner: html.slice(i, end) });
    re.lastIndex = end;
  }
  return frames;
}
const frames = extractFrames(src);

/* ---------- 4. label -> page metadata ----------
   kind 'd' screens keep their native desktop frame (home A, admin, owner).
   Everything else was a mobile mock -> rendered as a responsive desktop page
   with a shared top nav and a centred content column (max-width = sw).      */
const MAP = {
  'Home A':             { file: 'index.html',           title: 'ลองสอบ · ติวสอบราชการออนไลน์', desktop: true },
  'Search results':     { file: 'search.html',          title: 'ค้นหาเนื้อหา',            sw: 900 },
  'Topic detail':       { file: 'topic.html',           title: 'รายละเอียด Topic',         sw: 760 },
  'Topic preview':      { file: 'topic-preview.html',   title: 'ตัวอย่างเนื้อหา',          sw: 680 },
  'Bundle detail':      { file: 'bundle.html',          title: 'รายละเอียดชุด (Bundle)',   sw: 760 },
  'Cart':               { file: 'cart.html',            title: 'ตะกร้าของฉัน',            sw: 680 },
  'Checkout':           { file: 'checkout.html',        title: 'ชำระเงิน',                sw: 600 },
  'Payment status':     { file: 'payment-status.html',  title: 'ชำระเงินสำเร็จ',           sw: 560 },
  'My Learning':        { file: 'learning.html',        title: 'บทเรียนของฉัน',            sw: 900 },
  'Reader':             { file: 'reader.html',          title: 'อ่านเนื้อหา',             sw: 760 },
  'Practice exam':      { file: 'practice.html',        title: 'ฝึกทำข้อสอบ',             sw: 680 },
  'Mock exam':          { file: 'mock-exam.html',       title: 'ข้อสอบจำลอง (จับเวลา)',    sw: 680 },
  'Exam result':        { file: 'result.html',          title: 'ผลสอบ',                   sw: 700 },
  'Review wrong':       { file: 'review-wrong.html',    title: 'ทบทวนข้อที่ผิด',           sw: 820 },
  'Account':            { file: 'account.html',         title: 'บัญชีของฉัน',             sw: 860 },
  'Refund':             { file: 'refund.html',          title: 'ขอคืนเงิน',               sw: 640 },
  'Login':              { file: 'login.html',           title: 'เข้าสู่ระบบ',             sw: 460 },
  'Register':           { file: 'register.html',        title: 'สมัครสมาชิก',             sw: 520 },
  'Admin Review Queue': { file: 'admin-review.html',    title: 'Admin · คิวตรวจเนื้อหา',   desktop: true },
  'Owner Dashboard':    { file: 'owner-dashboard.html', title: 'Owner · Dashboard',        desktop: true },
};

const GROUPS = [
  ['หน้าแรก', ['Home A']],
  ['ค้นหา & สินค้า', ['Search results', 'Topic detail', 'Topic preview', 'Bundle detail']],
  ['ซื้อ & เรียน', ['Cart', 'Checkout', 'Payment status', 'My Learning', 'Reader']],
  ['ทำข้อสอบ', ['Practice exam', 'Mock exam', 'Exam result', 'Review wrong']],
  ['บัญชี & Auth', ['Account', 'Refund', 'Login', 'Register']],
  ['Admin & Owner', ['Admin Review Queue', 'Owner Dashboard']],
];

/* ---------- 5. helpers ---------- */
function cleanStyle(style) {
  return style.replace(/left:[^;]*;?/g, '').replace(/top:[^;]*;?/g, '')
    .replace(/data-h="[^"]*"/g, '').replace(/height:[^;]*;?/g, '').trim();
}

// remove a balanced <div class="cls">...</div> (depth aware) — for statusbar / tabbar
function removeBalancedDiv(html, cls) {
  const m = new RegExp('<div class="' + cls + '"[^>]*>').exec(html);
  if (!m) return html;
  const start = m.index; let depth = 1, end = -1, t;
  const tok = /<div\b|<\/div>/g; tok.lastIndex = start + m[0].length;
  while ((t = tok.exec(html)) !== null) {
    if (t[0] === '</div>') { if (--depth === 0) { end = t.index + 6; break; } } else depth++;
  }
  return end < 0 ? html : html.slice(0, start) + html.slice(end);
}

// swap the placeholder "ล" mark for the real brand logomark, and add the orange
// wordmark dot. Applied to every rendered frame + the injected nav.
function brandify(html) {
  return html
    .replace(/>ล<\/span>/g, '><svg class="brandmark" viewBox="0 0 100 100"><use href="#i-logo"/></svg></span>')
    .replace(/ ลองสอบ/g, ' ลองสอบ<span class="wm-dot">.</span>');
}

// turn a mobile mock into desktop content: drop phone chrome, un-pin bottom bars,
// trim the bottom padding that used to clear the (now in-flow) action bar.
function toDesktopScreen(inner) {
  let h = removeBalancedDiv(inner, 'statusbar');
  h = removeBalancedDiv(h, 'tabbar');
  // absolute bottom action bars -> normal in-flow footers inside the content column
  h = h.replace(/position:absolute;left:0;right:0;bottom:0;/g, '');
  h = h.replace(/padding-bottom:(150|100|98|96|90|80)px/g, 'padding-bottom:22px');
  h = h.replace(/padding:18px 18px (?:150|90)px/g, 'padding:18px 18px 22px');
  return h;
}

/* ---------- 6. assets ---------- */
const cssAdditions = `

/* ============================================================
   Implementation layer — every screen as a responsive desktop page
   ============================================================ */
html{scroll-behavior:smooth;}
.frame{position:relative!important;}

/* --- every page shares the Home shell: grey canvas + 1440 rounded frame --- */
body.canvas{background:#EDEAE3;min-height:100vh;padding:0;margin:0;}
.stage{display:flex;justify-content:center;align-items:flex-start;padding:26px 20px 96px;}
.stage-d .frame.d{width:1440px;max-width:100%;}
.frame.d > .dnav .logo{color:var(--ink);}

/* content screens: Home nav at top, content centred in the same frame */
.frame.d > .screenwrap{padding:30px 40px 60px;}
.frame.d .screen-body{width:100%;max-width:var(--sw,760px);margin:0 auto;position:relative;}
.frame.d .screen-body > .appbar:first-child{margin:-6px 0 6px;}

/* brand logo: bracket mark (currentColor) + orange dot, replaces the old square */
.logo .mark{background:none!important;border:none!important;box-shadow:none!important;border-radius:0!important;color:inherit;overflow:visible;}
.logo .mark .brandmark{width:112%;height:112%;display:block;margin:-6%;}
.wm-dot{color:var(--accent);font-weight:700;margin-left:1px;}

/* clickable affordances */
.frame a,.frame .chip,.frame button,.frame .tab{cursor:pointer;}
[data-link]{cursor:pointer;}
[data-link]:hover{filter:brightness(.985);}

/* ---- floating screen launcher ---- */
.ls-fab{position:fixed;right:20px;bottom:20px;z-index:60;display:flex;align-items:center;gap:9px;
  background:var(--ink);color:#fff;border:none;border-radius:999px;padding:12px 18px;font-family:'Kanit',sans-serif;
  font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 24px rgba(43,42,39,.28);}
.ls-fab:hover{background:#3d3b36;}
.ls-fab .ic{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
.ls-overlay{position:fixed;inset:0;z-index:70;background:rgba(43,42,39,.42);backdrop-filter:blur(2px);
  display:none;align-items:stretch;justify-content:flex-end;}
.ls-overlay.open{display:flex;}
.ls-panel{width:340px;max-width:88vw;background:var(--bg);height:100%;overflow:auto;padding:22px 20px 40px;
  box-shadow:-12px 0 40px rgba(43,42,39,.2);animation:lsIn .18s ease;}
@keyframes lsIn{from{transform:translateX(24px);opacity:.4;}to{transform:none;opacity:1;}}
.ls-panel h3{font-size:17px;font-weight:600;margin-bottom:2px;}
.ls-panel .sub{font-size:12.5px;color:var(--muted);margin-bottom:16px;}
.ls-grp{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--accent2);margin:18px 0 8px;}
.ls-link{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;
  color:var(--ink);font-size:14px;font-weight:500;border:1px solid transparent;}
.ls-link:hover{background:var(--card);border-color:var(--border);}
.ls-link.active{background:var(--hl1);color:var(--accent2);}
.ls-link .k{font-size:11px;color:var(--muted2);font-weight:400;}
.ls-close{float:right;background:none;border:none;cursor:pointer;color:var(--muted);width:28px;height:28px;}
.ls-close .ic{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;}
@media print{.ls-fab,.ls-overlay{display:none!important;}}

/* ============================================================
   RESPONSIVE — reflow the fixed grids / heroes / sidebars
   ============================================================ */
@media (max-width:1180px){
  .frame.d [style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
}
@media (max-width:960px){
  .stage-d{padding:16px 12px 96px;}
  .frame.d [style*="1.05fr .95fr"],
  .frame.d [style*="1.6fr 1fr"],
  .frame.d [style*="1.5fr 1fr"]{grid-template-columns:1fr!important;gap:24px!important;}
  .frame.d [style*="repeat(3,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
  .dnav .links{display:none!important;}
  .dnav{padding:0 20px!important;}
  .frame.d h1{font-size:38px!important;line-height:1.15!important;}
  .frame.d [style*="flex:1;min-height:0"]{flex-direction:column!important;}
}
@media (max-width:760px){
  .stage-d{padding:0 0 88px!important;}
  .frame.d{border-radius:0!important;border-left:none!important;border-right:none!important;min-height:100vh;}
  .frame.d [style*="repeat(4,1fr)"],
  .frame.d [style*="repeat(3,1fr)"],
  .frame.d [style*="repeat(2,1fr)"],
  .frame.d [style*="1fr 1fr"]{grid-template-columns:1fr!important;}
  .frame.d h1{font-size:30px!important;}
  .frame.d .dnav{padding:0 16px!important;height:60px!important;}
  .frame.d .searchbar{flex-wrap:wrap;}
  .frame.d > div > [style*="width:230px"]{display:none!important;}
  .frame.d [style*="padding:74px 40px"]{padding:40px 20px 24px!important;}
  .frame.d [style*="padding:64px 40px"],
  .frame.d [style*="padding:60px 40px"]{padding:36px 20px!important;}
  .frame.d [style*="padding:26px 40px"],
  .frame.d [style*="padding:34px 40px"],
  .frame.d [style*="padding:24px 40px"],
  .frame.d [style*="padding:22px 32px"],
  .frame.d [style*="padding:24px 32px"]{padding-left:18px!important;padding-right:18px!important;}
  .frame.d > .screenwrap{padding:18px 16px 44px!important;}
}
@media (max-width:520px){
  .frame.d > .screenwrap{padding:12px 12px 40px!important;}
  .ls-fab{bottom:14px;right:14px;padding:10px 14px;font-size:13px;}
}
`;
fs.writeFileSync(path.join(ROOT, 'assets', 'styles.css'), baseCss + '\n' + cssAdditions, 'utf8');

/* launcher data */
const launcher = GROUPS.map(([group, labels]) => ({
  group,
  items: labels.filter(l => MAP[l]).map(l => ({ label: l, file: MAP[l].file, title: MAP[l].title })),
}));

/* per-page forward-navigation rules (match visible text -> destination) */
const NAV_RULES = {
  'index.html': [
    ['ค้นหา', 'search.html'], ['ดูทั้งหมด', 'search.html'], ['ดูรายละเอียดชุด', 'bundle.html'],
    ['สมัครฟรี', 'register.html'], ['เข้าสู่ระบบ', 'login.html'],
    ['card:.card', 'topic.html'], ['chip:.chip', 'search.html'],
  ],
  'search.html': [ ['card:.mbody .card', 'topic.html'] ],
  'topic.html': [
    ['ซื้อ Topic', 'cart.html'], ['ลองเลย', 'practice.html'], ['ลองทำข้อสอบ', 'practice.html'],
    ['card:.card.flat .row', 'topic-preview.html'],
  ],
  'topic-preview.html': [ ['ปลดล็อก', 'cart.html'], ['ลองทำข้อสอบ', 'practice.html'] ],
  'bundle.html': [ ['ซื้อชุดนี้', 'cart.html'] ],
  'cart.html': [ ['ดำเนินการชำระเงิน', 'checkout.html'] ],
  'checkout.html': [ ['ยืนยันการชำระเงิน', 'payment-status.html'] ],
  'payment-status.html': [ ['ไปที่บทเรียน', 'learning.html'], ['ดูใบยืนยัน', 'account.html'] ],
  'learning.html': [ ['เรียนต่อ', 'reader.html'], ['card:.mbody>div>.card', 'reader.html'] ],
  'reader.html': [ ['ทำข้อสอบท้ายบท', 'practice.html'] ],
  'practice.html': [ ['ข้อถัดไป', 'practice.html'] ],
  'mock-exam.html': [ ['ข้อถัดไป', 'mock-exam.html'] ],
  'result.html': [ ['ทบทวนข้อที่ผิด', 'review-wrong.html'], ['ทำใหม่', 'mock-exam.html'] ],
  'account.html': [ ['ขอคืนเงิน', 'refund.html'], ['สิทธิ์ของฉัน', 'learning.html'] ],
  'refund.html': [ ['ส่งคำขอคืนเงิน', 'account.html'] ],
  'login.html': [ ['เข้าสู่ระบบด้วย Google', 'index.html'], ['เข้าสู่ระบบ', 'index.html'], ['สมัครฟรี', 'register.html'] ],
  'register.html': [ ['สมัครสมาชิก', 'login.html'], ['เข้าสู่ระบบ', 'login.html'] ],
  'admin-review.html': [ ['nav:Dashboard', 'owner-dashboard.html'] ],
  'owner-dashboard.html': [ ['nav:Review Queue', 'admin-review.html'] ],
};

const appJs = `/* LongSorb — client runtime: icon sprite, navigation, small interactions */
(function () {
  var SPRITE = ${JSON.stringify(spriteWithLogo)};
  var SCREENS = ${JSON.stringify(launcher)};
  var RULES = ${JSON.stringify(NAV_RULES)};

  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function go(href){ window.location.href = href; }

  ready(function () {
    var holder = document.createElement('div');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.setAttribute('aria-hidden', 'true');
    holder.innerHTML = SPRITE;
    document.body.insertBefore(holder, document.body.firstChild);

    var page = document.body.getAttribute('data-page') || '';
    buildLauncher(page);
    wireBack();
    wireRules(page);
    if (page === 'mock-exam.html') startTimer();
  });

  function buildLauncher(page) {
    var fab = document.createElement('button');
    fab.className = 'ls-fab';
    fab.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg> ทุกหน้าจอ';
    document.body.appendChild(fab);

    var overlay = document.createElement('div');
    overlay.className = 'ls-overlay';
    var grpHtml = SCREENS.map(function (g) {
      var items = g.items.map(function (it) {
        var active = it.file === page ? ' active' : '';
        return '<a class="ls-link' + active + '" href="' + it.file + '"><span>' + it.title + '</span><span class="k">' + it.label + '</span></a>';
      }).join('');
      return '<div class="ls-grp">' + g.group + '</div>' + items;
    }).join('');
    overlay.innerHTML = '<div class="ls-panel">' +
      '<button class="ls-close" aria-label="ปิด"><svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<h3>LongSorb · ทุกหน้าจอ</h3><div class="sub">20 หน้าจอ — เดสก์ท็อป · responsive · คลิกเพื่อข้ามไปหน้าใดก็ได้</div>' +
      grpHtml + '</div>';
    document.body.appendChild(overlay);

    fab.addEventListener('click', function () { overlay.classList.add('open'); });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('.ls-close')) overlay.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') overlay.classList.remove('open'); });
  }

  function iconOf(el) { var u = el.querySelector('use'); return u ? (u.getAttribute('href') || u.getAttribute('xlink:href') || '') : ''; }

  function wireBack() {
    document.querySelectorAll('.appbar button, .appbar .btn').forEach(function (b) {
      var ic = iconOf(b);
      if (ic === '#i-chl' || ic === '#i-x') {
        b.addEventListener('click', function () { if (history.length > 1) history.back(); else go('index.html'); });
      }
    });
  }

  function textIncludes(el, s) { return (el.textContent || '').indexOf(s) !== -1; }

  function wireRules(page) {
    var rules = RULES[page];
    if (!rules) return;
    rules.forEach(function (r) {
      var match = r[0], dest = r[1];
      if (match.indexOf('card:') === 0) {
        document.querySelectorAll(match.slice(5)).forEach(function (c) {
          c.setAttribute('data-link', '1');
          c.addEventListener('click', function () { go(dest); });
        });
        return;
      }
      if (match.indexOf('chip:') === 0) {
        document.querySelectorAll(match.slice(5)).forEach(function (c) { c.addEventListener('click', function () { go(dest); }); });
        return;
      }
      if (match.indexOf('nav:') === 0) {
        var label = match.slice(4);
        document.querySelectorAll('.row').forEach(function (row) {
          if (row.querySelector('.row')) return;
          if (textIncludes(row, label)) { row.style.cursor = 'pointer'; row.addEventListener('click', function () { go(dest); }); }
        });
        return;
      }
      document.querySelectorAll('button, a, .btn').forEach(function (el) {
        if (el.dataset.wired) return;
        if (textIncludes(el, match)) {
          el.dataset.wired = '1';
          el.addEventListener('click', function (e) { e.preventDefault(); go(dest); });
        }
      });
    });
  }

  function startTimer() {
    var el = document.querySelector('.appbar .num');
    if (!el) return;
    var p = el.textContent.split(':');
    var secs = (parseInt(p[0], 10) || 42) * 60 + (parseInt(p[1], 10) || 0);
    setInterval(function () {
      if (secs <= 0) return; secs--;
      el.textContent = String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
    }, 1000);
  }
})();
`;
fs.writeFileSync(path.join(ROOT, 'assets', 'app.js'), appJs, 'utf8');

/* ---------- 7. page templates ---------- */
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&display=swap" rel="stylesheet">';

// same nav as Home (lives inside the frame), links wired to real pages
const NAV = `<div class="dnav">
    <a class="logo" href="index.html"><span class="mark"><svg class="brandmark" viewBox="0 0 100 100"><use href="#i-logo"/></svg></span> ลองสอบ<span class="wm-dot">.</span></a>
    <div class="links"><a href="search.html">ค้นหาเนื้อหา</a><a href="search.html">ตำแหน่งงาน</a><a href="bundle.html">Bundle</a><a href="index.html">ราคา</a><a href="account.html">ช่วยเหลือ</a></div>
    <div class="row gap12"><a class="btn btn-ghost btn-sm" href="login.html">เข้าสู่ระบบ</a><a class="btn btn-sm" href="register.html">สมัครฟรี</a></div>
  </div>`;

function head(meta) {
  return `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${meta.title}</title>
${FONT}
<link rel="stylesheet" href="assets/styles.css">
</head>`;
}

function renderDesktopFrame(meta, frame) {
  const cleaned = cleanStyle(frame.style);
  const styleAttr = cleaned ? ` style="${cleaned}"` : '';
  return `${head(meta)}
<body class="canvas" data-page="${meta.file}">
<main class="stage stage-d">
  <div class="frame d"${styleAttr} data-screen-label="${frame.label}">
${frame.inner}
  </div>
</main>
<script src="assets/app.js"></script>
</body>
</html>
`;
}

function renderScreen(meta, frame) {
  const sw = meta.sw || 760;
  const inner = toDesktopScreen(frame.inner);
  return `${head(meta)}
<body class="canvas" data-page="${meta.file}">
<main class="stage stage-d">
  <div class="frame d" data-screen-label="${frame.label}">
  ${NAV}
  <div class="screenwrap"><div class="screen-body" style="--sw:${sw}px">
${inner}
  </div></div>
  </div>
</main>
<script src="assets/app.js"></script>
</body>
</html>
`;
}

let count = 0;
frames.forEach(function (f) {
  const meta = MAP[f.label];
  if (!meta) return;
  f.inner = brandify(f.inner);
  const html = meta.desktop ? renderDesktopFrame(meta, f) : renderScreen(meta, f);
  fs.writeFileSync(path.join(ROOT, meta.file), html, 'utf8');
  count++;
});

/* remove the dropped home variants from a previous build */
['home-b.html', 'home-c.html'].forEach(function (f) {
  try { fs.unlinkSync(path.join(ROOT, f)); } catch (e) {}
});

console.log('pages written:', count);
