/* Vizus tanıtımı ve PRO araç kilidi · cagataygulumser.com
   Site genelinde araclar/video.js tarafından yüklenir.
   - Üst menü, mobil menü, footer, ana sayfa kartı, yazı yan sütunu
   - Araç sayfalarına "Vizus'ta da var" şeridi
   - Uygulamada PRO olan araçlarda sınırlı web sürümü: günde 3 ücretsiz deneme, her biri 10 dakika tam erişim */
(function () {
  'use strict';
  if (window.__vizus) return; window.__vizus = 1;

  var APP = 'https://apps.apple.com/tr/app/vizus-optisyen-ve-g%C3%B6z-hekimi/id6839302205?l=tr';
  var PAGE = '/p/vizus.html';
  var CDN = 'https://cdn.jsdelivr.net/gh/cagataygulumser/blog-font@main/vizus/';
  var APPLE = '<svg viewBox="0 0 384 512" width="20" height="24" aria-hidden="true"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>';
  var DAILY = 3, WIN = 10 * 60 * 1000, KEY = 'vz-deneme';

  var path = location.pathname.replace(/\/+$/, '');
  var slug = (path.match(/^\/p\/([^/]+)\.html$/) || [])[1] || '';
  var ua = navigator.userAgent || '';
  var IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var AND = /Android/i.test(ua);

  /* ---------- PRO kuralları: slug → kilitli öğeler ---------- */
  var GATE = {
    'cam-gosterim-studyosu': {
      ad: 'Cam Gösterim Stüdyosu', img: 2,
      sel: [
        ['#cgsTabs [data-t="kal"]', 'Kalınlık ve 3B model'],
        ['#cgsTabs [data-t="renk"]', 'Renkli ve güneş camları'],
        ['#cgsTabs [data-t="dis"]', 'Dış görünüm'],
        ['#cgsTabs [data-t="ayr"]', 'Çerçeve ayarı'],
        ['#cgsTabs [data-t="pd"]', 'PD ve yükseklik'],
        ['#cgsTabs #cgsApp', 'Tam ekran'],
        ['#cgsFs', 'Sunum modu'],
        ['[data-b="sn"]', 'Hazır sunumlar'],
        ['[data-b="vit"]', 'Vitrin modu'],
        ['[data-b="ozet"]', 'Özet kartı'],
        ['[data-k="scene"][data-v="kamera"],[data-k="scene"][data-v="video"],[data-k="scene"][data-v="foto"]', 'Kamera, video ve fotoğrafla gösterim']
      ]
    },
    'pd-ve-montaj-yuksekligi-simulatoru': {
      ad: 'Gözlük Camı Simülatörü', img: 3,
      sel: [
        ['[data-m="3"]', '3B önizleme'],
        ['#pdsim-app .pd-fsb', 'Tam ekran'],
        ['#pdsim-app [data-print]', 'Yazdırma'],
        ['#pdsim-app [data-quiz]', 'Alıştırma modu']
      ]
    },
    'goz-ici-mercek-simulatoru': {
      ad: 'IOL Simülatörü', img: 5,
      sel: [
        ['[data-s="sema"]', 'Teknik şema'],
        ['[data-t="edof"]', 'EDOF mercek'],
        ['[data-t="tri"]', 'Trifokal mercek'],
        ['.cgk-fs', 'Tam ekran']
      ]
    },
    'fundus-cizim-sablonu': {
      ad: 'Kornea ve Retina Çizimi', img: 1,
      sel: [
        ['[data-a="png"]', 'Çizimi kaydetme'],
        ['[data-a="yaz"]', 'Yazdırma']
      ]
    },
    'biyomikroskop-kamera': {
      ad: 'Biyomikroskop Kamera', img: 1,
      sel: [
        ['[data-a="cek"]', 'Fotoğraf çekme ve kaydetme'],
        ['.cgk-fs', 'Tam ekran']
      ]
    }
  };
  var G = GATE[slug];
  /* Uygulamada PRO olup web'de karşılığı olmayan özellik */
  var NOTE = {
    'gorme-eseli': 'Eşeli telefonla uzaktan yönetmek (kumanda) Vizus PRO\'da. Telefon kumanda olur, tablet eşel.'
  };

  /* ---------- deneme hakkı ---------- */
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function st() {
    var s; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (!s || s.d !== today()) s = { d: today(), n: 0, u: 0 };
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function open_() { return st().u > Date.now(); }
  function left() { return Math.max(0, DAILY - st().n); }
  function startTrial() { var s = st(); if (s.n >= DAILY) return false; s.n++; s.u = Date.now() + WIN; save(s); return true; }

  /* ---------- stil ---------- */
  var css =
    'a.vz-b{display:inline-flex!important;align-items:center;gap:8px;height:44px;padding:0 14px 0 12px;border-radius:10px;background:#000!important;color:#fff!important;text-decoration:none!important;border:1px solid #a6a6a6;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;white-space:nowrap}a.vz-b:hover{background:#1c1c1e!important}a.vz-b svg{display:block;flex:0 0 auto}a.vz-b span{display:flex;flex-direction:column;line-height:1.05}a.vz-b small{font-size:10.5px;font-weight:500;color:#fff}a.vz-b strong{font-size:17px;font-weight:600;letter-spacing:-.01em;color:#fff}' +
    'img.vz-ico,.vz-rib img,.vz-side img,.vz-foot img,#vz-m img{max-width:none!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none}img.vz-ico{width:44px!important;height:44px!important;border-radius:11px!important;box-shadow:0 2px 8px rgba(0,30,80,.25)!important}.vz-hs img.vz-ico{width:52px!important;height:52px!important}' +
    '.vz-ico{width:44px;height:44px;border-radius:11px;flex:0 0 44px;box-shadow:0 2px 8px rgba(0,30,80,.25)}' +
    /* menü */
    '.cgn-nav a.vz-nav{position:relative}.vz-new{display:inline-block;margin-left:6px;background:#ffd400;color:#0a1f44;font-size:10.5px;font-weight:800;line-height:1.3;padding:2px 7px;border-radius:20px;vertical-align:1px}' +
    '.cgn-m-cta a.vz-mnav{background:linear-gradient(120deg,#004aad,#2f86ff)!important;color:#fff!important}' +
    /* şerit */
    '.vz-rib{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 18px;padding:12px 14px;border-radius:14px;background:linear-gradient(120deg,#002f6c,#004aad 55%,#2f86ff);color:#fff;font:15px/1.45 Arial,sans-serif;box-shadow:0 6px 18px rgba(0,55,128,.18)}' +
    '.vz-rib .vz-t{flex:1 1 260px;min-width:0}.vz-rib b{display:block;font-size:16px;margin-bottom:2px;color:#fff}.vz-rib span{color:#dce9ff}.vz-rib .vz-pill{display:inline-block;margin-top:6px;background:rgba(255,212,0,.16);color:#ffd400;border:1px solid rgba(255,212,0,.45);border-radius:20px;padding:2px 9px;font-size:12.5px;font-weight:700}' +
    '.vz-rib a.vz-more{color:#fff!important;font-weight:700;font-size:14px;text-decoration:underline!important;white-space:nowrap}.vz-rib .vz-act{display:flex;align-items:center;gap:12px;flex-wrap:wrap}' +
    /* PRO etiketi */
    '.vz-lock{position:relative}.vz-lock:after{content:"PRO";display:inline-block;margin-left:6px;padding:1px 6px;border-radius:6px;background:#ffd400;color:#0a1f44;font:800 10px/1.4 Arial,sans-serif;letter-spacing:.04em;vertical-align:1px}' +
    /* pencere */
    '#vz-m{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,15,35,.62);backdrop-filter:blur(3px);font:15px/1.5 Arial,sans-serif}' +
    '#vz-m .vz-c{position:relative;display:flex;width:min(720px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:20px;background:#fff;color:#14233b;box-shadow:0 24px 60px rgba(0,0,0,.35)}' +
    '#vz-m .vz-sh{flex:0 0 210px;background:linear-gradient(160deg,#002f6c,#004aad);display:flex;align-items:flex-end;justify-content:center;padding:22px 18px 0;overflow:hidden}#vz-m .vz-sh img{width:100%!important;max-width:190px!important;height:auto!important;border-radius:16px 16px 0 0;display:block}' +
    '#vz-m .vz-in{flex:1;padding:24px 24px 20px}#vz-m h3{margin:0 0 6px;font-size:21px;line-height:1.25;color:#0a1f44}#vz-m .vz-k{color:#004aad;font-weight:800;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px;display:flex;align-items:center;gap:8px}#vz-m .vz-k img{width:26px!important;height:26px!important;border-radius:7px}' +
    '#vz-m p{margin:0 0 12px;color:#41526b}#vz-m ul{margin:0 0 16px;padding-left:18px;color:#243247}#vz-m li{margin:3px 0}' +
    '#vz-m .vz-btns{display:flex;flex-wrap:wrap;gap:10px;align-items:center}#vz-m .vz-try{border:0;border-radius:12px;padding:11px 16px;background:#eef5ff;color:#004aad;font:700 14.5px Arial,sans-serif;cursor:pointer}#vz-m .vz-try:hover{background:#dfeaff}' +
    '#vz-m .vz-x{position:absolute;right:10px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:#f1f4f9;color:#41526b;font-size:20px;line-height:1;cursor:pointer}#vz-m .vz-sm{font-size:13px;color:#6a7a92;margin-top:12px}#vz-m a.vz-lk{color:#004aad;font-weight:700}' +
    '@media(max-width:600px){#vz-m .vz-c{flex-direction:column}#vz-m .vz-sh{flex:0 0 auto;max-height:190px}#vz-m .vz-sh img{max-width:150px}}' +
    /* sayaç */
    '#vz-tm{position:fixed;left:14px;bottom:14px;z-index:2147482000;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#0a1f44;color:#fff;font:700 13px Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3)}#vz-tm i{width:8px;height:8px;border-radius:50%;background:#ffd400;font-style:normal}#vz-tm a{color:#ffd400!important;text-decoration:none!important}' +
    /* yan sütun */
    '.vz-side{display:block;flex:0 0 auto!important;margin:0 0 18px;padding:16px;border-radius:16px;background:linear-gradient(160deg,#002f6c,#004aad 60%,#2f86ff);color:#fff!important;text-decoration:none!important;overflow:hidden;position:relative;font:14px/1.45 Arial,sans-serif}' +
    '.vz-side .vz-h{display:flex;gap:10px;align-items:center;margin-bottom:10px}.vz-side .vz-h b{font-size:17px;display:block}.vz-side .vz-h small{color:#cfe0ff;font-size:12.5px}' +
    '.vz-side .vz-ph{display:flex;gap:8px;margin:12px 0}.vz-side .vz-ph img{flex:1 1 0!important;min-width:0;width:30%!important;height:auto!important;border-radius:10px!important;box-shadow:0 6px 16px rgba(0,0,0,.3)!important}' +
    '.vz-side ul{margin:0 0 12px;padding:0;list-style:none}.vz-side li{padding-left:18px;position:relative;margin:4px 0;color:#e6efff}.vz-side li:before{content:"";position:absolute;left:2px;top:7px;width:8px;height:8px;border-radius:2px;background:#ffd400}' +
    '.vz-side .vz-go{display:flex;align-items:center;justify-content:space-between;gap:10px}.vz-side .vz-go span{font-weight:700;color:#ffd400}' +
    /* footer */
    '.vz-foot{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 22px;padding:14px 16px;border-radius:16px;background:linear-gradient(120deg,#002f6c,#004aad 60%,#2f86ff);color:#fff;font:14.5px/1.45 Arial,sans-serif}.vz-foot .vz-t{flex:1 1 240px}.vz-foot b{display:block;font-size:16px;color:#fff}.vz-foot span{color:#d6e5ff}.vz-foot a.vz-more{color:#fff!important;font-weight:700;text-decoration:underline!important}' +
    /* ana sayfa kartı */
    '.vz-rot{position:relative;flex:1 1 100%;width:100%;display:grid;grid-template-columns:minmax(0,1fr)}' +
    '.cgh .cgh-stats .vz-rot>a.cgh-ls{grid-area:1/1;position:relative!important;margin:0;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .45s ease,transform .45s ease,visibility 0s linear .45s}' +
    '.cgh .cgh-stats .vz-rot>a.cgh-ls.vz-on{opacity:1;visibility:visible;transform:none;transition:opacity .45s ease,transform .45s ease,visibility 0s}' +
    '.cgh .cgh-stats .vz-rot>a.cgh-ls .cgh-ls-foot{flex:1 1 auto}' +
    '.vz-rot .vz-d{position:absolute;left:18px;top:84px;z-index:4;display:flex;gap:5px;padding:5px 7px;border-radius:999px;background:rgba(255,255,255,.92);box-shadow:0 1px 4px rgba(0,40,110,.18)}.vz-rot .vz-d button{width:16px;height:6px;padding:0;border:0;border-radius:3px;background:rgba(0,74,173,.25);cursor:pointer}.vz-rot .vz-d button.on{background:#004aad}' +
    '.cgh .cgh-stats a.cgh-ls .vz-rx{background:linear-gradient(180deg,#fbfdff,#e8f0ff);cursor:pointer;padding:12px 14px 0 14px}' +
    '.vz-rx-t{position:relative;z-index:2;display:grid;grid-template-columns:34px repeat(3,1fr);gap:3px 6px;font:800 13px/1.35 "Exo 2",Arial,sans-serif;color:#0a1f44;text-align:center}.cgh .vz-rx-t i{font-style:normal;color:#0a1f44!important;opacity:1!important;filter:none!important;background:none!important}.cgh .vz-rx-t i:nth-child(-n+4){font-size:10.5px;letter-spacing:.06em;color:#5b6b82!important}.cgh .vz-rx-t i:nth-child(4n+1){text-align:left;font-size:11px;color:#004aad!important}' +
    '.vz-rx-hl{position:absolute;z-index:1;top:8px;bottom:8px;left:calc(14px + 40px);width:calc((100% - 28px - 52px)/3);border-radius:8px;background:rgba(255,212,0,.45);box-shadow:0 0 0 2px #ffd400;animation:vzrx 6s ease-in-out infinite}' +
    '@keyframes vzrx{0%,28%{transform:translateX(0)}36%,61%{transform:translateX(calc(100% + 6px))}69%,94%{transform:translateX(calc(200% + 12px))}100%{transform:translateX(0)}}@media(prefers-reduced-motion:reduce){.vz-rx-hl{animation:none}}' +
    '.vz-hs{background:linear-gradient(120deg,#002f6c,#004aad 60%,#2f86ff)!important;display:flex!important;align-items:center;gap:12px;padding:0 14px;overflow:hidden;position:relative}' +
    '.vz-hs .vz-ico{width:52px;height:52px;flex:0 0 52px;border-radius:13px}.vz-hs .vz-hs-t{color:#fff;font:800 15px/1.2 Arial,sans-serif}.vz-hs .vz-hs-t small{display:block;margin-top:3px;font-weight:600;font-size:12px;color:#cfe0ff}' +
    '.vz-hs .vz-hs-ph{position:absolute;right:14px;top:10px;display:flex;gap:6px;transform:rotate(-8deg)}.vz-hs .vz-hs-ph img{width:46px!important;height:auto!important;border-radius:7px;box-shadow:0 4px 12px rgba(0,0,0,.35)}' +
    '.vz-hs .vz-hs-ph img:nth-child(3){display:none}' +
    /* koyu tema */
    'html[data-cg-theme=dark] #vz-m .vz-c{background:#131f33;color:#e6edf7}html[data-cg-theme=dark] #vz-m h3{color:#fff}html[data-cg-theme=dark] #vz-m p,html[data-cg-theme=dark] #vz-m ul{color:#c3d0e2}html[data-cg-theme=dark] #vz-m .vz-try{background:#1d2d48;color:#8fbcff}' +
    '@media print{.vz-rib,.vz-side,.vz-foot,#vz-tm,#vz-m{display:none!important}.vz-lock:after{display:none}}';

  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstChild; }
  function badge(extra) {
    if (AND) return '<span style="display:inline-block;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.14);font:700 13px Arial,sans-serif;color:#fff">iPhone ve iPad\'de · Android yakında</span>';
    return '<a class="vz-b" href="' + APP + '" target="_blank" rel="noopener" data-vz="appstore' + (extra || '') + '" aria-label="Vizus\'u App Store\'dan indirin">' + APPLE + '<span><small>App Store\'dan</small><strong>İndirin</strong></span></a>';
  }
  var ICON = '<img class="vz-ico" src="' + CDN + 'ikon.webp" alt="Vizus" width="44" height="44" loading="lazy">';

  /* ---------- menü ---------- */
  function nav() {
    /* Masaüstünde üst sağdaki Vizus düğmesi temada; tema eskiyse menüye bağlantı ekle */
    var n = document.querySelector('.cgn-nav');
    if (n && !document.querySelector('.cgn-vz') && !n.querySelector('.vz-nav')) n.appendChild(el('<a class="vz-nav" href="' + PAGE + '">Vizus<span class="vz-new">YENİ</span></a>'));
    var m = document.querySelector('.cgn-m-cta');
    if (m && !m.querySelector('.vz-mnav')) m.insertBefore(el('<a class="vz-mnav" href="' + PAGE + '">Vizus uygulaması · YENİ</a>'), m.firstChild);
  }

  /* ---------- footer ---------- */
  function foot() {
    var c = document.querySelector('.cgx-fc'); if (!c || document.querySelector('.vz-foot')) return;
    var p = c.parentNode;
    p.parentNode.insertBefore(el('<div class="vz-foot">' + ICON + '<div class="vz-t"><b>Vizus: Optisyen ve Göz Hekimi</b><span>Bu sitedeki araçlar ve daha fazlası tek uygulamada. Çevrimdışı, tam ekran, işletme logonuzla.</span></div>' + badge('-footer') + '<a class="vz-more" href="' + PAGE + '">Ayrıntılar</a></div>'), p);
  }

  /* ---------- ana sayfa dönen kart ---------- */
  function home() {
    var r = document.querySelector('.cgh-rot'); if (!r || r.classList.contains('vz-rot')) return;
    var cards = [].slice.call(r.querySelectorAll(':scope>a.cgh-ls')); if (!cards.length) return;
    var v = el('<a class="cgh-ls" href="' + PAGE + '" aria-label="Vizus uygulaması: App Store\'da yayında"><span class="cgh-ls-new">YENİ</span><span class="cgh-ls-scene vz-hs" aria-hidden="true">' +
      '<img class="vz-ico" src="' + CDN + 'ikon.webp" alt="" width="52" height="52"><span class="vz-hs-t">Vizus<small>App Store\'da</small></span>' +
      '<span class="vz-hs-ph"><img src="' + CDN + 'iphone-2.webp" alt=""><img src="' + CDN + 'iphone-3.webp" alt=""><img src="' + CDN + 'iphone-5.webp" alt=""></span></span>' +
      '<span class="cgh-ls-foot"><span class="cgh-ls-t"><b class="cgh-x">Vizus uygulaması</b><span>65 araç cebinizde, optisyen ve göz hekimleri için</span></span><span aria-hidden="true" class="cgh-ls-go"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></span></a>');
    /* Mevcut kartları yeni kaba taşı: eski döngü kopuk kalır, kartların kendi animasyonları sürer */
    var n = document.createElement('div'); n.className = 'vz-rot';
    var rx = el('<a class="cgh-ls" href="/p/gozluk-receteni-oku.html" aria-label="Reçeteni Oku: gözlük reçetendeki değerleri öğren"><span class="cgh-ls-scene vz-rx" aria-hidden="true">' +
      '<span class="vz-rx-t"><i></i><i>SPH</i><i>CYL</i><i>AKS</i><i>SAĞ</i><i>−1,75</i><i>−0,50</i><i>180</i><i>SOL</i><i>−2,00</i><i>−0,75</i><i>175</i></span><span class="vz-rx-hl"></span></span>' +
      '<span class="cgh-ls-foot"><span class="cgh-ls-t"><b class="cgh-x">Reçeteni Oku</b><span>Reçetendeki her değeri sade dille öğren</span></span><span aria-hidden="true" class="cgh-ls-go"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></span></a>');
    cards.unshift(v); /* Vizus ilk sırada */
    cards.push(rx);
    cards.forEach(function (a) { n.appendChild(a); });
    /* Kartların stil ve script etiketleri de bu kutunun içinde: onları da taşı */
    [].slice.call(r.children).forEach(function (c) { if (c.tagName === 'STYLE' || c.tagName === 'SCRIPT') n.appendChild(c); });
    var names = cards.map(function (a) { var b = a.querySelector('.cgh-x'); return b ? b.textContent : 'Kart'; });
    var d = el('<span class="vz-d">' + names.map(function (x) { return '<button type="button" aria-label="' + x + '"></button>'; }).join('') + '</span>');
    n.appendChild(d);
    r.parentNode.replaceChild(n, r);
    var bs = d.querySelectorAll('button'), i = 0, t, hov = false;
    function set(k) { i = k; cards.forEach(function (a, j) { a.classList.toggle('vz-on', j === k); }); for (var j = 0; j < bs.length; j++) bs[j].classList.toggle('on', j === k); }
    function go() { clearInterval(t); t = setInterval(function () { if (!hov) set((i + 1) % cards.length); }, 5000); }
    [].forEach.call(bs, function (b, k) { b.addEventListener('click', function () { set(k); go(); }); });
    n.addEventListener('pointerenter', function () { hov = true; }); n.addEventListener('pointerleave', function () { hov = false; });
    set(0); go();
  }

  /* ---------- yan sütun ---------- */
  function side(n) {
    n = n || 0;
    var s = document.getElementById('cgs');
    if (!s || !s.children.length) { if (n < 40) setTimeout(function () { side(n + 1); }, 250); return; }
    if (s.querySelector('.vz-side')) return;
    var c = el('<a class="vz-side" href="' + PAGE + '"><span class="vz-h">' + ICON + '<span><b>Vizus</b><small>Optisyen ve göz hekimi araçları</small></span></span>' +
      '<span class="vz-ph"><img src="' + CDN + 'iphone-2.webp" alt="Cam Gösterim Stüdyosu" loading="lazy"><img src="' + CDN + 'iphone-3.webp" alt="Gözlük Camı Simülatörü" loading="lazy"><img src="' + CDN + 'iphone-4.webp" alt="Görme eşeli" loading="lazy"></span>' +
      '<ul><li>Camı danışana canlı gösterin</li><li>Kalibre görme eşeli ve kumanda</li><li>65 araç, çevrimdışı çalışır</li></ul>' +
      '<span class="vz-go"><span>App Store\'da yayında</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>');
    var t = s.querySelector('.cgs-tool');
    if (t && t.nextSibling) s.insertBefore(c, t.nextSibling); else if (t) s.appendChild(c);
    else if (s.lastElementChild && /reklam/i.test(s.lastElementChild.textContent)) s.insertBefore(c, s.lastElementChild);
    else s.appendChild(c);
  }

  /* ---------- araç sayfası şeridi ---------- */
  function toolSets() {
    var o = { dr: {}, pro: {}, all: {} };
    function add(sel, k) { [].forEach.call(document.querySelectorAll(sel + ' a[href*="/p/"]'), function (a) { var m = (a.getAttribute('href') || '').match(/\/p\/([^/?#]+)\.html/); if (m) { o.all[m[1]] = 1; if (k) o[k][m[1]] = 1; } }); }
    add('#cgn-p-dr', 'dr'); add('#cgn-p-pro', 'pro'); add('#cgn-p-arac');
    return o;
  }
  var SKIP = /^(hakknda|iletisim|gizlilik|sorumluluk|cerez|vizus|video|ara$|optik-magazalar|goz-saglg-merkezleri|onemli-gunler|.*-optik-magazalar|.*-goz-saglg)/;
  function ribbon() {
    if (!slug || SKIP.test(slug) || document.querySelector('.vz-rib')) return;
    var b = document.querySelector('.post-body'); if (!b) return;
    var T = toolSets();
    var isTool = T.all[slug] || G || NOTE[slug] || b.querySelector('[id^="cgt-"],#pdsim-app,.cgs,.cgt-main') || /test|simulator|hesapla|olcer|okuyucu/.test(slug);
    if (!isTool) return;
    var h, s;
    if (G) {
      h = G.ad + ': tam sürüm Vizus uygulamasında';
      s = 'Bu sayfada temel gösterim ücretsiz. ' + G.sel.map(function (x) { return x[1]; }).slice(0, 4).join(', ') + ' gibi özellikler Vizus PRO\'da.';
      s += '<br><span class="vz-pill">' + (open_() ? 'Deneme açık' : 'Web\'de bugün ' + left() + ' ücretsiz deneme hakkınız var') + '</span>';
    } else if (NOTE[slug]) { h = 'Bu araç Vizus uygulamasında da var'; s = NOTE[slug]; }
    else if (T.dr[slug]) { h = 'Göz hekimleri için Vizus'; s = 'Bu araç ve klinik araçların tamamı uygulamada: çevrimdışı, tam ekran, sonuçları kaydedip yazdırma.'; }
    else if (T.pro[slug]) { h = 'Optisyenler için Vizus'; s = 'Bu araç ve mağazada gösterim araçlarının tamamı uygulamada: tam ekran, çevrimdışı, işletmenizin logosuyla.'; }
    else { h = 'Bu araç Vizus uygulamasında'; s = 'Optisyen ve göz hekimleri için 65 araç tek uygulamada. iPhone ve iPad\'de çevrimdışı çalışır.'; }
    b.insertBefore(el('<div class="vz-rib">' + ICON + '<div class="vz-t"><b>' + h + '</b><span>' + s + '</span></div><div class="vz-act">' + badge('-serit') + '<a class="vz-more" href="' + PAGE + '">Ayrıntılar</a></div></div>'), b.firstChild);
  }

  /* ---------- PRO kilidi ---------- */
  function feat(t) {
    if (!G) return null;
    for (var i = 0; i < G.sel.length; i++) { var m = t.closest && t.closest(G.sel[i][0]); if (m) return [m, G.sel[i][1]]; }
    return null;
  }
  function mark() {
    if (!G) return;
    var on = !open_();
    G.sel.forEach(function (x) { [].forEach.call(document.querySelectorAll(x[0]), function (e) { e.classList.toggle('vz-lock', on); }); });
  }
  function modal(name, target) {
    close();
    var L = left(), shot = CDN + 'iphone-' + (G ? G.img : 1) + '.webp';
    var tryB = L > 0
      ? '<button type="button" class="vz-try" data-vz-try>Web\'de 10 dakika dene (bugün ' + L + ' hak)</button>'
      : '<span class="vz-sm" style="margin:0">Bugünkü 3 ücretsiz deneme hakkınız doldu. Yarın yenilenir.</span>';
    var m = el('<div id="vz-m" role="dialog" aria-modal="true" aria-labelledby="vz-mt"><div class="vz-c"><button type="button" class="vz-x" aria-label="Kapat">×</button>' +
      '<div class="vz-sh"><img src="' + shot + '" alt=""></div><div class="vz-in">' +
      '<div class="vz-k"><img src="' + CDN + 'ikon.webp" alt="">Vizus PRO</div>' +
      '<h3 id="vz-mt">' + name + ' Vizus PRO\'da</h3>' +
      '<p>' + (G ? G.ad : 'Bu araç') + ' web\'de sınırlı sürümle çalışıyor. Tam sürüm Vizus uygulamasında:</p>' +
      '<ul><li>Tam ekran ve sunum modu, mağazada müşteriye gösterim</li><li>Sonuçları kaydetme ve yazdırma</li><li>İşletmenizin logosu ve adıyla markalama</li><li>İnternet olmadan çalışır</li></ul>' +
      '<div class="vz-btns">' + badge('-pencere') + tryB + '</div>' +
      (AND ? '<p class="vz-sm">Vizus şu an iPhone ve iPad için yayında. Android sürümü hazırlanıyor.</p>' : '<p class="vz-sm">Uygulama ücretsiz indirilir; PRO özellikler uygulama içinde açılır. <a class="vz-lk" href="' + PAGE + '">Ayrıntılar</a></p>') +
      '</div></div></div>');
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('.vz-x')) { close(); return; }
      if (e.target.closest('[data-vz-try]')) {
        if (startTrial()) { close(); mark(); timer(); refreshRib(); if (target && document.contains(target)) target.click(); }
      }
    });
    document.addEventListener('keydown', esc);
    var f = m.querySelector('.vz-x'); if (f) f.focus();
  }
  function esc(e) { if (e.key === 'Escape') close(); }
  function close() { var m = document.getElementById('vz-m'); if (m) m.parentNode.removeChild(m); document.removeEventListener('keydown', esc); }
  function refreshRib() { var p = document.querySelector('.vz-rib .vz-pill'); if (p) p.textContent = open_() ? 'Deneme açık' : 'Web\'de bugün ' + left() + ' ücretsiz deneme hakkınız var'; }

  var tmI;
  function timer() {
    clearInterval(tmI);
    var t = document.getElementById('vz-tm');
    if (!G || !open_()) { if (t) t.parentNode.removeChild(t); return; }
    if (!t) { t = el('<div id="vz-tm"><i></i><span></span><a href="' + APP + '" target="_blank" rel="noopener">Uygulamayı indir</a></div>'); document.body.appendChild(t); }
    function tick() {
      var r = st().u - Date.now();
      if (r <= 0) { clearInterval(tmI); t.parentNode && t.parentNode.removeChild(t); mark(); refreshRib(); return; }
      var mm = Math.floor(r / 60000), ss = Math.floor(r / 1000) % 60;
      t.querySelector('span').textContent = 'Tam sürüm denemesi ' + mm + ':' + (ss < 10 ? '0' : '') + ss;
    }
    tick(); tmI = setInterval(tick, 1000);
  }
  function gate() {
    if (!G) return;
    /* Kameradan progresif kısayolu (?ar=1) da PRO */
    if (slug === 'cam-gosterim-studyosu' && /[?&]ar=1/.test(location.search) && !open_()) {
      location.replace(location.pathname + '#vizus'); return;
    }
    window.addEventListener('click', function (e) {
      if (open_()) return;
      var f = feat(e.target); if (!f) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      modal(f[1], f[0]);
    }, true);
    /* Araçlar düğmelerini yeniden çiziyor: PRO etiketlerini güncel tut */
    var root = document.querySelector('.post-body');
    if (root && window.MutationObserver) { var q; new MutationObserver(function () { clearTimeout(q); q = setTimeout(mark, 60); }).observe(root, { childList: true, subtree: true }); }
    mark(); timer();
    if (location.hash === '#vizus') setTimeout(function () { modal('Kameradan canlı gösterim', null); }, 400);
  }

  function go() {
    if (!document.getElementById('vz-css')) { var s = document.createElement('style'); s.id = 'vz-css'; s.textContent = css; document.head.appendChild(s); }
    try { nav(); } catch (e) {}
    try { foot(); } catch (e) {}
    try { home(); } catch (e) {}
    try { if (!slug && /\/\d{4}\/\d{2}\//.test(path)) side(); } catch (e) {}
    try { ribbon(); } catch (e) {}
    try { gate(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
