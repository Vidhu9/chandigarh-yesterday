#!/usr/bin/env bash
# selftest.sh — checks the GDAL pipeline end to end on a synthetic "scan"
# (a 2000x2000 grid image standing in for sheet 53 B/14), without real scans.
# Writes nothing into tiles/ unless you pass KEEP=1 (then: tiles/selftest).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
python3 -I - "$T/scan.ppm" <<'PY'
import sys
W = H = 2000
rows = []
for y in range(H):
    row = bytearray()
    for x in range(W):
        if x % 250 < 4 or y % 250 < 4: row += b"\xa0\x3b\x2a"      # graticule lines
        elif (x // 125 + y // 125) % 2: row += b"\xe8\xdf\xc8"
        else: row += b"\xd4\xc8\xa8"
    rows.append(bytes(row))
open(sys.argv[1], "wb").write(b"P6 %d %d 255\n" % (W, H) + b"".join(rows))
PY
gdal_translate -q -of PNG "$T/scan.ppm" "$T/scan.png"
cat > "$T/gcp.txt" <<'G'
# synthetic 53 B/14: 76.75–77E, 30.5–30.75N
0     0     76.75  30.75
2000  0     77.00  30.75
2000  2000  77.00  30.50
0     2000  76.75  30.50
1000  1000  76.875 30.625
1000  0     76.875 30.75
0     1000  76.75  30.625
G
OUT_ROOT="$T/tiles"; [[ "${KEEP:-}" == 1 ]] && OUT_ROOT=tiles
CLIP_TE="76.65 30.62 76.95 30.82" TILES_DIR="$OUT_ROOT" PROCESSES=2 ./tools/merge_and_tile.sh selftest 10-13 "$T/scan.png" "$T/gcp.txt"
python3 -I - "$OUT_ROOT/selftest/meta.json" <<'PY'
import json, sys
m = json.load(open(sys.argv[1]))
w, s, e, n = m["bounds"]
# the scan covers 76.75–77E but the clip box stops at 76.95E and 30.62N on the south
assert abs(w - 76.75) < 0.01 and abs(e - 76.95) < 0.01, m
assert abs(s - 30.62) < 0.01 and abs(n - 30.75) < 0.01, m
assert m["format"] == "webp" and m["minzoom"] == 10 and m["maxzoom"] == 13
print("selftest OK:", m["bounds"])
PY
