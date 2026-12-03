/* ZER0 Christmas: lights, snow, Santa hat, garland and a countdown. Runs 1 Dec - 6 Jan automatically.
   ?xmas=1 previews it any time, ?xmas=0 hides it. The banner button turns it on or off for good. */
(function () {
  var now = new Date(), month = now.getMonth(), day = now.getDate();
  var season = month === 11 || (month === 0 && day <= 6);
  var m = location.search.match(/[?&]xmas=([01])/), pref = null;
  try { pref = localStorage.getItem('zeroXmas'); } catch (e) {}
  var on = m ? m[1] === '1' : pref ? pref === 'on' : season;
  if (!on) return;

  function msg() {
    var xmas = new Date(now.getFullYear(), 11, 25), days = Math.ceil((xmas - new Date(now.getFullYear(), month, day)) / 86400000);
    if (month === 11 && day === 25) return '<b>Merry Christmas!</b> Wishing you a happy one from all of us';
    if (month === 11 && day === 24) return '<b>Christmas Eve!</b> Just 1 more sleep';
    if (month === 11 && day < 24) return '<b>' + days + ' days</b> until Christmas';
    if (month === 11) return '<b>Happy holidays!</b> New Year is almost here';
    if (month === 0 && day <= 6) return '<b>Happy New Year ' + now.getFullYear() + '!</b>';
    return '<b>Merry Christmas!</b> Season\u2019s greetings from ZER0 Updates';
  }
  function setPref(v) { try { localStorage.setItem('zeroXmas', v); } catch (e) {} location.href = location.pathname + location.hash; }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  ready(function () {
    var top = document.querySelector('.topbar');
    if (top && !document.querySelector('.xm-banner')) {
      var b = document.createElement('div');
      b.className = 'xm-banner';
      b.innerHTML = '<span>\uD83C\uDF84 Merry Christmas from ZER0 Updates</span><span>' + msg() + '</span><button type="button">Turn off decorations</button>';
      b.querySelector('button').onclick = function () { setPref('off'); };
      top.insertAdjacentElement('afterend', b);
    }
    /* lights */
    if (top) {
      var box = document.createElement('div');
      box.className = 'xm-lights'; box.setAttribute('aria-hidden', 'true');
      top.appendChild(box);
      var fill = function () {
        var n = Math.ceil(window.innerWidth / 28) + 1, h = '';
        for (var i = 0; i < n; i++) h += '<i style="left:' + (i * 28 + 10) + 'px;--n:' + i + '"></i>';
        box.innerHTML = h;
      };
      fill();
      var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fill, 200); });
    }
    /* santa hat on the logo */
    var logo = document.querySelector('.topbar .brandlogo') || document.querySelector('.brandlogo');
    if (logo) logo.insertAdjacentHTML('beforeend', '<svg class="xm-hat" viewBox="0 0 34 30" aria-hidden="true"><path d="M4 24 C6 10 14 3 27 4 C24 8 25 14 30 22 Z" fill="#dc2626"/><path d="M4 24 C6 18 8 14 11 11" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><rect x="2" y="21" width="30" height="7" rx="3.5" fill="#fff"/><circle cx="27" cy="5" r="4" fill="#fff"/></svg>');
    /* garland + ornaments on the hero */
    var hero = document.querySelector('.hero');
    if (hero) {
      hero.insertAdjacentHTML('afterbegin', '<div class="xm-garland" aria-hidden="true"></div><span class="xm-orn" style="right:18px;bottom:16px" aria-hidden="true">\uD83C\uDF81</span><span class="xm-orn" style="right:62px;bottom:30px;animation-delay:-2s" aria-hidden="true">\u2B50</span>');
    }
    /* footer greeting */
    var foot = document.querySelector('footer');
    if (foot) {
      var p = document.createElement('p');
      p.className = 'xm-foot';
      p.innerHTML = '\uD83C\uDF85 Happy holidays from the ZER0 Updates team <button type="button">Turn off decorations</button>';
      p.querySelector('button').onclick = function () { setPref('off'); };
      foot.insertBefore(p, foot.firstChild);
    }
    /* snow */
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d'), W = 0, H = 0, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 1.5), running = true;
    cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    function size() {
      W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var want = Math.min(70, Math.max(22, Math.floor(W * H / 16000)));
      while (flakes.length < want) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, s: 0.35 + Math.random() * 0.9, p: Math.random() * 6.28, d: 0.4 + Math.random() * 0.8 });
      flakes.length = want;
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.p += 0.012; f.x += Math.sin(f.p) * f.d;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 1.6, 0, 6.283); ctx.fillStyle = 'rgba(125,165,255,.22)'; ctx.fill();
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    size(); window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) requestAnimationFrame(frame); });
    requestAnimationFrame(frame);
  });
})();
