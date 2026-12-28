/* Search in everything the city has (streets, places, districts). Self-contained, so it can run in the background worker.
   The text used for comparing has exactly the same length as the text shown, so a position in one is a position in the other. */
function darbFind() {
  "use strict";

  var n = 0,
    X,
    Y,
    C,
    txt = '',
    key = '',
    st;
  function nz(s) {
    return s.replace(/\u0130/g, 'I').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }
  function load(buf) {
    var h = new Int32Array(buf, 0, 2),
      o = 8,
      i,
      p = 0;
    n = h[1];
    X = new Int32Array(buf, o, n);
    o += n * 4;
    Y = new Int32Array(buf, o, n);
    o += n * 4;
    C = new Uint8Array(buf, o, n);
    o += n;
    txt = new TextDecoder().decode(new Uint8Array(buf, o));
    key = nz(txt);
    if (key.length !== txt.length) key = txt.split('').map(function (c) {
      var l = nz(c);
      return l.length === 1 ? l : c;
    }).join('');
    st = new Int32Array(n + 1);
    for (i = 0; i < n; i++) {
      st[i] = p;
      p = txt.indexOf('\n', p) + 1;
      if (!p) p = txt.length + 1;
    }
    st[n] = txt.length + 1;
  }
  function find(q) {
    // → [[x,y,kind,name,metres],…] nearest first, 40 at most
    var w = q.q,
      all = w.join(' '),
      r = [],
      by = {},
      i,
      k,
      p = 0,
      l = 0,
      h;
    function add(i) {
      var c = C[i];
      if (q.cat >= 0 && c !== q.cat) return;
      var s = key.slice(st[i], st[i + 1] - 1);
      for (k = 1; k < w.length; k++) if (s.indexOf(w[k]) < 0) return;
      var d = Math.hypot((X[i] - q.x) * q.kx, (Y[i] - q.y) * q.ky),
        o = [X[i], Y[i], c, i, d, d];
      if (w.length) {
        var bare = c < 20 ? s : s.replace(/^(حي|شارع|طريق|مسجد|جامع) /, '');
        if (s === all || bare === all) o[5] -= 60000;else if (s.indexOf(all) === 0 || bare.indexOf(all) === 0) o[5] -= bare.length - all.length < 9 ? 25000 : 4000;
        if (c === 21) o[5] -= 30000;
      }
      if (c >= 20) {
        var b = by[c + s];
        if (b) {
          if (o[5] < b[5]) for (h = 0; h < 6; h++) b[h] = o[h];
          return;
        }
        by[c + s] = o;
      }
      r.push(o);
    }
    if (!w.length) for (i = 0; i < n; i++) add(i);else while ((p = key.indexOf(w[0], p)) >= 0) {
      l = lineOf(p);
      add(l);
      p = st[l + 1];
    }
    r.sort(function (a, b) {
      return a[5] - b[5];
    });
    return {
      l: r.slice(0, 40).map(function (o) {
        var i = o[3];
        return [o[0], o[1], o[2], txt.slice(st[i], st[i + 1] - 1), o[5]];
      })
    };
  }
  function lineOf(p) {
    var a = 0,
      b = n - 1;
    while (a < b) {
      var m = a + b + 1 >> 1;
      if (st[m] <= p) a = m;else b = m - 1;
    }
    return a;
  }
  return {
    load: load,
    find: find,
    info: function info() {
      return n;
    }
  };
}