"use strict";

/* ================= rear camera (old phone over the tablet's own Wi-Fi, no internet) ================= */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
(function () {
  var HAS = !!window.DarbCam,
    NAT = HAS && typeof DarbCam.view === 'function'; // NAT: Android draws the picture behind this page
  S.rc = Object.assign({
    mirror: true,
    rot: false,
    guides: true,
    hintDone: false
  }, S.rc || {});
  /* module css moved into theme files */

  var ICON = '<svg class="i" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  var nav = document.createElement('button');
  nav.className = 'nav';
  nav.id = 'rcBtn';
  nav.innerHTML = ICON + 'الكاميرا';
  $('#driveBtn').after(nav);
  var db = document.createElement('button');
  db.className = 'btn';
  db.id = 'rcDrive';
  db.innerHTML = ICON + 'ورا';
  $('#hudBtn').before(db);
  var v = document.createElement('div');
  v.className = 'rc';
  v.id = 'rc';
  v.innerHTML = "<img alt=\"\">\n<svg class=\"rcg\" viewBox=\"0 0 160 90\" preserveAspectRatio=\"none\" fill=\"none\" stroke-width=\"3\">\n  <g stroke=\"#ff5a5f\"><path vector-effect=\"non-scaling-stroke\" d=\"M20 88 L30 74 M140 88 L130 74 M30 74 H44 M130 74 H116\"/></g>\n  <g stroke=\"#f5a524\"><path vector-effect=\"non-scaling-stroke\" d=\"M30 74 L42 57 M130 74 L118 57 M42 57 H52 M118 57 H108\"/></g>\n  <g stroke=\"#3ddc97\"><path vector-effect=\"non-scaling-stroke\" d=\"M42 57 L52 43 M118 57 L108 43 M52 43 H60 M108 43 H100\"/></g>\n</svg>\n<div class=\"rcm\"><div id=\"rcMsg\"></div><small id=\"rcSub\"></small></div>\n<div class=\"rcl\">\u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u062A\u0623\u062E\u0631\u0629</div>\n<div class=\"rcb\"><button id=\"rcSetBtn\">\u0627\u0644\u0631\u0628\u0637</button><button id=\"rcMir\">\u0645\u0631\u0627\u064A\u0629</button><button id=\"rcRot\">\u0627\u0642\u0644\u0628</button><button id=\"rcGd\">\u062E\u0637\u0648\u0637</button><button id=\"rcFl\">\u0641\u0644\u0627\u0634</button><button class=\"x\" id=\"rcX\">\u0625\u063A\u0644\u0627\u0642</button></div>\n<div class=\"rcf\"><button id=\"rcRec\"><i></i><span>\u062A\u0633\u062C\u064A\u0644</span></button><button id=\"rcL0\">\u062E\u0644\u0641\u064A\u0629</button><button id=\"rcL1\">\u0623\u0645\u0627\u0645\u064A\u0629</button><button id=\"rcL2\">\u0627\u0644\u062B\u0646\u062A\u064A\u0646</button><button id=\"rcLibBtn\">\u0627\u0644\u062A\u0633\u062C\u064A\u0644\u0627\u062A</button></div>";
  document.body.appendChild(v);
  var img = v.querySelector('img');
  var o = document.createElement('div');
  o.className = 'ov';
  o.id = 'rcSet';
  o.innerHTML = "<div class=\"ovp\"><div class=\"ovh\"><h3>\u0631\u0628\u0637 \u0627\u0644\u062C\u0648\u0627\u0644 \u0643\u0643\u0627\u0645\u064A\u0631\u0627</h3><button class=\"btn sm\" id=\"rcOff\">\u0637\u0641\u0651 \u0627\u0644\u0634\u0628\u0643\u0629</button><button class=\"btn sm\" id=\"rcSetX\">\u0625\u063A\u0644\u0627\u0642</button></div>\n<div class=\"ovb\"><div class=\"st\"><i class=\"dot\" id=\"rcDot\"></i><span id=\"rcSt\"></span><button class=\"btn sm ac\" id=\"rcFix\" hidden></button></div>\n<div class=\"steps\">\n <div class=\"step\"><h4>1 \xB7 \u0627\u062F\u062E\u0644 \u0639\u0644\u0649 \u0634\u0628\u0643\u0629 \u0627\u0644\u0634\u0627\u0634\u0629</h4><div class=\"qr\" id=\"rcQ1\"></div><span id=\"rcNet\"></span></div>\n <div class=\"step\"><h4>2 \xB7 \u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627</h4><div class=\"qr\" id=\"rcQ2\"></div><span id=\"rcUrl\"></span></div>\n</div>\n<p class=\"sub\">\u0635\u0648\u0651\u0631 \u0627\u0644\u0645\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644 \u0628\u0627\u0644\u062C\u0648\u0627\u0644\u060C \u0623\u0648 \u0627\u062F\u062E\u0644 \u0639\u0644\u0649 \u0627\u0644\u0634\u0628\u0643\u0629 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0648\u0627\u064A \u0641\u0627\u064A. \u0644\u0648 \u0642\u0627\u0644 \u0644\u0643 \xAB\u0645\u0627 \u0641\u064A\u0647 \u0625\u0646\u062A\u0631\u0646\u062A\xBB \u0627\u062E\u062A\u0631 \u062A\u0638\u0644 \u0645\u062A\u0635\u0644. \u0628\u0639\u062F\u0647\u0627 \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u062B\u0627\u0646\u064A \u0641\u064A Chrome: \u0628\u064A\u0642\u0648\u0644 \u0625\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u063A\u064A\u0631 \u062E\u0627\u0635\u060C \u0648\u0647\u0630\u0627 \u0637\u0628\u064A\u0639\u064A \u0644\u0623\u0646 \u0627\u0644\u0635\u0641\u062D\u0629 \u062C\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u062C\u0647\u0627\u0632 \u0646\u0641\u0633\u0647\u060C \u0627\u0636\u063A\u0637 \xAB\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u062A\u0642\u062F\u0645\u0629\xBB \u062B\u0645 \xAB\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629\xBB. \u0628\u0639\u062F\u0647\u0627 \u0627\u0636\u063A\u0637 \xAB\u0634\u063A\u0651\u0644 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627\xBB.</p></div></div>";
  document.body.appendChild(o);
  var lib = document.createElement('div');
  lib.className = 'ov';
  lib.id = 'rcLib';
  lib.innerHTML = '<div class="ovp"><div class="ovh"><h3>التسجيلات</h3><button class="btn sm" id="rcLibX">إغلاق</button></div><div class="ovb"><p class="sub" id="rcLibS" style="margin-bottom:10px"></p><div id="rcLibL"></div></div></div>';
  document.body.appendChild(lib);
  var lens = 0,
    lensAt = 0,
    wasRec = false,
    flash = false,
    open = false,
    run = 0,
    no = 0,
    lastPic = 0,
    url = '';
  var info = [0, 0, 0, 1, 0, 0, -1, -1];
  var st = function st() {
    try {
      return HAS ? JSON.parse(DarbCam.state()) : null;
    } catch (e) {
      return null;
    }
  };
  function look() {
    img.style.transform = (S.rc.rot ? 'rotate(180deg) ' : '') + (S.rc.mirror ? 'scaleX(-1)' : '');
    if (NAT) DarbCam.look(S.rc.mirror, S.rc.rot);
    v.classList.toggle('guides', S.rc.guides && lens === 0);
    $('#rcMir').classList.toggle('on', S.rc.mirror);
    $('#rcRot').classList.toggle('on', S.rc.rot);
    $('#rcGd').classList.toggle('on', S.rc.guides);
  }
  function setFlash(on) {
    flash = on;
    $('#rcFl').classList.toggle('on', on);
    if (NAT) DarbCam.flash(on);
  }
  function lost() {
    v.classList.remove('live');
  }
  function message() {
    if (!open || v.classList.contains('live')) return;
    var s = st();
    $('#rcMsg').textContent = !s ? 'الكاميرا تشتغل من تطبيق ممشاك على الجهاز بس' : Date.now() - lensAt < 6000 ? 'يبدّل الكاميرا…' : lastPic ? 'الصورة انقطعت' : s.phone ? 'يفتح الكاميرا…' : 'الجوال مو متصل';
    $('#rcSub').textContent = !s ? '' : s.phone ? '' : 'تأكد إن الجوال شغّال وتطبيق الكاميرا مفتوح فيه، أو اضغط «الربط»';
  }
  var sleep = function sleep(ms) {
    return new Promise(function (r) {
      return setTimeout(r, ms);
    });
  };
  function pump(_x) {
    return _pump.apply(this, arguments);
  }
  function _pump() {
    _pump = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(id) {
      var _loop, _ret;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _loop = /*#__PURE__*/_regenerator().m(function _loop() {
              var r, b, lag, u, _t;
              return _regenerator().w(function (_context) {
                while (1) switch (_context.p = _context.n) {
                  case 0:
                    if (!(PAUSED || document.hidden)) {
                      _context.n = 2;
                      break;
                    }
                    lost();
                    _context.n = 1;
                    return sleep(300);
                  case 1:
                    return _context.a(2, 0);
                  case 2:
                    _context.p = 2;
                    _context.n = 3;
                    return fetch('/cam/frame?n=' + no, {
                      cache: 'no-store'
                    });
                  case 3:
                    r = _context.v;
                    _context.n = 4;
                    return r.blob();
                  case 4:
                    b = _context.v;
                    if (!(id !== run)) {
                      _context.n = 5;
                      break;
                    }
                    return _context.a(2, {
                      v: void 0
                    });
                  case 5:
                    if (!(b.size > 3)) {
                      _context.n = 8;
                      break;
                    }
                    no = +r.headers.get('X-N');
                    lag = +r.headers.get('X-Lag');
                    u = URL.createObjectURL(b);
                    _context.n = 6;
                    return new Promise(function (ok) {
                      img.onload = img.onerror = ok;
                      img.src = u;
                    });
                  case 6:
                    if (url) URL.revokeObjectURL(url);
                    url = u;
                    if (!(id !== run)) {
                      _context.n = 7;
                      break;
                    }
                    return _context.a(2, {
                      v: void 0
                    });
                  case 7:
                    lastPic = Date.now();
                    v.classList.add('live');
                    v.classList.toggle('slow', lag > 700);
                    _context.n = 9;
                    break;
                  case 8:
                    _context.n = 9;
                    return sleep(20);
                  case 9:
                    _context.n = 11;
                    break;
                  case 10:
                    _context.p = 10;
                    _t = _context.v;
                    _context.n = 11;
                    return sleep(300);
                  case 11:
                    return _context.a(2);
                }
              }, _loop, null, [[2, 10]]);
            });
          case 1:
            if (!(open && id === run)) {
              _context2.n = 5;
              break;
            }
            return _context2.d(_regeneratorValues(_loop()), 2);
          case 2:
            _ret = _context2.v;
            if (!(_ret === 0)) {
              _context2.n = 3;
              break;
            }
            return _context2.a(3, 1);
          case 3:
            if (!_ret) {
              _context2.n = 4;
              break;
            }
            return _context2.a(2, _ret.v);
          case 4:
            _context2.n = 1;
            break;
          case 5:
            return _context2.a(2);
        }
      }, _callee);
    }));
    return _pump.apply(this, arguments);
  } // a frozen picture is dangerous: hide it as soon as nothing new arrives
  setInterval(function () {
    if (!open) return;
    if (NAT) {
      if (PAUSED || document.hidden) {
        lost();
        return;
      }
      info = JSON.parse(DarbCam.live());
      if (info[0]) lastPic = Date.now();
      v.classList.toggle('live', !!info[0]);
      v.classList.toggle('slow', info[1] > 500);
      recDraw();
    } else if (Date.now() - lastPic > 1000) lost();
    message();
  }, 250);
  function show() {
    if (open) return;
    var s = st();
    if (s && !s.on) DarbCam.enable(true);
    open = true;
    lastPic = 0;
    lost();
    look();
    v.classList.add('on');
    message();
    if (NAT) {
      document.documentElement.classList.add('rcv');
      DarbCam.view(true);
      look();
    } else pump(++run);
    lens = 0;
    lensAt = 0;
    wasRec = false;
    look();
    lensDraw();
    recDraw();
    setFlash(false);
    window.CAMON = true;
    if (s && !S.rc.hintDone && !s.phone) setup();
  }
  function hide() {
    if (open) {
      if (NEW && info[6] >= 0) toast('انحفظ التسجيل');
      info[6] = -1;
      setFlash(false);
      if (NAT) {
        DarbCam.view(false);
        document.documentElement.classList.remove('rcv');
      }
    }
    open = false;
    window.CAMON = false;
    run++;
    v.classList.remove('on');
    lost();
  }

  /* ---------- which camera, recording ---------- */
  var NEW = NAT && typeof DarbCam.record === 'function';
  var lensDraw = function lensDraw() {
    return [0, 1, 2].forEach(function (i) {
      return $('#rcL' + i).classList.toggle('on', i === lens);
    });
  };
  function setLens(l) {
    var k = info[7];
    if (l === lens) return;
    if (l && info[0] && k < 0) {
      toast('ثبّت كاميرا ممشاك الجديدة على الجوال أول');
      return;
    }
    if (l && info[0] && !(k & 4)) {
      toast('هالجوال ما فيه كاميرا أمامية');
      return;
    }
    if (l === 2 && info[0] && !(k & 8)) {
      toast('هالجوال ما يقدر يشغّل الثنتين مع بعض');
      return;
    }
    lens = l;
    lensAt = Date.now();
    setFlash(false);
    DarbCam.lens(l);
    lensDraw();
    look();
  }
  function recDraw() {
    if (!NEW) return;
    var a = info[6],
      on = a >= 0,
      s = Math.max(0, Math.floor(a / 1000)),
      k = info[7];
    $('#rcRec').classList.toggle('on', on);
    $('#rcRec span').textContent = on ? 'إيقاف ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'تسجيل';
    if (wasRec && !on) toast(JSON.parse(DarbCam.recs()).err === 'full' ? 'المساحة خلصت، التسجيل وقف وانحفظ' : 'التسجيل وقف وانحفظ');
    wasRec = on;
    // the phone tried both cameras and could not: say so and go back to the rear one
    if (lens === 2 && k >= 0 && !(k & 8) && Date.now() - lensAt > 1500) {
      lens = 0;
      DarbCam.lens(0);
      lensDraw();
      look();
      toast('هالجوال ما يقدر يشغّل الثنتين مع بعض');
    }
  }
  function rec() {
    if (info[6] >= 0) {
      DarbCam.recordStop();
      info[6] = -1;
      wasRec = false;
      recDraw();
      toast('انحفظ التسجيل');
      return;
    }
    if (!info[0]) {
      toast('انتظر الصورة تطلع أول');
      return;
    }
    var r = DarbCam.record();
    if (!/^\d+$/.test(r)) {
      toast(r === 'full' ? 'ما فيه مساحة كافية على الجهاز' : 'التسجيل ما رضى يبدأ (' + r + ')');
      return;
    }
    info[6] = 0;
    recDraw();
    var p = Math.round(r / 1000);
    toast(p > 0 ? 'يسجّل، ومعه آخر ' + (p === 1 ? 'ثانية' : p === 2 ? 'ثانيتين' : p + (p < 11 ? ' ثواني' : ' ثانية')) : 'يسجّل');
  }
  var libKey = '',
    sure = '';
  function libDraw() {
    if (!lib.classList.contains('on')) return;
    var r = JSON.parse(DarbCam.recs()),
      k = JSON.stringify(r) + sure + open;
    if (k === libKey) return;
    libKey = k;
    $('#rcLibS').textContent = (r.wait ? open ? r.wait + ' تسجيل بيجهز بعد ما تسكّر الكاميرا. ' : r.now >= 0 ? 'يجهّز الفيديو… ' + r.now + '%. ' : r.wait + ' تسجيل للحين ما جهز. ' : '') + (r.err && r.err !== 'full' ? '(' + r.err + ') ' : '') + (r.done.length ? '' : r.wait ? '' : 'ما فيه تسجيلات للحين.');
    var L = $('#rcLibL');
    L.innerHTML = '';
    r.done.forEach(function (f) {
      var m = /(\d+)-(\d+)-(\d+)_(\d+)-(\d+)/.exec(f[0]) || [],
        e = document.createElement('div');
      e.className = 'li';
      e.innerHTML = '<div><span></span><small></small></div><button class="btn sm ac">شغّل</button><button class="btn sm"></button>';
      e.querySelector('span').textContent = +m[3] + '/' + +m[2] + '/' + m[1] + ' · ' + (+m[4] % 12 || 12) + ':' + m[5] + (+m[4] < 12 ? ' ص' : ' م');
      e.querySelector('small').textContent = Math.max(1, Math.round(f[1] / 1e6)) + ' ميجا';
      var b = e.querySelectorAll('button');
      b[0].onclick = function () {
        if (open && info[6] >= 0) {
          toast('وقّف التسجيل أول');
          return;
        }
        DarbCam.play(f[0]);
      };
      b[1].textContent = sure === f[0] ? 'متأكد؟ امسح' : 'امسح';
      b[1].onclick = function () {
        if (sure !== f[0]) sure = f[0];else {
          sure = '';
          toast(DarbCam.erase(f[0]) ? 'انمسح' : 'ما قدر يمسحه');
        }
        libDraw();
      };
      L.appendChild(e);
    });
  }
  setInterval(function () {
    if (NEW) libDraw();
  }, 1000);
  if (!NEW) v.querySelector('.rcf').style.display = 'none';

  /* ---------- connection screen ---------- */
  var qkey = '';
  function qr(el, text) {
    if (!text) {
      el.innerHTML = '';
      return;
    }
    var q = qrcode(0, 'M');
    q.addData(text);
    q.make();
    el.innerHTML = q.createSvgTag({
      cellSize: 4,
      margin: 0,
      scalable: true
    });
  }
  var esc = function esc(t) {
    return t.replace(/([\\;,:"])/g, '\\$1');
  };
  var NET = {
    ok: ['الشبكة جاهزة، ننتظر الجوال'],
    starting: ['يجهّز الشبكة…'],
    wifi_off: ['شغّل الواي فاي على الجهاز (مو لازم يكون فيه نت)', 'شغّل الواي فاي', function () {
      return DarbCam.openSettings('wifi');
    }],
    loc_off: ['أندرويد يحتاج الموقع (GPS) شغّال عشان يسوي الشبكة', 'شغّل الموقع', function () {
      return DarbCam.openSettings('loc');
    }],
    perm: ['التطبيق يحتاج إذن عشان يسوي الشبكة', 'اسمح', function () {
      return DarbCam.askPerm();
    }],
    fail: ['الجهاز ما قدر يسوي الشبكة من نفسه. شغّل «نقطة اتصال» من الجهاز ووصّل الجوال عليها', 'نقطة الاتصال', function () {
      return DarbCam.openSettings('hotspot');
    }],
    unsupported: ['الجهاز ما يدعم الشبكة التلقائية. شغّل «نقطة اتصال» من الجهاز ووصّل الجوال عليها', 'نقطة الاتصال', function () {
      return DarbCam.openSettings('hotspot');
    }]
  };
  function drawSetup() {
    if (!o.classList.contains('on')) return;
    var s = st();
    if (!s) {
      $('#rcSt').textContent = 'الربط يشتغل من التطبيق على الجهاز بس';
      return;
    }
    var n = NET[s.net] || NET.starting,
      f = $('#rcFix');
    if (s.phone && !S.rc.hintDone) {
      S.rc.hintDone = true;
      save();
    }
    $('#rcDot').className = 'dot ' + (s.phone ? 'ok' : s.net === 'ok' || s.net === 'starting' ? 'warn' : 'bad');
    $('#rcSt').textContent = s.phone ? 'الجوال متصل ✓' + (NAT && open && info[0] ? ' · ' + info[2] + ' صورة/ث · تأخير ' + info[1] + ' · أطول وقفة ' + (info[4] || 0) + ' · مقاس ' + (info[5] || 0) : ' سكّر هالشاشة وشوف الصورة') : n[0] + (s.err && s.net !== 'perm' ? ' (' + s.err + ')' : '');
    f.hidden = s.phone || !n[1];
    f.textContent = n[1] || '';
    f.onclick = n[2] || null;
    var auto = s.net === 'ok',
      link = 'https://' + (s.ips[0] || s.host) + ':' + s.port,
      key = [auto, s.ssid, s.pass, link, s.ips].join('|');
    if (key === qkey) return;
    qkey = key;
    qr($('#rcQ1'), auto ? 'WIFI:T:WPA;S:' + esc(s.ssid) + ';P:' + esc(s.pass) + ';;' : '');
    $('#rcNet').innerHTML = auto ? 'الشبكة <b class="v"></b>كلمة السر <b class="v"></b>' : 'وصّل الجوال على نقطة اتصال الجهاز';
    if (auto) {
      var b = $('#rcNet').querySelectorAll('.v');
      b[0].textContent = s.ssid;
      b[1].textContent = s.pass;
    }
    qr($('#rcQ2'), link);
    $('#rcUrl').innerHTML = '<b class="v"></b>' + (s.ips.length ? 'لو ما فتحت جرّب:<b class="v"></b>' : '');
    var u = $('#rcUrl').querySelectorAll('.v');
    u[0].textContent = link;
    if (u[1]) u[1].textContent = s.ips.slice(1).concat(s.host).map(function (i) {
      return 'https://' + i + ':' + s.port;
    }).join('  ');
  }
  function setup() {
    var s = st();
    if (s && !s.on) DarbCam.enable(true);
    qkey = '';
    o.classList.add('on');
    drawSetup();
  }
  setInterval(drawSetup, 1000);
  nav.onclick = show;
  db.onclick = function (e) {
    e.stopPropagation();
    show();
  };
  $('#rcX').onclick = hide;
  [0, 1, 2].forEach(function (i) {
    return $('#rcL' + i).onclick = function () {
      return setLens(i);
    };
  });
  $('#rcRec').onclick = rec;
  $('#rcLibBtn').onclick = function () {
    libKey = sure = '';
    lib.classList.add('on');
    libDraw();
  };
  $('#rcLibX').onclick = function () {
    return lib.classList.remove('on');
  };
  $('#rcSetBtn').onclick = setup;
  $('#rcSetX').onclick = function () {
    return o.classList.remove('on');
  };
  $('#rcOff').onclick = function () {
    if (HAS) DarbCam.enable(false);
    o.classList.remove('on');
    hide();
    toast('انقفلت الكاميرا الخلفية');
  };
  $('#rcFl').hidden = !NAT;
  $('#rcFl').onclick = function () {
    if (!flash && !info[3]) {
      toast(lens === 1 ? 'الفلاش يشتغل مع الكاميرا الخلفية' : 'هالجوال ما فيه فلاش');
      return;
    }
    setFlash(!flash);
  };
  [['#rcMir', 'mirror'], ['#rcRot', 'rot'], ['#rcGd', 'guides']].forEach(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      b = _ref2[0],
      k = _ref2[1];
    return $(b).onclick = function () {
      S.rc[k] = !S.rc[k];
      save();
      look();
    };
  });
  var back = window.onAndroidBack,
    home = window.onAndroidHome;
  window.onAndroidBack = function () {
    if (lib.classList.contains('on')) {
      lib.classList.remove('on');
      return true;
    }
    if (o.classList.contains('on')) {
      o.classList.remove('on');
      return true;
    }
    if (open) {
      hide();
      return true;
    }
    return back();
  };
  window.onAndroidHome = function () {
    lib.classList.remove('on');
    hide();
    home();
  };
})();