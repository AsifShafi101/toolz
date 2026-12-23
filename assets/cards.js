/* etoolbox – Card & invitation maker (wedding, Nikah/Shadi, birthday).
   Every design is drawn on a canvas from code (no stock images), so the same layout renders as a
   live preview and as a 4K download. Pro unlocks custom colours, fonts, a photo, size/position
   tweaks, print PDF and removing the small credit line. Runs entirely in the browser. */
(function () {
  "use strict";
  var root = document.querySelector("[data-cards]");
  if (!root) return;
  var KIND = root.getAttribute("data-cards");
  var $ = function (id) { return document.getElementById(id); };
  var form = $("cd-form");
  var TT = window.T || function (s, v) { return s.replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); };

  /* ---------------- fonts ---------------- */
  var FB = "/assets/fonts/cards/";
  var FONT_FILES = [
    ["GreatVibes", "great-vibes.woff2", "400", "normal"], ["Pinyon", "pinyon-script.woff2", "400", "normal"],
    ["Cinzel", "cinzel-400.woff2", "400", "normal"], ["Cinzel", "cinzel-600.woff2", "600", "normal"],
    ["Cormorant", "cormorant-500.woff2", "500", "normal"], ["Cormorant", "cormorant-500i.woff2", "500", "italic"], ["Cormorant", "cormorant-700.woff2", "700", "normal"],
    ["Playfair", "playfair-400.woff2", "400", "normal"], ["Playfair", "playfair-700i.woff2", "700", "italic"],
    ["Montserrat", "montserrat-500.woff2", "500", "normal"], ["Montserrat", "montserrat-700.woff2", "700", "normal"],
    ["Fredoka", "fredoka-600.woff2", "600", "normal"],
    ["Amiri", "amiri-ar-400.woff2", "400", "normal"], ["Amiri", "amiri-ar-700.woff2", "700", "normal"], ["ArefRuqaa", "aref-ruqaa-700.woff2", "700", "normal"], ["ReemKufi", "reem-kufi-600.woff2", "600", "normal"], ["Tajawal", "tajawal-500.woff2", "500", "normal"], ["Tajawal", "tajawal-700.woff2", "700", "normal"]
  ];
  var fontsReady = Promise.all(FONT_FILES.map(function (f) {
    try {
      var ff = new FontFace(f[0], "url(" + FB + f[1] + ")", { weight: f[2], style: f[3] });
      document.fonts.add(ff);
      return ff.load().catch(function () {});
    } catch (e) { return Promise.resolve(); }
  }));

  /* ---------------- helpers ---------------- */
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(function (x) { return x + x; }).join(""); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgba(h, a) { var c = hexRgb(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  function mix(h1, h2, t) { var a = hexRgb(h1), b = hexRgb(h2); return "#" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0"); }).join(""); }
  function lum(h) { var c = hexRgb(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }

  var noiseTile = null;
  function noise(c, W, H, a) {
    if (!noiseTile) {
      noiseTile = document.createElement("canvas"); noiseTile.width = noiseTile.height = 256;
      var x = noiseTile.getContext("2d"), d = x.createImageData(256, 256), r = rng(7);
      for (var i = 0; i < d.data.length; i += 4) { var v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      x.putImageData(d, 0, 0);
    }
    c.save(); c.globalAlpha = a; c.globalCompositeOperation = "overlay"; c.fillStyle = c.createPattern(noiseTile, "repeat"); c.fillRect(0, 0, W, H); c.restore();
  }
  function gold(c, x0, y0, x1, y1, p) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, p.acc2); g.addColorStop(0.28, p.acc); g.addColorStop(0.5, mix(p.acc2, "#ffffff", 0.35)); g.addColorStop(0.72, p.acc); g.addColorStop(1, p.acc2);
    return g;
  }
  function vignette(c, W, H, col, a) {
    var g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.75);
    g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, a)); c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function rect(c, x, y, w, h, lw, col) { c.lineWidth = lw; c.strokeStyle = col; c.strokeRect(x, y, w, h); }
  function spiral(c, cx, cy, r0, a0, turns, dir) {
    var n = 40 * turns;
    for (var i = 0; i <= n; i++) { var t = i / n, a = a0 + dir * t * turns * Math.PI * 2, r = r0 * (1 - t * 0.82); var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  }
  // Corner filigree pointing into the card from (x,y). sx/sy = ±1 for the corner direction.
  function flourish(c, x, y, s, sx, sy, col, lw) {
    c.save(); c.translate(x, y); c.scale(sx, sy); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round";
    [[1, 0], [0, 1]].forEach(function (d) {
      c.save(); if (d[1]) { c.transform(0, 1, 1, 0, 0, 0); }
      c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(s * 0.25, -s * 0.02, s * 0.45, s * 0.12, s * 0.62, s * 0.06);
      c.bezierCurveTo(s * 0.78, 0, s * 0.86, s * 0.08, s * 0.84, s * 0.15); c.stroke();
      c.beginPath(); spiral(c, s * 0.79, s * 0.15, s * 0.06, 0, 1.3, 1); c.stroke();
      c.beginPath(); c.moveTo(s * 0.3, s * 0.03); c.bezierCurveTo(s * 0.36, s * 0.16, s * 0.28, s * 0.24, s * 0.2, s * 0.21); c.stroke();
      c.beginPath(); spiral(c, s * 0.22, s * 0.19, s * 0.035, -Math.PI / 2, 1.2, -1); c.stroke();
      // leaf
      c.beginPath(); c.moveTo(s * 0.5, s * 0.09); c.quadraticCurveTo(s * 0.56, s * 0.2, s * 0.5, s * 0.27); c.quadraticCurveTo(s * 0.45, s * 0.18, s * 0.5, s * 0.09); c.stroke();
      c.restore();
    });
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * 0.12, s * 0.12, s * 0.2, s * 0.14, s * 0.26, s * 0.26); c.stroke();
    c.beginPath(); spiral(c, s * 0.3, s * 0.3, s * 0.05, Math.PI * 1.25, 1.25, 1); c.stroke();
    c.beginPath(); c.arc(s * 0.12, s * 0.06, lw * 1.4, 0, 7); c.arc(s * 0.06, s * 0.12, lw * 1.4, 0, 7); c.fillStyle = col; c.fill();
    c.restore();
  }
  function pointedArchPath(c, cx, w, sy, by, k) { // k = arc radius as a multiple of w (≥0.5)
    var R = w * (k || 0.8), lcx = cx - w / 2 + R, rcx = cx + w / 2 - R, ay = sy - Math.sqrt(R * R - (R - w / 2) * (R - w / 2));
    var tl = Math.atan2(ay - sy, cx - lcx) + Math.PI * 2, tr = Math.atan2(ay - sy, cx - rcx);
    c.moveTo(cx - w / 2, by); c.lineTo(cx - w / 2, sy); c.arc(lcx, sy, R, Math.PI, tl, false); c.arc(rcx, sy, R, tr, 0, false); c.lineTo(cx + w / 2, by);
    return ay;
  }
  function scallopArchPath(c, cx, w, sy, by, lobes) {
    var R = w / 2, n = 160; c.moveTo(cx - R, by); c.lineTo(cx - R, sy);
    for (var i = 0; i <= n; i++) {
      var t = i / n, a = Math.PI + t * Math.PI, rr = R - R * 0.07 * Math.abs(Math.sin(t * Math.PI * lobes));
      var peak = Math.pow(Math.max(0, 1 - Math.abs(t - 0.5) * 2), 6) * R * 0.28;
      c.lineTo(cx + Math.cos(a) * rr, sy + Math.sin(a) * (rr + peak));
    }
    c.lineTo(cx + R, by);
  }
  function star8(c, x, y, r) { for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8 - Math.PI / 2, rr = i % 2 ? r * 0.62 : r; i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); }
  function rubHizb(c, x, y, r) { [0, Math.PI / 4].forEach(function (o) { for (var i = 0; i < 4; i++) { var a = o + i * Math.PI / 2 + Math.PI / 4; i ? c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); }); }
  function starField(c, W, H, g, col, lw) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
    for (var y = -g; y < H + g; y += g) for (var x = -g, row = Math.round(y / g); x < W + g; x += g) {
      var ox = row % 2 ? g / 2 : 0; rubHizb(c, x + ox, y, g * 0.34);
      c.moveTo(x + ox + g * 0.5 - g * 0.1, y); c.lineTo(x + ox + g * 0.5, y - g * 0.1); c.lineTo(x + ox + g * 0.5 + g * 0.1, y); c.lineTo(x + ox + g * 0.5, y + g * 0.1); c.closePath();
    }
    c.stroke(); c.restore();
  }
  function girihBand(c, x0, x1, y, r, col, fill, lw) {
    var step = r * 2.6, n = Math.ceil((x1 - x0) / step) + 1, start = (x0 + x1) / 2 - (n - 1) * step / 2;
    c.save(); c.lineWidth = lw; c.strokeStyle = col;
    for (var i = 0; i < n; i++) { var x = start + i * step; c.beginPath(); star8(c, x, y, r); if (fill) { c.fillStyle = fill; c.fill(); } c.stroke(); c.beginPath(); c.arc(x, y, r * 0.28, 0, 7); c.stroke(); if (i < n - 1) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + step - r, y); c.stroke(); } }
    c.beginPath(); c.moveTo(x0, y - r * 1.25); c.lineTo(x1, y - r * 1.25); c.moveTo(x0, y + r * 1.25); c.lineTo(x1, y + r * 1.25); c.stroke(); c.restore();
  }
  function mandala(c, cx, cy, R, col, soft, lw, rings) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round";
    for (var k = 0; k < rings; k++) {
      var r0 = R * (0.14 + k * 0.86 / rings), r1 = R * (0.14 + (k + 1) * 0.86 / rings), n = 8 * (k + 1) + (k > 1 ? 8 : 0);
      for (var i = 0; i < n; i++) {
        var a = i * Math.PI * 2 / n, aw = Math.PI / n * 0.92;
        c.beginPath(); c.moveTo(cx + Math.cos(a - aw) * r0, cy + Math.sin(a - aw) * r0);
        c.quadraticCurveTo(cx + Math.cos(a - aw) * r1 * 1.02, cy + Math.sin(a - aw) * r1 * 1.02, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        c.quadraticCurveTo(cx + Math.cos(a + aw) * r1 * 1.02, cy + Math.sin(a + aw) * r1 * 1.02, cx + Math.cos(a + aw) * r0, cy + Math.sin(a + aw) * r0);
        if (soft && k % 2 === 0) { c.fillStyle = soft; c.fill(); } c.stroke();
        if (k % 2) { c.beginPath(); c.arc(cx + Math.cos(a) * (r0 + (r1 - r0) * 0.45), cy + Math.sin(a) * (r0 + (r1 - r0) * 0.45), lw * 1.3, 0, 7); c.fillStyle = col; c.fill(); }
      }
      c.beginPath(); c.arc(cx, cy, r0, 0, 7); c.stroke();
    }
    c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.beginPath(); star8(c, cx, cy, R * 0.1); c.stroke();
    c.restore();
  }
  function sprig(c, x, y, len, ang, col, lw, leaves, fill, r) {
    c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round";
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.08, len, 0); c.stroke();
    for (var i = 1; i <= leaves; i++) {
      var t = i / (leaves + 1), px = len * t, py = -len * 0.08 * 4 * t * (1 - t) * 0.5, side = i % 2 ? 1 : -1, L = len * (0.2 - t * 0.08) * (r ? 0.8 + r() * 0.4 : 1);
      c.save(); c.translate(px, py); c.rotate(side * 0.75 - 0.15);
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -L * 0.32, L, 0); c.quadraticCurveTo(L * 0.5, L * 0.32, 0, 0);
      if (fill) { c.fillStyle = fill; c.fill(); } c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(L * 0.8, 0); c.stroke(); c.restore();
    }
    c.beginPath(); c.moveTo(len, 0); c.quadraticCurveTo(len * 1.12, -len * 0.05, len * 1.16, -len * 0.14); c.quadraticCurveTo(len * 1.06, -len * 0.08, len, 0); if (fill) { c.fillStyle = fill; c.fill(); } c.stroke();
    c.restore();
  }
  function blob(c, cx, cy, r, r_, pts, jit) {
    var P = []; for (var i = 0; i < pts; i++) { var a = i / pts * Math.PI * 2, rr = r * (1 - jit / 2 + r_() * jit); P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    c.moveTo((P[0][0] + P[pts - 1][0]) / 2, (P[0][1] + P[pts - 1][1]) / 2);
    for (var j = 0; j < pts; j++) { var p = P[j], q = P[(j + 1) % pts]; c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
    c.closePath();
  }
  function crescent(c, cx, cy, r, col) {
    var s = Math.ceil(r * 2.2), o = document.createElement("canvas"); o.width = o.height = s; var x = o.getContext("2d");
    x.fillStyle = col; x.beginPath(); x.arc(s / 2, s / 2, r, 0, 7); x.fill();
    x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(s / 2 + r * 0.42, s / 2 - r * 0.18, r * 0.86, 0, 7); x.fill();
    c.drawImage(o, cx - s / 2, cy - s / 2);
  }
  function lantern(c, x, y, s, p, hang) {
    c.save(); c.strokeStyle = gold(c, x - s, y, x + s, y + s * 2, p); c.fillStyle = c.strokeStyle; c.lineWidth = s * 0.05;
    c.beginPath(); c.moveTo(x, y - hang); c.lineTo(x, y); c.stroke();
    var g = c.createRadialGradient(x, y + s * 1.1, 0, x, y + s * 1.1, s * 1.6); g.addColorStop(0, rgba(p.acc2, 0.55)); g.addColorStop(1, rgba(p.acc2, 0));
    c.fillStyle = g; c.beginPath(); c.arc(x, y + s * 1.1, s * 1.6, 0, 7); c.fill();
    c.fillStyle = c.strokeStyle;
    c.beginPath(); c.arc(x, y + s * 0.08, s * 0.08, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x - s * 0.45, y + s * 0.45); c.quadraticCurveTo(x, y - s * 0.05, x + s * 0.45, y + s * 0.45); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - s * 0.45, y + s * 0.5); c.lineTo(x - s * 0.55, y + s * 1.55); c.lineTo(x + s * 0.55, y + s * 1.55); c.lineTo(x + s * 0.45, y + s * 0.5); c.closePath(); c.stroke();
    c.fillStyle = rgba(p.acc2, 0.35); c.fill();
    c.beginPath(); pointedArchPath(c, x, s * 0.42, y + s * 0.95, y + s * 1.45, 0.8); c.closePath(); c.fillStyle = rgba("#fff7d6", 0.8); c.fill();
    c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(x - s * 0.6, y + s * 1.55); c.lineTo(x + s * 0.6, y + s * 1.55); c.lineTo(x + s * 0.3, y + s * 1.75); c.lineTo(x - s * 0.3, y + s * 1.75); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x, y + s * 1.75); c.lineTo(x, y + s * 2.0); c.stroke();
    c.restore();
  }
  function balloon(c, x, y, rx, col, str) {
    c.save(); var ry = rx * 1.22;
    var g = c.createRadialGradient(x - rx * 0.35, y - ry * 0.4, rx * 0.1, x, y, ry * 1.1); g.addColorStop(0, mix(col, "#ffffff", 0.45)); g.addColorStop(0.6, col); g.addColorStop(1, mix(col, "#000000", 0.25));
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x - rx * 0.12, y + ry + rx * 0.12); c.lineTo(x + rx * 0.12, y + ry + rx * 0.12); c.lineTo(x, y + ry - rx * 0.02); c.closePath(); c.fillStyle = mix(col, "#000000", 0.2); c.fill();
    c.strokeStyle = str; c.lineWidth = rx * 0.025; c.beginPath(); c.moveTo(x, y + ry + rx * 0.12); c.bezierCurveTo(x + rx * 0.4, y + ry + rx * 1.2, x - rx * 0.4, y + ry + rx * 2, x + rx * 0.1, y + ry + rx * 3.2); c.stroke();
    c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(x - rx * 0.42, y - ry * 0.38, rx * 0.12, ry * 0.22, -0.5, 0, 7); c.fill();
    c.restore();
  }
  function confetti(c, W, H, cols, n, u, r, avoid) {
    c.save();
    for (var i = 0; i < n; i++) {
      var x = r() * W, y = r() * H;
      if (avoid && x > avoid.x && x < avoid.x + avoid.w && y > avoid.y && y < avoid.y + avoid.h && r() < 0.85) continue;
      c.fillStyle = cols[i % cols.length]; c.save(); c.translate(x, y); c.rotate(r() * 6.3);
      var k = r(); if (k < 0.45) c.fillRect(-6 * u, -2.5 * u, 12 * u, 5 * u); else if (k < 0.8) { c.beginPath(); c.arc(0, 0, 3.5 * u, 0, 7); c.fill(); } else { c.beginPath(); c.moveTo(0, -5 * u); c.lineTo(5 * u, 4 * u); c.lineTo(-5 * u, 4 * u); c.closePath(); c.fill(); }
      c.restore();
    }
    c.restore();
  }
  function star5(c, x, y, r, rot) { for (var i = 0; i < 10; i++) { var a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); }
  function decoFan(c, x, y, s, sx, sy, col, lw) {
    c.save(); c.translate(x, y); c.scale(sx, sy); c.strokeStyle = col; c.lineWidth = lw;
    for (var i = 1; i <= 4; i++) { c.beginPath(); c.arc(0, 0, s * i / 4, 0, Math.PI / 2); c.stroke(); }
    for (var j = 0; j <= 6; j++) { var a = j * Math.PI / 12; c.beginPath(); c.moveTo(Math.cos(a) * s * 0.25, Math.sin(a) * s * 0.25); c.lineTo(Math.cos(a) * s, Math.sin(a) * s); c.stroke(); }
    c.beginPath(); c.moveTo(s * 1.15, 0); c.lineTo(s * 1.9, 0); c.moveTo(0, s * 1.15); c.lineTo(0, s * 1.9); c.stroke();
    c.beginPath(); c.moveTo(s * 1.05, -s * 0.04); c.lineTo(s * 1.12, 0); c.lineTo(s * 1.05, s * 0.04); c.lineTo(s * 0.98, 0); c.closePath(); c.fillStyle = col; c.fill();
    c.restore();
  }
  function ruleDiamond(c, cx, y, w, col, u) {
    c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1.6 * u;
    c.beginPath(); c.moveTo(cx - w / 2, y); c.lineTo(cx - 14 * u, y); c.moveTo(cx + 14 * u, y); c.lineTo(cx + w / 2, y); c.stroke();
    c.beginPath(); c.moveTo(cx, y - 7 * u); c.lineTo(cx + 7 * u, y); c.lineTo(cx, y + 7 * u); c.lineTo(cx - 7 * u, y); c.closePath(); c.fill(); c.restore();
  }
  function ruleStar(c, cx, y, w, col, u) {
    c.save(); c.strokeStyle = col; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(cx - w / 2, y); c.lineTo(cx - 18 * u, y); c.moveTo(cx + 18 * u, y); c.lineTo(cx + w / 2, y); c.stroke();
    c.beginPath(); rubHizb(c, cx, y, 11 * u); c.stroke(); c.restore();
  }
  function initials(c, f, cx, cy, size, font, col) {
    var a1 = ((f.n1 || "").trim()[0] || "").toUpperCase(), a2 = ((f.n2 || "").trim()[0] || "").toUpperCase(); if (!a1 && !a2) return;
    c.save(); c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "400 " + size + "px " + font + ", serif"; c.fillText(a1 + (a2 ? " & " + a2 : ""), cx, cy); c.restore();
  }
  function ruleDots(c, cx, y, w, col, u) { c.save(); c.fillStyle = col; for (var i = -3; i <= 3; i++) { c.beginPath(); c.arc(cx + i * 16 * u, y, (i === 0 ? 4.5 : 3) * u, 0, 7); c.fill(); } c.restore(); }


  /* ---- Ramadan & Eid ornaments ---- */
  function onionDome(c, cx, base, w, h) { // onion-shaped dome path (open at the base)
    c.moveTo(cx - w / 2, base);
    c.bezierCurveTo(cx - w * 0.62, base - h * 0.45, cx - w * 0.2, base - h * 0.72, cx, base - h);
    c.bezierCurveTo(cx + w * 0.2, base - h * 0.72, cx + w * 0.62, base - h * 0.45, cx + w / 2, base);
  }
  function minaret(c, x, base, w, h) {
    c.rect(x - w / 2, base - h, w, h);
    c.rect(x - w * 0.8, base - h * 0.72, w * 1.6, w * 0.35); c.rect(x - w * 0.7, base - h * 0.42, w * 1.4, w * 0.3);
    c.moveTo(x - w * 0.6, base - h); c.lineTo(x, base - h - w * 2.2); c.lineTo(x + w * 0.6, base - h); c.closePath();
  }
  function mosque(c, cx, base, s, col, crescentCol) {
    c.save(); c.fillStyle = col; c.beginPath();
    c.rect(cx - s * 0.9, base - s * 0.55, s * 1.8, s * 0.55);
    onionDome(c, cx, base - s * 0.55, s * 1.1, s * 0.95); c.closePath();
    c.moveTo(cx - s * 0.75, base - s * 0.55); onionDome(c, cx - s * 0.62, base - s * 0.55, s * 0.42, s * 0.42); c.closePath();
    c.moveTo(cx + s * 0.75, base - s * 0.55); onionDome(c, cx + s * 0.62, base - s * 0.55, s * 0.42, s * 0.42); c.closePath();
    minaret(c, cx - s * 1.12, base, s * 0.14, s * 1.75); minaret(c, cx + s * 1.12, base, s * 0.14, s * 1.75);
    c.fill();
    c.fillStyle = crescentCol || col; c.fillRect(cx - s * 0.012, base - s * 1.62, s * 0.024, s * 0.14);
    crescent(c, cx, base - s * 1.7, s * 0.07, crescentCol || col);
    c.restore();
  }
  function fanoos(c, x, y, s, p, glass, hang) { // ornate Egyptian lantern hanging from (x, y - hang)
    c.save(); var g = gold(c, x - s, y, x + s, y + s * 3, p);
    c.strokeStyle = g; c.lineWidth = s * 0.035; c.beginPath(); c.moveTo(x, y - hang); c.lineTo(x, y); c.stroke();
    var gl = c.createRadialGradient(x, y + s * 1.5, 0, x, y + s * 1.5, s * 2.4); gl.addColorStop(0, rgba(glass[0], 0.45)); gl.addColorStop(1, rgba(glass[0], 0)); c.fillStyle = gl; c.beginPath(); c.arc(x, y + s * 1.5, s * 2.4, 0, 7); c.fill();
    c.fillStyle = g; c.beginPath(); c.arc(x, y + s * 0.08, s * 0.1, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x, y + s * 0.15); c.lineTo(x + s * 0.55, y + s * 0.75); c.lineTo(x - s * 0.55, y + s * 0.75); c.closePath(); c.fill();
    c.fillRect(x - s * 0.62, y + s * 0.75, s * 1.24, s * 0.12);
    var top = y + s * 0.87, mid = y + s * 2.05, w1 = s * 0.6, w2 = s * 0.78;
    var panes = [[-1, -0.33], [-0.33, 0.33], [0.33, 1]];
    panes.forEach(function (pp, i) {
      c.beginPath(); c.moveTo(x + pp[0] * w1, top); c.lineTo(x + pp[1] * w1, top); c.lineTo(x + pp[1] * w2, mid); c.lineTo(x + pp[0] * w2, mid); c.closePath();
      var pg = c.createLinearGradient(0, top, 0, mid); pg.addColorStop(0, rgba(glass[i % glass.length], 0.95)); pg.addColorStop(1, rgba(mix(glass[i % glass.length], "#ffffff", 0.45), 0.95));
      c.fillStyle = pg; c.fill(); c.strokeStyle = g; c.lineWidth = s * 0.05; c.stroke();
      var cxp = x + (pp[0] + pp[1]) / 2 * (w1 + w2) / 2; c.beginPath(); pointedArchPath(c, cxp, s * 0.26, top + s * 0.55, mid - s * 0.12, 0.7); c.closePath(); c.strokeStyle = rgba("#ffffff", 0.7); c.lineWidth = s * 0.025; c.stroke();
    });
    c.fillStyle = g; c.fillRect(x - w2 - s * 0.06, mid, (w2 + s * 0.06) * 2, s * 0.12);
    c.beginPath(); c.moveTo(x - w2, mid + s * 0.12); c.lineTo(x + w2, mid + s * 0.12); c.lineTo(x, mid + s * 0.75); c.closePath(); c.fill();
    c.beginPath(); c.arc(x, mid + s * 0.82, s * 0.07, 0, 7); c.fill();
    c.restore();
  }
  function starPoly(c, cx, cy, r, n, k, rot) { for (var i = 0; i <= n; i++) { var a = rot + i * k * Math.PI * 2 / n; i ? c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); }
  function rosette(c, cx, cy, R, col, fill, lw) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round";
    if (fill) { c.beginPath(); c.arc(cx, cy, R * 1.02, 0, 7); c.fillStyle = fill; c.fill(); }
    [[R, 16, 5], [R * 0.78, 16, 7], [R * 0.5, 8, 3]].forEach(function (q, i) { c.beginPath(); starPoly(c, cx, cy, q[0], q[1], q[2], -Math.PI / 2 + (i === 1 ? Math.PI / 16 : 0)); c.stroke(); });
    [1.02, 0.36, 0.2].forEach(function (k) { c.beginPath(); c.arc(cx, cy, R * k, 0, 7); c.stroke(); });
    for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8 - Math.PI / 2; c.beginPath(); c.arc(cx + Math.cos(a) * R * 1.12, cy + Math.sin(a) * R * 1.12, lw * 2.4, 0, 7); c.fillStyle = col; c.fill(); }
    c.restore();
  }
  function zelligeBand(c, W, H, band, cols, line) {
    var g = band / 2.2; c.save(); c.beginPath(); c.rect(0, 0, W, H); c.rect(band, band, W - 2 * band, H - 2 * band); c.clip("evenodd");
    c.fillStyle = cols[0]; c.fillRect(0, 0, W, H);
    for (var y = 0, row = 0; y < H + g; y += g, row++) for (var x = 0, col = 0; x < W + g; x += g, col++) {
      c.beginPath(); star8(c, x, y, g * 0.42); c.fillStyle = cols[1 + (row + col) % 2]; c.fill(); c.strokeStyle = line; c.lineWidth = g * 0.04; c.stroke();
      c.beginPath(); c.moveTo(x + g / 2, y + g * 0.2); c.lineTo(x + g * 0.8, y + g / 2); c.lineTo(x + g / 2, y + g * 0.8); c.lineTo(x + g * 0.2, y + g / 2); c.closePath(); c.fillStyle = cols[3]; c.fill(); c.stroke();
    }
    c.restore();
  }
  function moonPhase(c, cx, cy, r, k, lit, dark) { // k from -1 (new) to 1 (full)
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fillStyle = dark; c.fill(); c.clip();
    c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); c.ellipse(cx, cy, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
    c.fillStyle = lit; c.fill(); c.restore();
  }
  function bunting(c, x0, x1, y, sag, n, cols, u) {
    c.save(); c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 1.5 * u; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); c.stroke();
    for (var i = 0; i < n; i++) { var t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, yy = y + sag * 4 * t * (1 - t), w = (x1 - x0) / n * 0.42;
      c.beginPath(); c.moveTo(x - w, yy); c.lineTo(x + w, yy); c.lineTo(x, yy + w * 1.7); c.closePath(); c.fillStyle = cols[i % cols.length]; c.fill();
      c.beginPath(); c.arc(x, yy + w * 0.55, w * 0.18, 0, 7); c.fillStyle = "rgba(255,255,255,.7)"; c.fill(); }
    c.restore();
  }

  /* ---------------- templates ---------------- */
  var P = function (n, bg, ink, acc, acc2, soft) { return { n: n, bg: bg, ink: ink, acc: acc, acc2: acc2, soft: soft || mix(bg, acc, 0.12) }; };
  var CLASSIC = { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" };
  var TPL = [
    /* ---- Wedding ---- */
    { id: "gilded-arch", kind: ["wedding"], tag: "Modern", name: "Gilded Arch", fonts: CLASSIC, rule: ruleDiamond,
      pal: [P("Ivory & gold", "#f8f3ea", "#3b3128", "#b08a3e", "#e9d39a"), P("Blush & rose gold", "#f7ebe6", "#4a3434", "#b97a6b", "#efc3b4"), P("Sage & gold", "#eef1ea", "#2f3a2f", "#9a8a4a", "#dcd2a0")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.24, w: W * 0.6, h: H * 0.66 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); noise(c, W, H, 0.05);
        var cx = W / 2, g = gold(c, 0, 0, W, H, p);
        c.beginPath(); pointedArchPath(c, cx, W * 0.74, H * 0.34, H * 0.94, 0.5); c.closePath(); c.fillStyle = p.soft; c.fill();
        c.strokeStyle = g; c.lineWidth = 4 * u; c.stroke();
        c.beginPath(); pointedArchPath(c, cx, W * 0.7, H * 0.345, H * 0.925, 0.5); c.lineWidth = 1.5 * u; c.stroke();
        sprig(c, cx - 8 * u, H * 0.125, 120 * u, -2.6, g, 2 * u, 6); sprig(c, cx + 8 * u, H * 0.125, 120 * u, -0.54, g, 2 * u, 6);
        c.beginPath(); c.arc(cx, H * 0.122, 6 * u, 0, 7); c.fillStyle = g; c.fill();
      } },
    { id: "botanical", kind: ["wedding", "birthday"], tag: "Modern", name: "Botanical Line", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots,
      pal: [P("Sage", "#fbfbf7", "#2f3b31", "#7f9a7b", "#c3d4bd"), P("Eucalyptus", "#f4f6f4", "#26332d", "#5f8576", "#a9c7bb"), P("Terracotta", "#fbf6f1", "#43302a", "#c0704f", "#e9b9a0")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.17, w: W * 0.68, h: H * 0.7 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(11);
        [[0, 0, 0.7, 1], [W, H, 3.8, 1], [W, 0, 2.3, 0.7], [0, H, 5.4, 0.7]].forEach(function (k, i) {
          for (var j = 0; j < 5; j++) sprig(c, k[0] + (i % 2 ? -1 : 1) * 10 * u, k[1], (150 + r() * 120) * u * k[3], k[2] + (j - 2) * 0.22, j % 2 ? p.acc : mix(p.acc, p.ink, 0.25), 1.8 * u, 7, j % 2 ? rgba(p.acc2, 0.35) : null, r);
        });
        rect(c, 36 * u, 36 * u, W - 72 * u, H - 72 * u, 1.2 * u, rgba(p.acc, 0.6));
      } },
    { id: "deco-noir", kind: ["wedding", "birthday"], tag: "Art deco", name: "Deco Noir", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDiamond,
      pal: [P("Black & gold", "#121212", "#efe6d2", "#c9a24b", "#f3dc98"), P("Navy & gold", "#0f1c2e", "#eee5d2", "#c9a24b", "#f3dc98"), P("Emerald & gold", "#0d2a22", "#efe7d3", "#c9a24b", "#f3dc98")],
      box: function (W, H) { return { x: W * 0.18, y: H * 0.2, w: W * 0.64, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, mix(p.bg, "#ffffff", 0.06)); bg.addColorStop(1, p.bg); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        var g = gold(c, 0, 0, W, H, p), m = 40 * u;
        rect(c, m, m, W - 2 * m, H - 2 * m, 3 * u, g); rect(c, m + 14 * u, m + 14 * u, W - 2 * m - 28 * u, H - 2 * m - 28 * u, 1.2 * u, g);
        var f = 120 * u, i = m + 14 * u; decoFan(c, i, i, f, 1, 1, g, 1.6 * u); decoFan(c, W - i, i, f, -1, 1, g, 1.6 * u); decoFan(c, i, H - i, f, 1, -1, g, 1.6 * u); decoFan(c, W - i, H - i, f, -1, -1, g, 1.6 * u);
        c.save(); c.strokeStyle = g; c.lineWidth = 1.4 * u; var cx = W / 2;
        for (var k = 0; k < 9; k++) { var a = -Math.PI / 2 + (k - 4) * 0.16; c.beginPath(); c.moveTo(cx, H * 0.15); c.lineTo(cx + Math.cos(a) * 90 * u, H * 0.15 + Math.sin(a) * 90 * u); c.stroke(); }
        c.beginPath(); c.arc(cx, H * 0.15, 26 * u, Math.PI, 0); c.stroke(); c.restore();
      } },
    { id: "abstract-blooms", kind: ["wedding", "birthday"], tag: "Abstract", name: "Abstract Bloom", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat" }, rule: ruleDots, playfairNames: true,
      pal: [P("Clay & blush", "#fbf3ec", "#3c2a24", "#c86f4f", "#f1b9a4", "#e8c9a8"), P("Lilac & sand", "#f6f2f8", "#2f2840", "#8c6cb1", "#d6c4ea", "#e9d8b8"), P("Ocean & sand", "#f2f6f7", "#1d3340", "#3c7f96", "#a8d3df", "#ecd9b6")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.22, w: W * 0.68, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(23);
        var spots = [[0.05, 0.06, 0.32, p.acc], [0.95, 0.1, 0.22, p.soft], [0.9, 0.94, 0.34, p.acc2], [0.08, 0.92, 0.2, p.soft], [0.82, 0.38, 0.08, p.acc], [0.16, 0.58, 0.06, p.acc2]];
        spots.forEach(function (s, i) { c.beginPath(); blob(c, W * s[0], H * s[1], W * s[2], r, 9, 0.35); c.fillStyle = rgba(s[3], i % 2 ? 0.55 : 0.85); c.fill(); });
        c.save(); c.strokeStyle = p.ink; c.lineWidth = 1.6 * u; c.beginPath(); c.arc(W * 0.86, H * 0.86, W * 0.2, 2.4, 4.6); c.stroke();
        c.beginPath(); c.arc(W * 0.12, H * 0.13, W * 0.16, -0.4, 1.9); c.stroke(); c.restore();
        var vg = c.createRadialGradient(W / 2, H * 0.52, W * 0.18, W / 2, H * 0.52, W * 0.62); vg.addColorStop(0, rgba(p.bg, 0.92)); vg.addColorStop(0.7, rgba(p.bg, 0.6)); vg.addColorStop(1, rgba(p.bg, 0)); c.fillStyle = vg; c.fillRect(0, 0, W, H);
      } },
    { id: "vintage-parchment", kind: ["wedding", "nikah", "birthday"], tag: "Antique", name: "Vintage Parchment", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Cormorant" }, rule: ruleDiamond,
      pal: [P("Parchment", "#efe2c4", "#3d2b1a", "#8a5a2b", "#c79a5b"), P("Old rose", "#efdcd0", "#45261f", "#8e4a3c", "#c98c76"), P("Antique green", "#e6e3c8", "#2c3320", "#5f6d3a", "#a3ab74")],
      box: function (W, H) { return { x: W * 0.17, y: H * 0.17, w: W * 0.66, h: H * 0.68 }; },
      draw: function (c, W, H, p, u) {
        var g = c.createRadialGradient(W / 2, H / 2, W * 0.1, W / 2, H / 2, H * 0.75); g.addColorStop(0, mix(p.bg, "#ffffff", 0.35)); g.addColorStop(0.7, p.bg); g.addColorStop(1, mix(p.bg, p.ink, 0.35));
        c.fillStyle = g; c.fillRect(0, 0, W, H); var r = rng(5);
        for (var i = 0; i < 7; i++) { var x = r() * W, y = r() * H, rr = (40 + r() * 140) * u, s = c.createRadialGradient(x, y, 0, x, y, rr); s.addColorStop(0, rgba(p.ink, 0.06)); s.addColorStop(0.8, rgba(p.ink, 0.03)); s.addColorStop(1, rgba(p.ink, 0)); c.fillStyle = s; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
        noise(c, W, H, 0.12);
        var m = 46 * u, col = p.acc; rect(c, m, m, W - 2 * m, H - 2 * m, 2.4 * u, col); rect(c, m + 10 * u, m + 10 * u, W - 2 * m - 20 * u, H - 2 * m - 20 * u, 1 * u, col);
        var s2 = 170 * u, k = m + 18 * u; flourish(c, k, k, s2, 1, 1, col, 2 * u); flourish(c, W - k, k, s2, -1, 1, col, 2 * u); flourish(c, k, H - k, s2, 1, -1, col, 2 * u); flourish(c, W - k, H - k, s2, -1, -1, col, 2 * u);
        c.save(); c.strokeStyle = col; c.lineWidth = 1.8 * u; c.beginPath(); spiral(c, W / 2 - 26 * u, H * 0.12, 16 * u, 0, 1.2, -1); c.stroke(); c.beginPath(); spiral(c, W / 2 + 26 * u, H * 0.12, 16 * u, Math.PI, 1.2, 1); c.stroke();
        c.beginPath(); c.moveTo(W / 2 - 130 * u, H * 0.12); c.lineTo(W / 2 - 42 * u, H * 0.12); c.moveTo(W / 2 + 42 * u, H * 0.12); c.lineTo(W / 2 + 130 * u, H * 0.12); c.stroke(); c.restore();
      } },
    { id: "monogram", kind: ["wedding", "nikah"], tag: "Minimal", name: "Monogram Wreath", fonts: CLASSIC, rule: ruleDiamond, monogram: true,
      pal: [P("Pure white", "#ffffff", "#2b2b2b", "#a88a4f", "#e5d3a3"), P("Champagne", "#f5efe6", "#3a332c", "#a37f4a", "#e2c999"), P("Dusty blue", "#f1f4f7", "#22303d", "#6b86a3", "#bdcde0")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.42, w: W * 0.7, h: H * 0.5 }; },
      draw: function (c, W, H, p, u, st) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var cx = W / 2, cy = H * 0.23, R = W * 0.17, g = gold(c, cx - R, cy - R, cx + R, cy + R, p), r = rng(3);
        c.strokeStyle = g; c.lineWidth = 1.5 * u; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
        for (var i = 0; i < 18; i++) { var a = Math.PI * 0.62 + i / 18 * Math.PI * 1.76; if (i === 9) continue; sprig(c, cx + Math.cos(a) * R * 1.06, cy + Math.sin(a) * R * 1.06, 46 * u, a + Math.PI / 2 * (i < 9 ? 1 : -1) * 0.95, g, 1.3 * u, 3, rgba(p.acc2, 0.3), r); }
        var a1 = ((st.f.n1 || "A").trim()[0] || "A").toUpperCase(), a2 = ((st.f.n2 || "B").trim()[0] || "B").toUpperCase();
        c.fillStyle = p.ink; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "400 " + (R * 0.95) + "px " + st.fonts.script;
        c.fillText(a1, cx - R * 0.28, cy - R * 0.05); c.fillText(a2, cx + R * 0.3, cy + R * 0.12);
        c.font = "400 " + (R * 0.28) + "px " + st.fonts.serif; c.fillStyle = p.acc; c.fillText("&", cx + R * 0.02, cy + R * 0.02);
        rect(c, 30 * u, 30 * u, W - 60 * u, H - 60 * u, 1 * u, rgba(p.acc, 0.5));
      } },
    { id: "watercolour", kind: ["wedding", "birthday"], tag: "Abstract", name: "Watercolour Wash", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots,
      pal: [P("Peony", "#fffdfb", "#3a2a2d", "#d98c9b", "#f6c9c0", "#c7d9c6"), P("Lavender", "#fdfcff", "#2c2a3a", "#9c8bc9", "#d3c7ef", "#bfe0dd"), P("Sunset", "#fffcf7", "#3b2a20", "#e59a5c", "#f7cf8f", "#f3a6a0")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.22, w: W * 0.68, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(41), cols = [p.acc, p.acc2, p.soft];
        [[0.08, 0.05], [0.9, 0.95], [0.95, 0.12], [0.06, 0.88]].forEach(function (k, ki) {
          for (var i = 0; i < 26; i++) { var x = W * k[0] + (r() - 0.5) * W * 0.5, y = H * k[1] + (r() - 0.5) * H * 0.3, rr = (50 + r() * 150) * u * (ki > 1 ? 0.6 : 1), col = cols[(i + ki) % 3];
            var g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, rgba(col, 0.2)); g.addColorStop(0.65, rgba(col, 0.12)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.beginPath(); blob(c, x, y, rr, r, 8, 0.4); c.fill(); }
        });
        noise(c, W, H, 0.04);
      } },
    { id: "royal-velvet", kind: ["wedding", "nikah"], tag: "Royal", name: "Royal Velvet", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Cormorant" }, rule: ruleDiamond,
      pal: [P("Maroon & gold", "#5a1424", "#f6e9d2", "#c9a24b", "#f3dc98"), P("Plum & gold", "#3b1740", "#f3e7d8", "#c9a24b", "#f3dc98"), P("Royal blue & gold", "#14245a", "#f1e9d8", "#c9a24b", "#f3dc98")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.27, w: W * 0.6, h: H * 0.6 }; },
      draw: function (c, W, H, p, u, st) {
        var g0 = c.createRadialGradient(W / 2, H * 0.45, W * 0.1, W / 2, H / 2, H * 0.8); g0.addColorStop(0, mix(p.bg, "#ffffff", 0.12)); g0.addColorStop(1, mix(p.bg, "#000000", 0.35)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        c.save(); c.strokeStyle = rgba(p.acc2, 0.08); c.lineWidth = 1.2 * u; var s = 70 * u;
        for (var y = 0; y < H + s; y += s) for (var x = 0; x < W + s; x += s) { var ox = (Math.round(y / s) % 2) * s / 2; c.beginPath(); for (var q = 0; q < 4; q++) { var a = q * Math.PI / 2, qx = x + ox + Math.cos(a) * s * 0.22, qy = y + Math.sin(a) * s * 0.22; c.moveTo(qx + s * 0.14, qy); c.arc(qx, qy, s * 0.14, 0, 7); } c.stroke(); }
        c.restore();
        var g = gold(c, 0, 0, W, H, p), m = 38 * u; rect(c, m, m, W - 2 * m, H - 2 * m, 3.5 * u, g); rect(c, m + 12 * u, m + 12 * u, W - 2 * m - 24 * u, H - 2 * m - 24 * u, 1.2 * u, g);
        var k = m + 20 * u, fs = 150 * u; flourish(c, k, k, fs, 1, 1, g, 2.2 * u); flourish(c, W - k, k, fs, -1, 1, g, 2.2 * u); flourish(c, k, H - k, fs, 1, -1, g, 2.2 * u); flourish(c, W - k, H - k, fs, -1, -1, g, 2.2 * u);
        var cx = W / 2, cy = H * 0.15; c.save(); c.strokeStyle = g; c.lineWidth = 2 * u; c.beginPath(); c.arc(cx, cy, 52 * u, 0, 7); c.stroke(); c.beginPath(); c.arc(cx, cy, 44 * u, 0, 7); c.stroke();
        if (st && st.f && !(KIND === "nikah" && st.f.bism)) initials(c, st.f, cx, cy + 2 * u, 30 * u, st.fonts.script, g);
        c.beginPath(); c.moveTo(cx - 38 * u, cy - 62 * u); c.lineTo(cx - 24 * u, cy - 88 * u); c.lineTo(cx - 10 * u, cy - 70 * u); c.lineTo(cx, cy - 96 * u); c.lineTo(cx + 10 * u, cy - 70 * u); c.lineTo(cx + 24 * u, cy - 88 * u); c.lineTo(cx + 38 * u, cy - 62 * u); c.closePath(); c.fillStyle = g; c.fill(); c.restore();
      }, crest: true },

    /* ---- Nikah / Shadi ---- */
    { id: "mihrab", kind: ["nikah", "ramadan", "eid"], tag: "Islamic", name: "Mihrab Arch", fonts: CLASSIC, rule: ruleStar,
      pal: [P("Ivory & gold", "#f7f1e5", "#2e2a24", "#a8843c", "#e7cf8e", "#ece1c9"), P("Blush & gold", "#f6e9e4", "#3b2a2a", "#b0803f", "#ecc995", "#efd9cf"), P("Mint & gold", "#ecf3ee", "#233229", "#9a8442", "#e2cf91", "#d9e8dd")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.3, w: W * 0.6, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.soft; c.fillRect(0, 0, W, H); starField(c, W, H, 90 * u, rgba(p.acc, 0.28), 1.2 * u);
        var cx = W / 2, g = gold(c, 0, 0, W, H, p);
        c.save(); c.beginPath(); pointedArchPath(c, cx, W * 0.76, H * 0.36, H * 0.95, 0.75); c.closePath(); c.fillStyle = p.bg; c.shadowColor = rgba(p.ink, 0.18); c.shadowBlur = 30 * u; c.fill(); c.restore();
        c.beginPath(); pointedArchPath(c, cx, W * 0.76, H * 0.36, H * 0.95, 0.75); c.closePath(); c.strokeStyle = g; c.lineWidth = 4 * u; c.stroke();
        c.beginPath(); pointedArchPath(c, cx, W * 0.72, H * 0.365, H * 0.935, 0.75); c.lineWidth = 1.4 * u; c.stroke();
        c.beginPath(); star8(c, cx, H * 0.105, 16 * u); c.fillStyle = g; c.fill();
        c.fillStyle = g; c.fillRect(W * 0.12 - 2 * u, H * 0.95, W * 0.76 + 4 * u, 6 * u);
      } },
    { id: "emerald-girih", kind: ["nikah", "ramadan", "eid"], tag: "Islamic", name: "Emerald Girih", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleStar,
      pal: [P("Emerald", "#0e3b2e", "#183027", "#c9a24b", "#f3dc98", "#f8f2e4"), P("Midnight", "#122038", "#1b2640", "#c9a24b", "#f3dc98", "#f7f2e6"), P("Teal", "#0f3d43", "#163a3e", "#c9a24b", "#f3dc98", "#f5f0e2")],
      inner: true,
      box: function (W, H) { return { x: W * 0.17, y: H * 0.2, w: W * 0.66, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); starField(c, W, H, 70 * u, rgba(p.acc2, 0.12), 1 * u);
        var g = gold(c, 0, 0, W, H, p), m = W * 0.08;
        c.fillStyle = p.soft; c.fillRect(m, m * 1.9, W - 2 * m, H - m * 3.8); rect(c, m, m * 1.9, W - 2 * m, H - m * 3.8, 3 * u, g); rect(c, m + 10 * u, m * 1.9 + 10 * u, W - 2 * m - 20 * u, H - m * 3.8 - 20 * u, 1 * u, g);
        girihBand(c, m, W - m, m * 0.95, 22 * u, g, null, 1.6 * u); girihBand(c, m, W - m, H - m * 0.95, 22 * u, g, null, 1.6 * u);
      } },
    { id: "mughal-jharokha", kind: ["nikah"], tag: "Shadi", name: "Mughal Jharokha", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Cormorant" }, rule: ruleDiamond,
      pal: [P("Crimson & gold", "#7a1020", "#3d0a12", "#b8862f", "#f6df9e", "#fbf3e3"), P("Rani pink & gold", "#a3134f", "#4a0a26", "#b8862f", "#f6df9e", "#fdf4e6"), P("Marigold & maroon", "#e08a12", "#3e1210", "#6e1420", "#b2453a", "#fdf3df")],
      inner: true,
      box: function (W, H) { return { x: W * 0.22, y: H * 0.33, w: W * 0.56, h: H * 0.57 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, mix(p.bg, "#ffffff", 0.1)); g0.addColorStop(1, mix(p.bg, "#000000", 0.25)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var g = gold(c, 0, 0, W, H, p), cx = W / 2, r = rng(9);
        c.save(); c.fillStyle = rgba(p.acc2, 0.18); for (var i = 0; i < 160; i++) { var x = r() * W, y = r() * H; c.beginPath(); c.arc(x, y, (1 + r() * 2.2) * u, 0, 7); c.fill(); } c.restore();
        c.beginPath(); scallopArchPath(c, cx, W * 0.78, H * 0.36, H * 0.96, 9); c.closePath(); c.fillStyle = p.soft; c.fill(); c.strokeStyle = g; c.lineWidth = 5 * u; c.stroke();
        c.beginPath(); scallopArchPath(c, cx, W * 0.73, H * 0.37, H * 0.945, 9); c.lineWidth = 1.5 * u; c.stroke();
        for (var k = 0; k < 2; k++) { var x0 = k ? W * 0.915 : W * 0.085; c.fillStyle = g; c.fillRect(x0 - 9 * u, H * 0.3, 18 * u, H * 0.66); c.beginPath(); c.arc(x0, H * 0.29, 16 * u, 0, 7); c.fill(); }
        lantern(c, cx, H * 0.04, 34 * u, p, 0);
        c.fillStyle = g; c.fillRect(0, H * 0.96, W, H * 0.04);
      } },
    { id: "crescent-night", kind: ["nikah", "ramadan", "eid"], tag: "Islamic", name: "Crescent Night", fonts: CLASSIC, rule: ruleStar,
      pal: [P("Midnight blue", "#0b1a3a", "#f3ead5", "#d4af5a", "#f7e3a6"), P("Deep purple", "#24123d", "#f2e9d8", "#d4af5a", "#f7e3a6"), P("Night teal", "#082f37", "#f0ead8", "#d4af5a", "#f7e3a6")],
      box: function (W, H) { return { x: W * 0.17, y: H * 0.3, w: W * 0.66, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, mix(p.bg, "#000000", 0.35)); g0.addColorStop(1, mix(p.bg, "#ffffff", 0.08)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var r = rng(77); c.fillStyle = p.acc2;
        for (var i = 0; i < 90; i++) { c.globalAlpha = 0.3 + r() * 0.7; c.beginPath(); c.arc(r() * W, r() * H * 0.95, (0.8 + r() * 2.2) * u, 0, 7); c.fill(); } c.globalAlpha = 1;
        crescent(c, W * 0.78, H * 0.13, 64 * u, p.acc2);
        [[0.16, 0.07, 30], [0.3, 0.03, 22], [0.5, 0.05, 26]].forEach(function (k) { lantern(c, W * k[0], H * k[1] + k[2] * 3 * u, k[2] * u, p, H * k[1] + k[2] * 3 * u); });
        var gg = gold(c, 0, 0, W, H, p); c.save(); c.strokeStyle = gg; c.lineWidth = 1.2 * u; c.beginPath(); for (var x = 0; x < W; x += 60 * u) { c.moveTo(x, H * 0.93); c.lineTo(x + 30 * u, H * 0.9); c.lineTo(x + 60 * u, H * 0.93); } c.stroke();
        c.fillStyle = mix(p.bg, "#000000", 0.35); c.fillRect(0, H * 0.93, W, H * 0.07); c.fillStyle = gg; c.fillRect(0, H * 0.93, W, 2 * u); c.restore();
      } },
    { id: "mehndi-mandala", kind: ["nikah", "birthday"], tag: "Mehndi", name: "Mehndi Mandala", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots,
      pal: [P("Henna green & marigold", "#fff6e5", "#3a2a12", "#2f6b3a", "#e7a531", "#f6d98d"), P("Saffron & pink", "#fff3e6", "#3d1a1a", "#d14a74", "#f1a23a", "#f9d0b4"), P("Teal & gold", "#f3faf8", "#163330", "#1e7a70", "#d2a346", "#cfe9e3")],
      box: function (W, H) { return { x: W * 0.18, y: H * 0.36, w: W * 0.64, h: H * 0.56 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H);
        mandala(c, W / 2, 0, W * 0.48, p.acc, rgba(p.acc2, 0.35), 1.6 * u, 5);
        mandala(c, 0, H, W * 0.26, rgba(p.acc, 0.6), rgba(p.acc2, 0.25), 1.3 * u, 3); mandala(c, W, H, W * 0.26, rgba(p.acc, 0.6), rgba(p.acc2, 0.25), 1.3 * u, 3);
        c.save(); c.strokeStyle = p.acc2; c.lineWidth = 2 * u; c.setLineDash([2 * u, 10 * u]); c.lineCap = "round"; rect(c, 28 * u, 28 * u, W - 56 * u, H - 56 * u, 3 * u, p.acc2); c.restore();
      } },
    { id: "pearl-calligraphy", kind: ["nikah", "ramadan", "eid"], tag: "Minimal", name: "Pearl Calligraphy", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleStar, bigBism: true,
      pal: [P("Pearl & gold", "#fbfaf7", "#2a2723", "#a8843c", "#e7cf8e"), P("Sand & bronze", "#f4ede2", "#2f261d", "#8b6a3e", "#d1b083"), P("Pearl & emerald", "#f8faf8", "#1f2b25", "#2b6b52", "#7fb39d")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.29, w: W * 0.68, h: H * 0.63 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var g = gold(c, 0, 0, W, H, p);
        var m = 34 * u; rect(c, m, m, W - 2 * m, H - 2 * m, 1.4 * u, g);
        [[m, m], [W - m, m], [m, H - m], [W - m, H - m]].forEach(function (q) { c.beginPath(); star8(c, q[0], q[1], 14 * u); c.fillStyle = p.bg; c.fill(); c.strokeStyle = g; c.lineWidth = 1.4 * u; c.stroke(); });
        c.save(); c.globalAlpha = 0.07; mandala(c, W / 2, H * 0.6, W * 0.42, p.acc, null, 1.2 * u, 4); c.restore();
      } },
    { id: "arabesque", kind: ["nikah", "wedding", "ramadan", "eid"], tag: "Islamic", name: "Arabesque Medallion", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleStar,
      pal: [P("Turquoise & gold", "#eaf4f3", "#173835", "#1b7f78", "#d4a84b", "#cfe7e4"), P("Cream & navy", "#f7f2e8", "#1c2741", "#243b73", "#c59a45", "#e6ddcb"), P("Rose & gold", "#f8eef0", "#3b2028", "#a14a62", "#d2a24f", "#f0d9de")],
      box: function (W, H) { return { x: W * 0.19, y: H * 0.29, w: W * 0.62, h: H * 0.6 }; },
      draw: function (c, W, H, p, u, st) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var cx = W / 2;
        var g = gold(c, 0, 0, W, H, { acc: p.acc2, acc2: mix(p.acc2, "#ffffff", 0.4) });
        c.save(); c.globalAlpha = 0.5; starField(c, W, H * 0.06, 50 * u, p.acc, 1 * u); c.translate(0, H * 0.94); starField(c, W, H * 0.06, 50 * u, p.acc, 1 * u); c.restore();
        c.fillStyle = p.acc; c.fillRect(0, H * 0.06, W, 3 * u); c.fillRect(0, H * 0.94 - 3 * u, W, 3 * u);
        c.save(); c.beginPath(); c.ellipse(cx, H * 0.17, W * 0.2, H * 0.085, 0, 0, 7); c.fillStyle = p.acc; c.fill(); c.strokeStyle = g; c.lineWidth = 3 * u; c.stroke();
        c.beginPath(); c.ellipse(cx, H * 0.17, W * 0.18, H * 0.073, 0, 0, 7); c.lineWidth = 1 * u; c.stroke(); c.restore();
        if (KIND === "eid" || KIND === "ramadan") { crescent(c, cx - 8 * u, H * 0.172, 30 * u, mix(p.bg, "#ffffff", 0.75)); c.save(); c.beginPath(); star5(c, cx + 26 * u, H * 0.158, 9 * u, 0); c.fillStyle = mix(p.bg, "#ffffff", 0.75); c.fill(); c.restore(); }
        else if (!(st.f.bism && KIND === "nikah")) initials(c, st.f, cx, H * 0.172, 52 * u, st.fonts.script, mix(p.bg, "#ffffff", 0.6));
        var fs = 120 * u; flourish(c, 40 * u, H * 0.06 + 20 * u, fs, 1, 1, p.acc, 1.8 * u); flourish(c, W - 40 * u, H * 0.06 + 20 * u, fs, -1, 1, p.acc, 1.8 * u); flourish(c, 40 * u, H * 0.94 - 20 * u, fs, 1, -1, p.acc, 1.8 * u); flourish(c, W - 40 * u, H * 0.94 - 20 * u, fs, -1, -1, p.acc, 1.8 * u);
      }, medallionBism: true },

    /* ---- Ramadan & Eid ---- */
    { id: "fanoos-lanterns", kind: ["ramadan", "eid"], tag: "Lanterns", name: "Fanoos Lanterns", fonts: CLASSIC, rule: ruleStar,
      pal: [P("Midnight teal", "#0a2a33", "#f4ecd8", "#d4af5a", "#f7e3a6"), P("Royal navy", "#0d1838", "#f3ead6", "#d4af5a", "#f7e3a6"), P("Aubergine", "#2a1033", "#f5e9ef", "#d9b25f", "#f6dea7")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.42, w: W * 0.7, h: H * 0.5 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, mix(p.bg, "#000000", 0.4)); g0.addColorStop(1, mix(p.bg, "#ffffff", 0.06)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var r = rng(61); c.fillStyle = p.acc2; for (var i = 0; i < 70; i++) { c.globalAlpha = 0.2 + r() * 0.6; c.beginPath(); c.arc(r() * W, r() * H, (0.6 + r() * 1.8) * u, 0, 7); c.fill(); } c.globalAlpha = 1;
        var gl = [["#e8475a", "#f6c04d", "#3fb6a8"], ["#4a7de0", "#f6c04d", "#e8475a"], ["#3fb6a8", "#e88a3a", "#9b5de5"]];
        [[0.2, 0.06, 30, 0], [0.38, 0.13, 40, 1], [0.62, 0.05, 34, 2], [0.8, 0.15, 42, 0], [0.5, 0.21, 22, 1]].forEach(function (k) { fanoos(c, W * k[0], H * k[1], k[2] * u, p, gl[k[3]], H * k[1] + 10 * u); });
        crescent(c, W * 0.88, H * 0.06, 34 * u, p.acc2);
        var gg = gold(c, 0, 0, W, H, p); c.save(); c.strokeStyle = gg; c.lineWidth = 1.5 * u; c.beginPath(); c.moveTo(W * 0.12, H * 0.385); c.lineTo(W * 0.88, H * 0.385); c.stroke(); c.restore();
      } },
    { id: "mosque-dusk", kind: ["ramadan", "eid"], tag: "Mosque", name: "Mosque at Dusk", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleStar,
      pal: [P("Sunset", "#2b1548", "#fff4e6", "#f2b45a", "#ffd88a", "#f07c6a"), P("Desert dawn", "#3a1d2e", "#fff3ea", "#f0a35e", "#ffd6a0", "#e86a7a"), P("Blue hour", "#0f2147", "#eef3ff", "#9ec5ff", "#e8f0ff", "#6f8de0")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.1, w: W * 0.72, h: H * 0.5 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, mix(p.bg, "#000000", 0.35)); g0.addColorStop(0.55, p.bg); g0.addColorStop(0.8, p.soft); g0.addColorStop(1, p.acc); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var sun = c.createRadialGradient(W / 2, H * 0.86, 0, W / 2, H * 0.86, W * 0.55); sun.addColorStop(0, rgba(p.acc2, 0.85)); sun.addColorStop(1, rgba(p.acc2, 0)); c.fillStyle = sun; c.fillRect(0, H * 0.4, W, H * 0.6);
        var r = rng(17); c.fillStyle = "#ffffff"; for (var i = 0; i < 60; i++) { c.globalAlpha = 0.25 + r() * 0.6; c.beginPath(); c.arc(r() * W, r() * H * 0.45, (0.6 + r() * 1.6) * u, 0, 7); c.fill(); } c.globalAlpha = 1;
        crescent(c, W * 0.8, H * 0.08, 30 * u, "#fff4d2");
        var dark = mix(p.bg, "#000000", 0.55);
        mosque(c, W * 0.18, H * 0.96, 70 * u, mix(dark, p.bg, 0.35)); mosque(c, W * 0.84, H * 0.97, 62 * u, mix(dark, p.bg, 0.35));
        mosque(c, W * 0.5, H, 150 * u, dark, p.acc2);
        c.fillStyle = dark; c.fillRect(0, H * 0.985, W, H * 0.02);
      } },
    { id: "papercut-arches", kind: ["ramadan", "eid", "nikah"], tag: "Paper-cut", name: "Paper-cut Arches", fonts: CLASSIC, rule: ruleStar,
      pal: [P("Emerald layers", "#0f4a3a", "#173a30", "#d4af5a", "#f4dea0", "#2f7a62"), P("Sapphire layers", "#162a63", "#18264a", "#d4af5a", "#f4dea0", "#3b5aa8"), P("Rose layers", "#7a2240", "#4a1426", "#e3b65e", "#f6dca3", "#b04a6b")],
      box: function (W, H) { return { x: W * 0.22, y: H * 0.36, w: W * 0.56, h: H * 0.52 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = mix(p.bg, "#000000", 0.25); c.fillRect(0, 0, W, H);
        var cols = [p.bg, mix(p.bg, p.soft, 0.35), mix(p.bg, p.soft, 0.7), p.soft, mix(p.soft, "#ffffff", 0.25)], n = 5;
        var glow = c.createRadialGradient(W / 2, H * 0.6, 0, W / 2, H * 0.6, W * 0.5); glow.addColorStop(0, rgba(p.acc2, 0.5)); glow.addColorStop(1, rgba(p.acc2, 0)); c.fillStyle = glow; c.fillRect(0, 0, W, H);
        c.save(); c.beginPath(); pointedArchPath(c, W / 2, W * 0.54, H * 0.46, H + 10, 0.72); c.closePath(); c.fillStyle = mix(p.soft, "#ffffff", 0.88); c.fill(); c.restore();
        for (var i = n - 1; i >= 0; i--) { // deepest layer (smallest opening) first, front layer last
          var aw = W * (0.94 - i * 0.1), sy = H * (0.3 + i * 0.04);
          c.save(); c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 30 * u; c.shadowOffsetY = 10 * u;
          c.beginPath(); c.rect(-20, -20, W + 40, H + 40); pointedArchPath(c, W / 2, aw, sy, H + 40, 0.72); c.closePath();
          c.fillStyle = cols[i]; c.fill("evenodd"); c.restore();
        }
        var gg = gold(c, 0, 0, W, H, p); c.save(); c.beginPath(); pointedArchPath(c, W / 2, W * 0.54 - 2 * u, H * 0.46, H + 10, 0.72); c.strokeStyle = gg; c.lineWidth = 2 * u; c.stroke(); c.restore();
        crescent(c, W / 2, H * 0.11, 26 * u, p.acc2); c.save(); c.beginPath(); star5(c, W / 2 + 30 * u, H * 0.085, 8 * u, 0); c.fillStyle = p.acc2; c.fill(); c.restore();
      } },
    { id: "star-rosette", kind: ["ramadan", "eid", "nikah"], tag: "Geometric", name: "Star Rosette", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleStar,
      pal: [P("Emerald & gold", "#0d3b2e", "#f5edd9", "#d4af5a", "#f6e0a0"), P("Maroon & gold", "#4d0f1e", "#f7ebd8", "#d4af5a", "#f6e0a0"), P("Ivory & teal", "#f8f3e8", "#173a3a", "#1f7a74", "#8fcfc7")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.43, w: W * 0.7, h: H * 0.5 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createRadialGradient(W / 2, H * 0.22, 0, W / 2, H * 0.4, H * 0.8); g0.addColorStop(0, mix(p.bg, lum(p.bg) < 0.5 ? "#ffffff" : "#000000", 0.08)); g0.addColorStop(1, p.bg); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        c.save(); c.globalAlpha = 0.5; starField(c, W, H, 80 * u, rgba(p.acc, 0.3), 0.8 * u); c.restore();
        var g = gold(c, 0, 0, W, H, p); rosette(c, W / 2, H * 0.22, W * 0.2, g, rgba(p.acc, 0.08), 1.6 * u);
        rect(c, 30 * u, 30 * u, W - 60 * u, H - 60 * u, 1.5 * u, g);
        [[30, 30], [W / u - 30, 30], [30, H / u - 30], [W / u - 30, H / u - 30]].forEach(function (q) { c.beginPath(); star8(c, q[0] * u, q[1] * u, 12 * u); c.fillStyle = p.bg; c.fill(); c.strokeStyle = g; c.lineWidth = 1.4 * u; c.stroke(); });
      } },
    { id: "zellige", kind: ["ramadan", "eid", "nikah"], tag: "Moroccan", name: "Moroccan Zellige", fonts: CLASSIC, rule: ruleStar, inner: true,
      pal: [P("Fez blue", "#f7f2e6", "#1d2b45", "#1f4f9c", "#e9b949", "#2a8c82"), P("Marrakech", "#fbf3ea", "#3a1d14", "#b8452a", "#e9b949", "#2a7a52"), P("Mint & gold", "#f5f8f2", "#1d3329", "#2e8b6f", "#d8aa45", "#e07a5f")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.17, w: W * 0.6, h: H * 0.66 }; },
      draw: function (c, W, H, p, u) {
        var band = W * 0.11; zelligeBand(c, W, H, band, ["#ffffff", p.acc, p.soft, p.acc2], "rgba(255,255,255,.9)");
        c.fillStyle = p.bg; c.fillRect(band, band, W - 2 * band, H - 2 * band);
        var g = gold(c, 0, 0, W, H, { acc: p.acc2, acc2: mix(p.acc2, "#ffffff", 0.4) });
        rect(c, band, band, W - 2 * band, H - 2 * band, 4 * u, g); rect(c, band + 12 * u, band + 12 * u, W - 2 * band - 24 * u, H - 2 * band - 24 * u, 1.2 * u, p.acc);
        c.save(); c.beginPath(); pointedArchPath(c, W / 2, W * 0.5, H * 0.32, H * 0.86, 0.75); c.strokeStyle = rgba(p.acc, 0.25); c.lineWidth = 1.2 * u; c.stroke(); c.restore();
      } },
    { id: "qamariya", kind: ["ramadan", "eid"], tag: "Stained glass", name: "Qamariya Window", fonts: CLASSIC, rule: ruleStar,
      pal: [P("Sandstone", "#efe3cf", "#3a2b1c", "#a6742f", "#e2bf7a"), P("Night prayer", "#14213d", "#f1ead8", "#d4af5a", "#f6e0a0"), P("Pearl", "#f7f4ee", "#2b2a2a", "#8c7a5b", "#d7c39a")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.5, w: W * 0.7, h: H * 0.44 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); noise(c, W, H, 0.06);
        var cx = W / 2, ww = W * 0.44, sy = H * 0.2, by = H * 0.44, jewels = ["#e84855", "#f9a03f", "#3bb273", "#2d7dd2", "#7768ae", "#f6d55c"], r = rng(13);
        c.save(); c.beginPath(); pointedArchPath(c, cx, ww, sy, by, 0.7); c.closePath(); c.clip();
        c.fillStyle = mix(p.bg, "#000000", 0.25); c.fillRect(0, 0, W, H);
        var cr = 15 * u; for (var y = H * 0.02; y < by; y += cr * 1.8) for (var x = cx - ww; x < cx + ww; x += cr * 1.8) { var ox = Math.round(y / (cr * 1.8)) % 2 ? cr * 0.9 : 0;
          c.beginPath(); c.arc(x + ox, y, cr * 0.78, 0, 7); c.fillStyle = rgba(jewels[Math.floor(r() * jewels.length)], 0.85); c.fill(); c.strokeStyle = p.acc2; c.lineWidth = 2.2 * u; c.stroke(); }
        c.restore();
        var gg = gold(c, 0, 0, W, H, p); c.beginPath(); pointedArchPath(c, cx, ww, sy, by, 0.7); c.closePath(); c.strokeStyle = gg; c.lineWidth = 7 * u; c.stroke();
        c.save(); c.globalCompositeOperation = lum(p.bg) < 0.5 ? "screen" : "multiply";
        jewels.forEach(function (j, i) { var x0 = cx - ww * 0.4 + i * ww * 0.16, g = c.createLinearGradient(0, by, 0, H); g.addColorStop(0, rgba(j, 0.22)); g.addColorStop(1, rgba(j, 0));
          c.fillStyle = g; c.beginPath(); c.moveTo(x0, by); c.lineTo(x0 + ww * 0.16, by); c.lineTo(x0 + ww * 0.4 + i * 10 * u, H); c.lineTo(x0 - ww * 0.1 + i * 10 * u, H); c.closePath(); c.fill(); });
        c.restore();
        c.fillStyle = gg; c.fillRect(cx - ww / 2 - 18 * u, by, ww + 36 * u, 10 * u);
      } },
    { id: "moon-phases", kind: ["ramadan", "eid"], tag: "Minimal", name: "Moon Phases", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots,
      pal: [P("Pearl & gold", "#fbfaf6", "#26231f", "#b8933f", "#ead190"), P("Midnight & silver", "#0e1424", "#eef1f6", "#c9d1de", "#ffffff"), P("Sage & gold", "#eef2ea", "#25302a", "#a58a45", "#e0cc8e")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.3, w: W * 0.7, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var g = gold(c, 0, 0, W, H, p), dark = mix(p.bg, p.ink, 0.1);
        var N = 9; for (var i = 0; i < N; i++) { var t = i / (N - 1), a = Math.PI * (1.15 + t * 0.7), x = W / 2 + Math.cos(a) * W * 0.42, y = H * 0.3 + Math.sin(a) * W * 0.22, k = -1 + 2 * (1 - Math.abs(t - 0.5) * 2);
          moonPhase(c, x, y, (i === 4 ? 30 : 18) * u, k, p.acc2, dark); c.beginPath(); c.arc(x, y, (i === 4 ? 30 : 18) * u, 0, 7); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.stroke(); }
        c.save(); c.strokeStyle = g; c.lineWidth = 1 * u; c.setLineDash([3 * u, 7 * u]); c.beginPath(); c.arc(W / 2, H * 0.3, W * 0.42, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.restore();
        rect(c, 34 * u, 34 * u, W - 68 * u, H - 68 * u, 1 * u, rgba(p.acc, 0.6));
      } },
    { id: "festive-bunting", kind: ["eid", "ramadan", "birthday"], tag: "Family", name: "Festive Bunting", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat", display: "Fredoka" }, rule: ruleDots,
      pal: [P("Sweet mint", "#f1fbf7", "#1f3a33", "#2fae8f", "#f7b733", "#f25f5c"), P("Candy pink", "#fff3f6", "#3d1f2c", "#e8578a", "#ffc94a", "#5ab0e8"), P("Sunny", "#fffaeb", "#3a2f14", "#f29e1f", "#3fb0a1", "#e9576a")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.3, w: W * 0.72, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var cols = [p.acc, p.acc2, p.soft, mix(p.acc, p.acc2, 0.5)];
        bunting(c, -10 * u, W + 10 * u, H * 0.03, 40 * u, 11, cols, u); bunting(c, -10 * u, W + 10 * u, H * 0.1, 30 * u, 9, cols.slice().reverse(), u);
        var r = rng(4);
        [[0.14, 0.22, 1], [0.3, 0.17, 0], [0.7, 0.18, 1], [0.86, 0.24, 0]].forEach(function (k, i) { var x = W * k[0], y = H * k[1]; c.save(); c.strokeStyle = rgba(p.ink, 0.35); c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(x, H * 0.08); c.lineTo(x, y - 18 * u); c.stroke(); c.restore();
          if (k[2]) crescent(c, x, y, 18 * u, cols[i % 4]); else { c.beginPath(); star5(c, x, y, 16 * u, 0); c.fillStyle = cols[i % 4]; c.fill(); } });
        confetti(c, W, H, cols, 80, u, r, { x: W * 0.12, y: H * 0.28, w: W * 0.76, h: H * 0.66 });
      } },
    /* ---- Birthday ---- */
    { id: "confetti-pop", kind: ["birthday"], tag: "Fun", name: "Confetti Pop", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat", display: "Fredoka" }, rule: ruleDots,
      pal: [P("Party", "#fffaf2", "#24203a", "#ff5a7a", "#ffc93c", "#3ec1d3"), P("Pastel", "#fdf7ff", "#3a2e4a", "#c28bf0", "#ffb3c7", "#8fd6e8"), P("Bold", "#14122a", "#fff7e8", "#ff4d6d", "#ffd23f", "#2ec4b6")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.16, w: W * 0.72, h: H * 0.7 }; },
      draw: function (c, W, H, p, u, st) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(99);
        confetti(c, W, H, [p.acc, p.acc2, p.soft, mix(p.acc, p.acc2, 0.5)], 260, u * 1.3, r, st.box);
        c.save(); c.lineWidth = 5 * u; c.lineCap = "round"; [[p.acc, 0.1], [p.acc2, 0.9], [p.soft, 0.95]].forEach(function (k, i) { c.strokeStyle = k[0]; c.beginPath(); for (var x = 0; x <= W; x += 8 * u) { var y = H * (i === 2 ? 0.08 : k[1]) + Math.sin(x / (40 * u) + i) * 18 * u; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); c.restore();
      } },
    { id: "balloons", kind: ["birthday"], tag: "Fun", name: "Balloon Bunch", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat", display: "Fredoka" }, rule: ruleDots,
      pal: [P("Sky", "#eaf6ff", "#1d2d44", "#ff6b6b", "#ffd93d", "#6bcBef"), P("Rose gold", "#fff3ef", "#3b2a2a", "#e8a598", "#f4d1a6", "#d98ca0"), P("Rainbow", "#fffdf6", "#25223b", "#ef476f", "#ffd166", "#06d6a0")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.38, w: W * 0.72, h: H * 0.54 }; },
      draw: function (c, W, H, p, u) {
        var g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, p.bg); g0.addColorStop(1, mix(p.bg, "#ffffff", 0.7)); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var cols = [p.acc, p.acc2, p.soft, mix(p.acc, p.soft, 0.5), mix(p.acc2, "#ffffff", 0.2)], pos = [[0.22, 0.17, 62], [0.4, 0.11, 70], [0.6, 0.14, 66], [0.78, 0.19, 60], [0.31, 0.27, 56], [0.69, 0.27, 58], [0.5, 0.24, 64]];
        pos.forEach(function (b, i) { balloon(c, W * b[0], H * b[1], b[2] * u, cols[i % cols.length], rgba(p.ink, 0.45)); });
      } },
    { id: "neon-glow", kind: ["birthday"], tag: "Modern", name: "Neon Glow", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat", display: "Fredoka" }, rule: ruleDots, glow: true,
      pal: [P("Pink & cyan", "#0c0b1a", "#f4f1ff", "#ff3dbb", "#3df2ff"), P("Purple & lime", "#0d0a1f", "#f5f2ff", "#a64dff", "#b8ff3d"), P("Orange & blue", "#0a1020", "#f4f6ff", "#ff8a3d", "#3d8bff")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.2, w: W * 0.7, h: H * 0.64 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H);
        c.save(); c.strokeStyle = rgba("#ffffff", 0.04); c.lineWidth = 1 * u; for (var x = 0; x < W; x += 40 * u) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (var y = 0; y < H; y += 40 * u) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
        function glowStroke(col, f) { c.save(); c.strokeStyle = col; c.shadowColor = col; c.lineCap = "round"; c.lineJoin = "round"; [26, 10, 0].forEach(function (b, i) { c.shadowBlur = b * u; c.lineWidth = (i === 2 ? 3 : 5) * u; c.globalAlpha = i === 2 ? 1 : 0.7; c.beginPath(); f(); c.stroke(); }); c.restore(); }
        var m = 46 * u; glowStroke(p.acc, function () { if (c.roundRect) c.roundRect(m, m, W - 2 * m, H - 2 * m, 30 * u); else c.rect(m, m, W - 2 * m, H - 2 * m); });
        glowStroke(p.acc2, function () { star5(c, W * 0.18, H * 0.12, 26 * u, 0.2); }); glowStroke(p.acc2, function () { star5(c, W * 0.84, H * 0.88, 30 * u, -0.1); });
        glowStroke(p.acc2, function () { c.moveTo(W * 0.7, H * 0.1); for (var i = 0; i < 6; i++) c.lineTo(W * 0.7 + i * 18 * u, H * 0.1 + (i % 2 ? 14 : 0) * u); });
        glowStroke(p.acc, function () { c.arc(W * 0.15, H * 0.88, 22 * u, 0, 7); });
      } },
    { id: "memphis", kind: ["birthday"], tag: "Abstract", name: "Memphis Pop", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Montserrat", sans: "Montserrat", display: "Fredoka" }, rule: ruleDots,
      pal: [P("Classic", "#fff8ec", "#1d1b2f", "#ff5f6d", "#ffc371", "#43c6ac"), P("Candy", "#fff4fa", "#2d1b2f", "#ff77b7", "#7ad3ff", "#ffe66d"), P("Retro", "#f6f0e3", "#22223b", "#e76f51", "#2a9d8f", "#e9c46a")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.2, w: W * 0.68, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(15), cols = [p.acc, p.acc2, p.soft, p.ink];
        c.save(); c.fillStyle = rgba(p.ink, 0.25); for (var y = 30 * u; y < H * 0.2; y += 22 * u) for (var x = W * 0.62; x < W - 30 * u; x += 22 * u) { c.beginPath(); c.arc(x, y, 3 * u, 0, 7); c.fill(); } c.restore();
        var shapes = [[0.12, 0.1], [0.88, 0.3], [0.1, 0.72], [0.86, 0.86], [0.3, 0.92], [0.55, 0.06], [0.07, 0.4], [0.93, 0.58]];
        shapes.forEach(function (s, i) { var x = W * s[0], y = H * s[1], k = i % 4, col = cols[i % 3]; c.save(); c.translate(x, y); c.rotate(r() * 6);
          if (k === 0) { c.fillStyle = col; c.beginPath(); c.moveTo(0, -40 * u); c.lineTo(36 * u, 26 * u); c.lineTo(-36 * u, 26 * u); c.closePath(); c.fill(); }
          else if (k === 1) { c.strokeStyle = col; c.lineWidth = 7 * u; c.lineCap = "round"; c.beginPath(); for (var j = 0; j < 7; j++) c.lineTo(j * 14 * u - 42 * u, j % 2 ? -14 * u : 14 * u); c.stroke(); }
          else if (k === 2) { c.fillStyle = col; c.beginPath(); c.arc(0, 0, 40 * u, 0, Math.PI); c.fill(); c.strokeStyle = p.ink; c.lineWidth = 3 * u; c.stroke(); }
          else { c.strokeStyle = col; c.lineWidth = 7 * u; c.beginPath(); c.arc(0, 0, 30 * u, 0, 7); c.stroke(); }
          c.restore(); });
      } },
    { id: "gold-milestone", kind: ["birthday"], tag: "Luxury", name: "Golden Milestone", fonts: { script: "GreatVibes", serif: "Playfair", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDiamond, bigAge: true,
      pal: [P("Black & gold", "#111111", "#f3ead7", "#c9a24b", "#f3dc98"), P("Navy & gold", "#101b33", "#f1ead9", "#c9a24b", "#f3dc98"), P("Ivory & gold", "#faf6ee", "#2a241c", "#b08a3e", "#e9d39a")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.2, w: W * 0.7, h: H * 0.66 }; },
      draw: function (c, W, H, p, u, st) {
        var g0 = c.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, H * 0.8); g0.addColorStop(0, mix(p.bg, lum(p.bg) < 0.5 ? "#ffffff" : "#000000", 0.08)); g0.addColorStop(1, p.bg); c.fillStyle = g0; c.fillRect(0, 0, W, H);
        var g = gold(c, 0, 0, W, H, p), r = rng(31);
        c.save(); for (var i = 0; i < 120; i++) { c.fillStyle = rgba(r() < 0.5 ? p.acc : p.acc2, 0.25 + r() * 0.5); c.beginPath(); c.arc(r() * W, r() < 0.5 ? r() * H * 0.18 : H - r() * H * 0.16, (1 + r() * 4) * u, 0, 7); c.fill(); } c.restore();
        var age = (st.f.age || "").toString().trim();
        if (age) { c.save(); c.font = "600 " + (W * 0.62) + "px Cinzel"; c.textAlign = "center"; c.textBaseline = "middle"; c.globalAlpha = 0.13; c.fillStyle = g; c.fillText(age, W / 2, H * 0.47); c.restore(); }
        rect(c, 40 * u, 40 * u, W - 80 * u, H - 80 * u, 2 * u, g);
      } },
    { id: "kids-stars", kind: ["birthday"], tag: "Kids", name: "Starry Kids", fonts: { script: "Fredoka", serif: "Fredoka", caps: "Fredoka", sans: "Fredoka", display: "Fredoka" }, rule: ruleDots, kids: true,
      pal: [P("Bubblegum", "#fff0f6", "#3a2142", "#ff7eb6", "#ffd23f", "#7bdff2"), P("Ocean", "#eef9ff", "#163150", "#3aa0ff", "#ffcf56", "#7ee8c7"), P("Jungle", "#f3fbe9", "#24331a", "#5cb85c", "#ffb347", "#8fd3fe")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.2, w: W * 0.72, h: H * 0.64 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); var r = rng(8), cols = [p.acc, p.acc2, p.soft];
        for (var i = 0; i < 34; i++) { var x = r() * W, y = r() * H; if (x > W * 0.18 && x < W * 0.82 && y > H * 0.18 && y < H * 0.84) continue; c.beginPath(); star5(c, x, y, (12 + r() * 26) * u, r()); c.fillStyle = cols[i % 3]; c.fill(); }
        c.save(); c.fillStyle = "#ffffff"; c.globalAlpha = 0.9; [[0.18, 0.08], [0.78, 0.93]].forEach(function (k) { var x = W * k[0], y = H * k[1]; c.beginPath(); c.arc(x, y, 34 * u, 0, 7); c.arc(x + 36 * u, y - 10 * u, 42 * u, 0, 7); c.arc(x + 76 * u, y, 30 * u, 0, 7); c.fill(); }); c.restore();
        c.save(); c.strokeStyle = p.acc; c.lineWidth = 6 * u; c.setLineDash([18 * u, 14 * u]); c.lineCap = "round"; if (c.roundRect) { c.beginPath(); c.roundRect(30 * u, 30 * u, W - 60 * u, H - 60 * u, 40 * u); c.stroke(); } c.restore();
      } }
  ];
  var LIST = TPL.filter(function (t) { return t.kind.indexOf(KIND) >= 0; });

  /* ---------------- text ---------------- */
  var BISM = "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
  var FONT_PAIRS = { classic: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, elegant: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Cormorant" },
    modern: { script: "Playfair", serif: "Montserrat", caps: "Montserrat", sans: "Montserrat", italicNames: true }, royal: { script: "Cinzel", serif: "Cormorant", caps: "Cinzel", sans: "Cormorant" }, playful: { script: "Fredoka", serif: "Montserrat", caps: "Fredoka", sans: "Montserrat", display: "Fredoka" } };
  function ord(n) { n = parseInt(n, 10); if (!n) return ""; var s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  var LC = (window.ETB_I18N && ETB_I18N.lang) || "en", DLOC = { en: "en-GB", es: "es-ES", ar: "ar-EG" }[LC] || "en-GB";
  function fmtDate(v) { if (!v) return ""; var d = new Date(v + "T12:00:00"); if (isNaN(d)) return v; return d.toLocaleDateString(DLOC, { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  function fmtHijri(v) { if (!v) return ""; try { var d = new Date(v + "T12:00:00");
    if (LC === "ar") return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d);
    return new Intl.DateTimeFormat((LC === "es" ? "es" : "en-GB") + "-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d).replace(/ (AH|d\. H\.|H)$/, "") + " AH"; } catch (e) { return ""; } }
  function fmtTime(v) { if (!v) return ""; var a = v.split(":"), h = +a[0], m = a[1] || "00";
    if (LC === "es") return h + ":" + m + " h";
    if (LC === "ar") { var d = new Date(2000, 0, 1, h, +m); return d.toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" }); }
    return (h % 12 || 12) + (m === "00" ? "" : "." + m) + (h < 12 ? "am" : "pm"); }
  function ageOrd(n) { return LC === "en" ? ord(n) : String(n); }
  var AR_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  function arFont(l) { // Latin-only font roles -> matching Arabic face
    if (/GreatVibes|Pinyon|Playfair|Fredoka/.test(l.f)) return { f: "ArefRuqaa", w: 700 };
    if (/Cinzel/.test(l.f)) return { f: "ReemKufi", w: 600 };
    if (/Montserrat/.test(l.f)) return { f: "Tajawal", w: (l.w || 500) >= 600 ? 700 : 500 };
    return { f: "Amiri", w: (l.w || 400) >= 600 ? 700 : 400 };
  }

  function lines(st, t, p, F) {
    var f = st.f, L = [], acc = p.acc, ink = p.ink, soft = mix(p.ink, p.bg, 0.25);
    var nameF = t.playfairNames || F.italicNames ? { f: "Playfair", w: 700, i: 1 } : { f: F.script, w: F.script === "Cinzel" ? 600 : (F.script === "Fredoka" ? 600 : 400) };
    var nameS = F.script === "Cinzel" || F.script === "Fredoka" || nameF.f === "Playfair" ? 66 : 104;
    function A(o) { if (o.t != null && String(o.t).trim() !== "") L.push(o); }
    var when = [fmtDate(f.date), fmtTime(f.time)].filter(Boolean).join("  ·  ");
    if (KIND === "wedding") {
      A({ t: f.inv, f: F.serif, i: 1, w: 500, s: 30, c: soft, g: 26 });
      if (!t.monogram || true) { A({ t: f.n1, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS, c: ink, g: 2 }); A({ t: f.amp || "&", f: F.serif, i: 1, w: 500, s: 44, c: acc, g: 2 }); A({ t: f.n2, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS, c: ink, g: 24 }); }
      A({ t: f.req, f: F.serif, i: 1, w: 500, s: 28, c: soft, g: 22 });
      L.push({ rule: 1, g: 22 });
      A({ t: fmtDate(f.date).toUpperCase(), f: F.caps, w: 600, s: 30, c: acc, ls: 0.12, g: 8 });
      A({ t: f.time ? TT("at {t}", { t: fmtTime(f.time) }) : "", f: F.serif, w: 500, s: 28, c: ink, g: 18 });
      A({ t: (f.venue || "").toUpperCase(), f: F.caps, w: 600, s: 30, c: ink, ls: 0.08, g: 6 });
      A({ t: f.addr, f: F.serif, w: 500, s: 25, c: soft, g: 18 });
      A({ t: f.extra, f: F.serif, i: 1, w: 500, s: 27, c: ink, g: 18 });
      A({ t: f.rsvp, f: F.sans, w: 500, s: 19, c: soft, ls: 0.1, g: 0, up: 1 });
    } else if (KIND === "nikah") {
      if (f.bism && !t.medallionBism) A({ t: BISM, f: t.bigBism ? "ArefRuqaa" : "Amiri", w: 700, s: t.bigBism ? 76 : 50, c: acc, ar: 1, g: f.bismtr ? 4 : 20 });
      if (f.bism && f.bismtr) A({ t: TT("In the name of Allah, the Most Gracious, the Most Merciful"), f: F.serif, i: 1, w: 500, s: 21, c: soft, g: 20 });
      A({ t: f.intro, f: F.serif, i: 1, w: 500, s: 27, c: soft, g: 16 });
      A({ t: (f.evname || "").toUpperCase(), f: F.caps, w: 600, s: 36, c: acc, ls: 0.16, g: 18 });
      A({ t: f.n1, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS * 0.92, c: ink, g: 0 });
      A({ t: f.p1, f: F.serif, i: 1, w: 500, s: 21, c: soft, g: 6 });
      A({ t: f.amp || "&", f: F.serif, i: 1, w: 500, s: 40, c: acc, g: 4 });
      A({ t: f.n2, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS * 0.92, c: ink, g: 0 });
      A({ t: f.p2, f: F.serif, i: 1, w: 500, s: 21, c: soft, g: 18 });
      L.push({ rule: 1, g: 18 });
      A({ t: fmtDate(f.date).toUpperCase(), f: F.caps, w: 600, s: 28, c: acc, ls: 0.1, g: 4 });
      A({ t: f.hijri ? fmtHijri(f.date) : "", f: F.serif, i: 1, w: 500, s: 23, c: soft, g: 6 });
      A({ t: f.time ? TT("at {t}", { t: fmtTime(f.time) }) : "", f: F.serif, w: 500, s: 26, c: ink, g: 14 });
      A({ t: (f.venue || "").toUpperCase(), f: F.caps, w: 600, s: 28, c: ink, ls: 0.08, g: 4 });
      A({ t: f.addr, f: F.serif, w: 500, s: 23, c: soft, g: 14 });
      A({ t: f.extra, f: F.serif, i: 1, w: 500, s: 25, c: ink, g: 14 });
      A({ t: f.rsvp, f: F.sans, w: 500, s: 18, c: soft, ls: 0.1, g: 0, up: 1 });
    } else if (KIND === "eid" || KIND === "ramadan") {
      var heroS = t.bigBism ? 112 : 92;
      if (f.mode === "invite") {
        A({ t: f.hero, f: "ArefRuqaa", w: 700, s: heroS * 0.72, c: acc, ar: 1, g: 10 });
        A({ t: f.host, f: F.serif, i: 1, w: 500, s: 28, c: soft, g: 4 });
        A({ t: f.isub, f: F.serif, i: 1, w: 500, s: 26, c: soft, g: 10 });
        A({ t: f.ihead, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS * 0.86, c: ink, g: 18 });
        L.push({ rule: 1, g: 18 });
        A({ t: fmtDate(f.date).toUpperCase(), f: F.caps, w: 600, s: 28, c: acc, ls: 0.1, g: 4 });
        A({ t: f.hijri ? fmtHijri(f.date) : "", f: F.serif, i: 1, w: 500, s: 23, c: soft, g: 6 });
        A({ t: f.time ? TT("at {t}", { t: fmtTime(f.time) }) : "", f: F.serif, w: 500, s: 26, c: ink, g: 14 });
        A({ t: (f.venue || "").toUpperCase(), f: F.caps, w: 600, s: 28, c: ink, ls: 0.08, g: 4 });
        A({ t: f.addr, f: F.serif, w: 500, s: 23, c: soft, g: 14 });
        A({ t: f.imsg, f: F.serif, i: 1, w: 500, s: 25, c: ink, g: 14 });
        A({ t: f.rsvp, f: F.sans, w: 500, s: 18, c: soft, ls: 0.1, g: 0, up: 1 });
      } else {
        A({ t: f.hero, f: "ArefRuqaa", w: 700, s: heroS, c: acc, ar: 1, g: 2 });
        A({ t: f.greet, f: nameF.f, w: nameF.w, i: nameF.i, s: nameS * 1.02, c: ink, g: 6 });
        A({ t: f.yearline, f: F.caps, w: 600, s: 23, c: acc, ls: 0.22, g: 22, up: 1 });
        L.push({ rule: 1, g: 22 });
        A({ t: f.to, f: F.serif, i: 1, w: 500, s: 30, c: ink, g: 10 });
        A({ t: f.msg, f: F.serif, i: 1, w: 500, s: 29, c: soft, g: 20, wrap: 1 });
        A({ t: f.from, f: F.script, w: 400, s: 52, c: ink, g: 0 });
      }
    } else {
      var disp = F.display || (t.kids ? "Fredoka" : null);
      if (f.mode === "invite") {
        A({ t: f.ihead || TT("You're invited"), f: disp || F.caps, w: 600, s: disp ? 54 : 34, c: acc, ls: disp ? 0.02 : 0.16, g: 12, up: !disp });
        A({ t: f.sub, f: F.serif, i: !disp, w: 500, s: 28, c: soft, g: 10 });
        A({ t: f.name, f: disp || nameF.f, w: disp ? 600 : nameF.w, i: disp ? 0 : nameF.i, s: disp ? 84 : nameS * 1.05, c: ink, g: 6 });
        A({ t: f.age ? TT("{n} Birthday", { n: ageOrd(f.age) }) : "", f: disp || F.caps, w: 600, s: disp ? 44 : 34, c: acc, ls: disp ? 0 : 0.1, g: 22, up: !disp });
        L.push({ rule: 1, g: 22 });
        A({ t: fmtDate(f.date), f: F.sans, w: 700, s: 28, c: ink, g: 8 });
        A({ t: f.time ? fmtTime(f.time) + (f.endtime ? " – " + fmtTime(f.endtime) : "") : "", f: F.sans, w: 500, s: 26, c: ink, g: 14 });
        A({ t: f.venue, f: F.sans, w: 700, s: 27, c: ink, g: 4 });
        A({ t: f.addr, f: F.serif, w: 500, s: 24, c: soft, g: 16 });
        A({ t: f.imsg, f: F.serif, i: !disp, w: 500, s: 25, c: soft, g: 14 });
        A({ t: f.rsvp, f: F.sans, w: 500, s: 19, c: soft, ls: 0.08, g: 0, up: 1 });
      } else {
        A({ t: f.head || TT("Happy Birthday"), f: disp || nameF.f, w: disp ? 600 : nameF.w, i: disp ? 0 : nameF.i, s: disp ? 92 : nameS * 1.1, c: acc, g: 8 });
        A({ t: f.name, f: disp || F.serif, w: disp ? 600 : 700, s: disp ? 64 : 58, c: ink, g: 8 });
        if (!t.bigAge) A({ t: f.age ? TT("on your {n}", { n: ageOrd(f.age) }) : "", f: disp || F.caps, w: 600, s: disp ? 40 : 30, c: acc, ls: disp ? 0 : 0.14, g: 22, up: !disp });
        else A({ t: f.age ? (LC === "en" ? ord(f.age).toUpperCase() : TT("{n} years", { n: f.age })) : "", f: F.caps, w: 600, s: 34, c: acc, ls: 0.3, g: 22 });
        L.push({ rule: 1, g: 22 });
        A({ t: f.msg, f: F.serif, i: !disp, w: 500, s: 31, c: ink, g: 22, wrap: 1 });
        A({ t: f.from, f: disp || F.script, w: disp ? 600 : 400, s: disp ? 36 : 52, c: soft, g: 0 });
      }
    }
    return L;
  }
  function fontStr(l, size) { return (l.i ? "italic " : "") + (l.w || 400) + " " + size + "px " + l.f + (l.ar ? ", Amiri, Tajawal, serif" : ", serif"); }
  function wrapText(c, s, maxW) { var words = s.split(/\s+/), out = [], cur = ""; words.forEach(function (w) { var t = cur ? cur + " " + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; }
  function drawLines(c, L, box, u, scale, rule, p, glow, reveal) {
    var m1 = measure(c, L, box, u, scale), tot = m1.reduce(function (a, it) { return a + it.h + it.g; }, 0);
    if (tot < box.h * 0.78) { var grow = Math.min(1.45, box.h * 0.8 / tot); if (grow > 1.03) scale *= grow; }
    paint(c, measure(c, L, box, u, scale), box, u, rule, p, glow, reveal);
  }
  function measure(c, L, box, u, scale) {
    var items = [];
    L.forEach(function (l) {
      if (l.rule) { items.push({ rule: 1, h: 16 * u, g: l.g * u }); return; }
      if (!l.ar && AR_RE.test(String(l.t))) { var af = arFont(l); l = Object.assign({}, l, { f: af.f, w: af.w, i: 0, ar: 1, ls: 0, s: l.s * (af.f === "ArefRuqaa" && l.s > 60 ? 0.85 : 1) }); }
      if (l.ar) l = Object.assign({}, l, { ls: 0, i: 0 });
      var s = l.s * u * scale, t = l.up ? String(l.t).toUpperCase() : String(l.t);
      c.font = fontStr(l, s);
      var ls = (l.ls || 0) * s, parts = l.wrap ? wrapText(c, t, box.w) : t.split("\n");
      parts.forEach(function (pt, i) {
        var w = c.measureText(pt).width + ls * Math.max(0, pt.length - 1), sz = s;
        if (w > box.w) { sz = s * box.w / w; }
        var lh = sz * (/GreatVibes|Pinyon/.test(l.f) ? 1.18 : l.ar ? 1.55 : 1.28);
        items.push({ l: l, t: pt, sz: sz, h: lh, g: i === parts.length - 1 ? l.g * u * scale : 0, ls: (l.ls || 0) * sz });
      });
    });
    return items;
  }
  function paint(c, items, box, u, rule, p, glow, reveal) {
    var total = 0, idx = -1;
    items.forEach(function (it) { total += it.h + it.g; });
    var k = total > box.h ? box.h / total : 1, y = box.y + (box.h - total * k) / 2;
    items.forEach(function (it) {
      var h = it.h * k; idx++;
      var a = reveal == null ? 1 : Math.max(0, Math.min(1, (reveal - idx * 0.13) / 0.55));
      if (a <= 0) { y += h + it.g * k; return; }
      a = 1 - Math.pow(1 - a, 3); c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 14 * u);
      if (it.rule) { c.save(); c.translate(box.x + box.w / 2, 0); c.scale(a, 1); c.translate(-(box.x + box.w / 2), 0); rule(c, box.x + box.w / 2, y + h / 2, Math.min(box.w * 0.6, 260 * u), p.acc, u * k); c.restore(); c.restore(); y += h + it.g * k; return; }
      var sz = it.sz * k; c.font = fontStr(it.l, sz); c.fillStyle = it.l.c; c.textBaseline = "middle";
      c.direction = it.l.ar ? "rtl" : "ltr";
      var cx = box.x + box.w / 2, ty = y + h / 2;
      if (glow) { c.shadowColor = it.l.c === p.ink ? p.acc2 : it.l.c; c.shadowBlur = 18 * u; }
      if (it.ls > 0.5) { c.textAlign = "left"; var chars = Array.from(it.t), ws = chars.map(function (ch) { return c.measureText(ch).width; }), tw = ws.reduce(function (a, b) { return a + b; }, 0) + it.ls * k * (chars.length - 1), x = cx - tw / 2; chars.forEach(function (ch, i) { c.fillText(ch, x, ty); x += ws[i] + it.ls * k; }); }
      else { c.textAlign = "center"; c.fillText(it.t, cx, ty); }
      c.shadowBlur = 0; c.restore();
      y += h + it.g * k;
    });
    c.direction = "ltr";
  }

  /* ---------------- state ---------------- */
  var isPro = function () { return !!(window.ETBPro && ETBPro.isPro()); };
  var st = { tpl: LIST[0].id, pal: 0, theme: -1, fx: null, size: "portrait", f: {}, pro: { bg: "", ink: "", acc: "", font: "", photo: null, shape: "circle", scale: 100, shift: 0, credit: true } };
  var SIZES = { portrait: [2743, 3840, "5×7 in"], a5: [2716, 3840, "A5"], square: [3840, 3840, "Square"], story: [2160, 3840, "Story 9:16"] };
  var KEY = "etb-cards-" + KIND + (LC === "en" ? "" : "-" + LC);
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved && saved.f) { st.tpl = LIST.some(function (t) { return t.id === saved.tpl; }) ? saved.tpl : st.tpl; st.pal = saved.pal || 0; st.theme = saved.theme != null ? saved.theme : -1; st.fx = saved.fx || null; st.size = SIZES[saved.size] ? saved.size : "portrait"; } } catch (e) {}

  function readForm() {
    var f = {}; Array.prototype.forEach.call(form.elements, function (el) { if (!el.name || el.closest(".cd-pro")) return; if (el.type === "checkbox") f[el.name] = el.checked; else if (el.type === "radio") { if (el.checked) f[el.name] = el.value; } else f[el.name] = el.value; });
    if (KIND === "nikah") { var ev = form.elements.ev; f.evname = ev ? (ev.value === "custom" ? (f.evcustom || "") : TT(ev.options[ev.selectedIndex].getAttribute("data-head"))) : ""; }
    st.f = f;
  }
  function tplById(id) { return TPL.filter(function (t) { return t.id === id; })[0] || LIST[0]; }
  var THEMES = [
    P("Ivory gold", "#faf5ec", "#3a3027", "#b08a3e", "#ecd59c"), P("Blush rose", "#fbeeee", "#4a2f34", "#c0707e", "#f3c1c7"), P("Sage garden", "#f1f4ee", "#2c3a2e", "#6f8f6a", "#c4d7bd"),
    P("Lavender", "#f5f1fa", "#33294a", "#8a6dbd", "#d9caf0"), P("Sky blue", "#eef5fb", "#1f3247", "#4f86b8", "#bcd8ef"), P("Peach", "#fff3ea", "#4a2d1f", "#e08a5a", "#f8c9a6"),
    P("Mint", "#eefaf5", "#1d3a30", "#3aa17e", "#b3e6d1"), P("Champagne", "#f6efe3", "#3b3126", "#a88651", "#e3cc9e"), P("Lemon", "#fffbe8", "#3d3518", "#d4a017", "#f6e08a"),
    P("Midnight gold", "#0f1a33", "#f2ead8", "#d0aa55", "#f5dea0"), P("Emerald gold", "#0e3a2d", "#f2ead6", "#d0aa55", "#f5dea0"), P("Burgundy gold", "#5a1424", "#f6e8d6", "#d0aa55", "#f5dea0"),
    P("Royal plum", "#351640", "#f3e8f0", "#d7a7d9", "#f1d6f2"), P("Charcoal rose", "#1e1c1f", "#f4e9ea", "#e0a3ad", "#f6d2d8"), P("Ocean teal", "#0b3b42", "#e9f5f3", "#58c4b6", "#b9eee6"),
    P("Black & silver", "#121315", "#eceef2", "#aeb6c2", "#e6eaf0")
  ];
  function palette(t) {
    var p = Object.assign({}, st.theme >= 0 && THEMES[st.theme] ? THEMES[st.theme] : (t.pal[st.pal] || t.pal[0]));
    if (st.theme >= 0 && t.inner && lum(p.ink) > 0.5) { p.ink = mix(p.bg, "#000000", 0.55); p.soft = mix("#fffdf7", p.acc, 0.08); }
    if (st.theme >= 0 && t.inner && lum(p.soft) < 0.6) p.soft = mix("#fffdf7", p.acc, 0.08);
    if (isPro()) { if (st.pro.bg) { p.bg = st.pro.bg; p.soft = mix(st.pro.bg, p.acc, 0.12); } if (st.pro.ink) p.ink = st.pro.ink; if (st.pro.acc) { p.acc = st.pro.acc; p.acc2 = mix(st.pro.acc, "#ffffff", 0.45); } }
    return p;
  }
  function fontsFor(t) { var F = Object.assign({}, t.fonts); if (isPro() && st.pro.font && FONT_PAIRS[st.pro.font]) F = Object.assign({}, FONT_PAIRS[st.pro.font]); return F; }

  /* ---------------- render ---------------- */
  function render(c, W, H, opts) {
    opts = opts || {};
    var t = opts.tpl || tplById(st.tpl), p = opts.pal || palette(t), F = opts.fonts || fontsFor(t), u = Math.min(W / 1000, H / 1400);
    var box = t.box(W, H);
    if (W / H > 0.8) { box = { x: W / 2 - box.w * (H / 1.4 / W) / 2, y: box.y, w: box.w * (H / 1.4 / W), h: box.h }; }
    if (H / W > 1.6) { var bh = box.h; box = { x: box.x, y: box.y + (H - W * 1.4) * 0.15, w: box.w, h: bh * 1.12 }; }
    var ctx = { f: opts.f || st.f, fonts: F, box: box }, doBg = opts.layer !== "text", doText = opts.layer !== "bg";
    if (doBg) { c.save(); t.draw(c, W, H, p, u, ctx); c.restore(); }
    if (doBg && t.medallionBism && ctx.f.bism) { c.save(); c.font = "700 " + 42 * u + "px Amiri"; c.direction = "rtl"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = mix(p.bg, "#ffffff", 0.6); var bw = c.measureText(BISM).width, s = Math.min(1, W * 0.34 / bw); c.font = "700 " + 42 * u * s + "px Amiri"; c.fillText(BISM, W / 2, H * 0.17); c.restore(); }
    var pro = isPro() && !opts.thumb;
    if (pro && st.pro.photo) {
      var ph = st.pro.photo, r = W * 0.14, cx = W / 2, cy = box.y + r;
      if (doBg) { c.save(); c.beginPath(); if (st.pro.shape === "arch") { pointedArchPath(c, cx, r * 1.7, cy - r * 0.2, cy + r * 1.05, 0.5); c.closePath(); } else c.arc(cx, cy, r, 0, 7);
      c.save(); c.clip(); var sc = Math.max(r * 2.2 / ph.width, r * 2.4 / ph.height); c.drawImage(ph, cx - ph.width * sc / 2, cy - ph.height * sc / 2, ph.width * sc, ph.height * sc); c.restore();
      c.strokeStyle = gold(c, cx - r, cy - r, cx + r, cy + r, p); c.lineWidth = 5 * u; c.stroke(); c.restore(); }
      box = { x: box.x, y: box.y + r * 2 + 24 * u, w: box.w, h: box.h - r * 2 - 24 * u };
    }
    var scale = pro ? st.pro.scale / 100 : 1;
    if (pro && st.pro.shift) box = { x: box.x, y: box.y + st.pro.shift * H / 100, w: box.w, h: box.h };
    if (doText) drawLines(c, opts.lines || lines(ctx, t, p, F), box, u, scale, t.rule || ruleDiamond, p, t.glow, opts.reveal);
    if (doText && !(pro && !st.pro.credit) && !opts.thumb) { c.save(); c.font = "500 " + 13 * u + (LC === "ar" ? "px Tajawal, sans-serif" : "px Montserrat, sans-serif"); c.fillStyle = rgba(p.ink, 0.42); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(TT("Made free at etoolbox.co.uk"), W / 2, H - 14 * u); c.restore(); }
  }


  /* ---------------- animation effects (drawn over the card) ---------------- */
  function heart(c, x, y, s) { c.moveTo(x, y + s * 0.3); c.bezierCurveTo(x, y - s * 0.2, x - s, y - s * 0.2, x - s, y + s * 0.25); c.bezierCurveTo(x - s, y + s * 0.7, x, y + s, x, y + s * 1.2); c.bezierCurveTo(x, y + s, x + s, y + s * 0.7, x + s, y + s * 0.25); c.bezierCurveTo(x + s, y - s * 0.2, x, y - s * 0.2, x, y + s * 0.3); }
  function glint(c, x, y, s) { c.moveTo(x, y - s); c.quadraticCurveTo(x, y, x + s, y); c.quadraticCurveTo(x, y, x, y + s); c.quadraticCurveTo(x, y, x - s, y); c.quadraticCurveTo(x, y, x, y - s); }
  var FX = {
    shimmer: { name: "Gold shimmer", f: function (c, W, H, p, u, t) {
      var per = 4.2, k = (t % per) / per, x = -W * 0.6 + k * W * 2.2;
      c.save(); c.globalCompositeOperation = "screen"; var g = c.createLinearGradient(x - W * 0.25, 0, x + W * 0.25, H * 0.35);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,248,225,0.32)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
      FX.sparkle.f(c, W, H, p, u, t, 10);
    } },
    sparkle: { name: "Sparkles", f: function (c, W, H, p, u, t, n) {
      var r = rng(404), N = n || 46; c.save(); c.shadowColor = p.acc2; c.shadowBlur = 10 * u;
      for (var i = 0; i < N; i++) { var x = r() * W, y = r() * H, sp = 0.6 + r() * 1.4, ph = r() * 6.3, a = Math.pow((Math.sin(t * sp * 2 + ph) + 1) / 2, 4);
        if (a < 0.03) continue; c.globalAlpha = a; c.fillStyle = i % 3 ? "#fffaf0" : p.acc2; c.beginPath(); glint(c, x, y, (10 + r() * 16) * u * (0.6 + a * 0.6)); c.fill(); }
      c.restore();
    } },
    petals: { name: "Falling petals", f: function (c, W, H, p, u, t) {
      var r = rng(77), cols = [p.acc, p.acc2, mix(p.acc, "#ffffff", 0.3)]; c.save();
      for (var i = 0; i < 34; i++) { var sp = 0.05 + r() * 0.06, off = r(), y = ((t * sp + off) % 1.15 - 0.08) * H, x = r() * W + Math.sin(t * (0.6 + r()) + i) * 40 * u, rot = t * (0.8 + r()) + i;
        c.save(); c.translate(x, y); c.rotate(rot); c.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(rot * 1.3))); c.globalAlpha = 0.85; c.fillStyle = cols[i % 3];
        var ps = 1.5 + (i % 3) * 0.35; c.beginPath(); c.moveTo(0, -12 * u * ps); c.bezierCurveTo(10 * u * ps, -8 * u * ps, 9 * u * ps, 8 * u * ps, 0, 12 * u * ps); c.bezierCurveTo(-9 * u * ps, 8 * u * ps, -10 * u * ps, -8 * u * ps, 0, -12 * u * ps); c.fill(); c.restore(); }
      c.restore();
    } },
    confetti: { name: "Confetti", f: function (c, W, H, p, u, t) {
      var r = rng(91), cols = [p.acc, p.acc2, p.soft, "#ff5a7a", "#ffc93c", "#3ec1d3"]; c.save();
      for (var i = 0; i < 90; i++) { var sp = 0.07 + r() * 0.09, y = ((t * sp + r()) % 1.1 - 0.05) * H, x = r() * W + Math.sin(t * 2 + i) * 14 * u, rot = t * (2 + r() * 3) + i;
        c.save(); c.translate(x, y); c.rotate(rot); c.scale(Math.cos(rot * 1.7), 1); c.fillStyle = cols[i % cols.length]; c.fillRect(-8 * u, -4 * u, 16 * u, 8 * u); c.restore(); }
      c.restore();
    } },
    hearts: { name: "Floating hearts", f: function (c, W, H, p, u, t) {
      var r = rng(55); c.save();
      for (var i = 0; i < 22; i++) { var sp = 0.05 + r() * 0.05, k = (t * sp + r()) % 1, y = H * (1.05 - k * 1.15), x = r() * W + Math.sin(t * 1.3 + i) * 24 * u, s = (12 + r() * 16) * u;
        c.globalAlpha = Math.sin(k * Math.PI) * 0.75; c.fillStyle = i % 2 ? p.acc : mix(p.acc, "#ff4d6d", 0.5); c.beginPath(); heart(c, x, y, s); c.fill(); }
      c.restore();
    } },
    stars: { name: "Twinkling stars", f: function (c, W, H, p, u, t) {
      var r = rng(12); c.save();
      for (var i = 0; i < 60; i++) { var x = r() * W, y = r() * H * 0.9, a = (Math.sin(t * (1 + r() * 2) + r() * 6) + 1) / 2; c.globalAlpha = 0.2 + a * 0.8; c.fillStyle = i % 4 ? "#fffbe9" : p.acc2; c.beginPath(); c.arc(x, y, (0.8 + a * 2) * u, 0, 7); c.fill(); }
      var per = 5, k = (t % per) / per; if (k < 0.25) { var q = k / 0.25, sx = W * (0.15 + q * 0.6), sy = H * (0.05 + q * 0.18); var g = c.createLinearGradient(sx, sy, sx - 120 * u, sy - 36 * u);
        g.addColorStop(0, "rgba(255,250,230," + (1 - q) + ")"); g.addColorStop(1, "rgba(255,250,230,0)"); c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 2.5 * u; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx - 120 * u, sy - 36 * u); c.stroke(); }
      c.restore();
    } },
    bokeh: { name: "Soft bokeh", f: function (c, W, H, p, u, t) {
      var r = rng(33), cols = [p.acc, p.acc2, p.soft]; c.save(); c.globalCompositeOperation = lum(p.bg) < 0.5 ? "screen" : "multiply";
      for (var i = 0; i < 14; i++) { var x = (r() * W + t * (6 + r() * 12) * u) % (W + 200 * u) - 100 * u, y = r() * H + Math.sin(t * 0.5 + i) * 20 * u, rr = (30 + r() * 70) * u, col = cols[i % 3];
        var g = c.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, rgba(col, 0.22)); g.addColorStop(0.7, rgba(col, 0.1)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
      c.restore();
    } }
  };
  var FX_DEFAULT = { "gilded-arch": "shimmer", "botanical": "petals", "deco-noir": "shimmer", "abstract-blooms": "bokeh", "vintage-parchment": "sparkle", "monogram": "shimmer", "watercolour": "petals", "royal-velvet": "sparkle",
    "mihrab": "shimmer", "emerald-girih": "sparkle", "mughal-jharokha": "petals", "crescent-night": "stars", "mehndi-mandala": "petals", "pearl-calligraphy": "shimmer", "arabesque": "sparkle",
    "confetti-pop": "confetti", "balloons": "confetti", "neon-glow": "sparkle", "memphis": "confetti", "gold-milestone": "sparkle", "kids-stars": "stars",
    "fanoos-lanterns": "stars", "mosque-dusk": "stars", "papercut-arches": "shimmer", "star-rosette": "sparkle", "zellige": "shimmer", "qamariya": "sparkle", "moon-phases": "stars", "festive-bunting": "confetti" };
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fxName() { return st.fx === "off" ? null : (st.fx || FX_DEFAULT[st.tpl] || "sparkle"); }

  /* ---------------- UI ---------------- */
  var cv = $("cd-canvas"), cx = cv.getContext("2d"), queued = false;
  function dims(maxW) { var s = SIZES[st.size], k = maxW / s[0]; return [Math.round(s[0] * k), Math.round(s[1] * k)]; }
  var bgC = document.createElement("canvas"), txC = document.createElement("canvas"), loop = { raf: 0, t0: performance.now(), reveal: performance.now(), visible: true, p: null, u: 1 };
  function draw(noReveal) {
    queued = false; readForm();
    var dpr = Math.min(window.devicePixelRatio || 1, 2), wrap = cv.parentNode.clientWidth || 420, d = dims(Math.min(wrap, 560) * dpr);
    if (st.size === "story" || st.size === "portrait" || st.size === "a5") d = dims(Math.min(wrap, 470) * dpr);
    [cv, bgC, txC].forEach(function (k) { k.width = d[0]; k.height = d[1]; });
    render(bgC.getContext("2d"), d[0], d[1], { layer: "bg" }); render(txC.getContext("2d"), d[0], d[1], { layer: "text" });
    var t = tplById(st.tpl); loop.p = palette(t); loop.u = Math.min(d[0] / 1000, d[1] / 1400);
    if (!noReveal && !REDUCE) loop.reveal = performance.now();
    try { localStorage.setItem(KEY, JSON.stringify({ tpl: st.tpl, pal: st.pal, theme: st.theme, fx: st.fx, size: st.size, f: st.f })); } catch (e) {}
    if (!loop.raf) loop.raf = requestAnimationFrame(frame);
  }
  function frame(now) {
    loop.raf = 0; if (!loop.p) return;
    var W = cv.width, H = cv.height, rv = (now - loop.reveal) / 1000, fx = fxName(), animating = !REDUCE && st.anim !== false;
    cx.clearRect(0, 0, W, H); cx.drawImage(bgC, 0, 0);
    if (rv < 2.6 && animating) render(cx, W, H, { layer: "text", reveal: rv }); else cx.drawImage(txC, 0, 0);
    if (fx && animating) FX[fx].f(cx, W, H, loop.p, loop.u, (now - loop.t0) / 1000);
    if ((animating && fx && loop.visible) || (animating && rv < 2.6)) loop.raf = requestAnimationFrame(frame);
  }
  var wantReveal = false;
  function schedule(reveal) { if (reveal) wantReveal = true; if (!queued) { queued = true; requestAnimationFrame(function () { var r = wantReveal; wantReveal = false; draw(!r); }); } }

  var SAMPLE = { wedding: { n1: "Amelia", n2: "James" }, nikah: { n1: "Ayesha", n2: "Omar", bism: true, evname: "Nikah Ceremony" }, birthday: { name: "Sophie", age: "30", head: "", mode: "card" } };
  function buildGallery() {
    var gal = $("cd-gal"); gal.innerHTML = "";
    LIST.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.className = "cd-thumb" + (t.id === st.tpl ? " on" : ""); b.setAttribute("data-id", t.id); b.setAttribute("data-tag", t.tag); b.setAttribute("aria-label", TT(t.name) + " (" + TT(t.tag) + ")");
      var k = document.createElement("canvas"); k.width = 200; k.height = 280; b.appendChild(k);
      var s = document.createElement("span"); s.textContent = TT(t.name); b.appendChild(s);
      var tg = document.createElement("em"); tg.textContent = TT(t.tag); b.appendChild(tg);
      b.addEventListener("click", function () { st.tpl = t.id; st.pal = 0; st.theme = -1; gal.querySelectorAll(".cd-thumb").forEach(function (x) { x.classList.toggle("on", x === b); }); buildPal(); buildThemes(); buildFx(); schedule(true); });
      gal.appendChild(b);
      var f = Object.assign({}, SAMPLE[KIND] || {}, st.f);
      try { render(k.getContext("2d"), 200, 280, { tpl: t, pal: t.pal[0], fonts: t.fonts, f: f, thumb: true, lines: lines({ f: f }, t, t.pal[0], t.fonts) }); } catch (e) { console.error(e); }
    });
    var tags = ["All"].concat(LIST.map(function (t) { return t.tag; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var fl = $("cd-filter"); fl.innerHTML = "";
    tags.forEach(function (tg, i) { var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (i ? "" : " on"); b.textContent = TT(tg); b.addEventListener("click", function () { fl.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === b); }); gal.querySelectorAll(".cd-thumb").forEach(function (x) { x.hidden = tg !== "All" && x.getAttribute("data-tag") !== tg; }); }); fl.appendChild(b); });
  }
  function buildPal() {
    var t = tplById(st.tpl), box = $("cd-pal"); box.innerHTML = "";
    t.pal.forEach(function (p, i) { var b = document.createElement("button"); b.type = "button"; b.className = "cd-sw" + (i === st.pal ? " on" : ""); b.title = TT(p.n); b.setAttribute("aria-label", TT(p.n));
      b.style.background = "linear-gradient(135deg," + p.bg + " 0 50%," + p.acc + " 50% 100%)"; b.addEventListener("click", function () { st.pal = i; st.theme = -1; buildPal(); buildThemes(); schedule(true); }); box.appendChild(b); });
    if (st.theme < 0) box.querySelectorAll(".cd-sw").forEach(function (x, i) { x.classList.toggle("on", i === st.pal); }); else box.querySelectorAll(".cd-sw").forEach(function (x) { x.classList.remove("on"); });
    $("cd-palname").textContent = TT(st.theme >= 0 ? THEMES[st.theme].n : (t.pal[st.pal] || t.pal[0]).n);
  }
  function buildThemes() {
    var box = $("cd-themes"); if (!box) return; box.innerHTML = "";
    THEMES.forEach(function (p, i) { var b = document.createElement("button"); b.type = "button"; b.className = "cd-sw sm" + (i === st.theme ? " on" : ""); b.title = TT(p.n); b.setAttribute("aria-label", TT(p.n));
      b.style.background = "radial-gradient(circle at 70% 30%," + p.acc2 + " 0 18%, transparent 19%), linear-gradient(135deg," + p.bg + " 0 55%," + p.acc + " 55% 100%)";
      b.addEventListener("click", function () { st.theme = i; buildThemes(); buildPal(); schedule(true); }); box.appendChild(b); });
  }
  function buildFx() {
    var box = $("cd-fx"); if (!box) return; box.innerHTML = ""; var cur = fxName() || "off";
    [["off", "Off"]].concat(Object.keys(FX).map(function (k) { return [k, FX[k].name]; })).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (o[0] === cur ? " on" : ""); b.textContent = TT(o[1]);
      b.addEventListener("click", function () { st.fx = o[0]; st.anim = true; buildFx(); syncPlay(); schedule(false); }); box.appendChild(b); });
  }
  function syncPlay() { var b = $("cd-play"); if (b) { var on = st.anim !== false && fxName(); b.textContent = on ? "❚❚" : "▶"; b.setAttribute("aria-label", on ? TT("Pause animation") : TT("Play animation")); } }
  function syncPro() {
    var on = isPro(), fs = document.querySelector(".cd-pro"); fs.disabled = !on; fs.classList.toggle("locked", !on);
    $("cd-pdf").disabled = !on; $("cd-pdf").title = on ? "" : TT("Pro feature");
    schedule();
  }

  form.addEventListener("input", function (e) {
    var n = e.target.name;
    if (n === "pro_bg" || n === "pro_ink" || n === "pro_acc") st.pro[n.slice(4)] = e.target.value;
    if (n === "pro_font") st.pro.font = e.target.value;
    if (n === "pro_scale") st.pro.scale = +e.target.value;
    if (n === "pro_shift") st.pro.shift = +e.target.value;
    if (n === "pro_credit") st.pro.credit = !e.target.checked;
    if (n === "pro_shape") st.pro.shape = e.target.value;
    if (n === "mode") toggleMode();
    if (n === "ev") toggleEv();
    schedule();
  });
  form.addEventListener("change", function (e) { if (e.target.id === "pro-photo" && e.target.files[0]) { var img = new Image(); img.onload = function () { st.pro.photo = img; schedule(true); }; img.src = URL.createObjectURL(e.target.files[0]); } });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  var rs = $("pro-reset"); if (rs) rs.addEventListener("click", function () { st.pro.bg = st.pro.ink = st.pro.acc = ""; st.pro.font = ""; st.pro.scale = 100; st.pro.shift = 0; st.pro.photo = null; ["pro_font"].forEach(function (n) { form.elements[n].value = ""; }); form.elements.pro_scale.value = 100; form.elements.pro_shift.value = 0; $("pro-photo").value = ""; schedule(); });
  $("cd-size").addEventListener("change", function (e) { st.size = e.target.value; schedule(true); });
  function toggleMode() { var m = form.elements.mode; if (!m) return; var inv = form.querySelector('input[name="mode"]:checked').value === "invite"; form.querySelectorAll("[data-inv]").forEach(function (el) { el.hidden = !inv; }); form.querySelectorAll("[data-card]").forEach(function (el) { el.hidden = inv; }); }
  function toggleEv() { var ev = form.elements.ev; if (!ev) return; var c = form.querySelector("[data-evcustom]"); if (c) c.hidden = ev.value !== "custom"; }

  function fileName(ext) { var f = st.f, who = (KIND === "birthday" ? [f.name] : KIND === "eid" || KIND === "ramadan" ? [] : [f.n1, f.n2]).filter(Boolean).join(" ").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), tail = KIND === "wedding" ? "wedding-invitation" : KIND === "nikah" ? (form.elements.ev ? form.elements.ev.value : "nikah") + "-card" : KIND === "eid" ? (f.mode === "invite" ? "eid-invitation" : "eid-card") : KIND === "ramadan" ? (f.mode === "invite" ? "iftar-invitation" : "ramadan-card") : (f.mode === "invite" ? "birthday-invitation" : "birthday-card"); return (who ? who + "-" : "") + tail + "." + ext; }
  function bigCanvas() { var s = SIZES[st.size], k = document.createElement("canvas"); k.width = s[0]; k.height = s[1]; readForm(); render(k.getContext("2d"), s[0], s[1]); return k; }
  function save(blob, name) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  function busy(btn, on) { btn.disabled = on; btn.classList.toggle("loading", on); }
  $("cd-png").addEventListener("click", function () { var b = this; busy(b, true); setTimeout(function () { bigCanvas().toBlob(function (bl) { save(bl, fileName("png")); busy(b, false); status(TT("Downloaded in 4K ({w} × {h} px).", { w: SIZES[st.size][0], h: SIZES[st.size][1] })); }, "image/png"); }, 30); });
  $("cd-jpg").addEventListener("click", function () { var b = this; busy(b, true); setTimeout(function () { bigCanvas().toBlob(function (bl) { save(bl, fileName("jpg")); busy(b, false); status(TT("Downloaded in 4K ({w} × {h} px).", { w: SIZES[st.size][0], h: SIZES[st.size][1] })); }, "image/jpeg", 0.94); }, 30); });
  var sh = $("cd-share");
  if (sh) sh.addEventListener("click", function () { var b = this; busy(b, true); setTimeout(function () { var k = document.createElement("canvas"), s = SIZES[st.size], sc = 1600 / s[1]; k.width = Math.round(s[0] * sc); k.height = 1600; readForm(); render(k.getContext("2d"), k.width, k.height); k.toBlob(function (bl) { busy(b, false); var file = new File([bl], fileName("jpg"), { type: "image/jpeg" }); if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: document.title }).catch(function () {}); else { save(bl, file.name); status(TT("Sharing isn't supported in this browser, so the image was downloaded instead.")); } }, "image/jpeg", 0.9); }, 30); });
  $("cd-pdf").addEventListener("click", function () {
    if (!isPro()) { location.href = "/pricing/"; return; }
    var b = this; busy(b, true);
    loadPdfLib().then(function () {
      var k = bigCanvas(); return new Promise(function (res) { k.toBlob(function (bl) { bl.arrayBuffer().then(res); }, "image/jpeg", 0.96); });
    }).then(function (buf) {
      return PDFLib.PDFDocument.create().then(function (doc) { return doc.embedJpg(buf).then(function (img) {
        var s = SIZES[st.size], wIn = st.size === "a5" ? 5.83 : st.size === "square" ? 6 : st.size === "story" ? 4.5 : 5, hIn = wIn * s[1] / s[0];
        var pg = doc.addPage([wIn * 72, hIn * 72]); pg.drawImage(img, { x: 0, y: 0, width: wIn * 72, height: hIn * 72 }); return doc.save(); }); });
    }).then(function (bytes) { save(new Blob([bytes], { type: "application/pdf" }), fileName("pdf")); status(TT("Print-ready PDF downloaded. Print at 100% (actual size).")); })
      .catch(function (e) { console.error(e); status(TT("Sorry, the PDF couldn't be made.")); }).then(function () { busy(b, false); });
  });
  function loadPdfLib() { return window.PDFLib ? Promise.resolve() : new Promise(function (res, rej) { var s = document.createElement("script"); s.src = "/assets/vendor/pdf-lib.min.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function status(m) { var s = $("cd-status"); if (s) s.textContent = m; }

  // play / pause, full screen, tilt, pause when off-screen
  var pl = $("cd-play"); if (pl) pl.addEventListener("click", function () { st.anim = st.anim === false ? true : false; if (st.anim && !fxName()) st.fx = null; syncPlay(); buildFx(); schedule(false); });
  var stage = document.querySelector(".cd-stage");
  var fsb = $("cd-full"); if (fsb) fsb.addEventListener("click", function () { stage.classList.add("cd-fs"); document.body.style.overflow = "hidden"; schedule(true); });
  stage.addEventListener("click", function (e) { if (stage.classList.contains("cd-fs") && !e.target.closest(".cd-ctl")) { stage.classList.remove("cd-fs"); document.body.style.overflow = ""; schedule(false); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && stage.classList.contains("cd-fs")) { stage.classList.remove("cd-fs"); document.body.style.overflow = ""; schedule(false); } });
  if (!REDUCE) {
    stage.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse" || stage.classList.contains("cd-fs")) return; var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cv.style.transform = "perspective(1000px) rotateY(" + (x * 9).toFixed(2) + "deg) rotateX(" + (-y * 9).toFixed(2) + "deg) scale(1.015)"; });
    stage.addEventListener("pointerleave", function () { cv.style.transform = ""; });
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { loop.visible = es[0].isIntersecting; if (loop.visible && !loop.raf) loop.raf = requestAnimationFrame(frame); }).observe(cv);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !loop.raf) loop.raf = requestAnimationFrame(frame); });

  var vb = $("cd-vid");
  if (vb) {
    var MIME = typeof MediaRecorder !== "undefined" && cv.captureStream ? ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm"].filter(function (m) { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } })[0] : null;
    if (!MIME) { vb.hidden = true; }
    vb.addEventListener("click", function () {
      if (!MIME || vb.disabled) return;
      readForm(); busy(vb, true);
      var s = SIZES[st.size], W = 1080, H = Math.round(1080 * s[1] / s[0]); if (H > 1920) { H = 1920; W = Math.round(1920 * s[0] / s[1]); } W -= W % 2; H -= H % 2;
      var k = document.createElement("canvas"), b = document.createElement("canvas"), tx = document.createElement("canvas"); [k, b, tx].forEach(function (x) { x.width = W; x.height = H; });
      render(b.getContext("2d"), W, H, { layer: "bg" }); render(tx.getContext("2d"), W, H, { layer: "text" });
      var kc = k.getContext("2d"), p = palette(tplById(st.tpl)), u = Math.min(W / 1000, H / 1400), fx = fxName() || "sparkle", DUR = 8, chunks = [];
      var rec = new MediaRecorder(k.captureStream(30), { mimeType: MIME, videoBitsPerSecond: 8000000 });
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () { var ext = /mp4/.test(MIME) ? "mp4" : "webm"; save(new Blob(chunks, { type: MIME.split(";")[0] }), fileName(ext)); busy(vb, false); vb.textContent = TT("🎬 Video"); status(TT("Animated video downloaded ({w} × {h}, 8 seconds).", { w: W, h: H })); };
      var start = performance.now();
      kc.drawImage(b, 0, 0); rec.start(250);
      (function step(now) { var tt = (now - start) / 1000; kc.drawImage(b, 0, 0); if (tt < 3.2) render(kc, W, H, { layer: "text", reveal: tt - 0.3 }); else kc.drawImage(tx, 0, 0); FX[fx].f(kc, W, H, p, u, tt);
        vb.textContent = TT("Recording… {n}s", { n: Math.max(0, Math.ceil(DUR - tt)) });
        if (tt < DUR) requestAnimationFrame(step); else rec.stop(); })(start);
      status(TT("Recording your animated card. Keep this tab open for 8 seconds."));
    });
  }

  document.addEventListener("etb-pro-change", syncPro);
  window.addEventListener("resize", schedule);
  if (saved && saved.f) Object.keys(saved.f).forEach(function (k) { var el = form.elements[k]; if (!el || k === "evname") return; if (el.length && !el.tagName) { Array.prototype.forEach.call(el, function (r) { r.checked = r.value === saved.f[k]; }); } else if (el.type === "checkbox") el.checked = !!saved.f[k]; else if (el.tagName !== "INPUT" || el.type !== "file") el.value = saved.f[k]; });
  $("cd-size").value = st.size;
  toggleMode(); toggleEv();
  fontsReady.then(function () { readForm(); buildGallery(); buildPal(); buildThemes(); buildFx(); syncPlay(); syncPro(); draw(false); root.classList.add("ready"); });
  // expose for tests
  window.ETBCards = { render: render, state: st, templates: LIST, sizes: SIZES, themes: THEMES, fx: FX, redraw: function () { draw(true); } };
})();
