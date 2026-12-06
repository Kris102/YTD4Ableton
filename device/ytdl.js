// ytdl.js - Node for Max script for the "YTD4Ableton" Max for Live device.
const Max = require('max-api');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const IS_WIN = process.platform === 'win32';
const IS_MAC = process.platform === 'darwin';
// Ableton's default User Library: ~/Music/Ableton on macOS, ~/Documents/Ableton on Windows.
const outDir = path.join(os.homedir(), IS_WIN ? 'Documents' : 'Music', 'Ableton', 'User Library', 'Samples', 'YT Downloads');
// Ableton launches with a bare PATH, so add the usual install locations.
const binDirs = IS_WIN ? [] : ['/opt/homebrew/bin', '/usr/local/bin', '/usr/bin', '/bin'];
const env = Object.assign({}, process.env, { PATH: binDirs.concat((process.env.PATH || '').split(path.delimiter)).filter(Boolean).join(path.delimiter) });
const INSTALL_HINT = IS_WIN ? 'winget install yt-dlp ffmpeg' : 'brew install yt-dlp ffmpeg';
let lastFile = null;
let busy = false;
let updated = false;

function findBin(name) {
  const exts = IS_WIN ? ['.exe', ''] : [''];
  const dirs = [__dirname].concat(env.PATH.split(path.delimiter));
  for (const d of dirs) {
    for (const e of exts) {
      const p = path.join(d, name + e);
      try { if (fs.statSync(p).isFile()) return p; } catch (_) {}
    }
  }
  return null;
}
function status(msg) { Max.outlet('set', msg); }

let startT = '', endT = '';
const TIME_RE = /^(\d+:){0,2}\d+(\.\d+)?$/;
function clean(parts) { return parts.filter((x) => String(x) !== 'text').join('').trim(); }
function sectionArgs() {
  if (!startT && !endT) return [];
  return ['--download-sections', '*' + (startT || '0') + '-' + (endT || 'inf'), '--force-keyframes-at-cuts'];
}
Max.addHandler('tstart', (...p) => { startT = clean(p); });
Max.addHandler('tend', (...p) => { endT = clean(p); });
let btnTimer = null;
let child = null;
let cancelled = false;
function killChild() {
  const c = child;
  if (!c) return;
  try {
    if (IS_WIN) spawn('taskkill', ['/pid', String(c.pid), '/T', '/F']);
    else process.kill(-c.pid, 'SIGTERM');          // whole process group: yt-dlp and anything it started (ffmpeg)
  } catch (_) { try { c.kill('SIGTERM'); } catch (__) {} }
  setTimeout(() => { try { if (!IS_WIN) process.kill(-c.pid, 'SIGKILL'); } catch (_) {} }, 1500);
  // if the 'close' event never arrives, still reset the UI
  setTimeout(() => { if (cancelled && busy && child === c) finishCancel(); }, 3000);
}
function finishCancel() {
  busy = false; cancelled = false; child = null;
  Max.outlet('progress', 0);
  btn('Download', 0);
  status('Cancelled');
}
function btn(label, resetAfter) {
  Max.outlet('btn', label);
  if (btnTimer) clearTimeout(btnTimer);
  if (resetAfter) btnTimer = setTimeout(() => Max.outlet('btn', 'Download'), resetAfter);
}

function runDownload(ytdlp, url) {
  const hasFfmpeg = !!findBin('ffmpeg');
  const fmt = hasFfmpeg ? ['-x', '--audio-format', 'wav'] : ['-f', 'bestaudio[ext=m4a]/bestaudio'];
  const sec = sectionArgs();
  const args = [...fmt, ...sec, '--no-playlist', '--newline', '--progress',
    '-o', path.join(outDir, '%(title).120B.%(ext)s'),
    '--print', 'after_move:filepath', url];
  const p = spawn(ytdlp, args, { env, detached: !IS_WIN });
  child = p;
  let err = '';
  p.stdout.on('data', (d) => {
    for (const line of d.toString().split('\n')) {
      const l = line.trim();
      if (!l) continue;
      if (/^(\/|[A-Za-z]:[\\/])/.test(l)) lastFile = l;
      else if (l.startsWith('[download]') && l.includes('%')) {
        const pm = l.match(/(\d+(?:\.\d+)?)%/);
        if (pm) { const n = Math.min(99, Math.round(parseFloat(pm[1]))); Max.outlet('progress', n); status('Downloading...'); }
      }
      else if (l.startsWith('[ExtractAudio]')) { Max.outlet('progress', 99); status('Converting to WAV...'); }
    }
  });
  p.stderr.on('data', (d) => { err += d.toString(); });
  p.on('error', (e) => { busy = false; child = null; btn('Download', 0); status('Failed: ' + e.message); });
  p.on('close', (code, signal) => {
    if (cancelled) return finishCancel();
    busy = false; child = null;
    if (code === 0 && lastFile) { Max.outlet('progress', 100); btn('Success', 4000); status('Done: ' + path.basename(lastFile).slice(0, 40)); Max.outlet('insert', lastFile); }
    else { Max.outlet('progress', 0); btn('Failed', 4000); status('Error: ' + (err.trim().split('\n').pop() || ('code ' + code + ' signal ' + signal)).slice(0, 80)); }
  });
}

// The link box only remembers the link. Nothing starts until the Download button sends 'go'.
let linkT = '';
Max.addHandler('link', (...p) => { linkT = p.filter((x) => String(x) !== 'text').join(' ').trim(); });

function handleGo() {
  const m = linkT.match(/https?:\/\/[^\s,;]+/);
  if (busy) {            // the Download button doubles as Cancel while a download runs
    cancelled = true;
    status('Cancelling...');
    btn('Cancelling...', 0);
    killChild();
    return;
  }
  if (!m) return status('Paste a full https:// link first');
  if ((startT && !TIME_RE.test(startT)) || (endT && !TIME_RE.test(endT))) return status('Start/end must look like 1:05 or 65');
  const ytdlp = findBin('yt-dlp');
  if (!ytdlp) return status('yt-dlp not found. Run: ' + INSTALL_HINT);
  fs.mkdirSync(outDir, { recursive: true });
  busy = true;
  Max.outlet('progress', 0);
  status('Download started...');
  btn('Cancel', 0);
  if (updated || !ytdlp.startsWith(__dirname)) return runDownload(ytdlp, m[0]);
  status('Updating yt-dlp...');
  const u = spawn(ytdlp, ['-U'], { env, detached: !IS_WIN });
  child = u;
  const go = () => { if (cancelled) return finishCancel(); updated = true; status('Starting...'); runDownload(ytdlp, m[0]); };
  u.on('error', (e) => { busy = false; child = null; btn('Download', 0); status('Cannot run yt-dlp: ' + e.message); });
  u.on('close', go);
}
Max.addHandler('download', (...p) => { try { linkT = p.filter((x) => String(x) !== 'text').join(' ').trim(); handleGo(); } catch (e) { busy = false; status('Error: ' + e.message); } });
process.on('uncaughtException', (e) => { busy = false; try { status('Error: ' + e.message); } catch (_) {} });
process.on('unhandledRejection', (e) => { busy = false; try { status('Error: ' + (e && e.message || e)); } catch (_) {} });

status('Ready - paste a link, click Download');
