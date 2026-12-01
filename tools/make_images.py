#!/usr/bin/env python3
"""把這一輪的素材轉成網站用的 WebP。

用法：python3 make_images.py <素材資料夾> <網站的 assets/img 資料夾> [門片資料夾]

  ・六間室內圖：依檔名對應建築 id，各出兩個尺寸
        room_<id>.webp        桌機用，原圖寬度（原圖比 2560 小就不放大，放大只會讓檔案變大、不會變清楚）
        room_<id>-1280.webp   手機用，寬 1280
  ・大門背景：gate_open_bg.webp（原圖尺寸）
  ・門片：gate_leaf_l.webp、gate_leaf_r.webp（由 gate_extract.py 產生的去背 PNG 轉檔）
"""
import sys, os, glob
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
leaf_dir = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(dst, exist_ok=True)
ROOMS = {'金庫': 'vault', '圖書館': 'library', '學生食堂': 'canteen', '部活教室': 'club', '活動教室': 'events', '交誼廳': 'lounge'}
LARGE_MAX, SMALL = 2560, 1280

def save(im, name, **kw):
    p = os.path.join(dst, name); im.save(p, 'WEBP', method=6, **kw)
    print('  %-26s %4d×%-4d %7.1f KB' % (name, im.width, im.height, os.path.getsize(p) / 1024))

done = set()
for f in sorted(os.listdir(src)):
    stem = os.path.splitext(f)[0]
    for zh, rid in ROOMS.items():
        if stem.startswith(zh):
            assert rid not in done, '同一間有兩張圖：' + zh
            im = Image.open(os.path.join(src, f)).convert('RGB')
            print('%s → %s（原圖 %d×%d）' % (f, rid, im.width, im.height))
            big = im if im.width <= LARGE_MAX else im.resize((LARGE_MAX, round(im.height * LARGE_MAX / im.width)), Image.LANCZOS)
            save(big, 'room_%s.webp' % rid, quality=86)
            save(im.resize((SMALL, round(im.height * SMALL / im.width)), Image.LANCZOS), 'room_%s-1280.webp' % rid, quality=82)
            done.add(rid)
missing = set(ROOMS.values()) - done
assert not missing, '缺室內圖：%s' % missing

bg = sorted(glob.glob(os.path.join(src, 'gate_open_bg*')))
if bg:
    im = Image.open(bg[0]).convert('RGB'); print('%s → gate_open_bg（原圖 %d×%d）' % (os.path.basename(bg[0]), im.width, im.height))
    save(im, 'gate_open_bg.webp', quality=90)
if leaf_dir:
    for side in 'lr':
        im = Image.open(os.path.join(leaf_dir, 'gate_leaf_%s.png' % side)).convert('RGBA')
        save(im, 'gate_leaf_%s.webp' % side, quality=92, alpha_quality=100, exact=False)
