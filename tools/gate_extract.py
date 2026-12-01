#!/usr/bin/env python3
"""大門門片擷取（全程由程式判斷，沒有手繪或手修圖）

用法：python3 gate_extract.py <gate_closed 圖> <gate_open_bg 圖> <輸出資料夾>
      環境變數 GATE_DEBUG=1 會多輸出 debug_*.png

輸出：gate_leaf_l.png、gate_leaf_r.png（去背、已裁到門片外框）
      gate_meta.json（門片位置、門軸、門洞中心，單位是原圖像素）
      check_*.png（檢查圖：遮罩、洋紅底去背、疊回開門圖與關門圖並排）

做法：
  1. 兩張圖逐像素相減，最大的連通塊就是鐵門所在的門洞。
  2. 這一版素材，門後的景（樹、步道、建築立面）在兩張圖裡不一樣，單靠相減會把背景帶進門片，
     所以多加條件：
       ・顏色：鐵門只有藏青（鐵條）和金色（弧樑、圓環、圓球）。
       ・容許幾 px 位移的相減：兩張圖都有、只是位置差一點的東西（窗玻璃、彩旗、屋簷線）不算鐵門。
       ・金色只留在金色弧樑上下一小段範圍，樹幹的棕色不會被當成金色。
  3. 鐵門是規則的幾何形狀，用這點把缺口補齊、把邊緣拉直：
       ・直桿：找出每一根直桿所在的欄，從弧形橫樑一路填到底桿。
       ・弧形橫樑：用平滑曲線擬合，沿曲線畫出等寬的帶。
     補上去的像素，顏色取自同一構件上最近的鐵門像素。
  4. 去零星雜點；邊緣往外補 1px 再羽化 1px；以兩片門的中柱中線切成左右兩片。

換新圖後重跑即可。若新圖真的只差鐵門，結果不會因為第 2、3 步而變差。
"""
import sys, json, os
import numpy as np, cv2
from scipy import ndimage as ndi

closed_p, open_p, out = sys.argv[1], sys.argv[2], sys.argv[3]
DEBUG = bool(os.environ.get('GATE_DEBUG'))
C = cv2.imread(closed_p); O = cv2.imread(open_p)
assert C is not None and O is not None, '讀不到圖'
assert C.shape == O.shape, '兩張圖尺寸不同'
os.makedirs(out, exist_ok=True)
Hh, Ww = C.shape[:2]
K = lambda w, h: np.ones((h, w), np.uint8)
dil = lambda m, w, h: cv2.dilate(m.astype(np.uint8), K(w, h)).astype(bool)
YY = np.arange(Hh)[:, None]; XX = np.arange(Ww)[None, :]
Ci = C.astype(np.int16); Oi = O.astype(np.int16)
d = np.abs(Ci - Oi).max(axis=2)

# ── 1) 門洞範圍 ─────────────────────────────────────────────
big = cv2.morphologyEx((d > 48).astype(np.uint8), cv2.MORPH_CLOSE, K(5, 5))
n, lab, st, _ = cv2.connectedComponentsWithStats(big, 8)
i = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); gx, gy, gw, gh, _a = [int(v) for v in st[i]]
x0, y0, x1, y1 = max(0, gx - 6), max(0, gy - 6), min(Ww, gx + gw + 6), min(Hh, gy + gh + 6)
roi = np.zeros((Hh, Ww), bool); roi[y0:y1, x0:x1] = True

