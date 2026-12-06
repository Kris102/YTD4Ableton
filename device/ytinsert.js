// ytinsert.js - places a downloaded audio file on this track's arrangement at the playhead.
outlets = 1;
function say(m) { outlet(0, "set", m); }
function insert() {
  var p = Array.prototype.slice.call(arguments).join(" ");
  var name = p.split("/").pop();
  try {
    var track = new LiveAPI("this_device canonical_parent");
    var song = new LiveAPI("live_set");
    var pos = song.get("current_song_time")[0];
    var before = track.get("arrangement_clips").length;
    track.call("create_audio_clip", p, pos);
    var after = track.get("arrangement_clips").length;
    if (after > before) say("On timeline: " + name);
    else say("Saved, but Live refused to place it. Needs an audio track + Live 12.2+");
  } catch (e) {
    say("Insert failed: " + e);
  }
}
