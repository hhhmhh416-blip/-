function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* The sky behind the home screen. Drawn here (no pictures), follows the prayer times of the user's own city, changes a little every minute.
   Also: screen brightness, dimming after Maghrib. */
(function () {
  "use strict";

  var cv = document.createElement('canvas');
  cv.id = 'sky';
  document.body.insertBefore(cv, document.body.firstChild);
  var x = cv.getContext('2d'),
    root = document.documentElement,
    N = ['night', 'dawn', 'sunrise', 'day', 'sunset'];
  /* top, a quarter down, middle, horizon · far hills, near hills · stars, sun, moon, clouds, line of light on the horizon */
  var P = {
    night: {
      c: ['#050811', '#090f20', '#101a33', '#1a2747'],
      h: ['#0d1426', '#080c18'],
      s: .8,
      u: 0,
      m: 1,
      k: 0,
      g: .05
    },
    dawn: {
      c: ['#0c1738', '#1a2a5e', '#38508f', '#b98d8a'],
      h: ['#1c2748', '#101830'],
      s: .3,
      u: 0,
      m: .25,
      k: .1,
      g: .75
    },
    sunrise: {
      c: ['#3d4f8f', '#8a6a9c', '#e08f86', '#ffc98a'],
      h: ['#7a5270', '#3e2c48'],
      s: 0,
      u: 1,
      m: 0,
      k: .35,
      g: 1
    },
    day: {
      c: ['#1b62b4', '#2f80d2', '#6fb1ea', '#c9e4f7'],
      h: ['#6f97a8', '#3f6070'],
      s: 0,
      u: 1,
      m: 0,
      k: .6,
      g: .15
    },
    sunset: {
      c: ['#2a2558', '#5f3778', '#c9566a', '#ffa552'],
      h: ['#5a2f56', '#2b1833'],
      s: .05,
      u: 1,
      m: 0,
      k: .35,
      g: 1
    }
  };
  var rgb = function rgb(h) {
      return [1, 3, 5].map(function (i) {
        return parseInt(h.substr(i, 2), 16);
      });
    },
    mix = function mix(a, b, t) {
      return a.map(function (v, i) {
        return v + (b[i] - v) * t;
      });
    },
    css = function css(c, a) {
      return 'rgba(' + c.map(Math.round).join() + ',' + (a == null ? 1 : a) + ')';
    };
  for (var k in P) {
    P[k].c = P[k].c.map(rgb);
    P[k].h = P[k].h.map(rgb);
  }
  /* which two skies, and how far from the first to the second (0…1). Every change is slow: 20–30 minutes around its time. */
  function when(m) {
    if (!PR) return ['night', 'night', 0];
    var near = function near(a, b) {
        return (a - b + 2160) % 1440 - 720;
      },
      L = [[PR.Fajr, 12, 'night', 'dawn'], [PR.Sunrise, 10, 'dawn', 'sunrise'], [PR.Sunrise + 60, 15, 'sunrise', 'day'], [PR.Maghrib - 30, 15, 'day', 'sunset'], [PR.Isha, 15, 'sunset', 'night']];
    for (var _i = 0, _L = L; _i < _L.length; _i++) {
      var _L$_i = _slicedToArray(_L[_i], 4),
        b = _L$_i[0],
        h = _L$_i[1],
        p = _L$_i[2],
        q = _L$_i[3];
      var d = near(m, b);
      if (Math.abs(d) < h) {
        var t = (d + h) / (2 * h);
        return [p, q, t * t * (3 - 2 * t)];
      }
    }
    var r = 'night',
      best = 1441;
    for (var _i2 = 0, _L2 = L; _i2 < _L2.length; _i2++) {
      var _L2$_i = _slicedToArray(_L2[_i2], 4),
        _b = _L2$_i[0],
        _q = _L2$_i[3];
      var _d = ((m - _b) % 1440 + 1440) % 1440;
      if (_d < best) {
        best = _d;
        r = _q;
      }
    }
    return [r, r, 0];
  }
  var fixed = {
    dawn: function dawn() {
      return PR.Sunrise - 25;
    },
    sunrise: function sunrise() {
      return PR.Sunrise + 20;
    },
    day: function day() {
      return PR.Dhuhr + 60;
    },
    sunset: function sunset() {
      return PR.Maghrib - 8;
    },
    night: function night() {
      return PR.Isha + 90;
    }
  };
  function look() {
    var d = new Date(),
      one = P[S.sky] && PR,
      now = one ? fixed[S.sky]() : d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60,
      _ref = one ? [S.sky, S.sky, 0] : when(now),
      _ref2 = _slicedToArray(_ref, 3),
      a = _ref2[0],
      b = _ref2[1],
      t = _ref2[2],
      A = P[a],
      B = P[b],
      n = function n(k) {
        return A[k] + (B[k] - A[k]) * t;
      };
    return {
      now: now,
      a: a,
      b: b,
      t: t,
      c: A.c.map(function (q, i) {
        return mix(q, B.c[i], t);
      }),
      h: A.h.map(function (q, i) {
        return mix(q, B.h[i], t);
      }),
      s: n('s'),
      u: n('u'),
      m: n('m'),
      k: n('k'),
      g: n('g')
    };
  }
  /* the same stars every time */
  var ST = [];
  {
    var r = 7;
    var R = function R() {
      return (r = r * 16807 % 2147483647) / 2147483647;
    };
    for (var i = 0; i < 90; i++) ST.push([R(), R() * R() * .75, .5 + R() * .9, .35 + R() * .65]);
  }
  function hill(W, H, y, a, f, p, col) {
    x.fillStyle = col;
    x.beginPath();
    x.moveTo(0, H);
    for (var _i3 = 0; _i3 <= 40; _i3++) {
      var u = _i3 / 40;
      x.lineTo(u * W, H * (y + a * Math.sin(u * f + p) + a * .45 * Math.sin(u * f * 2.3 + p * 2)));
    }
    x.lineTo(W, H);
    x.closePath();
    x.fill();
  }
  function paint() {
    var on = S.sky !== 'none' && !!PR;
    root.classList.toggle('skyon', on && S.screen === 'home');
    if (!on || S.screen !== 'home' || PAUSED || window.CAMON) return;
    var W = innerWidth,
      H = innerHeight;
    if (cv.width !== W || cv.height !== H) {
      cv.width = W;
      cv.height = H;
    }
    var L = look(),
      hz = .80;
    var g = x.createLinearGradient(0, 0, 0, H * hz);
    [0, .28, .62, 1].forEach(function (p, i) {
      return g.addColorStop(p, css(L.c[i]));
    });
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    if (L.s > .01) {
      var _iterator = _createForOfIteratorHelper(ST),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _step$value = _slicedToArray(_step.value, 4),
            a = _step$value[0],
            b = _step$value[1],
            _r = _step$value[2],
            o = _step$value[3];
          x.fillStyle = 'rgba(255,255,255,' + (L.s * o).toFixed(3) + ')';
          x.fillRect(a * W, b * H, _r, _r);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    // the sun goes from the right edge to the left one; low and big near the horizon
    var f = Math.max(0, Math.min(1, PR ? (L.now - PR.Sunrise) / (PR.Maghrib - PR.Sunrise) : .5)),
      sx = W * (.86 - .72 * f),
      sy = H * (hz - .02 - .49 * Math.sin(Math.PI * f)),
      low = 1 - Math.sin(Math.PI * f);
    if (L.g > .02) {
      g = x.createRadialGradient(sx, H * hz, 0, sx, H * hz, W * .55);
      g.addColorStop(0, css([255, 214, 150], .55 * L.g));
      g.addColorStop(1, 'rgba(255,214,150,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
    }
    if (L.u > .02) {
      var _r2 = H * (.045 + .03 * low);
      g = x.createRadialGradient(sx, sy, _r2 * .6, sx, sy, _r2 * 4.5);
      g.addColorStop(0, 'rgba(255,238,196,' + .7 * L.u + ')');
      g.addColorStop(1, 'rgba(255,238,196,0)');
      x.fillStyle = g;
      x.fillRect(sx - _r2 * 5, sy - _r2 * 5, _r2 * 10, _r2 * 10);
      x.fillStyle = 'rgba(255,' + Math.round(244 - 50 * low) + ',' + Math.round(214 - 90 * low) + ',' + L.u + ')';
      x.beginPath();
      x.arc(sx, sy, _r2, 0, 7);
      x.fill();
    }
    if (L.m > .02) {
      var _r3 = H * .034,
        mx = W * .40,
        my = H * .27;
      x.save();
      x.beginPath();
      x.rect(mx - _r3 * 2, my - _r3 * 2, _r3 * 4, _r3 * 4);
      x.moveTo(mx + _r3 * .45 + _r3, my - _r3 * .2);
      x.arc(mx + _r3 * .45, my - _r3 * .2, _r3, 0, 7, false);
      x.clip('evenodd');
      x.fillStyle = 'rgba(226,230,244,' + .75 * L.m + ')';
      x.beginPath();
      x.arc(mx, my, _r3, 0, 7);
      x.fill();
      x.restore();
    }
    if (L.k > .02) [[.22, .20, .13], [.52, .12, .10], [.80, .30, .15], [.40, .42, .11]].forEach(function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 3),
        a = _ref4[0],
        b = _ref4[1],
        w = _ref4[2];
      for (var _i4 = 0; _i4 < 3; _i4++) {
        var cx = W * (a + (_i4 - 1) * w * .55),
          cy = H * (b + (_i4 === 1 ? -.012 : 0)),
          rx = W * w * (_i4 === 1 ? .55 : .4);
        x.save();
        x.translate(cx, cy);
        x.scale(1, .22);
        var q = x.createRadialGradient(0, 0, 0, 0, 0, rx);
        q.addColorStop(0, 'rgba(255,255,255,' + .42 * L.k + ')');
        q.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = q;
        x.fillRect(-rx, -rx, rx * 2, rx * 2);
        x.restore();
      }
    });
    hill(W, H, hz, .022, 7, 1.2, css(L.h[0]));
    hill(W, H, .885, .028, 5, 4, css(L.h[1]));
  }
  /* ---------- brightness (Mamshak's own window only) ---------- */
  var CAN = !!(window.DarbCam && DarbCam.bright);
  function bright() {
    if (!CAN) return;
    var d = new Date(),
      m = d.getHours() * 60 + d.getMinutes(),
      dark = !!PR && (m >= PR.Maghrib || m < PR.Sunrise);
    var v = +S.bright || 0;
    if (S.dim && dark) v = v ? Math.max(4, Math.round(v * .5)) : 30;
    if (driveOn && S.hud) v = 100;
    if (v !== bright.v) {
      bright.v = v;
      DarbCam.bright(v);
    }
  }
  window.SKY = {
    paint: paint,
    look: look,
    when: when,
    bright: bright,
    can: CAN,
    force: function force() {
      bright.v = null;
      bright();
    }
  };
  addEventListener('resize', function () {
    return setTimeout(paint, 150);
  });
  paint();
  bright();
})();