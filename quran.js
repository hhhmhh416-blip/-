function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* Quran: 114 surahs by many reciters (from the internet, or downloaded for driving without it) and the Quran radio stations of the Arab countries. */
(function () {
  "use strict";

  var Q = window.DarbQ,
    N = window.DarbNet,
    J = function J(s, d) {
      try {
        return JSON.parse(s);
      } catch (e) {
        return d;
      }
    };
  var D = null,
    tab = 'rec',
    rec = null,
    st = {},
    dl = {},
    mine = new Set(),
    had = '',
    playing = null,
    dlSig = '';
  S.q = S.q || {}; // what was heard last: {r:[id,…], n, pos} or {u:url}
  /* module css moved into theme files */
  /* in a browser (no Android) the same things with <audio> */
  var aud = document.createElement('audio');
  var W = {
    kind: ''
  };
  var A = Q || {
    surah: function surah(r, b, n, ms) {
      W = {
        kind: 's',
        rec: r,
        base: b,
        num: n
      };
      aud.src = b + String(n).padStart(3, '0') + '.mp3';
      aud.play().catch(function () {});
      if (ms) aud.currentTime = ms / 1000;
    },
    radio: function radio(u) {
      W = {
        kind: 'r',
        url: u
      };
      aud.src = u;
      aud.play().catch(function () {});
    },
    toggle: function toggle() {
      aud.paused ? aud.play().catch(function () {}) : aud.pause();
    },
    seek: function seek(ms) {
      aud.currentTime = ms / 1000;
    },
    repeat: function repeat(v) {
      W.rep = v;
      aud.loop = v;
    },
    volume: function volume(v) {
      aud.volume = v;
    },
    stop: function stop() {
      aud.pause();
    },
    state: function state() {
      return JSON.stringify({
        kind: W.kind,
        rec: W.rec,
        num: W.num,
        url: W.url,
        on: !aud.paused,
        wait: false,
        pos: aud.currentTime * 1000,
        dur: (isFinite(aud.duration) ? aud.duration : 0) * 1000,
        err: ''
      });
    }
  };
  if (!Q) aud.onended = function () {
    if (W.kind === 's' && W.num < 114) A.surah(W.rec, W.base, W.num + 1, 0);
  };
  var nz = function nz(s) {
    return s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  };
  var recOf = function recOf(id) {
      return D.rec.find(function (r) {
        return String(r[0]) === String(id);
      });
    },
    stOf = function stOf(u) {
      return D.st.find(function (s) {
        return s[1] === u;
      });
    },
    rn = function rn(r) {
      return r[1] + (r[2] ? ' · ' + r[2] : '');
    };
  var mode = function mode() {
    return st.kind || (S.q.u ? 'r' : S.q.r ? 's' : '');
  };
  var ERR = {
    net: 'ما فيه إنترنت',
    play: 'ما قدرنا نشغّلها، جرّب غيرها',
    slow: 'النت بطيء، ما وصل الصوت',
    cut: 'انقطع البث'
  };
  function playSurah(r, n, pos) {
    S.q = {
      r: r[0],
      n: n
    };
    save();
    A.repeat(!!S.qRep);
    A.surah(String(r[0]), r[3], n, pos || 0);
    soon();
  }
  function playRadio(s) {
    S.q = {
      u: s[1]
    };
    save();
    A.radio(s[1]);
    soon();
  }
  function toggle() {
    if (st.kind) {
      A.toggle();
      soon();
      return;
    }
    var l = S.q;
    if (!D) return;
    if (l.u && stOf(l.u)) playRadio(stOf(l.u));else if (l.r && recOf(l.r)) playSurah(recOf(l.r), l.n || 1, l.pos);else go('quran');
  }
  function next(d) {
    if (!D) return;
    if (mode() === 'r') {
      var i = D.st.findIndex(function (s) {
        return s[1] === (st.url || S.q.u);
      });
      playRadio(D.st[(i + d + D.st.length) % D.st.length]);
    } else {
      var r = recOf(st.rec || S.q.r);
      if (!r) {
        go('quran');
        return;
      }
      playSurah(r, ((st.num || S.q.n || 1) - 1 + d + 114) % 114 + 1);
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-m]');
    if (b) b.dataset.m === 'toggle' ? toggle() : next(b.dataset.m === 'next' ? 1 : -1);
  });
  $('#mBarWrap').onclick = function (e) {
    var r = e.currentTarget.getBoundingClientRect();
    if (st.dur) {
      A.seek(Math.round((1 - (e.clientX - r.left) / r.width) * st.dur));
      soon();
    }
  }; // right to left
  $('#repBtn').onclick = function () {
    S.qRep = !S.qRep;
    save();
    A.repeat(S.qRep);
    repUI();
    toast(S.qRep ? 'يكرّر السورة' : 'يكمّل السور بالترتيب');
  };
  var repUI = function repUI() {
    $('#repBtn').style.color = S.qRep ? window.__ACCENT && window.__ACCENT[0] || '#f5a524' : '';
  };
  repUI();
  $('#hTitle').closest('.card').querySelector('.row').onclick = function () {
    return go('quran');
  };
  function titles() {
    var l = st.kind ? st : S.q.u ? {
      kind: 'r',
      url: S.q.u
    } : S.q.r ? {
      kind: 's',
      rec: S.q.r,
      num: S.q.n
    } : {};
    if (!D || !l.kind) return ['القرآن الكريم', 'اختر القارئ والسورة'];
    if (l.kind === 'r') {
      var s = stOf(l.url);
      return s ? [s[0], s[2]] : ['إذاعة', ''];
    }
    var r = recOf(l.rec);
    return ['سورة ' + D.suar[l.num - 1], r ? rn(r) : ''];
  }
  function poll() {
    if (PAUSED) return;
    st = J(A.state(), {});
    var t = titles(),
      sub = st.err ? ERR[st.err] || 'صار خطأ' : st.wait ? 'يحمّل…' : t[1],
      sig = t[0] + sub;
    if (sig !== had) {
      had = sig;
      $('#hTitle').textContent = $('#mTitle').textContent = $('#dvSong').textContent = t[0];
      $('#hArtist').textContent = $('#mArtist').textContent = sub;
      mark();
    }
    if (!!st.on !== playing) {
      playing = !!st.on;
      $$('svg.pp').forEach(function (s) {
        return s.innerHTML = playing ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>' : '<path d="M8 5v14l11-7z"/>';
      });
    }
    if (st.kind === 's') {
      if (st.num !== S.q.n || Math.abs((S.q.pos || 0) - st.pos) > 10000) {
        S.q.n = st.num;
        S.q.pos = st.pos;
        save();
      }
    }
    if (S.screen === 'quran') {
      $('#mPos').textContent = st.kind === 's' ? fmtMs(st.pos) : '';
      $('#mDur').textContent = st.kind === 's' ? fmtMs(st.dur) : st.kind === 'r' ? 'مباشر' : '';
      $('#mBar').style.width = (st.dur ? Math.min(100, st.pos / st.dur * 100) : 0) + '%';
      if (rec && tab === 'rec') dlUI();
    }
  }
  var soon = function soon() {
    setTimeout(poll, 150);
    setTimeout(poll, 600);
  };
  setInterval(poll, 1000);

  /* ---------- lists ---------- */
  function mark() {
    if (!D) return;
    $$('#qList .item').forEach(function (b) {
      var d = b.dataset;
      b.classList.toggle('on', d.u != null ? st.kind === 'r' && D.st[+d.u][1] === st.url : d.n != null ? st.kind === 's' && rec && String(rec[0]) === String(st.rec) && +d.n === st.num : st.kind === 's' && D.rec[+d.r][0] == st.rec);
    });
  }
  function render() {
    return _render.apply(this, arguments);
  }
  function _render() {
    _render = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var L, H, q, c, off, row, all, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            L = $('#qList'), H = $('#qHead');
            if (D) {
              _context.n = 6;
              break;
            }
            _context.p = 1;
            _context.n = 2;
            return fetch('quran.json');
          case 2:
            _context.n = 3;
            return _context.v.json();
          case 3:
            D = _context.v;
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            L.innerHTML = '<div class="empty">ما انفتحت القائمة</div>';
            return _context.a(2);
          case 5:
            had = '';
          case 6:
            q = nz($('#qQ').value.trim());
            H.innerHTML = '';
            $('#qQ').placeholder = tab === 'radio' ? 'ابحث عن إذاعة أو دولة…' : rec ? 'ابحث عن سورة…' : 'ابحث عن قارئ…';
            if (!(tab === 'radio')) {
              _context.n = 7;
              break;
            }
            c = '';
            L.innerHTML = (N && !N.online() ? '<div class="empty" style="padding:10px">الإذاعات تحتاج إنترنت</div>' : '') + (D.st.map(function (s, i) {
              if (q && nz(s[0] + ' ' + s[2]).indexOf(q) < 0) return '';
              var h = s[2] !== c ? "<h4>".concat(esc(s[2]), "</h4>") : '';
              c = s[2];
              return h + "<button class=\"item\" data-u=\"".concat(i, "\"><span class=\"ic\">\uD83D\uDCFB</span><span class=\"tx\"><b>").concat(esc(s[0]), "</b><small>").concat(esc(s[2]), "</small></span></button>");
            }).join('') || '<div class="empty">ما فيه نتايج</div>');
            mark();
            return _context.a(2);
          case 7:
            if (rec) {
              _context.n = 8;
              break;
            }
            off = N ? J(N.recs(), []) : [], row = function row(r, i) {
              return "<button class=\"item\" data-r=\"".concat(i, "\"><span class=\"ic\">").concat(off.indexOf(String(r[0])) >= 0 ? '⬇️' : esc(r[1].charAt(0)), "</span><span class=\"tx\"><b>").concat(esc(r[1]), "</b><small>").concat(esc(r[2] || 'حفص عن عاصم')).concat(off.indexOf(String(r[0])) >= 0 ? ' · منزّل منه' : '', "</small></span></button>");
            };
            all = D.rec.map(function (r, i) {
              return [r, i];
            }).filter(function (_ref) {
              var _ref2 = _slicedToArray(_ref, 1),
                r = _ref2[0];
              return !q || nz(r[1] + ' ' + r[2]).indexOf(q) >= 0;
            });
            if (!q) all.sort(function (a, b) {
              return (off.indexOf(String(b[0][0])) >= 0) - (off.indexOf(String(a[0][0])) >= 0) || a[1] - b[1];
            });
            L.innerHTML = all.map(function (_ref3) {
              var _ref4 = _slicedToArray(_ref3, 2),
                r = _ref4[0],
                i = _ref4[1];
              return row(r, i);
            }).join('') || '<div class="empty">ما فيه نتايج</div>';
            mark();
            return _context.a(2);
          case 8:
            mine = new Set(N ? J(N.surahs(String(rec[0])), []) : []);
            dlSig = '';
            H.innerHTML = '<div class="bk"><button class="btn sm" data-h="back">رجوع</button><b></b>' + (N ? '<button class="btn sm" data-h="all"></button>' : '') + '</div>';
            H.querySelector('b').textContent = rn(rec);
            L.innerHTML = D.suar.map(function (s, i) {
              return q && nz(s).indexOf(q) < 0 && String(i + 1) !== q ? '' : "<div class=\"item\" data-n=\"".concat(i + 1, "\"><span class=\"ic num\">").concat(i + 1, "</span><span class=\"tx\"><b>").concat(esc(s), "</b></span>").concat(N ? "<button class=\"dl\" data-d=\"".concat(i + 1, "\"></button>") : '', "</div>");
            }).join('') || '<div class="empty">ما فيه نتايج</div>';
            mark();
            dlUI();
          case 9:
            return _context.a(2);
        }
      }, _callee, null, [[1, 4]]);
    }));
    return _render.apply(this, arguments);
  }
  /* ---------- downloads of the open reciter ---------- */
  function dlUI() {
    if (!N || !rec || !D) return;
    dl = J(N.state(), {
      q: [],
      err: {}
    });
    var id = String(rec[0]),
      sig = dl.now + '|' + dl.q.length + '|' + Object.keys(dl.err).length + '|' + (dl.now.indexOf(id + '_') === 0 ? Math.floor(dl.got / (dl.total || 1) * 20) : '');
    if (sig === dlSig) return;
    dlSig = sig;
    mine = new Set(J(N.surahs(id), []));
    var w = new Set(dl.q);
    var busy = dl.now.indexOf(id + '_') === 0;
    $$('#qList .dl').forEach(function (b) {
      var n = +b.dataset.d,
        k = id + '_' + n;
      if (w.has(k)) busy = true;
      b.textContent = mine.has(n) ? '✅' : dl.now === k ? dl.total ? Math.floor(dl.got / dl.total * 100) + '٪' : '…' : w.has(k) ? '⏳' : dl.err[k] ? '⚠️' : '⬇️';
    });
    var a = $('#qHead [data-h=all]');
    if (a) a.textContent = busy ? 'إيقاف التنزيل (' + mine.size + '/114)' : mine.size === 114 ? 'حذف المصحف' : 'نزّل المصحف كامل' + (mine.size ? ' (' + mine.size + '/114)' : '');
  }
  var getList = function getList(a) {
    if (!N.online()) {
      toast('شبّك الإنترنت أول');
      return;
    }
    if (N.free() < 3e8) {
      toast('المساحة ما تكفي');
      return;
    }
    N.getSurah(String(rec[0]), rec[3], a.join(','));
    dlSig = '';
    dlUI();
  };
  $('#qHead').addEventListener('click', function (e) {
    var b = e.target.closest('[data-h]');
    if (!b) return;
    if (b.dataset.h === 'back') {
      rec = null;
      $('#qQ').value = '';
      render();
      return;
    }
    var id = String(rec[0]),
      t = b.textContent;
    if (t.indexOf('إيقاف') === 0) {
      N.cancel('');
      dlSig = '';
      setTimeout(dlUI, 400);
    } else if (t.indexOf('حذف') === 0) {
      b.textContent = 'متأكد؟ احذف';
    } else if (t.indexOf('متأكد') === 0) {
      N.dropSurah(id, 0);
      dlSig = '';
      dlUI();
    } else {
      var a = [];
      for (var i = 1; i <= 114; i++) if (!mine.has(i)) a.push(i);
      getList(a);
      toast('ينزّل سورة سورة، خلّ النت شابك');
    }
  });
  $('#qList').addEventListener('click', function (e) {
    var d = e.target.closest('[data-d]');
    if (d) {
      var n = +d.dataset.d,
        k = rec[0] + '_' + n;
      if (mine.has(n)) {
        if (d.textContent !== 'حذف؟') {
          d.textContent = 'حذف؟';
          return;
        }
        N.dropSurah(String(rec[0]), n);
        dlSig = '';
        dlUI();
      } else if (dl.now === k || dl.q.indexOf(k) >= 0) {
        N.cancel(k);
        dlSig = '';
        setTimeout(dlUI, 300);
      } else getList([n]);
      return;
    }
    var b = e.target.closest('.item');
    if (!b) return;
    var x = b.dataset;
    if (x.u != null) playRadio(D.st[+x.u]);else if (x.n != null) playSurah(rec, +x.n);else if (x.r != null) {
      rec = D.rec[+x.r];
      $('#qQ').value = '';
      $('#qList').scrollTop = 0;
      render();
    }
  });
  var qt = 0;
  $('#qQ').oninput = function () {
    clearTimeout(qt);
    qt = setTimeout(render, 200);
  };
  $$('.tabs button').forEach(function (b) {
    return b.onclick = function () {
      tab = b.dataset.tab;
      $$('.tabs button').forEach(function (x) {
        return x.classList.toggle('on', x === b);
      });
      $('#qQ').value = '';
      $('#qList').scrollTop = 0;
      render();
    };
  });
  var back = window.onAndroidBack;
  window.onAndroidBack = function () {
    if (S.screen === 'quran' && rec && tab === 'rec' && !$('.ov.on') && !driveOn && !$('#cityOv.on')) {
      rec = null;
      render();
      return true;
    }
    return back();
  };
  window.QURAN = {
    render: render,
    toggle: toggle,
    next: next,
    duck: function duck(on) {
      A.volume(on ? .2 : 1);
    },
    get state() {
      return st;
    }
  };
  fetch('quran.json').then(function (r) {
    return r.json();
  }).then(function (d) {
    D = d;
    had = '';
    poll();
    if (S.screen === 'quran') render();
  }).catch(function () {});
})();