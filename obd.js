function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* The car's computer, through an OBD2 plug: live readings, fault codes in plain words, clearing them. Works without internet. */
(function () {
  "use strict";

  var J = function J(s, d) {
    try {
      return JSON.parse(s);
    } catch (e) {
      return d;
    }
  };
  var demo = false,
    tab = 'live',
    st = {},
    finding = false,
    foundSig = '',
    tileSig = '',
    seenNo = -1,
    wait = '',
    rep = null,
    confirm = 0,
    watchT = 0;
  S.obd = S.obd || {}; // {reps:[last reports], warn:{…}}
  /* module css moved into theme files */

  /* ---------- what the numbers mean ---------- */
  var b = function b(h, i) {
      return parseInt(h.substr(i * 2, 2), 16);
    },
    w = function w(h, i) {
      return b(h, i) * 256 + b(h, i + 1);
    },
    pct = function pct(h) {
      return b(h, 0) * 100 / 255;
    },
    trim = function trim(h) {
      return b(h, 0) / 1.28 - 100;
    },
    tmp = function tmp(h) {
      return b(h, 0) - 40;
    };
  var P = {
    // number: [name, unit, formula, digits]
    '0C': ['دورات المكينة', 'RPM', function (h) {
      return w(h, 0) / 4;
    }, 0],
    '0D': ['السرعة', 'كم/س', function (h) {
      return b(h, 0);
    }, 0],
    '05': ['حرارة المكينة', '°C', tmp, 0],
    '04': ['الحمل على المكينة', '%', pct, 0],
    '11': ['فتحة بوابة الهوا', '%', pct, 0],
    '2F': ['مستوى البنزين', '%', pct, 0],
    '5E': ['صرف البنزين', 'لتر/ساعة', function (h) {
      return w(h, 0) / 20;
    }, 1],
    '5C': ['حرارة زيت المكينة', '°C', tmp, 0],
    '0F': ['حرارة الهوا الداخل', '°C', tmp, 0],
    '46': ['حرارة الجو', '°C', tmp, 0],
    '42': ['كهرباء الكمبيوتر', 'V', function (h) {
      return w(h, 0) / 1000;
    }, 1],
    '06': ['تعديل البنزين السريع (جهة 1)', '%', trim, 1],
    '07': ['تعديل البنزين الطويل (جهة 1)', '%', trim, 1],
    '08': ['تعديل البنزين السريع (جهة 2)', '%', trim, 1],
    '09': ['تعديل البنزين الطويل (جهة 2)', '%', trim, 1],
    '10': ['كمية الهوا (MAF)', 'جم/ث', function (h) {
      return w(h, 0) / 100;
    }, 1],
    '0B': ['ضغط الثلاجة (MAP)', 'kPa', function (h) {
      return b(h, 0);
    }, 0],
    '33': ['ضغط الجو', 'kPa', function (h) {
      return b(h, 0);
    }, 0],
    '0A': ['ضغط البنزين', 'kPa', function (h) {
      return b(h, 0) * 3;
    }, 0],
    '23': ['ضغط مسطرة البنزين', 'bar', function (h) {
      return w(h, 0) / 10;
    }, 0],
    '59': ['ضغط مسطرة البنزين', 'bar', function (h) {
      return w(h, 0) / 10;
    }, 0],
    '0E': ['توقيت الاحتراق', '°', function (h) {
      return b(h, 0) / 2 - 64;
    }, 1],
    '43': ['الحمل الفعلي', '%', function (h) {
      return w(h, 0) * 100 / 255;
    }, 0],
    '49': ['دعسة البنزين', '%', pct, 0],
    '45': ['بوابة الهوا (نسبي)', '%', pct, 0],
    '3C': ['حرارة دبة التلوث (جهة 1)', '°C', function (h) {
      return w(h, 0) / 10 - 40;
    }, 0],
    '3D': ['حرارة دبة التلوث (جهة 2)', '°C', function (h) {
      return w(h, 0) / 10 - 40;
    }, 0],
    '14': ['حساس الأكسجين 1', 'V', function (h) {
      return b(h, 0) / 200;
    }, 2],
    '15': ['حساس الأكسجين 2', 'V', function (h) {
      return b(h, 0) / 200;
    }, 2],
    '44': ['نسبة الخليط المطلوبة (λ)', '', function (h) {
      return w(h, 0) * 2 / 65536;
    }, 2],
    '2C': ['أمر بلف EGR', '%', pct, 0],
    '2E': ['سحب بخار البنزين', '%', pct, 0],
    '1F': ['من أول ما اشتغلت', 'دقيقة', function (h) {
      return w(h, 0) / 60;
    }, 0],
    '21': ['مشيت ولمبة المكينة شغّالة', 'كم', function (h) {
      return w(h, 0);
    }, 0],
    '31': ['مشيت من آخر مسح أعطال', 'كم', function (h) {
      return w(h, 0);
    }, 0],
    '30': ['مرات التسخين من آخر مسح', 'مرة', function (h) {
      return b(h, 0);
    }, 0],
    '4E': ['من آخر مسح أعطال', 'ساعة', function (h) {
      return w(h, 0) / 60;
    }, 0]
  };
  var ORDER = ['04', '11', '2F', '5E', '10', '5C', '0F', '46', '42', '06', '07', '08', '09', '0B', '0A', '23', '59', '0E', '43', '49', '45', '3C', '3D', '14', '15', '44', '2C', '2E', '33', '1F', '31', '21', '30', '4E'];
  var val = function val(k, v) {
    var h = (v || st.vals || {})[k];
    if (h == null || !P[k]) return null;
    var n = P[k][2](h);
    return isFinite(n) ? n : null;
  };
  var LTR = function LTR(s) {
    return "\u2066" + s + "\u2069";
  }; // keeps the minus on the right side of the number
  var fx = function fx(n, d) {
    return n == null ? '—' : (Math.abs(n) < .05 ? 0 : n).toFixed(d);
  };
  function litres(v) {
    var n = val('5E', v);
    if (n != null) return n;
    var type = (v || st.vals || {})['51'];
    if (type ? ['01', '09'].indexOf(type) < 0 : !v && (st.have || []).indexOf('51') >= 0) return null;
    var m = (v || st.vals || {})['01'];
    if (!m || b(m, 1) & 8) return null;
    n = val('10', v);
    return n == null ? null : n * 3600 / (14.7 * 745);
  } // from the air, right for petrol engines only

  /* ---------- pretend plug, for looking around before buying one ---------- */
  var FAKE = function () {
    var t0 = 0,
      job = '',
      jt = 0,
      no = 0,
      res = '',
      clr = false;
    var H = function H(n) {
        return Math.max(0, Math.round(n)).toString(16).toUpperCase();
      },
      B = function B(n) {
        return H(Math.min(255, n)).padStart(2, '0');
      },
      W = function W(n) {
        return H(Math.min(65535, n)).padStart(4, '0');
      };
    var V = function V() {
      var t = (Date.now() - t0) / 1000,
        k = Math.max(0, Math.sin(t / 9)) * 85,
        r = k ? 1300 + k * 14 + Math.sin(t * 2) * 60 : 760 + Math.sin(t * 3) * 12;
      return {
        '0C': W(r * 4),
        '0D': B(k),
        '05': B(130 + Math.sin(t / 40) * 4),
        '04': B(60 + k),
        '11': B(35 + k),
        '2F': B(140),
        '10': W((3 + k / 4) * 100),
        '0F': B(78),
        '06': B(131),
        '07': B(150),
        '0B': B(35 + k / 2),
        '0E': B(150),
        '42': W(14100),
        '46': B(74),
        '01': clr ? '00076500' : '81076500',
        '31': W(clr ? 0 : 420),
        '1F': W(t),
        '51': '01'
      };
    };
    var rp = function rp() {
      return JSON.stringify({
        at: Date.now(),
        stored: clr ? [] : ['P0171'],
        pending: clr ? [] : ['P0420'],
        perm: [],
        frozen: clr ? {} : {
          '02': '0171',
          '05': '7D',
          '0C': '0C80',
          '0D': '00',
          '04': '48'
        },
        vals: V(),
        volt: 14.1,
        vin: '',
        proto: 6
      });
    };
    return {
      start: function start() {
        t0 = Date.now();
        clr = false;
      },
      find: function find() {
        return '';
      },
      found: function found() {
        return '{"busy":false,"list":[]}';
      },
      connect: function connect() {},
      again: function again() {},
      off: function off() {},
      forget: function forget() {},
      bluetooth: function bluetooth() {},
      focus: function focus() {},
      scan: function scan() {
        job = 's';
        jt = Date.now();
        return true;
      },
      clear: function clear() {
        job = 'c';
        jt = Date.now();
        return true;
      },
      result: function result() {
        return res;
      },
      state: function state() {
        var p = -1;
        if (job) {
          p = Math.min(99, (Date.now() - jt) / 30);
          if (p >= 99) {
            if (job === 'c') clr = true;
            res = rp();
            no++;
            job = '';
            p = -1;
          }
        }
        var v = V();
        return JSON.stringify({
          st: 'on',
          err: '',
          name: 'تجربة',
          kind: '',
          volt: 14.1,
          vals: v,
          have: Object.keys(v),
          pct: p,
          no: no
        });
      }
    };
  }();
  var REAL = window.DarbObd,
    O = function O() {
      return demo ? FAKE : REAL;
    };

  /* ---------- the page ---------- */
  var nav = document.createElement('button');
  nav.className = 'nav';
  nav.dataset.go = 'obd';
  nav.innerHTML = '<svg class="i" viewBox="0 0 24 24"><path d="M3 12h4l2-5 4 11 3-8 1 2h4"/></svg>الفحص';
  $('.nav[data-go="car"]').after(nav);
  var sec = document.createElement('section');
  sec.className = 'screen';
  sec.id = 'obd';
  sec.innerHTML = '<div class="card ob1"><div class="tabs" id="obTabs"><button data-ob="live">القراءات</button><button data-ob="scan">فحص الأعطال</button><button data-ob="plug">القطعة</button></div><div class="who"></div></div><div id="obBody"></div>';
  $('#car').after(sec);
  var body = $('#obBody'),
    who = sec.querySelector('.who');
  var pill = document.createElement('div');
  pill.className = 'pill';
  pill.id = 'obPill';
  pill.hidden = true;
  pill.innerHTML = '<i class="dot"></i><span></span>';
  $('#netPill').before(pill);
  pill.onclick = function () {
    return go('obd');
  };
  var on = function on() {
      return st.st === 'on';
    },
    known = function known() {
      return demo || !!st.name;
    };
  var WHAT = {
    off: 'مو متصلة',
    connect: 'يتصل بالقطعة…',
    hello: 'يتعرّف على القطعة…',
    search: 'يكلّم كمبيوتر السيارة…',
    on: 'متصلة ✓',
    nocar: 'القطعة متصلة، والسيارة ما ترد',
    sleep: 'السيارة طافية',
    wait: 'يعيد المحاولة…'
  };
  var WHY = {
    btoff: 'البلوتوث طافي، شغّله من الإعدادات.',
    perm: 'ممشاك يحتاج إذن البلوتوث.',
    far: 'ما قدرنا نتصل بالقطعة. تأكد إنها مركّبة ولمبتها شغّالة، وما فيه جوال ثاني متصل عليها.',
    lost: 'انقطع الاتصال بالقطعة.',
    silent: 'القطعة ما ترد. افصلها من السيارة ورجّعها.',
    notelm: 'هالجهاز مو قطعة OBD من نوع ELM327.',
    nowifi: 'ما لقينا القطعة على الواي فاي. ادخل على شبكتها أول (غالباً اسمها WiFi_OBDII).'
  };
  var empty = function empty(em, h, p, btn) {
    return "<div class=\"obm\"><div class=\"em\">".concat(em, "</div><h2>").concat(h, "</h2><p>").concat(p, "</p><div>").concat(btn || '', "</div></div>");
  };
  var B = function B(a, t, c) {
    return "<button class=\"btn ".concat(c || '', "\" data-oa=\"").concat(a, "\">").concat(t, "</button>");
  };
  function draw(full) {
    if (S.screen !== 'obd') return;
    if (full) {
      tileSig = '';
      body.scrollTop = 0;
    }
    $$('#obTabs button').forEach(function (x) {
      return x.classList.toggle('on', x.dataset.ob === tab);
    });
    who.innerHTML = demo ? '<b>تجربة</b>أرقام وهمية، مو سيارتك' : "<b>".concat(esc(st.name || 'ما فيه قطعة'), "</b>").concat(WHAT[st.st] || '');
    if (tab === 'plug') return plug(full);
    if (tab === 'scan') return scanPage(full);
    live();
  }
  function hold() {
    // not reading: say why, and what to do
    if (!known() && st.st !== 'connect') return empty('🔌', 'اعرف وش تقول سيارتك', 'تركّب قطعة OBD صغيرة في فيش الفحص تحت الدركسون، وممشاك يعرض لك قراءات الكمبيوتر ويشرح لك الأعطال بالعربي.', B('find', 'ابحث عن القطعة', 'ac') + B('buy', 'وش أشتري؟') + B('demo', 'تجربة بدون قطعة'));
    if (st.st === 'nocar' || st.st === 'sleep') return empty('🔑', 'شغّل السويتش أو السيارة', 'القطعة متصلة' + (st.volt ? ' · البطارية ' + st.volt.toFixed(1) + ' فولت' : '') + '، بس كمبيوتر السيارة ما يرد للحين. إذا السيارة شغّالة وما ردّت، ممكن موديلها ما يدعم OBD2 أو القطعة تقليد رديء.', '');
    if (st.st === 'off' || st.st === 'wait') return empty('📡', st.st === 'off' ? 'القطعة مو متصلة' : 'ما وصلنا للقطعة', WHY[st.err] || 'تأكد إن القطعة مركّبة في السيارة.', (st.err === 'btoff' ? B('bt', 'إعدادات البلوتوث', 'ac') : B('again', 'حاول مرة ثانية', 'ac')) + B('plug', 'غيّر القطعة'));
    return empty('⏳', WHAT[st.st] || '…', 'أول مرة ممكن تاخذ نص دقيقة. إذا طلب منك رقم اكتب 1234 أو 0000.', '');
  }
  function live() {
    if (!on()) {
      var h = hold();
      if (h !== tileSig) {
        tileSig = h;
        body.innerHTML = h;
      }
      return;
    }
    var v = st.vals || {},
      L = litres(),
      sp = val('0D'),
      have = st.have || [],
      list = ORDER.filter(function (k) {
        return have.indexOf(k) >= 0 && !(k === '59' && have.indexOf('23') >= 0);
      });
    var sig = 't' + list.join() + (L != null);
    if (sig !== tileSig) {
      tileSig = sig;
      var big = function big(k, n) {
          return "<div class=\"obt big\" data-k=\"".concat(k, "\"><span>").concat(n, "</span><b class=\"num\">\u2014</b><div class=\"br\"><u style=\"width:0\"></u></div></div>");
        },
        t = function t(k, n) {
          return "<div class=\"obt\" data-k=\"".concat(k, "\"><span>").concat(n, "</span><b class=\"num\">\u2014</b></div>");
        };
      body.innerHTML = '<div class="obg">' + big('0C', 'دورات المكينة') + big('0D', 'السرعة') + big('05', 'حرارة المكينة') + big('V', 'البطارية') + (L != null ? t('L', 'صرف البنزين الحين (تقريبي)') : '') + list.filter(function (k) {
        return k !== '5E';
      }).map(function (k) {
        return t(k, P[k][0]);
      }).join('') + '</div>';
      focus();
    }
    var put = function put(k, x, u, d, cl, f) {
      var e = body.querySelector("[data-k=\"".concat(k, "\"]"));
      if (!e) return;
      var s = LTR(fx(x, d)) + (x == null ? '' : '<i>' + u + '</i>'),
        q = e.querySelector('b');
      if (q._s !== s) {
        q._s = s;
        q.innerHTML = s;
      }
      e.classList.toggle('bad', cl === 3);
      e.classList.toggle('warn', cl === 2);
      if (f != null) {
        var _b = e.querySelector('u');
        if (_b) _b.style.width = Math.max(0, Math.min(100, f)).toFixed(0) + '%';
      }
    };
    var r = val('0C'),
      c = val('05');
    put('0C', r, 'RPM', 0, r > 6000 ? 2 : 0, r / 70);
    put('0D', sp, 'كم/س', 0, 0, sp / 2.2);
    put('05', c, '°C', 0, c >= 115 ? 3 : c >= 110 ? 2 : 0, c / 1.3);
    var vb = batt(st.volt, r);
    put('V', st.volt || null, 'V', 1, vb.s, (st.volt - 10) / 6 * 100);
    if (L != null) {
      if (sp > 8) put('L', L / sp * 100, 'لتر/100كم', 1);else put('L', L, 'لتر/ساعة', 1);
    }
    list.forEach(function (k) {
      var n = val(k);
      var cl = 0;
      if ((k === '07' || k === '09') && n != null) cl = Math.abs(n) > 25 ? 3 : Math.abs(n) > 12 ? 2 : 0;
      if (k === '5C' && n >= 130) cl = 3;
      put(k, n, P[k][1], P[k][3], cl);
    });
  }
  function focus() {
    if (!O()) return;
    O().focus(S.screen === 'obd' && tab === 'live' ? ORDER.concat('51').filter(function (k) {
      return (st.have || []).indexOf(k) >= 0;
    }).join() : '');
  }
  function batt(v, rpm) {
    if (!v) return {
      s: 0,
      t: 'ما قدرنا نقيسها'
    };
    if (rpm > 400) return v < 12.6 ? {
      s: 2,
      t: 'الشحن ضعيف، افحص الدينمو'
    } : v > 15.2 ? {
      s: 2,
      t: 'الشحن عالي، افحص منظّم الدينمو'
    } : {
      s: 0,
      t: 'الدينمو يشحن زين'
    };
    return v < 11.8 ? {
      s: 2,
      t: 'البطارية ضعيفة'
    } : v < 12.2 ? {
      s: 1,
      t: 'البطارية ناقصة شحن'
    } : {
      s: 0,
      t: 'البطارية زينة'
    };
  }

  /* ---------- fault scan ---------- */
  var SV = {
    3: 'خطير',
    2: 'افحصها قريب',
    1: 'بسيطة'
  };
  function judge(r) {
    // everything that is said about the car comes from here
    var o = {
      cards: [],
      checks: [],
      level: 0,
      unknown: r.stored == null
    };
    var seen = {};
    var add = function add(l, kind) {
      return (l || []).forEach(function (c) {
        if (seen[c]) {
          if (kind === 'perm') seen[c].perm = true;
          return;
        }
        var d = darbDtc(c),
          x = seen[c] = {
            c: c,
            d: d,
            kind: kind
          };
        o.cards.push(x);
      });
    };
    add(r.stored, 'stored');
    add(r.pending, 'pending');
    add(r.perm, 'perm');
    o.cards.sort(function (a, b) {
      return (a.kind !== 'stored') - (b.kind !== 'stored') || b.d.s - a.d.s;
    });
    o.cards.forEach(function (x) {
      o.level = Math.max(o.level, x.kind === 'stored' ? x.d.s : 1);
    });
    var v = r.vals || {},
      m = v['01'],
      rpm = val('0C', v),
      t = val('05', v);
    if (m) {
      o.mil = b(m, 0) > 127;
      o.count = b(m, 0) & 127;
      if (o.mil) o.level = Math.max(o.level, 2);
      if (o.count && !(r.stored || []).length) o.unknown = true;
      var diesel = b(m, 1) & 8,
        N = diesel ? ['دبة التلوث', 'مصفاة NOx', '', 'ضغط التيربو', '', 'حساس العادم', 'فلتر الدخان', 'EGR'] : ['دبة التلوث', 'سخّان الدبة', 'بخار البنزين', 'الهوا الإضافي', '', 'حساس الأكسجين', 'سخّان حساس الأكسجين', 'EGR'];
      var left = [],
        all = [];
      [[0, 'التنتيع'], [1, 'نظام البنزين'], [2, 'أجزاء المكينة']].forEach(function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          i = _ref2[0],
          n = _ref2[1];
        if (b(m, 1) >> i & 1) {
          all.push(n);
          if (b(m, 1) >> i + 4 & 1) left.push(n);
        }
      });
      N.forEach(function (n, i) {
        if (n && b(m, 2) >> i & 1) {
          all.push(n);
          if (b(m, 3) >> i & 1) left.push(n);
        }
      });
      if (all.length) o.checks.push([left.length ? 1 : 0, 'الفحص الذاتي للسيارة', left.length ? 'باقي ما خلص: ' + left.join('، ') + (left.length >= 3 ? ' — غالباً الأعطال انمسحت أو البطارية انفصلت قريب' : '') : 'كامل ✓']);
    }
    var vb = batt(r.volt, rpm);
    if (r.volt) {
      o.checks.push([vb.s, 'البطارية والشحن', r.volt.toFixed(1) + ' فولت · ' + vb.t]);
      if (vb.s > 1) o.level = Math.max(o.level, 2);
    }
    if (t != null) {
      var s = t >= 115 ? 3 : t >= 110 ? 2 : 0;
      o.checks.push([s, 'حرارة المكينة', Math.round(t) + '° · ' + (s === 3 ? 'عالية، وقّف وطفّ المكينة' : s ? 'مرتفعة، راقبها' : t < 70 ? 'للحين باردة' : 'طبيعية')]);
      o.level = Math.max(o.level, s);
    }
    ['07', '09'].forEach(function (k, i) {
      var n = val(k, v);
      if (n == null || k === '09' && v['08'] == null) return;
      var s = Math.abs(n) > 25 ? 2 : Math.abs(n) > 12 ? 1 : 0;
      o.checks.push([s, 'خليط البنزين (جهة ' + (i + 1) + ')', LTR((n > 0 ? '+' : '') + n.toFixed(0) + '%') + ' · ' + (!s ? 'طبيعي' : n > 0 ? 'الكمبيوتر يزيد البنزين: ممكن تهريب هوا أو ضغط بنزين ضعيف' : 'الكمبيوتر ينقّص البنزين: ممكن بنزين زايد')]);
      if (s > 1) o.level = Math.max(o.level, 2);
    });
    var k = val('31', v);
    if (k != null) o.checks.push([0, 'من آخر مسح للأعطال', Math.round(k) + ' كم' + (k < 100 ? ' — إذا تشتري السيارة، انتبه: انمسحت أعطالها قريب' : '')]);
    return o;
  }
  function report(r) {
    var o = judge(r),
      n = o.cards.length,
      s = o.level,
      when = new Date(r.at).toLocaleString(LOC, {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit'
      });
    var head = o.unknown && !n ? ['❔', 'ما قدرنا نقرا الأعطال', 'كمبيوتر السيارة ما جاوب على سؤال الأعطال. شغّل المكينة وعيد الفحص.', '2'] : s >= 3 ? ['🛑', 'لا تمشي فيها كثير', 'فيه عطل خطير. اقرا الشرح تحت.', '3'] : s === 2 ? ['⚠️', 'تحتاج فحص قريب', n ? 'لقينا ' + (n === 1 ? 'عطل واحد' : n === 2 ? 'عطلين' : n + ' أعطال') + (o.mil ? '، ولمبة المكينة شغّالة' : '') : 'ما فيه أعطال مسجّلة، بس فيه قراءة مو طبيعية تحت.', '2'] : n ? ['🟡', 'ملاحظات بسيطة', 'مو مستعجلة، بس خلّها في بالك.', '2'] : ['✅', 'ما فيه أعطال مسجّلة', 'كمبيوتر المكينة ما عنده أي عطل الحين.', '0'];
    var K = {
        stored: '',
        pending: 'ملاحظة أولية، ما تأكد',
        perm: 'ينمسح من نفسه بعد الإصلاح'
      },
      f = r.frozen || {},
      fz = f['02'] && [['0C', 'RPM'], ['0D', 'كم/س'], ['05', '°']].filter(function (x) {
        return f[x[0]];
      }).map(function (x) {
        return P[x[0]][0] + ' ' + fx(val(x[0], f), 0) + ' ' + x[1];
      }).join(' · ');
    return "<div class=\"obr s".concat(head[3], "\"><div class=\"em\">").concat(head[0], "</div><div><h3>").concat(head[1], "</h3><p>").concat(head[2], "</p><p>").concat(when, "</p></div>").concat(on() ? B('scan', 'افحص من جديد', 'ac') : '', "</div>") + o.cards.map(function (x) {
      return "<div class=\"obc\"><div class=\"hd\"><span class=\"cd\">".concat(x.c, "</span><b>").concat(esc(x.d.t), "</b>").concat(K[x.kind] ? "<span class=\"sv\">".concat(K[x.kind], "</span>") : '', "<span class=\"sv s").concat(x.d.s, "\">").concat(SV[x.d.s], "</span></div><p>").concat(esc(x.d.a), "</p>").concat(x.d.e ? "<small>".concat(esc(x.d.e), "</small>") : '', "</div>");
    }).join('') + (fz ? "<div class=\"obl\"><b>\u0648\u0642\u062A \u0645\u0627 \u0635\u0627\u0631 \u0627\u0644\u0639\u0637\u0644</b><span>".concat(fz, "</span></div>") : '') + (o.checks.length ? '<div class="obh">باقي الفحص</div>' : '') + o.checks.map(function (c) {
      return "<div class=\"obl\"><b>".concat(['✅', '🟡', '⚠️', '🛑'][c[0]], " ").concat(c[1], "</b><span>").concat(c[2], "</span></div>");
    }).join('') + (r.vin ? "<div class=\"obl\"><b>\u0631\u0642\u0645 \u0627\u0644\u0647\u064A\u0643\u0644</b><span dir=\"ltr\">".concat(esc(r.vin), "</span></div>") : '') + "<div style=\"padding:14px 0\">".concat(n && on() ? B('clear', 'امسح الأعطال') : '').concat(!demo && (S.obd.reps || []).length > 1 ? B('old', 'الفحوصات السابقة') : '', "</div><p style=\"color:var(--mt);font-size:13px;line-height:1.7;padding-bottom:10px\">\u0627\u0644\u0641\u062D\u0635 \u064A\u0642\u0631\u0627 \u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0627\u0644\u0645\u0643\u064A\u0646\u0629 \u0648\u0627\u0644\u0642\u064A\u0631 \u062D\u0633\u0628 \u0646\u0638\u0627\u0645 OBD2. \u0627\u0644\u0641\u0631\u0627\u0645\u0644 (ABS) \u0648\u0627\u0644\u0625\u064A\u0631\u0628\u0627\u0642 \u063A\u0627\u0644\u0628\u0627\u064B \u062A\u062D\u062A\u0627\u062C \u062C\u0647\u0627\u0632 \u0627\u0644\u0648\u0643\u0627\u0644\u0629.</p>");
  }
  function scanPage(full) {
    if (on() && st.pct >= 0 || wait) {
      if (!body.querySelector('.bar')) body.innerHTML = empty('🔍', wait === 'clear' ? 'يمسح الأعطال…' : 'يفحص السيارة…', '<span class="bar" style="display:block;margin:12px auto"><i></i></span>لا تفصل القطعة');
      body.querySelector('.bar i').style.width = Math.max(3, st.pct) + '%';
      tileSig = '';
      return;
    }
    var h = rep === 'list' ? '<div class="obh">الفحوصات السابقة</div>' + (S.obd.reps || []).map(function (r, i) {
      var o = judge(r);
      return "<button class=\"item\" data-rep=\"".concat(i, "\"><span class=\"ic\">").concat(o.unknown && !o.cards.length ? '❔' : ['✅', '🟡', '⚠️', '🛑'][o.level], "</span><span class=\"tx\"><b>").concat(o.cards.length ? o.cards.map(function (c) {
        return c.c;
      }).join('، ') : o.unknown ? 'ما انقرت الأعطال' : 'ما فيه أعطال', "</b><small>").concat(new Date(r.at).toLocaleString(LOC, {
        day: 'numeric',
        month: 'long',
        hour: 'numeric',
        minute: '2-digit'
      }), "</small></span></button>");
    }).join('') : rep ? report(rep) : on() ? empty('🔍', 'افحص سيارتك', 'يقرا الأعطال المسجّلة ويشرحها لك، ويشيّك على البطارية والحرارة والبنزين. ياخذ أقل من دقيقة.', B('scan', 'ابدأ الفحص', 'ac') + (!demo && (S.obd.reps || []).length ? B('old', 'الفحوصات السابقة') : '')) : null;
    var x = h === null ? hold() + (!demo && (S.obd.reps || []).length ? '<div style="text-align:center;margin-top:-60px;position:relative">' + B('old', 'الفحوصات السابقة') + '</div>' : '') : h;
    if (x !== tileSig) {
      tileSig = x;
      body.innerHTML = x;
    }
  }
  function done() {
    // the plug side has finished a scan or a clear
    var was = wait;
    wait = '';
    var r = J(O().result(), null);
    if (!r) return;
    if (r.clear) {
      toast(r.clear === 'engine' ? 'طفّ المكينة وخلّ السويتش شغّال، وبعدها امسح' : 'السيارة رفضت المسح. طفّ المكينة وخلّ السويتش شغّال وجرّب');
      return;
    }
    rep = r;
    if (!demo) {
      S.obd.reps = [r].concat(S.obd.reps || []).slice(0, 10);
      save();
    }
    var o = judge(r);
    if (was === 'clear') toast((r.stored || []).length ? 'رجع العطل على طول، يعني لازم يتصلّح' : 'انمسحت الأعطال ✓');else say(o.unknown && !o.cards.length ? 'ما قدرنا نقرا الأعطال' : o.level >= 3 ? 'انتبه، فيه عطل خطير' : o.cards.length ? 'لقينا ' + (o.cards.length === 1 ? 'عطل واحد' : o.cards.length === 2 ? 'عطلين' : o.cards.length + ' أعطال') : 'ما فيه أعطال مسجّلة');
  }

  /* ---------- the plug ---------- */
  var LIKE = /obd|elm|v-?link|vgate|icar|veepeak|konnwei|carista|scan|viecar|kw9/i;
  var BUY = "<div class=\"obh\">\u0648\u0634 \u0623\u0634\u062A\u0631\u064A\u061F</div><div class=\"obc\"><p><b>\u0627\u0637\u0644\u0628 \xABOBD2 ELM327 \u0628\u0644\u0648\u062A\u0648\u062B\xBB \u0645\u0646 \u0645\u0627\u0631\u0643\u0629 \u0645\u0639\u0631\u0648\u0641\u0629</b> \u0645\u062B\u0644 Vgate iCar \u0623\u0648 Veepeak. \u0627\u0644\u0628\u0644\u0648\u062A\u0648\u062B \u0623\u0641\u0636\u0644 \u0645\u0646 \u0627\u0644\u0648\u0627\u064A \u0641\u0627\u064A\u060C \u0644\u0623\u0646 \u0627\u0644\u0648\u0627\u064A \u0641\u0627\u064A \u064A\u0634\u063A\u0644 \u0634\u0628\u0643\u0629 \u0627\u0644\u062C\u0647\u0627\u0632.</p><p>\u0627\u0628\u0639\u062F \u0639\u0646 \u0623\u0631\u062E\u0635 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0644\u064A \u0628\u062F\u0648\u0646 \u0645\u0627\u0631\u0643\u0629: \u0643\u062B\u064A\u0631 \u0645\u0646\u0647\u0627 \u062A\u0642\u0644\u064A\u062F \u0648\u0645\u0627 \u062A\u0631\u062F \u0639\u0644\u0649 \u0643\u0644 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A.</p><p>\u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0645\u0646 2008 \u0648\u0637\u0627\u0644\u0639 \u0623\u063A\u0644\u0628\u0647\u0627 \u062A\u062F\u0639\u0645 OBD2. \u0627\u0644\u0641\u064A\u0634 \u064A\u0643\u0648\u0646 \u062A\u062D\u062A \u0627\u0644\u062F\u0631\u0643\u0633\u0648\u0646\u060C \u0644\u0647 16 \u0633\u0646.</p><p>\u0625\u0630\u0627 \u0628\u062A\u0648\u0642\u0651\u0641 \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0623\u064A\u0627\u0645\u060C \u0627\u0641\u0635\u0644 \u0627\u0644\u0642\u0637\u0639\u0629 \u0639\u0634\u0627\u0646 \u0645\u0627 \u062A\u0633\u062D\u0628 \u0645\u0646 \u0627\u0644\u0628\u0637\u0627\u0631\u064A\u0629.</p></div>";
  function plug(full) {
    var f = REAL ? J(REAL.found(), {
      list: []
    }) : {
      list: []
    };
    if (!f.busy) finding = false;
    var l = (f.list || []).slice().sort(function (a, b) {
      return LIKE.test(b.n || '') - LIKE.test(a.n || '') || (b.p ? 1 : 0) - (a.p ? 1 : 0) || (b.n ? 1 : 0) - (a.n ? 1 : 0);
    }).filter(function (x) {
      return x.n || x.p;
    });
    var h = (known() && !demo ? "<div class=\"obr s".concat(on() ? 0 : 2, "\"><div class=\"em\">\uD83D\uDD0C</div><div><h3>").concat(esc(st.name), "</h3><p>").concat(WHAT[st.st] || '').concat(st.err && !on() ? ' · ' + (WHY[st.err] || '') : '').concat(st.ver ? ' · <span dir="ltr">' + esc(st.ver) + '</span>' : '', "</p></div>").concat(st.st === 'off' ? B('again', 'اتصل', 'ac') : B('off', 'افصل')).concat(B('forget', 'انسها'), "</div>") : '') + "<div style=\"margin:4px 0 8px\">".concat(B('find', f.busy ? 'يبحث…' : 'ابحث بالبلوتوث', 'ac'), " ").concat(B('wifi', 'قطعة واي فاي'), " ").concat(demo ? B('nodemo', 'اطلع من التجربة') : B('demo', 'تجربة بدون قطعة'), "</div>") + (plug.msg ? "<div class=\"obr s2\"><div class=\"em\">\u2139\uFE0F</div><div><p>".concat(plug.msg, "</p></div>").concat(plug.bt ? B('bt', 'إعدادات البلوتوث') : '', "</div>") : '') + l.map(function (x) {
      return "<button class=\"item\" data-dev=\"".concat(esc(x.a), "\" data-kind=\"").concat(x.k, "\" data-name=\"").concat(esc(x.n || x.a), "\"><span class=\"ic\">").concat(LIKE.test(x.n || '') ? '🔌' : '📶', "</span><span class=\"tx\"><b>").concat(esc(x.n || x.a), "</b><small>").concat(LIKE.test(x.n || '') ? 'غالباً هذي القطعة' : x.p ? 'مقترن من قبل' : 'جهاز بلوتوث', "</small></span></button>");
    }).join('') + BUY;
    if (h !== tileSig) {
      tileSig = h;
      var y = body.scrollTop;
      body.innerHTML = h;
      body.scrollTop = y;
    }
  }
  function find() {
    tab = 'plug';
    plug.msg = '';
    plug.bt = false;
    if (!REAL) {
      plug.msg = 'البحث يشتغل من التطبيق على الجهاز بس.';
      draw(true);
      return;
    }
    var r = REAL.find();
    finding = !r;
    var inCar = window.DarbAuto && DarbAuto.car();
    if (r === 'perm') plug.msg = inCar ? 'افتح «ممشاك أوتو» من الجوال واسمح بالبلوتوث، وبعدها اضغط «ابحث» مرة ثانية.' : 'اسمح بالإذن اللي طلع لك، وبعدها اضغط «ابحث» مرة ثانية.';else if (r === 'btoff') {
      plug.msg = inCar ? 'شغّل بلوتوث الجوال، وبعدها اضغط «ابحث» مرة ثانية.' : 'شغّل البلوتوث، وبعدها اضغط «ابحث» مرة ثانية.';
      plug.bt = !inCar;
    } else if (r === 'nobt') plug.msg = 'هالجهاز ما فيه بلوتوث. جرّب قطعة واي فاي.';else if (r) plug.msg = 'ما قدرنا نبحث. جرّب مرة ثانية.';
    draw(true);
  }
  var setDemo = function setDemo(v) {
    demo = v;
    rep = null;
    wait = '';
    seenNo = -1;
    if (v) FAKE.start();
    warned = {};
  };
  body.addEventListener('click', function (e) {
    var q = e.target.closest('[data-oa],[data-dev],[data-rep]');
    if (!q) return;
    var d = q.dataset,
      a = d.oa;
    if (d.rep != null) {
      rep = S.obd.reps[+d.rep];
      draw(true);
    } else if (d.dev) {
      setDemo(false);
      REAL.connect(d.kind, d.dev, d.name);
      tab = 'live';
      toast('يتصل بـ ' + d.name);
      poll();
      draw(true);
    } else if (a === 'find') {
      if (!finding) {
        setDemo(false);
        find();
      }
    } else if (a === 'buy' || a === 'plug') {
      tab = 'plug';
      draw(true);
    } else if (a === 'demo') {
      setDemo(true);
      tab = 'live';
      poll();
      draw(true);
    } else if (a === 'nodemo') {
      setDemo(false);
      poll();
      draw(true);
    } else if (a === 'wifi') {
      if (!REAL) {
        toast('من التطبيق على الجهاز بس');
        return;
      }
      setDemo(false);
      REAL.connect('wifi', 'wifi', 'قطعة واي فاي');
      plug.msg = 'ادخل على شبكة القطعة من إعدادات الواي فاي (غالباً WiFi_OBDII)، وممشاك يتصل من نفسه.';
      poll();
      draw(true);
    } else if (a === 'bt') REAL.bluetooth();else if (a === 'again') {
      REAL.again();
      poll();
    } else if (a === 'off') REAL.off();else if (a === 'forget') {
      REAL.forget();
      poll();
      draw(true);
    } else if (a === 'old') {
      rep = 'list';
      draw(true);
    } else if (a === 'scan') {
      if (O().scan()) {
        wait = 'scan';
        rep = null;
        draw(true);
      } else toast('السيارة مو متصلة');
    } else if (a === 'clear') {
      if (Date.now() - confirm > 6000) {
        confirm = Date.now();
        q.textContent = 'متأكد؟ اضغط مرة ثانية';
        q.classList.add('ac');
        toast('المسح يطفّي اللمبة وما يصلّح العطل. صوّر الكود أول');
        return;
      }
      confirm = 0;
      var r = val('0C');
      if (!demo && r > 0) {
        toast('طفّ المكينة وخلّ السويتش شغّال، وبعدها امسح');
        return;
      }
      if (O().clear()) {
        wait = 'clear';
        draw(true);
      } else toast('السيارة مو متصلة');
    }
  });
  $('#obTabs').addEventListener('click', function (e) {
    var x = e.target.closest('[data-ob]');
    if (x) {
      tab = x.dataset.ob;
      if (rep === 'list') rep = null;
      draw(true);
      focus();
    }
  });

  /* ---------- always: warnings, small numbers on other screens ---------- */
  var warned = {},
    touched = Date.now(); // left open with the engine off: stop asking, the car must be able to sleep
  document.addEventListener('click', function () {
    touched = Date.now();
  }, true);
  function watch() {
    // only from the real car, never from the pretend one
    if (demo || !on()) return;
    var n = Date.now(),
      c = val('05'),
      r = val('0C'),
      m = (st.vals || {})['01'],
      once = function once(k, ms) {
        if (warned[k] && n - warned[k] < ms) return false;
        warned[k] = n;
        return true;
      };
    watch.hot = c >= 115 ? (watch.hot || 0) + 1 : 0;
    if (watch.hot >= 3 && once('hot', 120000)) alertMsg('انتبه، حرارة المكينة ' + Math.round(c) + ' درجة. وقّف في مكان آمن', '🌡️', true);
    watch.low = st.volt > 9 && st.volt < 12.2 && r > 900 ? (watch.low || 0) + 1 : 0;
    if (watch.low >= 30 && once('low', 1800000)) alertMsg('الدينمو ما يشحن البطارية زين', '🔋', true);
    if (m) {
      var mil = b(m, 0) > 127;
      if (mil && S.obd.mil === false && once('mil', 600000)) alertMsg('سجّلت السيارة عطل جديد. افتح «الفحص»', '🔧');
      if (S.obd.mil !== mil) {
        S.obd.mil = mil;
        save();
      }
    }
  }
  function poll() {
    var o = O();
    if (!o) {
      st = {
        st: 'off'
      };
      draw();
      return;
    }
    st = J(o.state((S.screen === 'obd' || driveOn) && (val('0C') > 0 || Date.now() - touched < 300000)), {
      st: 'off'
    });
    if (seenNo < 0) seenNo = st.no;else if (st.no !== seenNo) {
      seenNo = st.no;
      done();
      tileSig = '';
    } else if (wait && (!on() || st.pct < 0)) {
      if (++watchT > 4) {
        wait = '';
        watchT = 0;
        toast('ما كمل الفحص، جرّب مرة ثانية');
      }
    } else watchT = 0;
    pill.hidden = demo || !st.name || st.st === 'off';
    if (!pill.hidden) {
      pill.querySelector('.dot').className = 'dot ' + (on() ? 'ok' : st.st === 'wait' ? 'bad' : 'warn');
      var c = val('05');
      pill.querySelector('span').textContent = on() ? c != null ? Math.round(c) + '°' : 'السيارة' : 'OBD';
    }
    var D = $('#dvObd');
    if (D) {
      var x = !demo && on();
      D.hidden = !x;
      if (x) D.textContent = fx(val('0C'), 0) + ' RPM · ' + fx(val('05'), 0) + '° · ' + (st.volt ? st.volt.toFixed(1) + ' V' : '');
    }
    watch();
    draw();
  }
  var dv = document.createElement('div');
  dv.className = 'dunit num';
  dv.id = 'dvObd';
  dv.dir = 'ltr';
  dv.hidden = true;
  $('.dmid .dunit').after(dv);
  var n0 = 0;
  setInterval(function () {
    n0++;
    if (PAUSED || window.CAMON) return;
    if (S.screen === 'obd' || wait || n0 % 3 === 0) poll();
  }, 500);
  nav.addEventListener('click', function () {
    if (rep === 'list') rep = null;
    setTimeout(function () {
      poll();
      draw(true);
      focus();
    }, 30);
  });
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g && g.dataset.go !== 'obd') {
      focus();
      if (demo) setDemo(false);
    }
  });
  var back = window.onAndroidBack;
  window.onAndroidBack = function () {
    if (S.screen === 'obd' && !$('.ov.on') && !driveOn && !$('#cityOv.on') && !$('#rc.on')) {
      if (rep) {
        rep = null;
        draw(true);
        return true;
      }
      if (tab !== 'live') {
        tab = 'live';
        draw(true);
        focus();
        return true;
      }
    }
    return back();
  };
  if (S.screen === 'obd') go('obd');
  poll();
  window.darbObd = {
    judge: judge,
    report: report,
    get st() {
      return st;
    },
    poll: poll
  };
})();