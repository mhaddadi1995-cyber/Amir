// Storyboard drawing kit — every frame is drawn in real reel pixels (1080x1920).
// Panel art is "pencil on paper": fixed colours, independent of the page theme.
var uid = 0;
var INK = '#26221e', BLUE = '#1d64c4';

function T(x, y, size, str, o) {
  o = o || {};
  var f = o.f || '#fff', st = o.st === undefined ? '#1d1a16' : o.st;
  return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="' + (o.a || 'middle') + '" fill="' + f + '"' +
    (st ? ' stroke="' + st + '" stroke-width="' + (o.sw || Math.round(size * 0.16)) + '" paint-order="stroke" stroke-linejoin="round"' : '') +
    ' font-family="' + (o.ff || "Lalezar, Vazirmatn, sans-serif") + '"' + (o.w ? ' font-weight="' + o.w + '"' : '') +
    ' direction="rtl"' + (o.rot ? ' transform="rotate(' + o.rot + ' ' + x + ' ' + y + ')"' : '') + (o.op ? ' opacity="' + o.op + '"' : '') + '>' + str + '</text>';
}
function TL(x, y, size, lines, lh, o) { return lines.map(function (l, i) { return T(x, y + i * size * lh, size, l, o); }).join(''); }
function SUB(s) { return T(540, 1470, 54, s, { ff: 'Vazirmatn, sans-serif', w: 800, sw: 10, st: '#111' }); }
function CHIP(x, y, s, fill, col) {
  var w = s.length * 30 + 60;
  return '<rect x="' + (x - w / 2) + '" y="' + (y - 52) + '" width="' + w + '" height="72" rx="36" fill="' + (fill || 'rgba(0,0,0,.45)') + '"/>' +
    T(x, y, 46, s, { ff: 'Vazirmatn, sans-serif', w: 800, st: false, f: col || '#fff' });
}
function PILL(t, w) {
  w = w || 400;
  return '<rect x="' + (540 - w / 2) + '" y="1250" width="' + w + '" height="170" rx="85" fill="#8C1C13" stroke="' + INK + '" stroke-width="7"/>' +
    T(540, 1370, 112, t, { st: false });
}

// ---------- camera / motion notation (blue pencil) ----------
function BL(x, y, s) { return T(x, y, 40, s, { ff: 'Vazirmatn, sans-serif', w: 800, f: BLUE, st: '#fff', sw: 9 }); }
function arrow(x1, y1, x2, y2, o) {
  o = o || {};
  var bx = o.c ? o.c[0] : x1, by = o.c ? o.c[1] : y1;
  var a = Math.atan2(y2 - by, x2 - bx), L = 38;
  var p1 = (x2 - L * Math.cos(a - 0.45)) + ',' + (y2 - L * Math.sin(a - 0.45));
  var p2 = (x2 - L * Math.cos(a + 0.45)) + ',' + (y2 - L * Math.sin(a + 0.45));
  var d = 'M' + x1 + ',' + y1 + (o.c ? ' Q' + o.c[0] + ',' + o.c[1] + ' ' : ' L') + x2 + ',' + y2;
  return '<path d="' + d + '" stroke="' + BLUE + '" stroke-width="' + (o.solid ? 9 : 7) + '" fill="none"' + (o.solid ? '' : ' stroke-dasharray="22 14"') + ' stroke-linecap="round"/>' +
    '<path d="M' + p1 + ' L' + x2 + ',' + y2 + ' L' + p2 + '" stroke="' + BLUE + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    (o.l ? BL(o.lx !== undefined ? o.lx : (x1 + x2) / 2, o.ly !== undefined ? o.ly : (y1 + y2) / 2 - 24, o.l) : '');
}
function pushIn(x, y, w, h, l) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-dasharray="26 16"/>' +
    [[30, 30, x, y], [1050, 30, x + w, y], [30, 1890, x, y + h], [1050, 1890, x + w, y + h]].map(function (p) { return arrow(p[0], p[1], p[2], p[3], { solid: true }); }).join('') +
    (l ? BL(x + w / 2, y - 26, l) : '');
}
function pullBack(x, y, w, h, l) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + BLUE + '" stroke-width="7" stroke-dasharray="26 16"/>' +
    [[x, y, 30, 30], [x + w, y, 1050, 30], [x, y + h, 30, 1890], [x + w, y + h, 1050, 1890]].map(function (p) { return arrow(p[0], p[1], p[2], p[3], { solid: true }); }).join('') +
    (l ? BL(x + w / 2, y - 26, l) : '');
}
function shake(x, y, r) {
  var g = '';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (d) {
    g += '<path d="M' + (x + d[0] * r) + ',' + (y + d[1] * r * 0.6) + ' l' + (d[0] * 40) + ',' + (d[1] * 20) + ' M' + (x + d[0] * (r + 20)) + ',' + (y + d[1] * (r * 0.6 - 40)) + ' l' + (d[0] * 36) + ',0" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
  });
  return g;
}
function speed(x, y, n, len, ang) {
  var g = '';
  for (var i = 0; i < n; i++) {
    var yy = y + i * 34;
    g += '<path d="M' + x + ',' + yy + ' l' + (len * Math.cos(ang || 0)) + ',' + (len * Math.sin(ang || 0)) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" opacity=".55"/>';
  }
  return g;
}

