#!/bin/bash
# YTD4Ableton installer for macOS. Double-click this file (or run it in Terminal).
# Copies the device into your Ableton User Library, downloads yt-dlp, and installs ffmpeg with Homebrew if available.

HERE="$(cd "$(dirname "$0")" 2>/dev/null && pwd)"
LIB="$HOME/Music/Ableton/User Library"

echo "== YTD4Ableton installer =="

if [ -d "$HERE/device" ]; then
  SRC="$HERE/device"
else
  # Run straight from the one-line command (no download needed first): fetch the files ourselves.
  echo "Downloading YTD4Ableton..."
  TMP="$(mktemp -d)"
  if ! curl -fsSL "https://github.com/Kris102/YTD4Ableton/archive/refs/heads/main.zip" -o "$TMP/y.zip" || ! unzip -q "$TMP/y.zip" -d "$TMP"; then
    echo "Couldn't download the files. Check your internet connection and try again."
    read -n 1 -s -r -p "Press any key to close."; exit 1
  fi
  SRC="$TMP/YTD4Ableton-main/device"
  [ -d "$SRC" ] || { echo "Download looked wrong (no device folder)."; read -n 1 -s -r -p "Press any key to close."; exit 1; }
fi

if [ ! -d "$LIB" ]; then
  echo "Couldn't find your Ableton User Library at: $LIB"
  echo "Drag your 'User Library' folder into this window, then press Enter:"
  read -r LIB
  LIB="${LIB//\\/}"; LIB="${LIB%/}"; LIB="${LIB#\'}"; LIB="${LIB%\'}"
  if [ ! -d "$LIB" ]; then echo "That folder doesn't exist."; read -n 1 -s -r -p "Press any key to close."; exit 1; fi
fi

DEST="$LIB/Presets/Audio Effects/Max Audio Effect"
mkdir -p "$DEST" || { echo "Couldn't create $DEST"; read -n 1 -s -r -p "Press any key to close."; exit 1; }
cp -f "$SRC"/* "$DEST"/ || { echo "Copy failed."; read -n 1 -s -r -p "Press any key to close."; exit 1; }
xattr -dr com.apple.quarantine "$DEST" 2>/dev/null
echo "Installed to: $DEST"

# Homebrew lives in a different place on Apple Silicon and Intel Macs.
for b in /opt/homebrew/bin/brew /usr/local/bin/brew; do [ -x "$b" ] && eval "$("$b" shellenv)" && break; done
HAVE_BREW=0; command -v brew >/dev/null 2>&1 && HAVE_BREW=1

# --- yt-dlp: download the standalone build next to the device (works on older macOS too,
# where "brew install yt-dlp" tries to compile deno from source and fails).
echo
if [ -x "$DEST/yt-dlp" ] && "$DEST/yt-dlp" --version >/dev/null 2>&1; then
  echo "yt-dlp: already installed ($("$DEST/yt-dlp" --version))"
else
  echo "Downloading yt-dlp..."
  rm -f "$DEST/yt-dlp"
  if curl -fL --progress-bar -o "$DEST/yt-dlp" "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_macos" \
     && chmod +x "$DEST/yt-dlp" && xattr -d com.apple.quarantine "$DEST/yt-dlp" 2>/dev/null; "$DEST/yt-dlp" --version >/dev/null 2>&1; then
    echo "yt-dlp: ready ($("$DEST/yt-dlp" --version))"
  else
    rm -f "$DEST/yt-dlp"
    echo "The standalone yt-dlp can't run on this Mac. Trying Homebrew instead..."
    if [ "$HAVE_BREW" = 1 ]; then
      brew install --force-bottle yt-dlp || echo "Homebrew couldn't install yt-dlp either. See the README troubleshooting section."
    else
      echo "Homebrew isn't installed (https://brew.sh). See the README troubleshooting section."
    fi
  fi
fi

# --- ffmpeg: needed for WAV output. Optional: without it you still get m4a downloads.
echo
if command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg: already installed"
elif [ "$HAVE_BREW" = 1 ]; then
  echo "Installing ffmpeg (this can take a few minutes)..."
  brew install --force-bottle ffmpeg || echo "Couldn't install ffmpeg here. Downloads still work as m4a; WAV output needs ffmpeg."
else
  echo "ffmpeg not installed (needs Homebrew: https://brew.sh). Downloads still work as m4a; WAV output needs ffmpeg."
fi

echo
echo "Done. In Ableton: Audio Effects > Max Audio Effect > YTD4Ableton (restart Live or refresh the browser)."
echo "Put it on an audio track."
read -n 1 -s -r -p "Press any key to close."
