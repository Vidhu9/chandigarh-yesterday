#!/usr/bin/env bash
# fetch_zenodo_53b.sh — download Survey of India one-inch sheets from
# Zenodo record 8395738 (John Brown, "53 Block — 63k or 50k scale Survey of
# India Maps", v8, CC BY 4.0; earlier version 6954844) into scans/,
# and write the CC BY credit line (authors from the record) for the panel.
#
#   ./tools/fetch_zenodo_53b.sh            # 53 B/9, 10 (1914), 13 (1915), 14 (1914)
#   ./tools/fetch_zenodo_53b.sh 13 14      # just the eastern pair
# 53 B/9-10 cover west of 76°45'E (Dadu Majra, Maloya, Palsora, Badheri...).
# Only sheets 60+ years old (Indian copyright on government works runs 60 years
# from the year after publication). Needs curl + python3.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
REC=8395738
SHEETS=("${@:-9 10 13 14}"); read -r -a SHEETS <<<"${SHEETS[*]}"
mkdir -p scans tools/credits
META="$(mktemp)"; trap 'rm -f "$META"' EXIT
curl -fsSL "https://zenodo.org/api/records/${REC}" -o "$META"

python3 -I - "$META" "${SHEETS[@]}" > scans/.zenodo-plan <<'PY'
import json, re, sys
rec = json.load(open(sys.argv[1])); want = sys.argv[2:]
names = {"13": "soi-53b13-1915", "14": "soi-53b14-1914", "9": "soi-53b09", "10": "soi-53b10"}
# Zenodo names look like "53 B]13 Ambala District (1915).jpg"
files = rec.get("files", [])
for s in want:
    pat = re.compile(rf"53\s*[-_ ]?\s*b\s*[-_ /\]]?\s*0?{s}(?!\d)", re.I)
    hits = [f for f in files if pat.search(f["key"]) and not f["key"].lower().endswith((".txt", ".json", ".xml"))]
    if not hits:
        print(f"# no file matched sheet 53B/{s}; keys with 53B:", file=sys.stderr)
        for f in files:
            if re.search(r"53\s*[-_ ]?b", f["key"], re.I): print("#   " + f["key"], file=sys.stderr)
        continue
    # several editions may match: prefer the oldest year in the name
    def year(f):
        m = re.findall(r"(1[89]\d\d)", f["key"]); return int(m[0]) if m else 9999
    # oldest edition first; among equals prefer the "Ambala District" printing
    f = sorted(hits, key=lambda f: (year(f), "ambala" not in f["key"].lower()))[0]
    import datetime
    if year(f) + 61 > datetime.date.today().year:
        print(f"# 53B/{s}: only editions under 60 years old ({f['key']}) — link-out only, skipping", file=sys.stderr); continue
    ext = f["key"].rsplit(".", 1)[-1].lower()
    print(f"{f['links']['self']}\tscans/{names.get(s, 'soi-53b' + s.zfill(2))}.{ext}\t{f['key']}")
md = rec["metadata"]
authors = ", ".join(c.get("name", "") for c in md.get("creators", []))
lic = (md.get("license") or {}).get("id", "cc-by-4.0").upper()
open("tools/credits/soi-1915.txt", "w").write(
    f'Survey of India one-inch sheets 53 B/9, 10, 13 and 14, surveyed 1913–14 and first published 1914–15 (the copies used include later reprints), shared by {authors} on '
    f'<a href="https://zenodo.org/records/{rec["id"]}" target="_blank" rel="noopener">Zenodo {rec["id"]}</a>, {lic}.\n')
PY
while IFS=$'\t' read -r url out key; do
  [[ -z "$url" || "$url" == \#* ]] && continue
  echo "==> $key -> $out"
  curl -fL --retry 3 -o "$out" "$url"
done < scans/.zenodo-plan
rm -f scans/.zenodo-plan
echo "==> credit: $(cat tools/credits/soi-1915.txt)"
ls -lh scans/
