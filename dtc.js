function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
/* What the car's fault codes mean, by the standard numbering (SAE J2012). darbDtc('P0301') → {t: title, e: English for the mechanic, s: 3 stop / 2 garage soon / 1 minor, a: what to do, own: true when only the maker knows it} */
var darbDtc = function () {
  "use strict";

  var T = {},
    put = function put(c, t, e, s, a) {
      T[c] = [t, e, s, a];
    },
    h = function h(p, n) {
      return p + String(n).padStart(4, '0');
    };
  var A = {
    elec: 'غالباً فيش مرتخي أو سلك مقطوع أو الحساس نفسه. افحص الفيش والسلك قبل ما تشتري حساس.',
    o2: 'افحص تهريب الشكمان والفيش قبل تغيير الحساس. ممكن يزيد صرف البنزين.',
    mis: 'المكينة تنتّع. ابدأ بالبواجي والكويل، وبعدها البخاخ. إذا لمبة المكينة ترمّش خفّف سرعتك ووقّف، لأنه يخرب دبة التلوث.',
    lean: 'هوا زايد أو بنزين ناقص: دوّر تهريب هوا بعد حساس الهوا، ونظّف حساس الهوا، وافحص ضغط البنزين.',
    rich: 'بنزين زايد: افحص فلتر الهوا والبخاخات وضغط البنزين وحساس الأكسجين.',
    cat: 'ممكن دبة التلوث تعبانة، وممكن السبب حساس أكسجين أو تهريب شكمان. لا تغيّر الدبة قبل ما تتأكد.',
    evap: 'أول شي تأكد إن غطا البنزين مسكّر زين. إذا رجع الكود افحص ليات وبلف بخار البنزين.',
    hot: 'وقّف في مكان آمن وطفّ المكينة. لا تفتح غطا الرديتر وهو حار.',
    oil: 'وقّف وطفّ المكينة وشيّك على مستوى الزيت. لا تمشي إذا لمبة الزيت شغّالة.',
    gear: 'خفّف السرعة ولا تحمّل على القير. شيّك زيت القير، وودّها لورشة قيور.',
    crank: 'المكينة ممكن تطفي فجأة أو ما تشتغل. ودّها الورشة قريب.',
    vvt: 'شيّك مستوى الزيت ونظافته ودرجته، غالباً السبب زيت قديم أو بلف التوقيت.',
    volt: 'افحص البطارية والدينمو والأقطاب.',
    thr: 'ممكن السيارة تضعف وما تستجيب للدعسة. نظّف بوابة الهوا وافحص الفيش.',
    ecu: 'مشكلة في كمبيوتر السيارة أو كهربته. افحص البطارية والأرضي أول، وبعدها كهربائي متخصص.',
    net: 'جزء من كمبيوترات السيارة ما يرد. غالباً بطارية ضعيفة أو فيش أو فيوز. افحص البطارية أول.',
    fuel: 'افحص طرمبة البنزين وفلترها والفيوز والريليه.',
    fan: 'راقب الحرارة خصوصاً في الزحمة. افحص فيوز وريليه المروحة.',
    egr: 'غالباً بلف EGR موسّخ أو فيشه مرتخي. التنظيف يحلها كثير.',
    gen: 'مو مستعجلة، بس خلّ الورشة تشوفها.'
  };
  var K5 = [['عطل في دائرة', 'circuit malfunction'], ['قراءة غير منطقية من', 'range/performance'], ['إشارة منخفضة من', 'circuit low'], ['إشارة عالية من', 'circuit high'], ['إشارة متقطعة من', 'circuit intermittent']];
  var five = function five(c, ar, en, s, a) {
    return K5.forEach(function (k, i) {
      return put(h('P', c + i), k[0] + ' ' + ar, en + ' ' + k[1], s, a);
    });
  };
  var CY = function CY(n) {
    return 'السلندر ' + n;
  };
  five(100, 'حساس كمية الهوا (MAF)', 'Mass air flow sensor', 2, A.elec);
  five(105, 'حساس ضغط الثلاجة (MAP)', 'Manifold pressure sensor', 2, A.elec);
  five(110, 'حساس حرارة الهوا (IAT)', 'Intake air temperature sensor', 1, A.elec);
  five(115, 'حساس حرارة المكينة (ECT)', 'Coolant temperature sensor', 2, A.elec);
  five(120, 'حساس بوابة الهوا (TPS A)', 'Throttle/pedal position sensor A', 2, A.thr);
  five(220, 'حساس بوابة الهوا (TPS B)', 'Throttle/pedal position sensor B', 2, A.thr);
  five(225, 'حساس دعسة البنزين (C)', 'Throttle/pedal position sensor C', 2, A.thr);
  put('P0125', 'المكينة ما توصل حرارتها المطلوبة', 'Insufficient coolant temperature for closed loop', 1, 'غالباً بلف الحرارة (الثرموستات) فاتح على طول.');
  put('P0126', 'المكينة تتأخر لين تسخن', 'Insufficient coolant temperature for stable operation', 1, 'غالباً بلف الحرارة (الثرموستات).');
  put('P0128', 'بلف الحرارة (الثرموستات) ما يسكّر زين', 'Coolant thermostat below regulating temperature', 1, 'غيّر الثرموستات، وشيّك مستوى ماي الرديتر.');
  [[30, 1, 1], [36, 1, 2], [42, 1, 3], [50, 2, 1], [56, 2, 2], [62, 2, 3]].forEach(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 3),
      b = _ref2[0],
      k = _ref2[1],
      s = _ref2[2];
    var n = 'حساس الأكسجين ' + s + ' (جهة ' + k + ')',
      e = 'O2 sensor bank ' + k + ' sensor ' + s;
    [['عطل في دائرة ', 'circuit'], ['جهد منخفض من ', 'low voltage'], ['جهد عالي من ', 'high voltage'], ['استجابة بطيئة من ', 'slow response'], ['ما فيه حركة من ', 'no activity'], ['عطل في سخّان ', 'heater circuit']].forEach(function (x, i) {
      return put(h('P', 100 + b + i), x[0] + n, e + ' ' + x[1], i === 5 ? 1 : 2, A.o2);
    });
  });
  [[30, 1, 1], [36, 1, 2], [42, 1, 3], [50, 2, 1], [56, 2, 2], [62, 2, 3]].forEach(function (_ref3) {
    var _ref4 = _slicedToArray(_ref3, 3),
      b = _ref4[0],
      k = _ref4[1],
      s = _ref4[2];
    return ['عطل في دائرة', 'تيار منخفض في', 'تيار عالي في'].forEach(function (x, i) {
      return put(h('P', b + i), x + ' سخّان حساس الأكسجين ' + s + ' (جهة ' + k + ')', 'O2 sensor heater control bank ' + k + ' sensor ' + s, 1, A.o2);
    });
  });
  put('P0170', 'خلل في ضبط خليط البنزين (جهة 1)', 'Fuel trim bank 1', 2, A.lean);
  put('P0171', 'الخليط فقير: هوا زايد (جهة 1)', 'System too lean bank 1', 2, A.lean);
  put('P0172', 'الخليط غني: بنزين زايد (جهة 1)', 'System too rich bank 1', 2, A.rich);
  put('P0173', 'خلل في ضبط خليط البنزين (جهة 2)', 'Fuel trim bank 2', 2, A.lean);
  put('P0174', 'الخليط فقير: هوا زايد (جهة 2)', 'System too lean bank 2', 2, A.lean);
  put('P0175', 'الخليط غني: بنزين زايد (جهة 2)', 'System too rich bank 2', 2, A.rich);
  five(180, 'حساس حرارة البنزين A', 'Fuel temperature sensor A', 1, A.elec);
  five(185, 'حساس حرارة البنزين B', 'Fuel temperature sensor B', 1, A.elec);
  five(190, 'حساس ضغط البنزين', 'Fuel rail pressure sensor', 2, A.fuel);
  five(195, 'حساس حرارة زيت المكينة', 'Engine oil temperature sensor', 2, A.elec);
  put('P0087', 'ضغط البنزين منخفض', 'Fuel rail pressure too low', 2, A.fuel);
  put('P0088', 'ضغط البنزين عالي', 'Fuel rail pressure too high', 2, A.fuel);
  put('P0200', 'عطل في دائرة البخاخات', 'Injector circuit', 2, A.elec);
  for (var i = 1; i <= 12; i++) {
    put(h('P', 200 + i), 'عطل في دائرة بخاخ ' + CY(i), 'Injector circuit cylinder ' + i, 2, 'السلندر ممكن ما يشتغل. افحص فيش البخاخ والبخاخ نفسه.');
    put('P' + String(300 + i).padStart(4, '0'), 'تنتيع في ' + CY(i), 'Cylinder ' + i + ' misfire detected', 3, A.mis);
    put(h('P', 350 + i), 'عطل في كويل ' + CY(i), 'Ignition coil ' + 'ABCDEFGHIJKL'[i - 1] + ' primary/secondary circuit', 2, 'بدّل الكويل مع سلندر ثاني: إذا انتقل العطل معه فالكويل خربان.');
    var b = 261 + (i - 1) * 3;
    put(h('P', b), 'إشارة منخفضة في بخاخ ' + CY(i), 'Cylinder ' + i + ' injector circuit low', 2, A.elec);
    put(h('P', b + 1), 'إشارة عالية في بخاخ ' + CY(i), 'Cylinder ' + i + ' injector circuit high', 2, A.elec);
    put(h('P', b + 2), CY(i) + ' قوته مو متوازنة مع الباقي', 'Cylinder ' + i + ' contribution/balance', 2, A.mis);
  }
  put('P0217', 'حرارة المكينة عالية', 'Engine overtemperature', 3, A.hot);
  put('P0218', 'حرارة زيت القير عالية', 'Transmission overtemperature', 3, 'وقّف وخلّ القير يبرد، وشيّك زيته.');
  put('P0219', 'دورات المكينة تجاوزت الحد', 'Engine overspeed', 1, A.gen);
  put('P0230', 'عطل في كهرباء طرمبة البنزين', 'Fuel pump primary circuit', 2, A.fuel);
  put('P0231', 'إشارة منخفضة في طرمبة البنزين', 'Fuel pump secondary circuit low', 2, A.fuel);
  put('P0232', 'إشارة عالية في طرمبة البنزين', 'Fuel pump secondary circuit high', 2, A.fuel);
  put('P0233', 'إشارة متقطعة في طرمبة البنزين', 'Fuel pump secondary circuit intermittent', 2, A.fuel);
  put('P0234', 'ضغط التيربو أعلى من اللازم', 'Turbo overboost', 2, 'لا تضغط على المكينة لين تفحصها الورشة.');
  put('P0299', 'ضغط التيربو ضعيف', 'Turbo underboost', 2, 'افحص ليات التيربو من التهريب.');
  put('P0300', 'تنتيع في أكثر من سلندر', 'Random/multiple cylinder misfire', 3, A.mis);
  five(325, 'حساس الصفّاق (الدق) 1', 'Knock sensor 1', 2, A.elec);
  five(330, 'حساس الصفّاق (الدق) 2', 'Knock sensor 2', 2, A.elec);
  five(335, 'حساس الكرنك A', 'Crankshaft position sensor A', 3, A.crank);
  five(340, 'حساس الكامة (جهة 1)', 'Camshaft position sensor A bank 1', 2, A.crank);
  five(345, 'حساس الكامة (جهة 2)', 'Camshaft position sensor A bank 2', 2, A.crank);
  five(365, 'حساس الكامة B (جهة 1)', 'Camshaft position sensor B bank 1', 2, A.crank);
  five(385, 'حساس الكرنك B', 'Crankshaft position sensor B', 2, A.crank);
  five(390, 'حساس الكامة B (جهة 2)', 'Camshaft position sensor B bank 2', 2, A.crank);
  put('P0350', 'عطل في دائرة الكويلات', 'Ignition coil primary/secondary circuit', 2, A.mis);
  [['0010', 'بلف توقيت الكامة A (جهة 1): كهرباء', 'Camshaft position actuator A bank 1 circuit'], ['0011', 'توقيت الكامة A متقدم زيادة (جهة 1)', 'Camshaft A timing over-advanced bank 1'], ['0012', 'توقيت الكامة A متأخر زيادة (جهة 1)', 'Camshaft A timing over-retarded bank 1'], ['0013', 'بلف توقيت الكامة B (جهة 1): كهرباء', 'Camshaft position actuator B bank 1 circuit'], ['0014', 'توقيت الكامة B متقدم زيادة (جهة 1)', 'Camshaft B timing over-advanced bank 1'], ['0015', 'توقيت الكامة B متأخر زيادة (جهة 1)', 'Camshaft B timing over-retarded bank 1'], ['0020', 'بلف توقيت الكامة A (جهة 2): كهرباء', 'Camshaft position actuator A bank 2 circuit'], ['0021', 'توقيت الكامة A متقدم زيادة (جهة 2)', 'Camshaft A timing over-advanced bank 2'], ['0022', 'توقيت الكامة A متأخر زيادة (جهة 2)', 'Camshaft A timing over-retarded bank 2'], ['0023', 'بلف توقيت الكامة B (جهة 2): كهرباء', 'Camshaft position actuator B bank 2 circuit'], ['0024', 'توقيت الكامة B متقدم زيادة (جهة 2)', 'Camshaft B timing over-advanced bank 2'], ['0025', 'توقيت الكامة B متأخر زيادة (جهة 2)', 'Camshaft B timing over-retarded bank 2']].forEach(function (x) {
    return put('P' + x[0], x[1], x[2], 2, A.vvt);
  });
  [['0016', '1', 'A'], ['0017', '1', 'B'], ['0018', '2', 'A'], ['0019', '2', 'B']].forEach(function (x) {
    return put('P' + x[0], 'الكرنك والكامة ' + x[2] + ' مو متوافقين (جهة ' + x[1] + ')', 'Crankshaft/camshaft correlation bank ' + x[1] + ' sensor ' + x[2], 3, 'ممكن سير أو جنزير التوقيت نط. لا تكثّر مشاويرها قبل الفحص.');
  });
  [['0400', 'عطل في جريان', 'flow'], ['0401', 'جريان ناقص في', 'flow insufficient'], ['0402', 'جريان زايد في', 'flow excessive'], ['0403', 'عطل كهرباء', 'control circuit'], ['0404', 'قراءة غير منطقية من', 'range/performance'], ['0405', 'إشارة منخفضة من', 'sensor A low'], ['0406', 'إشارة عالية من', 'sensor A high']].forEach(function (x) {
    return put('P' + x[0], x[1] + ' بلف رجيع العادم (EGR)', 'Exhaust gas recirculation ' + x[2], 1, A.egr);
  });
  put('P0410', 'عطل في نظام الهوا الإضافي للعادم', 'Secondary air injection system', 1, A.gen);
  put('P0411', 'جريان خطأ في نظام الهوا الإضافي للعادم', 'Secondary air injection incorrect flow', 1, A.gen);
  put('P0420', 'كفاءة دبة التلوث ضعيفة (جهة 1)', 'Catalyst efficiency below threshold bank 1', 2, A.cat);
  put('P0421', 'دبة التلوث الأمامية ضعيفة (جهة 1)', 'Warm up catalyst efficiency below threshold bank 1', 2, A.cat);
  put('P0430', 'كفاءة دبة التلوث ضعيفة (جهة 2)', 'Catalyst efficiency below threshold bank 2', 2, A.cat);
  put('P0431', 'دبة التلوث الأمامية ضعيفة (جهة 2)', 'Warm up catalyst efficiency below threshold bank 2', 2, A.cat);
  [['0440', 'عطل في نظام بخار البنزين', 'Evaporative emission system'], ['0441', 'سحب بخار البنزين مو مضبوط', 'EVAP incorrect purge flow'], ['0442', 'تهريب صغير في بخار البنزين', 'EVAP small leak'], ['0443', 'عطل كهرباء بلف سحب بخار البنزين', 'EVAP purge valve circuit'], ['0444', 'بلف سحب بخار البنزين مفصول', 'EVAP purge valve circuit open'], ['0445', 'بلف سحب بخار البنزين فيه شورت', 'EVAP purge valve circuit shorted'], ['0446', 'عطل في تنفيس بخار البنزين', 'EVAP vent control circuit'], ['0447', 'بلف تنفيس بخار البنزين مفصول', 'EVAP vent control circuit open'], ['0448', 'بلف تنفيس بخار البنزين فيه شورت', 'EVAP vent control circuit shorted'], ['0449', 'عطل كهرباء بلف تنفيس بخار البنزين', 'EVAP vent valve circuit'], ['0455', 'تهريب كبير في بخار البنزين', 'EVAP large leak'], ['0456', 'تهريب بسيط جداً في بخار البنزين', 'EVAP very small leak'], ['0457', 'تهريب بخار: غطا البنزين مرتخي', 'EVAP leak, fuel cap loose']].forEach(function (x) {
    return put('P' + x[0], x[1], x[2], 1, A.evap);
  });
  five(450, 'حساس ضغط بخار البنزين', 'EVAP pressure sensor', 1, A.evap);
  five(460, 'حساس عوّامة البنزين', 'Fuel level sensor', 1, A.elec);
  five(470, 'حساس ضغط العادم', 'Exhaust pressure sensor', 1, A.elec);
  [1, 2, 3].forEach(function (i) {
    return put('P048' + (i - 1), 'عطل في كهرباء مروحة الرديتر ' + i, 'Cooling fan ' + i + ' control circuit', 2, A.fan);
  });
  put('P0500', 'عطل في حساس السرعة', 'Vehicle speed sensor', 2, A.elec);
  put('P0501', 'قراءة غير منطقية من حساس السرعة', 'Vehicle speed sensor range/performance', 2, A.elec);
  put('P0502', 'إشارة منخفضة من حساس السرعة', 'Vehicle speed sensor low', 2, A.elec);
  put('P0503', 'إشارة متقطعة من حساس السرعة', 'Vehicle speed sensor intermittent', 2, A.elec);
  put('P0505', 'عطل في التحكم بالسلنسيه', 'Idle control system', 1, 'نظّف بوابة الهوا وبلف السلنسيه.');
  put('P0506', 'السلنسيه أقل من المطلوب', 'Idle RPM lower than expected', 1, 'نظّف بوابة الهوا.');
  put('P0507', 'السلنسيه أعلى من المطلوب', 'Idle RPM higher than expected', 1, 'دوّر تهريب هوا ونظّف بوابة الهوا.');
  five(520, 'حساس ضغط زيت المكينة', 'Engine oil pressure sensor', 3, A.oil);
  put('P0524', 'ضغط زيت المكينة منخفض', 'Engine oil pressure too low', 3, A.oil);
  five(530, 'حساس ضغط غاز المكيف', 'A/C refrigerant pressure sensor', 1, A.elec);
  put('P0534', 'غاز المكيف ناقص', 'A/C refrigerant charge loss', 1, 'المكيف يحتاج تعبئة وفحص تهريب.');
  five(550, 'حساس ضغط الدركسون', 'Power steering pressure sensor', 1, A.elec);
  put('P0560', 'خلل في كهرباء السيارة', 'System voltage', 2, A.volt);
  put('P0561', 'كهرباء السيارة مو ثابتة', 'System voltage unstable', 2, A.volt);
  put('P0562', 'كهرباء السيارة منخفضة', 'System voltage low', 2, A.volt);
  put('P0563', 'كهرباء السيارة عالية', 'System voltage high', 2, 'الدينمو يشحن زيادة، افحص المنظّم.');
  put('P0571', 'عطل في سويتش الفرامل', 'Brake switch A circuit', 2, 'تأكد إن لمبات الفرامل تشتغل، وغيّر السويتش.');
  [['0600', 'خلل في اتصال الكمبيوترات', 'Serial communication link'], ['0601', 'خطأ في ذاكرة الكمبيوتر', 'Control module memory checksum error'], ['0602', 'كمبيوتر المكينة يحتاج برمجة', 'Control module programming error'], ['0603', 'خطأ في ذاكرة الكمبيوتر المؤقتة', 'Control module keep alive memory error'], ['0604', 'خطأ في ذاكرة الكمبيوتر (RAM)', 'Control module RAM error'], ['0605', 'خطأ في ذاكرة الكمبيوتر (ROM)', 'Control module ROM error'], ['0606', 'خطأ في معالج الكمبيوتر', 'Control module processor fault']].forEach(function (x) {
    return put('P' + x[0], x[1], x[2], 2, A.ecu);
  });
  put('P0620', 'عطل في التحكم بالدينمو', 'Generator control circuit', 2, A.volt);
  put('P0622', 'عطل في دائرة شحن الدينمو', 'Generator field control circuit', 2, A.volt);
  put('P0627', 'عطل في كهرباء طرمبة البنزين', 'Fuel pump control circuit open', 2, A.fuel);
  put('P0650', 'عطل في لمبة المكينة', 'MIL control circuit', 1, A.elec);
  put('P0685', 'عطل في ريليه كهرباء الكمبيوتر', 'ECM power relay control circuit', 2, A.ecu);
  put('P0700', 'كمبيوتر القير مسجّل عطل', 'Transmission control system fault', 2, A.gear);
  put('P0701', 'أداء كمبيوتر القير مو مضبوط', 'Transmission control system range/performance', 2, A.gear);
  put('P0702', 'عطل كهربائي في القير', 'Transmission control system electrical', 2, A.gear);
  put('P0703', 'عطل في سويتش الفرامل (القير)', 'Brake switch B circuit', 1, A.elec);
  five(705, 'حساس وضعية القير (P R N D)', 'Transmission range sensor', 2, A.gear);
  five(710, 'حساس حرارة زيت القير', 'Transmission fluid temperature sensor', 2, A.gear);
  five(715, 'حساس سرعة دخول القير', 'Input/turbine speed sensor', 2, A.gear);
  five(720, 'حساس سرعة خروج القير', 'Output speed sensor', 2, A.gear);
  five(725, 'إشارة دورات المكينة للقير', 'Engine speed input', 2, A.gear);
  put('P0730', 'نسبة النمرة غلط', 'Incorrect gear ratio', 3, A.gear);
  for (var _i = 1; _i <= 5; _i++) put('P073' + _i, 'نسبة النمرة ' + _i + ' غلط (القير يفوّت)', 'Gear ' + _i + ' incorrect ratio', 3, A.gear);
  put('P0736', 'نسبة نمرة الريوس غلط', 'Reverse incorrect ratio', 3, A.gear);
  [['0740', 'عطل في قفل التورك', 'circuit'], ['0741', 'قفل التورك ما يمسك', 'stuck off'], ['0742', 'قفل التورك معلّق', 'stuck on'], ['0743', 'كهرباء قفل التورك', 'electrical'], ['0744', 'قفل التورك متقطع', 'intermittent']].forEach(function (x) {
    return put('P' + x[0], x[1], 'Torque converter clutch ' + x[2], 2, A.gear);
  });
  var sol = function sol(c, ar, en) {
    return [['عطل في', 'malfunction'], ['ما يفتح:', 'stuck off'], ['معلّق:', 'stuck on'], ['عطل كهرباء', 'electrical'], ['متقطع:', 'intermittent']].forEach(function (x, i) {
      return put('P' + String(c + i).padStart(4, '0'), x[0] + ' ' + ar, en + ' ' + x[1], 2, A.gear);
    });
  };
  sol(745, 'بلف ضغط زيت القير A', 'Pressure control solenoid A');
  sol(775, 'بلف ضغط زيت القير B', 'Pressure control solenoid B');
  ['A', 'B', 'C', 'D', 'E'].forEach(function (x, i) {
    return sol(750 + i * 5, 'بلف تعشيق القير ' + x, 'Shift solenoid ' + x);
  });
  [['0780', 'عطل في التعشيق', 'Shift malfunction'], ['0781', 'عطل في التعشيق 1-2', '1-2 shift'], ['0782', 'عطل في التعشيق 2-3', '2-3 shift'], ['0783', 'عطل في التعشيق 3-4', '3-4 shift'], ['0784', 'عطل في التعشيق 4-5', '4-5 shift']].forEach(function (x) {
    return put('P' + x[0], x[1], x[2], 2, A.gear);
  });
  put('P2096', 'الخليط فقير بعد دبة التلوث (جهة 1)', 'Post catalyst fuel trim too lean bank 1', 2, A.lean);
  put('P2097', 'الخليط غني بعد دبة التلوث (جهة 1)', 'Post catalyst fuel trim too rich bank 1', 2, A.rich);
  put('P2187', 'الخليط فقير على السلنسيه (جهة 1)', 'System too lean at idle bank 1', 2, A.lean);
  put('P2188', 'الخليط غني على السلنسيه (جهة 1)', 'System too rich at idle bank 1', 2, A.rich);
  put('P2195', 'حساس الأكسجين 1 (جهة 1) معلّق على فقير', 'O2 sensor signal stuck lean bank 1 sensor 1', 2, A.o2);
  put('P2196', 'حساس الأكسجين 1 (جهة 1) معلّق على غني', 'O2 sensor signal stuck rich bank 1 sensor 1', 2, A.o2);
  put('P2135', 'حساسات بوابة الهوا مو متوافقة', 'Throttle/pedal position sensor A/B correlation', 3, A.thr);
  put('P2138', 'حساسات دعسة البنزين مو متوافقة', 'Throttle/pedal position sensor D/E correlation', 3, A.thr);
  put('P2101', 'عطل في موتور بوابة الهوا', 'Throttle actuator control motor range/performance', 3, A.thr);
  put('P2111', 'بوابة الهوا معلّقة مفتوحة', 'Throttle actuator stuck open', 3, A.thr);
  put('P2112', 'بوابة الهوا معلّقة مسكّرة', 'Throttle actuator stuck closed', 3, A.thr);
  [['0073', 'شبكة الكمبيوترات (CAN) طافية', 'Control module communication bus off'], ['0100', 'ما فيه اتصال مع كمبيوتر المكينة', 'Lost communication with ECM/PCM'], ['0101', 'ما فيه اتصال مع كمبيوتر القير', 'Lost communication with TCM'], ['0121', 'ما فيه اتصال مع كمبيوتر ABS', 'Lost communication with ABS'], ['0140', 'ما فيه اتصال مع كمبيوتر البودي', 'Lost communication with body control module'], ['0151', 'ما فيه اتصال مع كمبيوتر الإيرباق', 'Lost communication with restraints module'], ['0155', 'ما فيه اتصال مع الطبلون', 'Lost communication with instrument cluster']].forEach(function (x) {
    return put('U' + x[0], x[1], x[2], 2, A.net);
  });
  /* no title of its own: at least which part of the car it is about — the third character says so */
  var P = {
    '0': 'التحكم بالهوا والبنزين',
    '1': 'التحكم بالهوا والبنزين',
    '2': 'البخاخات والبنزين',
    '3': 'الاحتراق والتنتيع',
    '4': 'العادم ودبة التلوث',
    '5': 'السرعة والسلنسيه والكهرباء',
    '6': 'كمبيوتر السيارة',
    '7': 'القير',
    '8': 'القير',
    '9': 'القير'
  };
  var S = {
    B: 'البودي والإيرباق والمكيف',
    C: 'الشاص والفرامل والتعليق',
    U: 'اتصال كمبيوترات السيارة'
  };
  return function (c) {
    var x = T[c];
    if (x) return {
      t: x[0],
      e: x[1],
      s: x[2],
      a: x[3]
    };
    var own = c[0] === 'P' ? c[1] === '1' || c[1] === '3' && c[2] < '4' : c[1] === '1' || c[1] === '2' && c[0] !== 'U'; // these numbers belong to the maker
    var part = c[0] === 'P' ? P[c[2]] || 'المكينة' : S[c[0]];
    return {
      t: 'عطل في ' + part,
      e: own ? 'Manufacturer specific code' : '',
      s: 2,
      own: own,
      a: own ? 'هذا كود خاص بشركة السيارة، ومعناه يختلف من نوع لنوع. ابحث عن الكود مع اسم سيارتك وموديلها، أو اسأل الوكالة.' : 'ابحث عن الكود مع اسم سيارتك وموديلها، أو خلّ الورشة تفحصه.'
    };
  };
}();