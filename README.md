# 私立希恩絲學院｜互動地圖官網・測試版 v0.1

2026-11-30 Claude 製作。測試版骨架，不影響原版網站（yume-verse.github.io/science-academy-website）。

## 檔案

| 路徑 | 說明 |
|---|---|
| `index.html` | 網站本體（先導動畫 → 大門 → 地圖 → 建築室內） |
| `data/site.js` | 文字、建築對應、熱區座標、導覽設定。改內容只改這裡 |
| `assets/img/map-2560.webp`、`map-5120.webp` | 圖一（學院鳥瞰地圖）壓縮版，構圖未改 |
| `assets/img/crest-emblem.png`、`crest-name.png`、`crest-en.png` | 校徽原檔裁切成盾徽、學院名、英文三塊，未改色 |
| `assets/img/xiaoxi.webp` | 小希定稿原畫 |

## 怎麼看

解壓縮後直接雙擊 `index.html` 就能看（需要連網，動畫函式庫和字體從 CDN 載入）。

網址後面加 `?debug=1` 會顯示建築熱區外框，方便微調 `data/site.js` 的座標。

## 目前狀態

- 大門：Placeholder（以地圖大門局部代替，Three.js 大門待做）
- 六間室內：Placeholder（只列出之後會放的內容）
- 學院導覽：Placeholder（導覽模式與場景圖待做）
- 手機版地圖拖曳、雙指縮放：待做

## GitHub 上傳版註記

本 repo 為上傳版：33 張圖片與背景音樂已以 Base64 data URI 內嵌（校徽／小希在 `index.html`、地圖在 `data/site.js`、室內互動設定在 `data/rooms.js`；大門與場景圖在 `data/images.js`／`data/images2.js`，載入後自動把設定裡的圖檔路徑換成內嵌圖；背景音樂在 `data/audio.js`／`data/audio2.js`）
（解碼後與原圖檔位元組完全一致），故 repo 內沒有 `assets/img/` 實體圖檔。
原始分檔版（含獨立圖檔）保留在製作端，要改圖時先改原圖再重新內嵌。