# ── 2) 顏色與「容許位移的相減」────────────────────────────────
hsv = cv2.cvtColor(C, cv2.COLOR_BGR2HSV).astype(np.int16); Hc, Sc, Vc = hsv[..., 0], hsv[..., 1], hsv[..., 2]
B, G, R = Ci[..., 0], Ci[..., 1], Ci[..., 2]
# 藏青分兩級：細鐵條被 JPEG 沖淡，用寬鬆條件；確定是鐵門的用嚴格條件。地上的陰影（偏灰、偏亮）兩者都排除
nav_loose  = (Hc >= 98) & (Hc <= 124) & (Sc >= 38) & (Vc <= 150) & (B >= R + 14) & ((Sc >= 75) | (Vc <= 100)) & roi
nav_strict = (Hc >= 98) & (Hc <= 122) & (Sc >= 85) & (Vc <= 142) & (B >= R + 40) & roi
gold       = (Hc >= 9) & (Hc <= 30) & (Sc >= 120) & (Vc >= 110) & (R >= B + 70) & (R >= G + 6) & roi   # R>=G：樹葉的黃綠不算金色
changed = d > 20
nav_wide = (Hc >= 98) & (Hc <= 124) & (Sc >= 38) & (Vc <= 168) & (B >= R + 14) & roi      # 受光較亮的藏青（只用來判斷長桿）
# 這個像素的顏色，在開門圖附近 r px 內找得到嗎？找得到＝兩張圖都有的背景
r, T = 3, 34
expl = np.full((Hh, Ww), 999, np.int16)
py0, py1, px0, px1 = max(r, y0 - r), min(Hh - r, y1 + r), max(r, x0 - r), min(Ww - r, x1 + r)
sub = Ci[py0:py1, px0:px1]
for dy in range(-r, r + 1):
    for dx in range(-r, r + 1):
        dist = np.abs(sub - Oi[py0 + dy:py1 + dy, px0 + dx:px1 + dx]).max(axis=2)
        np.minimum(expl[py0:py1, px0:px1], dist, out=expl[py0:py1, px0:px1])
unexp = expl > T

seed = nav_strict & unexp                                   # 確定是鐵門的藏青
navy_px = seed.copy()
for _ in range(3):                                          # 往外接上緊貼的淡色邊緣
    navy_px |= dil(navy_px, 3, 3) & nav_loose & changed

# 鐵門外框（由確定的藏青大塊決定）
n, lab, st, _ = cv2.connectedComponentsWithStats(seed.astype(np.uint8), 8)
bigs = [k for k in range(1, n) if st[k, cv2.CC_STAT_AREA] >= 400]
body = np.isin(lab, bigs)
cols = np.where(body.any(axis=0))[0]; rows = np.where(body.any(axis=1))[0]
gx0, gx1, gy1b = int(cols.min()), int(cols.max()) + 1, int(rows.max()) + 1

# 金色：先找金色弧樑（橫跨門片四分之一以上寬度的金色長條），只留它上下一小段範圍
g0 = (gold & changed).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(g0, cv2.MORPH_CLOSE, K(5, 5)), 8)
arc_cc = np.zeros((Hh, Ww), bool)
for k in range(1, n):
    if st[k, cv2.CC_STAT_WIDTH] >= 0.25 * (x1 - x0): arc_cc |= lab == k
assert arc_cc.any(), '找不到金色弧樑'
ca = np.where(arc_cc.any(axis=0))[0]
gtop = np.where(arc_cc, YY, Hh).min(axis=0).astype(float)
gbot = gtop.copy()                                           # 弧樑下緣＝每一欄最上面那一段金色的結尾（不含下方的圓環）
for x in ca:
    y = int(gtop[x])
    while y + 1 < Hh and arc_cc[y + 1, x]: y += 1
    gbot[x] = y
gtop = np.interp(np.arange(Ww), ca, ndi.median_filter(gtop[ca], 9, mode='nearest'))
gbot = np.interp(np.arange(Ww), ca, ndi.median_filter(gbot[ca], 15, mode='nearest'))
band0 = (YY >= gtop[None, :] - 30) & (YY <= gbot[None, :] + 30) & (XX >= gx0 - 12) & (XX < gx1 + 12)
gy0b = int(np.where(((gold & changed & band0) | body).any(axis=1))[0].min())
GH = gy1b - gy0b

# ── 3) 用幾何補齊 ───────────────────────────────────────────
# 3a 直桿所在的欄：在只有直桿的那一段高度裡，整欄大半是藏青
ba, bb = gy0b + int(GH * 0.50), gy0b + int(GH * 0.82)
P = nav_loose[ba:bb].mean(axis=0)
is_bar = P >= 0.6
segs = []
xs = np.where(is_bar)[0]
for x in xs:
    if segs and x - segs[-1][1] <= 1: segs[-1][1] = x
    else: segs.append([x, x])
segs = [(a, b) for a, b in segs if a >= gx0 - 2 and b <= gx1 + 2]
near_bar = dil(is_bar[None, :], 5, 1)[0]

