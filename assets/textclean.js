/* etoolbox – remove extra spaces / clean text, reverse text, HTML formatter. Runs in the browser. */
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter() : null;
  function chars(s) { return seg ? Array.from(seg.segment(s), function (x) { return x.segment; }) : Array.from(s); } // keeps emoji and Arabic ligatures with marks together
  function clean(t, o) {
    if (o.nbsp) t = t.replace(/[   ​﻿]/g, function (c) { return c === "​" || c === "﻿" ? "" : " "; });
    if (o.tabs) t = t.replace(/\t/g, " ");
    if (o.breaks) t = t.replace(/[ \t]*\r?\n[ \t]*/g, " ");
    if (o.spaces) t = t.replace(/[ \t]{2,}/g, " ");
    if (o.trim) t = t.split("\n").map(function (l) { return l.trim(); }).join("\n");
    if (o.empty) t = t.replace(/\n{2,}/g, "\n"); else if (o.spaces) t = t.replace(/\n{3,}/g, "\n\n");
    if (o.punct) t = t.replace(/\s+([,.;:!?،؛؟])/g, "$1");
    return o.trim || o.spaces ? t.trim() : t;
  }
  function reverse(t, mode) {
    if (mode === "words") return t.split("\n").map(function (l) { return l.split(/(\s+)/).reverse().join(""); }).join("\n");
    if (mode === "lines") return t.split("\n").reverse().join("\n");
    if (mode === "each") return t.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) ? w : chars(w).reverse().join(""); }).join("");
    return chars(t).reverse().join("");
  }
  function stats(a, b) { return T("{a} → {b} characters", { a: NF(chars(a).length), b: NF(chars(b).length) }); }
  function initClean(form) {
    var E = form.elements, out = $("tc-out");
    function run() { var o = {}; ["spaces", "trim", "empty", "breaks", "tabs", "nbsp", "punct"].forEach(function (k) { o[k] = E[k].checked; }); out.value = clean(E.inp.value, o); $("tc-stat").textContent = stats(E.inp.value, out.value); }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("tc-copy").addEventListener("click", function () { var b = this; navigator.clipboard.writeText(out.value).then(function () { b.textContent = T("Copied ✓"); setTimeout(function () { b.textContent = T("Copy"); }, 1300); }); });
    run();
  }
  function initReverse(form) {
    var E = form.elements, out = $("rv-out");
    function run() { out.value = reverse(E.inp.value, E.mode.value); }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("rv-copy").addEventListener("click", function () { var b = this; navigator.clipboard.writeText(out.value).then(function () { b.textContent = T("Copied ✓"); setTimeout(function () { b.textContent = T("Copy"); }, 1300); }); });
    run();
  }

  // ---------------- HTML formatter ----------------
  var VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr|!doctype)$/i, RAW = /^(pre|script|style|textarea)$/i,
    INLINE = /^(a|abbr|b|bdi|bdo|br|cite|code|data|dfn|em|i|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var|img|button|label|select|option|input)$/i;
  function htmlTokens(src) {
    var out = [], re = /<!--[\s\S]*?-->|<(script|style|pre|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>|<\/?[a-zA-Z!][^>]*>|[^<]+/g, m;
    while ((m = re.exec(src))) out.push(m[0]);
    return out;
  }
  function formatHtml(src, o) {
    o = o || {}; var ind = o.indent || "  ";
    if (o.minify) return htmlTokens(src).map(function (t) { if (/^<!--/.test(t)) return o.keepComments ? t : ""; if (/^</.test(t)) return t.replace(/\s+/g, " ").replace(/\s+>/, ">").replace(/\s+\/>/, "/>"); return t.replace(/\s+/g, " "); }).join("").replace(/>\s+</g, "><").trim();
    var lines = [], depth = 0, inlineBuf = "";
    function flush() { var t = inlineBuf.replace(/\s+/g, " ").trim(); if (t) lines.push(new Array(depth + 1).join(ind) + t); inlineBuf = ""; }
    var toks = htmlTokens(src);
    function nameOf(t) { var m = /^<\/?\s*([a-zA-Z0-9!-]+)/.exec(t); return m ? m[1].toLowerCase() : ""; }
    function simpleRun(i, name) { // block element containing only text/inline tags -> index of its closing tag, else -1
      for (var j = i + 1, n = 0; j < toks.length && n < 200; j++, n++) { var t = toks[j], nm = nameOf(t);
        if (/^<\//.test(t) && nm === name) return j;
        if (/^<!--/.test(t) || (nm && !INLINE.test(nm))) return -1; }
      return -1;
    }
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], name = nameOf(t), closing = /^<\//.test(t), selfClose = /\/>$/.test(t);
      if (/^<!--/.test(t)) { flush(); lines.push(new Array(depth + 1).join(ind) + t.trim()); continue; }
      if (!name || !/^</.test(t)) { inlineBuf += t; continue; }
      if (RAW.test(name) && !closing) { flush(); var pad = new Array(depth + 1).join(ind), open = t.match(/^<[^>]*>/)[0], close = t.match(/<\/[^>]*>$/)[0], body = t.slice(open.length, t.length - close.length);
        if (/^(script|style)$/.test(name) && body.trim()) { var b = body.replace(/^\n+|\s+$/g, "").split("\n"), minI = Math.min.apply(null, b.filter(function (l) { return l.trim(); }).map(function (l) { return l.match(/^\s*/)[0].length; }));
          lines.push(pad + open); b.forEach(function (l) { lines.push(l.trim() ? pad + ind + l.slice(minI) : ""); }); lines.push(pad + close); }
        else lines.push(pad + t); continue; }
      if (INLINE.test(name)) { inlineBuf += t; continue; }
      flush();
      if (closing) { depth = Math.max(0, depth - 1); lines.push(new Array(depth + 1).join(ind) + t.trim()); continue; }
      if (!VOID.test(name) && !selfClose) { var e = simpleRun(i, name);
        if (e > 0) { lines.push(new Array(depth + 1).join(ind) + (t.replace(/\s+/g, " ").trim() + toks.slice(i + 1, e).join("").replace(/\s+/g, " ").trim() + toks[e].trim())); i = e; continue; } }
      lines.push(new Array(depth + 1).join(ind) + t.replace(/\s+/g, " ").trim());
      if (!VOID.test(name) && !selfClose) depth++;
    }
    flush(); return lines.join("\n");
  }
  function initHtml(form) {
    var E = form.elements, out = $("hf-out");
    function run() { var ind = E.indent.value === "tab" ? "\t" : new Array(+E.indent.value + 1).join(" "); out.value = formatHtml(E.inp.value, { indent: ind, minify: E.mode.value === "min", keepComments: E.comments.checked }); $("hf-stat").textContent = stats(E.inp.value, out.value); }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("hf-copy").addEventListener("click", function () { var b = this; navigator.clipboard.writeText(out.value).then(function () { b.textContent = T("Copied ✓"); setTimeout(function () { b.textContent = T("Copy"); }, 1300); }); });
    run();
  }
  window.ETBTextClean = { clean: clean, reverse: reverse, formatHtml: formatHtml };
  document.addEventListener("DOMContentLoaded", function () {
    var f; if ((f = document.querySelector("form[data-tclean]"))) initClean(f); if ((f = document.querySelector("form[data-treverse]"))) initReverse(f); if ((f = document.querySelector("form[data-htmlfmt]"))) initHtml(f);
  });
})();
