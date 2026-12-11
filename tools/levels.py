#!/usr/bin/env python3
# levels.py <scan> — print, per band, the ink level (1st percentile) and the
# paper colour (median of the brighter half of the map face), "ink paper;...".
# merge_and_tile.sh maps ink -> one dark ink and paper -> one paper colour,
# so sheets printed decades apart, yellowed or grey, end up the same tone.
import sys, numpy as np
from osgeo import gdal
gdal.UseExceptions()
a = gdal.Open(sys.argv[1]).ReadAsArray().astype(np.float32)
H, W = a.shape[1:]
core = a[:3, int(H*.12):int(H*.85), int(W*.08):int(W*.92)]   # skip the margins
lum = core.mean(0)
bright = lum > np.percentile(lum, 50)
out = []
for b in range(3):
    ink = np.percentile(core[b], 1.0)
    paper = np.median(core[b][bright])
    out.append(f"{ink:.0f} {max(paper, ink + 40):.0f}")
print(";".join(out))