# 3b 底桿與中間橫桿：整列大半是藏青
Q = nav_strict[:, gx0:gx1].mean(axis=1)
rail_rows = np.where(Q >= 0.7)[0]
rr = []
for y in rail_rows:
    if rr and y - rr[-1][1] <= 1: rr[-1][1] = y
    else: rr.append([y, y])
rail_bottom = max(rr, key=lambda t: t[1])                    # 最下面那條＝底桿
bar_bottom = rail_bottom[0]

# 3c 弧形橫樑：在沒有直桿的欄，從下往上找第一段藏青，取上下緣；再對左右門片各擬合一條平滑曲線
cx_mid = (gx0 + gx1) / 2
pts = []
for x in range(gx0 + 3, gx1 - 3):
    if near_bar[x]: continue
    colv = nav_loose[:, x]
    y = ba
    lim = int(gbot[x]) + 3
    while y > lim and not colv[y]: y -= 1
    if y <= lim: continue
    yb = y
    while y > lim and colv[y]: y -= 1
    yt = y + 1
    if 2 <= yb - yt + 1 <= 12: pts.append((x, yt, yb))
pts = np.array(pts, float)

def robust_fit(xv, yv, deg=4, it=6):
    w = np.ones(len(xv)); xm = xv.mean(); sc = np.ptp(xv) / 2 + 1e-6; xn = (xv - xm) / sc
    for _ in range(it):
        c = np.polyfit(xn, yv, deg, w=w); res = np.abs(np.polyval(c, xn) - yv)
        s = max(1.0, 1.4826 * np.median(res)); w = 1.0 / (1.0 + (res / (2 * s)) ** 2)
    return (lambda q: np.polyval(c, (q - xm) / sc)), res

arc_mask = np.zeros((Hh, Ww), bool); arc_c = np.full(Ww, np.nan)
arc_info = {}
for side, sel in (('l', pts[:, 0] < cx_mid), ('r', pts[:, 0] >= cx_mid)):
    p = pts[sel]
    f, res = robust_fit(p[:, 0], (p[:, 1] + p[:, 2]) / 2)
    good = res <= 3
    th = float(np.median((p[:, 2] - p[:, 1] + 1)[good]))
    xr = np.arange(int(p[:, 0].min()) - 6, int(p[:, 0].max()) + 7)
    xr = xr[(xr >= gx0) & (xr < gx1)]
    yc = f(xr.astype(float)); arc_c[xr] = yc
    arc_mask[:, xr] |= np.abs(YY - yc[None, :]) <= th / 2
    arc_info[side] = {'n': int(len(p)), 'inliers': int(good.sum()), 'thickness': round(th, 1)}
okc = ~np.isnan(arc_c); arc_c = np.interp(np.arange(Ww), np.where(okc)[0], arc_c[okc])

# 3d 直桿：從弧形橫樑填到底桿。弧樑以上還有藏青的（門框立柱、中柱、頂端有圓球的長桿）往上填到金色弧樑
bar_mask = np.zeros((Hh, Ww), bool); bar_list = []
for a, b in segs:
    xc = (a + b) // 2
    top = int(round(arc_c[xc]))
    up0, up1 = int(gbot[xc]) + 2, top - 4
    thick = (b - a + 1) >= 7
    # 弧樑以上那一段也是藏青、而且開門圖附近沒有同色（不是窗玻璃）才算長桿；粗立柱一律往上填
    long_bar = thick or (up1 - up0 >= 4 and (nav_wide[up0:up1, a:b + 1] & unexp[up0:up1, a:b + 1]).any(axis=1).mean() >= 0.6)
    if long_bar:
        yy = np.where(nav_wide[int(gtop[xc]) - 10:top, a:b + 1].any(axis=1))[0]
        if len(yy): top = int(gtop[xc]) - 10 + int(yy.min())
    bot = gy1b if thick else bar_bottom + 1
    bar_mask[top:bot, a:b + 1] = True
    bar_list.append((int(a), int(b), int(top), int(bot), bool(long_bar)))

# 3e 橫桿（中間那條與底桿）：整條畫成等高的直帶，左右到門框立柱
rail_mask = np.zeros((Hh, Ww), bool); rail_list = []
for ya, yb2 in rr:
    if yb2 < gy0b + GH * 0.6: continue
    while ya - 1 > 0 and Q[ya - 1] >= 0.45: ya -= 1
    while yb2 + 1 < Hh and Q[yb2 + 1] >= 0.45: yb2 += 1
    rail_mask[ya:yb2 + 1, segs[0][0]:segs[-1][1] + 1] = True; rail_list.append((int(ya), int(yb2)))   # 左右到門框立柱外緣

