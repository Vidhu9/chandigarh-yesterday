#!/usr/bin/env python3
# upscale_ams.py <scan> <out.png> — cut the city part of the AMS NH 43-8 scan
# (x 140-860, y 100-920) and enlarge it 4x with Lanczos plus a light unsharp
# mask, so the 1955 tiles can go to zoom 14 without blocky, stair-stepped
# lettering. Plain resampling on purpose: AI upscalers (Real-ESRGAN tested
# Dec 2026) made lines crisper but rewrote village names letter by letter.
# GCPs for the result: tools/gcps/ams-1955-up4.txt. Needs opencv-python.
import sys, cv2
CROP = (140, 100, 860, 920)        # x0, y0, x1, y1 in scan pixels
src, dst = sys.argv[1], sys.argv[2]
im = cv2.imread(src)
x0, y0, x1, y1 = CROP
im = im[y0:y1, x0:x1]
up = cv2.resize(im, None, fx=4, fy=4, interpolation=cv2.INTER_LANCZOS4)
blur = cv2.GaussianBlur(up, (0, 0), 2.2)
cv2.imwrite(dst, cv2.addWeighted(up, 2.0, blur, -1.0, 0))
