// ytpct_ui.js - jsui percentage readout (white text, no background).
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
inlets = 1;
outlets = 0;

var value = 0;

function progress(v) {
  value = Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
  mgraphics.redraw();
}

function paint() {
  var h = box.rect[3] - box.rect[1];
  mgraphics.select_font_face("Arial Bold");
  mgraphics.set_font_size(24);
  mgraphics.set_source_rgba(0.96, 0.96, 0.97, 1);
  mgraphics.move_to(2, h * 0.5 + 9);
  mgraphics.show_text(value + "%");
}