// ---------- props ----------
function steam(cx, y, l, op) {
  return [-1, 0, 1].map(function (i) {
    return '<path d="M' + (cx + i * 30) + ',' + y + ' c-22,' + (-l * 0.25) + ' 22,' + (-l * 0.45) + ' 0,' + (-l * 0.7) + ' s22,' + (-l * 0.3) + ' 0,' + (-l * 0.45) + '" stroke="' + (op && op.c || '#fff') + '" stroke-width="7" fill="none" stroke-linecap="round" opacity="' + (op && op.o || 0.7) + '"/>';
  }).join('');
}
function estekan(cx, by, h, tea, o) {
  o = o || {};
  var w = h * 0.6, rimY = by - h, waistY = by - h * 0.45, rw = w / 2, ww = w * 0.34, bw = w * 0.42;
  var p = 'M' + (cx - rw) + ',' + rimY + ' C' + (cx - rw) + ',' + (rimY + h * 0.25) + ' ' + (cx - ww) + ',' + (waistY - h * 0.1) + ' ' + (cx - ww) + ',' + waistY +
    ' C' + (cx - ww) + ',' + (waistY + h * 0.12) + ' ' + (cx - bw) + ',' + (by - h * 0.12) + ' ' + (cx - bw) + ',' + by + ' L' + (cx + bw) + ',' + by +
    ' C' + (cx + bw) + ',' + (by - h * 0.12) + ' ' + (cx + ww) + ',' + (waistY + h * 0.12) + ' ' + (cx + ww) + ',' + waistY +
    ' C' + (cx + ww) + ',' + (waistY - h * 0.1) + ' ' + (cx + rw) + ',' + (rimY + h * 0.25) + ' ' + (cx + rw) + ',' + rimY + ' Z';
  var lvl = o.level === undefined ? 0.85 : o.level, ty = by - h * lvl, id = 'gl' + (uid++);
  var g = '';
  if (o.saucer !== false) g += '<ellipse cx="' + cx + '" cy="' + (by + 8) + '" rx="' + (w * 0.98) + '" ry="' + (h * 0.09) + '" fill="' + (o.sc || '#fff') + '" stroke="' + INK + '" stroke-width="6"/>' +
    '<ellipse cx="' + cx + '" cy="' + (by + 4) + '" rx="' + (w * 0.55) + '" ry="' + (h * 0.045) + '" fill="none" stroke="' + INK + '" stroke-width="3" opacity=".45"/>';
  g += '<clipPath id="' + id + '"><path d="' + p + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    '<rect x="' + (cx - rw - 5) + '" y="' + ty + '" width="' + (w + 10) + '" height="' + (h + 10) + '" fill="' + tea + '"/>' +
    '<ellipse cx="' + cx + '" cy="' + ty + '" rx="' + (rw) + '" ry="' + (h * 0.03) + '" fill="#fff" opacity=".18"/>' + (o.inner || '') + '</g>';
  g += '<path d="' + p + '" fill="rgba(255,255,255,.16)" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  g += '<path d="M' + (cx - rw * 0.72) + ',' + (rimY + h * 0.07) + ' C' + (cx - rw * 0.72) + ',' + (rimY + h * 0.24) + ' ' + (cx - ww * 0.78) + ',' + (waistY - h * 0.1) + ' ' + (cx - ww * 0.72) + ',' + waistY + '" stroke="#fff" stroke-width="8" opacity=".55" fill="none" stroke-linecap="round"/>';
  if (o.steam) g += steam(cx, rimY - 24, h * 0.55, { o: o.steamOp || 0.7, c: o.steamC });
  return g;
}
function teapot(x, y, s, o) {
  o = o || {};
  var r = 60 * s, f = o.fill || '#fff', dc = o.dc || '#2b5fa8';
  var sp = 'M' + (r * 0.8) + ',' + (r * 0.1) + ' C' + (r * 1.4) + ',' + (r * 0.05) + ' ' + (r * 1.55) + ',' + (-r * 0.6) + ' ' + (r * 2.0) + ',' + (-r * 0.95);
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (o.rot || 0) + ')">' +
    '<path d="' + sp + '" stroke="' + INK + '" stroke-width="' + Math.max(8, r * 0.34) + '" stroke-linecap="round" fill="none"/>' +
    '<path d="' + sp + '" stroke="' + f + '" stroke-width="' + Math.max(3, r * 0.2) + '" stroke-linecap="round" fill="none"/>' +
    '<path d="M' + (-r * 0.85) + ',' + (-r * 0.45) + ' C' + (-r * 1.65) + ',' + (-r * 0.55) + ' ' + (-r * 1.6) + ',' + (r * 0.55) + ' ' + (-r * 0.8) + ',' + (r * 0.4) + '" stroke="' + INK + '" stroke-width="' + Math.max(6, r * 0.16) + '" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="0" cy="0" rx="' + r + '" ry="' + (r * 0.82) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="6"/>' +
    (o.deco !== false ? '<g fill="' + dc + '">' + [-0.5, 0, 0.5].map(function (k) { return '<circle cx="' + (k * r) + '" cy="' + (r * 0.08) + '" r="' + (r * 0.12) + '"/>'; }).join('') + '</g><path d="M' + (-r * 0.9) + ',' + (-r * 0.3) + ' Q0,' + (-r * 0.5) + ' ' + (r * 0.9) + ',' + (-r * 0.3) + '" stroke="' + dc + '" stroke-width="' + (r * 0.07) + '" fill="none"/>' : '') +
    '<ellipse cx="0" cy="' + (-r * 0.78) + '" rx="' + (r * 0.48) + '" ry="' + (r * 0.16) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="5"/>' +
    '<circle cx="0" cy="' + (-r * 0.98) + '" r="' + (r * 0.13) + '" fill="' + INK + '"/></g>';
}
function card(x, y, w, h, col, code, name, hex, o) {
  o = o || {};
  var sh = h * 0.68, m = w * 0.033;
  return '<g' + (o.tr ? ' transform="' + o.tr + '"' : '') + (o.op ? ' opacity="' + o.op + '"' : '') + '>' +
    '<rect x="' + (x + 12) + '" y="' + (y + 16) + '" width="' + w + '" height="' + h + '" rx="16" fill="#000" opacity=".14"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
    '<rect x="' + (x + m) + '" y="' + (y + m) + '" width="' + (w - 2 * m) + '" height="' + sh + '" rx="6" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/>' +
    (o.inner || '') +
    (code ? '<text x="' + (x + w - w * 0.06) + '" y="' + (y + sh + w * 0.14) + '" font-family="Vazirmatn, sans-serif" font-weight="800" font-size="' + (w * 0.055) + '" fill="#6b6259" text-anchor="start" direction="rtl">' + code + '</text>' : '') +
    (name ? '<text x="' + (x + w - w * 0.06) + '" y="' + (y + sh + w * 0.29) + '" font-family="Lalezar, Vazirmatn, sans-serif" font-size="' + (w * 0.13) + '" fill="' + INK + '" text-anchor="start" direction="rtl">' + name + '</text>' : '') +
    (hex ? '<text x="' + (x + w * 0.06) + '" y="' + (y + sh + w * 0.14) + '" font-family="JetBrains Mono, monospace" font-size="' + (w * 0.05) + '" fill="#6b6259" text-anchor="start">' + hex + '</text>' : '') +
    '</g>';
}
function dropper(x, y, r) {
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r === undefined ? 35 : r) + ')">' +
    '<path d="M-12,-70 L0,0 L12,-70 Z" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<rect x="-17" y="-280" width="34" height="212" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' +
    '<rect x="-8" y="-150" width="16" height="78" fill="#8C1C13" opacity=".8"/>' +
    '<rect x="-34" y="-370" width="68" height="100" rx="30" fill="#3d3d3d" stroke="' + INK + '" stroke-width="6"/></g>';
}
function fish(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M38,0 L74,-26 L70,26 Z" fill="#f08a24" stroke="' + INK + '" stroke-width="5"/>' +
    '<ellipse cx="0" cy="0" rx="44" ry="26" fill="#f08a24" stroke="' + INK + '" stroke-width="5"/><circle cx="-22" cy="-6" r="6" fill="' + INK + '"/>' +
    '<circle cx="-70" cy="-40" r="10" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="-92" cy="-80" r="7" fill="none" stroke="' + INK + '" stroke-width="4"/></g>';
}
function plasticCup(cx, by, h, tea) {
  var tw = h * 0.72, bw = h * 0.5, id = 'pc' + (uid++);
  var p = 'M' + (cx - tw / 2) + ',' + (by - h) + ' L' + (cx + tw / 2) + ',' + (by - h) + ' L' + (cx + bw / 2) + ',' + by + ' L' + (cx - bw / 2) + ',' + by + ' Z';
  var g = '<clipPath id="' + id + '"><path d="' + p + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + (cx - tw) + '" y="' + (by - h * 0.7) + '" width="' + (tw * 2) + '" height="' + h + '" fill="' + tea + '"/></g>';
  g += '<path d="' + p + '" fill="rgba(255,255,255,.35)" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  for (var i = 1; i < 6; i++) { var k = i / 6; g += '<path d="M' + (cx - tw / 2 + (tw - bw) / 2 * 0 + tw * k * 0.98 - tw * 0.0) + ',' + (by - h + 10) + ' L' + (cx - bw / 2 + bw * k) + ',' + (by - 10) + '" stroke="' + INK + '" stroke-width="3" opacity=".35"/>'; }
  g += '<path d="M' + (cx + tw * 0.1) + ',' + (by - h) + ' l-20,60 l30,30 l-18,50" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  return g;
}
function mug(cx, by, h, tea, tag) {
  var w = h * 0.9, g = '';
  g += '<path d="M' + (cx + w / 2 - 6) + ',' + (by - h * 0.78) + ' C' + (cx + w * 0.95) + ',' + (by - h * 0.8) + ' ' + (cx + w * 0.95) + ',' + (by - h * 0.22) + ' ' + (cx + w / 2 - 6) + ',' + (by - h * 0.25) + '" stroke="' + INK + '" stroke-width="22" fill="none"/>';
  g += '<path d="M' + (cx - w / 2) + ',' + (by - h) + ' L' + (cx + w / 2) + ',' + (by - h) + ' L' + (cx + w / 2) + ',' + (by - h * 0.1) + ' Q' + (cx + w / 2) + ',' + by + ' ' + (cx + w / 2 - 30) + ',' + by + ' L' + (cx - w / 2 + 30) + ',' + by + ' Q' + (cx - w / 2) + ',' + by + ' ' + (cx - w / 2) + ',' + (by - h * 0.1) + ' Z" fill="#f4efe6" stroke="' + INK + '" stroke-width="6"/>';
  g += '<ellipse cx="' + cx + '" cy="' + (by - h) + '" rx="' + (w / 2) + '" ry="' + (h * 0.08) + '" fill="' + tea + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<path d="M' + (cx - w * 0.1) + ',' + (by - h) + ' C' + (cx - w * 0.3) + ',' + (by - h * 1.25) + ' ' + (cx - w * 0.55) + ',' + (by - h * 1.05) + ' ' + (cx - w * 0.62) + ',' + (by - h * 0.7) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  g += '<g transform="rotate(-8 ' + (cx - w * 0.62) + ' ' + (by - h * 0.6) + ')"><rect x="' + (cx - w * 0.62 - 75) + '" y="' + (by - h * 0.7) + '" width="150" height="96" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
    T(cx - w * 0.62, by - h * 0.7 + 68, 50, tag, { f: INK, st: false }) + '</g>';
  return g;
}
function sugar(x, y, s, r) { return '<rect x="' + (x - 22 * s) + '" y="' + (y - 22 * s) + '" width="' + (44 * s) + '" height="' + (44 * s) + '" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="5" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')"/>'; }
function spark(x, y, s, c) { return '<path d="M' + x + ',' + (y - s) + ' Q' + x + ',' + y + ' ' + (x + s) + ',' + y + ' Q' + x + ',' + y + ' ' + x + ',' + (y + s) + ' Q' + x + ',' + y + ' ' + (x - s) + ',' + y + ' Q' + x + ',' + y + ' ' + x + ',' + (y - s) + 'Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
function heart(x, y, s, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0,10 C-26,-12 -16,-34 0,-20 C16,-34 26,-12 0,10Z" fill="' + (c || '#e2453a') + '" stroke="' + INK + '" stroke-width="3"/>'; }
function blossom(x, y, s) {
  var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
  for (var i = 0; i < 5; i++) g += '<ellipse cx="0" cy="-34" rx="20" ry="34" fill="#fff" stroke="' + INK + '" stroke-width="4" transform="rotate(' + (i * 72) + ')"/>';
  return g + '<circle r="14" fill="#f2c94c" stroke="' + INK + '" stroke-width="4"/></g>';
}
function snow(x, y, s) { return '<g stroke="#fff" stroke-width="' + (6 * s) + '" stroke-linecap="round" transform="translate(' + x + ' ' + y + ')"><path d="M0,' + (-30 * s) + ' V' + (30 * s) + ' M' + (-26 * s) + ',' + (-15 * s) + ' L' + (26 * s) + ',' + (15 * s) + ' M' + (-26 * s) + ',' + (15 * s) + ' L' + (26 * s) + ',' + (-15 * s) + '"/></g>'; }
function phone(x, y, w, h, rot, o) {
  o = o || {};
  var scr = o.scr || '#9fd0ff';
  return '<g transform="rotate(' + (rot || 0) + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')">' +
    (o.glow ? '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + h / 2) + '" rx="' + (w * 1.3) + '" ry="' + (h * 0.85) + '" fill="' + scr + '" opacity=".16"/>' : '') +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (w * 0.14) + '" fill="#1b1b1b" stroke="' + INK + '" stroke-width="5"/>' +
    '<rect x="' + (x + w * 0.06) + '" y="' + (y + w * 0.08) + '" width="' + (w * 0.88) + '" height="' + (h - w * 0.16) + '" rx="' + (w * 0.09) + '" fill="' + scr + '"/>' +
    (o.ui !== false ? '<g fill="#fff" opacity=".85"><circle cx="' + (x + w * 0.8) + '" cy="' + (y + h * 0.55) + '" r="' + (w * 0.05) + '"/><circle cx="' + (x + w * 0.8) + '" cy="' + (y + h * 0.65) + '" r="' + (w * 0.05) + '"/><circle cx="' + (x + w * 0.8) + '" cy="' + (y + h * 0.75) + '" r="' + (w * 0.05) + '"/><rect x="' + (x + w * 0.14) + '" y="' + (y + h * 0.82) + '" width="' + (w * 0.5) + '" height="' + (w * 0.05) + '" rx="3"/><rect x="' + (x + w * 0.14) + '" y="' + (y + h * 0.87) + '" width="' + (w * 0.34) + '" height="' + (w * 0.05) + '" rx="3"/></g>' : '') +
    (o.inner || '') + '</g>';
}
function fa(s) { return String(s).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); }
function bubble(x, y, w, h, tx, ty, lines, size) {
  var ed = ty < y ? y : y + h, inset = ty < y ? 4 : -4;
  var g = '<path d="M' + (x + w * 0.4) + ',' + (ed + inset) + ' L' + tx + ',' + ty + ' L' + (x + w * 0.58) + ',' + (ed + inset) + '" fill="#fff" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  g += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="40" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
  g += '<rect x="' + (x + w * 0.38) + '" y="' + (ty < y ? ed - 2 : ed - 12) + '" width="' + (w * 0.22) + '" height="14" fill="#fff"/>';
  size = size || 54;
  var top = y + h / 2 - (lines.length - 1) * size * 0.65 + size * 0.35;
  return g + TL(x + w / 2, top, size, lines, 1.3, { ff: 'Vazirmatn, sans-serif', w: 800, f: INK, st: false });
}
function clockA(x, y, r, hh, mm) {
  var ha = (hh % 12 + mm / 60) * 30 - 90, ma = mm * 6 - 90, rad = Math.PI / 180;
  var g = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="7"/>';
  for (var i = 0; i < 12; i++) { var a = i * 30 * rad; g += '<path d="M' + (x + Math.cos(a) * r * 0.82) + ',' + (y + Math.sin(a) * r * 0.82) + ' L' + (x + Math.cos(a) * r * 0.92) + ',' + (y + Math.sin(a) * r * 0.92) + '" stroke="' + INK + '" stroke-width="5"/>'; }
  g += '<path d="M' + x + ',' + y + ' L' + (x + Math.cos(ha * rad) * r * 0.5) + ',' + (y + Math.sin(ha * rad) * r * 0.5) + '" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>';
  g += '<path d="M' + x + ',' + y + ' L' + (x + Math.cos(ma * rad) * r * 0.75) + ',' + (y + Math.sin(ma * rad) * r * 0.75) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  return g;
}
function clockD(x, y, s, txt, dark) {
  return '<rect x="' + (x - 130 * s) + '" y="' + (y - 70 * s) + '" width="' + (260 * s) + '" height="' + (140 * s) + '" rx="' + (22 * s) + '" fill="' + (dark ? '#111' : '#2a2a2a') + '" stroke="' + INK + '" stroke-width="6"/>' +
    '<text x="' + x + '" y="' + (y + 32 * s) + '" font-family="JetBrains Mono, monospace" font-size="' + (86 * s) + '" fill="#ff5a4a" text-anchor="middle">' + txt + '</text>';
}
function pin(x, y, s) {
  s = s || 1;
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0,0 C-40,-60 -60,-90 -60,-120 A60,60 0 1 1 60,-120 C60,-90 40,-60 0,0Z" fill="#e2453a" stroke="' + INK + '" stroke-width="6"/><circle cx="0" cy="-120" r="22" fill="#fff" stroke="' + INK + '" stroke-width="5"/></g>';
}
function bush(x, y, s, c) {
  c = c || '#4f7d38';
  var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
  [[-90, 0, 70], [-30, -40, 80], [40, -30, 78], [95, 5, 64], [0, 20, 90]].forEach(function (b) { g += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; });
  return g + '<path d="M-20,90 L-10,160 M20,90 L10,160" stroke="#5a3a1a" stroke-width="14" stroke-linecap="round"/></g>';
}
function hills(base, pal, o) {
  o = o || {};
  pal = pal || ['#a7c48f', '#83ad66', '#5e8f46'];
  var dk = o.dk || '#3f6b2c', g = '';
  [[base - 280, pal[0]], [base - 140, pal[1]], [base, pal[2]]].forEach(function (L) {
    var y = L[0];
    g += '<path d="M0,' + y + ' C180,' + (y - 110) + ' 360,' + (y - 40) + ' 560,' + (y - 120) + ' C760,' + (y - 200) + ' 900,' + (y - 60) + ' 1080,' + (y - 130) + ' L1080,1920 L0,1920Z" fill="' + L[1] + '" stroke="' + INK + '" stroke-width="5"/>';
    for (var k = 1; k < 7; k++) {
      var yy = y + k * 62;
      g += '<path d="M-20,' + yy + ' C180,' + (yy - 100 + k * 8) + ' 360,' + (yy - 30) + ' 560,' + (yy - 110 + k * 6) + ' C760,' + (yy - 190 + k * 10) + ' 900,' + (yy - 50) + ' 1100,' + (yy - 120) + '" stroke="' + dk + '" stroke-width="24" stroke-dasharray="48 16" stroke-linecap="round" fill="none" opacity=".85"/>';
    }
  });
  return g;
}
function mist(y, op) {
  return '<g fill="#fff" opacity="' + (op || 0.55) + '"><rect x="-40" y="' + y + '" width="700" height="60" rx="30"/><rect x="420" y="' + (y + 90) + '" width="760" height="54" rx="27"/><rect x="80" y="' + (y + 190) + '" width="560" height="44" rx="22"/></g>';
}
function hand(x, y, s, rot, o) {
  o = o || {};
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
    '<path d="M-82,-600 L82,-600 L74,-170 L-74,-170Z" fill="' + (o.sleeve || '#b23a2a') + '" stroke="' + INK + '" stroke-width="6"/>' +
    (o.stripes ? '<path d="M-80,-520 H80 M-79,-430 H79 M-77,-330 H77 M-75,-240 H75" stroke="#2f6b3a" stroke-width="20"/>' : '') +
    '<path d="M-66,-175 C-92,-110 -86,-40 -52,0 C-36,18 -14,44 -6,70 C0,90 28,88 24,64 L16,20 C30,32 44,44 56,52 C76,62 92,42 76,28 C60,10 46,-6 40,-30 C62,-60 74,-120 66,-175Z" fill="' + (o.skin || '#efc8a2') + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/></g>';
}
function face(x, y, r, e, m) {
  var ex = r * 0.36, ey = y - r * 0.08, k = Math.max(4, r * 0.075), g = '';
  function L(d) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + k + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  [x - ex, x + ex].forEach(function (cx, i) {
    if (e === 'dot' || e === 'sad' || e === 'angry') g += '<circle cx="' + cx + '" cy="' + ey + '" r="' + (r * 0.09) + '" fill="' + INK + '"/>';
    if (e === 'closed') g += L('M' + (cx - r * 0.15) + ',' + ey + ' q' + (r * 0.15) + ',' + (r * 0.13) + ' ' + (r * 0.3) + ',0');
    if (e === 'happy') g += L('M' + (cx - r * 0.15) + ',' + (ey + r * 0.05) + ' q' + (r * 0.15) + ',' + (-r * 0.18) + ' ' + (r * 0.3) + ',0');
    if (e === 'half') g += L('M' + (cx - r * 0.16) + ',' + ey + ' h' + (r * 0.32)) + '<circle cx="' + cx + '" cy="' + (ey + r * 0.07) + '" r="' + (r * 0.06) + '" fill="' + INK + '"/>';
    if (e === 'wide') g += '<circle cx="' + cx + '" cy="' + ey + '" r="' + (r * 0.18) + '" fill="#fff" stroke="' + INK + '" stroke-width="' + (k * 0.7) + '"/><circle cx="' + cx + '" cy="' + ey + '" r="' + (r * 0.07) + '" fill="' + INK + '"/>';
    if (e === 'sad') g += i === 0 ? L('M' + (cx - r * 0.15) + ',' + (ey - r * 0.2) + ' l' + (r * 0.3) + ',' + (-r * 0.08)) : L('M' + (cx - r * 0.15) + ',' + (ey - r * 0.28) + ' l' + (r * 0.3) + ',' + (r * 0.08));
    if (e === 'angry') g += i === 0 ? L('M' + (cx - r * 0.15) + ',' + (ey - r * 0.3) + ' l' + (r * 0.3) + ',' + (r * 0.1)) : L('M' + (cx - r * 0.15) + ',' + (ey - r * 0.2) + ' l' + (r * 0.3) + ',' + (-r * 0.1));
  });
  var my = y + r * 0.42;
  if (m === 'smile') g += L('M' + (x - r * 0.26) + ',' + (my - r * 0.05) + ' q' + (r * 0.26) + ',' + (r * 0.22) + ' ' + (r * 0.52) + ',0');
  if (m === 'flat') g += L('M' + (x - r * 0.2) + ',' + my + ' h' + (r * 0.4));
  if (m === 'frown') g += L('M' + (x - r * 0.24) + ',' + (my + r * 0.06) + ' q' + (r * 0.24) + ',' + (-r * 0.2) + ' ' + (r * 0.48) + ',0');
  if (m === 'open') g += '<ellipse cx="' + x + '" cy="' + my + '" rx="' + (r * 0.16) + '" ry="' + (r * 0.13) + '" fill="#7a1f12" stroke="' + INK + '" stroke-width="' + (k * 0.7) + '"/>';
  if (m === 'grin') g += '<path d="M' + (x - r * 0.3) + ',' + (my - r * 0.06) + ' q' + (r * 0.3) + ',' + (r * 0.36) + ' ' + (r * 0.6) + ',0 Z" fill="#7a1f12" stroke="' + INK + '" stroke-width="' + (k * 0.7) + '"/>';
  if (m === 'wince') g += L('M' + (x - r * 0.25) + ',' + my + ' l' + (r * 0.12) + ',' + (-r * 0.06) + ' l' + (r * 0.13) + ',' + (r * 0.06) + ' l' + (r * 0.13) + ',' + (-r * 0.06) + ' l' + (r * 0.12) + ',' + (r * 0.06));
  return g;
}
function person(x, y, s, o) {
  o = o || {};
  var r = 44 * s, sil = o.sil, c = sil || o.col || '#cdbfa8', sk = sil || o.skin || '#f0cfae', bl = y + r * (o.h || 4.2), g = '';
  g += '<path d="M' + (x - r * 1.85) + ',' + bl + ' C' + (x - r * 1.9) + ',' + (y + r * 1.7) + ' ' + (x - r * 1.2) + ',' + (y + r * 1.12) + ' ' + x + ',' + (y + r * 1.12) + ' C' + (x + r * 1.2) + ',' + (y + r * 1.12) + ' ' + (x + r * 1.9) + ',' + (y + r * 1.7) + ' ' + (x + r * 1.85) + ',' + bl + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>';
  if (o.scarf) g += '<path d="M' + (x - r * 1.2) + ',' + (y + r * 0.2) + ' C' + (x - r * 1.45) + ',' + (y - r * 1.55) + ' ' + (x + r * 1.45) + ',' + (y - r * 1.55) + ' ' + (x + r * 1.2) + ',' + (y + r * 0.2) + ' L' + (x + r * 1.0) + ',' + (y + r * 1.6) + ' L' + (x - r * 1.0) + ',' + (y + r * 1.6) + ' Z" fill="' + o.scarf + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + sk + '" stroke="' + INK + '" stroke-width="5"/>';
  if (o.hair) g += '<path d="M' + (x - r * 0.98) + ',' + (y - r * 0.12) + ' C' + (x - r * 0.95) + ',' + (y - r * 1.25) + ' ' + (x + r * 0.95) + ',' + (y - r * 1.25) + ' ' + (x + r * 0.98) + ',' + (y - r * 0.12) + ' C' + (x + r * 0.5) + ',' + (y - r * 0.55) + ' ' + (x - r * 0.5) + ',' + (y - r * 0.55) + ' ' + (x - r * 0.98) + ',' + (y - r * 0.12) + 'Z" fill="' + o.hair + '" stroke="' + INK + '" stroke-width="4"/>';
  if (o.scarf) g += '<path d="M' + (x - r * 1.08) + ',' + (y + r * 0.15) + ' C' + (x - r * 1.15) + ',' + (y - r * 1.45) + ' ' + (x + r * 1.15) + ',' + (y - r * 1.45) + ' ' + (x + r * 1.08) + ',' + (y + r * 0.15) + ' C' + (x + r * 0.9) + ',' + (y - r * 0.75) + ' ' + (x - r * 0.9) + ',' + (y - r * 0.75) + ' ' + (x - r * 1.08) + ',' + (y + r * 0.15) + 'Z" fill="' + o.scarf + '" stroke="' + INK + '" stroke-width="5"/>';
  if (!sil) g += face(x, y, r, o.e || 'dot', o.m || 'smile');
  if (o.nose) g += '<circle cx="' + x + '" cy="' + (y + r * 0.14) + '" r="' + (r * 0.17) + '" fill="#e2453a"/>';
  if (o.mustache) g += '<path d="M' + x + ',' + (y + r * 0.26) + ' c' + (-r * 0.25) + ',' + (-r * 0.12) + ' ' + (-r * 0.6) + ',' + (-r * 0.05) + ' ' + (-r * 0.74) + ',' + (r * 0.24) + ' c' + (r * 0.25) + ',' + (-r * 0.04) + ' ' + (r * 0.5) + ',' + (r * 0.04) + ' ' + (r * 0.74) + ',' + (-r * 0.04) + ' c' + (r * 0.24) + ',' + (r * 0.08) + ' ' + (r * 0.49) + ',' + (r * 0) + ' ' + (r * 0.74) + ',' + (r * 0.04) + ' c' + (-r * 0.14) + ',' + (-r * 0.29) + ' ' + (-r * 0.49) + ',' + (-r * 0.36) + ' ' + (-r * 0.74) + ',' + (-r * 0.24) + 'Z" fill="' + (o.mc || INK) + '"/>';
  if (o.hat === 'qajar') g += '<path d="M' + (x - r * 0.8) + ',' + (y - r * 0.6) + ' L' + (x - r * 0.62) + ',' + (y - r * 2.35) + ' Q' + x + ',' + (y - r * 2.5) + ' ' + (x + r * 0.62) + ',' + (y - r * 2.35) + ' L' + (x + r * 0.8) + ',' + (y - r * 0.6) + ' Q' + x + ',' + (y - r * 0.82) + ' ' + (x - r * 0.8) + ',' + (y - r * 0.6) + 'Z" fill="#1f1b18" stroke="' + INK + '" stroke-width="5"/>';
  if (o.hat === 'beret') g += '<ellipse cx="' + (x + r * 0.15) + '" cy="' + (y - r * 0.78) + '" rx="' + (r * 1.15) + '" ry="' + (r * 0.42) + '" fill="#2f3a66" stroke="' + INK + '" stroke-width="5" transform="rotate(-10 ' + x + ' ' + y + ')"/><circle cx="' + (x + r * 0.1) + '" cy="' + (y - r * 1.22) + '" r="' + (r * 0.12) + '" fill="#2f3a66" stroke="' + INK + '" stroke-width="4"/>';
  if (o.hat === 'helmet') g += '<path d="M' + (x - r * 1.3) + ',' + (y - r * 0.3) + ' C' + (x - r * 1.15) + ',' + (y - r * 1.75) + ' ' + (x + r * 1.15) + ',' + (y - r * 1.75) + ' ' + (x + r * 1.3) + ',' + (y - r * 0.3) + ' Z" fill="' + (o.hc || '#3a2e26') + '" stroke="' + INK + '" stroke-width="5"/>';
  if (o.hat === 'fancy') g += '<ellipse cx="' + (x - r * 0.2) + '" cy="' + (y - r * 0.95) + '" rx="' + (r * 0.9) + '" ry="' + (r * 0.22) + '" fill="#e86aa6" stroke="' + INK + '" stroke-width="5"/><path d="M' + (x - r * 0.4) + ',' + (y - r * 1.1) + ' q' + (r * 0.4) + ',' + (-r * 0.9) + ' ' + (r * 0.9) + ',' + (-r * 0.6) + '" stroke="' + INK + '" stroke-width="6" fill="none"/>';
  if (o.band) g += '<rect x="' + (x - r * 1.0) + '" y="' + (y - r * 0.64) + '" width="' + (r * 2) + '" height="' + (r * 0.3) + '" rx="' + (r * 0.1) + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M' + (x + r * 0.95) + ',' + (y - r * 0.52) + ' l' + (r * 0.5) + ',' + (-r * 0.32) + ' l' + (-r * 0.04) + ',' + (r * 0.6) + 'Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
  if (o.glow) g += '<path d="M' + (x - r * 0.5) + ',' + (y + r * 1.45) + ' L' + (x - r * 1.0) + ',' + (y + r * 0.1) + ' L' + (x + r * 1.0) + ',' + (y + r * 0.1) + ' L' + (x + r * 0.5) + ',' + (y + r * 1.45) + 'Z" fill="#9fd0ff" opacity=".28"/><rect x="' + (x - r * 0.5) + '" y="' + (y + r * 1.4) + '" width="' + (r * 1.0) + '" height="' + (r * 1.5) + '" rx="' + (r * 0.15) + '" fill="#9fd0ff" stroke="' + INK + '" stroke-width="4"/>';
  return g;
}
function bargi(cx, cy, s, o) {
  o = o || {};
  var c = o.col || '#7dbb4a', d = o.dk || '#3f6b25', e = o.e || 'open', m = o.m || 'smile', a = o.arm || 0;
  var g = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + (o.rot || 0) + ') scale(' + s + ')">';
  if (o.stem !== false) g += '<path d="M0,110 C2,140 -4,170 0,200" stroke="' + d + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  [-1, 1].forEach(function (sd) {
    g += '<g transform="rotate(' + (-sd * a) + ' ' + (sd * 40) + ' 30)"><path d="M' + (sd * 40) + ',30 C' + (sd * 110) + ',20 ' + (sd * 160) + ',-20 ' + (sd * 190) + ',-70 C' + (sd * 120) + ',-80 ' + (sd * 60) + ',-40 ' + (sd * 40) + ',10 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="6"/><path d="M' + (sd * 44) + ',22 C' + (sd * 100) + ',0 ' + (sd * 150) + ',-40 ' + (sd * 180) + ',-66" stroke="' + d + '" stroke-width="3" fill="none" opacity=".6"/></g>';
  });
  g += '<path d="M0,-160 C65,-125 82,-20 64,62 C48,124 -48,124 -64,62 C-82,-20 -65,-125 0,-160Z" fill="' + c + '" stroke="' + INK + '" stroke-width="7"/>';
  g += '<path d="M-30,-120 C-50,-80 -54,-30 -50,10" stroke="#fff" stroke-width="10" opacity=".35" fill="none" stroke-linecap="round"/>';
  var ey = -34;
  [-1, 1].forEach(function (sd) {
    var x = sd * 26;
    if (e === 'open' || e === 'wide' || e === 'star' || e === 'up') {
      g += '<ellipse cx="' + x + '" cy="' + ey + '" rx="19" ry="' + (e === 'wide' ? 30 : 24) + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
      if (e === 'star') g += '<path d="M' + x + ',' + (ey - 16) + ' L' + (x + 5) + ',' + (ey - 5) + ' L' + (x + 16) + ',' + ey + ' L' + (x + 5) + ',' + (ey + 5) + ' L' + x + ',' + (ey + 16) + ' L' + (x - 5) + ',' + (ey + 5) + ' L' + (x - 16) + ',' + ey + ' L' + (x - 5) + ',' + (ey - 5) + 'Z" fill="#f6b40e" stroke="' + INK + '" stroke-width="2"/>';
      else g += '<circle cx="' + (x + (o.look || 0)) + '" cy="' + (ey + (e === 'up' ? -8 : 4)) + '" r="10" fill="' + INK + '"/><circle cx="' + (x + 4 + (o.look || 0)) + '" cy="' + (ey + (e === 'up' ? -12 : 0)) + '" r="3.5" fill="#fff"/>';
    }
    if (e === 'closed') g += '<path d="M' + (x - 15) + ',' + ey + ' q15,12 30,0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (e === 'happy') g += '<path d="M' + (x - 15) + ',' + (ey + 4) + ' q15,-16 30,0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (e === 'sad') g += '<ellipse cx="' + x + '" cy="' + ey + '" rx="17" ry="20" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="' + x + '" cy="' + (ey + 7) + '" r="9" fill="' + INK + '"/><path d="M' + (x - 16) + ',' + (ey - 30 + (sd < 0 ? 8 : 0)) + ' L' + (x + 16) + ',' + (ey - 30 + (sd < 0 ? 0 : 8)) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    if (e === 'frozen') g += '<path d="M' + (x - 12) + ',' + (ey - 12) + ' l24,24 M' + (x + 12) + ',' + (ey - 12) + ' l-24,24" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
  });
  if (e === 'cool') g += '<path d="M-52,' + (ey - 16) + ' H52 V' + (ey + 4) + ' Q52,' + (ey + 22) + ' 34,' + (ey + 22) + ' H12 Q4,' + (ey + 22) + ' 4,' + (ey + 4) + ' H-4 Q-4,' + (ey + 22) + ' -12,' + (ey + 22) + ' H-34 Q-52,' + (ey + 22) + ' -52,' + (ey + 4) + 'Z" fill="#1b1b1b"/><path d="M-40,' + (ey - 8) + ' l14,0" stroke="#fff" stroke-width="4" opacity=".6"/>';
  var my = 18;
  if (m === 'smile') g += '<path d="M-18,' + my + ' q18,16 36,0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (m === 'grin') g += '<path d="M-24,' + (my - 2) + ' q24,32 48,0Z" fill="#7a1f12" stroke="' + INK + '" stroke-width="4"/>';
  if (m === 'yawn' || m === 'o') g += '<ellipse cx="0" cy="' + (my + 8) + '" rx="' + (m === 'yawn' ? 16 : 10) + '" ry="' + (m === 'yawn' ? 22 : 12) + '" fill="#7a1f12" stroke="' + INK + '" stroke-width="4"/>';
  if (m === 'frown') g += '<path d="M-16,' + (my + 12) + ' q16,-14 32,0" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (m === 'wobble') g += '<path d="M-20,' + (my + 6) + ' l10,-7 l10,7 l10,-7 l10,7" stroke="' + INK + '" stroke-width="4" fill="none"/>';
  g += '<ellipse cx="-44" cy="2" rx="12" ry="7" fill="#ff8a6a" opacity=".5"/><ellipse cx="44" cy="2" rx="12" ry="7" fill="#ff8a6a" opacity=".5"/>';
  if (o.towel) g += '<path d="M-60,-128 Q0,-210 60,-128 Q0,-150 -60,-128Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
  return g + '</g>';
}
function samovar(cx, cy, s, o) {
  o = o || {};
  var w = 300 * s, h = 380 * s, id = 'sv' + (uid++), m = o.metal || '#c9a25a', md = o.dark || '#6b4f1e';
  var top = cy - h * 0.45, bot = cy + h * 0.5;
  var body = 'M' + (cx - w * 0.5) + ',' + top + ' C' + (cx - w * 0.74) + ',' + (cy - h * 0.1) + ' ' + (cx - w * 0.68) + ',' + (cy + h * 0.42) + ' ' + (cx - w * 0.36) + ',' + bot + ' L' + (cx + w * 0.36) + ',' + bot + ' C' + (cx + w * 0.68) + ',' + (cy + h * 0.42) + ' ' + (cx + w * 0.74) + ',' + (cy - h * 0.1) + ' ' + (cx + w * 0.5) + ',' + top + ' Z';
  var g = '';
  [-1, 1].forEach(function (sd) {
    g += '<path d="M' + (cx + sd * w * 0.56) + ',' + (top + h * 0.06) + ' C' + (cx + sd * w * 0.9) + ',' + (top) + ' ' + (cx + sd * w * 0.9) + ',' + (top + h * 0.3) + ' ' + (cx + sd * w * 0.64) + ',' + (top + h * 0.3) + '" stroke="' + INK + '" stroke-width="' + (10 * s) + '" fill="none" stroke-linecap="round"/>';
  });
  g += '<path d="M' + (cx - w * 0.3) + ',' + bot + ' L' + (cx - w * 0.16) + ',' + (bot + h * 0.12) + ' L' + (cx - w * 0.34) + ',' + (bot + h * 0.24) + ' L' + (cx + w * 0.34) + ',' + (bot + h * 0.24) + ' L' + (cx + w * 0.16) + ',' + (bot + h * 0.12) + ' L' + (cx + w * 0.3) + ',' + bot + ' Z" fill="' + m + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<rect x="' + (cx - w * 0.26) + '" y="' + (top - h * 0.1) + '" width="' + (w * 0.52) + '" height="' + (h * 0.11) + '" fill="' + m + '" stroke="' + INK + '" stroke-width="5"/>';
  g += '<path d="' + body + '" fill="' + m + '" stroke="' + INK + '" stroke-width="6"/>';
  if (o.refl) {
    g += '<defs><radialGradient id="vg' + id + '" cx="50%" cy="46%" r="58%"><stop offset=".5" stop-color="' + md + '" stop-opacity="0"/><stop offset="1" stop-color="' + md + '" stop-opacity=".9"/></radialGradient></defs>' +
      '<clipPath id="' + id + '"><path d="' + body + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + (cx - w) + '" y="' + top + '" width="' + (w * 2) + '" height="' + h + '" fill="' + (o.reflBg || '#3a2c20') + '"/>' + o.refl +
      (o.tint ? '<rect x="' + (cx - w) + '" y="' + top + '" width="' + (w * 2) + '" height="' + h + '" fill="' + o.tint + '" opacity="' + (o.tintOp || 0.35) + '"/>' : '') +
      '<rect x="' + (cx - w) + '" y="' + top + '" width="' + (w * 2) + '" height="' + h + '" fill="url(#vg' + id + ')"/></g>';
  }
  g += '<path d="M' + (cx - w * 0.44) + ',' + (top + h * 0.12) + ' C' + (cx - w * 0.6) + ',' + cy + ' ' + (cx - w * 0.52) + ',' + (cy + h * 0.3) + ' ' + (cx - w * 0.3) + ',' + (bot - h * 0.06) + '" stroke="#fff" stroke-width="' + (14 * s) + '" opacity=".3" fill="none" stroke-linecap="round"/>';
  g += '<path d="M' + (cx + w * 0.62) + ',' + (cy + h * 0.22) + ' h' + (w * 0.22) + ' v' + (h * 0.09) + '" stroke="' + INK + '" stroke-width="' + (13 * s) + '" fill="none" stroke-linecap="round"/><path d="M' + (cx + w * 0.62) + ',' + (cy + h * 0.22) + ' h' + (w * 0.22) + ' v' + (h * 0.09) + '" stroke="' + m + '" stroke-width="' + (7 * s) + '" fill="none" stroke-linecap="round"/><circle cx="' + (cx + w * 0.76) + '" cy="' + (cy + h * 0.16) + '" r="' + (w * 0.045) + '" fill="' + m + '" stroke="' + INK + '" stroke-width="4"/>';
  if (o.pour) g += '<path d="M' + (cx + w * 0.84) + ',' + (cy + h * 0.32) + ' L' + (cx + w * 0.84) + ',' + (cy + h * 0.5) + '" stroke="#b5482a" stroke-width="' + (6 * s) + '" stroke-linecap="round"/>';
  g += teapot(cx, top - h * 0.27, s * 0.95, { fill: o.pot || '#f4efe6', dc: o.potDeco || '#2b5fa8' });
  if (o.steam) g += steam(cx, top - h * 0.48, h * 0.42, { o: o.steamOp || 0.55, c: '#fff' });
  return g;
}
function mapBase(o) {
  o = o || {};
  var sea = '#c6d2ca', land = '#e6d7b3', iran = o.iran || '#efd9a6', g = '';
  g += '<rect width="1080" height="1920" fill="' + land + '"/>';
  g += '<path d="M135,710 L189,731 L225,773 L300,812 L369,800 L405,839 L525,854 L600,851 L675,848 L690,866 L750,935 L858,980 L864,1040 L894,1145 L930,1250 L969,1313 L1005,1370 L1040,1352 L1080,1330 L1080,1920 L0,1920 L0,1229 L240,1130 L390,1046 L465,935 L360,830 L300,850 L228,862 L216,825 L180,835 L150,760 L120,725 Z" fill="' + sea + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
  g += '<path d="M0,430 L120,455 L147,470 L150,490 L195,500 L240,505 L300,505 L360,470 L495,500 L510,560 L510,680 L570,725 L525,830 L525,854 L405,839 L369,800 L300,812 L225,773 L189,731 L135,710 L111,680 L60,620 L45,575 L0,500 Z" fill="' + iran + '" stroke="' + INK + '" stroke-width="4" stroke-dasharray="14 8"/>';
  g += '<path d="M80,240 L240,230 L275,330 L260,410 L300,440 L300,505 L240,505 L195,500 L150,490 L147,455 L175,398 L140,330 L90,300 Z" fill="' + sea + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
  for (var y = 1440; y < 1900; y += 56) g += '<path d="M' + (y % 112 ? 40 : 0) + ',' + y + ' h70 m90,0 h70 m90,0 h70 m90,0 h70 m90,0 h70 m90,0 h70" stroke="' + INK + '" stroke-width="3" opacity=".22"/>';
  if (o.labels !== false) {
    var A = 'Amiri, Vazirmatn, serif';
    g += T(300, 650, 64, 'ایران', { ff: A, w: 700, f: '#4a3420', st: false }) + T(850, 780, 64, 'هند', { ff: A, w: 700, f: '#4a3420', st: false }) +
      T(205, 380, 30, 'دریای خزر', { ff: A, w: 700, f: '#4a3420', st: false }) + T(270, 790, 26, 'خلیج فارس', { ff: A, w: 700, f: '#4a3420', st: false, rot: 26 }) +
      T(640, 1130, 40, 'دریای عرب', { ff: A, w: 700, f: '#4a3420', st: false });
  }
  return g;
}
function crate(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-34" y="-28" width="68" height="56" fill="#b98a4e" stroke="' + INK + '" stroke-width="5"/><path d="M-34,-28 L34,28 M34,-28 L-34,28" stroke="' + INK + '" stroke-width="4"/></g>'; }
function lock(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-90,0 V-80 A90,90 0 0 1 90,-80 V0" stroke="' + INK + '" stroke-width="44" fill="none"/><path d="M-90,0 V-80 A90,90 0 0 1 90,-80 V0" stroke="#9a9a9a" stroke-width="28" fill="none"/>' +
    '<rect x="-150" y="-10" width="300" height="250" rx="26" fill="#c79a3a" stroke="' + INK + '" stroke-width="8"/><circle cx="0" cy="90" r="28" fill="' + INK + '"/><path d="M-12,100 L12,100 L18,170 L-18,170Z" fill="' + INK + '"/></g>';
}
function suitcase(x, y, w, h, open) {
  var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#8a5a36" stroke="' + INK + '" stroke-width="6"/>';
  if (open) {
    g += '<path d="M' + x + ',' + y + ' L' + (x + w * 0.08) + ',' + (y - h * 0.8) + ' L' + (x + w * 0.92) + ',' + (y - h * 0.8) + ' L' + (x + w) + ',' + y + '" fill="#a36d42" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    for (var i = 0; i < 6; i++) {
      var px = x + w * (0.12 + i * 0.15), py = y + 10;
      g += '<path d="M' + px + ',' + py + ' L' + px + ',' + (py - 90) + '" stroke="#5a3a1a" stroke-width="7"/><ellipse cx="' + (px - 22) + '" cy="' + (py - 80) + '" rx="26" ry="12" fill="#5e8f46" stroke="' + INK + '" stroke-width="4" transform="rotate(-30 ' + (px - 22) + ' ' + (py - 80) + ')"/><ellipse cx="' + (px + 22) + '" cy="' + (py - 60) + '" rx="26" ry="12" fill="#7dbb4a" stroke="' + INK + '" stroke-width="4" transform="rotate(30 ' + (px + 22) + ' ' + (py - 60) + ')"/>';
    }
  }
  g += '<rect x="' + (x + w / 2 - 50) + '" y="' + (y + h * 0.42) + '" width="100" height="26" rx="8" fill="#d9b45e" stroke="' + INK + '" stroke-width="4"/>';
  return g;
}
function ship(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-110,0 L110,0 L80,50 L-80,50Z" fill="#6b4a2e" stroke="' + INK + '" stroke-width="6"/><rect x="-20" y="-110" width="40" height="110" fill="#3b3b3b" stroke="' + INK + '" stroke-width="5"/><path d="M10,-130 c20,-30 60,-30 80,-60" stroke="#777" stroke-width="16" fill="none" stroke-linecap="round" opacity=".6"/></g>';
}
function building(x, y, w, h) {
  var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#e9e1cf" stroke="' + INK + '" stroke-width="6"/>';
  g += '<path d="M' + (x - 30) + ',' + y + ' L' + (x + w / 2) + ',' + (y - h * 0.45) + ' L' + (x + w + 30) + ',' + y + ' Z" fill="#8a3b2a" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
  g += '<path d="M' + (x + w / 2 - 60) + ',' + (y + h) + ' V' + (y + h * 0.45) + ' A60,60 0 0 1 ' + (x + w / 2 + 60) + ',' + (y + h * 0.45) + ' V' + (y + h) + '" fill="#5a3a1a" stroke="' + INK + '" stroke-width="5"/>';
  [x + w * 0.16, x + w * 0.74].forEach(function (wx) { g += '<rect x="' + wx + '" y="' + (y + h * 0.3) + '" width="' + (w * 0.12) + '" height="' + (h * 0.3) + '" fill="#5a3a1a" stroke="' + INK + '" stroke-width="4"/>'; });
  return g;
}
function truck(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-200" y="-150" width="280" height="150" fill="#e9e1cf" stroke="' + INK + '" stroke-width="6"/>' + T(-60, -60, 40, 'چای', { f: INK, st: false }) +
    '<path d="M80,-110 H160 L200,-50 V0 H80Z" fill="#d8573a" stroke="' + INK + '" stroke-width="6"/><rect x="110" y="-96" width="50" height="40" fill="#bfe0f5" stroke="' + INK + '" stroke-width="4"/>' +
    [-130, 20, 150].map(function (wx) { return '<circle cx="' + wx + '" cy="10" r="34" fill="#333" stroke="' + INK + '" stroke-width="5"/><circle cx="' + wx + '" cy="10" r="10" fill="#bbb"/>'; }).join('') + '</g>';
}
function teaBox(x, y, w, h, label) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#3f6b35" stroke="' + INK + '" stroke-width="6"/><rect x="' + (x + w * 0.1) + '" y="' + (y + h * 0.3) + '" width="' + (w * 0.8) + '" height="' + (h * 0.4) + '" fill="#efe3c2" stroke="' + INK + '" stroke-width="4"/>' +
    T(x + w / 2, y + h * 0.56, Math.min(w * 0.12, 60), label, { f: INK, st: false });
}
function sofa(x, y, w, h, c) {
  return '<rect x="' + x + '" y="' + (y - h * 0.5) + '" width="' + w + '" height="' + (h * 0.7) + '" rx="40" fill="' + c + '" stroke="' + INK + '" stroke-width="6"/><rect x="' + (x - 30) + '" y="' + (y) + '" width="' + (w + 60) + '" height="' + (h * 0.55) + '" rx="34" fill="' + c + '" stroke="' + INK + '" stroke-width="6"/>';
}
function pomegranate(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="60" fill="#b3262e" stroke="' + INK + '" stroke-width="5"/><path d="M-20,-56 L-14,-80 L-4,-62 L6,-82 L12,-62 L24,-78 L22,-54Z" fill="#8a1c22" stroke="' + INK + '" stroke-width="4"/><path d="M-30,-20 q-10,24 6,44" stroke="#fff" stroke-width="8" opacity=".35" fill="none" stroke-linecap="round"/></g>';
}
function melon(x, y, s) {
  var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-110,0 A110,110 0 0 0 110,0 Z" fill="#2f7d3a" stroke="' + INK + '" stroke-width="5"/><path d="M-94,0 A94,94 0 0 0 94,0 Z" fill="#e8473f"/>';
  [[-40, 30], [0, 50], [40, 30], [-10, 20], [24, 64]].forEach(function (p) { g += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="9" fill="' + INK + '"/>'; });
  return g + '</g>';
}
function book(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0,0 C-40,-20 -100,-20 -130,0 V90 C-100,70 -40,70 0,90 Z" fill="#f3ead6" stroke="' + INK + '" stroke-width="5"/><path d="M0,0 C40,-20 100,-20 130,0 V90 C100,70 40,70 0,90 Z" fill="#f3ead6" stroke="' + INK + '" stroke-width="5"/>' +
    [20, 40, 60].map(function (yy) { return '<path d="M-110,' + yy + ' C-80,' + (yy - 12) + ' -40,' + (yy - 12) + ' -16,' + yy + ' M16,' + yy + ' C40,' + (yy - 12) + ' 80,' + (yy - 12) + ' 110,' + yy + '" stroke="' + INK + '" stroke-width="3" opacity=".5" fill="none"/>'; }).join('') + '</g>';
}
function candle(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="-130" rx="40" ry="60" fill="#ffc56b" opacity=".35"/><path d="M0,-150 C14,-128 12,-110 0,-104 C-12,-110 -14,-128 0,-150Z" fill="#ffb238" stroke="' + INK + '" stroke-width="4"/><rect x="-26" y="-100" width="52" height="100" fill="#f4efe6" stroke="' + INK + '" stroke-width="5"/></g>';
}
function tray(x, y, w, n, o) {
  o = o || {};
  var g = '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (w / 2) + '" ry="' + (w * 0.12) + '" fill="' + (o.c || '#c9a25a') + '" stroke="' + INK + '" stroke-width="5"/>';
  for (var i = 0; i < n; i++) {
    var ex = x - w * 0.36 + i * (w * 0.72 / Math.max(1, n - 1));
    if (o.missing === i) g += '<ellipse cx="' + ex + '" cy="' + (y - 4) + '" rx="' + (w * 0.06) + '" ry="' + (w * 0.022) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="8 6"/>';
    else g += estekan(ex, y - 4, w * 0.2, o.tea || '#8a2b16', { saucer: false, level: 0.8 });
  }
  return g;
}
function door(x, y, w, h, open) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#2b2b2b" stroke="' + INK + '" stroke-width="6"/>' +
    (open ? '<path d="M' + x + ',' + y + ' L' + (x - w * 0.35) + ',' + (y + 40) + ' L' + (x - w * 0.35) + ',' + (y + h - 40) + ' L' + x + ',' + (y + h) + 'Z" fill="#8a5a36" stroke="' + INK + '" stroke-width="6"/>' : '');
}
function confetti(seed, n, y0, y1) {
  var g = '', cs = ['#e2453a', '#f6b40e', '#3d8bd9', '#4caf50', '#e86aa6'];
  for (var i = 0; i < n; i++) {
    seed = (seed * 9301 + 49297) % 233280; var rx = seed / 233280;
    seed = (seed * 9301 + 49297) % 233280; var ry = seed / 233280;
    var x = 60 + rx * 960, y = y0 + ry * (y1 - y0);
    g += '<rect x="' + x + '" y="' + y + '" width="26" height="14" fill="' + cs[i % 5] + '" transform="rotate(' + (i * 37 % 180) + ' ' + x + ' ' + y + ')"/>';
  }
  return g;
}
function NJ(x, y, w, expr) {
  if (!window.narenjiSVG) return '';
  var n = uid++;
  return window.narenjiSVG(expr || 'happy', {})
    .replace(/id="([^"]+)"/g, function (m, a) { return 'id="' + a + '_' + n + '"'; })
    .replace(/url\(#([^)]+)\)/g, function (m, a) { return 'url(#' + a + '_' + n + ')'; })
    .replace('<svg ', '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + (w * 1.1) + '" ');
}
function wood(y, c) {
  c = c || '#7a4e2e';
  var g = '<rect x="0" y="' + y + '" width="1080" height="' + (1920 - y) + '" fill="' + c + '"/><path d="M0,' + y + ' H1080" stroke="' + INK + '" stroke-width="6"/>';
  for (var k = 1; k < 8; k++) g += '<path d="M0,' + (y + k * 90) + ' C300,' + (y + k * 90 - 20) + ' 700,' + (y + k * 90 + 20) + ' 1080,' + (y + k * 90 - 10) + '" stroke="#000" stroke-width="3" opacity=".18" fill="none"/>';
  return g;
}
