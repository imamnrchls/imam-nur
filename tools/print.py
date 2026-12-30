"""Cuts images/hero-trail.webp into the layers of the homepage hero, printed like an ink-and-wash relief:
sky, sun, ridge and front (the hikers' hill), so the name can stand between the mountains.

    python tools/print.py            (needs Pillow, numpy, scipy; writes images/hero/*.webp)

The outlines below follow this one photo. For another photo, redraw RIDGE_L, RIDGE_R and FRONT (x, y in its pixels)."""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "images", "hero")
SCALE = 1.5                       # output pixels per photo pixel
rng = np.random.default_rng(7)

RIDGE_L = [(0, 370), (130, 362), (240, 388), (285, 378), (380, 390), (480, 376), (508, 352), (550, 380), (650, 400),
           (740, 432), (850, 482), (900, 520), (945, 562), (972, 602), (985, 700)]
RIDGE_R = [(915, 700), (990, 612), (1060, 580), (1100, 566), (1160, 520), (1210, 498), (1250, 520), (1330, 575),
           (1400, 562), (1500, 520), (1600, 490)]
FRONT = [(0, 590), (100, 598), (200, 603), (350, 655), (400, 655), (480, 615), (560, 596), (620, 610), (700, 638),
         (850, 662), (950, 710), (1000, 742), (1100, 775), (1200, 800), (1300, 828), (1420, 868), (1500, 905), (1600, 945)]

INKS = np.array([(22, 28, 42), (62, 68, 60), (122, 120, 84), (190, 178, 134), (236, 230, 212)], float)
STOPS = [0, .27, .52, .76, 1]
PAPER = np.array((243, 243, 238), float)
NAVY = INKS[0]


