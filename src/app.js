/* Proxima Cloud CRM: 2026 in review. No dependencies. Colors follow proximacloudcrm.com. */
(function () {
  var root = document.querySelector('.pyr26');
  if (!root || root.getAttribute('data-ready')) return;
  root.setAttribute('data-ready', '1');

  var BLUE = '#6983df', SKY = '#00b4ba', WHITE = '#ffffff';
  var MAP = '__MAP__';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || root).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || root).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a), 0, 1); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t * t * (3 - 2 * t); };
  var rnd = function (n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  function fit(c) {
    var w = c.clientWidth, h = c.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
    var x = c.getContext('2d');
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, w, h);
    return { x: x, w: w, h: h, small: root.clientWidth <= 860 };
  }

  /* ---------- 1. Hero: the cloud of the Proxima Cloud CRM logo opens into the page ---------- */
  var intro = still ? 1 : 0, langs = $('.pyr-langs');
  function hero(c, p) {
    var g = fit(c), x = g.x, w = g.w, h = g.h;
    var cell = g.small ? 34 : 46, cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
    x.fillStyle = '#8ea2ea';
    for (var i = 0; i < cols * rows; i++) {
      var r = rnd(i + 3);
      if (r < 0.8) continue;
      var cx = i % cols, cy = Math.floor(i / cols), s = cell * (0.12 + 0.2 * rnd(i + 90));
      if (!g.small && cx * cell < w * 0.5 && Math.abs(cy * cell - h / 2) < h * 0.28) continue;
      x.globalAlpha = (r - 0.8) * 2.2 * (g.small ? 0.7 : 1);
      x.fillRect(cx * cell + cell / 2 - s / 2, cy * cell - p * h * 0.5 * rnd(i + 40), s, s);
    }
    x.globalAlpha = 1;
    var size = g.small ? Math.min(w * 0.42, h * 0.25) : Math.min(w * 0.23, h * 0.4), u = size / 204;
    var mx = g.small ? w / 2 - size / 2 : Math.min(w * 0.9, w / 2 + 500) - size, my = g.small ? Math.max(h * 0.17, langs.offsetTop + langs.offsetHeight + 20) : h / 2 - size / 2;
    /* the mark stays its size; only the cloud grows until it is the page */
    var t = ease(seg(p, 0.05, 0.85));
    var part = function (at, dx, dy, paint) {
      var e = 1 - Math.pow(1 - seg(intro, at, at + 0.6), 3);
      x.save(); x.globalAlpha = e;
      x.translate(mx + dx * (1 - e) * size, my + dy * (1 - e) * size); x.scale(u, u);
      paint(); x.restore();
    };
    part(0, 0, 0.35, function () { x.fillStyle = '#0866ab'; x.fillRect(0, 0, 204, 204); });
    part(0.2, 0.5, 0, function () { x.fillStyle = '#198ccd'; x.fillRect(102, 102, 102, 102); ring(x); });
    part(0.4, 0, -0.6, function () {
      /* from its place in the logo to large enough to cover the screen */
      var k = Math.pow(Math.max(w, h) / u / 18, t), cx = 79, cy = 78;
      x.translate(mix(cx, (w / 2 - mx) / u, t), mix(cy, (h / 2 - my) / u, t)); x.scale(k, k); x.translate(-cx, -cy);
      cloud(x);
    });
    if (t > 0.98) { x.globalAlpha = 1; x.fillStyle = WHITE; x.fillRect(0, 0, w, h); }
    x.globalAlpha = 1;
  }
  /* the logo mark, in the units of a 204 x 204 square */
  function cloud(x) {
    x.fillStyle = WHITE; x.beginPath();
    [[44, 85.5, 17], [65, 63, 24], [93, 72, 17.5], [116, 86, 16.5]].forEach(function (c) { x.moveTo(c[0] + c[2], c[1]); x.arc(c[0], c[1], c[2], 0, 7); });
    x.rect(44, 69.5, 72, 33); x.fill();
  }
  function ring(x) {
    var at = function (a, r) { return [153 + Math.cos(a) * r, 154 + Math.sin(a) * r]; };
    var path = function (p) { x.beginPath(); p.forEach(function (q, i) { x[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); x.stroke(); };
    x.strokeStyle = WHITE; x.lineWidth = 23; x.beginPath(); x.arc(153, 154, 33.5, 0, 7); x.stroke();
    x.strokeStyle = x.fillStyle = '#198ccd'; x.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) { var a = i * Math.PI / 2; path([at(a - 0.07, 46), at(a + 0.15, 34), at(a - 0.07, 21)]); }
    [4, 7, 10, 13].forEach(function (n, i) { x.fillRect(121 + i * 4.6, 136 - n, 3, n); });
    x.lineWidth = 2; x.beginPath(); x.arc(175.5, 130.5, 6, 0, 7); x.stroke(); x.fillRect(174.6, 127.5, 2, 6);
    x.beginPath(); x.arc(129.5, 176, 6, 0, 7); x.stroke(); path([[129.5, 172.5], [129.5, 176.5], [132, 177.5]]);
    [12, 8, 5].forEach(function (n, i) { x.fillRect(169, 171 + i * 4.6, n, 2.4); });
  }

  /* ---------- 2. The same 46 squares: clients, score ---------- */
  function squares(c, a, b) {
    var g = fit(c), x = g.x, w = g.w, h = g.h, N = 46;
    var cols = w > h * 1.15 ? 8 : 7, rows = Math.ceil(N / cols);
    var pitch = Math.min(w / cols, h * 0.86 / rows), gx = (w - pitch * cols) / 2, gy = (h - pitch * rows) / 2;
    var bp = Math.min(w / 5, h * 0.8 / 2), bx = (w - bp * 5) / 2, by = (h - bp * 2) / 2;
    for (var i = N - 1; i >= 0; i--) {
      var lag = i / N * 0.45, k = i % 10;
      var ta = ease(clamp(a * 1.45 - lag, 0, 1)), tb = ease(clamp(b * 1.45 - k / 10 * 0.45, 0, 1));
      var s0 = pitch * (0.15 + 0.35 * rnd(i)), s1 = pitch * 0.84;
      var X = mix(rnd(i + 7) * w, gx + (i % cols) * pitch + pitch * 0.08, ta);
      var Y = mix(rnd(i + 31) * h, gy + Math.floor(i / cols) * pitch + pitch * 0.08, ta), S = mix(s0, s1, ta);
      X = mix(X, bx + (k % 5) * bp + bp * 0.06, tb); Y = mix(Y, by + Math.floor(k / 5) * bp + bp * 0.06, tb); S = mix(S, bp * 0.88, tb);
      x.globalAlpha = mix(0.35, 1, ta);
      x.fillStyle = rnd(i + 61) > 0.72 && b < 0.5 ? SKY : BLUE;
      if (k === 9) {
        x.fillStyle = b < 0.02 ? BLUE : mixCol([105, 131, 223], [219, 225, 244], tb);
      }
      x.beginPath(); if (x.roundRect) x.roundRect(X, Y, S, S, S * 0.12); else x.rect(X, Y, S, S); x.fill();
    }
    x.globalAlpha = 1;
  }
  var FONT = getComputedStyle(root).fontFamily;
  function mixCol(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(mix(v, b[i], t)); }).join(',') + ')'; }

  /* ---------- 3. World map in squares ---------- */
  var cells = [];
  MAP.split('.').forEach(function (row, y) {
    var col = 0;
    for (var i = 0; i < row.length; i += 2) {
      var n = parseInt(row.charAt(i + 1), 36);
      if (row.charAt(i) !== '0') for (var j = 0; j < n; j++) cells.push([col + j, y, +row.charAt(i)]);
      col += n;
    }
  });
  function map(c, toBr, toUs) {
    var g = fit(c), x = g.x, w = g.w, h = g.h, m = g.small;
    /* on phones the map of the United States stays above its text, however long the text is */
    var usText = $$('.pyr-map .pyr-cap')[2].offsetTop, end = mix(h * 0.62, Math.min(h * 0.62, usText), toUs);
    var fx = m ? w / 2 : w * 0.69, fy = m ? mix(h * 0.3, Math.min(h * 0.3, usText * 0.5), toUs) : h / 2;
    var v0 = [m ? 58 : 72, m ? 27 : 26, m ? w / 92 : w * 0.76 / 144];
    var vb = [51, 35.5, m ? Math.min(w / 24, h * 0.5 / 22) : Math.min(w * 0.5 / 24, h / 25)];
    var vu = [33.5, 16.5, m ? Math.min(w / 27, h * 0.5 / 18, usText / 13) : Math.min(w * 0.54 / 27, h / 20)];
    var v = [0, 1, 2].map(function (i) { return mix(mix(v0[i], vb[i], toBr), vu[i], toUs); });
    /* pull back a little while travelling from Brazil to the United States */
    v[2] *= 1 - 0.35 * Math.sin(Math.PI * toUs);
    var s = v[2] * 0.82;
    cells.forEach(function (q) {
      var X = fx + (q[0] - v[0]) * v[2], Y = fy + (q[1] - v[1]) * v[2];
      if (X < -s || Y < -s || X > w || Y > h) return;
      var veil = m ? 1 - seg(Y, end - h * 0.1, end - s) : seg(X, w * 0.36, w * 0.46);
      if (!veil) return;
      var on = q[2] === 3 ? 1 - toUs : q[2] === 2 ? 1 - toBr + toUs : 0;
      x.globalAlpha = veil;
      x.fillStyle = q[2] > 1 ? mixCol([62, 75, 134], [0, 180, 186], clamp(on, 0, 1)) : '#3e4b86';
      x.fillRect(X, Y, s, s);
    });
    var city = function (lon, lat, name, a) {
      if (a <= 0) return;
      var X = fx + (Math.floor((lon + 180) / 2.5) - v[0]) * v[2], Y = fy + (Math.floor((80 - lat) / 2.5) - v[1]) * v[2];
      x.globalAlpha = a; x.fillStyle = WHITE; x.fillRect(X, Y, s, s);
      x.font = '500 ' + (m ? 14 : 18) + 'px ' + FONT; x.textAlign = 'left'; x.textBaseline = 'middle';
      if (X + v[2] + 12 + x.measureText(name).width < w) x.fillText(name, X + v[2] + 6, Y + s / 2);
      else { x.textAlign = 'right'; x.fillText(name, w - 10, Y + v[2] * 2.4); }
    };
    city(-75.16, 39.95, $('.pyr-map').getAttribute('data-city'), seg(toUs, 0.85, 1));
    x.globalAlpha = 1;
  }

  /* ---------- Small parts ---------- */
  var GLYPHS = {
    offline: '.1111..1221..1221..1221..1111..1331.',
    objects: '111222111222111222333.1.333111333.1.',
    score: '.....1.....1...2.1...2.1.3.2.1.3.2.1',
    geo: '112222111222113322133332333322.33322',
    teams: '......1111.21111221111221111.2......'
  };
  var rowsEl = $$('.pyr-rows li').map(function (li) {
    var box = $('.pyr-glyph', li);
    GLYPHS[li.getAttribute('data-row')].split('').forEach(function (ch) {
      var i = document.createElement('i');
      i.style.background = { '1': BLUE, '2': SKY, '3': '#b3e7e9', '.': 'transparent' }[ch];
      box.appendChild(i);
    });
    return { el: li, px: $$('i', box) };
  });
  var wave = $('.pyr-wave'), bars = [];
  for (var i = 0; i < 48; i++) { bars.push(document.createElement('i')); wave.appendChild(bars[i]); }
  function setWave(p) {
    bars.forEach(function (b, i) {
      var live = i / 48 < p, n = 0.2 + 0.8 * Math.abs(Math.sin(i * 0.9) * rnd(i + 5));
      b.style.height = (live ? Math.round(n * 100) : 10) + '%';
      b.style.opacity = live ? 1 : 0.4;
    });
  }
  setWave(1);

  function show(caps, at) {
    caps.forEach(function (c, i) {
      var o = ease(clamp(Math.min(i === 0 ? 1 : (at - i + 0.5) * 3.2, i === caps.length - 1 ? 1 : (i + 0.5 - at) * 3.2), 0, 1));
      c.style.translate = '0 ' + (at > i ? -1 : 1) * (1 - o) * 28 + 'px';
      c.style.opacity = o; c.style.visibility = o > 0 ? 'visible' : 'hidden';
    });
  }

  var scenes = {}, counter = $('[data-count]');
  $$('.pyr-scene').forEach(function (el) {
    scenes[el.getAttribute('data-scene')] = { el: el, pin: $('.pyr-pin', el), canvas: $('canvas', el), caps: $$('.pyr-cap', el),
      body: $$('.pyr-caps,.pyr-stage,.pyr-voice-grid,.pyr-events-in,.pyr-vision figure', el) };
  });
  var said = $$('.pyr-said span'), fields = $$('.pyr-card dd'), status = $('.pyr-status'), READY = status.textContent;
  var words = [], wp = $('.pyr-words');
  if (!still) {
    var text = wp.textContent.split(' ');
    wp.textContent = '';
    text.forEach(function (t, i) {
      var s = document.createElement('span'); s.textContent = t; words.push(s);
      if (i) wp.appendChild(document.createTextNode(' '));
      wp.appendChild(s);
    });
  }

  var track = $('.pyr-track');
  var draw = {
    hero: function (s, p) {
      hero(s.canvas, p);
      var o = 1 - seg(p, 0.08, 0.3);
      $$('.pyr-hero-text,.pyr-langs').forEach(function (t) { t.style.opacity = o; t.style.translate = '0 ' + -(1 - o) * 32 + 'px'; t.style.visibility = o > 0 ? 'visible' : 'hidden'; });
    },
    squares: function (s, p) {
      var a = seg(p, 0, 0.22), b = seg(p, 0.52, 0.72);
      squares(s.canvas, a, b);
      counter.textContent = Math.round(46 * ease(a));
      show(s.caps, b);
    },
    voice: function (s, p) {
      var t = seg(p, 0.08, 0.78);
      setWave(t);
      said.forEach(function (e, i) { e.className = t > i / 5 + 0.02 ? 'on' : ''; });
      fields.forEach(function (e, i) { e.className = t > i / 5 + 0.14 ? 'on' : ''; });
      status.textContent = t >= 1 ? READY : status.getAttribute('data-live');
    },
    map: function (s, p) {
      var b = ease(seg(p, 0.16, 0.36)), u = ease(seg(p, 0.6, 0.8));
      map(s.canvas, b, u);
      show(s.caps, seg(p, 0.16, 0.36) + seg(p, 0.6, 0.8));
    },
    events: function (s, p) {
      track.style.transform = 'translate3d(' + -Math.max(0, track.offsetWidth - root.clientWidth) * ease(seg(p, 0.06, 0.94)) + 'px,0,0)';
    },
    vision: function (s, p) {
      var n = seg(p, 0.05, 0.8) * words.length;
      words.forEach(function (e, i) { e.className = i < n ? 'on' : ''; });
    }
  };

  /* ---------- Layout: full width inside any container, pinning under any theme ---------- */
  var mode = 'sticky';
  function layout() {
    root.style.marginLeft = '0px'; root.style.width = 'auto';
    var left = root.getBoundingClientRect().left;
    root.style.marginLeft = -left + 'px';
    root.style.width = document.documentElement.clientWidth + 'px';
    if (still) return;
    mode = 'sticky';
    var htmlClips = getComputedStyle(document.documentElement).overflowY !== 'visible' || getComputedStyle(document.documentElement).overflowX !== 'visible';
    for (var e = root.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var s = getComputedStyle(e), clip = /auto|hidden|scroll/.test(s.overflowX + s.overflowY);
      if (clip && (e !== document.body || htmlClips) && mode === 'sticky') mode = 'fixed';
      if (s.transform !== 'none' || s.filter !== 'none' || s.perspective !== 'none' || /transform|filter/.test(s.willChange)) mode = 'shift';
    }
    root.classList.toggle('is-manual', mode !== 'sticky');
  }
  function pin(s, r) {
    if (mode === 'sticky') { s.pin.removeAttribute('style'); return; }
    var max = r.height - s.pin.offsetHeight, y = clamp(-r.top, 0, max), st = s.pin.style;
    if (max <= 0) { s.pin.removeAttribute('style'); return; }
    if (mode === 'fixed' && y > 0 && y < max) { st.position = 'fixed'; st.transform = 'none'; }
    else { st.position = ''; st.transform = 'translate3d(0,' + y + 'px,0)'; }
  }

  function near(el, from, len) { var v = window.innerHeight; return clamp((v * from - el.getBoundingClientRect().top) / (v * len), 0, 1); }
  /* blocks outside the pinned scenes: neighbours follow each other with a short delay */
  var blocks = $$('.pyr-feats-head,.pyr-feats-list li,.pyr-ai .pyr-three>div,.pyr-product h2,.pyr-rows li,.pyr-trust h2,.pyr-line li,.pyr-facts h2,.pyr-four li,.pyr-buy h2,.pyr-buy .pyr-three>div,.pyr-quotes .pyr-photo,.pyr-quotes blockquote p,.pyr-quotes figcaption,.pyr-cta .pyr-wrap>*,.pyr-people h2,.pyr-reel');
  if (!still) blocks.forEach(function (e) {
    e.classList.add('pyr-in');
    if (e.matches('.pyr-three>div,.pyr-four li,.pyr-cta .pyr-wrap>*')) e.style.setProperty('--d', Array.prototype.indexOf.call(e.parentNode.children, e) * 0.1 + 's');
  });
  var line = $('.pyr-line'), steps = $$('li', line), photos = $$('.pyr-photo');
  var last = 0;
  function frame() {
    queued = false;
    var vh = window.innerHeight, now = performance.now(), glide = 1 - Math.exp(-Math.min(now - last, 50) / 110), moving = false;
    last = now;
    Object.keys(scenes).forEach(function (k) {
      var s = scenes[k], r = s.el.getBoundingClientRect();
      pin(s, r);
      if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
      var run = r.height - s.pin.offsetHeight, to = run > 10 ? clamp(-r.top / run, 0, 1) : near(s.el, 0.7, 0.8);
      /* glide towards the scroll position instead of jumping to it */
      if (s.p === undefined) s.p = to;
      s.p += (to - s.p) * glide;
      if (Math.abs(to - s.p) < 0.0004) s.p = to; else moving = true;
      draw[k](s, s.p);
      if (k === 'hero') return;
      var a = ease(seg(vh - r.top, vh * 0.3, vh * 0.95)), z = ease(seg(r.bottom, vh * 0.2, vh * 0.85)), o = Math.min(a, z);
      s.body.forEach(function (e) { e.style.opacity = o; e.style.translate = '0 ' + ((1 - a) * 48 - (1 - z) * 48) + 'px'; });
    });
    rowsEl.forEach(function (o) {
      var n = near(o.el, 0.92, 0.45) * 36;
      o.px.forEach(function (e, i) { e.style.opacity = i < n ? 1 : 0; });
    });
    var lp = clamp((vh * 0.6 - line.getBoundingClientRect().top) / line.offsetHeight, 0, 1);
    line.style.setProperty('--p', lp);
    steps.forEach(function (e) { e.classList.toggle('off', lp * line.offsetHeight < e.offsetTop); });
    photos.forEach(function (e) { e.style.setProperty('--p', ease(near(e, 0.9, 0.6))); });
    blocks.forEach(function (e) {
      var r = e.getBoundingClientRect(), gone = r.bottom < vh * 0.08;
      e.classList.toggle('is-gone', gone);
      e.classList.toggle('is-on', !gone && r.top < vh * 0.88);
    });
    if (moving) ask();
  }
  var queued = false;
  function ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } }

  function stills() {
    hero(scenes.hero.canvas, 0);
    scenes.hero.pin.style.height = '100vh';
    [['squares', squares, [[1, 0], [1, 1]]], ['map', map, [[0, 0], [1, 0], [1, 1]]]].forEach(function (d) {
      scenes[d[0]].caps.forEach(function (cap, i) {
        var box = $('.pyr-still', cap);
        if (!box) {
          box = document.createElement('div'); box.className = 'pyr-still';
          box.innerHTML = '<canvas class="pyr-canvas" aria-hidden="true"></canvas>'; cap.appendChild(box);
        }
        d[1].apply(null, [$('canvas', box)].concat(d[2][i]));
      });
    });
  }

  /* ---------- Team photos: two rows drifting in opposite directions, can be dragged or paused ---------- */
  function reels() {
    var paused = false, btn = $('.pyr-pause'), pause = btn.textContent, list = $$('.pyr-reel').map(function (el) {
      var ul = $('ul', el), o = { el: el, ul: ul, dir: +el.getAttribute('data-dir') || 1, x: 0, v: 0, hold: false, hover: false };
      $$('img', ul).forEach(function (i) { i.loading = 'eager'; });
      $$('li', ul).forEach(function (li) { var n = li.cloneNode(true); n.setAttribute('aria-hidden', 'true'); $('img', n).alt = ''; ul.appendChild(n); });
      el.addEventListener('pointerenter', function (e) { o.hover = e.pointerType === 'mouse'; });
      el.addEventListener('pointerleave', function () { o.hover = false; });
      el.addEventListener('pointerdown', function (e) { o.hold = true; o.at = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('is-held'); });
      el.addEventListener('pointermove', function (e) { if (o.hold) { o.x -= e.clientX - o.at; o.at = e.clientX; } });
      ['pointerup', 'pointercancel'].forEach(function (n) { el.addEventListener(n, function () { o.hold = false; el.classList.remove('is-held'); }); });
      el.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { o.push = (o.push || 0) + d * 300; e.preventDefault(); } });
      return o;
    });
    btn.hidden = false;
    btn.addEventListener('click', function () { paused = !paused; btn.textContent = paused ? btn.getAttribute('data-play') : pause; });
    var seen = false, t = 0;
    function step(now) {
      if (!seen) return;
      var dt = Math.min(now - t, 50) / 1000; t = now;
      list.forEach(function (o) {
        var half = (o.ul.scrollWidth + 16) / 2, go = paused || o.hold || o.hover ? 0 : 38 * o.dir;
        o.v += (go - o.v) * (1 - Math.exp(-dt * 4));
        var push = (o.push || 0) * (1 - Math.exp(-dt * 6)); o.push = (o.push || 0) - push;
        o.x = ((o.x + o.v * dt + push) % half + half) % half;
        o.ul.style.transform = 'translate3d(' + -o.x + 'px,0,0)';
      });
      requestAnimationFrame(step);
    }
    new IntersectionObserver(function (e) {
      var on = e[e.length - 1].isIntersecting;
      if (on && !seen) { seen = true; t = performance.now(); requestAnimationFrame(step); } else seen = on;
    }).observe($('.pyr-people'));
  }
  /* the photos load only when the reader gets close to them */
  if (!still) new IntersectionObserver(function (e, o) {
    if (e[e.length - 1].isIntersecting) { o.disconnect(); reels(); }
  }, { rootMargin: '1600px 0px' }).observe($('.pyr-people'));

  if (!still) root.classList.add('is-live');
  layout();
  if (still) stills(); else {
    frame();
    var t0 = performance.now();
    (function open(now) {
      intro = clamp((now - t0) / 700, 0, 1);
      ask();
      if (intro < 1) requestAnimationFrame(open);
    })(t0);
    /* capture: also hears a theme that scrolls an inner element */
    document.addEventListener('scroll', ask, { passive: true, capture: true });
  }
  function resized() { layout(); if (still) stills(); else ask(); }
  window.addEventListener('resize', resized);
  window.addEventListener('load', resized);
  if (document.fonts) document.fonts.ready.then(resized);
})();
