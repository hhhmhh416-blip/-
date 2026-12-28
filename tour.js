function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* A quick look at the buttons, the first time; opened again from the settings. */
(function () {
  "use strict";

  /* module css moved into theme files */
  var T0 = [['.nav[data-go=home]', 'الرئيسية', 'السرعة والساعة والصلاة الجاية والقرآن، كلها قدامك.'], ['.nav[data-go=map]', 'الخريطة', 'ابحث عن أي مكان ويوصّلك له، بدون نت. ومنها تنزّل خرائط مدن ثانية من «المدن».'], ['.nav[data-go=quran]', 'القرآن', 'اختر القارئ والسورة، أو إذاعات القرآن. وتقدر تنزّل السور وتسمعها بدون نت.'], ['.nav[data-go=pray]', 'الصلاة', 'مواقيت اليوم لمدينتك واتجاه القبلة.'], ['.nav[data-go=car]', 'سيارتي', 'احفظ مكان الموقف، وسجّل مواعيد الصيانة ونذكّرك فيها.'], ['.nav[data-go=obd]', 'الفحص', 'مع قطعة OBD بلوتوث: يقرا لك أعطال السيارة ويشرحها.'], ['#driveBtn', 'وضع السواقة', 'شاشة واضحة وإنت تسوق: السرعة والصلاة والقرآن بس.'], ['#rcBtn', 'الكاميرا الخلفية', 'جوالك القديم يصير كاميرا ورا، بدون نت.'], ['#dock', 'تطبيقاتك', 'اللي تستخدمه أكثر، بضغطة وحدة.'], ['.nav[data-go=set]', 'الإعدادات', 'الألوان والخلفية والسطوع، وهالشرح تلقاه هنا متى ما بغيته.']];
  var el = document.createElement('div');
  el.id = 'tour';
  el.innerHTML = '<div class="ho"></div><div class="bx"><b></b><p></p><div class="r"><span class="num"></span><button class="btn sm" data-t="end">تخطّي</button><button class="btn sm ac" data-t="next"></button></div></div>';
  document.body.appendChild(el);
  var L = [],
    i = 0;
  var shown = function shown(e) {
    if (!e) return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  function draw() {
    var _L$i = _slicedToArray(L[i], 3),
      q = _L$i[0],
      t = _L$i[1],
      p = _L$i[2],
      e = $(q);
    if (!shown(e)) return next();
    if (e.scrollIntoView && e.closest('.rail')) e.scrollIntoView({
      block: 'nearest'
    });
    var r = e.getBoundingClientRect(),
      h = el.querySelector('.ho').style,
      b = el.querySelector('.bx'),
      m = 5;
    h.left = r.left - m + 'px';
    h.top = r.top - m + 'px';
    h.width = r.width + 2 * m + 'px';
    h.height = r.height + 2 * m + 'px';
    b.querySelector('b').textContent = t;
    b.querySelector('p').textContent = p;
    b.querySelector('span').textContent = i + 1 + ' / ' + L.length;
    el.querySelector('[data-t=next]').textContent = i === L.length - 1 ? 'تمام' : 'التالي';
    var w = b.offsetWidth,
      H = b.offsetHeight,
      wide = r.width > innerWidth / 2;
    var x = wide ? (innerWidth - w) / 2 : r.left - w - 22,
      y = wide ? r.top - H - 18 : r.top + r.height / 2 - H / 2;
    if (x < 10) x = Math.min(r.right + 22, innerWidth - w - 10);
    b.style.left = Math.max(10, x) + 'px';
    b.style.top = Math.max(10, Math.min(innerHeight - H - 10, y)) + 'px';
  }
  function next() {
    if (++i >= L.length) return end();
    draw();
  }
  function end() {
    el.classList.remove('on');
    S.tour = true;
    save();
  }
  function start() {
    go('home');
    if (driveOn) setDrive(false);
    L = T0.filter(function (s) {
      return shown($(s[0]));
    });
    i = 0;
    if (!L.length) return;
    el.classList.add('on');
    draw();
    setTimeout(function () {
      if (el.classList.contains('on')) draw();
    }, 350);
  }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]');
    if (b && b.dataset.t === 'end') end();else if (b || !e.target.closest('.bx')) next();
  });
  addEventListener('resize', function () {
    if (el.classList.contains('on')) setTimeout(draw, 250);
  });
  var back = window.onAndroidBack;
  window.onAndroidBack = function () {
    if (el.classList.contains('on')) {
      end();
      return true;
    }
    return back();
  };
  $('#tourBtn').onclick = start;
  window.TOUR = {
    start: start,
    on: function on() {
      return el.classList.contains('on');
    }
  };
  var maybe = function maybe() {
    if (window.DarbAuto && DarbAuto.car()) return; // never over the screen of a car that may be moving
    if (!S.tour && !$('#cityOv.on') && !TOUR.on() && !driveOn && !window.CAMON) setTimeout(function () {
      if (!S.tour && !$('#cityOv.on') && !TOUR.on()) start();
    }, 900);
  };
  window.onCityShut = maybe;
  setTimeout(maybe, 2500);
})();