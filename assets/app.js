/* LongSorb — client runtime: icon sprite, navigation, small interactions */
(function () {
  var SPRITE = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n<defs>\n<symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.2-3.2\"/></symbol>\n<symbol id=\"i-cart\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"20\" r=\"1.4\"/><circle cx=\"18\" cy=\"20\" r=\"1.4\"/><path d=\"M2 3h3l2.2 12.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6\"/></symbol>\n<symbol id=\"i-user\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5\"/></symbol>\n<symbol id=\"i-clock\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5.3L15.5 15\"/></symbol>\n<symbol id=\"i-check\" viewBox=\"0 0 24 24\"><path d=\"M4.5 12.5 10 18 20 6\"/></symbol>\n<symbol id=\"i-x\" viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6 6 18\"/></symbol>\n<symbol id=\"i-chr\" viewBox=\"0 0 24 24\"><path d=\"m9 5 7 7-7 7\"/></symbol>\n<symbol id=\"i-chl\" viewBox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"/></symbol>\n<symbol id=\"i-chd\" viewBox=\"0 0 24 24\"><path d=\"m5 9 7 7 7-7\"/></symbol>\n<symbol id=\"i-star\" viewBox=\"0 0 24 24\"><path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.6 1-5.8-4.3-4.1 5.9-.9z\"/></symbol>\n<symbol id=\"i-book\" viewBox=\"0 0 24 24\"><path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z\"/><path d=\"M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z\"/></symbol>\n<symbol id=\"i-doc\" viewBox=\"0 0 24 24\"><path d=\"M6 2h8l5 5v15H6z\"/><path d=\"M14 2v5h5\"/><path d=\"M9 13h6M9 17h6\"/></symbol>\n<symbol id=\"i-lock\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/></symbol>\n<symbol id=\"i-filter\" viewBox=\"0 0 24 24\"><path d=\"M3 5h18M6 12h12M10 19h4\"/></symbol>\n<symbol id=\"i-bell\" viewBox=\"0 0 24 24\"><path d=\"M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/></symbol>\n<symbol id=\"i-home\" viewBox=\"0 0 24 24\"><path d=\"M4 11l8-7 8 7\"/><path d=\"M6 10v10h12V10\"/></symbol>\n<symbol id=\"i-list\" viewBox=\"0 0 24 24\"><path d=\"M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01\"/></symbol>\n<symbol id=\"i-chart\" viewBox=\"0 0 24 24\"><path d=\"M4 20V4M4 20h16\"/><path d=\"M8 16v-4M12 16V8M16 16v-6\"/></symbol>\n<symbol id=\"i-bookmark\" viewBox=\"0 0 24 24\"><path d=\"M6 3h12v18l-6-4-6 4z\"/></symbol>\n<symbol id=\"i-alert\" viewBox=\"0 0 24 24\"><path d=\"M12 3 2 20h20z\"/><path d=\"M12 10v4M12 17h.01\"/></symbol>\n<symbol id=\"i-refresh\" viewBox=\"0 0 24 24\"><path d=\"M20 11a8 8 0 0 0-14-4.5L4 8\"/><path d=\"M4 4v4h4\"/><path d=\"M4 13a8 8 0 0 0 14 4.5L20 16\"/><path d=\"M20 20v-4h-4\"/></symbol>\n<symbol id=\"i-plus\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></symbol>\n<symbol id=\"i-minus\" viewBox=\"0 0 24 24\"><path d=\"M5 12h14\"/></symbol>\n<symbol id=\"i-eye\" viewBox=\"0 0 24 24\"><path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></symbol>\n<symbol id=\"i-download\" viewBox=\"0 0 24 24\"><path d=\"M12 3v12m0 0 4-4m-4 4-4-4\"/><path d=\"M4 19h16\"/></symbol>\n<symbol id=\"i-flag\" viewBox=\"0 0 24 24\"><path d=\"M5 21V4M5 4h13l-2.5 4L18 12H5\"/></symbol>\n<symbol id=\"i-shield\" viewBox=\"0 0 24 24\"><path d=\"M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z\"/><path d=\"m9 12 2 2 4-4\"/></symbol>\n<symbol id=\"i-tag\" viewBox=\"0 0 24 24\"><path d=\"M3 12V4h8l9 9-8 8z\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\"/></symbol>\n<symbol id=\"i-bld\" viewBox=\"0 0 24 24\"><path d=\"M4 21V5l8-2v18M12 21V9l6 2v10M4 21h16\"/><path d=\"M7 8h1M7 12h1M7 16h1M15 13h1M15 17h1\"/></symbol>\n<symbol id=\"i-heart\" viewBox=\"0 0 24 24\"><path d=\"M12 20s-7-4.5-9.5-9C1 8 2.5 4.5 6 4.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.5 0 5 3.5 3.5 6.5C19 15.5 12 20 12 20z\"/></symbol>\n<symbol id=\"i-play\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5v15l13-7.5z\"/></symbol>\n<symbol id=\"i-sliders\" viewBox=\"0 0 24 24\"><path d=\"M4 8h10M18 8h2M4 16h4M12 16h8\"/><circle cx=\"16\" cy=\"8\" r=\"2\"/><circle cx=\"10\" cy=\"16\" r=\"2\"/></symbol>\n<symbol id=\"i-cal\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"5\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 9h16M8 3v4M16 3v4\"/></symbol>\n<symbol id=\"i-mail\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/></symbol>\n<symbol id=\"i-edit\" viewBox=\"0 0 24 24\"><path d=\"M4 20h4L19 9l-4-4L4 16z\"/><path d=\"m14 6 4 4\"/></symbol>\n<symbol id=\"i-arr\" viewBox=\"0 0 24 24\"><path d=\"M5 12h14m0 0-6-6m6 6-6 6\"/></symbol>\n<symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></symbol>\n<symbol id=\"i-dots\" viewBox=\"0 0 24 24\"><circle cx=\"6\" cy=\"12\" r=\"1.4\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/><circle cx=\"18\" cy=\"12\" r=\"1.4\"/></symbol>\n<symbol id=\"i-target\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/></symbol>\n<symbol id=\"i-layers\" viewBox=\"0 0 24 24\"><path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/></symbol>\n<symbol id=\"i-money\" viewBox=\"0 0 24 24\"><rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M6 9v6M18 9v6\"/></symbol>\n</defs>\n<symbol id=\"i-logo\" viewBox=\"0 0 100 100\"><path d=\"M58 12 L36 12 Q12 12 12 36 L12 64 Q12 88 36 88 L64 88 Q88 88 88 64 L88 42\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"67\" cy=\"67\" r=\"10\" fill=\"#D97757\"/></symbol></svg>";
  var SCREENS = [{"group":"หน้าแรก","items":[{"label":"Home A","file":"index.html","title":"ลองสอบ · ติวสอบราชการออนไลน์"}]},{"group":"ค้นหา & สินค้า","items":[{"label":"Search results","file":"search.html","title":"ค้นหาเนื้อหา"},{"label":"Topic detail","file":"topic.html","title":"รายละเอียด Topic"},{"label":"Topic preview","file":"topic-preview.html","title":"ตัวอย่างเนื้อหา"},{"label":"Bundle detail","file":"bundle.html","title":"รายละเอียดชุด (Bundle)"}]},{"group":"ซื้อ & เรียน","items":[{"label":"Cart","file":"cart.html","title":"ตะกร้าของฉัน"},{"label":"Checkout","file":"checkout.html","title":"ชำระเงิน"},{"label":"Payment status","file":"payment-status.html","title":"ชำระเงินสำเร็จ"},{"label":"My Learning","file":"learning.html","title":"บทเรียนของฉัน"},{"label":"Reader","file":"reader.html","title":"อ่านเนื้อหา"}]},{"group":"ทำข้อสอบ","items":[{"label":"Practice exam","file":"practice.html","title":"ฝึกทำข้อสอบ"},{"label":"Mock exam","file":"mock-exam.html","title":"ข้อสอบจำลอง (จับเวลา)"},{"label":"Exam result","file":"result.html","title":"ผลสอบ"},{"label":"Review wrong","file":"review-wrong.html","title":"ทบทวนข้อที่ผิด"}]},{"group":"บัญชี & Auth","items":[{"label":"Account","file":"account.html","title":"บัญชีของฉัน"},{"label":"Refund","file":"refund.html","title":"ขอคืนเงิน"},{"label":"Login","file":"login.html","title":"เข้าสู่ระบบ"},{"label":"Register","file":"register.html","title":"สมัครสมาชิก"}]},{"group":"Admin & Owner","items":[{"label":"Admin Review Queue","file":"admin-review.html","title":"Admin · คิวตรวจเนื้อหา"},{"label":"Owner Dashboard","file":"owner-dashboard.html","title":"Owner · Dashboard"}]}];
  var RULES = {"index.html":[["ค้นหา","search.html"],["ดูทั้งหมด","search.html"],["ดูรายละเอียดชุด","bundle.html"],["สมัครฟรี","register.html"],["เข้าสู่ระบบ","login.html"],["card:.card","topic.html"],["chip:.chip","search.html"]],"search.html":[["card:.mbody .card","topic.html"]],"topic.html":[["ซื้อ Topic","cart.html"],["ลองเลย","practice.html"],["ลองทำข้อสอบ","practice.html"],["card:.card.flat .row","topic-preview.html"]],"topic-preview.html":[["ปลดล็อก","cart.html"],["ลองทำข้อสอบ","practice.html"]],"bundle.html":[["ซื้อชุดนี้","cart.html"]],"cart.html":[["ดำเนินการชำระเงิน","checkout.html"]],"checkout.html":[["ยืนยันการชำระเงิน","payment-status.html"]],"payment-status.html":[["ไปที่บทเรียน","learning.html"],["ดูใบยืนยัน","account.html"]],"learning.html":[["เรียนต่อ","reader.html"],["card:.mbody>div>.card","reader.html"]],"reader.html":[["ทำข้อสอบท้ายบท","practice.html"]],"practice.html":[["ข้อถัดไป","practice.html"]],"mock-exam.html":[["ข้อถัดไป","mock-exam.html"]],"result.html":[["ทบทวนข้อที่ผิด","review-wrong.html"],["ทำใหม่","mock-exam.html"]],"account.html":[["ขอคืนเงิน","refund.html"],["สิทธิ์ของฉัน","learning.html"]],"refund.html":[["ส่งคำขอคืนเงิน","account.html"]],"login.html":[["เข้าสู่ระบบด้วย Google","index.html"],["เข้าสู่ระบบ","index.html"],["สมัครฟรี","register.html"]],"register.html":[["สมัครสมาชิก","login.html"],["เข้าสู่ระบบ","login.html"]],"admin-review.html":[["nav:Dashboard","owner-dashboard.html"]],"owner-dashboard.html":[["nav:Review Queue","admin-review.html"]]};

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
