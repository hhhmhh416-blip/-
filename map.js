"use strict";

/* ================= offline map: An Nasim Al Gharbi + As Salam (Riyadh) and the streets around them =================
   Data: OpenStreetMap contributors (ODbL) and Overture Maps Foundation, stored in map.json. Nothing is downloaded. */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
(function () {
  /* module css moved into theme files */

  var nav = document.createElement('button');
  nav.className = 'nav';
  nav.dataset.go = 'map';
  nav.innerHTML = '<svg class="i" viewBox="0 0 24 24"><path d="M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7z"/><path d="M9 4v13M15 7v13"/></svg>الخريطة';
  $('.nav[data-go="trail"]').before(nav);
  var sec = document.createElement('section');
  sec.className = 'screen';
  sec.id = 'map';
  sec.innerHTML = "<div class=\"card\" id=\"mapBox\"><canvas></canvas><canvas></canvas>\n<div class=\"mpK\" id=\"mpPin\" hidden><svg width=\"34\" height=\"44\" viewBox=\"0 0 34 44\"><path d=\"M17 43C8 30 3 24 3 16a14 14 0 0 1 28 0c0 8-5 14-14 27z\" fill=\"#ff5a5f\" stroke=\"#fff\" stroke-width=\"2.5\"/><circle cx=\"17\" cy=\"16\" r=\"5\" fill=\"#fff\"/></svg></div>\n<div class=\"mpK\" id=\"mpCar\" hidden><svg width=\"44\" height=\"44\" viewBox=\"-22 -22 44 44\"><path d=\"M0-18 13 14 0 7-13 14z\" fill=\"#2f7dff\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/></svg></div>\n<div class=\"mpT\"><div class=\"mpN\"><svg viewBox=\"0 0 24 24\" id=\"mpNi\"></svg><div><b class=\"num\" id=\"mpNd\"></b><span id=\"mpNt\"></span></div></div><div class=\"mpWhere\"><b id=\"mpSt\">\u064A\u0641\u062A\u062D \u0627\u0644\u062E\u0631\u064A\u0637\u0629\u2026</b><span id=\"mpDs\"></span></div><button class=\"btn\" id=\"mpCity\">\uD83C\uDFD9\uFE0F \u0627\u0644\u0645\u062F\u0646</button><button class=\"btn\" id=\"mpFind\"><svg class=\"i\" viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/></svg>\u0628\u062D\u062B</button></div>\n<div class=\"mpB\"><button id=\"mpRot\">\uD83E\uDDED</button><button id=\"mpIn\">+</button><button id=\"mpOut\">\u2212</button><button id=\"mpMe\"><svg class=\"i\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v4M12 18v4M2 12h4M18 12h4\"/></svg></button></div>\n<div class=\"mpS\"><b class=\"num\" id=\"mpSpd\">0</b><span>\u0643\u0645/\u0633</span></div>\n<div class=\"mpD\" id=\"mpDest\" hidden><div><b></b><span></span></div><button class=\"btn sm ac\" id=\"mpGo\">\u0627\u0628\u062F\u0623</button><button class=\"btn sm\" id=\"mpStar\">\u062D\u0641\u0638</button><button class=\"btn sm\" id=\"mpNo\">\u0625\u0644\u063A\u0627\u0621</button></div>\n<div class=\"mpC\">\xA9 OpenStreetMap contributors \xB7 Overture Maps</div></div>";
  $('#trail').before(sec);
  var ov = document.createElement('div');
  ov.className = 'ov';
  ov.id = 'mapOv';
  ov.innerHTML = "<div class=\"ovp\" style=\"height:100%\"><div class=\"ovh\"><div class=\"search\" style=\"margin:0;flex:1\"><input id=\"mpQ\" placeholder=\"\u0627\u0633\u0645 \u0634\u0627\u0631\u0639 \u0623\u0648 \u0645\u0633\u062C\u062F \u0623\u0648 \u0645\u062D\u0644\u2026\"></div><button class=\"btn sm\" id=\"mpX\">\u0625\u063A\u0644\u0627\u0642</button></div><div class=\"ovb\"><div class=\"cats\" id=\"mpCats\"></div><div id=\"mpRes\"></div></div></div>";
  document.body.appendChild(ov);
  var nm = document.createElement('div');
  nm.className = 'ov';
  nm.id = 'mapNm';
  nm.style.zIndex = 56;
  nm.style.alignItems = 'flex-start';
  nm.innerHTML = '<div class="ovp" style="width:560px"><div class="ovh"><h3>اسم المكان</h3><button class="btn sm" id="mpNx">إلغاء</button></div><div class="ovb"><div class="search" style="margin:0"><input id="mpNn" maxlength="40" placeholder="البيت، الدوام…"></div><button class="btn ac" id="mpNs" style="width:100%;margin-top:12px">حفظ</button></div></div>';
  document.body.appendChild(nm);
  var CAT = [['🕌', 'مساجد'], ['⛽', 'بنزين'], ['🏥', 'مستشفيات'], ['💊', 'صيدليات'], ['🛒', 'تسوق'], ['🍴', 'مطاعم'], ['☕', 'كافيهات'], ['🏧', 'بنوك'], ['🏫', 'مدارس'], ['🔧', 'سيارات'], ['🏨', 'فنادق'], ['🏛️', 'حكومي'], ['🚇', 'مترو'], ['🌳', 'حدائق'], ['📍', 'أماكن']];
  var KY = 1.1132,
    CELL = 1000;
  var M = null,
    KX = 1,
    TX_ = 2000,
    TY_ = 2000,
    grid = new Map(),
    tiles = new Map(),
    loading = false,
    use = 0;
  S.map = Object.assign({
    z: .55,
    up: true
  }, S.map || {});
  S.mine = S.mine || []; // z = CSS pixels per metre
  var follow = true,
    auto = false,
    cx = 0,
    cy = 0,
    dest = null,
    cost = 0,
    worst = 0;
  var box = $('#mapBox'),
    cvs = _toConsumableArray(box.querySelectorAll('canvas'));
  var rest = function rest() {
    return new Promise(function (r) {
      return setTimeout(r, 0);
    });
  };

  /* world = metres from the south-west corner */
  var wx = function wx(lon) {
      return (lon * 1e5 - M.x0) * KX;
    },
    wy = function wy(lat) {
      return (lat * 1e5 - M.y0) * KY;
    };
  function poly(a, i0) {
    var n = (a.length - i0) / 2,
      p = new Float32Array(n * 2);
    var x = 0,
      y = 0,
      a0 = 1e9,
      b0 = 1e9,
      a1 = -1e9,
      b1 = -1e9;
    for (var i = 0; i < n; i++) {
      x += a[i0 + i * 2];
      y += a[i0 + i * 2 + 1];
      var X = x * KX,
        Y = y * KY;
      p[i * 2] = X;
      p[i * 2 + 1] = Y;
      if (X < a0) a0 = X;
      if (X > a1) a1 = X;
      if (Y < b0) b0 = Y;
      if (Y > b1) b1 = Y;
    }
    return {
      p: p,
      a0: a0,
      b0: b0,
      a1: a1,
      b1: b1
    };
  }
  function put(g, o, a0, b0, a1, b1) {
    for (var i = Math.floor(a0 / CELL); i <= Math.floor(a1 / CELL); i++) for (var j = Math.floor(b0 / CELL); j <= Math.floor(b1 / CELL); j++) {
      var k = i * 1000 + j;
      var c = g.get(k);
      if (!c) g.set(k, c = []);
      c.push(o);
    }
  }
  function near(g, a0, b0, a1, b1, id) {
    var s = new Set();
    for (var i = Math.floor(a0 / CELL); i <= Math.floor(a1 / CELL); i++) for (var j = Math.floor(b0 / CELL); j <= Math.floor(b1 / CELL); j++) {
      var c = g.get(i * 1000 + j);
      if (c) c.forEach(function (o) {
        return s.add(o);
      });
    }
    return s;
  }
  function open() {
    return _open.apply(this, arguments);
  }
  function _open() {
    _open = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var was, id, rs, m, conv, _t9, _t0;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            if (!(M && M.ready || loading)) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2);
          case 1:
            loading = true;
            was = S.city;
            _context7.p = 2;
            id = S.city;
            if (id) {
              _context7.n = 3;
              break;
            }
            loading = false;
            return _context7.a(2);
          case 3:
            unload();
            _context7.n = 4;
            return fetch('maps/' + id + '/meta.json');
          case 4:
            rs = _context7.v;
            if (rs.ok) {
              _context7.n = 5;
              break;
            }
            throw new Error('الخريطة مو موجودة، نزّلها من «المدن»');
          case 5:
            _context7.n = 6;
            return rs.json();
          case 6:
            m = _context7.v;
            if (!(id !== S.city)) {
              _context7.n = 7;
              break;
            }
            loading = false;
            return _context7.a(2, open());
          case 7:
            KX = KY * Math.cos((m.y0 + m.y1) / 2e5 * Math.PI / 180);
            M = m;
            M.W = (m.x1 - m.x0) * KX;
            M.H = (m.y1 - m.y0) * KY;
            // turned into drawable shapes in small bites, so the screen never freezes
            conv = /*#__PURE__*/function () {
              var _conv = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(a, f) {
                var o, t, i;
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.n) {
                    case 0:
                      o = [];
                      t = performance.now();
                      i = 0;
                    case 1:
                      if (!(i < a.length)) {
                        _context6.n = 4;
                        break;
                      }
                      o.push(f(a[i]));
                      a[i] = 0;
                      if (!(!(i & 63) && performance.now() - t > 9)) {
                        _context6.n = 3;
                        break;
                      }
                      _context6.n = 2;
                      return rest();
                    case 2:
                      t = performance.now();
                    case 3:
                      i++;
                      _context6.n = 1;
                      break;
                    case 4:
                      return _context6.a(2, o);
                  }
                }, _callee6);
              }));
              function conv(_x3, _x4) {
                return _conv.apply(this, arguments);
              }
              return conv;
            }(); // main streets and big areas are always there; everything else comes in squares, only where you look (a tablet with little memory holds a whole city this way)
            M.tiles = new Set(m.tiles);
            M.polys = [];
            TX_ = m.t * KX;
            TY_ = m.t * KY;
            _t9 = M;
            _context7.n = 8;
            return conv(m.dist, function (r) {
              var o = poly(r, 3);
              o.n = m.names[r[0]];
              o.cx = r[1] * KX;
              o.cy = r[2] * KY;
              return o;
            });
          case 8:
            _t9.dist = _context7.v;
            _context7.n = 9;
            return conv(m.big, function (r) {
              if (r[0] < 0) {
                var o = poly(r, 3);
                o.k = r[1];
                M.polys.push(o);
              } else {
                var _o = mkRoad(r);
                put(grid, _o, _o.a0, _o.b0, _o.a1, _o.b1);
              }
              return 0;
            });
          case 9:
            m.big = null;
            M.conv = conv;
            M.ready = true;
            car.x = null;
            if (!center()) home();
            dirty = true;
            where();
            _context7.n = 11;
            break;
          case 10:
            _context7.p = 10;
            _t0 = _context7.v;
            M = null;
            if (was === S.city) $('#mpSt').textContent = 'الخريطة ما فتحت';
            $('#mpDs').textContent = String(_t0 && _t0.message || _t0);
          case 11:
            loading = false;
            if (!(was !== S.city)) {
              _context7.n = 12;
              break;
            }
            return _context7.a(2, open());
          case 12:
            return _context7.a(2);
        }
      }, _callee7, null, [[2, 10]]);
    }));
    return _open.apply(this, arguments);
  }
  var mkRoad = function mkRoad(r) {
    var o = poly(r, 4);
    o.lv = r[0];
    o.link = r[1];
    o.one = r[2];
    o.n = M.names[r[3]];
    return o;
  };
  var home = function home() {
    return jump(S.lastPos && inside(wx(S.lastPos[1]), wy(S.lastPos[0])) ? S.lastPos : [(M.c[1] + M.y0) / 1e5, (M.c[0] + M.x0) / 1e5]);
  };
  function unload() {
    stopWorker();
    M = null;
    grid.clear();
    tiles.clear();
    shot = null;
    dest = null;
    road = null;
    nav2 = null;
    had.clear();
    box.classList.remove('nv');
    cvs.forEach(function (c) {
      return c.classList.remove('on');
    });
    found = [];
  }
  /* ---------- squares ---------- */
  function keys(a0, b0, a1, b1) {
    var r = [];
    if (!M) return r;
    for (var i = Math.floor(a0 / TX_); i <= Math.floor(a1 / TX_); i++) for (var j = Math.floor(b0 / TY_); j <= Math.floor(b1 / TY_); j++) {
      var k = i + '_' + j;
      if (M.tiles.has(k)) r.push(k);
    }
    return r;
  }
  function tile(k) {
    // → promise; ready squares stay for a while
    var t = tiles.get(k);
    if (t) {
      t.u = ++use;
      return t.w;
    }
    var mine = M;
    t = {
      u: ++use,
      ok: false,
      r: [],
      p: [],
      q: []
    };
    tiles.set(k, t);
    t.w = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var j, i, _t, _t2, _t3, _t4;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return fetch('maps/' + mine.id + '/t/' + k + '.json');
          case 1:
            _context.n = 2;
            return _context.v.json();
          case 2:
            j = _context.v;
            if (!(M !== mine)) {
              _context.n = 3;
              break;
            }
            return _context.a(2);
          case 3:
            i = 0;
            _t = t;
            _context.n = 4;
            return mine.conv(j.r, mkRoad);
          case 4:
            _t.r = _context.v;
            if (!(M !== mine)) {
              _context.n = 5;
              break;
            }
            return _context.a(2);
          case 5:
            _t2 = t;
            _context.n = 6;
            return mine.conv(j.p, function (r) {
              var o = poly(r, 2);
              o.k = r[0];
              return o;
            });
          case 6:
            _t2.p = _context.v;
            _t3 = t;
            _context.n = 7;
            return mine.conv(j.q, function (r) {
              return {
                c: r[0],
                n: r[1],
                x: r[2] * KX,
                y: r[3] * KY,
                i: ((r[0] === 14 ? 2 : 0) + (r[4] ? 0 : 1)) * 1e6 + i++
              };
            });
          case 7:
            _t3.q = _context.v;
            t.ok = true;
            _context.n = 9;
            break;
          case 8:
            _context.p = 8;
            _t4 = _context.v;
            if (tiles.get(k) === t) tiles.delete(k);
          case 9:
            return _context.a(2);
        }
      }, _callee, null, [[0, 8]]);
    }))();
    return t.w;
  }
  function trim(keep) {
    if (tiles.size <= 48) return;
    var a = _toConsumableArray(tiles).filter(function (e) {
      return e[1].ok && keep.indexOf(e[0]) < 0;
    }).sort(function (x, y) {
      return x[1].u - y[1].u;
    });
    for (var i = 0; i < a.length && tiles.size > 48; i++) tiles.delete(a[i][0]);
  }
  function inTiles(f, a0, b0, a1, b1, m) {
    var o = [];
    keys(a0 - m, b0 - m, a1 + m, b1 + m).forEach(function (k) {
      var t = tiles.get(k);
      if (t && t.ok) {
        var l = t[f];
        for (var i = 0; i < l.length; i++) o.push(l[i]);
      }
    });
    return o;
  }
  var roads = function roads(a0, b0, a1, b1) {
    var o = inTiles('r', a0, b0, a1, b1, 300);
    near(grid, a0, b0, a1, b1).forEach(function (x) {
      return o.push(x);
    });
    return o;
  };
  var zMin = function zMin() {
    return M && M.W ? Math.min(.045, .92 * Math.min((sizeW || 900) / M.W, (sizeH || 500) / M.H)) : .045;
  };
  var inside = function inside(x, y) {
    return x >= 0 && y >= 0 && x <= M.W && y <= M.H;
  };
  function me() {
    return M && G.lat != null ? [wx(G.lon), wy(G.lat)] : null;
  }
  /* where the car is shown: on the route or on the street, not on the pavement next to it */
  function shown2() {
    var m = me();
    if (!m) return null;
    if (nav2 && nav2.pos && nav2.off < 25) return nav2.pos;
    if (speed > 5) {
      var s = onRoad(m[0], m[1], G.hdg);
      if (s && s.d < 14) return [s.x, s.y];
    }
    return m;
  }
  function center() {
    var p = me();
    if (!p || !inside(p[0], p[1])) return false;
    var s = car.x != null ? [car.x, car.y] : p;
    cx = s[0];
    cy = s[1];
    return true;
  }
  function jump(ll) {
    follow = false;
    auto = true; // auto: start following as soon as GPS says we are inside the map
    cx = wx(ll[1]);
    cy = wy(ll[0]);
  }
  var upNow = function upNow() {
    return S.map.up && follow && G.lat != null;
  };

  /* ---------- drawing ---------- */
  var RW = [[13, 'hw'], [11, 'mj'], [9, 'mj'], [7, 'mi'], [5, 'st'], [3, 'st']]; // road width in metres
  var light = function light() {
    return document.documentElement.classList.contains('light');
  };
  var PAL = {
    d: {
      bg: '#12161e',
      hw: '#d98a1f',
      mj: '#8a7440',
      mi: '#4b5568',
      st: '#343c4b',
      edge: '#0b0e14',
      tx: '#d5dae4',
      halo: '#12161e',
      poly: ['#16302a', '#1b1f29', '#1f2333', '#33212a', '#26231c', '#1c261f'],
      dl: 'rgba(245,165,36,0.6)'
    },
    l: {
      bg: '#eef0f3',
      hw: '#f3a93c',
      mj: '#fbd98a',
      mi: '#ffffff',
      st: '#ffffff',
      edge: '#c3c9d3',
      tx: '#2a3140',
      halo: '#ffffff',
      poly: ['#c9e8c5', '#e0e1e8', '#e3e2f3', '#f7dadd', '#f3ead6', '#d5e2cf'],
      dl: 'rgba(217,120,0,0.6)'
    }
  };

  /* The map is painted on a picture bigger than the screen, in small bites and off screen. Moving, turning and zooming only slides
     that picture (the graphics chip does it), so nothing stutters while the next picture is being painted. */
  var dirty = true,
    job = null,
    shot = null,
    cur = 0,
    sizeW = 0,
    sizeH = 0;
  var car = {
    x: null,
    y: null,
    h: 0,
    tx: 0,
    ty: 0,
    th: 0,
    sx: 0,
    sy: 0,
    sh: 0,
    t: 0
  };
  var vrot = 0; // rotation on screen, eased
  var size = function size() {
    sizeW = box.clientWidth;
    sizeH = box.clientHeight;
  };
  var view = function view() {
    if (!sizeW) size();
    var W = sizeW,
      H = sizeH;
    return {
      W: W,
      H: H,
      ox: W / 2,
      oy: upNow() ? H * .68 : H / 2,
      rot: vrot,
      z: S.map.z
    };
  };
  var trig = function trig(r) {
    var a = r * Math.PI / 180;
    return [Math.cos(a), Math.sin(a)];
  };
  function toScreen(X, Y, v) {
    var _trig = trig(v.rot),
      _trig2 = _slicedToArray(_trig, 2),
      c = _trig2[0],
      s = _trig2[1];
    return [v.ox + ((X - cx) * c - (Y - cy) * s) * v.z, v.oy - ((X - cx) * s + (Y - cy) * c) * v.z];
  }
  function unproj(X, Y) {
    var v = view(),
      _trig3 = trig(v.rot),
      _trig4 = _slicedToArray(_trig3, 2),
      c = _trig4[0],
      s = _trig4[1],
      a = (X - v.ox) / v.z,
      b = (v.oy - Y) / v.z;
    return [cx + a * c + b * s, cy - a * s + b * c];
  }
  var ad = function ad(a, b) {
    return ((a - b) % 360 + 540) % 360 - 180;
  };
  var eCar = $('#mpCar'),
    ePin = $('#mpPin'),
    eMe = $('#mpMe'),
    eRot = $('#mpRot'),
    had = new Map();
  var put1 = function put1(e, k, v) {
    var q = had.get(e) || {};
    if (q[k] === v) return;
    q[k] = v;
    had.set(e, q);
    if (k === 't') e.style.transform = v;else if (k === 'h') e.hidden = v;else e.classList.toggle('on', v);
  }; // touch the page only when something changed
  var f1 = function f1(n) {
    return n.toFixed(1);
  };
  function place(v) {
    // slide the finished picture + markers to where they belong
    if (shot) {
      var p = toScreen(shot.cx, shot.cy, v);
      put1(cvs[cur], 't', 'translate(' + f1(p[0] - shot.w / 2) + 'px,' + f1(p[1] - shot.h / 2) + 'px) rotate(' + (-ad(v.rot, shot.rot)).toFixed(2) + 'deg) scale(' + (v.z / shot.z).toFixed(4) + ')');
    }
    put1(eCar, 'h', car.x == null);
    if (car.x != null) {
      var _p = toScreen(car.x, car.y, v);
      put1(eCar, 't', 'translate(' + f1(_p[0] - 22) + 'px,' + f1(_p[1] - 22) + 'px) rotate(' + ad(car.h, v.rot).toFixed(1) + 'deg)');
    }
    put1(ePin, 'h', !dest);
    if (dest) {
      var _p2 = toScreen(dest.x, dest.y, v);
      put1(ePin, 't', 'translate(' + f1(_p2[0] - 17) + 'px,' + f1(_p2[1] - 43) + 'px)');
    }
  }
  function covered(v) {
    // does the picture still cover the whole screen, sharply enough?
    if (!shot || shot.W !== v.W || shot.H !== v.H) return false;
    var k = v.z / shot.z;
    if (k > 1.45 || k < .72 || Math.abs(ad(v.rot, shot.rot)) > 22) return false;
    var p = toScreen(shot.cx, shot.cy, v),
      _trig5 = trig(ad(v.rot, shot.rot)),
      _trig6 = _slicedToArray(_trig5, 2),
      c = _trig6[0],
      s = _trig6[1];
    var m = 24;
    return [[0, 0], [v.W, 0], [0, v.H], [v.W, v.H]].every(function (q) {
      var a = (q[0] - p[0]) / k,
        b = (q[1] - p[1]) / k,
        X = a * c - b * s,
        Y = a * s + b * c;
      return Math.abs(X) < shot.w / 2 - m && Math.abs(Y) < shot.h / 2 - m;
    });
  }
  function draw(now) {
    if (now) dirty = true;
    if (M && M.ready && S.screen === 'map' && !PAUSED) place(view());
  }
  function paint(_x) {
    return _paint.apply(this, arguments);
  }
  function _paint() {
    _paint = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(v) {
      var slice, busy, ops, breathe, D, lead, _trig7, _trig8, lc, ls, g, c, x, W, H, z, P, _trig9, _trig0, ca, sa, ox, oy, sx, sy, ex, ey, v0, v1, u0, u1, vis, world, flat, path, max, mine, ks, _loop, k, by, wd, lines, l, _l, p, i, w, taken, room, text, X, Y, used, cnt, names, n, q, lim, few, all, lab, _iterator2, _step2, o, _X2, _Y2, t, _w, _t1;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            slice = performance.now(), busy = 0, ops = 0;
            breathe = /*#__PURE__*/function () {
              var _breathe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
                var n;
                return _regenerator().w(function (_context8) {
                  while (1) switch (_context8.n) {
                    case 0:
                      if (++ops >= 3 || performance.now() - slice > 5) {
                        ops = 0;
                        x.getImageData(0, 0, 1, 1);
                      } // really paint now, instead of all at once at the end
                      n = performance.now();
                      if (!(n - slice > 7)) {
                        _context8.n = 2;
                        break;
                      }
                      busy += n - slice;
                      if (n - slice > worst) worst = n - slice;
                      _context8.n = 1;
                      return rest();
                    case 1:
                      slice = performance.now();
                    case 2:
                      return _context8.a(2);
                  }
                }, _callee8);
              }));
              function breathe() {
                return _breathe.apply(this, arguments);
              }
              return breathe;
            }();
            D = Math.min(DPR, 1.25), lead = upNow() ? v.H * .16 / v.z : 0, _trig7 = trig(v.rot), _trig8 = _slicedToArray(_trig7, 2), lc = _trig8[0], ls = _trig8[1];
            g = {
              cx: cx + ls * lead,
              cy: cy + lc * lead,
              rot: v.rot,
              z: v.z,
              W: v.W,
              H: v.H,
              w: Math.round(v.W * 1.42),
              h: Math.round(v.H * 1.7)
            };
            c = cvs[1 - cur], x = c.getContext('2d', {
              willReadFrequently: true,
              alpha: false
            }), W = g.w, H = g.h, z = g.z, P = light() ? PAL.l : PAL.d, _trig9 = trig(g.rot), _trig0 = _slicedToArray(_trig9, 2), ca = _trig0[0], sa = _trig0[1], ox = W / 2, oy = H / 2;
            if (c.width !== Math.round(W * D) || c.height !== Math.round(H * D)) {
              c.width = Math.round(W * D);
              c.height = Math.round(H * D);
              c.style.width = W + 'px';
              c.style.height = H + 'px';
            }
            sx = function sx(X, Y) {
              return ox + ((X - g.cx) * ca - (Y - g.cy) * sa) * z;
            }, sy = function sy(X, Y) {
              return oy - ((X - g.cx) * sa + (Y - g.cy) * ca) * z;
            };
            ex = (Math.abs(ca) * W + Math.abs(sa) * H) / 2 / z, ey = (Math.abs(sa) * W + Math.abs(ca) * H) / 2 / z, v0 = g.cx - ex, v1 = g.cx + ex, u0 = g.cy - ey, u1 = g.cy + ey;
            vis = function vis(o) {
              return o.a1 > v0 && o.a0 < v1 && o.b1 > u0 && o.b0 < u1;
            };
            world = function world() {
              return x.setTransform(D * z * ca, -D * z * sa, -D * z * sa, -D * z * ca, D * (ox - (g.cx * ca - g.cy * sa) * z), D * (oy + (g.cx * sa + g.cy * ca) * z));
            }, flat = function flat() {
              return x.setTransform(D, 0, 0, D, 0, 0);
            };
            path = function path(o) {
              var p = o.p;
              x.moveTo(p[0], p[1]);
              for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
            };
            max = z < .022 ? 1 : z < .07 ? 2 : z < .16 ? 2 : z < .42 ? 4 : 5, mine = M;
            ks = [];
            if (!(z >= .16)) {
              _context10.n = 3;
              break;
            }
            ks = keys(v0, u0, v1, u1);
            trim(ks);
            _context10.n = 1;
            return Promise.all(ks.map(tile));
          case 1:
            if (!(M !== mine)) {
              _context10.n = 2;
              break;
            }
            return _context10.a(2);
          case 2:
            slice = performance.now();
          case 3:
            flat();
            x.fillStyle = P.bg;
            x.fillRect(0, 0, W, H);
            x.lineJoin = x.lineCap = 'round';
            world();
            _loop = /*#__PURE__*/_regenerator().m(function _loop(k) {
              var pp;
              return _regenerator().w(function (_context1) {
                while (1) switch (_context1.n) {
                  case 0:
                    x.beginPath();
                    pp = function pp(o) {
                      if (o.k === k && vis(o)) {
                        path(o);
                        x.closePath();
                      }
                    };
                    M.polys.forEach(pp);
                    ks.forEach(function (q) {
                      var t = tiles.get(q);
                      if (t) t.p.forEach(pp);
                    });
                    x.fillStyle = P.poly[k];
                    x.fill();
                    _context1.n = 1;
                    return breathe();
                  case 1:
                    return _context1.a(2);
                }
              }, _loop);
            });
            k = 0;
          case 4:
            if (!(k < P.poly.length)) {
              _context10.n = 6;
              break;
            }
            return _context10.d(_regeneratorValues(_loop(k)), 5);
          case 5:
            k++;
            _context10.n = 4;
            break;
          case 6:
            by = [[], [], [], [], [], []];
            (z >= .16 ? roads(v0, u0, v1, u1) : near(grid, v0, u0, v1, u1)).forEach(function (o) {
              if (o.lv <= max && vis(o)) by[o.lv].push(o);
            });
            _context10.n = 7;
            return breathe();
          case 7:
            wd = function wd(l) {
              return Math.max(RW[l][0], (l < 1 ? 3.2 : l < 3 ? 2.4 : l < 4 ? 1.6 : .8) / z);
            };
            lines = /*#__PURE__*/function () {
              var _lines = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(l, col, w) {
                var a, i, _k2;
                return _regenerator().w(function (_context9) {
                  while (1) switch (_context9.n) {
                    case 0:
                      a = by[l];
                      i = 0;
                    case 1:
                      if (!(i < a.length)) {
                        _context9.n = 3;
                        break;
                      }
                      x.beginPath();
                      for (_k2 = i; _k2 < a.length && _k2 < i + 40; _k2++) path(a[_k2]);
                      x.strokeStyle = col;
                      x.lineWidth = w;
                      x.stroke();
                      _context9.n = 2;
                      return breathe();
                    case 2:
                      i += 40;
                      _context9.n = 1;
                      break;
                    case 3:
                      return _context9.a(2);
                  }
                }, _callee9);
              }));
              function lines(_x5, _x6, _x7) {
                return _lines.apply(this, arguments);
              }
              return lines;
            }();
            if (!(z > .2)) {
              _context10.n = 10;
              break;
            }
            l = max;
          case 8:
            if (!(l >= 0)) {
              _context10.n = 10;
              break;
            }
            _context10.n = 9;
            return lines(l, P.edge, wd(l) + 2.2 / z);
          case 9:
            l--;
            _context10.n = 8;
            break;
          case 10:
            _l = max;
          case 11:
            if (!(_l >= 0)) {
              _context10.n = 13;
              break;
            }
            _context10.n = 12;
            return lines(_l, P[RW[_l][1]], wd(_l));
          case 12:
            _l--;
            _context10.n = 11;
            break;
          case 13:
            if (!(T.pts.length > 1 && !road)) {
              _context10.n = 14;
              break;
            }
            x.beginPath();
            T.pts.forEach(function (p, i) {
              var X = wx(p[1]),
                Y = wy(p[0]);
              i ? x.lineTo(X, Y) : x.moveTo(X, Y);
            });
            x.strokeStyle = 'rgba(77,163,255,0.439)';
            x.lineWidth = 4 / z;
            x.stroke();
            _context10.n = 14;
            return breathe();
          case 14:
            if (!road) {
              _context10.n = 15;
              break;
            }
            p = road.p;
            x.beginPath();
            x.moveTo(p[0], p[1]);
            for (i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
            w = Math.max(9, 7 / z);
            x.strokeStyle = '#0b3f9e';
            x.lineWidth = w + 3.5 / z;
            x.stroke();
            x.strokeStyle = '#3b8bff';
            x.lineWidth = w;
            x.stroke();
            _context10.n = 15;
            return breathe();
          case 15:
            flat();
            if (!(z > .75)) {
              _context10.n = 16;
              break;
            }
            arrows(x, [].concat.apply([], by), sx, sy, W, H, P);
            _context10.n = 16;
            return breathe();
          case 16:
            /* labels: nothing may overlap */
            taken = [];
            room = function room(a0, b0, a1, b1) {
              if (a0 < 0 || b0 < 0 || a1 > W || b1 > H) return false;
              for (var _i = 0, _taken = taken; _i < _taken.length; _i++) {
                var t = _taken[_i];
                if (a0 < t[2] && a1 > t[0] && b0 < t[3] && b1 > t[1]) return false;
              }
              taken.push([a0, b0, a1, b1]);
              return true;
            };
            x.textAlign = 'center';
            x.textBaseline = 'middle';
            text = function text(t, px, py, size, col, an) {
              x.save();
              x.translate(px, py);
              if (an) x.rotate(an);
              x.font = size + 'px sans-serif';
              x.strokeStyle = P.halo;
              x.lineWidth = 4;
              x.strokeText(t, 0, 0);
              x.fillStyle = col;
              x.fillText(t, 0, 0);
              x.restore();
            };
            S.mine.forEach(function (o) {
              var X = sx(wx(o.lon), wy(o.lat)),
                Y = sy(wx(o.lon), wy(o.lat));
              x.font = '13px sans-serif';
              var w = Math.max(12, x.measureText(o.n).width / 2 + 3);
              if (room(X - w, Y - 13, X + w, Y + 27)) {
                icon(x, '⭐', X, Y);
                text(o.n, X, Y + 19, 'bold 13', P.tx);
              }
            });
            if (S.park) {
              X = sx(wx(S.park.lon), wy(S.park.lat)), Y = sy(wx(S.park.lon), wy(S.park.lat));
              if (room(X - 13, Y - 13, X + 13, Y + 13)) {
                x.fillStyle = '#4da3ff';
                x.beginPath();
                x.arc(X, Y, 13, 0, 7);
                x.fill();
                x.fillStyle = '#fff';
                x.font = 'bold 16px sans-serif';
                x.fillText('P', X, Y + 1);
              }
            }
            if (z < .45) M.dist.forEach(function (o) {
              var X = sx(o.cx, o.cy),
                Y = sy(o.cx, o.cy),
                s = 'bold 14';
              x.font = s + 'px sans-serif';
              var w = x.measureText(o.n).width / 2 + 4;
              if (room(X - w, Y - 12, X + w, Y + 12)) text(o.n, X, Y, s, P.tx);
            });
            _context10.n = 17;
            return breathe();
          case 17:
            /* names of the big streets come before the shops, small streets after them */
            used = {};
            cnt = 0;
            names = /*#__PURE__*/function () {
              var _names = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(l0, l1, lim) {
                var _l2, q, o, _p3, best, bi, _i2, mx, my, d, X0, Y0, X1, Y1, an, _X, _Y, hw, hh;
                return _regenerator().w(function (_context0) {
                  while (1) switch (_context0.n) {
                    case 0:
                      _l2 = l0;
                    case 1:
                      if (!(_l2 <= l1 && cnt < lim)) {
                        _context0.n = 15;
                        break;
                      }
                      q = 0;
                    case 2:
                      if (!(q < by[_l2].length)) {
                        _context0.n = 14;
                        break;
                      }
                      o = by[_l2][q];
                      if (q & 15) {
                        _context0.n = 3;
                        break;
                      }
                      _context0.n = 3;
                      return breathe();
                    case 3:
                      if (!(cnt >= lim)) {
                        _context0.n = 4;
                        break;
                      }
                      return _context0.a(3, 14);
                    case 4:
                      if (!(!o.n || (used[o.n] || 0) >= (_l2 < 3 ? 3 : 1))) {
                        _context0.n = 5;
                        break;
                      }
                      return _context0.a(3, 13);
                    case 5:
                      _p3 = o.p;
                      if (!(Math.max(o.a1 - o.a0, o.b1 - o.b0) * z < o.n.length * 5)) {
                        _context0.n = 6;
                        break;
                      }
                      return _context0.a(3, 13);
                    case 6:
                      best = 0, bi = -1;
                      x.font = 'bold ' + (_l2 < 3 ? 14 : 12) + 'px sans-serif';
                      if (o.w == null) o.w = x.measureText(o.n).width;
                      _i2 = 0;
                    case 7:
                      if (!(_i2 < _p3.length - 2)) {
                        _context0.n = 10;
                        break;
                      }
                      mx = sx((_p3[_i2] + _p3[_i2 + 2]) / 2, (_p3[_i2 + 1] + _p3[_i2 + 3]) / 2), my = sy((_p3[_i2] + _p3[_i2 + 2]) / 2, (_p3[_i2 + 1] + _p3[_i2 + 3]) / 2);
                      if (!(mx < 20 || my < 20 || mx > W - 20 || my > H - 20)) {
                        _context0.n = 8;
                        break;
                      }
                      return _context0.a(3, 9);
                    case 8:
                      d = Math.hypot(_p3[_i2 + 2] - _p3[_i2], _p3[_i2 + 3] - _p3[_i2 + 1]);
                      if (d > best) {
                        best = d;
                        bi = _i2;
                      }
                    case 9:
                      _i2 += 2;
                      _context0.n = 7;
                      break;
                    case 10:
                      if (!(bi < 0 || Math.max(o.a1 - o.a0, o.b1 - o.b0) * z < o.w * .95 || best * z < o.w * .3)) {
                        _context0.n = 11;
                        break;
                      }
                      return _context0.a(3, 13);
                    case 11:
                      X0 = sx(_p3[bi], _p3[bi + 1]), Y0 = sy(_p3[bi], _p3[bi + 1]), X1 = sx(_p3[bi + 2], _p3[bi + 3]), Y1 = sy(_p3[bi + 2], _p3[bi + 3]);
                      an = Math.atan2(Y1 - Y0, X1 - X0);
                      if (an > Math.PI / 2) an -= Math.PI;
                      if (an < -Math.PI / 2) an += Math.PI;
                      _X = (X0 + X1) / 2, _Y = (Y0 + Y1) / 2, hw = Math.abs(Math.cos(an)) * o.w / 2 + 8, hh = Math.abs(Math.sin(an)) * o.w / 2 + 8;
                      if (room(_X - hw, _Y - hh, _X + hw, _Y + hh)) {
                        _context0.n = 12;
                        break;
                      }
                      return _context0.a(3, 13);
                    case 12:
                      used[o.n] = (used[o.n] || 0) + 1;
                      cnt++;
                      text(o.n, _X, _Y, 'bold ' + (_l2 < 3 ? 14 : 12), P.tx, an);
                    case 13:
                      q++;
                      _context0.n = 2;
                      break;
                    case 14:
                      _l2++;
                      _context0.n = 1;
                      break;
                    case 15:
                      return _context0.a(2);
                  }
                }, _callee0);
              }));
              function names(_x8, _x9, _x0) {
                return _names.apply(this, arguments);
              }
              return names;
            }();
            _context10.n = 18;
            return names(0, 2, 24);
          case 18:
            if (!(z > .22)) {
              _context10.n = 32;
              break;
            }
            n = 0, q = 0;
            lim = z > .7 ? 90 : 55, few = z < .4 ? [0, 1, 2, 12] : null, all = inTiles('q', v0, u0, v1, u1, 0).sort(function (a, b) {
              return a.i - b.i;
            }), lab = z > .72;
            _iterator2 = _createForOfIteratorHelper(all);
            _context10.p = 19;
            _iterator2.s();
          case 20:
            if ((_step2 = _iterator2.n()).done) {
              _context10.n = 29;
              break;
            }
            o = _step2.value;
            if (++q & 15) {
              _context10.n = 21;
              break;
            }
            _context10.n = 21;
            return breathe();
          case 21:
            if (!(n >= lim)) {
              _context10.n = 22;
              break;
            }
            return _context10.a(3, 29);
          case 22:
            if (!(few && few.indexOf(o.c) < 0)) {
              _context10.n = 23;
              break;
            }
            return _context10.a(3, 28);
          case 23:
            if (!(o.c === 14 && z < 1.05)) {
              _context10.n = 24;
              break;
            }
            return _context10.a(3, 28);
          case 24:
            _X2 = sx(o.x, o.y), _Y2 = sy(o.x, o.y);
            if (!(_X2 < 0 || _Y2 < 0 || _X2 > W || _Y2 > H)) {
              _context10.n = 25;
              break;
            }
            return _context10.a(3, 28);
          case 25:
            t = o.n.length > 24 ? o.n.slice(0, 23) + '…' : o.n;
            if (lab && o.w == null) {
              x.font = '12px sans-serif';
              o.w = x.measureText(t).width;
            }
            _w = lab ? Math.max(11, o.w / 2 + 3) : 11;
            if (room(_X2 - _w, _Y2 - 11, _X2 + _w, _Y2 + (lab ? 25 : 11))) {
              _context10.n = 27;
              break;
            }
            if (!(!lab || !room(_X2 - 10, _Y2 - 10, _X2 + 10, _Y2 + 10))) {
              _context10.n = 26;
              break;
            }
            return _context10.a(3, 28);
          case 26:
            icon(x, CAT[o.c][0], _X2, _Y2);
            n++;
            return _context10.a(3, 28);
          case 27:
            n++;
            icon(x, CAT[o.c][0], _X2, _Y2);
            if (lab) text(t, _X2, _Y2 + 18, '12', P.tx);
          case 28:
            _context10.n = 20;
            break;
          case 29:
            _context10.n = 31;
            break;
          case 30:
            _context10.p = 30;
            _t1 = _context10.v;
            _iterator2.e(_t1);
          case 31:
            _context10.p = 31;
            _iterator2.f();
            return _context10.f(31);
          case 32:
            if (!(z > .16)) {
              _context10.n = 33;
              break;
            }
            _context10.n = 33;
            return names(3, z < .36 ? 3 : 5, 60);
          case 33:
            x.getImageData(0, 0, 1, 1);
            busy += performance.now() - slice;
            cost = busy;
            _context10.n = 34;
            return rest();
          case 34:
            shot = g;
            cvs[1 - cur].classList.add('on');
            cvs[cur].classList.remove('on');
            cur = 1 - cur;
            place(view());
          case 35:
            return _context10.a(2);
        }
      }, _callee1, null, [[19, 30, 31, 32]]);
    }));
    return _paint.apply(this, arguments);
  }
  var icons = {};
  function icon(x, e, X, Y) {
    var c = icons[e];
    if (!c) {
      c = icons[e] = document.createElement('canvas');
      c.width = c.height = 44;
      var k = c.getContext('2d');
      k.font = '32px sans-serif';
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      k.fillStyle = light() ? '#2a3140' : '#d5dae4';
      k.fillText(e, 22, 24);
    }
    x.drawImage(c, X - 11, Y - 11, 22, 22);
  }

  /* the only thing that runs all the time: move the car smoothly between two GPS readings */
  var theme = null,
    lazy = 0,
    asked = 0;
  function frame() {
    if (S.screen !== 'map' || PAUSED || window.CAMON || !M || !M.ready) {
      setTimeout(frame, 300);
      return;
    }
    var n = performance.now(),
      m = me();
    if (asked) lazy = lazy * .85 + Math.min(400, n - asked) * .15; // how late the tablet delivers a frame
    if (auto && m && inside(m[0], m[1])) {
      auto = false;
      follow = true;
    }
    if (m && inside(m[0], m[1])) {
      var p = shown2() || m,
        h = nav2 && nav2.pos && nav2.off < 25 && speed > 4 ? nav2.hdg : G.hdg;
      if (car.x == null || Math.hypot(p[0] - car.x, p[1] - car.y) > 400) {
        car.x = car.tx = car.sx = p[0];
        car.y = car.ty = car.sy = p[1];
        car.h = car.th = car.sh = h;
        car.t = n;
      } else if (Math.abs(p[0] - car.tx) + Math.abs(p[1] - car.ty) > .4 || Math.abs(ad(h, car.th)) > 1.5) {
        car.sx = car.x;
        car.sy = car.y;
        car.sh = car.h;
        car.tx = p[0];
        car.ty = p[1];
        car.th = h;
        car.t = n;
      }
      var k = Math.min(1, (n - car.t) / 1000);
      car.x = car.sx + (car.tx - car.sx) * k;
      car.y = car.sy + (car.ty - car.sy) * k;
      car.h = car.sh + ad(car.th, car.sh) * Math.min(1, k * 1.6);
      if (follow) {
        cx = car.x;
        cy = car.y;
      }
    } else {
      car.x = null;
      if (follow && m) {
        follow = false;
        auto = true;
      }
    }
    var want = upNow() ? car.h : 0,
      dr = ad(want, vrot);
    vrot = Math.abs(dr) < .3 ? want : vrot + dr * .35;
    var v = view();
    if (v.W > 20) {
      place(v);
      if (theme !== light()) {
        theme = light();
        for (var _k in icons) delete icons[_k];
        dirty = true;
      }
      if (!job && (dirty || !covered(v)) && pt.size < 2) {
        dirty = false;
        job = paint(view()).catch(function (e) {
          return console.error(e);
        }).then(function () {
          job = null;
        });
      }
    }
    put1(eMe, 'c', follow && !!m);
    put1(eRot, 'c', S.map.up);
    var calm = Math.abs(dr) < .3 && n - car.t > 1050 && !pt.size;
    setTimeout(function () {
      asked = performance.now();
      requestAnimationFrame(frame);
    }, calm ? 120 : pt.size ? 0 : lazy > 70 ? 160 : lazy > 35 ? 70 : 25); // weak tablet: fewer, never frozen, frames
  }
  var css1 = function css1(k) {
    return css1c(k);
  };
  function css1c(k) {
    return getComputedStyle(document.documentElement).getPropertyValue(k).trim();
  }
  function arrows(x, rs, sx, sy, W, H, P) {
    x.fillStyle = P.tx;
    x.globalAlpha = .55;
    var n = 0;
    var _iterator = _createForOfIteratorHelper(rs),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var o = _step.value;
        if (!o.one || n > 60) continue;
        var p = o.p;
        for (var i = 0; i < p.length - 2; i += 2) {
          var X0 = sx(p[i], p[i + 1]),
            Y0 = sy(p[i], p[i + 1]),
            X1 = sx(p[i + 2], p[i + 3]),
            Y1 = sy(p[i + 2], p[i + 3]);
          if (Math.hypot(X1 - X0, Y1 - Y0) < 46) continue;
          var X = X0 + (X1 - X0) * .25,
            Y = Y0 + (Y1 - Y0) * .25;
          if (X < 0 || Y < 0 || X > W || Y > H) continue;
          x.save();
          x.translate(X, Y);
          x.rotate(Math.atan2(Y1 - Y0, X1 - X0));
          x.beginPath();
          x.moveTo(6, 0);
          x.lineTo(-4, -4.5);
          x.lineTo(-4, 4.5);
          x.fill();
          x.restore();
          n++;
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    x.globalAlpha = 1;
  }

  /* ---------- "you are on …" ---------- */
  function pip(o, X, Y) {
    var p = o.p;
    var c = false;
    for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if (p[i + 1] > Y !== p[j + 1] > Y && X < (p[j] - p[i]) * (Y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c;
    return c;
  }
  function onRoad(X, Y, hdg) {
    var best = 26,
      r = null;
    roads(X - 30, Y - 30, X + 30, Y + 30).forEach(function (o) {
      if (o.a0 > X + 30 || o.a1 < X - 30 || o.b0 > Y + 30 || o.b1 < Y - 30) return;
      var p = o.p;
      for (var i = 0; i < p.length - 2; i += 2) {
        var dx = p[i + 2] - p[i],
          dy = p[i + 3] - p[i + 1],
          l = dx * dx + dy * dy || 1,
          t = Math.max(0, Math.min(1, ((X - p[i]) * dx + (Y - p[i + 1]) * dy) / l)),
          qx = p[i] + t * dx,
          qy = p[i + 1] + t * dy;
        var d = Math.hypot(X - qx, Y - qy);
        if (d > 30) continue;
        if (hdg != null) {
          var q = Math.abs(ad(Math.atan2(dx, dy) * 180 / Math.PI, hdg));
          if (!o.one && q > 90) q = 180 - q;
          d += q > 35 ? 14 : 0;
        } // a street we cross is not the street we are on
        if (o.lv === 5) d += 5;
        if (d < best) {
          best = d;
          r = {
            d: d,
            x: qx,
            y: qy,
            n: o.n
          };
        }
      }
    });
    return r;
  }
  function street(X, Y, hdg) {
    var r = onRoad(X, Y, hdg);
    return r && r.n;
  }
  var hood = function hood(X, Y) {
    var o = M.dist.find(function (o) {
      return pip(o, X, Y);
    });
    return o ? o.n : '';
  };
  function where() {
    if (!M || !M.ready) return;
    var m = me();
    $('#mpSpd').textContent = Math.round(speed);
    var s = $('#mpSt'),
      d = $('#mpDs');
    if (m && inside(m[0], m[1])) keys(m[0] - 60, m[1] - 60, m[0] + 60, m[1] + 60).forEach(tile); // the square under the car, wherever you look
    if (!m) {
      s.textContent = 'ينتظر الـ GPS…';
      d.textContent = 'خريطة ' + M.n;
    } else if (!inside(m[0], m[1])) {
      s.textContent = 'أنت برّا خريطة ' + M.n;
      var o = window.darbCity && darbCity.at(G.lat, G.lon);
      d.textContent = !o ? '' : o.have ? '' : 'اضغط «المدن» ونزّل خريطة ' + o.n;
      if (o && o.have && !nav2 && !dest) darbCity.use(o.id);
    } else if (!nav2) {
      s.textContent = street(m[0], m[1], speed > 8 ? G.hdg : null) || hood(m[0], m[1]) || 'شارع بدون اسم';
      d.textContent = hood(m[0], m[1]);
    }
    var e = $('#mpDest');
    e.hidden = !dest;
    if (dest) {
      e.querySelector('b').textContent = dest.n;
      var t;
      if (nav2) t = fmtDistance(nav2.left) + ' · ' + mins(nav2.secs) + ' · توصل ' + clock(nav2.secs);else if (road) t = fmtDistance(road.dist) + ' بالسيارة · ' + mins(road.time);else t = busyR ? 'يحسب الطريق…' : rErr || dest.sub || '';
      e.querySelector('div span').textContent = t;
      $('#mpGo').hidden = !!nav2 || !road;
      $('#mpStar').textContent = dest.mine ? 'امسح' : 'حفظ';
      $('#mpNo').textContent = nav2 ? 'إنهاء' : 'إلغاء';
    }
  }
  var mins = function mins(s) {
    var m = Math.max(1, Math.round(s / 60));
    return m < 60 ? m + ' دقيقة' : Math.floor(m / 60) + ' س ' + m % 60 + ' د';
  };
  var clock = function clock(s) {
    var d = new Date(Date.now() + s * 1000);
    return (d.getHours() % 12 || 12) + ':' + pad(d.getMinutes());
  };

  /* ================= the way there: real streets, one-way streets respected (route.js, in a background worker) ================= */
  var road = null,
    nav2 = null,
    busyR = false,
    rErr = '',
    wk = null,
    eng = {},
    seq = 0,
    waitR = {};
  function stopWorker() {
    if (wk) wk.terminate();
    wk = null;
    eng = {};
    waitR = {};
    busyR = false;
    want2++;
  }
  /* one background worker for the way (route.bin) and for searching the whole city (find.bin); each file is loaded at the first use */
  function engine(k) {
    if (eng[k]) return eng[k];
    var id = M.id;
    return eng[k] = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var get, buf, src, w, R, _t5, _t6, _t7, _t8;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            get = /*#__PURE__*/function () {
              var _get = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
                var r;
                return _regenerator().w(function (_context2) {
                  while (1) switch (_context2.n) {
                    case 0:
                      _context2.n = 1;
                      return fetch('maps/' + id + '/' + k + '.bin');
                    case 1:
                      r = _context2.v;
                      if (r.ok) {
                        _context2.n = 2;
                        break;
                      }
                      throw new Error(k);
                    case 2:
                      return _context2.a(2, r.arrayBuffer());
                  }
                }, _callee2);
              }));
              function get() {
                return _get.apply(this, arguments);
              }
              return get;
            }();
            _context4.n = 1;
            return get();
          case 1:
            buf = _context4.v;
            if (!(!M || M.id !== id)) {
              _context4.n = 2;
              break;
            }
            throw new Error('x');
          case 2:
            _context4.p = 2;
            if (!wk) {
              src = 'var R=(' + darbRouter.toString() + ')(),F=(' + darbFind.toString() + ')();onmessage=function(e){var d=e.data,r;if(d.buf){(d.k==="find"?F:R).load(d.buf);return}try{r=d.k==="find"?F.find(d):R.route(d)}catch(x){r={err:String(x)}}r.id=d.id;postMessage(r)}';
              wk = new Worker(URL.createObjectURL(new Blob([src], {
                type: 'text/javascript'
              })));
              wk.onmessage = function (e) {
                var f = waitR[e.data.id];
                delete waitR[e.data.id];
                if (f) f(e.data);
              };
            }
            w = wk;
            w.postMessage({
              k: k,
              buf: buf
            }, [buf]);
            return _context4.a(2, function (q) {
              return new Promise(function (ok) {
                q.k = k;
                q.id = ++seq;
                waitR[q.id] = ok;
                w.postMessage(q);
              });
            });
          case 3:
            _context4.p = 3;
            _t5 = _context4.v;
            R = k === 'find' ? darbFind() : darbRouter();
            _t6 = R;
            _t7 = _t6.load;
            if (!buf.byteLength) {
              _context4.n = 4;
              break;
            }
            _t8 = buf;
            _context4.n = 6;
            break;
          case 4:
            _context4.n = 5;
            return get();
          case 5:
            _t8 = _context4.v;
          case 6:
            _t7.call(_t6, _t8);
            return _context4.a(2, /*#__PURE__*/function () {
              var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(q) {
                return _regenerator().w(function (_context3) {
                  while (1) switch (_context3.n) {
                    case 0:
                      return _context3.a(2, k === 'find' ? R.find(q) : R.route(q));
                  }
                }, _callee3);
              }));
              return function (_x2) {
                return _ref3.apply(this, arguments);
              };
            }());
        }
      }, _callee4, null, [[2, 3]]);
    }))().catch(function (e) {
      delete eng[k];
      throw e;
    });
  }
  function where0() {
    if (M) return;
    var s = $('#mpSt'),
      d = $('#mpDs');
    s.textContent = S.city ? 'يفتح الخريطة…' : 'ما اخترت مدينتك';
    d.textContent = S.city ? '' : 'اضغط «المدن» ونزّل خريطة مدينتك';
    $('#mpDest').hidden = true;
  }
  var want2 = 0;
  function plan() {
    return _plan.apply(this, arguments);
  }
  function _plan() {
    _plan = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
      var id, m, r, c, p, i, _t10, _t11;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            // from here to dest
            id = ++want2, m = me();
            road = null;
            rErr = '';
            dirty = true;
            if (dest) {
              _context11.n = 1;
              break;
            }
            busyR = false;
            where();
            return _context11.a(2, null);
          case 1:
            if (m) {
              _context11.n = 2;
              break;
            }
            rErr = 'ينتظر الـ GPS عشان يحسب الطريق';
            where();
            return _context11.a(2, null);
          case 2:
            if (inside(m[0], m[1])) {
              _context11.n = 3;
              break;
            }
            rErr = 'أنت برّا نطاق الخريطة، ما يقدر يحسب الطريق';
            where();
            return _context11.a(2, null);
          case 3:
            busyR = true;
            where();
            _context11.p = 4;
            _context11.n = 5;
            return engine('route');
          case 5:
            _t10 = _context11.v;
            _context11.n = 6;
            return _t10({
              x: m[0],
              y: m[1],
              tx: dest.x,
              ty: dest.y,
              h: speed > 7 ? G.hdg : null
            });
          case 6:
            r = _context11.v;
            _context11.n = 8;
            break;
          case 7:
            _context11.p = 7;
            _t11 = _context11.v;
            r = {
              err: String(_t11)
            };
          case 8:
            if (!(id !== want2)) {
              _context11.n = 9;
              break;
            }
            return _context11.a(2, null);
          case 9:
            busyR = false;
            if (r.err) rErr = r.err === 'start' ? 'ما فيه شارع قريب منك' : r.err === 'end' ? 'ما فيه شارع يوصل لهالمكان' : 'ما لقيت طريق';else {
              c = [0], p = r.p;
              for (i = 2; i < p.length; i += 2) c.push(c[c.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
              r.c = c;
              road = r;
            }
            dirty = true;
            where();
            return _context11.a(2, road);
        }
      }, _callee10, null, [[4, 7]]);
    }));
    return _plan.apply(this, arguments);
  }
  function showRoute(r) {
    // whole route on the screen
    var a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    for (var i = 0; i < r.p.length; i += 2) {
      a = Math.min(a, r.p[i]);
      c = Math.max(c, r.p[i]);
      b = Math.min(b, r.p[i + 1]);
      d = Math.max(d, r.p[i + 1]);
    }
    follow = auto = false;
    cx = (a + c) / 2;
    cy = (b + d) / 2;
    S.map.z = Math.max(zMin(), Math.min(1.2, (box.clientWidth - 200) / Math.max(c - a, 50), (box.clientHeight - 220) / Math.max(d - b, 50)));
    dirty = true;
  }
  var TX = {
    l: 'لف يسار',
    r: 'لف يمين',
    u: 'لف وارجع',
    kl: 'خلّك على اليسار',
    kr: 'خلّك على اليمين'
  };
  var PIC = {
    l: '<path d="M17 21v-8a4 4 0 0 0-4-4H5M9 5 5 9l4 4"/>',
    r: '<path d="M7 21v-8a4 4 0 0 1 4-4h8M15 5l4 4-4 4"/>',
    u: '<path d="M18 21V9a5 5 0 0 0-10 0v7M4 12l4 4 4-4"/>',
    kl: '<path d="M14 21v-6L7 6M7 11V6h5"/>',
    kr: '<path d="M10 21v-6l7-9M17 11V6h-5"/>',
    s: '<path d="M12 21V4M7 9l5-5 5 5"/>',
    e: '<path d="M6 21V4h12l-3 4 3 4H6"/>'
  };
  var say2 = function say2(t) {
    say(t);
  };
  var far = function far(d) {
    return d >= 950 ? Math.round(d / 500) / 2 + ' كيلو' : Math.max(50, Math.round(d / 50) * 50) + ' متر';
  };
  function start() {
    if (!road || !dest) return;
    nav2 = {
      k: 0,
      off: 0,
      bad: 0,
      said: {},
      left: road.dist,
      secs: road.time,
      pos: null,
      hdg: G.hdg,
      at: 0
    };
    follow = true;
    auto = false;
    S.map.z = Math.max(.7, Math.min(1.3, S.map.z < .7 ? .95 : S.map.z));
    box.classList.add('nv');
    dirty = true;
    if (road.steps[0]) nav2.said[Math.round(road.steps[0].d)] = 1;
    say2('توكلنا على الله. ' + (road.steps[0] ? 'بعد ' + far(road.steps[0].d) + ' ' + phrase(road.steps[0]) : 'امش على طول'));
    step(true);
  }
  function stop() {
    nav2 = null;
    road = null;
    box.classList.remove('nv');
    dirty = true;
  }
  var phrase = function phrase(s) {
    return TX[s.t] + (s.n && s.t !== 'u' ? ' في ' + M.names[s.n] : '');
  };
  function step(force) {
    // once per GPS reading
    if (!nav2 || !road || !G.lat) return;
    if (G.t === nav2.at && !force) return;
    var fresh = G.t !== nav2.at;
    nav2.at = G.t;
    var m = me(),
      p = road.p,
      c = road.c,
      n = c.length;
    var bd = 1e9,
      bk = nav2.k,
      bx = 0,
      by = 0,
      bc = 0;
    var scan = function scan(a, lim) {
      for (var i = a; i < n - 1 && c[i] < lim; i++) {
        var x0 = p[i * 2],
          y0 = p[i * 2 + 1],
          dx = p[i * 2 + 2] - x0,
          dy = p[i * 2 + 3] - y0,
          l = dx * dx + dy * dy || 1e-9,
          t = Math.max(0, Math.min(1, ((m[0] - x0) * dx + (m[1] - y0) * dy) / l)),
          X = x0 + t * dx,
          Y = y0 + t * dy;
        var _d = Math.hypot(m[0] - X, m[1] - Y);
        if (speed > 8 && Math.abs(ad(Math.atan2(dx, dy) * 180 / Math.PI, G.hdg)) > 100) _d += 18; // the other side of the road
        if (_d < bd - .01) {
          bd = _d;
          bk = i;
          bx = X;
          by = Y;
          bc = c[i] + t * Math.sqrt(l);
          nav2.h = Math.atan2(dx, dy) * 180 / Math.PI;
        }
      }
    };
    scan(Math.max(0, nav2.k - 2), c[nav2.k] + 350);
    if (bd > 45) scan(0, 1e9);
    nav2.off = bd;
    var lim = Math.max(38, Math.min(60, (G.acc || 10) * 1.6));
    if (bd > lim) {
      if (fresh) nav2.bad++;
      if (nav2.bad >= 3 && !busyR) {
        nav2.bad = 0;
        var keep = nav2;
        $('#mpNt').textContent = 'يحسب طريق جديد…';
        var old = road;
        plan().then(function (r) {
          if (nav2 !== keep) return;
          if (!r) {
            road = old;
            return;
          }
          nav2.k = 0;
          nav2.off = 0;
          nav2.said = {};
          nav2.at = 0;
          say2('طريق جديد');
          step(true);
        });
      }
      return;
    }
    nav2.bad = 0;
    nav2.k = bk;
    nav2.pos = [bx, by];
    nav2.hdg = nav2.h;
    nav2.left = road.dist - bc;
    nav2.secs = road.time * nav2.left / Math.max(road.dist, 1);
    if (nav2.left < 28) {
      say2('وصلت. الحمد لله على السلامة');
      alertMsg('وصلت: ' + dest.n, '🏁');
      stop();
      dest = null;
      where();
      return;
    }
    var s = road.steps.find(function (s) {
        return s.d > bc + 4;
      }),
      v = speed / 3.6,
      d = s ? s.d - bc : nav2.left;
    $('#mpNi').innerHTML = PIC[s ? d > 1500 ? 's' : s.t : nav2.left < 200 ? 'e' : 's'];
    $('#mpNd').textContent = fmtDistance(Math.round(d / 10) * 10 || 10);
    $('#mpNt').textContent = s ? phrase(s) : 'على طول لين توصل';
    if (s && fresh) {
      var id = Math.round(s.d),
        q = nav2.said[id] || 0;
      if (d < Math.max(45, v * 5)) {
        if (q < 2) {
          nav2.said[id] = 2;
          say2(phrase(s));
        }
      } else if (d < Math.max(230, v * 18) && q < 1) {
        nav2.said[id] = 1;
        if (d > 90) say2('بعد ' + far(d) + ' ' + phrase(s));
      }
    }
  }

  /* ---------- touch ---------- */
  var pt = new Map();
  var moved = 0,
    base = null;
  function zoom(k, X, Y) {
    var z = Math.max(zMin(), Math.min(4, S.map.z * k));
    if (!follow && X != null) {
      var w = unproj(X, Y),
        q = S.map.z / z;
      cx = w[0] + (cx - w[0]) * q;
      cy = w[1] + (cy - w[1]) * q;
    }
    S.map.z = z;
  }
  box.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button') || !M) return;
    var r = box.getBoundingClientRect();
    pt.set(e.pointerId, [e.clientX - r.left, e.clientY - r.top]);
    if (pt.size === 1) moved = 0;
    base = null;
    try {
      box.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  box.addEventListener('pointermove', function (e) {
    if (!pt.has(e.pointerId) || !M || !M.ready) return;
    var r = box.getBoundingClientRect(),
      o = pt.get(e.pointerId),
      n = [e.clientX - r.left, e.clientY - r.top];
    if (pt.size === 1) {
      var dx = n[0] - o[0],
        dy = n[1] - o[1];
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 8) {
        pt.set(e.pointerId, n);
        return;
      }
      auto = false;
      if (follow) {
        follow = false;
        var c = unproj(box.clientWidth / 2, box.clientHeight / 2);
        cx = c[0];
        cy = c[1];
      }
      var q = trig(vrot);
      cx -= (dx * q[0] - dy * q[1]) / S.map.z;
      cy += (dx * q[1] + dy * q[0]) / S.map.z;
      pt.set(e.pointerId, n);
    } else {
      pt.set(e.pointerId, n);
      moved = 99;
      var a = _toConsumableArray(pt.values()),
        l = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
      if (base && l > 20) {
        var X = (a[0][0] + a[1][0]) / 2,
          Y = (a[0][1] + a[1][1]) / 2,
          k = l / base;
        zoom(k, X, Y);
        draw();
      }
      base = l;
      return;
    }
    draw();
  });
  var up = function up(e) {
    if (!pt.has(e.pointerId)) return;
    var p = pt.get(e.pointerId);
    pt.delete(e.pointerId);
    base = null;
    if (!pt.size) {
      if (moved < 8 && e.type === 'pointerup') tap(p);else {
        draw();
        save();
      }
    }
  };
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  box.addEventListener('wheel', function (e) {
    var r = box.getBoundingClientRect();
    zoom(e.deltaY < 0 ? 1.25 : .8, e.clientX - r.left, e.clientY - r.top);
    draw();
  });
  function tap(p) {
    if (nav2 || !M || !M.ready) return;
    var w = unproj(p[0], p[1]),
      r = 26 / S.map.z;
    var b = r,
      hit = null;
    if (S.map.z > .28) inTiles('q', w[0] - r, w[1] - r, w[0] + r, w[1] + r, 0).forEach(function (o) {
      if (o.c === 14 && S.map.z < 1.6) return;
      var d = Math.hypot(o.x - w[0], o.y - w[1]);
      if (d < b) {
        b = d;
        hit = o;
      }
    });
    S.mine.forEach(function (o) {
      var X = wx(o.lon),
        Y = wy(o.lat);
      if (Math.hypot(X - w[0], Y - w[1]) < r) hit = {
        x: X,
        y: Y,
        n: o.n,
        mine: o
      };
    });
    if (!hit) {
      var n = street(w[0], w[1], null);
      hit = {
        x: w[0],
        y: w[1],
        n: n || 'مكان على الخريطة',
        sub: hood(w[0], w[1])
      };
    }
    setDest(hit, false);
  }
  function setDest(o, show) {
    dest = o;
    if (o && show) {
      follow = auto = false;
      cx = o.x;
      cy = o.y;
      S.map.z = Math.max(S.map.z, .9);
    }
    road = null;
    draw(true);
    where();
    plan().then(function (r) {
      if (r && dest === o) showRoute(r);
    });
  }

  /* ---------- search ---------- */
  var nz = function nz(s) {
    return s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  };
  var cat = -1,
    found = [],
    sq = 0;
  function search() {
    return _search.apply(this, arguments);
  }
  function _search() {
    _search = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
      var my, q, m, c, ok, r, R, _t12, _t13;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            my = ++sq;
            q = nz($('#mpQ').value.trim()).split(/\s+/).filter(Boolean), m = me(), c = m && inside(m[0], m[1]) ? m : [cx, cy];
            found = [];
            if (!q.length && cat < 0) S.mine.forEach(function (o) {
              return found.push({
                x: wx(o.lon),
                y: wy(o.lat),
                n: o.n,
                i: '⭐',
                d: 0,
                mine: o
              });
            });
            if (!(q.length || cat >= 0)) {
              _context12.n = 7;
              break;
            }
            ok = function ok(k) {
              return q.every(function (w) {
                return k.indexOf(w) >= 0;
              });
            };
            S.mine.forEach(function (o) {
              if (cat < 0 && ok(nz(o.n))) found.push({
                x: wx(o.lon),
                y: wy(o.lat),
                n: o.n,
                i: '⭐',
                d: -2e5,
                mine: o
              });
            });
            if (!eng.find) $('#mpRes').innerHTML = '<div class="empty">يبحث…</div>';
            _context12.p = 1;
            _context12.n = 2;
            return engine('find');
          case 2:
            _t12 = _context12.v;
            _context12.n = 3;
            return _t12({
              q: q,
              cat: cat,
              x: c[0] / KX,
              y: c[1] / KY,
              kx: KX,
              ky: KY
            });
          case 3:
            r = _context12.v;
            _context12.n = 5;
            break;
          case 4:
            _context12.p = 4;
            _t13 = _context12.v;
            r = {
              l: []
            };
          case 5:
            if (!(my !== sq || !M)) {
              _context12.n = 6;
              break;
            }
            return _context12.a(2);
          case 6:
            (r.l || []).forEach(function (o) {
              return found.push({
                x: o[0] * KX,
                y: o[1] * KY,
                n: o[3],
                i: o[2] === 20 ? '🛣️' : o[2] === 21 ? '🏘️' : CAT[o[2]][0],
                d: o[4]
              });
            });
            found.sort(function (a, b) {
              return a.d - b.d;
            });
            found = found.slice(0, 40);
          case 7:
            $('#mpCats').innerHTML = CAT.slice(0, 14).map(function (k, i) {
              return "<button data-c=\"".concat(i, "\" class=\"").concat(i === cat ? 'on' : '', "\">").concat(k[0], " ").concat(k[1], "</button>");
            }).join('');
            R = $('#mpRes');
            R.innerHTML = '';
            if (found.length) {
              _context12.n = 8;
              break;
            }
            R.innerHTML = '<div class="empty">' + (q.length ? 'ما فيه نتيجة في هالمدينة' : 'اكتب اسم، أو اختر نوع ويجيب لك الأقرب') + '</div>';
            return _context12.a(2);
          case 8:
            found.forEach(function (o, i) {
              var b = document.createElement('button');
              b.className = 'item';
              b.dataset.i = i;
              b.innerHTML = '<span class="ic"></span><span class="tx"><b></b><small></small></span>';
              b.querySelector('.ic').textContent = o.i;
              b.querySelector('b').textContent = o.n;
              b.querySelector('small').textContent = fmtDistance(Math.hypot(o.x - c[0], o.y - c[1])) + (hood(o.x, o.y) ? ' · ' + hood(o.x, o.y) : '');
              R.appendChild(b);
            });
          case 9:
            return _context12.a(2);
        }
      }, _callee11, null, [[1, 4]]);
    }));
    return _search.apply(this, arguments);
  }
  var qt = 0;
  $('#mpQ').addEventListener('input', function () {
    clearTimeout(qt);
    qt = setTimeout(function () {
      cat = -1;
      search();
    }, 250);
  });
  $('#mpCats').addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    cat = cat === +b.dataset.c ? -1 : +b.dataset.c;
    $('#mpQ').value = '';
    search();
  });
  $('#mpRes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]');
    if (!b) return;
    ov.classList.remove('on');
    setDest(found[+b.dataset.i], true);
  });
  $('#mpCity').onclick = function () {
    return window.darbCity && darbCity.show();
  };
  $('#mpFind').onclick = function () {
    if (!M || !M.ready) return;
    ov.classList.add('on');
    search();
  };
  $('#mpX').onclick = function () {
    return ov.classList.remove('on');
  };
  $('#mpNo').onclick = function () {
    stop();
    dest = null;
    want2++;
    busyR = false;
    follow = !!me();
    where();
  };
  $('#mpGo').onclick = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return plan();
        case 1:
          if (!_context5.v) {
            _context5.n = 2;
            break;
          }
          start();
          where();
        case 2:
          return _context5.a(2);
      }
    }, _callee5);
  }));
  $('#mpStar').onclick = function () {
    if (!dest) return;
    if (dest.mine) {
      S.mine = S.mine.filter(function (o) {
        return o !== dest.mine;
      });
      save();
      toast('انمسح');
      $('#mpNo').onclick();
      dirty = true;
      return;
    }
    $('#mpNn').value = dest.n === 'مكان على الخريطة' ? '' : dest.n;
    nm.classList.add('on');
    $('#mpNn').focus();
  };
  $('#mpNx').onclick = function () {
    return nm.classList.remove('on');
  };
  $('#mpNs').onclick = function () {
    var n = $('#mpNn').value.trim();
    if (!n || !dest) return;
    var o = {
      n: n,
      lon: (dest.x / KX + M.x0) / 1e5,
      lat: (dest.y / KY + M.y0) / 1e5
    };
    S.mine.push(o);
    save();
    dest.n = n;
    dest.mine = o;
    nm.classList.remove('on');
    dirty = true;
    where();
    toast('انحفظ ⭐');
  };

  /* ---------- buttons, life cycle ---------- */
  $('#mpIn').onclick = function () {
    zoom(1.5);
    draw();
    save();
  };
  $('#mpOut').onclick = function () {
    zoom(1 / 1.5);
    draw();
    save();
  };
  $('#mpMe').onclick = function () {
    var m = me();
    if (!m) toast('ينتظر إشارة الـ GPS');else if (!inside(m[0], m[1])) {
      toast('أنت برّا خريطة ' + M.n);
      home();
    } else {
      follow = true;
      auto = false;
      if (S.map.z < .35) S.map.z = .7;
    }
    draw();
  };
  $('#mpRot').onclick = function () {
    S.map.up = !S.map.up;
    save();
    draw();
    toast(S.map.up ? 'الخريطة تلف مع اتجاهك' : 'الشمال دايماً فوق');
  };
  setInterval(function () {
    if (nav2 && M && M.ready && !document.hidden) step();
    if (S.screen === 'map' && !PAUSED) {
      if (!M || !M.ready) open();else {
        size();
        where();
      }
    }
  }, 500); // guidance keeps talking on the other screens too
  nav.addEventListener('click', function () {
    return setTimeout(function () {
      if (M && M.ready) draw();else open();
    }, 30);
  });
  addEventListener('resize', function () {
    return setTimeout(function () {
      size();
      draw(true);
    }, 120);
  });
  var back0 = window.onAndroidBack;
  window.onAndroidBack = function () {
    var o = $$('.ov.on').length;
    if (S.screen === 'map' && !o && dest && !nav2 && !driveOn && !$('#rc.on')) {
      $('#mpNo').onclick();
      return true;
    }
    return back0();
  };
  frame();
  where0();
  if (S.screen === 'map') go('map');
  window.darbMap = {
    get cost() {
      return cost;
    },
    get worst() {
      return worst;
    },
    set worst(v) {
      worst = v;
    },
    get view() {
      return {
        cx: cx,
        cy: cy,
        follow: follow,
        z: S.map.z,
        dest: dest,
        rot: vrot,
        nav: nav2,
        road: road,
        painting: !!job,
        ready: !!(M && M.ready)
      };
    },
    open: open,
    change: function change() {
      if (M || loading) {
        unload();
      }
      where0();
      if (S.screen === 'map') open();
    },
    get tiles() {
      return tiles.size;
    },
    get zMin() {
      return zMin();
    },
    engine: engine,
    wx: wx,
    wy: wy,
    ll: function ll(x, y) {
      return [(y / KY + M.y0) / 1e5, (x / KX + M.x0) / 1e5];
    }
  };
})();