/* etoolbox – Card & invitation maker (wedding, Nikah/Shadi, birthday).
   Every design is drawn on a canvas from code (no stock images), so the same layout renders as a
   live preview and as a 4K download. Pro unlocks custom colours, fonts, a photo, size/position
   tweaks, print PDF and removing the small credit line. Runs entirely in the browser. */
(function () {
  "use strict";
  var root = document.querySelector("[data-cards]");
  if (!root) return;
  var VIEW = root.hasAttribute("data-view"), VD = null;
  if (VIEW) { try { VD = JSON.parse(b64d(location.hash.replace(/^#/, ""))); if (!VD || typeof VD !== "object") VD = null; } catch (e) { VD = null; } }
  var KIND = VIEW ? (VD && /^(wedding|nikah|birthday|eid|ramadan|greeting)$/.test(VD.k) ? VD.k : "greeting") : root.getAttribute("data-cards");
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
  var LOGO = new Image(), logoReady = new Promise(function (res) { LOGO.onload = LOGO.onerror = function () { res(); }; }); LOGO.src = "/assets/logo-256.png";
  function brandBadge(c, W, H, u) { // free cards carry a bright "[logo] Made free at etoolbox.co.uk" badge; Pro can remove it
    var txt = TT("Made free at etoolbox.co.uk"), ar = LC === "ar", fs = 15 * u, lg = 24 * u, gap = 8 * u, pad = 14 * u, hh = 36 * u, y = H - 30 * u;
    c.save(); c.font = "600 " + fs + (ar ? "px Tajawal, sans-serif" : "px Montserrat, sans-serif");
    var has = LOGO.complete && LOGO.naturalWidth > 0, tw = c.measureText(txt).width, w = pad * 2 + tw + (has ? lg + gap : 0), x = W / 2 - w / 2;
    c.shadowColor = "rgba(0,0,0,0.22)"; c.shadowBlur = 10 * u; c.shadowOffsetY = 2 * u;
    c.beginPath(); if (c.roundRect) c.roundRect(x, y - hh / 2, w, hh, hh / 2); else c.rect(x, y - hh / 2, w, hh); c.fillStyle = "rgba(255,255,255,0.96)"; c.fill();
    c.shadowColor = "transparent"; c.strokeStyle = "rgba(255,107,53,0.55)"; c.lineWidth = 1.2 * u; c.stroke();
    var lx = ar ? x + w - pad - lg : x + pad, tx = ar ? x + pad : x + pad + (has ? lg + gap : 0);
    if (has) c.drawImage(LOGO, lx, y - lg / 2, lg, lg);
    c.fillStyle = "#0a2745"; c.textAlign = "left"; c.textBaseline = "middle"; c.direction = ar ? "rtl" : "ltr";
    if (ar) { c.textAlign = "right"; c.fillText(txt, tx + tw, y + u); } else c.fillText(txt, tx, y + u);
    c.restore();
  }
  var fontsReady = Promise.all(FONT_FILES.map(function (f) {
    try {
      var ff = new FontFace(f[0], "url(" + FB + f[1] + ")", { weight: f[2], style: f[3] });
      document.fonts.add(ff);
      return ff.load().catch(function () {});
    } catch (e) { return Promise.resolve(); }
  }));
  fontsReady = Promise.all([fontsReady, logoReady]);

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

  /* ---------------- premium materials: watercolour, foil, paper, marble, glitter, satin ---------------- */
  function gauss(r) { return (r() + r() + r() + r() - 2) / 2; }
  function wcDeform(pts, it, r, s) {
    for (var d = 0; d < it; d++) {
      var o = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, v = a[2] * (s || 1);
        o.push(a);
        o.push([(a[0] + b[0]) / 2 + gauss(r) * L * 0.85 * v, (a[1] + b[1]) / 2 + gauss(r) * L * 0.85 * v, (a[2] + b[2]) / 2 * (0.55 + r() * 0.45)]);
      }
      pts = o;
    }
    return pts;
  }
  function ellPts(r, cx, cy, rx, ry, rot, n, v) {
    var pts = [], cr = Math.cos(rot), sr = Math.sin(rot);
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr, (v || 0.6) * (0.5 + r())]); }
    return pts;
  }
  function leafPts(x, y, len, w, ang, v) {
    var pts = [], i, t, ca = Math.cos(ang), sa = Math.sin(ang);
    function Q(px, py) { pts.push([x + px * ca - py * sa, y + px * sa + py * ca, v || 0.3]); }
    for (i = 0; i <= 6; i++) { t = i / 6; Q(t * len, Math.sin(Math.PI * Math.pow(t, 0.8)) * w); }
    for (i = 5; i >= 1; i--) { t = i / 6; Q(t * len, -Math.sin(Math.PI * Math.pow(t, 0.8)) * w); }
    return pts;
  }
  function wcFill(c, r, base, col, o) { // layered translucent polygons: the classic generative watercolour technique
    o = o || {}; var n = o.layers || 16, it = o.it == null ? 3 : o.it, b0 = wcDeform(base, o.pre == null ? 1 : o.pre, r), q = null;
    c.save(); c.globalCompositeOperation = o.op || "multiply"; c.fillStyle = rgba(col, o.alpha || 0.05);
    for (var l = 0; l < n; l++) { q = wcDeform(b0, it, r, o.s); c.beginPath(); for (var i = 0; i < q.length; i++) i ? c.lineTo(q[i][0], q[i][1]) : c.moveTo(q[i][0], q[i][1]); c.closePath(); c.fill(); }
    if (o.edge && q) { c.strokeStyle = rgba(col, o.edge); c.lineWidth = o.lw || 1; c.stroke(); }
    c.restore();
  }
  function wc(c, r, cx, cy, rx, ry, rot, col, o) { wcFill(c, r, ellPts(r, cx, cy, rx, ry, rot, (o && o.n) || 9, o && o.v), col, o); }
  function paper(c, W, H, u, p, seed) { // cotton paper: fine grain and fibres
    noise(c, W, H, 0.045);
    var r = rng(seed || 77), dark = lum(p.bg) < 0.4; c.save(); c.lineCap = "round";
    for (var i = 0; i < 240; i++) {
      var x = r() * W, y = r() * H, a = r() * 6.3, l = (6 + r() * 22) * u;
      c.strokeStyle = dark ? "rgba(255,255,255,0.035)" : "rgba(90,70,40,0.05)"; c.lineWidth = (0.5 + r() * 0.8) * u;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.6, y + Math.sin(a + 0.6) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    c.restore();
  }
  function foilG(c, x0, y0, x1, y1, p) { // hot-foil look: many bright/dark bands
    var g = c.createLinearGradient(x0, y0, x1, y1), lt = lum(p.bg) > 0.6, a = lt ? mix(p.acc, "#000000", 0.08) : p.acc, b = lt ? mix(p.acc, p.acc2, 0.5) : p.acc2, d = mix(p.acc, "#000000", lt ? 0.42 : 0.3), hi = lt ? mix(p.acc, p.acc2, 0.85) : mix(p.acc2, "#ffffff", 0.55);
    [[0, d], [0.1, a], [0.2, b], [0.26, hi], [0.34, a], [0.48, d], [0.58, a], [0.68, b], [0.73, hi], [0.8, a], [0.92, d], [1, a]].forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function foilLeaf(c, x, y, len, w, ang, fill, vein) {
    c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.45, -w, len, 0); c.quadraticCurveTo(len * 0.45, w, 0, 0);
    c.fillStyle = fill; c.fill(); if (vein) { c.strokeStyle = vein; c.lineWidth = Math.max(0.6, w * 0.08); c.beginPath(); c.moveTo(len * 0.08, 0); c.lineTo(len * 0.85, 0); c.stroke(); }
    c.restore();
  }
  function peony(c, r, cx, cy, R, cols, u) { // cols: light, mid, deep
    var i, a, d, rr, n;
    wc(c, r, cx, cy, R * 1.0, R * 0.9, r() * 3, cols[0], { layers: 18, alpha: 0.022 });
    n = 10 + ((r() * 3) | 0);
    for (i = 0; i < n; i++) { a = i / n * 6.283 + gauss(r) * 0.35; d = R * (0.42 + r() * 0.2); wc(c, r, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, R * (0.36 + r() * 0.16), R * (0.26 + r() * 0.1), a + 1.57 + gauss(r) * 0.3, cols[0], { layers: 18, alpha: 0.034, edge: 0.1, lw: 1.1 * u, s: 0.8 }); }
    n = 6 + ((r() * 3) | 0);
    for (i = 0; i < n; i++) { a = i / n * 6.283 + r(); d = R * (0.2 + r() * 0.14); wc(c, r, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, R * 0.3, R * 0.22, a + 1.57, cols[1], { layers: 16, alpha: 0.04, edge: 0.12, lw: u, s: 0.8 }); }
    for (i = 0; i < 5; i++) { a = i / 5 * 6.283 + r(); d = R * 0.1; wc(c, r, cx + Math.cos(a) * d, cy + Math.sin(a) * d, R * 0.18, R * 0.13, a, cols[2], { layers: 12, alpha: 0.055 }); }
    wc(c, r, cx + gauss(r) * R * 0.05, cy, R * 0.09, R * 0.08, 0, cols[2], { layers: 12, alpha: 0.1 });
    c.save(); c.strokeStyle = rgba(cols[2], 0.28); c.lineCap = "round";
    for (i = 0; i < 10; i++) { a = r() * 6.283; rr = R * (0.12 + r() * 0.45); c.lineWidth = (0.7 + r()) * u; c.beginPath(); c.arc(cx, cy, rr, a, a + 0.3 + r() * 0.6); c.stroke(); }
    c.restore();
  }
  function wcLeaf(c, r, x, y, len, ang, col, u, w) {
    wcFill(c, r, leafPts(x, y, len, len * (w || 0.22), ang, 0.25), col, { layers: 14, alpha: 0.05, it: 3, edge: 0.2, lw: 0.9 * u });
    c.save(); c.strokeStyle = rgba(col, 0.45); c.lineWidth = 1.1 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(ang) * len * 0.85, y + Math.sin(ang) * len * 0.85); c.stroke(); c.restore();
  }
  function wcBud(c, r, x, y, R, col, leaf, u) {
    wc(c, r, x, y, R, R * 1.2, r(), col, { layers: 10, alpha: 0.08, edge: 0.25, lw: u });
    wcLeaf(c, r, x, y + R * 0.6, R * 1.3, 1.9, leaf, u, 0.3); wcLeaf(c, r, x, y + R * 0.6, R * 1.2, 1.2, leaf, u, 0.3);
  }
  function hydrangea(c, r, cx, cy, R, cols, u) {
    wc(c, r, cx, cy, R * 0.9, R * 0.8, r() * 3, cols[1], { layers: 22, alpha: 0.02 });
    for (var i = 0; i < 46; i++) {
      var a = r() * 6.283, d = Math.sqrt(r()) * R * 0.85, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.85, s = R * (0.1 + r() * 0.04), col = cols[(r() * 3) | 0], rot = r() * 6.283;
      for (var k = 0; k < 4; k++) { var b = rot + k * 1.571; wc(c, r, x + Math.cos(b) * s * 0.55, y + Math.sin(b) * s * 0.55, s * 0.55, s * 0.42, b, col, { layers: 4, alpha: 0.1, it: 2, n: 7 }); }
      c.beginPath(); c.arc(x, y, s * 0.12, 0, 7); c.fillStyle = rgba(cols[2], 0.5); c.fill();
    }
  }
  function cutRect(c, x, y, w, h, k) { c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + w - k, y); c.lineTo(x + w, y + k); c.lineTo(x + w, y + h - k); c.lineTo(x + w - k, y + h); c.lineTo(x + k, y + h); c.lineTo(x, y + h - k); c.lineTo(x, y + k); c.closePath(); }
  function marble(c, W, H, u, r, base, vein, dark) {
    c.fillStyle = base; c.fillRect(0, 0, W, H);
    var op = dark ? "screen" : "multiply", i;
    for (i = 0; i < 10; i++) wc(c, r, r() * W, r() * H, W * (0.25 + r() * 0.3), H * (0.06 + r() * 0.1), -0.6 + r() * 0.4, vein, { layers: 12, alpha: 0.022, op: op });
    c.save(); c.globalCompositeOperation = op; c.lineCap = c.lineJoin = "round";
    function vein1(x, y, ang, len, w, depth) {
      var pts = [[x, y]], step = 6 * u;
      for (var s = 0; s < len / step; s++) {
        ang += gauss(r) * 0.22; x += Math.cos(ang) * step; y += Math.sin(ang) * step; pts.push([x, y]);
        if (depth < 2 && r() < 0.012) vein1(x, y, ang + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.6), len * 0.35, w * 0.55, depth + 1);
      }
      [[w * 7, 0.05], [w * 2.4, 0.14], [w, 0.45]].forEach(function (k) { c.lineWidth = k[0] * u; c.strokeStyle = rgba(vein, k[1]); c.beginPath(); pts.forEach(function (q, j) { j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); });
    }
    for (i = 0; i < 6; i++) vein1(-50 * u + r() * W * 0.6, -40 * u + r() * H * 0.9, 0.35 + r() * 0.5, (W + H) * (0.5 + r() * 0.5), 1 + r() * 1.4, 0);
    c.restore();
  }
  function linePeony(c, cx, cy, R, g, lw, rot) {
    function P2(rr, a) { return [Math.cos(a) * rr, Math.sin(a) * rr]; }
    c.save(); c.translate(cx, cy); c.rotate(rot); c.strokeStyle = g; c.lineWidth = lw; c.lineCap = c.lineJoin = "round";
    [[1, 7], [0.7, 6], [0.42, 5]].forEach(function (ring, ri) {
      var n = ring[1], rr = R * ring[0], w = Math.PI / n * 1.05;
      for (var i = 0; i < n; i++) {
        var a = (i + ri * 0.5) / n * 6.283, r0 = rr * 0.38, p0 = P2(r0, a - w), p1 = P2(rr * 1.12, a - w * 0.9), p2 = P2(rr, a - w * 0.25), p3 = P2(rr * 0.93, a), p4 = P2(rr, a + w * 0.25), p5 = P2(rr * 1.12, a + w * 0.9), p6 = P2(r0, a + w);
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); c.quadraticCurveTo(p3[0], p3[1], p4[0], p4[1]); c.quadraticCurveTo(p5[0], p5[1], p6[0], p6[1]); c.stroke();
        if (ri < 2) { var q0 = P2(rr * 0.5, a), q1 = P2(rr * 0.78, a + 0.05); c.save(); c.globalAlpha = 0.55; c.lineWidth = lw * 0.6; c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0], q1[1]); c.stroke(); c.restore(); }
      }
    });
    c.beginPath(); c.arc(0, 0, R * 0.12, 0, 7); c.stroke();
    for (var k = 0; k < 9; k++) { var b = k / 9 * 6.283, s = P2(R * 0.2, b); c.beginPath(); c.arc(s[0], s[1], lw * 1.3, 0, 7); c.fillStyle = g; c.fill(); }
    c.restore();
  }
  function lineLeaf(c, x, y, len, w, ang, g, lw) {
    c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = g; c.lineWidth = lw; c.lineCap = "round";
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.45, -w, len, 0); c.quadraticCurveTo(len * 0.45, w, 0, 0); c.stroke();
    c.beginPath(); c.moveTo(0, 0); c.lineTo(len * 0.9, 0); c.stroke();
    for (var i = 1; i < 5; i++) { var t = i / 5; c.beginPath(); c.moveTo(len * t * 0.85, 0); c.lineTo(len * (t * 0.85 + 0.1), -w * 0.55 * Math.sin(Math.PI * t)); c.moveTo(len * t * 0.85, 0); c.lineTo(len * (t * 0.85 + 0.1), w * 0.55 * Math.sin(Math.PI * t)); c.stroke(); }
    c.restore();
  }
  function glitter(c, W, H, u, p, r, depth) { // dense gold glitter dipped along the top edge
    var cols = [p.acc, p.acc2, mix(p.acc2, "#ffffff", 0.6), mix(p.acc, "#000000", 0.25), p.acc], i, x, y, e;
    function edge(x) { return H * depth * (0.86 + 0.1 * Math.sin(x / W * 7 + 1.3) + 0.05 * Math.sin(x / W * 23)); }
    c.save(); c.globalAlpha = 0.55; c.fillStyle = foilG(c, 0, 0, W, H * depth, p); c.beginPath(); c.moveTo(0, 0);
    for (x = 0; x <= W; x += W / 60) c.lineTo(x, edge(x) * 0.55); c.lineTo(W, 0); c.closePath(); c.fill(); c.restore();
    for (i = 0; i < 7000; i++) {
      x = r() * W; e = edge(x); y = r() < 0.93 ? e * Math.pow(r(), 1.6) : e + Math.pow(r(), 2) * H * 0.12;
      var s = (1 + r() * 2.4) * u; c.fillStyle = cols[(r() * cols.length) | 0]; c.globalAlpha = y > e ? 0.85 : 1;
      c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
      if (r() < 0.08) { c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x - s * 0.3, y - s * 0.3, s * 0.4, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
  }
  function satinG(c, x0, y0, x1, y1, p) {
    var g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, p.soft); g.addColorStop(0.22, p.acc); g.addColorStop(0.45, p.acc2); g.addColorStop(0.55, mix(p.acc2, "#ffffff", 0.45)); g.addColorStop(0.72, p.acc); g.addColorStop(1, p.soft); return g;
  }
  function ribbonBow(c, cx, cy, u, p, W, noBand) {
    var bh = 54 * u;
    if (!noBand) {
    c.save(); c.shadowColor = "rgba(0,0,0,0.18)"; c.shadowBlur = 14 * u; c.shadowOffsetY = 5 * u;
    c.fillStyle = satinG(c, 0, cy - bh / 2, 0, cy + bh / 2, p); c.fillRect(-10, cy - bh / 2, W + 20, bh); c.restore();
    c.save(); c.strokeStyle = rgba(p.soft, 0.5); c.lineWidth = 1 * u; c.beginPath(); c.moveTo(0, cy - bh / 2 + 4 * u); c.lineTo(W, cy - bh / 2 + 4 * u); c.moveTo(0, cy + bh / 2 - 4 * u); c.lineTo(W, cy + bh / 2 - 4 * u); c.stroke(); c.restore();
    }
    function tail(s) {
      c.beginPath(); c.moveTo(cx - 14 * u * s, cy + 6 * u); c.bezierCurveTo(cx + s * 40 * u, cy + 90 * u, cx + s * 70 * u, cy + 150 * u, cx + s * 110 * u, cy + 230 * u);
      c.lineTo(cx + s * 140 * u, cy + 200 * u); c.lineTo(cx + s * 150 * u, cy + 250 * u); c.bezierCurveTo(cx + s * 110 * u, cy + 160 * u, cx + s * 70 * u, cy + 90 * u, cx + s * 30 * u, cy + 4 * u); c.closePath();
      c.fillStyle = satinG(c, cx, cy, cx + s * 150 * u, cy + 120 * u, p); c.fill();
    }
    function loop(s) {
      c.beginPath(); c.moveTo(cx, cy); c.bezierCurveTo(cx + s * 70 * u, cy - 150 * u, cx + s * 230 * u, cy - 120 * u, cx + s * 200 * u, cy - 20 * u);
      c.bezierCurveTo(cx + s * 190 * u, cy + 40 * u, cx + s * 90 * u, cy + 50 * u, cx, cy); c.closePath();
      c.fillStyle = satinG(c, cx, cy - 120 * u, cx + s * 60 * u, cy + 40 * u, p); c.fill();
      c.save(); c.clip(); c.strokeStyle = rgba(p.soft, 0.45); c.lineWidth = 3 * u; c.beginPath(); c.moveTo(cx + s * 20 * u, cy - 5 * u); c.quadraticCurveTo(cx + s * 120 * u, cy - 70 * u, cx + s * 185 * u, cy - 40 * u); c.stroke();
      c.strokeStyle = rgba("#ffffff", 0.35); c.lineWidth = 6 * u; c.beginPath(); c.moveTo(cx + s * 40 * u, cy - 40 * u); c.quadraticCurveTo(cx + s * 110 * u, cy - 110 * u, cx + s * 170 * u, cy - 80 * u); c.stroke(); c.restore();
    }
    c.save(); c.shadowColor = "rgba(0,0,0,0.2)"; c.shadowBlur = 16 * u; c.shadowOffsetY = 6 * u;
    tail(-1); tail(1); loop(-1); loop(1);
    c.beginPath(); c.ellipse(cx, cy, 30 * u, 36 * u, 0, 0, 7); c.fillStyle = satinG(c, cx - 30 * u, cy, cx + 30 * u, cy, p); c.fill();
    c.restore();
  }

  /* ---------------- templates ---------------- */
  var P = function (n, bg, ink, acc, acc2, soft) { return { n: n, bg: bg, ink: ink, acc: acc, acc2: acc2, soft: soft || mix(bg, acc, 0.12) }; };
  var CLASSIC = { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" };
  var TPL = [
    /* ---- Premium collection (watercolour, foil, marble, glitter, satin) ---- */
    { id: "peony-garden", kind: ["wedding", "birthday", "nikah", "eid"], tag: "Watercolour", name: "Peony Garden", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [Object.assign(P("Blush peony", "#fdfaf6", "#3d2f2c", "#b8913f", "#f2dc9c", "#e8a0a8"), { fl: ["#f2c4c9", "#e39aa6", "#b8526a"], leaf: "#7d9a78" }),
            Object.assign(P("Coral & ivory", "#fffaf5", "#43302a", "#b8913f", "#f2dc9c", "#f0a58a"), { fl: ["#f8d0bc", "#ef9c80", "#c8553d"], leaf: "#86a27a" }),
            Object.assign(P("Burgundy & blush", "#fcf8f5", "#3a2128", "#a8843a", "#efd796", "#c45d76"), { fl: ["#efc6cc", "#c45d76", "#7e2440"], leaf: "#5f7d63" })],
      box: function (W, H) { return { x: W * 0.17, y: H * 0.22, w: W * 0.66, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 5);
        var r = rng(2024), fl = p.fl || [p.acc2, p.soft, p.acc], lf = p.leaf || "#7d9a78", lf2 = mix(lf, "#ffffff", 0.3);
        function cluster(x, y, s, flip) {
          var k = flip ? -1 : 1, fx = x + k * 30 * u * s, fy = y + k * 10 * u * s, i;
          for (i = 0; i < 9; i++) { // leaves tucked behind the blooms, pointing away from them
            var a = (flip ? Math.PI : 0) + (-0.35 + i * 0.27) + gauss(r) * 0.15, d = (95 + r() * 70) * u * s;
            wcLeaf(c, r, fx + Math.cos(a) * d * 0.6, fy + Math.sin(a) * d * 0.6, (80 + r() * 60) * u * s, a + gauss(r) * 0.25, i % 3 ? lf : lf2, u, 0.24 + r() * 0.08);
          }
          peony(c, r, fx, fy, 150 * u * s, fl, u);
          peony(c, r, x + k * 215 * u * s, y - k * 25 * u * s, 92 * u * s, [fl[0], fl[0], fl[1]], u);
          peony(c, r, x - k * 10 * u * s, y + k * 205 * u * s, 70 * u * s, [fl[0], fl[1], fl[2]], u);
          wcBud(c, r, x + k * 330 * u * s, y + k * 25 * u * s, 24 * u * s, fl[2], lf, u);
          wcBud(c, r, x + k * 170 * u * s, y + k * 190 * u * s, 20 * u * s, fl[1], lf, u);
          for (i = 0; i < 14; i++) { c.beginPath(); c.arc(x + k * (r() * 380) * u * s, y + k * (r() * 300 - 40) * u * s, (1 + r() * 3) * u, 0, 7); c.fillStyle = rgba(fl[(r() * 3) | 0], 0.35); c.fill(); }
        }
        cluster(W * 0.1, H * 0.07, 1.2, false); cluster(W * 0.9, H * 0.93, 1.2, true);
        c.save(); c.strokeStyle = foilG(c, 0, 0, W, H, p); c.lineWidth = 1.6 * u; c.strokeRect(46 * u, 46 * u, W - 92 * u, H - 92 * u); c.restore();
      } },
    { id: "hydrangea", kind: ["wedding", "birthday"], tag: "Watercolour", name: "Hydrangea Bouquet", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots, premium: true,
      pal: [Object.assign(P("Blue hydrangea", "#fbfcfd", "#24324a", "#4f6fae", "#b9c9ec", "#8b9fd6"), { leaf: "#6f9175" }),
            Object.assign(P("Lilac", "#fcfbfd", "#35294a", "#7e62ad", "#d8ccef", "#b29ad8"), { leaf: "#6f9175" }),
            Object.assign(P("Blush & white", "#fdfbfa", "#3f2d33", "#b77489", "#f2dbe1", "#e2b3c0"), { leaf: "#7c9a7f" })],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.33, w: W * 0.7, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 9);
        var r = rng(77), lf = p.leaf || "#6f9175", cols = [p.acc2, p.soft, p.acc];
        [[0.18, 0.15, 2.6], [0.36, 0.2, 2.2], [0.64, 0.2, 0.9], [0.82, 0.15, 0.5], [0.5, 0.24, 1.6], [0.08, 0.08, 2.9], [0.94, 0.08, 0.2]].forEach(function (k, i) { wcLeaf(c, r, W * k[0], H * k[1], (130 + r() * 60) * u, k[2], i % 2 ? lf : mix(lf, "#ffffff", 0.3), u, 0.28); });
        hydrangea(c, r, W * 0.27, H * 0.12, 120 * u, cols, u); hydrangea(c, r, W * 0.73, H * 0.12, 115 * u, cols, u); hydrangea(c, r, W * 0.5, H * 0.08, 135 * u, cols, u);
        for (var i = 0; i < 6; i++) { var x = W * (0.1 + r() * 0.8), y = H * (0.2 + r() * 0.05); c.beginPath(); c.arc(x, y, (2 + r() * 3) * u, 0, 7); c.fillStyle = rgba(p.acc, 0.3); c.fill(); }
        c.save(); c.strokeStyle = rgba(p.acc, 0.5); c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(W * 0.38, H * 0.955); c.lineTo(W * 0.62, H * 0.955); c.stroke(); c.restore();
      } },
    { id: "foil-wreath", kind: ["wedding", "nikah", "eid", "ramadan"], tag: "Foil", name: "Gold Leaf Wreath", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Ivory & gold foil", "#fbf7ef", "#2f2a24", "#b08a3a", "#f1dc9c", "#efe4cc"), P("Navy & gold foil", "#14223b", "#f3ecdc", "#c9a24b", "#f6df9f", "#1d2e4d"), P("Forest & gold foil", "#13302a", "#f1ecdd", "#c9a24b", "#f6df9f", "#1b3d35")],
      box: function (W, H) { return { x: W * 0.24, y: H * 0.2, w: W * 0.52, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 13);
        var dark = lum(p.bg) < 0.4; if (dark) vignette(c, W, H, "#000000", 0.35);
        var g = foilG(c, 0, 0, W, H, p), cx = W / 2, cy = H * 0.51, rx = W * 0.4, ry = H * 0.42, r = rng(31);
        [1, -1].forEach(function (s) {
          c.save(); c.strokeStyle = g; c.lineWidth = 2.2 * u; c.beginPath();
          for (var t = 0; t <= 1.001; t += 0.01) { var a = Math.PI / 2 + s * (0.16 + t * (Math.PI - 0.42)); t ? c.lineTo(cx + rx * Math.cos(a), cy + ry * Math.sin(a)) : c.moveTo(cx + rx * Math.cos(a), cy + ry * Math.sin(a)); }
          c.stroke(); c.restore();
          for (var k = 0, t2 = 0.02; t2 < 0.98; t2 += 0.034, k++) {
            var a2 = Math.PI / 2 + s * (0.16 + t2 * (Math.PI - 0.42)), x = cx + rx * Math.cos(a2), y = cy + ry * Math.sin(a2), dir = Math.atan2(ry * Math.cos(a2) * s, -rx * Math.sin(a2) * s), len = (40 - 18 * t2) * u;
            foilLeaf(c, x, y, len, len * 0.32, dir + (k % 2 ? 0.65 : -0.65), g, rgba(p.bg, 0.35));
            if (k % 4 === 1) { c.beginPath(); c.arc(x + Math.cos(dir - 1.3) * 16 * u, y + Math.sin(dir - 1.3) * 16 * u, 4.5 * u, 0, 7); c.fillStyle = g; c.fill(); }
          }
        });
        c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(cx, cy + ry + 4 * u); c.lineTo(cx - 9 * u, cy + ry + 16 * u); c.lineTo(cx, cy + ry + 28 * u); c.lineTo(cx + 9 * u, cy + ry + 16 * u); c.closePath(); c.fill(); c.restore();
        for (var i = 0; i < 26; i++) { var a3 = r() * 6.283, d = 1.04 + r() * 0.08; c.beginPath(); c.arc(cx + Math.cos(a3) * rx * d, cy + Math.sin(a3) * ry * d, (1 + r() * 1.6) * u, 0, 7); c.fillStyle = g; c.fill(); }
        noise(c, W, H, 0.03);
      } },
    { id: "marble-gold", kind: ["wedding", "birthday", "nikah", "eid", "ramadan"], tag: "Luxury", name: "Marble & Gold", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Carrara & gold", "#f7f6f3", "#2b2b2e", "#b08a3a", "#f0d99b", "#8f8d88"), P("Nero & gold", "#1b1b1d", "#f0ebe2", "#c9a24b", "#f5dc9b", "#c9c6c0"), P("Rose marble", "#f8efec", "#3b2a2c", "#b07a6c", "#f1cfc2", "#b48f8a")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.19, w: W * 0.6, h: H * 0.66 }; },
      draw: function (c, W, H, p, u) {
        var dark = lum(p.bg) < 0.4, r = rng(808);
        marble(c, W, H, u, r, p.bg, p.soft, dark);
        var g = foilG(c, 0, 0, W, H, p), m = 70 * u, k = 46 * u;
        c.save(); cutRect(c, m, m, W - 2 * m, H - 2 * m, k); c.fillStyle = rgba(p.bg, dark ? 0.86 : 0.82); c.shadowColor = "rgba(0,0,0,0.12)"; c.shadowBlur = 30 * u; c.fill(); c.restore();
        c.save(); c.strokeStyle = g; c.lineWidth = 3.2 * u; cutRect(c, m, m, W - 2 * m, H - 2 * m, k); c.stroke();
        c.lineWidth = 1.2 * u; cutRect(c, m + 14 * u, m + 14 * u, W - 2 * m - 28 * u, H - 2 * m - 28 * u, k - 6 * u); c.stroke();
        [[W / 2, m], [W / 2, H - m]].forEach(function (q) { c.save(); c.translate(q[0], q[1]); c.rotate(Math.PI / 4); c.fillStyle = rgba(p.bg, 1); c.fillRect(-16 * u, -16 * u, 32 * u, 32 * u); c.fillStyle = g; c.fillRect(-11 * u, -11 * u, 22 * u, 22 * u); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.strokeRect(-17 * u, -17 * u, 34 * u, 34 * u); c.restore(); });
        c.restore(); noise(c, W, H, 0.025);
      } },
    { id: "pressed-botanicals", kind: ["wedding", "birthday"], tag: "Watercolour", name: "Pressed Wildflowers", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots, premium: true,
      pal: [Object.assign(P("Wildflower", "#fbf8f1", "#3a3530", "#c9805f", "#e8c46a", "#a5b6d6"), { leaf: "#7a8a5c" }),
            Object.assign(P("Lavender field", "#f8f7f4", "#2f2c3a", "#8a77b8", "#d7cde9", "#e2b8c6"), { leaf: "#7f8f70" }),
            Object.assign(P("Autumn", "#fbf6ee", "#3a2b22", "#b5532f", "#d9a441", "#8a6a4a"), { leaf: "#6f7a45" })],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.13, w: W * 0.6, h: H * 0.6 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 21);
        var r = rng(4242), lf = p.leaf || "#7a8a5c", cols = [p.acc, p.acc2, p.soft];
        function flower(x, y, R, col) {
          for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283 + r(); c.save(); c.shadowColor = "rgba(60,40,20,0.12)"; c.shadowBlur = 4 * u; c.shadowOffsetY = 2 * u;
            wc(c, r, x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55, R * 0.5, R * 0.34, a, col, { layers: 5, alpha: 0.16, it: 2, n: 7, edge: 0.3, lw: 0.8 * u }); c.restore(); }
          c.beginPath(); c.arc(x, y, R * 0.18, 0, 7); c.fillStyle = mix(p.acc2, "#7a5a20", 0.4); c.fill();
        }
        function stem(x0, y0, len, ang, n) {
          var x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len, mx = (x0 + x1) / 2 + gauss(r) * 30 * u, my = (y0 + y1) / 2;
          c.save(); c.strokeStyle = rgba(lf, 0.8); c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke(); c.restore();
          for (var i = 1; i < n; i++) { var t = i / n, x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1; wcLeaf(c, r, x, y, (40 + r() * 30) * u, ang + (i % 2 ? 0.8 : -0.8), lf, u, 0.3); }
          flower(x1, y1, (26 + r() * 16) * u, cols[(r() * 3) | 0]);
        }
        var base = [[W * 0.5, H * 1.02]], i;
        for (i = 0; i < 9; i++) { var a = -Math.PI / 2 + (i - 4) * 0.2 + gauss(r) * 0.06; stem(W * 0.5 + (i - 4) * 8 * u, H * 1.02, (300 + r() * 160) * u, a, 4); }
        for (i = 0; i < 18; i++) { var fx = W * (0.15 + r() * 0.7), fy = H * (0.76 + r() * 0.12); c.beginPath(); c.arc(fx, fy, (2 + r() * 4) * u, 0, 7); c.fillStyle = rgba(cols[(r() * 3) | 0], 0.55); c.fill(); }
        void base;
      } },
    { id: "midnight-florals", kind: ["wedding", "nikah", "birthday"], tag: "Foil", name: "Midnight Foil Florals", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Midnight & gold", "#101a2f", "#f3ecdc", "#cfa955", "#f6e1a6", "#1a2846"), P("Black & rose gold", "#151314", "#f5e9e6", "#d39b8c", "#f3d0c5", "#221d1f"), P("Emerald & gold", "#0f2b25", "#eef0e4", "#cfa955", "#f6e1a6", "#163a33")],
      box: function (W, H) { return { x: W * 0.17, y: H * 0.24, w: W * 0.66, h: H * 0.56 }; },
      draw: function (c, W, H, p, u) {
        var bg = c.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, H * 0.8); bg.addColorStop(0, mix(p.bg, "#ffffff", 0.07)); bg.addColorStop(1, mix(p.bg, "#000000", 0.25)); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        paper(c, W, H, u, p, 3);
        var g = foilG(c, 0, 0, W, H, p), r = rng(91), lw = 1.8 * u;
        function bunch(x, y, s, rot) {
          linePeony(c, x, y, 120 * u * s, g, lw, rot);
          linePeony(c, x + Math.cos(rot + 0.6) * 210 * u * s, y + Math.sin(rot + 0.6) * 210 * u * s, 70 * u * s, g, lw * 0.9, rot + 1);
          for (var i = 0; i < 6; i++) { var a = rot + 1.9 + i * 0.42; lineLeaf(c, x + Math.cos(a) * 120 * u * s, y + Math.sin(a) * 120 * u * s, (90 + r() * 50) * u * s, 24 * u * s, a + gauss(r) * 0.2, g, lw * 0.9); }
          for (i = 0; i < 16; i++) { var b = r() * 6.283, d = (170 + r() * 160) * u * s; c.beginPath(); c.arc(x + Math.cos(b) * d, y + Math.sin(b) * d, (1.2 + r() * 2.2) * u, 0, 7); c.fillStyle = g; c.fill(); }
        }
        bunch(W * 0.92, H * 0.07, 1, 2.4); bunch(W * 0.08, H * 0.93, 1, -0.75);
        c.save(); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.strokeRect(40 * u, 40 * u, W - 80 * u, H - 80 * u); c.restore();
        noise(c, W, H, 0.03);
      } },
    { id: "glitter-dip", kind: ["birthday", "wedding"], tag: "Luxury", name: "Gold Glitter", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat", display: "GreatVibes" }, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Gold glitter", "#fdfcf9", "#2c2a27", "#b08a3a", "#f3dc98", "#e8dcc0"), P("Rose gold glitter", "#fdf9f8", "#3a2b2b", "#b97a68", "#f4cfc2", "#ecd6cf"), P("Silver glitter", "#fbfbfc", "#25272b", "#858d9a", "#e7ebf1", "#d9dde3")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.3, w: W * 0.72, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 17);
        glitter(c, W, H, u, p, rng(555), 0.2);
      } },
    { id: "wc-lanterns", kind: ["ramadan", "eid"], tag: "Watercolour", name: "Watercolour Lanterns", fonts: CLASSIC, rule: ruleStar, foil: true, premium: true,
      pal: [P("Indigo night", "#fbf8f2", "#1f2440", "#b08a3a", "#f3dc98", "#3d4a8c"), P("Teal dusk", "#f8faf7", "#14302f", "#b08a3a", "#f3dc98", "#2c7a78"), P("Plum twilight", "#fbf7f6", "#2e1a33", "#b08a3a", "#f3dc98", "#7a3f80")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.46, w: W * 0.7, h: H * 0.47 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 29);
        var r = rng(1448), i;
        for (i = 0; i < 16; i++) { var y = H * (Math.pow(r(), 1.5) * 0.42); wc(c, r, r() * W, y, W * (0.3 + r() * 0.3), H * (0.08 + r() * 0.06), gauss(r) * 0.2, i % 4 ? p.soft : mix(p.soft, p.ink, 0.4), { layers: 24, alpha: 0.02 + (0.42 - y / H) * 0.03 }); }
        var g = foilG(c, 0, 0, W, H * 0.4, p);
        for (i = 0; i < 40; i++) { var sx = r() * W, sy = r() * H * 0.36, ss = (2 + r() * 6) * u; c.save(); c.fillStyle = r() < 0.3 ? g : rgba("#ffffff", 0.85); c.beginPath(); if (ss > 5 * u) star5(c, sx, sy, ss, r()); else c.arc(sx, sy, ss * 0.4, 0, 7); c.fill(); c.restore(); }
        crescent(c, W * 0.8, H * 0.1, 44 * u, p.acc2);
        var gl = [[p.acc2, mix(p.soft, "#ffffff", 0.4), "#f6c04d"], ["#f6c04d", p.acc2, mix(p.soft, "#ffffff", 0.5)], [mix(p.soft, "#ffffff", 0.3), "#f6c04d", p.acc2]];
        [[0.22, 0.17, 34, 0], [0.42, 0.25, 26, 1], [0.6, 0.14, 30, 2]].forEach(function (k) {
          var gw = c.createRadialGradient(W * k[0], H * k[1] + k[2] * 1.2 * u, 0, W * k[0], H * k[1] + k[2] * 1.2 * u, k[2] * 4 * u); gw.addColorStop(0, rgba(p.acc2, 0.45)); gw.addColorStop(1, rgba(p.acc2, 0)); c.fillStyle = gw; c.fillRect(0, 0, W, H);
          fanoos(c, W * k[0], H * k[1], k[2] * u, p, gl[k[3]], H * k[1] + 10 * u);
        });
        c.save(); c.strokeStyle = foilG(c, W * 0.2, 0, W * 0.8, 0, p); c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(W * 0.25, H * 0.43); c.lineTo(W * 0.75, H * 0.43); c.stroke(); c.restore();
      } },
    { id: "wc-mosque", kind: ["ramadan", "eid", "nikah"], tag: "Watercolour", name: "Watercolour Mosque", fonts: CLASSIC, rule: ruleStar, foil: true, premium: true,
      pal: [P("Desert gold", "#fdf8ef", "#3a2a1f", "#b08a3a", "#f3dc98", "#e0915f"), P("Rose dusk", "#fdf7f5", "#3a2330", "#b08a3a", "#f3dc98", "#d77a8f"), P("Sea blue", "#f7fafb", "#1b2c3a", "#b08a3a", "#f3dc98", "#5b8fb3")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.5, w: W * 0.7, h: H * 0.44 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 41);
        var r = rng(1447), i, base = H * 0.45, sh = mix(p.soft, p.ink, 0.5);
        for (i = 0; i < 14; i++) wc(c, r, r() * W, H * (0.05 + r() * 0.35), W * (0.3 + r() * 0.3), H * (0.07 + r() * 0.06), gauss(r) * 0.15, i % 3 ? p.soft : p.acc2, { layers: 24, alpha: 0.022 });
        wc(c, r, W * 0.5, H * 0.24, 110 * u, 110 * u, 0, p.acc2, { layers: 24, alpha: 0.05 });
        for (i = 0; i < 6; i++) { c.save(); c.translate(gauss(r) * 3 * u, gauss(r) * 3 * u); c.globalCompositeOperation = "multiply"; mosque(c, W / 2, base, 150 * u, rgba(sh, 0.16)); c.restore(); }
        wc(c, r, W * 0.5, base + 6 * u, W * 0.55, 18 * u, 0, sh, { layers: 10, alpha: 0.06 });
        crescent(c, W * 0.5, base - 150 * u * 1.7, 150 * u * 0.07, p.acc);
        for (i = 0; i < 9; i++) { var x = W * (0.15 + r() * 0.7), y = H * (0.04 + r() * 0.2); c.beginPath(); star5(c, x, y, (3 + r() * 5) * u, r()); c.fillStyle = foilG(c, x - 8 * u, y - 8 * u, x + 8 * u, y + 8 * u, p); c.fill(); }
        c.save(); c.strokeStyle = foilG(c, 0, 0, W, H, p); c.lineWidth = 1.4 * u; c.strokeRect(44 * u, 44 * u, W - 88 * u, H - 88 * u); c.restore();
      } },
    { id: "silk-ribbon", kind: ["birthday", "wedding"], tag: "Luxury", name: "Silk Ribbon", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat", display: "GreatVibes" }, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Blush satin", "#fdf9f7", "#3b2c2c", "#d99aa5", "#f7d9de", "#a85d6d"), P("Champagne satin", "#fcfaf5", "#3a3127", "#c9a76b", "#f2e2bd", "#94753d"), P("Navy satin", "#fbfbfa", "#1f2a3d", "#2f4b7c", "#8fa8d6", "#16284a")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.36, w: W * 0.7, h: H * 0.57 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 55);
        ribbonBow(c, W / 2, H * 0.16, u, p, W);
        noise(c, W, H, 0.02);
      } },
    /* ---- Wedding ---- */
    /* ---- Seasonal (greeting cards for occasions) ---- */
    { id: "winter-wreath", kind: ["greeting"], tag: "Watercolour", name: "Winter Wreath", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Ivory & red", "#fdfaf4", "#2f2a26", "#a8823a", "#efd796", "#b3262f"), P("Snow white", "#f9fbfc", "#22303a", "#7d8796", "#dfe5ec", "#a8323c"), P("Kraft paper", "#efe3cf", "#3a2b1e", "#94743a", "#e4c98a", "#9e2b2b")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.5, w: W * 0.72, h: H * 0.43 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 1225);
        var r = rng(2512), cx = W / 2, cy = H * 0.255, R = 205 * u, i, a, x, y, greens = ["#2f5d46", "#3d7a57", "#5b8f6a", "#24483a"], red = p.soft || "#b3262f";
                for (i = 0; i < 120; i++) { a = i / 120 * 6.283 + gauss(r) * 0.05; var rr = R * (0.86 + r() * 0.28); x = cx + Math.cos(a) * rr; y = cy + Math.sin(a) * rr; wcLeaf(c, r, x, y, (34 + r() * 26) * u, a + Math.PI / 2 + (i % 2 ? 0.55 : -0.55) + gauss(r) * 0.3, greens[i % 4], u, 0.18); }
        for (i = 0; i < 22; i++) { a = i / 22 * 6.283 + r() * 0.3; x = cx + Math.cos(a) * R * (0.9 + r() * 0.24); y = cy + Math.sin(a) * R * 1.02; wc(c, r, x, y, 13 * u, 13 * u, 0, "#9fb3a7", { layers: 8, alpha: 0.08, it: 2 }); }
        for (i = 0; i < 13; i++) {
          a = i / 13 * 6.283 + 0.2 + r() * 0.2; x = cx + Math.cos(a) * R; y = cy + Math.sin(a) * R;
          for (var k = 0; k < 3; k++) { var bx = x + Math.cos(k * 2.1 + i) * 9 * u, by = y + Math.sin(k * 2.1 + i) * 9 * u; wc(c, r, bx, by, 8 * u, 8 * u, 0, red, { layers: 8, alpha: 0.14, it: 2, n: 8 }); c.beginPath(); c.arc(bx - 2.5 * u, by - 2.5 * u, 2 * u, 0, 7); c.fillStyle = "rgba(255,255,255,0.7)"; c.fill(); }
        }
        var rp = { acc: red, acc2: mix(red, "#ffffff", 0.45), soft: mix(red, "#000000", 0.35) };
        ribbonBow(c, cx, cy + R * 1.02, u * 0.5, rp, W, true);
        for (i = 0; i < 40; i++) { c.beginPath(); c.arc(r() * W, r() * H * 0.48, (1 + r() * 2.2) * u, 0, 7); c.fillStyle = rgba(p.acc, 0.25 + r() * 0.3); c.fill(); }
      } },
    { id: "snowy-village", kind: ["greeting"], tag: "Watercolour", name: "Snowy Village", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Midnight blue", "#fbfaf7", "#1e2a3f", "#a8823a", "#efd796", "#2e4a7a"), P("Dusk violet", "#fbf9fb", "#2a2240", "#a8823a", "#efd796", "#5a4a8c"), P("Winter teal", "#f8fbfb", "#173236", "#a8823a", "#efd796", "#2a6c74")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.52, w: W * 0.72, h: H * 0.42 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 1224);
        var r = rng(24), i, sky = p.soft, hz = H * 0.36;
        for (i = 0; i < 14; i++) wc(c, r, r() * W, H * (Math.pow(r(), 1.3) * 0.3), W * (0.3 + r() * 0.3), H * (0.07 + r() * 0.05), gauss(r) * 0.2, i % 4 ? sky : mix(sky, "#000000", 0.3), { layers: 22, alpha: 0.03 });
        var mg = c.createRadialGradient(W * 0.78, H * 0.09, 20 * u, W * 0.78, H * 0.09, 110 * u); mg.addColorStop(0, "rgba(255,246,216,0.55)"); mg.addColorStop(1, "rgba(255,246,216,0)"); c.fillStyle = mg; c.fillRect(0, 0, W, H * 0.4); c.beginPath(); c.arc(W * 0.78, H * 0.09, 30 * u, 0, 7); c.fillStyle = "#fff8e3"; c.fill();
        for (i = 0; i < 26; i++) { var sx = r() * W, sy = r() * H * 0.28; c.beginPath(); if (r() < 0.25) star5(c, sx, sy, (3 + r() * 4) * u, r()); else c.arc(sx, sy, (0.8 + r() * 1.4) * u, 0, 7); c.fillStyle = r() < 0.4 ? foilG(c, sx - 6 * u, sy - 6 * u, sx + 6 * u, sy + 6 * u, p) : "rgba(255,255,255,0.9)"; c.fill(); }
        function hill(y0, amp, ph, shade) {
          c.save(); c.beginPath(); c.moveTo(-10, H); for (var x = -10; x <= W + 10; x += W / 50) c.lineTo(x, y0 + Math.sin(x / W * 3.2 + ph) * amp); c.lineTo(W + 10, H); c.closePath();
          c.fillStyle = p.bg; c.fill(); c.clip(); wc(c, r, W * 0.5, y0 + 10 * u, W * 0.7, 26 * u, 0, shade, { layers: 14, alpha: 0.035 }); c.restore();
        }
        hill(hz - 30 * u, 16 * u, 0.8, sky);
        function tree(x, y, s, col) { for (var k = 0; k < 3; k++) { var ty = y - s * (0.35 + k * 0.42), w = s * (0.62 - k * 0.15); c.beginPath(); c.moveTo(x - w, ty + s * 0.3); c.lineTo(x, ty - s * 0.42); c.lineTo(x + w, ty + s * 0.3); c.closePath(); c.fillStyle = col; c.fill(); c.beginPath(); c.moveTo(x - w * 0.5, ty - s * 0.02); c.lineTo(x, ty - s * 0.42); c.lineTo(x + w * 0.45, ty - s * 0.04); c.closePath(); c.fillStyle = "rgba(255,255,255,0.85)"; c.fill(); } }
        function house(x, y, w, h, col) {
          c.fillStyle = col; c.fillRect(x - w / 2, y - h, w, h);
          c.beginPath(); c.moveTo(x - w * 0.62, y - h); c.lineTo(x, y - h - w * 0.55); c.lineTo(x + w * 0.62, y - h); c.closePath(); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = rgba(col, 0.6); c.lineWidth = 1 * u; c.stroke();
          var gw = c.createRadialGradient(x, y - h * 0.5, 0, x, y - h * 0.5, w * 0.9); gw.addColorStop(0, "rgba(255,214,120,0.55)"); gw.addColorStop(1, "rgba(255,214,120,0)"); c.fillStyle = gw; c.fillRect(x - w, y - h * 1.4, w * 2, h * 1.6);
          c.fillStyle = "#ffd27a"; c.fillRect(x - w * 0.28, y - h * 0.68, w * 0.2, h * 0.24); c.fillRect(x + w * 0.08, y - h * 0.68, w * 0.2, h * 0.24); c.fillStyle = mix(col, "#000000", 0.3); c.fillRect(x - w * 0.1, y - h * 0.34, w * 0.2, h * 0.34);
        }
        var hc = mix(sky, p.ink, 0.35), tc = mix("#2f5d46", sky, 0.25);
        [[0.08, 50], [0.16, 38], [0.86, 52], [0.93, 40], [0.36, 30], [0.66, 34]].forEach(function (k) { tree(W * k[0], hz - 18 * u + Math.sin(k[0] * 3.2 + 0.8) * 16 * u, k[1] * u * 1.6, tc); });
        [[0.27, 74, 52], [0.47, 90, 64], [0.58, 66, 48], [0.75, 80, 56]].forEach(function (k) { house(W * k[0], hz - 10 * u + Math.sin(k[0] * 3.2 + 0.8) * 16 * u, k[1] * u, k[2] * u, k[0] === 0.47 ? mix(p.soft, "#8e2b2b", 0.5) : hc); });
        hill(hz + 6 * u, 12 * u, 2.4, mix(sky, "#ffffff", 0.2));
        for (i = 0; i < 70; i++) { c.beginPath(); c.arc(r() * W, r() * hz, (1 + r() * 2) * u, 0, 7); c.fillStyle = "rgba(255,255,255,0.9)"; c.fill(); }
        c.save(); c.strokeStyle = foilG(c, W * 0.3, 0, W * 0.7, 0, p); c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(W * 0.36, H * 0.475); c.lineTo(W * 0.64, H * 0.475); c.stroke(); c.restore();
      } },
    { id: "foil-baubles", kind: ["greeting"], tag: "Foil", name: "Gold Baubles", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Pine green", "#0f2e24", "#f2ecdc", "#cfa955", "#f6e1a6", "#b3262f"), P("Burgundy", "#4a1020", "#f6e9dc", "#cfa955", "#f6e1a6", "#1f5a44"), P("Midnight silver", "#0f1a30", "#eef0f4", "#b9c0cc", "#f2f4f8", "#8e2b3b")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.43, w: W * 0.72, h: H * 0.5 }; },
      draw: function (c, W, H, p, u) {
        var bg = c.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, H * 0.85); bg.addColorStop(0, mix(p.bg, "#ffffff", 0.1)); bg.addColorStop(1, mix(p.bg, "#000000", 0.3)); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        paper(c, W, H, u, p, 7); var r = rng(1212), g = foilG(c, 0, 0, W, H * 0.4, p);
        [[0.17, 0.15, 48, 1], [0.33, 0.25, 62, 0], [0.5, 0.12, 54, 2], [0.67, 0.27, 66, 1], [0.84, 0.17, 50, 0]].forEach(function (k, i) {
          var x = W * k[0], y = H * k[1], R = k[2] * u;
          c.save(); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(x, -5); c.lineTo(x, y - R - 12 * u); c.stroke(); c.restore();
          c.save(); c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 24 * u; c.shadowOffsetY = 10 * u; c.beginPath(); c.arc(x, y, R, 0, 7);
          if (k[3] === 1) { var rg = c.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.05, x, y, R); rg.addColorStop(0, mix(p.soft, "#ffffff", 0.45)); rg.addColorStop(0.5, p.soft); rg.addColorStop(1, mix(p.soft, "#000000", 0.45)); c.fillStyle = rg; } else c.fillStyle = foilG(c, x - R, y - R, x + R, y + R, p);
          c.fill(); c.restore();
          c.save(); c.beginPath(); c.arc(x, y, R, 0, 7); c.clip();
          if (k[3] === 2) { c.strokeStyle = rgba(p.bg, 0.5); c.lineWidth = 2 * u; for (var j = -2; j <= 2; j++) { c.beginPath(); c.ellipse(x, y + j * R * 0.32, R, R * 0.12, 0, 0, 7); c.stroke(); } }
          else { c.strokeStyle = k[3] === 1 ? g : rgba(p.bg, 0.45); c.lineWidth = 3 * u; c.beginPath(); c.ellipse(x, y, R * 1.02, R * 0.22, 0, 0, Math.PI); c.stroke(); for (j = 0; j < 7; j++) { c.beginPath(); c.arc(x - R * 0.75 + j * R * 0.25, y + R * 0.2 + Math.sin(j) * 2 * u, 2.4 * u, 0, 7); c.fillStyle = k[3] === 1 ? g : rgba(p.bg, 0.6); c.fill(); } }
          var hl = c.createRadialGradient(x - R * 0.4, y - R * 0.45, 0, x - R * 0.4, y - R * 0.45, R * 0.6); hl.addColorStop(0, "rgba(255,255,255,0.7)"); hl.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = hl; c.fillRect(x - R, y - R, R * 2, R * 2);
          c.restore();
          c.fillStyle = g; c.fillRect(x - R * 0.22, y - R - 12 * u, R * 0.44, 13 * u); c.strokeStyle = g; c.lineWidth = 1.6 * u; c.beginPath(); c.arc(x, y - R - 15 * u, 5 * u, 0, 7); c.stroke();
          void i;
        });
        for (var i = 0; i < 55; i++) { c.beginPath(); c.arc(r() * W, r() * H, (0.8 + r() * 1.8) * u, 0, 7); c.fillStyle = rgba(p.acc2, 0.25 + r() * 0.5); c.fill(); }
        c.save(); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.strokeRect(40 * u, 40 * u, W - 80 * u, H - 80 * u); c.restore();
      } },
    { id: "gold-tree", kind: ["greeting"], tag: "Foil", name: "Golden Tree", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Ivory & gold", "#fbf7ef", "#2f2a24", "#b08a3a", "#f1dc9c", "#b3262f"), P("Navy & gold", "#13213a", "#f3ecdc", "#cfa955", "#f6e1a6", "#c23b3b"), P("Green & gold", "#12352b", "#f1ecdd", "#cfa955", "#f6e1a6", "#d9534f")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.56, w: W * 0.72, h: H * 0.37 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 5); if (lum(p.bg) < 0.4) vignette(c, W, H, "#000000", 0.3);
        var r = rng(25), cx = W / 2, top = H * 0.1, bot = H * 0.47, hw = W * 0.24, g = foilG(c, cx - hw, top, cx + hw, bot, p), i, t, x, y;
        for (i = 0; i < 520; i++) { t = Math.pow(r(), 0.75); y = top + t * (bot - top); x = cx + (r() * 2 - 1) * hw * t; c.beginPath(); c.arc(x, y, (1 + r() * 2.4) * u, 0, 7); c.fillStyle = r() < 0.85 ? g : p.soft; c.fill(); }
        c.save(); c.strokeStyle = g; c.lineWidth = 1.6 * u; c.lineCap = "round";
        for (var k = 0; k < 5; k++) { c.beginPath(); for (i = 0; i <= 30; i++) { t = 0.15 + k * 0.17 + i / 30 * 0.12; y = top + t * (bot - top); x = cx + (i / 15 - 1) * hw * t; i ? c.lineTo(x, y + Math.sin(i / 30 * Math.PI) * 14 * u) : c.moveTo(x, y); } c.stroke(); }
        c.restore();
        for (i = 0; i < 14; i++) { t = 0.2 + r() * 0.75; y = top + t * (bot - top); x = cx + (r() * 2 - 1) * hw * t * 0.85; c.beginPath(); c.arc(x, y, (5 + r() * 4) * u, 0, 7); c.fillStyle = p.soft; c.fill(); c.beginPath(); c.arc(x - 2 * u, y - 2 * u, 1.6 * u, 0, 7); c.fillStyle = "rgba(255,255,255,0.7)"; c.fill(); }
        c.fillStyle = g; c.fillRect(cx - 12 * u, bot + 2 * u, 24 * u, 26 * u);
        var gl = c.createRadialGradient(cx, top - 6 * u, 0, cx, top - 6 * u, 70 * u); gl.addColorStop(0, rgba(p.acc2, 0.55)); gl.addColorStop(1, rgba(p.acc2, 0)); c.fillStyle = gl; c.fillRect(cx - 80 * u, top - 80 * u, 160 * u, 160 * u);
        c.beginPath(); star5(c, cx, top - 6 * u, 26 * u, 0); c.fillStyle = g; c.fill();
      } },
    { id: "fireworks", kind: ["greeting"], tag: "Foil", name: "Midnight Fireworks", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Midnight", "#0b1026", "#f2eee4", "#d4af5a", "#f7e3a6", "#e85d75"), P("Black & gold", "#0c0c0e", "#f3ede0", "#d4af5a", "#f7e3a6", "#c9cdd6"), P("Deep purple", "#1a0f33", "#f3ecf7", "#d4af5a", "#f7e3a6", "#4fc3f7")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.47, w: W * 0.72, h: H * 0.46 }; },
      draw: function (c, W, H, p, u) {
        var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, mix(p.bg, "#000000", 0.35)); bg.addColorStop(1, mix(p.bg, "#ffffff", 0.06)); c.fillStyle = bg; c.fillRect(0, 0, W, H);
        paper(c, W, H, u, p, 31); var r = rng(2027), cols = [p.acc2, p.soft, mix(p.acc2, "#ffffff", 0.5), p.acc];
        c.save(); c.globalCompositeOperation = "lighter";
        [[0.28, 0.16, 150], [0.7, 0.12, 120], [0.52, 0.3, 105], [0.15, 0.34, 70], [0.86, 0.32, 82]].forEach(function (b, bi) {
          var x = W * b[0], y = H * b[1], R = b[2] * u, col = cols[bi % 4], n = 44;
          var gl = c.createRadialGradient(x, y, 0, x, y, R * 1.1); gl.addColorStop(0, rgba(col, 0.25)); gl.addColorStop(1, rgba(col, 0)); c.fillStyle = gl; c.fillRect(x - R * 1.2, y - R * 1.2, R * 2.4, R * 2.4);
          for (var i = 0; i < n; i++) { var a = i / n * 6.283 + r() * 0.05, l = R * (0.75 + r() * 0.3), gr = c.createLinearGradient(x + Math.cos(a) * l * 0.2, y + Math.sin(a) * l * 0.2, x + Math.cos(a) * l, y + Math.sin(a) * l);
            gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(col, 0.95)); c.strokeStyle = gr; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(x + Math.cos(a) * l * 0.2, y + Math.sin(a) * l * 0.2); c.quadraticCurveTo(x + Math.cos(a) * l * 0.7, y + Math.sin(a) * l * 0.7 + 6 * u, x + Math.cos(a) * l, y + Math.sin(a) * l + 10 * u); c.stroke();
            c.beginPath(); c.arc(x + Math.cos(a) * l, y + Math.sin(a) * l + 10 * u, 2.4 * u, 0, 7); c.fillStyle = rgba(col, 1); c.fill(); }
        });
        c.restore();
        for (var i = 0; i < 90; i++) { c.beginPath(); c.arc(r() * W, r() * H * 0.45, (0.6 + r() * 1.4) * u, 0, 7); c.fillStyle = rgba(cols[i % 4], 0.3 + r() * 0.6); c.fill(); }
        c.save(); c.strokeStyle = foilG(c, W * 0.3, 0, W * 0.7, 0, p); c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(W * 0.3, H * 0.445); c.lineTo(W * 0.7, H * 0.445); c.stroke(); c.restore();
      } },
    { id: "kings-star", kind: ["greeting"], tag: "Watercolour", name: "Star of the East", fonts: CLASSIC, rule: ruleStar, foil: true, premium: true,
      pal: [P("Night blue", "#fbf8f2", "#1f2440", "#b08a3a", "#f3dc98", "#2f3f7a"), P("Desert sand", "#fcf8f0", "#3a2a1f", "#b08a3a", "#f3dc98", "#b0703a"), P("Royal purple", "#fbf7fb", "#2e1a40", "#b08a3a", "#f3dc98", "#5e3a8c")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.5, w: W * 0.72, h: H * 0.43 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 61);
        var r = rng(106), i, g = foilG(c, 0, 0, W, H * 0.45, p);
        for (i = 0; i < 14; i++) wc(c, r, r() * W, H * (Math.pow(r(), 1.3) * 0.3), W * (0.3 + r() * 0.3), H * (0.07 + r() * 0.05), gauss(r) * 0.2, i % 4 ? p.soft : mix(p.soft, "#000000", 0.3), { layers: 22, alpha: 0.03 });
        var sx = W * 0.62, sy = H * 0.12;
        c.save(); c.globalCompositeOperation = "screen"; for (i = 0; i < 26; i++) { var a = 2.55 + gauss(r) * 0.05, l = (180 + r() * 220) * u; c.strokeStyle = rgba(p.acc2, 0.12 + r() * 0.2); c.lineWidth = (0.8 + r() * 1.6) * u; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); c.stroke(); } c.restore();
        var gl = c.createRadialGradient(sx, sy, 0, sx, sy, 90 * u); gl.addColorStop(0, rgba(p.acc2, 0.7)); gl.addColorStop(1, rgba(p.acc2, 0)); c.fillStyle = gl; c.fillRect(sx - 90 * u, sy - 90 * u, 180 * u, 180 * u);
        c.save(); c.translate(sx, sy); c.beginPath(); for (i = 0; i < 16; i++) { var aa = i * Math.PI / 8 - Math.PI / 2, rr = i % 2 ? 7 * u : (i % 4 ? 22 * u : 40 * u); i ? c.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr) : c.moveTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } c.closePath(); c.fillStyle = g; c.fill(); c.restore();
        for (i = 0; i < 30; i++) { c.beginPath(); c.arc(r() * W, r() * H * 0.3, (0.8 + r() * 1.6) * u, 0, 7); c.fillStyle = "rgba(255,255,255,0.85)"; c.fill(); }
        c.save(); c.beginPath(); c.moveTo(-10, H * 0.4); for (var x = 0; x <= W + 10; x += W / 40) c.lineTo(x, H * 0.37 + Math.sin(x / W * 4 + 1) * 14 * u); c.lineTo(W + 10, H * 0.44); c.lineTo(-10, H * 0.44); c.closePath(); c.clip(); wc(c, r, W / 2, H * 0.41, W * 0.65, 30 * u, 0, "#c99a5a", { layers: 16, alpha: 0.05 }); c.restore();
        function crown(x, y, s) { c.beginPath(); c.moveTo(x - s, y); c.lineTo(x - s, y - s * 0.7); c.lineTo(x - s * 0.5, y - s * 0.3); c.lineTo(x, y - s); c.lineTo(x + s * 0.5, y - s * 0.3); c.lineTo(x + s, y - s * 0.7); c.lineTo(x + s, y); c.closePath(); c.fillStyle = g; c.fill(); [-1, 0, 1].forEach(function (k) { c.beginPath(); c.arc(x + k * s, y - (k ? s * 0.78 : s * 1.08), s * 0.1, 0, 7); c.fill(); }); c.fillStyle = p.soft; c.beginPath(); c.arc(x, y - s * 0.25, s * 0.12, 0, 7); c.fill(); }
        crown(W * 0.34, H * 0.36, 34 * u); crown(W * 0.5, H * 0.345, 42 * u); crown(W * 0.66, H * 0.36, 34 * u);
      } },
    { id: "wc-hearts", kind: ["greeting"], tag: "Watercolour", name: "Watercolour Hearts", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Rose red", "#fdf8f6", "#3b2226", "#a8823a", "#efd796", "#c8324a"), P("Blush pink", "#fdf9f8", "#3e2a2e", "#a8823a", "#efd796", "#e38aa0"), P("Berry", "#fcf8f9", "#33202a", "#a8823a", "#efd796", "#8e2453")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.49, w: W * 0.72, h: H * 0.44 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 214);
        var r = rng(1402), i, cols = [p.soft, mix(p.soft, "#ffffff", 0.35), mix(p.soft, "#000000", 0.2)];
        function heartPts(x, y, s, rot) { var pts = []; for (var k = 0; k < 16; k++) { var t = k / 16 * 6.283, hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); var cr = Math.cos(rot), sr = Math.sin(rot); pts.push([x + (hx * cr - hy * sr) * s / 16, y + (hx * sr + hy * cr) * s / 16, 0.25]); } return pts; }
        for (i = 0; i < 16; i++) { var a = r() * 6.283, d = (120 + r() * 210) * u, x = W / 2 + Math.cos(a) * d * 1.3, y = H * 0.24 + Math.sin(a) * d * 0.7, s = (16 + r() * 34) * u; wcFill(c, r, heartPts(x, y, s, gauss(r) * 0.4), cols[i % 3], { layers: 12, alpha: 0.06, edge: 0.18, lw: u }); }
        wcFill(c, r, heartPts(W / 2, H * 0.245, 150 * u, -0.05), p.soft, { layers: 26, alpha: 0.045, edge: 0.2, lw: 1.3 * u });
        wcFill(c, r, heartPts(W / 2 + 10 * u, H * 0.24, 105 * u, 0.04), mix(p.soft, "#000000", 0.15), { layers: 14, alpha: 0.03 });
        var g = foilG(c, 0, 0, W, H * 0.5, p);
        for (i = 0; i < 12; i++) { var hx = W * (0.08 + r() * 0.84), hy = H * (0.04 + r() * 0.4), hs = (6 + r() * 8) * u; c.beginPath(); heart(c, hx, hy - hs * 0.6, hs); c.fillStyle = g; c.fill(); }
      } },
    { id: "tulips", kind: ["greeting"], tag: "Watercolour", name: "Tulip Bouquet", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots, foil: true, premium: true,
      pal: [Object.assign(P("Spring pink", "#fdfaf6", "#3b2a2c", "#a8823a", "#efd796", "#e0708a"), { fl: ["#f6b3c2", "#e0708a", "#c43f62"], leaf: "#6f9a63" }),
            Object.assign(P("Sunshine", "#fffbf3", "#3d3020", "#a8823a", "#efd796", "#f2a541"), { fl: ["#f9da7a", "#f2a541", "#e0683a"], leaf: "#6f9a63" }),
            Object.assign(P("Lilac & white", "#fbfafd", "#2f2a3d", "#a8823a", "#efd796", "#a98bd6"), { fl: ["#e6dcf6", "#a98bd6", "#7a5bb5"], leaf: "#6f8f72" })],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.5, w: W * 0.72, h: H * 0.43 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 33);
        var r = rng(707), fl = p.fl || [p.acc2, p.soft, p.acc], lf = p.leaf || "#6f9a63", bx = W / 2, by = H * 0.47, i;
        var heads = [[-0.62, 300], [-0.35, 340], [-0.12, 360], [0.1, 350], [0.33, 330], [0.58, 300], [-0.22, 250], [0.24, 255]];
        heads.forEach(function (h, k) {
          var a = -Math.PI / 2 + h[0], L = h[1] * u, tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L;
          c.save(); c.strokeStyle = rgba(lf, 0.85); c.lineWidth = 3 * u; c.lineCap = "round"; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + Math.cos(a) * L * 0.5 + gauss(r) * 20 * u, by + Math.sin(a) * L * 0.5, tx, ty + 30 * u); c.stroke(); c.restore();
          if (k < 6) wcLeaf(c, r, bx + Math.cos(a) * L * 0.25, by + Math.sin(a) * L * 0.25, L * 0.55, a + (h[0] < 0 ? -0.35 : 0.35), lf, u, 0.16);
        });
        heads.forEach(function (h, k) {
          var a = -Math.PI / 2 + h[0], L = h[1] * u, tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L, s = (k > 5 ? 30 : 38) * u, col = fl[k % 3], rot = h[0] * 0.5;
          wc(c, r, tx - s * 0.45, ty, s * 0.42, s * 0.85, rot - 0.25, col, { layers: 12, alpha: 0.07, edge: 0.2, lw: u, s: 0.6 });
          wc(c, r, tx + s * 0.45, ty, s * 0.42, s * 0.85, rot + 0.25, col, { layers: 12, alpha: 0.07, edge: 0.2, lw: u, s: 0.6 });
          wc(c, r, tx, ty - s * 0.1, s * 0.48, s * 0.95, rot, mix(col, "#000000", 0.12), { layers: 12, alpha: 0.07, edge: 0.22, lw: u, s: 0.6 });
        });
        var g = foilG(c, bx - 60 * u, by, bx + 60 * u, by + 40 * u, p);
        c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(bx - 40 * u, by - 6 * u); c.lineTo(bx + 40 * u, by - 6 * u); c.lineTo(bx + 26 * u, by + 26 * u); c.lineTo(bx - 26 * u, by + 26 * u); c.closePath(); c.fill(); c.restore();
        for (i = 0; i < 16; i++) { c.beginPath(); c.arc(W * (0.12 + r() * 0.76), H * (0.04 + r() * 0.42), (1.5 + r() * 3) * u, 0, 7); c.fillStyle = rgba(fl[i % 3], 0.4); c.fill(); }
      } },
    { id: "plaid", kind: ["greeting"], tag: "Classic", name: "Heritage Tartan", fonts: { script: "GreatVibes", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDiamond, foil: true, premium: true, inner: true,
      pal: [P("Navy tartan", "#f7f2e7", "#1f2a3d", "#a8823a", "#efd796", "#1f3a5f"), P("Forest tartan", "#f6f3e8", "#1e3328", "#a8823a", "#efd796", "#24533f"), P("Red tartan", "#f8f2ea", "#3a1c1c", "#a8823a", "#efd796", "#9e2b2b")],
      box: function (W, H) { return { x: W * 0.2, y: H * 0.2, w: W * 0.6, h: H * 0.62 }; },
      draw: function (c, W, H, p, u) {
        var base = p.soft || "#1f3a5f"; c.fillStyle = base; c.fillRect(0, 0, W, H);
        function stripes(vert) { [[0.06, 0.12, "#000000", 0.28], [0.2, 0.02, "#ffffff", 0.35], [0.3, 0.16, "#000000", 0.18], [0.52, 0.04, p.acc2, 0.5], [0.7, 0.1, "#000000", 0.25], [0.86, 0.02, "#c23b3b", 0.55]].forEach(function (s) {
          var period = 180 * u; c.fillStyle = rgba(s[2], s[3]); for (var o = -period; o < (vert ? W : H) + period; o += period) { var a = o + s[0] * period, w = s[1] * period; if (vert) c.fillRect(a, 0, w, H); else c.fillRect(0, a, W, w); } }); }
        stripes(true); stripes(false); noise(c, W, H, 0.08);
        var m = 92 * u, k = 30 * u, g = foilG(c, 0, 0, W, H, p);
        c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 30 * u; c.shadowOffsetY = 10 * u; cutRect(c, m, m, W - 2 * m, H - 2 * m, k); c.fillStyle = p.bg; c.fill(); c.restore();
        paper(c, W, H, u, p, 9);
        c.save(); c.strokeStyle = g; c.lineWidth = 2.4 * u; cutRect(c, m + 16 * u, m + 16 * u, W - 2 * m - 32 * u, H - 2 * m - 32 * u, k - 8 * u); c.stroke(); c.restore();
      } },
    { id: "spring-eggs", kind: ["greeting"], tag: "Watercolour", name: "Painted Eggs", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots, premium: true,
      pal: [Object.assign(P("Pastel spring", "#fdfbf6", "#3a3329", "#7a9a5a", "#e9d38a", "#f3b6c2"), { fl: ["#f3b6c2", "#a8d1e7", "#f6dc85", "#b9dfb0", "#cdb8ea"] }),
            Object.assign(P("Sky & lemon", "#f9fbfd", "#25344a", "#4f86b8", "#bcd8ef", "#a8d1e7"), { fl: ["#a8d1e7", "#f6dc85", "#ffffff", "#9fc5e8", "#f6dc85"] }),
            Object.assign(P("Blossom", "#fdf9f8", "#3e2a2e", "#c0707e", "#f3c1c7", "#f3b6c2"), { fl: ["#f3b6c2", "#f7d7de", "#e58ea2", "#fbe3c4", "#f3b6c2"] })],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.5, w: W * 0.72, h: H * 0.43 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 328);
        var r = rng(2803), fl = p.fl || [p.soft, p.acc2, p.acc], i;
        for (i = 0; i < 40; i++) { var a = Math.PI + (i / 40) * Math.PI, d = 230 * u + r() * 40 * u; wcLeaf(c, r, W / 2 + Math.cos(a) * d * 1.05, H * 0.43 + Math.sin(a) * d * 0.28 + 30 * u, (40 + r() * 40) * u, a + Math.PI + gauss(r) * 0.6, i % 2 ? "#9bb37a" : "#c2a46a", u, 0.12); }
        var eggs = [[0.3, 0.33, -0.25], [0.44, 0.3, -0.08], [0.58, 0.31, 0.1], [0.71, 0.34, 0.28], [0.51, 0.38, 0.02]];
        eggs.forEach(function (e, k) {
          var x = W * e[0], y = H * e[1], ew = 52 * u, eh = 70 * u, col = fl[k % fl.length];
          c.save(); c.translate(x, y); c.rotate(e[2]); c.beginPath(); c.ellipse(0, 0, ew, eh, 0, 0, 7);
          c.save(); c.shadowColor = "rgba(60,40,20,0.2)"; c.shadowBlur = 16 * u; c.shadowOffsetY = 8 * u; c.fillStyle = p.bg; c.fill(); c.restore();
          c.clip(); wc(c, r, 0, 0, ew, eh, 0, col, { layers: 16, alpha: 0.12, s: 0.4 });
          c.strokeStyle = rgba(mix(col, "#000000", 0.35), 0.55); c.lineWidth = 3 * u; c.lineJoin = "round";
          if (k % 3 === 0) { c.beginPath(); for (var j = -6; j <= 6; j++) c.lineTo(j * ew / 6, -eh * 0.1 + (j % 2 ? 12 : -12) * u); c.stroke(); c.beginPath(); for (j = -6; j <= 6; j++) c.lineTo(j * ew / 6, eh * 0.3 + (j % 2 ? 10 : -10) * u); c.stroke(); }
          else if (k % 3 === 1) { for (j = 0; j < 14; j++) { c.beginPath(); c.arc((r() - 0.5) * ew * 1.6, (r() - 0.5) * eh * 1.6, (4 + r() * 4) * u, 0, 7); c.fillStyle = rgba("#ffffff", 0.75); c.fill(); } }
          else { [-0.35, 0, 0.35].forEach(function (yy) { c.beginPath(); c.moveTo(-ew, yy * eh); c.lineTo(ew, yy * eh); c.stroke(); }); }
          var hl = c.createRadialGradient(-ew * 0.35, -eh * 0.4, 0, -ew * 0.35, -eh * 0.4, ew * 0.7); hl.addColorStop(0, "rgba(255,255,255,0.55)"); hl.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = hl; c.fillRect(-ew, -eh, ew * 2, eh * 2);
          c.restore();
        });
        for (i = 0; i < 22; i++) { var bx = W * (0.08 + r() * 0.84), by = H * (0.03 + r() * 0.2); for (var q = 0; q < 5; q++) { var aa = q / 5 * 6.283; wc(c, r, bx + Math.cos(aa) * 7 * u, by + Math.sin(aa) * 7 * u, 6 * u, 5 * u, aa, fl[0], { layers: 3, alpha: 0.14, it: 2, n: 6 }); } c.beginPath(); c.arc(bx, by, 2 * u, 0, 7); c.fillStyle = "#e9c46a"; c.fill(); }
      } },
    { id: "white-lilies", kind: ["greeting"], tag: "Watercolour", name: "White Lilies", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat" }, rule: ruleDots, premium: true,
      pal: [P("Soft sage", "#f8f8f4", "#2f3530", "#6f7d6c", "#c9d3c6", "#9fb09a"), P("Dove grey", "#f7f7f8", "#2d2f35", "#6f7480", "#d3d6dc", "#a7acb6"), P("Lavender mist", "#f8f7fa", "#2f2c38", "#7a6f96", "#d8d2e6", "#a99cc6")],
      box: function (W, H) { return { x: W * 0.16, y: H * 0.46, w: W * 0.68, h: H * 0.46 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 404);
        var r = rng(17), lf = mix(p.soft, "#4f6b4a", 0.5), sh = p.soft, i;
        function lily(x, y, s, rot) {
          for (var k = 0; k < 6; k++) { var a = rot + k * Math.PI / 3 + gauss(r) * 0.08; wcFill(c, r, leafPts(x, y, s, s * 0.28, a, 0.22), k % 2 ? "#ffffff" : mix(sh, "#ffffff", 0.75), { layers: 10, alpha: 0.16, it: 2, edge: 0.35, lw: 0.9 * u, op: "source-over" });
            c.save(); c.strokeStyle = rgba(sh, 0.5); c.lineWidth = 0.9 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * s * 0.8, y + Math.sin(a) * s * 0.8); c.stroke(); c.restore(); }
          for (k = 0; k < 6; k++) { var b = rot + 0.3 + k * 0.25; c.strokeStyle = rgba(lf, 0.8); c.lineWidth = 1 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(b) * s * 0.45, y + Math.sin(b) * s * 0.45); c.stroke(); c.beginPath(); c.ellipse(x + Math.cos(b) * s * 0.48, y + Math.sin(b) * s * 0.48, 4 * u, 2 * u, b, 0, 7); c.fillStyle = "#b9894a"; c.fill(); }
        }
        c.save(); c.strokeStyle = rgba(lf, 0.85); c.lineWidth = 3 * u; c.lineCap = "round"; c.beginPath(); c.moveTo(W * 0.1, H * 0.46); c.quadraticCurveTo(W * 0.3, H * 0.3, W * 0.5, H * 0.17); c.stroke(); c.beginPath(); c.moveTo(W * 0.24, H * 0.37); c.quadraticCurveTo(W * 0.3, H * 0.3, W * 0.28, H * 0.21); c.stroke(); c.beginPath(); c.moveTo(W * 0.4, H * 0.25); c.quadraticCurveTo(W * 0.55, H * 0.24, W * 0.7, H * 0.28); c.stroke(); c.restore();
        [[0.15, 0.43, 2.4], [0.34, 0.33, 2.8], [0.45, 0.22, -0.6], [0.62, 0.27, 0.2]].forEach(function (q) { wcLeaf(c, r, W * q[0], H * q[1], 130 * u, q[2], lf, u, 0.16); });
        wc(c, r, W * 0.52, H * 0.15, 120 * u, 110 * u, 0, sh, { layers: 14, alpha: 0.025 });
        lily(W * 0.52, H * 0.155, 110 * u, -0.3); lily(W * 0.28, H * 0.2, 82 * u, 0.2); lily(W * 0.72, H * 0.27, 70 * u, 0.5);
        wc(c, r, W * 0.12, H * 0.09, 18 * u, 40 * u, 0.5, "#ffffff", { layers: 8, alpha: 0.2, op: "source-over", edge: 0.3, lw: u });
      } },
    { id: "pastel-clouds", kind: ["greeting"], tag: "Watercolour", name: "Pastel Clouds", fonts: { script: "Pinyon", serif: "Cormorant", caps: "Cinzel", sans: "Montserrat", display: "Pinyon" }, rule: ruleDots, foil: true, premium: true,
      pal: [P("Baby blue", "#f7fbfd", "#25364a", "#a8823a", "#efd796", "#a8cdea"), P("Baby pink", "#fdf8fa", "#3e2a33", "#a8823a", "#efd796", "#f3bfd0"), P("Mint & lemon", "#f8fcf9", "#24392f", "#a8823a", "#efd796", "#bfe3cf")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.47, w: W * 0.72, h: H * 0.46 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 1601);
        var r = rng(88), g = foilG(c, 0, 0, W, H * 0.45, p), i;
        function cloud(x, y, s) { [[0, 0, 1], [-0.9, 0.2, 0.7], [0.9, 0.2, 0.72], [-0.4, -0.35, 0.75], [0.45, -0.3, 0.68]].forEach(function (k) { wc(c, r, x + k[0] * s, y + k[1] * s, s * k[2] * 0.62, s * k[2] * 0.55, 0, p.soft, { layers: 10, alpha: 0.05, s: 0.5 }); }); }
        cloud(W * 0.28, H * 0.22, 90 * u); cloud(W * 0.72, H * 0.15, 75 * u); cloud(W * 0.6, H * 0.34, 60 * u); cloud(W * 0.12, H * 0.38, 45 * u);
        crescent(c, W * 0.5, H * 0.1, 30 * u, p.acc2);
        [[0.18, 0.05, 0.16], [0.4, 0.07, 0.2], [0.84, 0.04, 0.28], [0.32, 0.04, 0.12], [0.66, 0.06, 0.08]].forEach(function (k) { var x = W * k[0], y = H * k[2]; c.save(); c.strokeStyle = g; c.lineWidth = 1 * u; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - 12 * u); c.stroke(); c.beginPath(); star5(c, x, y, 13 * u, 0); c.fillStyle = g; c.fill(); c.restore(); });
        for (i = 0; i < 30; i++) { c.beginPath(); c.arc(r() * W, r() * H * 0.45, (1 + r() * 1.8) * u, 0, 7); c.fillStyle = g; c.fill(); }
      } },
    { id: "grad-cap", kind: ["greeting"], tag: "Luxury", name: "Graduation Cap", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Navy & gold", "#f9f8f5", "#1f2a3d", "#a8823a", "#efd796", "#1f2a3d"), P("Black & gold", "#f8f7f4", "#1b1b1d", "#a8823a", "#efd796", "#1b1b1d"), P("Burgundy & gold", "#faf6f4", "#3a1820", "#a8823a", "#efd796", "#6a1a2c")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.45, w: W * 0.72, h: H * 0.48 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 2027);
        var r = rng(77), cx = W / 2, cy = H * 0.2, s = 170 * u, cap = p.soft || "#1f2a3d", g = foilG(c, cx - s, cy - s, cx + s, cy + s, p), i;
        for (i = 0; i < 70; i++) { var a = r() * 6.283, d = (180 + r() * 220) * u, x = cx + Math.cos(a) * d * 1.2, y = cy + Math.sin(a) * d * 0.55; if (y > H * 0.42) continue; c.save(); c.translate(x, y); c.rotate(r() * 6); c.fillStyle = r() < 0.6 ? g : rgba(cap, 0.7); c.fillRect(-4 * u, -1.6 * u, 8 * u, 3.2 * u); c.restore(); }
        c.save(); c.shadowColor = "rgba(0,0,0,0.3)"; c.shadowBlur = 24 * u; c.shadowOffsetY = 12 * u;
        c.beginPath(); c.moveTo(cx - s * 0.55, cy + s * 0.12); c.lineTo(cx - s * 0.55, cy + s * 0.55); c.quadraticCurveTo(cx, cy + s * 0.8, cx + s * 0.55, cy + s * 0.55); c.lineTo(cx + s * 0.55, cy + s * 0.12); c.closePath();
        var bg2 = c.createLinearGradient(cx - s * 0.55, 0, cx + s * 0.55, 0); bg2.addColorStop(0, mix(cap, "#000000", 0.3)); bg2.addColorStop(0.5, mix(cap, "#ffffff", 0.12)); bg2.addColorStop(1, mix(cap, "#000000", 0.3)); c.fillStyle = bg2; c.fill();
        c.beginPath(); c.moveTo(cx, cy - s * 0.42); c.lineTo(cx + s * 1.05, cy); c.lineTo(cx, cy + s * 0.42); c.lineTo(cx - s * 1.05, cy); c.closePath();
        var tg = c.createLinearGradient(cx - s, cy - s * 0.4, cx + s, cy + s * 0.4); tg.addColorStop(0, mix(cap, "#ffffff", 0.18)); tg.addColorStop(1, mix(cap, "#000000", 0.2)); c.fillStyle = tg; c.fill(); c.restore();
        c.strokeStyle = g; c.lineWidth = 1.5 * u; c.stroke();
        c.beginPath(); c.arc(cx, cy, 9 * u, 0, 7); c.fillStyle = g; c.fill();
        c.save(); c.strokeStyle = g; c.lineWidth = 3 * u; c.lineCap = "round"; c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(cx + s * 0.6, cy + s * 0.05, cx + s * 0.78, cy + s * 0.2); c.lineTo(cx + s * 0.78, cy + s * 0.55); c.stroke();
        for (i = 0; i < 12; i++) { c.beginPath(); c.moveTo(cx + s * 0.78, cy + s * 0.55); c.lineTo(cx + s * 0.78 + (i - 6) * 1.6 * u, cy + s * 0.78); c.lineWidth = 1.6 * u; c.stroke(); } c.restore();
      } },
    { id: "diya-lights", kind: ["greeting"], tag: "Foil", name: "Diya Lights", fonts: CLASSIC, rule: ruleStar, foil: true, premium: true,
      pal: [P("Royal purple", "#2a0f3a", "#f8ecd8", "#e0b34f", "#f7dc8f", "#e8742a"), P("Maroon", "#4a0f1f", "#f8ecd8", "#e0b34f", "#f7dc8f", "#f29a2e"), P("Midnight teal", "#0b2f36", "#f2ecdc", "#e0b34f", "#f7dc8f", "#ef7f45")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.3, w: W * 0.72, h: H * 0.5 }; },
      draw: function (c, W, H, p, u) {
        var bg = c.createRadialGradient(W / 2, H * 0.5, 0, W / 2, H * 0.5, H * 0.8); bg.addColorStop(0, mix(p.bg, "#ffffff", 0.08)); bg.addColorStop(1, mix(p.bg, "#000000", 0.35)); c.fillStyle = bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 29);
        var r = rng(1029), g = foilG(c, 0, 0, W, H, p), mg = ["#f29a2e", "#f6c443", "#e8742a"], i, k;
        for (k = 0; k < 2; k++) { c.save(); c.beginPath(); for (i = 0; i <= 40; i++) { var x = i / 40 * W, y = (k ? 40 : 20) * u + Math.sin(i / 40 * Math.PI * (k ? 3 : 2)) * 40 * u; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = rgba("#5d8a4a", 0.8); c.lineWidth = 1.4 * u; c.stroke(); c.restore();
          for (i = 0; i <= 26; i++) { var xx = i / 26 * W, yy = (k ? 40 : 20) * u + Math.sin(i / 26 * Math.PI * (k ? 3 : 2)) * 40 * u; c.beginPath(); c.arc(xx, yy, 9 * u, 0, 7); c.fillStyle = mg[(i + k) % 3]; c.fill(); c.beginPath(); c.arc(xx - 2 * u, yy - 2 * u, 3 * u, 0, 7); c.fillStyle = "rgba(255,255,255,0.35)"; c.fill(); } }
        rosette(c, W / 2, H * 0.19, 62 * u, g, null, 1.6 * u);
        function diya(x, y, s) {
          var gl = c.createRadialGradient(x, y - s * 0.9, 0, x, y - s * 0.9, s * 3); gl.addColorStop(0, "rgba(255,190,80,0.55)"); gl.addColorStop(1, "rgba(255,190,80,0)"); c.fillStyle = gl; c.fillRect(x - s * 3, y - s * 4, s * 6, s * 6);
          c.beginPath(); c.moveTo(x - s, y - s * 0.25); c.quadraticCurveTo(x - s * 0.9, y + s * 0.55, x, y + s * 0.55); c.quadraticCurveTo(x + s * 0.9, y + s * 0.55, x + s * 1.15, y - s * 0.35); c.quadraticCurveTo(x, y - s * 0.05, x - s, y - s * 0.25); c.closePath();
          var bg3 = c.createLinearGradient(x, y - s * 0.3, x, y + s * 0.6); bg3.addColorStop(0, "#c8643a"); bg3.addColorStop(1, "#7a2e18"); c.fillStyle = bg3; c.fill(); c.strokeStyle = g; c.lineWidth = 1.4 * u; c.stroke();
          for (var d = 0; d < 5; d++) { c.beginPath(); c.arc(x - s * 0.6 + d * s * 0.3, y + s * 0.2, s * 0.06, 0, 7); c.fillStyle = g; c.fill(); }
          c.beginPath(); c.moveTo(x + s * 0.2, y - s * 0.2); c.quadraticCurveTo(x - s * 0.2, y - s * 0.8, x + s * 0.12, y - s * 1.3); c.quadraticCurveTo(x + s * 0.55, y - s * 0.7, x + s * 0.2, y - s * 0.2);
          var fg = c.createLinearGradient(x, y - s * 1.3, x, y - s * 0.2); fg.addColorStop(0, "#fff6c8"); fg.addColorStop(0.5, "#ffc24a"); fg.addColorStop(1, "#f26b1d"); c.fillStyle = fg; c.fill();
        }
        [[0.2, 32], [0.38, 40], [0.62, 40], [0.8, 32], [0.5, 48]].forEach(function (k2) { diya(W * k2[0], H * 0.9, k2[1] * u); });
        c.save(); c.strokeStyle = g; c.lineWidth = 1.2 * u; c.strokeRect(36 * u, 110 * u, W - 72 * u, H - 146 * u); c.restore();
      } },
    { id: "dove-wreath", kind: ["greeting"], tag: "Foil", name: "Dove & Olive", fonts: CLASSIC, rule: ruleDiamond, foil: true, premium: true,
      pal: [P("Ivory & gold", "#fbf8f1", "#2f2a24", "#a8823a", "#efd796", "#b8c4a2"), P("Sky blue & gold", "#f6f9fc", "#25344a", "#a8823a", "#efd796", "#a8c6e0"), P("Blush & gold", "#fcf7f6", "#3e2a2e", "#a8823a", "#efd796", "#efc6cc")],
      box: function (W, H) { return { x: W * 0.15, y: H * 0.44, w: W * 0.7, h: H * 0.49 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 12);
        var r = rng(33), cx = W / 2, cy = H * 0.22, R = 150 * u, g = foilG(c, cx - R, cy - R, cx + R, cy + R, p), i;
        [1, -1].forEach(function (sd) { c.save(); c.strokeStyle = g; c.lineWidth = 1.6 * u; c.beginPath(); c.arc(cx, cy, R, Math.PI / 2 + sd * 0.15, Math.PI / 2 + sd * 2.5, sd < 0); c.stroke(); c.restore();
          for (var k = 0; k < 16; k++) { var a = Math.PI / 2 + sd * (0.2 + k * 0.145), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; foilLeaf(c, x, y, 26 * u, 7 * u, a + sd * Math.PI / 2 + (k % 2 ? 0.6 : -0.6), g); } });
        function spl(pts, k) { c.beginPath(); var n = pts.length; for (var q = 0; q < n; q++) { var p0 = pts[(q - 1 + n) % n], p1 = pts[q], p2 = pts[(q + 1) % n], p3 = pts[(q + 2) % n];
            if (!q) c.moveTo(p1[0] * k, p1[1] * k); c.bezierCurveTo((p1[0] + (p2[0] - p0[0]) / 6) * k, (p1[1] + (p2[1] - p0[1]) / 6) * k, (p2[0] - (p3[0] - p1[0]) / 6) * k, (p2[1] - (p3[1] - p1[1]) / 6) * k, p2[0] * k, p2[1] * k); } c.closePath(); }
        var k = 118 * u;
        c.save(); c.translate(cx + 6 * u, cy + 26 * u);
        spl([[-0.3, -0.02], [-0.1, -0.4], [0.12, -0.64], [0.36, -0.74], [0.3, -0.56], [0.4, -0.5], [0.28, -0.36], [0.34, -0.26], [0.18, -0.1], [0.08, 0]], k); c.fillStyle = mix(p.soft, "#ffffff", 0.55); c.fill(); c.strokeStyle = g; c.lineWidth = 1.4 * u; c.stroke();
        spl([[-1.0, 0.02], [-0.88, -0.1], [-0.72, -0.14], [-0.58, -0.06], [-0.2, -0.04], [0.3, -0.02], [0.62, -0.06], [0.98, -0.2], [1.04, -0.02], [0.95, 0.12], [0.6, 0.1], [0.2, 0.2], [-0.3, 0.22], [-0.62, 0.12], [-0.82, 0.06]], k); c.save(); c.shadowColor = "rgba(60,50,30,0.18)"; c.shadowBlur = 12 * u; c.shadowOffsetY = 4 * u; c.fillStyle = "#ffffff"; c.fill(); c.restore(); c.strokeStyle = g; c.lineWidth = 1.8 * u; c.stroke();
        spl([[-0.4, -0.04], [-0.32, -0.38], [-0.12, -0.7], [0.2, -0.92], [0.52, -1.0], [0.42, -0.82], [0.56, -0.74], [0.4, -0.6], [0.52, -0.5], [0.34, -0.38], [0.42, -0.26], [0.22, -0.14], [0.2, -0.02]], k); c.fillStyle = "#ffffff"; c.fill(); c.strokeStyle = g; c.lineWidth = 1.8 * u; c.stroke();
        c.strokeStyle = g; c.lineWidth = 1.1 * u; c.lineCap = "round";
        [[0.42, -0.82, -0.05, -0.3], [0.4, -0.6, 0.0, -0.22], [0.34, -0.38, 0.05, -0.12], [0.98, -0.12, 0.6, 0.0], [0.98, 0.06, 0.62, 0.04]].forEach(function (l) { c.beginPath(); c.moveTo(l[0] * k, l[1] * k); c.quadraticCurveTo((l[0] + l[2]) / 2 * k, ((l[1] + l[3]) / 2 + 0.05) * k, l[2] * k, l[3] * k); c.stroke(); });
        c.beginPath(); c.arc(-0.76 * k, -0.06 * k, 2.6 * u, 0, 7); c.fillStyle = g; c.fill();
        c.strokeStyle = g; c.lineWidth = 1.8 * u; c.beginPath(); c.moveTo(-0.98 * k, 0.03 * k); c.quadraticCurveTo(-1.15 * k, 0.15 * k, -1.2 * k, 0.4 * k); c.stroke();
        for (i = 0; i < 6; i++) foilLeaf(c, -1.02 * k - i * 0.03 * k, 0.08 * k + i * 0.055 * k, 22 * u, 6 * u, (i % 2 ? 2.6 : 0.5), g, rgba(p.bg, 0.35));
        c.beginPath(); c.arc(-1.2 * k, 0.42 * k, 4 * u, 0, 7); c.fillStyle = mix(p.soft, "#4f6b3a", 0.5); c.fill();
        c.restore();
      } },
    { id: "kaaba", kind: ["greeting"], tag: "Islamic", name: "The Kaaba", fonts: CLASSIC, rule: ruleStar, foil: true, premium: true,
      pal: [P("Desert gold", "#fdf8ef", "#2f261d", "#a8823a", "#efd796", "#e0b98a"), P("Dawn rose", "#fdf7f5", "#33232a", "#a8823a", "#efd796", "#e3a7a0"), P("Pearl blue", "#f7fafc", "#1f2b38", "#a8823a", "#efd796", "#9fbfd6")],
      box: function (W, H) { return { x: W * 0.14, y: H * 0.5, w: W * 0.72, h: H * 0.43 }; },
      draw: function (c, W, H, p, u) {
        c.fillStyle = p.bg; c.fillRect(0, 0, W, H); paper(c, W, H, u, p, 1449);
        var r = rng(1010), i, g = foilG(c, 0, 0, W, H * 0.5, p);
        for (i = 0; i < 12; i++) wc(c, r, r() * W, H * (0.04 + r() * 0.34), W * (0.3 + r() * 0.3), H * (0.07 + r() * 0.05), gauss(r) * 0.15, i % 3 ? p.soft : p.acc2, { layers: 22, alpha: 0.022 });
        c.save(); c.globalAlpha = 0.25; rosette(c, W / 2, H * 0.21, 190 * u, g, null, 1 * u); c.restore();
        var cx = W * 0.47, base = H * 0.43, fw = 190 * u, sw = 90 * u, ht = 200 * u, dy = 34 * u;
        c.save(); c.shadowColor = "rgba(40,30,20,0.35)"; c.shadowBlur = 30 * u; c.shadowOffsetY = 12 * u;
        c.beginPath(); c.moveTo(cx - fw / 2, base); c.lineTo(cx + fw / 2, base); c.lineTo(cx + fw / 2, base - ht); c.lineTo(cx - fw / 2, base - ht); c.closePath(); c.fillStyle = "#1c1b1d"; c.fill(); c.restore();
        c.beginPath(); c.moveTo(cx + fw / 2, base); c.lineTo(cx + fw / 2 + sw, base - dy); c.lineTo(cx + fw / 2 + sw, base - ht - dy); c.lineTo(cx + fw / 2, base - ht); c.closePath(); c.fillStyle = "#0f0e10"; c.fill();
        c.beginPath(); c.moveTo(cx - fw / 2, base - ht); c.lineTo(cx + fw / 2, base - ht); c.lineTo(cx + fw / 2 + sw, base - ht - dy); c.lineTo(cx - fw / 2 + sw, base - ht - dy); c.closePath(); c.fillStyle = "#2c2a2e"; c.fill();
        var by = base - ht * 0.74, bh = 22 * u;
        c.fillStyle = g; c.fillRect(cx - fw / 2, by, fw, bh); c.beginPath(); c.moveTo(cx + fw / 2, by); c.lineTo(cx + fw / 2 + sw, by - dy); c.lineTo(cx + fw / 2 + sw, by - dy + bh); c.lineTo(cx + fw / 2, by + bh); c.closePath(); c.fill();
        c.fillStyle = "#1c1b1d"; for (i = 0; i < 16; i++) c.fillRect(cx - fw / 2 + 6 * u + i * fw / 16, by + 7 * u, fw / 26, 8 * u);
        c.fillStyle = g; c.fillRect(cx + fw * 0.12, base - ht * 0.5, fw * 0.2, ht * 0.42); c.strokeStyle = "#1c1b1d"; c.lineWidth = 1.2 * u; c.strokeRect(cx + fw * 0.15, base - ht * 0.46, fw * 0.14, ht * 0.36);
        c.save(); c.beginPath(); c.moveTo(-10, base); c.lineTo(W + 10, base - 6 * u); c.lineTo(W + 10, base + 16 * u); c.lineTo(-10, base + 16 * u); c.closePath(); c.clip(); wc(c, r, W / 2, base + 6 * u, W * 0.7, 14 * u, 0, p.soft, { layers: 12, alpha: 0.05 }); c.restore();
        crescent(c, W * 0.8, H * 0.08, 26 * u, p.acc);
        c.save(); c.strokeStyle = g; c.lineWidth = 1.3 * u; c.strokeRect(42 * u, 42 * u, W - 84 * u, H - 84 * u); c.restore();
      } },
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
  var FLORAL = ["peony-garden", "hydrangea", "pressed-botanicals", "silk-ribbon", "glitter-dip", "marble-gold", "botanical", "watercolour", "abstract-blooms"];
  var OCCS = {
    christmas: ["winter-wreath", "snowy-village", "foil-baubles", "gold-tree", "foil-wreath", "glitter-dip", "midnight-florals", "silk-ribbon", "marble-gold", "deco-noir"],
    newyear: ["fireworks", "glitter-dip", "deco-noir", "marble-gold", "gold-tree", "neon-glow", "confetti-pop", "midnight-florals", "silk-ribbon"],
    reyes: ["kings-star", "gold-tree", "snowy-village", "foil-baubles", "winter-wreath", "glitter-dip", "foil-wreath", "marble-gold"],
    valentine: ["wc-hearts", "peony-garden", "silk-ribbon", "glitter-dip", "midnight-florals", "hydrangea", "marble-gold", "deco-noir", "tulips"],
    mothers: ["tulips", "peony-garden", "hydrangea", "pressed-botanicals", "silk-ribbon", "wc-hearts", "botanical", "watercolour", "glitter-dip"],
    fathers: ["plaid", "deco-noir", "marble-gold", "midnight-florals", "fireworks", "vintage-parchment", "glitter-dip"],
    easter: ["spring-eggs", "tulips", "pressed-botanicals", "hydrangea", "botanical", "watercolour", "dove-wreath"],
    thanks: ["peony-garden", "tulips", "hydrangea", "pressed-botanicals", "silk-ribbon", "glitter-dip", "marble-gold", "botanical", "watercolour", "abstract-blooms"],
    congrats: ["glitter-dip", "confetti-pop", "silk-ribbon", "marble-gold", "fireworks", "deco-noir", "neon-glow", "memphis", "balloons", "peony-garden"],
    getwell: ["tulips", "hydrangea", "pressed-botanicals", "peony-garden", "botanical", "watercolour", "abstract-blooms", "pastel-clouds"],
    sympathy: ["white-lilies", "pressed-botanicals", "hydrangea", "botanical", "watercolour", "vintage-parchment", "dove-wreath"],
    condolence: ["white-lilies", "moon-phases", "pressed-botanicals", "botanical", "wc-mosque", "dove-wreath"],
    baby: ["pastel-clouds", "kids-stars", "hydrangea", "balloons", "watercolour", "silk-ribbon", "tulips"],
    graduation: ["grad-cap", "confetti-pop", "glitter-dip", "marble-gold", "fireworks", "deco-noir", "neon-glow"],
    anniversary: ["peony-garden", "foil-wreath", "marble-gold", "midnight-florals", "wc-hearts", "gilded-arch", "deco-noir", "silk-ribbon", "glitter-dip"],
    retirement: ["marble-gold", "deco-noir", "glitter-dip", "confetti-pop", "pressed-botanicals", "foil-wreath", "fireworks", "plaid"],
    engagement: ["peony-garden", "foil-wreath", "glitter-dip", "wc-hearts", "marble-gold", "silk-ribbon", "gilded-arch", "midnight-florals"],
    diwali: ["diya-lights", "fireworks", "mehndi-mandala", "glitter-dip", "midnight-florals", "star-rosette"],
    bonfire: ["fireworks", "neon-glow", "glitter-dip", "deco-noir"],
    hijri: ["crescent-night", "moon-phases", "wc-mosque", "star-rosette", "foil-wreath", "qamariya", "marble-gold", "wc-lanterns"],
    hajj: ["kaaba", "wc-mosque", "mihrab", "star-rosette", "foil-wreath", "marble-gold", "qamariya"],
    adha: ["kaaba", "wc-mosque", "wc-lanterns", "foil-wreath", "papercut-arches", "star-rosette", "zellige", "crescent-night", "marble-gold", "peony-garden"],
    newhome: ["papercut-arches", "zellige", "star-rosette", "peony-garden", "foil-wreath", "marble-gold", "tulips"],
    santo: ["glitter-dip", "confetti-pop", "silk-ribbon", "peony-garden", "balloons", "marble-gold", "tulips"],
    baptism: ["dove-wreath", "pastel-clouds", "hydrangea", "silk-ribbon", "foil-wreath", "kids-stars"],
    communion: ["dove-wreath", "foil-wreath", "pressed-botanicals", "hydrangea", "silk-ribbon", "pastel-clouds", "white-lilies"],
    quince: ["glitter-dip", "silk-ribbon", "peony-garden", "marble-gold", "midnight-florals", "deco-noir", "fireworks"],
    floral: FLORAL,
    any: FLORAL.concat(["deco-noir", "confetti-pop", "midnight-florals", "foil-wreath"])
  };
  var OCC = VIEW ? (VD && typeof VD.o === "string" && /^[a-z]{2,16}$/.test(VD.o) ? VD.o : "any") : (root.getAttribute("data-occ") || "any");
  var LIST = KIND === "greeting" ? (OCCS[OCC] || OCCS.any).map(function (id) { return TPL.filter(function (t) { return t.id === id; })[0]; }).filter(Boolean)
    : TPL.filter(function (t) { return t.kind.indexOf(KIND) >= 0; });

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
    } else if (KIND === "eid" || KIND === "ramadan" || KIND === "greeting") {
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
      if (it.l.fo) { c.fillStyle = foilG(c, cx - box.w * 0.5, ty - sz * 0.8, cx + box.w * 0.5, ty + sz * 0.8, p); c.shadowColor = lum(p.bg) < 0.4 ? "rgba(0,0,0,0.5)" : "rgba(80,60,20,0.28)"; c.shadowBlur = 1.5 * u; c.shadowOffsetY = 1.2 * u; }
      if (glow) { c.shadowColor = it.l.c === p.ink ? p.acc2 : it.l.c; c.shadowBlur = 18 * u; }
      if (it.ls > 0.5) { c.textAlign = "left"; var chars = Array.from(it.t), ws = chars.map(function (ch) { return c.measureText(ch).width; }), tw = ws.reduce(function (a, b) { return a + b; }, 0) + it.ls * k * (chars.length - 1), x = cx - tw / 2; chars.forEach(function (ch, i) { c.fillText(ch, x, ty); x += ws[i] + it.ls * k; }); }
      else { c.textAlign = "center"; c.fillText(it.t, cx, ty); }
      c.shadowBlur = 0; c.restore();
      y += h + it.g * k;
    });
    c.direction = "ltr";
  }

  /* ---------------- state ---------------- */
  var isPro = function () { return VIEW ? !!(VD && VD.r) : !!(window.ETBPro && ETBPro.isPro()); };
  var st = { tpl: LIST[0].id, pal: 0, theme: -1, fx: null, size: "portrait", f: {}, pro: { bg: "", ink: "", acc: "", font: "", photo: null, shape: "circle", scale: 100, shift: 0, credit: true } };
  var SIZES = { portrait: [2743, 3840, "5×7 in"], a5: [2716, 3840, "A5"], square: [3840, 3840, "Square"], story: [2160, 3840, "Story 9:16"] };
  var KEY = "etb-cards-" + KIND + (KIND === "greeting" ? "-" + OCC : "") + (LC === "en" ? "" : "-" + LC);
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
    if (doText) { var LL = opts.lines || lines(ctx, t, p, F); if (t.foil) LL.forEach(function (l) { if (!l.rule && (l.c === p.acc || l.s >= 60)) l.fo = 1; }); drawLines(c, LL, box, u, scale, t.rule || ruleDiamond, p, t.glow, opts.reveal); }
    if (doText && !(pro && !st.pro.credit) && !opts.thumb) brandBadge(c, W, H, u);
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
    snow: { name: "Falling snow", f: function (c, W, H, p, u, t) {
      var r = rng(919); c.save(); c.fillStyle = "#ffffff"; c.shadowColor = "rgba(60,80,110,0.35)"; c.shadowBlur = 3 * u;
      for (var i = 0; i < 90; i++) { var sp = 18 + r() * 40, s = (1.5 + r() * 3.5) * u, x0 = r() * W, y = ((r() * H + t * sp * u * 1.6) % (H + 20 * u)) - 10 * u, x = x0 + Math.sin(t * (0.5 + r()) + i) * 18 * u;
        c.globalAlpha = 0.55 + r() * 0.4; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); }
      c.restore();
    } },
    fireworks: { name: "Fireworks", f: function (c, W, H, p, u, t) {
      var cols = [p.acc2, p.soft || p.acc, "#ffffff", p.acc]; c.save(); if (lum(p.bg) < 0.5) c.globalCompositeOperation = "lighter";
      for (var k = 0; k < 4; k++) {
        var per = 2.6, tt = t + k * per / 4, cyc = Math.floor(tt / per), ph = (tt % per) / per, r = rng(1000 + cyc * 7 + k), x = W * (0.15 + r() * 0.7), y = H * (0.08 + r() * 0.3), R = (90 + r() * 80) * u, col = cols[(r() * 4) | 0];
        if (ph < 0.18) { var q = ph / 0.18; c.strokeStyle = rgba(col, 0.6); c.lineWidth = 2 * u; c.beginPath(); c.moveTo(x, H * 0.55 - (H * 0.55 - y) * Math.max(0, q - 0.25)); c.lineTo(x, H * 0.55 - (H * 0.55 - y) * q); c.stroke(); continue; }
        var e = (ph - 0.18) / 0.82, rr = R * (1 - Math.pow(1 - e, 3)), a = Math.max(0, 1 - e * 1.1);
        for (var i = 0; i < 28; i++) { var b = i / 28 * 6.283; c.fillStyle = rgba(col, a); c.beginPath(); c.arc(x + Math.cos(b) * rr, y + Math.sin(b) * rr + e * e * 30 * u, 2.2 * u * (1 - e * 0.5), 0, 7); c.fill();
          c.fillStyle = rgba(col, a * 0.4); c.beginPath(); c.arc(x + Math.cos(b) * rr * 0.8, y + Math.sin(b) * rr * 0.8 + e * e * 22 * u, 1.4 * u, 0, 7); c.fill(); }
      }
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
    "fanoos-lanterns": "stars", "mosque-dusk": "stars", "papercut-arches": "shimmer", "star-rosette": "sparkle", "zellige": "shimmer", "qamariya": "sparkle", "moon-phases": "stars", "festive-bunting": "confetti",
    "peony-garden": "petals", "hydrangea": "petals", "foil-wreath": "shimmer", "marble-gold": "shimmer", "pressed-botanicals": "petals", "midnight-florals": "sparkle", "glitter-dip": "sparkle", "wc-lanterns": "stars", "wc-mosque": "stars", "silk-ribbon": "shimmer",
    "winter-wreath": "snow", "snowy-village": "snow", "foil-baubles": "sparkle", "gold-tree": "sparkle", "fireworks": "fireworks", "kings-star": "stars",
    "wc-hearts": "hearts", "tulips": "petals", "plaid": "sparkle", "spring-eggs": "petals", "white-lilies": "bokeh", "pastel-clouds": "stars", "grad-cap": "confetti", "diya-lights": "sparkle", "dove-wreath": "shimmer", "kaaba": "stars" };

  /* ---------------- animated e-card: envelope scene (viewer page and video intro) ---------------- */
  var ENVS = [["Ivory", "#f3ecdf", "#ddd0ba"], ["Blush", "#f2dcd5", "#dcbcb2"], ["Sage", "#dfe5d6", "#c3cdb7"], ["Navy", "#23314f", "#18233c"], ["Emerald", "#1e4b3e", "#14362c"], ["Black", "#262628", "#18181a"]];
  var T_FLIP = [0, 0.7], T_SEAL = [0.75, 1.05], T_FLAP = [0.9, 1.75], T_SLIDE = [1.85, 3.15], T_ZOOM = [3.25, 4.45], T_CARD = 4.45;
  function easeIO(x) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function segT(t, ab) { return Math.max(0, Math.min(1, (t - ab[0]) / (ab[1] - ab[0]))); }
  function b64e(str) { var b = new TextEncoder().encode(str), s = ""; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function b64d(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new TextDecoder().decode(a); }
  function isIslamic() { return KIND === "nikah" || KIND === "eid" || KIND === "ramadan" || (KIND === "greeting" && /^(adha|hijri|hajj|newhome|condolence)$/.test(OCC)); }
  function isLove() { return KIND === "wedding" || (KIND === "greeting" && /^(valentine|anniversary|engagement)$/.test(OCC)); }
  function linerTile(p, s) {
    var k = document.createElement("canvas"); k.width = k.height = s; var x = k.getContext("2d"), dk = lum(p.bg) < 0.4;
    x.fillStyle = dk ? mix(p.bg, "#000000", 0.15) : mix(p.soft || p.acc2, "#ffffff", 0.35); x.fillRect(0, 0, s, s);
    x.strokeStyle = rgba(p.acc, 0.75); x.fillStyle = rgba(p.acc, 0.75); x.lineWidth = Math.max(1, s / 48);
    if (isIslamic()) { [0, Math.PI / 4].forEach(function (r) { x.save(); x.translate(s / 2, s / 2); x.rotate(r); x.strokeRect(-s * 0.22, -s * 0.22, s * 0.44, s * 0.44); x.restore(); }); [[0, 0], [s, 0], [0, s], [s, s]].forEach(function (q) { x.beginPath(); x.arc(q[0], q[1], s * 0.06, 0, 7); x.fill(); }); }
    else if (KIND === "birthday" || (KIND === "greeting" && /^(congrats|newyear|graduation|retirement|santo|quince|bonfire)$/.test(OCC))) { var r = rng(5), cols = [p.acc, p.acc2, p.soft || p.acc, "#ffffff"]; for (var i = 0; i < 9; i++) { x.fillStyle = rgba(cols[i % 4], 0.85); x.beginPath(); x.arc(r() * s, r() * s, s * (0.03 + r() * 0.04), 0, 7); x.fill(); } }
    else if (isLove()) { x.beginPath(); heart(x, s / 2, s * 0.28, s * 0.16); x.fill(); x.globalAlpha = 0.5; x.beginPath(); heart(x, 0, -s * 0.22, s * 0.1); heart(x, s, -s * 0.22, s * 0.1); heart(x, 0, s * 0.78, s * 0.1); heart(x, s, s * 0.78, s * 0.1); x.fill(); }
    else { for (var j = -1; j < 3; j++) { x.beginPath(); x.moveTo(j * s / 2, s); x.lineTo(j * s / 2 + s, 0); x.stroke(); } x.beginPath(); x.arc(s * 0.25, s * 0.25, s * 0.04, 0, 7); x.fill(); }
    return k;
  }
  function sceneAssets(W, H, opt) { // pre-render everything the scene needs at this size
    var s = SIZES[st.size], ratio = s[1] / s[0], ew = Math.min(W * 0.84, H * 0.5 * 1.42), eh = ew / 1.42;
    var ch1 = Math.min(H * (opt.video ? 0.9 : 0.8), W * 0.92 * ratio), cw1 = ch1 / ratio; cw1 = Math.round(cw1); ch1 = Math.round(ch1);
    var t = tplById(st.tpl), p = palette(t), bg = document.createElement("canvas"), tx = document.createElement("canvas"), stp = document.createElement("canvas");
    bg.width = tx.width = cw1; bg.height = tx.height = ch1; render(bg.getContext("2d"), cw1, ch1, { layer: "bg" }); render(tx.getContext("2d"), cw1, ch1, { layer: "text" });
    stp.width = 120; stp.height = Math.round(120 * ratio); render(stp.getContext("2d"), stp.width, stp.height, { thumb: true, layer: "bg" });
    var env = ENVS[opt.env] || ENVS[0], u = Math.min(W / 1000, H / 1400), envDark = lum(env[1]) < 0.4;
    return { W: W, H: H, ratio: ratio, ew: ew, eh: eh, ex: (W - ew) / 2, ey: H * 0.6 - eh / 2, cw0: Math.min(ew * 0.6, (H * 0.6 - eh / 2 - H * 0.03) / (0.72 * ratio)), cw1: cw1, ch1: ch1, cx1: (W - cw1) / 2, cy1: opt.video ? (H - ch1) / 2 : H * 0.03 + (H * 0.84 - ch1) / 2,
      p: p, bg: bg, tx: tx, stamp: stp, env: env, envDark: envDark, liner: linerTile(p, Math.max(16, Math.round(ew / 9))), name: opt.name || "", u: u,
      seal: envDark ? "#b48a3c" : (lum(p.bg) < 0.4 ? "#b48a3c" : "#8e1f30"), fx: fxName() };
  }
  function drawSeal(c, x, y, R, col, glyph) {
    var r = rng(9); c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = R * 0.4; c.shadowOffsetY = R * 0.12;
    c.beginPath(); for (var i = 0; i < 28; i++) { var a = i / 28 * 6.283, rr = R * (1 + (r() - 0.5) * 0.12); i ? c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath();
    var g = c.createRadialGradient(x - R * 0.3, y - R * 0.35, R * 0.1, x, y, R * 1.05); g.addColorStop(0, mix(col, "#ffffff", 0.35)); g.addColorStop(0.6, col); g.addColorStop(1, mix(col, "#000000", 0.35)); c.fillStyle = g; c.fill(); c.restore();
    c.save(); c.strokeStyle = rgba(mix(col, "#000000", 0.4), 0.6); c.lineWidth = R * 0.06; c.beginPath(); c.arc(x, y, R * 0.7, 0, 7); c.stroke();
    c.fillStyle = rgba(mix(col, "#000000", 0.45), 0.85); c.beginPath();
    if (glyph === "star") star5(c, x, y, R * 0.42, 0); else if (glyph === "heart") heart(c, x, y - R * 0.32, R * 0.3); else { c.font = "600 " + R * 0.7 + "px Cinzel, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(glyph, x, y + R * 0.04); }
    c.fill(); c.restore();
  }
  function envName(S) { var n = (S.name || "").trim(); return n ? TT("For {name}", { name: n }) : TT("For you"); }
  function drawEnvFront(c, S, x, y, w, h) {
    var g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, mix(S.env[1], "#ffffff", 0.12)); g.addColorStop(1, S.env[1]); c.fillStyle = g; c.fillRect(x, y, w, h);
    c.strokeStyle = rgba(S.env[2], 0.9); c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    var sw = w * 0.15, sh = sw * S.ratio > w * 0.24 ? w * 0.22 : sw * S.ratio, sx = x + w - sw - w * 0.06, sy = y + h * 0.08, pr = sw * 0.045;
    c.save(); c.shadowColor = "rgba(0,0,0,0.18)"; c.shadowBlur = 6; c.fillStyle = "#fbfaf7"; c.fillRect(sx, sy, sw, sh); c.restore();
    c.fillStyle = S.env[1]; for (var i = 0; i <= 10; i++) { [[sx + i * sw / 10, sy], [sx + i * sw / 10, sy + sh]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], pr, 0, 7); c.fill(); }); }
    for (i = 0; i <= 12; i++) { [[sx, sy + i * sh / 12], [sx + sw, sy + i * sh / 12]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], pr, 0, 7); c.fill(); }); }
    c.drawImage(S.stamp, sx + sw * 0.1, sy + sw * 0.1, sw * 0.8, sh - sw * 0.2);
    var pc = S.envDark ? "rgba(255,255,255,0.45)" : "rgba(40,40,60,0.45)", pr2 = sw * 0.42, px = sx - sw * 0.05, py = sy + sh * 0.62;
    c.strokeStyle = pc; c.lineWidth = Math.max(1, sw * 0.02); c.beginPath(); c.arc(px, py, pr2, 0, 7); c.stroke(); c.beginPath(); c.arc(px, py, pr2 * 0.78, 0, 7); c.stroke();
    for (i = 0; i < 4; i++) { c.beginPath(); for (var k = 0; k <= 20; k++) { var xx = px - pr2 * 1.2 - k * sw * 0.08, yy = py - pr2 * 0.45 + i * pr2 * 0.3 + Math.sin(k * 0.9) * sw * 0.025; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
    c.fillStyle = pc; c.font = "600 " + pr2 * 0.26 + "px Montserrat, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(new Date().toLocaleDateString(DLOC[LC] || "en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase(), px, py);
    var nm = envName(S), ar = AR_RE.test(nm), fs = h * 0.15; c.fillStyle = S.envDark ? "#f3ead6" : "#3a3028"; c.textAlign = "center"; c.direction = ar ? "rtl" : "ltr";
    c.font = (ar ? "700 " + fs * 0.85 + "px ArefRuqaa, Amiri, serif" : "400 " + fs + "px GreatVibes, serif"); while (c.measureText(nm).width > w * 0.8 && fs > 8) { fs *= 0.92; c.font = (ar ? "700 " + fs * 0.85 + "px ArefRuqaa, Amiri, serif" : "400 " + fs + "px GreatVibes, serif"); }
    c.fillText(nm, x + w / 2, y + h * 0.6); c.direction = "ltr";
    c.strokeStyle = S.envDark ? "rgba(243,234,214,0.35)" : "rgba(58,48,40,0.25)"; c.beginPath(); c.moveTo(x + w * 0.25, y + h * 0.74); c.lineTo(x + w * 0.75, y + h * 0.74); c.stroke();
  }
  function drawEnvBack(c, S, x, y, w, h, t, cardFn, idle) {
    var fo = easeIO(segT(t, T_FLAP)), cosf = Math.cos(fo * Math.PI), tipY = y + h * 0.6 * cosf, cxm = x + w / 2, liner = c.createPattern(S.liner, "repeat");
    function flap(inner) {
      c.save(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(cxm, tipY); c.closePath();
      if (inner) { c.fillStyle = liner; c.fill(); c.fillStyle = "rgba(0,0,0,0.12)"; c.fill(); }
      else { c.shadowColor = "rgba(0,0,0,0.22)"; c.shadowBlur = h * 0.05; c.shadowOffsetY = h * 0.015; var g = c.createLinearGradient(0, y, 0, tipY); g.addColorStop(0, mix(S.env[1], "#ffffff", 0.08)); g.addColorStop(1, mix(S.env[1], S.env[2], 0.5)); c.fillStyle = g; c.fill(); }
      c.restore();
    }
    if (cosf < 0) flap(true);
    c.save(); c.fillStyle = liner; c.fillRect(x, y, w, h); c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect(x, y, w, h); c.restore();
    if (cardFn) cardFn();
    c.save(); c.beginPath(); c.moveTo(x, y); c.lineTo(cxm, y + h * 0.52); c.lineTo(x + w, y); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath();
    var pg = c.createLinearGradient(x, y, x, y + h); pg.addColorStop(0, mix(S.env[1], S.env[2], 0.25)); pg.addColorStop(1, S.env[1]); c.fillStyle = pg; c.fill();
    c.strokeStyle = rgba(S.env[2], 0.9); c.lineWidth = Math.max(1, w * 0.002); c.beginPath(); c.moveTo(x, y); c.lineTo(cxm, y + h * 0.52); c.lineTo(x + w, y); c.stroke();
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(cxm, y + h * 0.5); c.lineTo(x + w, y + h); c.stroke(); c.restore();
    if (cosf >= 0) {
      flap(false);
      var sa = 1 - segT(t, T_SEAL), sc = 1 + 0.35 * segT(t, T_SEAL) + (idle ? Math.sin(performance.now() / 380) * 0.04 : 0);
      if (sa > 0) { c.save(); c.globalAlpha = sa; c.translate(cxm, tipY); c.scale(sc, sc); drawSeal(c, 0, 0, w * 0.075, S.seal, isIslamic() ? "star" : isLove() ? "heart" : ((S.name || "").trim().charAt(0).toUpperCase() || "star")); c.restore(); }
    }
  }
  function drawScene(c, S, t, rv, fxT, idle) {
    var W = S.W, H = S.H, p = S.p, dk = lum(p.bg) < 0.4;
    var bg = c.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, Math.max(W, H) * 0.75);
    bg.addColorStop(0, dk ? mix(p.bg, "#ffffff", 0.14) : mix(p.bg, "#efe8dd", 0.5)); bg.addColorStop(1, dk ? mix(p.bg, "#000000", 0.5) : mix(p.bg, "#a99c88", 0.6)); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    var zo = easeIO(segT(t, T_ZOOM)), sl = easeIO(segT(t, T_SLIDE)), dy = zo * H * 0.75;
    var cw0 = S.cw0, ch0 = cw0 * S.ratio, x0 = S.ex + (S.ew - cw0) / 2, yIn = S.ey + S.eh * 0.08, yOut = S.ey - ch0 * 0.72, cy0 = yIn + (yOut - yIn) * sl;
    function cardRect() { return { x: x0 + (S.cx1 - x0) * zo, y: cy0 + dy * 0 + (S.cy1 - cy0) * zo, w: cw0 + (S.cw1 - cw0) * zo, h: ch0 + (S.ch1 - ch0) * zo }; }
    function card(r, text) {
      c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = r.w * 0.06; c.shadowOffsetY = r.w * 0.02; c.fillStyle = p.bg; c.fillRect(r.x, r.y, r.w, r.h); c.restore();
      c.drawImage(S.bg, r.x, r.y, r.w, r.h);
      if (text === 1) c.drawImage(S.tx, r.x, r.y, r.w, r.h);
      else if (text === 2) { c.save(); c.translate(r.x, r.y); render(c, S.cw1, S.ch1, { layer: "text", reveal: rv }); c.restore(); }
    }
    if (t < T_ZOOM[1]) {
      var fl = segT(t, T_FLIP), ex = S.ex, ey = S.ey + dy, ew = S.ew, eh = S.eh, cxm = ex + ew / 2;
      c.save(); c.globalAlpha = 1 - zo * 0.9;
      c.save(); c.fillStyle = "rgba(0,0,0,0.18)"; c.filter = "none"; c.beginPath(); c.ellipse(cxm, ey + eh * 1.04, ew * 0.5, eh * 0.06, 0, 0, 7); c.fill(); c.restore();
      if (fl < 0.5) { var sx = Math.cos(fl * Math.PI); c.translate(cxm, 0); c.scale(Math.max(0.002, sx), 1); c.translate(-cxm, 0); drawEnvFront(c, S, ex, ey, ew, eh); }
      else {
        var sx2 = -Math.cos(fl * Math.PI); c.translate(cxm, 0); c.scale(Math.max(0.002, sx2), 1); c.translate(-cxm, 0);
        drawEnvBack(c, S, ex, ey, ew, eh, t, t >= T_SLIDE[0] && zo === 0 ? function () { c.save(); c.beginPath(); c.rect(ex, -H, ew, ey + eh + H - 2); c.clip(); card({ x: x0, y: cy0, w: cw0, h: ch0 }, 0); c.restore(); } : null, idle);
      }
      c.restore();
    }
    if (zo > 0) card(cardRect(), t >= T_CARD ? (rv < 2.6 ? 2 : 1) : 0);
    if (S.fx && FX[S.fx]) FX[S.fx].f(c, W, H, p, S.u, fxT);
  }
  function musicBox() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    var ac = null, out = null, beat = 0.4;
    var MEL = [[76, 0], [79, 1], [84, 2], [83, 3.5], [81, 4], [84, 5], [83, 6], [79, 7.5], [77, 8], [81, 9], [79, 10], [76, 11.5], [74, 12], [77, 13], [76, 14], [74, 15.5],
      [76, 16], [79, 17], [84, 18], [88, 19.5], [86, 20], [84, 21], [83, 22], [81, 23], [77, 24], [81, 25], [84, 26], [83, 27], [84, 28]];
    var CH = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59], [48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 55]];
    function note(m, t, v) { var f = 440 * Math.pow(2, (m - 69) / 12); [[1, 1, 2.2], [2, 0.3, 1], [3.98, 0.1, 0.45]].forEach(function (h) { var o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.value = f * h[0]; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * h[1], t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + h[2]); o.connect(g); g.connect(out); o.start(t); o.stop(t + h[2] + 0.05); }); }
    return {
      start: function () {
        try { if (!ac) ac = new AC(); ac.resume(); } catch (e) { return; }
        if (out) { try { out.disconnect(); } catch (e) {} }
        out = ac.createGain(); out.gain.value = 0.18; var dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = 0.3; fb.gain.value = 0.3; wet.gain.value = 0.3;
        out.connect(ac.destination); out.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ac.destination);
        var t0 = ac.currentTime + 0.15;
        for (var loop = 0; loop < 2; loop++) { var base = t0 + loop * 32 * beat; MEL.forEach(function (n) { note(n[0], base + n[1] * beat, 0.32); }); CH.forEach(function (ch, b) { [0, 1, 2, 3].forEach(function (i) { note(ch[i % 3] + 12, base + (b * 4 + i) * beat, 0.12); }); }); }
        out.gain.setValueAtTime(0.18, t0 + 60 * beat); out.gain.linearRampToValueAtTime(0.0001, t0 + 64 * beat);
      },
      stop: function () { if (out && ac) { try { out.gain.cancelScheduledValues(ac.currentTime); out.gain.setValueAtTime(out.gain.value, ac.currentTime); out.gain.linearRampToValueAtTime(0.0001, ac.currentTime + 0.3); } catch (e) {} } }
    };
  }
  function viewerPath() { return { es: "/es/tarjetas/abrir/", ar: "/ar/cards/open/" }[LC] || "/cards/open/"; }
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fxName() { return st.fx === "off" ? null : (st.fx || FX_DEFAULT[st.tpl] || "sparkle"); }

  /* ---------------- e-card viewer page ---------------- */
  if (VIEW) {
    var cvs = $("cv-scene"), vctx = cvs.getContext("2d"), obtn = $("cv-open"), vbar = $("cv-bar"), S = null, vt0 = 0, playing = false, mbox = musicBox(), musicOn = !(VD && VD.m === 0);
    var syncMusic = function () { var b = $("cv-music"); if (b) { b.textContent = musicOn ? TT("♪ Music on") : TT("♪ Music off"); b.setAttribute("aria-pressed", musicOn ? "true" : "false"); } };
    if (!VD) { $("cv-empty").hidden = false; obtn.hidden = true; cvs.hidden = true; root.classList.add("ready"); window.ETBCards = { view: null }; return; }
    var num = function (v, lo, hi, d) { v = parseInt(v, 10); return isNaN(v) ? d : Math.max(lo, Math.min(hi, v)); };
    st.tpl = TPL.some(function (t) { return t.id === VD.t; }) ? VD.t : (LIST[0] || TPL[0]).id;
    st.pal = num(VD.p, 0, 2, 0); st.theme = num(VD.h, -1, THEMES.length - 1, -1); st.size = SIZES[VD.z] ? VD.z : "portrait";
    st.fx = typeof VD.x === "string" && (VD.x === "off" || FX[VD.x]) ? VD.x : null;
    var ff = {}; if (VD.f && typeof VD.f === "object") Object.keys(VD.f).forEach(function (k) { var v = VD.f[k]; if (/^[a-z0-9_]{1,12}$/.test(k) && (typeof v === "boolean" || (typeof v === "string" && v.length <= 400))) ff[k] = v; }); st.f = ff;
    if (VD.r && typeof VD.r === "object") { var hx = function (v) { return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v : ""; }; st.pro.bg = hx(VD.r.bg); st.pro.ink = hx(VD.r.ink); st.pro.acc = hx(VD.r.acc); st.pro.font = FONT_PAIRS[VD.r.font] ? VD.r.font : ""; st.pro.scale = num(VD.r.scale, 80, 125, 100); st.pro.shift = num(VD.r.shift, -15, 15, 0); st.pro.credit = VD.r.credit !== false; }
    if (typeof VD.u === "string" && /^\/[a-z0-9\/-]{1,80}\/$/.test(VD.u)) $("cv-make").href = VD.u;
    var fitH = function () { var top = root.getBoundingClientRect().top + window.scrollY; root.style.height = Math.max(460, Math.round(window.innerHeight - top)) + "px"; };
    fitH();
    var vsize = function () { var dpr = Math.min(window.devicePixelRatio || 1, 2), r = cvs.getBoundingClientRect(); cvs.width = Math.max(200, Math.round(r.width * dpr)); cvs.height = Math.max(200, Math.round(r.height * dpr)); S = sceneAssets(cvs.width, cvs.height, { env: num(VD.e, 0, ENVS.length - 1, 0), name: typeof VD.n === "string" ? VD.n.slice(0, 40) : "" }); };
    var vframe = function (now) { if (S) { var t = playing ? (now - vt0) / 1000 : 0; drawScene(vctx, S, t, t - T_CARD, now / 1000, !playing); if (playing && t > T_CARD + 1.2 && vbar.hidden) vbar.hidden = false; } requestAnimationFrame(vframe); };
    var vopen = function () { if (playing) return; playing = true; vt0 = performance.now(); obtn.hidden = true; if (musicOn && mbox) mbox.start(); };
    obtn.addEventListener("click", vopen); cvs.addEventListener("click", vopen);
    $("cv-replay").addEventListener("click", function () { vt0 = performance.now(); vbar.hidden = true; if (musicOn && mbox) mbox.start(); });
    $("cv-music").addEventListener("click", function () { musicOn = !musicOn; if (mbox) { if (musicOn && playing) mbox.start(); else mbox.stop(); } syncMusic(); });
    $("cv-save").addEventListener("click", function () { var s = SIZES[st.size], k = document.createElement("canvas"); k.width = s[0]; k.height = s[1]; render(k.getContext("2d"), s[0], s[1], {}); k.toBlob(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "card.png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }, "image/png"); });
    window.addEventListener("resize", function () { fitH(); vsize(); });
    syncMusic();
    fontsReady.then(function () { vsize(); requestAnimationFrame(vframe); root.classList.add("ready"); });
    window.ETBCards = { view: VD, state: st, open: vopen, scene: function () { return S; } };
    return;
  }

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

  function fileName(ext) { var f = st.f, who = (KIND === "birthday" ? [f.name] : KIND === "eid" || KIND === "ramadan" || KIND === "greeting" ? [] : [f.n1, f.n2]).filter(Boolean).join(" ").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), tail = KIND === "wedding" ? "wedding-invitation" : KIND === "nikah" ? (form.elements.ev ? form.elements.ev.value : "nikah") + "-card" : KIND === "greeting" ? OCC + "-card" : KIND === "eid" ? (f.mode === "invite" ? "eid-invitation" : "eid-card") : KIND === "ramadan" ? (f.mode === "invite" ? "iftar-invitation" : "ramadan-card") : (f.mode === "invite" ? "birthday-invitation" : "birthday-card"); return (who ? who + "-" : "") + tail + "." + ext; }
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

  /* ---- send as an animated e-card (link) ---- */
  var envIdx = 0, envBox = $("cd-envs");
  function ecardLink() {
    readForm(); var f = {}; Object.keys(st.f).forEach(function (k) { var v = st.f[k]; if (v === "" || v === false || v == null) return; f[k] = v; });
    var o = { v: 1, k: KIND, t: st.tpl, p: st.pal, h: st.theme, z: st.size, f: f, e: envIdx, n: (($("cd-envname") || {}).value || "").slice(0, 40), u: location.pathname };
    if (KIND === "greeting") o.o = OCC; if (st.fx) o.x = st.fx; if ($("cd-music") && !$("cd-music").checked) o.m = 0;
    if (isPro()) o.r = { bg: st.pro.bg, ink: st.pro.ink, acc: st.pro.acc, font: st.pro.font, scale: st.pro.scale, shift: st.pro.shift, credit: st.pro.credit };
    return location.origin + viewerPath() + "#" + b64e(JSON.stringify(o));
  }
  if (envBox) {
    ENVS.forEach(function (e, i) { var b = document.createElement("button"); b.type = "button"; b.className = "cd-sw" + (i ? "" : " on"); b.style.background = e[1]; b.title = TT(e[0]); b.setAttribute("aria-label", TT(e[0]));
      b.addEventListener("click", function () { envIdx = i; envBox.querySelectorAll(".cd-sw").forEach(function (x) { x.classList.toggle("on", x === b); }); }); envBox.appendChild(b); });
    var pv = $("cd-ecard-preview"); if (pv) ["mousedown", "focus", "touchstart"].forEach(function (ev) { pv.addEventListener(ev, function () { pv.href = ecardLink(); }, { passive: true }); });
    if (pv) pv.addEventListener("click", function () { pv.href = ecardLink(); });
    var cp = $("cd-ecard-copy"); if (cp) cp.addEventListener("click", function () { var l = ecardLink(); var done = function () { status(TT("Link copied. Paste it into WhatsApp, a text message or an email.")); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(l).then(done, function () { window.prompt(TT("Copy this link:"), l); }); else window.prompt(TT("Copy this link:"), l); });
    var sh2 = $("cd-ecard-share"); if (sh2) sh2.addEventListener("click", function () { var l = ecardLink();
      if (navigator.share) navigator.share({ title: TT("You've got a card!"), text: TT("Open your card 💌"), url: l }).catch(function () {});
      else if (cp) cp.click(); });
  }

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
      var envMode = $("cd-vid-env") && $("cd-vid-env").checked, S2 = envMode ? sceneAssets(W, H, { video: true, env: envIdx, name: (($("cd-envname") || {}).value || "").slice(0, 40) }) : null; if (envMode) DUR = T_CARD + 7;
      var rec = new MediaRecorder(k.captureStream(30), { mimeType: MIME, videoBitsPerSecond: 8000000 });
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () { var ext = /mp4/.test(MIME) ? "mp4" : "webm"; save(new Blob(chunks, { type: MIME.split(";")[0] }), fileName(ext)); busy(vb, false); vb.textContent = TT("🎬 Video"); status(TT("Animated video downloaded ({w} × {h}, {n} seconds).", { w: W, h: H, n: Math.round(DUR) })); };
      var start = performance.now();
      kc.drawImage(b, 0, 0); rec.start(250);
      (function step(now) { var tt = (now - start) / 1000;
        if (envMode) { var ts = Math.max(0, tt - 0.8); drawScene(kc, S2, ts, ts - T_CARD, tt, tt < 0.8); }
        else { kc.drawImage(b, 0, 0); if (tt < 3.2) render(kc, W, H, { layer: "text", reveal: tt - 0.3 }); else kc.drawImage(tx, 0, 0); FX[fx].f(kc, W, H, p, u, tt); }
        vb.textContent = TT("Recording… {n}s", { n: Math.max(0, Math.ceil(DUR - tt)) });
        if (tt < DUR) requestAnimationFrame(step); else rec.stop(); })(start);
      status(TT("Recording your animated card. Keep this tab open for {n} seconds.", { n: Math.round(DUR) }));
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