def noise(shape, sigma):
    """Smooth noise, about -1..1"""
    f = max(1, int(sigma / 2))
    n = nd.gaussian_filter(rng.standard_normal((shape[0] // f + 3, shape[1] // f + 3)), sigma / f, mode="wrap")
    n = nd.zoom(n, (shape[0] / (n.shape[0] - 1), shape[1] / (n.shape[1] - 1)), order=1)[:shape[0], :shape[1]]
    n = np.pad(n, ((0, shape[0] - n.shape[0]), (0, shape[1] - n.shape[1])), mode="edge")
    return n / (2 * n.std())


def snap(points, lum, reach=11):
    """A hand-placed outline, pulled onto the strongest bright-above / dark-below edge near it"""
    w = lum.shape[1]
    base = np.interp(np.arange(w), *zip(*points))
    edge = np.abs(nd.gaussian_filter1d(lum, 1.5, axis=0, order=1))
    off = np.arange(-reach, reach + 1)
    gain = np.stack([edge[np.clip((base + o).astype(int), 0, lum.shape[0] - 1), np.arange(w)] for o in off])
    gain = gain / (gain.max() + 1e-6) - (off[:, None] / reach) ** 2 * .05
    cost, back = gain[:, 0].copy(), np.zeros((len(off), w), int)
    for x in range(1, w):                                   # best smooth path, left to right
        opts = np.stack([np.roll(cost, 1) - .03, cost, np.roll(cost, -1) - .03])
        opts[0, 0] = opts[2, -1] = -1e9
        back[:, x] = opts.argmax(0) - 1
        cost = opts.max(0) + gain[:, x]
    k, path = int(cost.argmax()), np.zeros(w)
    for x in range(w - 1, -1, -1):
        path[x] = off[k]
        k = int(np.clip(k + back[k, x], 0, len(off) - 1))
    return base + path


def ink(tone):
    return np.stack([np.interp(tone, STOPS, INKS[:, c]) for c in range(3)], -1)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def engrave(tone, phase, period, weight=1.0):
    """Lines that swell where the picture is dark. Returns ink coverage 0..1"""
    d = np.abs((phase / period) % 1 - .5) * 2               # 0 on the line, 1 between lines
    return smooth(np.clip((1 - tone) * weight, 0, .92) - d, -.14, .14)


def stretch(a, mask, lo=2, hi=98):
    p, q = np.percentile(a[mask], [lo, hi])
    return np.clip((a - p) / (q - p), 0, 1)


def save(name, rgb, alpha=None, q=74):
    a = np.clip(rgb, 0, 255).astype(np.uint8)
    if alpha is not None:
        a = np.dstack([a, (np.clip(alpha, 0, 1) * 255).astype(np.uint8)])
    path = os.path.join(OUT, name)
    Image.fromarray(a).save(path, quality=q, method=6, alpha_quality=80)
    print(name, a.shape[1], "x", a.shape[0], os.path.getsize(path) // 1024, "KB")


os.makedirs(OUT, exist_ok=True)
photo = Image.open(os.path.join(ROOT, "images", "hero-trail.webp")).convert("RGB")
raw = np.asarray(photo, float) / 255
lum0 = raw @ (.3, .59, .11)
line = {k: snap(v, lum0) for k, v in dict(l=RIDGE_L, r=RIDGE_R, f=FRONT).items()}

W, H = int(photo.width * SCALE), int(photo.height * SCALE)
big = np.asarray(photo.resize((W, H), Image.LANCZOS), float) / 255
lum = big @ (.3, .59, .11)
soft = nd.gaussian_filter(nd.median_filter(lum, 5), 1.2)
Y, X = np.mgrid[0:H, 0:W].astype(float)
up = lambda y: np.interp(np.arange(W) / SCALE, np.arange(photo.width), y) * SCALE
fL, fR, fF = up(line["l"]), up(line["r"]), up(line["f"])
grain = rng.standard_normal((H, W))
wob = noise((H, W), 26) * 3.2 + noise((H, W), 90) * 7

# ---- Front: the hill with the hikers
rough = noise((H, W), 3) * 1.6
front = smooth(Y - fF + rough, -1, 1.5)
# the tree and bushes that stand up over the edge of the hill
for cx, cy, rx, ry in [(768, 652, 44, 32), (270, 622, 88, 36), (684, 610, 14, 22), (612, 600, 16, 18)]:
    near = ((X / SCALE - cx) / rx) ** 2 + ((Y / SCALE - cy) / ry) ** 2 < 1
    front = np.maximum(front, nd.gaussian_filter((near & (soft < .36)).astype(float), 1))
t = stretch(soft, front > .5) ** .92
wash = nd.gaussian_filter(t, 5) * .45 + t * .55
wash = wash + noise((H, W), 60) * .05
steps = np.round(wash * 7) / 7                                # flat, cut-paper steps ...
wash = steps * .6 + wash * .4                                 # ... with a little of the wash left between them
slope = nd.gaussian_filter1d(fF, 60)
lines = engrave(t, (Y - slope[None, :] * .9) + wob, 7.5, 1.02)
depth = smooth(Y / SCALE, 860, 1180)                          # the ground sinks into ink so the small print reads on it
rgb = ink(np.clip(wash * (1 - .62 * depth) + .04 * (1 - depth), 0, 1))
rgb = rgb + (NAVY - rgb) * (lines * .72)[..., None]
rim = np.exp(-((Y - fF - 1.5) / 2.2) ** 2) * (noise((H, W), 14) > -.55)      # broken contour line, like a dry brush
rgb = rgb + (NAVY - rgb) * (rim * .85)[..., None]
rgb += grain[..., None] * 5
top = int(570 * SCALE)
save("front.webp", rgb[top:], front[top:])

# ---- Ridge: both mountains, paler, with mist rising from below
mL = smooth(Y - fL + rough, -1, 1.5) * (X < 985 * SCALE)
mR = smooth(Y - fR + rough, -1, 1.5) * (X > 915 * SCALE)
rgb = np.zeros((H, W, 3))
for m, edge, lift, first in [(mR, fR, .50, True), (mL, fL, .50, False)]:
    t = stretch(soft, (m > .5) & (Y < fF))
    w = nd.gaussian_filter(t, 4)
    w = (np.round(w * 5) / 5) * .55 + w * .45
    slope = nd.gaussian_filter1d(edge, 45)
    # lines fall down the slope, the way ridges are drawn on old maps
    ln = engrave(t, X * .62 + (Y - slope[None, :]) * .5 + wob, 8.5, .82)
    c = ink(np.clip(lift + w * (1 - lift), 0, 1))
    c = c + (NAVY - c) * (ln * .42)[..., None]
    rim = np.exp(-((Y - edge - 1.2) / 1.8) ** 2) * (noise((H, W), 14) > -.5)
    c = c + (NAVY - c) * (rim * .75)[..., None]
    rgb = c if first else rgb * (1 - m[..., None]) + c * m[..., None]
rgb += grain[..., None] * 4
alpha = np.maximum(mL, mR)
mist = smooth(Y - fF[None, :] + noise((H, W), 50) * 26, -190, 10)
alpha = alpha * (1 - mist)
a, b = int(335 * SCALE), int(960 * SCALE)
save("ridge.webp", rgb[a:b], alpha[a:b], 70)

# ---- Sky: the two volcanoes and the sea of clouds, in lines, on toned paper
b = int(640 * SCALE)
land = np.minimum(fL, np.where(X[0] > 975 * SCALE, fR, 1e9))
s = soft.copy()
idx = np.clip(land - 14, 0, H - 1).astype(int)
fill = nd.gaussian_filter1d(s[idx, np.arange(W)], 30)
s = np.where(Y > idx, fill[None, :], s)[:b]
s = nd.gaussian_filter(s, 1.5)
t = stretch(s, np.ones_like(s, bool), 1, 97)
y = Y[:b] / b
tint = np.array((233, 224, 203), float) * (1 - y[..., None]) + np.array((245, 232, 213), float) * y[..., None]
brush = nd.gaussian_filter(rng.standard_normal((b, W)), (3, 160)); brush /= brush.std()
rgb = tint + brush[..., None] * 2.2
cloud = smooth(t, .62, .98) * smooth(y, .12, .3)
rgb = rgb + (np.array((250, 248, 240)) - rgb) * (cloud * .9)[..., None]
shade = (1 - t) * smooth(y, 0, .22) * (1 - smooth(y, .8, 1))
rgb = rgb + (np.array((150, 160, 168)) - rgb) * (shade * .2)[..., None]
ln = engrave(np.clip(.35 + t * .75, 0, 1), Y[:b] + wob[:b] * .8, 9, .9)
rgb = rgb + (np.array((70, 82, 100)) - rgb) * (ln * .26 * (1 - smooth(y, .82, 1)))[..., None]
# volcanoes: darker than the haze around them
local = nd.gaussian_filter(s, 60) - nd.grey_opening(s, (9, 41))
box = smooth(Y[:b] / SCALE, 118, 128) * (1 - smooth(Y[:b] / SCALE, 172, 192)) * smooth(X[:b] / SCALE, 455, 490) * (1 - smooth(X[:b] / SCALE, 810, 840))
vol = smooth(local, .015, .06) * box
rgb = rgb + (np.array((74, 88, 108)) - rgb) * (vol * .7)[..., None]
rgb += grain[:b, :, None] * 3
save("sky.webp", rgb, None, 70)

# ---- Sun: one block of orange, unevenly inked
n = 900
v, u = np.mgrid[0:n, 0:n] - n / 2
r = np.hypot(u, v) + noise((n, n), 5) * 1.1
disc = 1 - smooth(r, n / 2 - 10, n / 2 - 7)
cover = 1 - smooth(noise((n, n), 1.6) + noise((n, n), 40) * .5, 1.05, 1.5) * .75       # specks where the ink did not take
cuts = engrave(1 - smooth(v / n, .02, .5) * .62, v + noise((n, n), 40) * 3, 15)        # cut lines open up toward the horizon
rgb = np.array((255, 79, 31), float) + noise((n, n), 70)[..., None] * 7 + rng.standard_normal((n, n))[..., None] * 4
save("sun.webp", rgb, disc * cover * (1 - cuts * .92), 80)
