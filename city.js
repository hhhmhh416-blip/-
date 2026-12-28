function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* Maps: country → city → download from GitHub, a map from a file, the list of maps later on.
   Used by the tablet, by Mamshak Auto on the car's screen, and by the phone's own page of Mamshak Auto (setup.html), which has no darbMap. */
(function () {
  "use strict";

  var N = window.DarbNet,
    J = function J(s, d) {
      try {
        return JSON.parse(s);
      } catch (e) {
        return d;
      }
    };
  var IN_CAR = !!(window.DarbAuto && DarbAuto.car && DarbAuto.car()),
    FULL = !!window.darbMap;
  var ix = null,
    stamp = 0,
    ttl = '',
    busy = '',
    timer = 0,
    first = false,
    step = '',
    region = '',
    cc = '',
    sug = '',
    again = 0;
  /* module css moved into theme files */
  var ov = document.createElement('div');
  ov.id = 'cityOv';
  document.body.appendChild(ov);
  var mb = function mb(n) {
    return n < 1e6 ? Math.max(1, Math.round(n / 1e3)) + ' ك.ب' : (n / 1e6).toFixed(1) + ' ميجا';
  };
  var have = function have() {
    return N ? J(N.maps(), []) : [];
  };
  var online = function online() {
    return N ? N.online() : navigator.onLine;
  };
  var nz = function nz(s) {
    return String(s || '').toLowerCase().replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^ال/, '');
  };
  var km = function km(a, b, c, d) {
    return Math.hypot((a - c) * 111.3, (b - d) * 111.3 * Math.cos(a * Math.PI / 180));
  };
  /* countries.json → what this page needs. A line that makes no sense is left out; the rest still works. */
  function read(o) {
    var r = {
      credit: o.credit || '© OpenStreetMap · Overture Maps',
      maps: {},
      cities: [],
      countries: []
    };
    o.countries.forEach(function (c) {
      if (!c || !c.id || !c.name) return;
      var k = {
        id: c.id,
        name: c.name,
        method: +c.method || 0,
        center: Array.isArray(c.center) && c.center.length === 2 ? c.center : null,
        n: 0
      };
      r.countries.push(k);
      (c.maps || []).forEach(function (m) {
        if (!m || !m.id || !m.name || !(m.size > 0) || !Array.isArray(m.box) || m.box.length !== 4) return;
        r.maps[m.id] = {
          id: m.id,
          n: m.name,
          size: m.size,
          b: m.box,
          c: k
        };
        k.n++;
      });
      var seen = {};
      (c.cities || []).forEach(function (x) {
        var m = x && r.maps[x.map];
        if (!m || m.c !== k || !x.name) return;
        seen[x.map] = 1;
        r.cities.push({
          n: x.name,
          e: x.en || '',
          r: x.region || '',
          m: m,
          x: +x.lon,
          y: +x.lat,
          k: nz(x.name) + ' ' + String(x.en || '').toLowerCase() + ' ' + nz(m.n)
        });
      });
      (c.maps || []).forEach(function (q) {
        var m = q && r.maps[q.id];
        if (m && m.c === k && !seen[m.id]) r.cities.push({
          n: m.n,
          e: q.en || '',
          r: '',
          m: m,
          x: (m.b[0] + m.b[2]) / 2,
          y: (m.b[1] + m.b[3]) / 2,
          k: nz(m.n) + ' ' + String(q.en || '').toLowerCase()
        });
      });
    });
    return r;
  }
  function index() {
    return _index.apply(this, arguments);
  }
  function _index() {
    _index = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var o;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (ix) {
              _context.n = 4;
              break;
            }
            o = N && N.list ? J(N.list(), null) : null;
            if (!(!o || !o.countries)) {
              _context.n = 3;
              break;
            }
            _context.n = 1;
            return fetch('countries.json');
          case 1:
            _context.n = 2;
            return _context.v.json();
          case 2:
            o = _context.v;
          case 3:
            ix = read(o);
            if (N && N.state) stamp = J(N.state(), {}).list || 0;
          case 4:
            return _context.a(2, ix);
        }
      }, _callee);
    }));
    return _index.apply(this, arguments);
  }
  function fresh() {
    if (!N || !N.state) return false;
    var s = J(N.state(), {}).list || 0;
    if (!s || s === stamp) return false;
    var o = J(N.list(), null);
    stamp = s;
    if (o && o.countries) ix = read(o);
    return true;
  }
  var pos = function pos() {
    return G.lat != null ? [G.lat, G.lon] : S.lastPos;
  };
  var country = function country(id) {
    return ix.countries.find(function (c) {
      return c.id === id;
    });
  };
  /* the city whose map holds this point; the smallest one when two overlap, one that is already here first */
  function at(la, lo) {
    if (!ix) return null;
    var h = have();
    var r = null;
    for (var id in ix.maps) {
      var m = ix.maps[id],
        b = m.b;
      if (lo < b[0] || lo > b[2] || la < b[1] || la > b[3]) continue;
      var o = {
        id: id,
        n: m.n,
        have: h.indexOf(id) >= 0,
        a: (b[2] - b[0]) * (b[3] - b[1])
      };
      if (!r || o.have > r.have || o.have === r.have && o.a < r.a) r = o;
    }
    return r;
  }
  var TZ = {
    Cairo: 'eg',
    Riyadh: 'sa',
    Dubai: 'ae',
    Kuwait: 'kw',
    Qatar: 'qa',
    Bahrain: 'bh',
    Muscat: 'om',
    Aden: 'ye',
    Amman: 'jo',
    Gaza: 'ps',
    Hebron: 'ps',
    Beirut: 'lb',
    Damascus: 'sy',
    Baghdad: 'iq',
    Khartoum: 'sd',
    Tripoli: 'ly',
    Tunis: 'tn',
    Algiers: 'dz',
    Casablanca: 'ma',
    El_Aaiun: 'ma',
    Nouakchott: 'mr',
    Mogadishu: 'so',
    Djibouti: 'dj',
    Comoro: 'km'
  };
  /* where are we? satellites first, the clock's time zone until they answer */
  function guess() {
    var p = pos();
    var best = null,
      d = 1e9;
    if (p) {
      ix.cities.forEach(function (c) {
        var q = km(p[0], p[1], c.y, c.x);
        if (q < d) {
          d = q;
          best = c.m.c.id;
        }
      });
      ix.countries.forEach(function (c) {
        if (c.center) {
          var q = km(p[0], p[1], c.center[0], c.center[1]);
          if (q < d) {
            d = q;
            best = c.id;
          }
        }
      });
      if (d < 600) return best;
    }
    var z = '';
    try {
      z = Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop();
    } catch (e) {}
    return TZ[z] && country(TZ[z]) ? TZ[z] : '';
  }
  function draw() {
    clearTimeout(timer);
    if (step === 'load') return load();
    if (step === 'country') return countries();
    if (!ov.querySelector('.ls')) ov.innerHTML = '<div class="hd"><h2></h2><div class="search"><input id="ctQ" placeholder="ابحث عن مدينتك…"></div><button class="btn sm" data-a="country"></button><button class="btn sm" data-a="file">أضف خريطة من ملف</button><button class="btn sm" data-a="later"></button></div><div class="nt" hidden></div><div class="bd"><div class="rg"></div><div class="ls"></div></div><div class="cr"></div>';
    ov.querySelector('h2').textContent = first ? 'اختر مدينتك' : 'خرائط المدن';
    ov.querySelector('[data-a=later]').textContent = first ? 'بعدين' : 'إغلاق';
    ov.querySelector('[data-a=file]').hidden = IN_CAR;
    ov.querySelector('.cr').textContent = ix.credit;
    ov.querySelector('[data-a=country]').textContent = '🌍 ' + (country(cc) || {
      name: 'الدولة'
    }).name;
    var R = _toConsumableArray(new Set(ix.cities.filter(function (c) {
      return c.m.c.id === cc && c.r;
    }).map(function (c) {
      return c.r;
    })));
    var rg = ov.querySelector('.rg');
    rg.hidden = R.length < 2;
    rg.innerHTML = [''].concat(_toConsumableArray(R)).map(function (r) {
      return "<button data-r=\"".concat(esc(r), "\" class=\"").concat(r === region ? 'on' : '', "\">").concat(esc(r) || 'كل المناطق', "</button>");
    }).join('');
    $('#ctQ').oninput = list;
    list();
    watch();
  }
  /* while the list is open: the internet, a newer list from GitHub, the first fix from the satellites, a map added from a file */
  var was = '';
  function watch() {
    clearTimeout(timer);
    if (!ov.classList.contains('on') || step === 'load') return;
    var st = N ? J(N.state(), {}) : {},
      f = st.file || '';
    if (f && f !== 'run') {
      N.fileSeen();
      if (f.indexOf('ok:') === 0) {
        var l = f.slice(3).split(',');
        if (first || !S.city || l.indexOf(S.city) >= 0 || !FULL) {
          use(l[0]);
          hide();
          toast('انضافت الخريطة ✓ تشتغل بدون نت');
          if (FULL) go('map');
          return;
        }
        toast('انضافت الخريطة ✓');
      } else toast(f === 'full' ? 'المساحة ما تكفي. فضّ مساحة وجرّب مرة ثانية.' : f === 'none' ? 'ما لقينا برنامج ملفات في الجهاز' : 'هالملف مو خريطة من خرائط ممشاك، أو إنه خربان');
    }
    var p = pos(),
      key = [online(), p ? p.map(function (v) {
        return v.toFixed(1);
      }).join() : '', fresh() ? stamp : '', f].join('|'),
      nt = ov.querySelector('.nt');
    if (nt) {
      var off = !online();
      nt.hidden = !(off || f === 'run' || IN_CAR);
      nt.innerHTML = f === 'run' ? '<span>نضيف الخريطة من الملف…</span>' : IN_CAR ? '<span>تنزيل الخرائط يكون من الجوال: افتح «ممشاك أوتو» على جوالك، وهنا تختار من اللي نزّلته.</span>' : off ? '<span>ما فيه إنترنت. شبّك النت عشان ننزّل خريطتك، أو أضفها من ملف.</span>' + (window.DarbCam ? '<button class="btn sm ac" data-a="wifi">افتح الواي فاي</button>' : '') : '';
    }
    if (was !== key) {
      var w = was;
      was = key;
      if (w) {
        if (step === 'country') {
          var s = sug;
          sug = guess();
          if (s !== sug || key.split('|')[2] !== w.split('|')[2]) countries(true);
        } else if (!($('#ctQ') && $('#ctQ').value) || key.split('|')[2] !== w.split('|')[2] || f !== w.split('|')[3]) list();
      }
    }
    timer = setTimeout(watch, 700);
  }
  function countries(keep) {
    sug = guess();
    var L = ix.countries.slice().sort(function (a, b) {
        return (b.id === sug) - (a.id === sug) || (b.n > 0) - (a.n > 0);
      }),
      top = keep && ov.querySelector('.cg') ? ov.querySelector('.cg').scrollTop : 0;
    ov.innerHTML = (first ? '<div class="wel"><div class="bl">' + BRAND.lockup() + '</div><div><h2>حيّاك الله! وش دولتك؟</h2><p>عليها نحسب مواقيت الصلاة ونعرض لك خرائط مدنها.</p></div></div>' : '<div class="hd"><h2>اختر الدولة</h2><button class="btn sm" data-a="list">رجوع</button></div>') + '<div class="cg">' + L.map(function (c) {
      return "<button data-c=\"".concat(esc(c.id), "\" class=\"").concat(c.id === sug ? 'sg' : '').concat(c.n ? '' : ' no', "\">").concat(esc(c.name), "<small>").concat(c.id === sug ? '📍 الأقرب لك · ' : '').concat(c.n ? c.n + ' خريطة' : 'خرائطها قريب', "</small></button>");
    }).join('') + '</div>';
    ov.querySelector('.cg').scrollTop = top;
    if (!keep) watch();
  }
  function list() {
    if (step !== 'list' || !$('#ctQ')) return;
    var q = nz($('#ctQ').value.trim()),
      h = have(),
      p = pos(),
      C = ix.cities.filter(function (c) {
        return c.m.c.id === cc;
      });
    var a = (q ? ix.cities : C).filter(function (c) {
      return (q || !region || c.r === region) && (!q || c.k.indexOf(q) >= 0);
    });
    if (q) {
      var w = function w(c) {
        return (c.k === q || c.k.indexOf(q + ' ') === 0 ? 0 : c.k.indexOf(q) === 0 ? 1 : 2) + (c.m.c.id === cc ? 0 : .5);
      };
      a = a.map(function (c, i) {
        return [c, i];
      }).sort(function (x, y) {
        return w(x[0]) - w(y[0]) || x[1] - y[1];
      }).map(function (x) {
        return x[0];
      });
    }
    var mine = [],
      near = p && !q && !region ? C.map(function (c) {
        return [km(p[0], p[1], c.y, c.x), c];
      }).sort(function (x, y) {
        return x[0] - y[0];
      })[0] : null;
    var odd = [];
    if (!q && !region) {
      h.forEach(function (id) {
        var c = ix.cities.find(function (c) {
          return c.m.id === id && c.n === ix.maps[id].n;
        }) || ix.cities.find(function (c) {
          return c.m.id === id;
        });
        if (c) mine.push(c);else odd.push(id);
      });
      if (near && near[0] < 80 && h.indexOf(near[1].m.id) < 0) mine.unshift(near[1]);
      a = mine.concat(a.filter(function (c) {
        return mine.indexOf(c) < 0;
      }));
    }
    if (IN_CAR) a = a.slice().sort(function (x, y) {
      return (h.indexOf(y.m.id) >= 0) - (h.indexOf(x.m.id) >= 0);
    });
    var row = function row(id, n, sub, size, nr) {
      var on = h.indexOf(id) >= 0,
        cur = on && S.city === id;
      return "<div class=\"item\" data-id=\"".concat(esc(id), "\" data-n=\"").concat(esc(n), "\"><span class=\"ic\">").concat(on ? '✅' : nr ? '📍' : '🏙️', "</span><span class=\"tx\"><b>").concat(esc(n), "</b><small>").concat(esc(sub)).concat(nr && !on ? ' · الأقرب لك' : '', "</small></span>").concat(on ? "<span class=\"go\">".concat(cur ? 'المفتوحة' : 'افتح', "</span><button class=\"btn sm\" data-del=\"").concat(esc(id), "\">\u062D\u0630\u0641</button>") : "<span class=\"go\">".concat(IN_CAR ? 'من الجوال' : 'نزّل · ' + mb(size), "</span>"), "</div>");
    };
    var L = ov.querySelector('.ls');
    L.innerHTML = odd.map(function (id) {
      return row(id, 'خريطة ' + id, 'مضافة من ملف', 0);
    }).join('') + a.map(function (c) {
      return row(c.m.id, c.n, [c.m.c.id === cc ? '' : c.m.c.name, c.r].filter(Boolean).join(' · ') + (c.m.n !== c.n ? ' · ضمن خريطة ' + c.m.n : ''), c.m.size, near && c === near[1]);
    }).join('') + (!C.length && !q ? "<div class=\"empty\">\u062E\u0631\u0627\u0626\u0637 ".concat(esc((country(cc) || {
      name: ''
    }).name), " \u0642\u0631\u064A\u0628 \u0625\u0646 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647.<br>\u062A\u0642\u062F\u0631 \u062A\u0633\u062A\u062E\u062F\u0645 \u0645\u0645\u0634\u0627\u0643 \u0627\u0644\u062D\u064A\u0646 \u0628\u062F\u0648\u0646 \u062E\u0631\u064A\u0637\u0629\u060C \u0648\u0645\u0648\u0627\u0642\u064A\u062A \u0627\u0644\u0635\u0644\u0627\u0629 \u0645\u0636\u0628\u0648\u0637\u0629 \u0639\u0644\u0649 \u062F\u0648\u0644\u062A\u0643.<br><br><button class=\"btn ac\" data-a=\"later\">\u062A\u0645\u0627\u0645</button></div>") : a.length || odd.length ? '' : '<div class="empty">ما لقينا مدينة بهالاسم</div>');
  }
  function get(id, name) {
    if (!N) {
      toast('التنزيل يشتغل من التطبيق على الجهاز بس');
      return;
    }
    var e = N.getMap(id);
    if (e) {
      toast(e === 'nohost' || e === 'id' ? 'التنزيل مو متاح للحين' : 'ما قدرنا نبدأ التنزيل');
      return;
    }
    busy = id;
    step = 'load';
    ttl = name;
    ov.innerHTML = '';
    draw();
  }
  function why(e, m) {
    return e === 'net' ? 'انقطع الإنترنت. أول ما يرجع نكمّل من نفس المكان.' : e === 'full' ? 'المساحة ما تكفي: تحتاج ' + mb(m.size + 6e7) + (N.free ? ' والفاضي ' + mb(N.free()) : '') + '. فضّ مساحة وجرّب مرة ثانية.' : e === 'http 404' ? 'هالخريطة مو موجودة على السيرفر للحين. جرّب بعدين.' : e === 'bad file' ? 'الملف وصل خربان، فما ركّبناه. جرّب مرة ثانية.' : 'ما قدرنا ننزّلها. تأكد من النت وجرّب مرة ثانية.';
  }
  function load() {
    var s = J(N.state(), {}),
      m = ix.maps[busy] || {
        n: ttl,
        size: 1
      },
      e = (s.err || {})[busy];
    if (!ov.querySelector('.bar')) ov.innerHTML = '<div class="mid"><div class="em">🗺️</div><h2></h2><div class="pc num"></div><div class="bar"><i></i></div><p></p><button class="btn ac" data-a="again" hidden>كمّل</button><button class="btn" data-a="stop">إلغاء</button></div>';
    ov.querySelector('h2').textContent = 'ننزّل خريطة ' + (ttl || m.n);
    var t = ov.querySelector('p');
    ov.querySelector('[data-a=again]').hidden = !e;
    if (e) {
      t.textContent = why(e, m);
      if (e === 'net' && online() && Date.now() - again > 4000) {
        again = Date.now();
        N.getMap(busy);
      }
    } else if (have().indexOf(busy) >= 0 && s.now !== busy) {
      var id = busy;
      use(id);
      hide();
      toast('خريطة ' + m.n + ' جاهزة ✓ تشتغل بدون نت');
      if (FULL) go('map');
      return;
    } else {
      var g = s.now === busy ? s.got : 0,
        f = Math.min(100, g / m.size * 100);
      ov.querySelector('.bar i').style.width = f.toFixed(1) + '%';
      ov.querySelector('.pc').textContent = Math.floor(f) + '%';
      t.textContent = f >= 100 ? 'نتأكد إن الملف سليم…' : s.now === busy ? mb(g) + ' من ' + mb(m.size) : 'ننتظر دورها…';
    }
    timer = setTimeout(draw, 400);
  }
  function use(id) {
    var m = ix && ix.maps[id];
    if (m && m.c.id !== S.country) setCountry(m.c);
    if (m) {
      var c = ix.cities.find(function (c) {
        return c.m === m;
      });
      if (c) S.home = [c.y, c.x];
    }
    if (!FULL) {
      N.choose(id);
      S.city = id;
      return;
    }
    if (S.city === id && darbMap.view.ready) {
      save();
      return;
    }
    S.city = id;
    save();
    darbMap.change();
  }
  function show(f) {
    if (N && N.refresh) N.refresh();
    index().then(function () {
      fresh();
      first = !!f;
      cc = S.country && country(S.country) ? S.country : guess() || ix.countries[0].id;
      region = '';
      was = '';
      step = busy && step === 'load' ? 'load' : f && !S.country ? 'country' : 'list';
      ov.innerHTML = '';
      ov.classList.add('on');
      draw();
    });
  }
  function hide() {
    clearTimeout(timer);
    if (step === 'load') step = 'list';
    busy = '';
    var f = first;
    first = false;
    ov.classList.remove('on');
    if (window.onCityShut) onCityShut(f);
  }
  var later = function later() {
    if (!S.country) {
      var c = country(cc);
      if (c) setCountry(c);
    }
    S.cityLater = true;
    save();
    hide();
  };
  var stop = function stop() {
    N.cancel(busy);
    busy = '';
    step = 'list';
    ov.innerHTML = '';
    was = '';
    draw();
  };
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a],[data-r],[data-del],[data-c],[data-id]');
    if (!b) return;
    var d = b.dataset;
    if (d.a === 'wifi') DarbCam.openSettings('wifi');else if (d.a === 'later') later();else if (d.a === 'country') {
      step = 'country';
      draw();
    } else if (d.a === 'list') {
      step = 'list';
      ov.innerHTML = '';
      draw();
    } else if (d.a === 'file') {
      if (N && N.pickFile) N.pickFile();else toast('هذي تشتغل من التطبيق على الجهاز بس');
    } else if (d.a === 'stop') stop();else if (d.a === 'again') {
      again = Date.now();
      get(busy, ttl);
    } else if (d.c) {
      cc = d.c;
      region = '';
      if (first) {
        var c = country(cc);
        if (c) setCountry(c);
      }
      step = 'list';
      ov.innerHTML = '';
      draw();
    } else if (d.r != null) {
      region = d.r;
      draw();
    } else if (d.del) {
      if (b.textContent !== 'متأكد؟') {
        b.textContent = 'متأكد؟';
        return;
      }
      N.dropMap(d.del);
      if (S.city === d.del) {
        S.city = have()[0] || null;
        save();
        if (FULL) darbMap.change();
      }
      list();
    } else if (d.id) {
      if (have().indexOf(d.id) >= 0) {
        use(d.id);
        hide();
        if (FULL) go('map');
      } else if (IN_CAR) toast('نزّلها من جوالك: افتح «ممشاك أوتو» على الجوال');else if (!online()) toast('شبّك الإنترنت أول');else get(d.id, d.n);
    }
  });
  var back = window.onAndroidBack;
  window.onAndroidBack = function () {
    if (!ov.classList.contains('on')) return back ? back() : false;
    if (step === 'load') stop();else if (step === 'country' && !first) {
      step = 'list';
      ov.innerHTML = '';
      draw();
    } else later();
    return true;
  };
  var home = window.onAndroidHome;
  window.onAndroidHome = function () {
    if (ov.classList.contains('on') && step !== 'load') hide();
    if (home) home();
  };
  window.darbCity = {
    show: show,
    use: use,
    at: at,
    countries: function countries() {
      return ix ? ix.countries : [];
    },
    pick: function pick(id) {
      var c = ix && country(id);
      if (c) setCountry(c);
    }
  };
  if (FULL) {
    $('#cityBtn').onclick = function () {
      return show();
    };
    index().then(function () {
      var h = have();
      if (S.city && N && h.indexOf(S.city) < 0) {
        S.city = h[0] || null;
        save();
        darbMap.change();
      }
      if (!S.country && S.city && ix.maps[S.city]) setCountry(ix.maps[S.city].c); // came from an older version
      if (!S.city && N && !S.cityLater) show(true);else {
        if (N && N.refresh) N.refresh();
        if (window.onCityShut) onCityShut(false);
      }
    });
    if (N && N.chosen) setInterval(function () {
      if (PAUSED) return;
      var id = N.chosen();
      if (id && have().indexOf(id) >= 0) {
        fresh();
        if (id !== S.city) use(id);
        if (ov.classList.contains('on')) {
          hide();
          if (FULL) go('map');
        }
      }
    }, 3000);
  }
})();