# 金色飾件：金色弧樑往上 30px（圓球）到藏青弧形橫樑之間（圓環、弧樑上緣的金邊）
band = (YY >= gtop[None, :] - 30) & (YY <= arc_c[None, :] + 2) & (XX >= segs[0][0] - 3) & (XX <= segs[-1][1] + 3)
gold_loose = (Hc >= 6) & (Hc <= 31) & (Sc >= 55) & (Vc >= 100) & (R >= B + 28) & (R >= G - 4) & roi   # R>=G：樹葉的黃綠不算
gold_ok = gold & changed & band
for _ in range(2):                                          # 接上緊貼的淡金色（細圓環被 JPEG 沖淡的部分）
    gold_ok |= dil(gold_ok, 3, 3) & gold_loose & changed & band
# 弧樑以上只有頂端圓球：零星的小金點（樹葉反光）去掉
above = gold_ok & (YY < gtop[None, :] - 2)
al, an = ndi.label(above, structure=np.ones((3, 3)))
if an:
    asz = ndi.sum(above, al, np.arange(1, an + 1))
    gold_ok &= ~np.isin(al, 1 + np.where(asz < 30)[0])
# 金色弧樑底下那條深色陰影線（關門圖才有、緊貼弧樑下緣 3px 內）
under = np.zeros((Hh, Ww), bool)
ga = arc_cc & gold_ok
for k in (1, 2, 3): under[k:] |= ga[:-k]
dark_edge = under & ~gold_ok & (Vc <= 110) & changed & roi

geo = arc_mask | bar_mask | rail_mask
mask = navy_px | gold_ok | dark_edge | geo
# 橫桿上被背景同色吃掉的小缺口（只補藏青色的像素）
mask |= cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, K(41, 1)).astype(bool) & nav_loose & (YY >= bar_bottom - 60)
# 實心構件裡的小洞（例如中柱上的金色鎖孔）補起來；圓環中間與鐵條之間的大空隙不動
holes = ndi.binary_fill_holes(mask) & ~mask
hl, hn = ndi.label(holes)
if hn:
    sizes = ndi.sum(holes, hl, np.arange(1, hn + 1))
    mask |= np.isin(hl, 1 + np.where(sizes <= 40)[0])

# ── 4) 清理 ─────────────────────────────────────────────────
n, lab, st, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
bigs = [k for k in range(1, n) if st[k, cv2.CC_STAT_AREA] >= 400]
body = np.isin(lab, bigs)
near_body = dil(body, 9, 9)
solid = body.copy()
for k in range(1, n):
    if k in bigs: continue
    sel = lab == k
    if st[k, cv2.CC_STAT_AREA] >= 10 and (sel & near_body).any() and (sel & gold_ok).sum() >= 0.5 * sel.sum():
        solid |= sel                                         # 貼著主體的金色小件（圓環碎段、圓球）
# 去掉掛在鐵條旁邊的小毛刺：不屬於幾何構件、又不成長條的藏青
navy_only = solid & ~gold_ok & ~dark_edge & ~geo
vrun = cv2.morphologyEx(navy_only.astype(np.uint8), cv2.MORPH_OPEN, K(1, 7)).astype(bool)
hrun = cv2.morphologyEx(navy_only.astype(np.uint8), cv2.MORPH_OPEN, K(9, 1)).astype(bool)
sq = cv2.morphologyEx(navy_only.astype(np.uint8), cv2.MORPH_OPEN, K(4, 4)).astype(bool)
solid &= ~(navy_only & ~(vrun | hrun | sq))
# 邊緣：先把 1px 的鋸齒抹平（幾何構件保持原樣），再羽化 1px
sm = cv2.GaussianBlur(solid.astype(np.float32), (0, 0), 0.7) > 0.5
solid = sm | (geo & solid)
alpha = cv2.GaussianBlur(solid.astype(np.float32), (0, 0), 0.7)
alpha = np.clip(alpha * 1.2, 0, 1)
# 顏色：鐵門本體用關門圖原色；補上去的像素與邊緣，取最近的鐵門像素顏色，避免帶到關門圖的背景色
trusted = solid & (nav_loose | gold_ok | dark_edge)
idx = ndi.distance_transform_edt(~trusted, return_distances=False, return_indices=True)
rgb = C[idx[0], idx[1]]

