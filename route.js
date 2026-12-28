/* Offline route finder. One self-contained function, so it can run in a background worker and never freeze the screen.
   Works on directed streets (street + direction), so one-way streets, banned turns and U-turns are respected. World units: metres. */
function darbRouter() {
  "use strict";

  var sc = .25,
    pad = 0,
    N,
    M,
    A,
    B,
    LN,
    ST,
    NA,
    AT,
    GE,
    head,
    list,
    hin,
    hout,
    ban,
    outDeg,
    degAll,
    best,
    prev,
    stamp,
    run = 0;
  var one = function one(e) {
      return AT[e] >> 8 & 1;
    },
    lv = function lv(e) {
      return AT[e] >> 9 & 7;
    },
    link = function link(e) {
      return AT[e] >> 12 & 1;
    },
    core = function core(e) {
      return AT[e] >> 13 & 1;
    };
  var spd = function spd(e) {
      return (AT[e] & 255) / 3.6;
    },
    gx = function gx(i) {
      return GE[i * 2] * sc - pad;
    },
    gy = function gy(i) {
      return GE[i * 2 + 1] * sc - pad;
    };
  var from = function from(s) {
      return s & 1 ? B[s >> 1] : A[s >> 1];
    },
    to = function to(s) {
      return s & 1 ? A[s >> 1] : B[s >> 1];
    };
  function brg(ax, ay, bx, by) {
    return Math.atan2(bx - ax, by - ay) * 180 / Math.PI;
  }
  function diff(a, b) {
    return ((a - b) % 360 + 540) % 360 - 180;
  } // >0 = b→a turns right
  function load(buf) {
    var h = new Int32Array(buf, 0, 8),
      o = 32,
      i;
    N = h[1];
    M = h[2];
    sc = h[5] / 1e6;
    pad = h[6];
    var take = function take(n) {
      var a = new Int32Array(buf, o, n);
      o += n * 4;
      return a;
    };
    A = take(M);
    B = take(M);
    LN = take(M);
    ST = take(M + 1);
    NA = take(M);
    AT = take(M);
    var bn = take(h[4]);
    GE = new Uint16Array(buf, o, h[3]);
    ban = {};
    for (i = 0; i < bn.length; i += 2) ban[bn[i] + '_' + bn[i + 1]] = 1;
    head = new Int32Array(N + 1);
    degAll = new Uint8Array(N);
    for (i = 0; i < M; i++) {
      head[A[i] + 1]++;
      if (!one(i)) head[B[i] + 1]++;
      degAll[A[i]]++;
      degAll[B[i]]++;
    }
    for (i = 0; i < N; i++) head[i + 1] += head[i];
    var at = head.slice(0, N);
    list = new Int32Array(head[N]);
    for (i = 0; i < M; i++) {
      list[at[A[i]]++] = i * 2;
      if (!one(i)) list[at[B[i]]++] = i * 2 + 1;
    }
    hin = new Float32Array(M * 2);
    hout = new Float32Array(M * 2); // heading when entering / leaving a street
    for (i = 0; i < M; i++) {
      var a = ST[i],
        b = ST[i + 1] - 1,
        k = a + 1,
        j = b - 1;
      while (k < b && Math.hypot(gx(k) - gx(a), gy(k) - gy(a)) < 9) k++;
      while (j > a && Math.hypot(gx(j) - gx(b), gy(j) - gy(b)) < 9) j--;
      hin[i * 2] = brg(gx(a), gy(a), gx(k), gy(k));
      hout[i * 2] = brg(gx(j), gy(j), gx(b), gy(b));
      hin[i * 2 + 1] = hout[i * 2] + 180;
      hout[i * 2 + 1] = hin[i * 2] + 180;
    }
    best = new Float32Array(M * 2);
    prev = new Int32Array(M * 2);
    stamp = new Int32Array(M * 2);
  }
  /* streets near a point, nearest first */
  function snap(x, y, max, extra, n) {
    var r = [],
      i,
      k,
      lim = max;
    for (i = 0; i < M; i++) {
      if (!core(i)) continue;
      var bd = 1e9,
        bt = 0,
        bk = 0,
        cum = 0,
        bx = 0,
        by = 0,
        hd = 0;
      var a = ST[i],
        e = ST[i + 1],
        X = gx(a),
        Y = gy(a);
      if (Math.abs(X - x) > lim + LN[i] / 10 || Math.abs(Y - y) > lim + LN[i] / 10) continue;
      for (k = a; k < e - 1; k++) {
        var x0 = gx(k),
          y0 = gy(k),
          dx = gx(k + 1) - x0,
          dy = gy(k + 1) - y0,
          l = dx * dx + dy * dy || 1e-9,
          t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l)),
          px = x0 + t * dx,
          py = y0 + t * dy,
          d = Math.hypot(px - x, py - y);
        if (d < bd) {
          bd = d;
          bt = cum + t * Math.sqrt(l);
          bk = k;
          bx = px;
          by = py;
          hd = brg(0, 0, dx, dy);
        }
        cum += Math.sqrt(l);
      }
      if (bd <= lim) {
        r.push({
          e: i,
          d: bd,
          at: bt,
          len: cum || 1e-3,
          k: bk,
          x: bx,
          y: by,
          h: hd
        });
        lim = Math.min(lim, bd + extra);
      }
    }
    r.sort(function (p, q) {
      return p.d - q.d;
    });
    return r.filter(function (p) {
      return p.d <= r[0].d + extra;
    }).slice(0, n);
  }
  function turn(s, t) {
    // seconds lost between two streets, -1 = not allowed
    if (ban[s + '_' + t]) return -1;
    var n = to(s);
    if ((s ^ 1) === t) return degAll[n] === 1 ? 18 : lv(s >> 1) >= 4 ? 55 : -1;
    var d = diff(hin[t], hout[s]),
      a = Math.abs(d),
      c = degAll[n] > 2 ? 1.5 : 0;
    if (a > 150) c += link(t >> 1) || link(s >> 1) ? 8 : 20;else if (d < -35) c += 9;else if (d > 35) c += 4;
    if (lv(t >> 1) === 5 && lv(s >> 1) < 5) c += 12; // do not cut through parking lots
    return c;
  }
  function route(q) {
    var r = way(q, true);
    return r.err === 'none' ? way(q, false) : r;
  }
  function way(q, fast) {
    // fast: far from both ends only the bigger streets count
    if (++run > 2e9) run = 1;
    var S = snap(q.x, q.y, 250, 25, 5),
      D = snap(q.tx, q.ty, 400, 12, 4);
    if (!S.length) return {
      err: 'start'
    };
    if (!D.length) return {
      err: 'end'
    };
    var hk = [],
      hv = [],
      hn = 0,
      V = 27,
      i;
    function push(k, v) {
      var c = hn++;
      while (c > 0) {
        var p = c - 1 >> 1;
        if (hk[p] <= k) break;
        hk[c] = hk[p];
        hv[c] = hv[p];
        c = p;
      }
      hk[c] = k;
      hv[c] = v;
    }
    function pop() {
      var r = hv[0],
        k = hk[--hn],
        v = hv[hn],
        c = 0;
      for (;;) {
        var l = c * 2 + 1;
        if (l >= hn) break;
        if (l + 1 < hn && hk[l + 1] < hk[l]) l++;
        if (hk[l] >= k) break;
        hk[c] = hk[l];
        hv[c] = hv[l];
        c = l;
      }
      hk[c] = k;
      hv[c] = v;
      return r;
    }
    var hx = function hx(s) {
      var i = s & 1 ? ST[s >> 1] : ST[(s >> 1) + 1] - 1;
      return Math.hypot(gx(i) - q.tx, gy(i) - q.ty) / V;
    };
    var goal = {},
      fin = 1e12,
      fs = -1,
      fd = null,
      direct = null,
      starts = {};
    D.forEach(function (d) {
      goal[d.e] = d;
    });
    S.forEach(function (s) {
      for (var r = 0; r < 2; r++) {
        if (r && one(s.e)) continue;
        var st = s.e * 2 + r,
          c = s.d / 4;
        if (q.h != null) {
          var a = Math.abs(diff(s.h + (r ? 180 : 0), q.h));
          c += a > 120 ? 70 : a > 60 ? 20 : 0;
        }
        var left = r ? s.at : s.len - s.at,
          g = goal[s.e];
        if (g) {
          var gl = r ? s.at - g.at : g.at - s.at;
          if (gl >= 0) {
            var f = c + gl / spd(s.e) + g.d / 1.4;
            if (f < fin) {
              fin = f;
              fs = -1;
              fd = g;
              direct = {
                s: s,
                r: r
              };
            }
          }
        }
        c += left / spd(s.e);
        if (stamp[st] !== run || c < best[st]) {
          stamp[st] = run;
          best[st] = c;
          prev[st] = -1;
          starts[st] = s;
          push(c + hx(st), st);
        }
      }
    });
    var seen = 0;
    while (hn) {
      var f0 = hk[0],
        s = pop();
      if (f0 >= fin) break;
      if (f0 > best[s] + hx(s) + 1e-3) continue;
      seen++;
      var n = to(s),
        far = 0;
      if (fast) {
        var gi = s & 1 ? ST[s >> 1] : ST[(s >> 1) + 1] - 1,
          ax = gx(gi),
          ay = gy(gi),
          dm = Math.min(Math.hypot(ax - q.x, ay - q.y), Math.hypot(ax - q.tx, ay - q.ty));
        far = dm > 12000 ? 3 : dm > 3500 ? 4 : 0;
      }
      for (i = head[n]; i < head[n + 1]; i++) {
        var t = list[i],
          e = t >> 1;
        if (far && lv(e) >= far && !goal[e]) continue;
        var w = turn(s, t);
        if (w < 0) continue;
        var c0 = best[s] + w,
          g = goal[e];
        if (g) {
          var f1 = c0 + (t & 1 ? g.len - g.at : g.at) / spd(e) + g.d / 1.4;
          if (f1 < fin) {
            fin = f1;
            fs = s;
            fd = g;
            direct = null;
            fd = {
              g: g,
              t: t
            };
          }
        }
        var c1 = c0 + LN[e] / 10 / spd(e);
        if (stamp[t] !== run || c1 < best[t] - 1e-4) {
          stamp[t] = run;
          best[t] = c1;
          prev[t] = s;
          push(c1 + hx(t), t);
        }
      }
    }
    if (fin >= 1e12) return {
      err: 'none'
    };
    var P = [],
      path = [],
      steps = [],
      dist = 0;
    function add(x, y) {
      var n = P.length;
      if (n && Math.abs(P[n - 2] - x) < .05 && Math.abs(P[n - 1] - y) < .05) return;
      if (n) dist += Math.hypot(x - P[n - 2], y - P[n - 1]);
      P.push(x, y);
    }
    function geom(e, r, p0, p1) {
      var a = ST[e],
        b = ST[e + 1] - 1,
        k,
        ka = p0 ? r ? p0.k : p0.k + 1 : r ? b : a,
        kb = p1 ? r ? p1.k + 1 : p1.k : r ? a : b;
      if (p0) add(p0.x, p0.y);
      if (r) for (k = ka; k >= kb; k--) add(gx(k), gy(k));else for (k = ka; k <= kb; k++) add(gx(k), gy(k));
      if (p1) add(p1.x, p1.y);
    }
    if (direct) {
      geom(direct.s.e, direct.r, direct.s, fd);
      path = [direct.s.e * 2 + direct.r];
    } else {
      for (var c = fs; c !== -1; c = prev[c]) path.push(c);
      path.reverse();
      var s0 = starts[path[0]];
      path.push(fd.t);
      for (i = 0; i < path.length; i++) {
        var p = path[i];
        if (i) {
          var m = man(path, i);
          if (m) {
            m.i = P.length / 2 - 1;
            m.d = dist;
            steps.push(m);
          }
        }
        geom(p >> 1, p & 1, i ? null : s0, i === path.length - 1 ? fd.g : null);
      }
    }
    /* two quick turns to the same side = one U-turn */
    for (i = 1; i < steps.length; i++) {
      var u = steps[i - 1],
        w2 = steps[i];
      if (w2.d - u.d < 55 && u.a * w2.a > 0 && Math.abs(u.a + w2.a) > 145) {
        u.t = 'u';
        u.a += w2.a;
        u.n = w2.n;
        steps.splice(i, 1);
        i--;
      }
    }
    var secs = 0;
    path.forEach(function (p) {
      secs += LN[p >> 1] / 10 / spd(p >> 1);
    });
    if (direct) secs = dist / spd(direct.s.e);
    return {
      p: new Float32Array(P),
      steps: steps,
      dist: dist,
      time: Math.max(fin - (direct ? fd.d : fd.g.d) / 1.4, dist / 33),
      first: NA[path[0] >> 1],
      path: path,
      seen: seen
    };
  }
  function man(path, i) {
    var s = path[i - 1],
      t = path[i],
      n = to(s),
      d = diff(hin[t], hout[s]),
      a = Math.abs(d),
      k,
      o,
      alt = 0,
      L = 0,
      R = 0,
      str = 999;
    for (k = head[n]; k < head[n + 1]; k++) {
      o = list[k];
      if (o === t || o === (s ^ 1) || ban[s + '_' + o]) continue;
      var q = diff(hin[o], hout[s]);
      if (Math.abs(q) > 150) continue;
      alt++;
      if (q > d) R++;else L++;
      str = Math.min(str, Math.abs(q));
    }
    var nm = 0,
      l = 0;
    for (k = i; k < path.length && l < 90; k++) {
      nm = NA[path[k] >> 1];
      if (nm) break;
      l += LN[path[k] >> 1] / 10;
    }
    var r = {
      a: d,
      n: nm
    };
    if ((s ^ 1) === t || a > 150) r.t = 'u';else if (!alt) return a > 75 ? (r.t = d > 0 ? 'r' : 'l', r) : null;else if (a >= 42) r.t = d > 0 ? 'r' : 'l';else if (link(t >> 1) && !link(s >> 1) && str < 35 || str < 28 && a >= 14 && a > str || link(s >> 1) && link(t >> 1) && str < 35) r.t = R && !L ? 'kl' : L && !R ? 'kr' : d > 0 ? 'kr' : 'kl';else return null;
    return r;
  }
  return {
    load: load,
    route: route,
    _: {
      turn: turn,
      to: to,
      from: from,
      one: one,
      info: function info() {
        return {
          N: N,
          M: M
        };
      },
      core: core,
      mid: function mid(e) {
        var k = ST[e] + ST[e + 1] >> 1;
        return [gx(k), gy(k)];
      },
      len: function len(e) {
        return LN[e] / 10;
      }
    }
  };
}