#!/bin/bash
# YTD4Ableton installer for macOS. Double-click this file (or run it in Terminal).
# Copies the device into your Ableton User Library and installs yt-dlp + ffmpeg with Homebrew.

cd "$(dirname "$0")" || exit 1
SRC="$PWD/device"
LIB="$HOME/Music/Ableton/User Library"

echo "== YTD4Ableton installer =="

if [ ! -d "$SRC" ]; then
  echo "Can't find the 'device' folder next to this script. Unzip the whole download first."
  read -n 1 -s -r -p "Press any key to close."; exit 1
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

if command -v brew >/dev/null 2>&1; then
  for tool in yt-dlp ffmpeg; do
    if brew list "$tool" >/dev/null 2>&1; then echo "$tool: already installed"; else
      echo "Installing $tool (this can take a few minutes)..."; brew install "$tool"
    fi
  done
else
  echo
  echo "Homebrew isn't installed, so yt-dlp and ffmpeg were not installed."
  echo "Install Homebrew from https://brew.sh, then run this again."
fi

echo
echo "Done. In Ableton: Audio Effects > Max Audio Effect > YTD4Ableton (restart Live or refresh the browser)."
echo "Put it on an audio track."
read -n 1 -s -r -p "Press any key to close."
