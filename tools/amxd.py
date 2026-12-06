#!/usr/bin/env python3
"""Unpack / pack a Max for Live .amxd so the patcher can be read and edited as JSON.

  python3 tools/amxd.py unpack "device/Youtube Downloader for Ableton.amxd" patcher.json
  python3 tools/amxd.py pack patcher.json "device/Youtube Downloader for Ableton.amxd"

Format: 'ampf' header, device type ('aaaa' = audio effect), 'meta' block, then 'ptch' + length + patcher JSON.
"""
import json, struct, sys

def unpack(src, dst):
    raw = open(src, "rb").read()
    i = raw.index(b"ptch") + 8
    d = json.loads(raw[i:].rstrip(b"\x00\n").decode("utf-8"))
    open(dst, "w", encoding="utf-8").write(json.dumps(d, indent=1, ensure_ascii=False))

def pack(src, dst, kind=b"aaaa"):
    d = json.load(open(src, encoding="utf-8"))
    pl = json.dumps(d, indent=1, ensure_ascii=False).encode("utf-8") + b"\n\x00"
    head = b"ampf" + struct.pack("<I", 4) + kind + b"meta" + struct.pack("<I", 4) + b"\0\0\0\0" \
           + b"ptch" + struct.pack("<I", len(pl))
    open(dst, "wb").write(head + pl)

if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("unpack", "pack"):
        sys.exit(__doc__)
    (unpack if sys.argv[1] == "unpack" else pack)(sys.argv[2], sys.argv[3])