# ── 5) 切左右門片 ───────────────────────────────────────────
cols = np.where(solid.any(axis=0))[0]; rows = np.where(solid.any(axis=1))[0]
bx0, bx1, by0, by1 = int(cols.min()), int(cols.max()) + 1, int(rows.min()), int(rows.max()) + 1
mid = [s for s in segs if abs((s[0] + s[1]) / 2 - cx_mid) < 14]                 # 中柱（左右門片各一根）
cx = int(round((min(s[0] for s in mid) + max(s[1] for s in mid) + 1) / 2)) if mid else int(round(cx_mid))
rgba = np.dstack([rgb, (alpha * 255).round().astype(np.uint8)])
pad = 2
meta = {'size': [Ww, Hh], 'opening': [bx0, by0, bx1, by1], 'center': [cx, int(round((by0 + by1) / 2))], 'leaves': {}}
for name, (lx0, lx1) in {'l': (bx0 - pad, cx), 'r': (cx, bx1 + pad)}.items():
    ly0, ly1 = by0 - pad, by1 + pad
    cv2.imwrite(os.path.join(out, 'gate_leaf_%s.png' % name), rgba[ly0:ly1, lx0:lx1])
    meta['leaves'][name] = {'box': [int(lx0), int(ly0), int(lx1 - lx0), int(ly1 - ly0)],
                            'hinge_x': int(bx0 if name == 'l' else bx1)}
json.dump(meta, open(os.path.join(out, 'gate_meta.json'), 'w'), ensure_ascii=False, indent=1)

# ── 檢查圖 ──────────────────────────────────────────────────
a3 = alpha[..., None]
comp = (rgb * a3 + O * (1 - a3)).astype(np.uint8)            # 門片疊回開門背景
mag = np.zeros_like(C); mag[:] = (255, 0, 255)
onmag = (rgb * a3 + mag * (1 - a3)).astype(np.uint8)
cy0, cy1, cx0, cx1 = max(0, y0 - 10), min(Hh, y1 + 10), max(0, x0 - 10), min(Ww, x1 + 10)
z = lambda im, s=2: cv2.resize(im[cy0:cy1, cx0:cx1], None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)
cv2.imwrite(os.path.join(out, 'check_cutout_on_magenta.png'), z(onmag))
cv2.imwrite(os.path.join(out, 'check_composite_vs_closed.png'), np.hstack([z(comp), z(C)]))
cv2.imwrite(os.path.join(out, 'check_composite_full.png'), comp)
cv2.imwrite(os.path.join(out, 'check_mask.png'), (alpha * 255).astype(np.uint8))
if DEBUG:
    v = np.zeros((Hh, Ww, 3), np.uint8); v[navy_px] = (255, 120, 0); v[gold_ok] = (0, 215, 255); v[dark_edge] = (200, 0, 200)
    v[arc_mask & ~navy_px] = (0, 0, 255); v[bar_mask & ~navy_px] = (0, 255, 0); v[rail_mask & ~navy_px] = (255, 0, 255)
    cv2.imwrite(os.path.join(out, 'debug_layers.png'), cv2.resize(v[cy0:cy1, cx0:cx1], None, fx=2, fy=2, interpolation=cv2.INTER_NEAREST))
n_open = int(roi.sum()); n_leaf = int((alpha > .5).sum())
print('門洞 x %d..%d y %d..%d；鐵門外框 x %d..%d y %d..%d；中線 x=%d' % (x0, x1, y0, y1, bx0, bx1, by0, by1, cx))
print('直桿與立柱 %d 根；底桿 y %d..%d；弧形橫樑擬合 %s' % (len(segs), rail_bottom[0], rail_bottom[1], json.dumps(arc_info)))
print('門片像素（不透明度>50%%）：%d，占門洞 %.1f%%；其中幾何補上的 %d' % (n_leaf, 100 * n_leaf / n_open, int((geo & ~navy_px & solid).sum())))
print(json.dumps(meta, ensure_ascii=False))
if DEBUG: print('bars', bar_list, 'rails', rail_list)
