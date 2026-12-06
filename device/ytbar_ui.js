// ytbar_ui.js - jsui progress bar: 32 segments, grey when idle, blue while downloading, green when done.
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
inlets = 1;
outlets = 0;

var SEGS = 32;
var value = 0;

function progress(v) {
  value = Math.max(0, Math.min(100, Number(v) || 0));
  mgraphics.redraw();
}

function paint() {
  var w = box.rect[2] - box.rect[0];
  var h = box.rect[3] - box.rect[1];
  var gap = 2;
  var sw = (w - gap * (SEGS - 1)) / SEGS;
  var filled = Math.round(value / 100 * SEGS);
  var col = value >= 100 ? [0.25, 0.85, 0.45] : [0.25, 0.6, 1.0];
  for (var i = 0; i < SEGS; i++) {
    if (i < filled) mgraphics.set_source_rgba(col[0], col[1], col[2], 1);
    else mgraphics.set_source_rgba(0.30, 0.31, 0.35, 0.9);
    mgraphics.rectangle(i * (sw + gap), 0, sw, h);
    mgraphics.fill();
  }
}
