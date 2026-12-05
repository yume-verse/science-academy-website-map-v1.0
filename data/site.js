
// 學院網站設定檔：文字、建築對應、熱區座標（圖一百分比）、導覽設定。改內容只改這個檔。
// 圖片、音樂都是實體檔（assets/img/、assets/audio/）；設定裡只寫路徑。
// 放上 GitHub 的「上傳版」由 tools/build_upload.py 產生：它會把這些檔案包成 data/pack-*.js，網頁用到哪一包才載哪一包，這個檔不用改。
// 學院導覽：tour.stops＝停靠順序（建築 id）；每站顯示的名稱、用途、一句介紹直接取自 buildings（本館四間取自 data/rooms.js），鏡頭與布景位置在 js/tour.js。
// 大門：gate＝分層大門（src 背景圖；leaves 左右門片的位置與門軸，單位是背景圖的像素；anim 轉場的秒數、角度、倍率，要微調改這裡）。
// 每棟建築：scene＝室內場景圖（src 手機用寬 1280、srcLarge 桌機用原圖寬度，檔名 room_<id>.webp）；room＝室內內容五區塊（mood 氛圍／todo 在這裡可以做什麼／features 空間特徵／rules 開放與守則／rumor 學院傳聞），每個值都是字串陣列。EN／日文對應寫在 i18n.<語言>.buildings.<id> 的 lead、alt、room。
window.SITE_CONFIG = {
  "_note": "熱區座標為圖一的百分比（x 為寬度%、y 為高度%），以 ?debug=1 檢查後微調。",
  "map": {
    "src": "assets/img/map-2560.webp",
    "srcLarge": "assets/img/map-5120.webp",
    "width": 5120,
    "height": 3412,
    "gate": [
      50.4,
      88.6
    ]
  },
  "gate": {
    "_note": "分層大門。leaves 的 x、y、w、h、hinge 單位是背景圖（src）的像素，由 tools/gate_extract.py 算出；focus＝門洞中心、safe＝手機直式一定要入鏡的左右範圍（兩根門柱外緣），都是背景圖的百分比。anim 的時間單位是秒。",
    "src": "assets/img/gate_open_bg.webp",
    "width": 2096,
    "height": 1184,
    "focus": [49.9, 59.6],
    "safe": [28.8, 70.9],
    "sky": ["#a8c6f3", "#b0ccf5"],
    "road": ["#aa9d9d", "#988c90"],
    "leaves": {
      "l": { "src": "assets/img/gate_leaf_l.webp", "main": "assets/img/gate_main_l.webp", "fold": "assets/img/gate_fold_l.webp", "foldHinge": 187.92, "x": 746, "y": 499, "w": 300, "h": 415, "hinge": 748 },
      "r": { "src": "assets/img/gate_leaf_r.webp", "main": "assets/img/gate_main_r.webp", "fold": "assets/img/gate_fold_r.webp", "foldHinge": 112.58, "x": 1046, "y": 499, "w": 301, "h": 415, "hinge": 1345 }
    },
    "anim": {
      "button": 0.3,
      "open": [0.3, 1.4],
      "angle": 75,
      "rebound": 3,
      "push": [1.0, 2.2],
      "zoom": 2.5,
      "blur": 3,
      "fade": [2.0, 2.5],
      "glow": 0.7,
      "mapOut": 1.6,
      "perspective": 1500,
      "petals": 12
    }
  },
  "intro": {
    "lines": [
      "學院主題的女僕咖啡廳品牌",
      "歡迎主人、大小姐蒞臨參觀",
      "學院的大門，正為您敞開"
    ],
    "tagline": "放學後，來學院坐坐吧。"
  },
  "buildings": [
    {
      "id": "vault",
      "name": "本館",
      "en": "MAIN HALL",
      "role": "金庫・招生處・風紀室・新聞室",
      "poly": [[35.12,33.45],[35.18,33.05],[34.94,31.07],[34.98,23.15],[34.8,23.06],[34.91,22.67],[34.91,21.61],[34.74,21.07],[34.96,20.47],[35.34,17.05],[35.58,16.67],[36.09,16.56],[36.48,16.9],[36.87,16.58],[37.2,16.89],[37.48,16.57],[37.84,16.62],[37.91,15.15],[37.8,14.03],[38.39,13.11],[38.85,13.15],[39.26,13.89],[39.21,16.42],[39.35,16.8],[39.49,16.78],[41.08,13.32],[41.55,10.72],[41.44,8.37],[41.89,7.46],[42.27,7.28],[42.56,7.38],[43.01,8.05],[42.91,10.57],[43.0,11.16],[43.23,11.43],[43.91,11.5],[44.22,11.26],[44.84,11.43],[45.13,11.17],[45.43,11.43],[45.92,11.26],[46.18,11.43],[47.42,11.43],[47.62,11.26],[47.88,11.43],[49.18,11.4],[49.43,10.92],[49.61,9.92],[49.52,9.35],[49.71,8.92],[49.75,8.39],[49.96,8.1],[50.18,8.37],[50.44,9.31],[50.32,9.95],[50.5,11.02],[50.72,11.42],[51.21,11.25],[51.88,11.43],[52.15,11.27],[52.46,11.51],[52.75,11.52],[53.18,11.28],[53.48,11.51],[54.96,11.28],[55.38,11.52],[55.85,11.22],[56.31,11.52],[56.55,11.31],[56.67,10.91],[56.69,8.12],[57.19,7.39],[57.66,7.37],[58.25,8.09],[58.37,8.48],[58.51,11.88],[58.77,12.61],[59.25,11.73],[59.49,10.39],[60.2,4.14],[60.1,3.22],[60.44,2.22],[60.76,2.53],[60.96,3.05],[60.8,4.21],[61.39,8.81],[61.8,11.43],[61.99,12.36],[62.25,12.83],[62.44,14.19],[62.32,14.67],[62.33,16.4],[62.79,16.9],[63.43,16.81],[63.96,16.29],[64.31,16.32],[64.61,16.71],[64.62,19.41],[64.85,20.2],[64.76,21.3],[64.94,22.45],[65.0,32.31],[64.77,33.72],[64.58,34.04],[64.41,34.09],[64.01,33.66],[63.41,34.14],[63.47,34.91],[63.25,35.19],[62.12,35.75],[60.35,35.74],[59.1,35.48],[56.34,35.48],[55.24,35.04],[54.12,35.04],[53.43,35.63],[52.43,35.66],[52.28,36.02],[51.71,36.14],[48.0,36.14],[47.3,35.85],[46.69,36.17],[46.08,35.4],[43.9,35.75],[42.78,35.31],[41.43,35.3],[39.18,34.6],[37.12,34.6],[35.76,34.97],[35.81,33.92],[35.63,33.69],[35.22,33.94]],
      "lead": "本館理事長室下方，厚重的圓形金庫門後面，放著學院的經營資料。",
      "scene": {
        "src": "assets/img/room_vault-1280.webp",
        "srcLarge": "assets/img/room_vault.webp",
        "srcTiltL": "assets/img/room_vault-tiltl-1280.webp",
        "srcLargeTiltL": "assets/img/room_vault-tiltl.webp",
        "srcTiltR": "assets/img/room_vault-tiltr-1280.webp",
        "srcLargeTiltR": "assets/img/room_vault-tiltr.webp",
        "width": 1672,
        "height": 941,
        "alt": "金庫室內：打開的金色圓形金庫門、檔案櫃、綠皮寫字桌與天秤"
      },
      "room": {
        "rumor": [
          "據說那架天秤幾乎總是微微偏斜。有人說，抽屜裡還有一封尚未入帳的手紙；也有人說，只要把帳簿翻到最後一頁，天秤就會重新平衡。沒有人真正試過。"
        ]
      },
      "planned": [
        "公司簡介",
        "品牌與商業模式",
        "門市與展店規劃",
        "營運數據",
        "投資洽詢",
        "投資簡報下載"
      ]
    },
    {
      "id": "library",
      "name": "圖書館",
      "en": "LIBRARY",
      "role": "設定資料",
      "poly": [[16.53,20.39],[18.19,18.95],[18.57,17.95],[19.15,17.3],[19.32,16.47],[19.1,15.59],[19.37,15.03],[19.64,14.88],[20.09,15.27],[20.2,15.76],[20.18,16.45],[19.82,16.66],[19.9,17.06],[20.53,17.4],[21.22,18.68],[22.31,19.18],[22.65,19.64],[22.84,19.51],[23.55,20.12],[24.27,21.02],[25.29,22.7],[25.75,22.4],[25.96,22.7],[26.1,23.54],[26.58,24.42],[26.44,24.78],[26.44,25.66],[26.74,26.59],[26.59,27.96],[26.59,32.22],[26.47,33.05],[26.8,33.17],[27.02,33.67],[26.74,35.34],[26.85,37.34],[26.78,37.94],[26.44,38.41],[26.28,38.19],[26.24,37.49],[25.93,36.75],[25.59,37.13],[24.81,38.76],[25.07,39.88],[24.86,40.49],[24.95,41.24],[24.7,41.61],[22.48,42.67],[20.55,42.76],[19.46,42.58],[18.98,42.29],[18.69,41.84],[18.68,40.7],[18.42,39.27],[18.3,39.08],[17.84,38.97],[17.39,39.08],[17.1,39.74],[17.07,40.26],[16.89,40.46],[16.54,40.15],[15.8,39.96],[15.41,40.74],[15.03,40.91],[14.77,40.76],[14.53,40.97],[14.06,40.73],[14.19,40.28],[14.09,40.08],[13.79,40.27],[13.35,40.1],[13.41,39.79],[13.29,39.43],[13.65,38.74],[13.11,37.81],[12.75,37.53],[12.62,37.06],[12.62,35.82],[12.79,35.08],[12.85,29.62],[12.76,28.94],[12.84,27.75],[13.17,27.35],[13.13,26.56],[12.87,26.1],[13.04,24.48],[13.23,23.94],[13.18,23.62],[13.41,23.25],[13.42,22.19],[13.57,21.83],[13.79,21.72],[13.92,21.87],[14.01,23.43],[14.26,23.56],[14.79,21.82],[16.22,20.02],[16.32,19.95]],
      "lead": "夾層環廊與螺旋梯之間，書架記著這座學院的來歷與規矩。",
      "scene": {
        "src": "assets/img/room_library-1280.webp",
        "srcLarge": "assets/img/room_library.webp",
        "width": 1672,
        "height": 941,
        "alt": "圖書館室內：雙層書架、中央地球儀、綠罩檯燈、螺旋梯與礦晶標本"
      },
      "room": {
        "rumor": [
          "中央那具地球儀，據說從不指向任何已知的城市。有人在閉館後聽見它自己輕輕轉了一格；也有人堅持，二樓那塊空白布幔會在特定季節浮現一行金字，但第二天又恢復成素面。"
        ]
      },
      "planned": [
        "學院沿革",
        "校規",
        "校徽由來",
        "學院地圖",
        "社團一覽",
        "用語集",
        "季節與傳統"
      ]
    },
    {
      "id": "canteen",
      "name": "學生食堂",
      "en": "CANTEEN",
      "role": "餐飲菜單",
      "poly": [[79.71,23.04],[81.89,20.04],[82.41,20.3],[82.91,21.04],[83.26,21.27],[83.39,21.12],[83.64,19.95],[84.41,19.77],[85.09,20.31],[85.17,22.66],[87.08,24.27],[87.74,24.59],[89.89,26.28],[90.28,26.44],[90.52,26.8],[90.7,26.68],[90.68,24.24],[91.51,23.66],[91.74,23.66],[92.07,24.02],[92.29,24.53],[92.2,28.78],[93.23,30.39],[93.23,31.1],[93.0,31.71],[93.0,35.42],[92.88,35.8],[92.76,38.4],[92.75,42.09],[92.3,42.03],[90.34,42.73],[89.79,43.83],[89.49,44.09],[88.25,44.41],[87.81,44.82],[86.93,44.84],[86.53,45.34],[85.85,45.62],[81.93,45.62],[81.25,45.11],[80.57,44.98],[80.11,44.43],[79.67,44.66],[79.1,44.53],[78.8,44.27],[78.61,43.82],[76.67,42.11],[76.17,41.93],[75.55,42.1],[74.73,41.67],[74.36,41.92],[73.61,41.83],[73.16,41.44],[72.88,40.89],[72.19,40.76],[71.8,40.22],[71.37,40.0],[71.06,39.48],[70.18,39.07],[69.9,38.44],[69.12,38.13],[68.89,36.92],[68.95,35.97],[69.51,35.12],[69.55,34.6],[69.84,34.06],[69.9,33.45],[70.29,32.29],[70.38,26.66],[70.24,26.32],[70.6,24.93],[70.86,24.46],[71.18,24.49],[71.12,24.02],[71.3,23.69],[71.51,23.72],[73.21,22.72],[73.36,21.91],[73.98,20.77],[75.06,20.13],[75.51,20.22],[76.62,20.92],[79.63,23.36],[79.77,23.25]],
      "lead": "彩繪玻璃把午後的光灑在長桌上，今天想吃點什麼？",
      "scene": {
        "src": "assets/img/room_canteen-1280.webp",
        "srcLarge": "assets/img/room_canteen.webp",
        "srcLit": "assets/img/room_canteen-lit-1280.webp",
        "srcLargeLit": "assets/img/room_canteen-lit.webp",
        "width": 1672,
        "height": 941,
        "alt": "學生食堂室內：木構尖頂、校徽彩繪玻璃、四色直幡與三列長桌"
      },
      "room": {
        "rumor": [
          "關於那四幅顏色不同的直幡，圖書館的用語集裡沒有條目。有人說那只是節慶裝飾，有人說對應四種學科氣質，也有人把這件事算進「七大不可思議」。唯一較常被提起的是：每年開校式，四幅旗都會同時被風吹起，像在互相點頭。"
        ]
      },
      "planned": [
        "主餐",
        "套餐服務",
        "飲品"
      ]
    },
    {
      "id": "club",
      "name": "女僕咖啡廳",
      "en": "MAID CAFÉ",
      "role": "私立希恩絲學院・女僕咖啡廳",
      "poly": [[29.35,55.69],[28.82,56.27],[28.82,57.15],[29.15,57.38],[29.35,58.87],[28.94,61.69],[29.35,62.2],[28.94,63.42],[28.82,67.34],[28.61,67.75],[27.99,67.26],[27.29,67.85],[25.61,68.4],[24.67,69.02],[24.31,69.03],[21.75,70.52],[21.0,70.63],[19.85,71.14],[19.28,71.72],[18.81,72.94],[18.1,73.3],[17.78,73.11],[17.16,73.17],[16.41,72.81],[15.92,72.29],[14.75,71.49],[12.31,70.51],[11.77,69.88],[11.71,57.81],[11.91,57.71],[11.94,69.94],[12.45,70.35],[12.62,70.19],[12.55,68.62],[12.33,67.93],[12.4,67.33],[12.6,66.9],[12.62,66.38],[12.22,65.42],[12.21,65.07],[12.59,64.51],[12.56,63.9],[12.79,63.3],[12.68,62.64],[12.97,61.79],[12.97,61.0],[12.74,60.03],[12.85,59.11],[12.74,58.92],[12.46,58.97],[12.33,58.69],[12.53,58.27],[12.59,57.77],[12.4,57.44],[12.12,57.33],[11.91,56.86],[12.38,56.43],[13.38,53.99],[14.89,51.45],[15.4,51.37],[16.1,51.65],[16.08,50.39],[16.57,49.69],[16.6,49.17],[16.77,48.83],[17.15,48.77],[17.43,49.8],[17.75,50.32],[18.02,52.68],[18.97,52.08],[20.48,51.47],[21.79,51.18],[23.91,50.05],[24.72,49.96],[26.25,49.17],[27.23,50.61],[28.53,53.2],[29.52,55.55],[29.45,55.85]],
      "lead": "希恩絲學院的女僕咖啡廳，放學後就在這裡等你。",
      "scene": {
        "src": "assets/img/room_club-1280.webp",
        "srcLarge": "assets/img/room_club.webp",
        "width": 1671,
        "height": 941,
        "alt": "女僕咖啡廳室內：面向玫瑰園的茶室、凸窗窗座、圓桌茶具與甜點"
      },
      "room": {
        "rumor": [
          "靠窗那一桌，似乎總是多留一個空位。有人說那是留給還沒出現的特別來賓；也有人在茶碟底下找到過一小張沒有署名的卡片，上面只寫：「放課後，物語が始まる。」第二天，卡片就不在了。"
        ]
      },
      "planned": [
        "今日公告",
        "店舖介紹",
        "營業資訊與交通",
        "訂位"
      ]
    },
    {
      "id": "events",
      "name": "活動教室",
      "en": "EVENT HALL",
      "role": "學院一年活動總覽",
      "poly": [[57.0,53.93],[57.01,55.6],[59.93,55.49],[60.04,55.67],[59.82,56.01],[59.82,56.45],[60.35,60.0],[60.53,62.21],[60.72,62.39],[60.45,62.69],[60.41,63.29],[60.53,65.82],[60.63,66.41],[60.9,66.51],[61.03,66.79],[61.14,67.64],[61.76,69.42],[61.76,70.56],[61.28,71.74],[60.19,72.02],[59.64,71.76],[56.77,71.68],[55.92,71.97],[55.32,72.8],[54.51,72.91],[54.15,73.19],[51.36,72.9],[47.32,73.08],[45.58,72.89],[45.09,72.42],[44.33,72.28],[43.86,71.95],[43.15,71.92],[42.72,71.68],[41.4,71.41],[40.75,71.41],[40.27,71.74],[39.81,71.75],[39.37,71.51],[38.86,70.55],[38.83,69.85],[39.07,68.59],[39.59,66.67],[40.0,65.93],[39.88,62.78],[39.71,62.17],[40.0,61.35],[40.43,56.16],[41.18,55.78],[42.76,55.87],[43.26,55.64],[43.12,53.87],[43.82,52.97],[44.04,53.02],[44.29,53.7],[44.47,54.35],[44.54,55.39],[44.67,55.52],[47.48,55.6],[48.19,55.0],[49.66,54.24],[49.99,53.69],[50.7,53.95],[52.72,55.78],[53.16,55.6],[55.63,55.6],[55.81,55.42],[55.77,53.95],[56.03,53.27],[56.53,53.15],[56.74,53.64],[57.0,53.52]],
      "lead": "舞台、三角旗與尚未寫上名字的畫框，記著學院一整年要慶祝的事。",
      "scene": {
        "src": "assets/img/room_events-1280.webp",
        "srcLarge": "assets/img/room_events.webp",
        "width": 1672,
        "height": 941,
        "alt": "活動教室室內：舞台、平台鋼琴、三角旗、兩列禮椅與尚未寫名的畫框"
      },
      "room": {
        "rumor": [
          "有人清點過那些空畫框上的蝴蝶結——顏色似乎會在活動前一晚，自己換成當季的配色。也有人說，萬聖節前夕，鋼琴會在空無一人的廳堂裡單獨落下一個低音，像遠處的鐘塔在應和。"
        ]
      },
      "planned": [
        "入學式",
        "櫻花祭",
        "夏日祭",
        "學園祭",
        "萬聖節",
        "聖誕節",
        "新年",
        "情人節",
        "春日音樂會"
      ]
    },
    {
      "id": "lounge",
      "name": "交誼廳",
      "en": "LOUNGE",
      "role": "人物介紹",
      "poly": [[88.71,47.4],[88.71,51.46],[89.44,51.69],[89.82,53.2],[89.96,54.48],[90.56,56.36],[91.0,57.39],[91.52,57.52],[91.35,64.98],[91.53,65.8],[91.3,68.3],[91.63,68.75],[91.88,69.54],[91.39,72.04],[90.66,73.41],[89.7,74.56],[86.58,76.25],[85.7,75.28],[84.67,73.71],[84.69,73.29],[85.03,72.91],[84.84,73.67],[85.68,75.02],[86.56,76.0],[89.64,74.39],[90.67,73.09],[91.31,71.83],[91.54,70.93],[91.73,69.57],[91.5,68.86],[91.0,68.8],[90.38,69.24],[90.11,69.05],[89.95,68.49],[89.76,68.29],[88.03,68.01],[87.42,68.27],[87.32,69.51],[86.92,70.03],[86.13,70.6],[80.15,70.61],[78.17,69.39],[77.62,69.6],[77.51,69.8],[77.6,70.02],[78.08,70.3],[78.46,70.85],[79.74,71.47],[80.84,73.14],[81.28,73.06],[81.29,72.71],[81.06,72.12],[81.32,71.55],[81.94,71.06],[82.49,71.26],[82.7,71.98],[82.7,73.48],[82.58,73.76],[82.25,73.87],[82.18,74.1],[82.63,74.61],[82.7,76.36],[82.54,76.71],[81.8,77.21],[80.44,77.23],[79.0,76.96],[77.25,76.33],[74.94,74.9],[72.95,72.74],[72.48,71.73],[72.13,70.14],[71.98,68.76],[71.77,68.24],[71.88,67.05],[71.82,62.29],[71.99,60.83],[71.3,58.92],[71.29,56.09],[71.18,55.61],[71.36,53.71],[71.66,52.59],[71.88,52.52],[71.77,52.95],[71.97,52.99],[71.89,53.99],[72.07,54.16],[72.15,54.05],[72.82,52.85],[72.84,52.15],[73.32,51.95],[73.57,51.38],[73.87,50.3],[73.8,49.3],[74.04,48.81],[74.27,48.76],[74.37,49.07],[74.94,49.16],[77.11,49.14],[77.18,48.48],[77.06,47.28],[77.47,46.56],[78.28,46.67],[78.9,47.11],[79.02,47.4],[79.11,48.53],[79.51,49.02],[82.39,49.12],[82.62,49.34],[83.82,49.07],[86.91,49.24],[87.0,48.24],[86.83,47.6],[86.89,46.59],[88.14,46.66],[88.67,47.01]],
      "lead": "壁爐旁的相框裡，是學院裡的大家。這裡是大家平時聊天、休息的地方，放學後圍著爐火坐下來，總有說不完的話。",
      "scene": {
        "src": "assets/img/room_lounge-1280.webp",
        "srcLarge": "assets/img/room_lounge.webp",
        "srcLit": "assets/img/room_lounge-lit-1280.webp",
        "srcLargeLit": "assets/img/room_lounge-lit.webp",
        "width": 1675,
        "height": 939,
        "alt": "交誼廳室內：壁爐、切斯特菲爾沙發、深綠翼椅、西洋棋與直立鋼琴"
      },
      "room": {
        "rumor": [
          "沒有人承認自己在下那盤棋，但棋子的位置每天都有細微變化。橢圓金框裡也還沒放進肖像——有人說，要等你真正認識她之後，她的樣子才會出現在其中一格。壁爐上方那幅空白的米白旗，據說是留給「還沒被介紹的那一位」。"
        ]
      },
      "planned": [
        "角色檔案",
        "社員介紹"
      ]
    }
  ],
  "fountain": {
    "id": "tour",
    "name": "學院導覽",
    "en": "GUIDED TOUR",
    "ellipse": [
      50.1,
      43.6,
      4.6,
      7.2
    ]
  },
  "gatepost": {
    "id": "gatepost",
    "name": "學院大門",
    "en": "ACADEMY GATE",
    "poly": [[44.2, 83.5], [55.8, 83.5], [55.8, 94.5], [44.2, 94.5]],
    "panel": {
      "title": { "zh": "學院大門", "en": "The Academy Gate", "ja": "学院の正門" },
      "head": { "zh": "其他地圖，待開放", "en": "More maps, coming soon", "ja": "近日公開" },
      "body": [
        { "zh": "這扇門通往的地方，不只這座校園。學院的版圖，正在一點一點往外擴張——等每一條新路都鋪好，門就會為你打開。", "en": "This gate leads to more than this campus. The academy is growing, path by path — when each new road is ready, the gate will open for you.", "ja": "この門の先は、このキャンパスだけではありません。学院は少しずつ広がっています——新しい道ができたら、そのたびに門が開きます。" },
        { "zh": "在那之前，先把校園裡的每個房間走遍吧。下次你推開這扇門的時候，說不定就多了一條沒走過的路。", "en": "Until then, explore every room on campus. The next time you push this gate open, there may be a road you have never walked.", "ja": "それまでは、キャンパスの部屋を全部めぐってみて。次にこの門を開けるとき、まだ歩いたことのない道が増えているかもしれません。" }
      ],
      "list": [
        { "zh": "教學樓——新的教室與社團，正在籌備", "en": "The Teaching Building — new classrooms and clubs, in preparation", "ja": "教学棟——新しい教室と部室を準備中" },
        { "zh": "學院街道——商店、食堂與日常生活的一條街", "en": "Academy Street — shops, eateries and everyday life", "ja": "学院ストリート——お店と食堂のある、日常の通り" },
        { "zh": "公園——噴泉、長椅，還有四季的花", "en": "The Park — a fountain, benches and flowers for every season", "ja": "公園——噴水とベンチ、四季の花" },
        { "zh": "……以及還不能說的地方", "en": "…and one more place we can't tell you about yet", "ja": "……そして、まだ内緒の場所" }
      ]
    }
  },
  "tour": {
    "title": "第一次來？跟著導覽走一圈",
    "time": "約 60–90 秒",
    "stops": [
      "vault",
      "library",
      "canteen",
      "club",
      "events",
      "lounge"
    ]
  },
  "i18n": {
  "en": {
    "ui": {
      "enter": "Enter the Map",
      "navMap": "Back to Map",
      "navTour": "Guided Tour",
      "navClub": "Maid Research Club",
      "navVault": "Investors",
      "boardStart": "Start Tour",
      "boardTimePre": "Estimated time: ",
      "quickTour": "Guided Tour",
      "skip": "Skip",
      "roomPh": "The scene picture didn't load",
      "roomLoading": "Loading the scene…",
      "blkMood": "Atmosphere",
      "blkTodo": "What You Can Do Here",
      "blkFeatures": "Features of the Room",
      "blkRules": "Hours & House Rules",
      "blkRumor": "Academy Rumors",
      "tourRole": "GUIDED TOUR",
      "tourH1": "Follow the tour around the academy",
      "tourSub": "Flip the map over and look inside every building.",
      "tourEnter": "Step inside",
      "tourPrev": "Previous stop",
      "tourNext": "Next stop",
      "tourPlay": "Resume",
      "tourPause": "Pause",
      "tourHint": "Scroll or swipe to move forward and back yourself",
      "tourEndH": "That’s the end of the tour",
      "tourEndP": "Back on the map, tap any building to step inside.",
      "tourAgain": "Watch again",
      "tourLoading": "Preparing the tour…",
      "mapError": "The map didn't load. Please refresh the page.",
      "mapPanHint": "← Drag sideways to see the whole academy →",
      "xiaoxiAlt": "Kisa-chan character art",
      "panHint": "← Swipe sideways to see the whole room →",
      "gateFallback": "The gate picture didn't load, so the gate on the map is shown instead",
      "bgm": "Background music on/off"
    },
    "buildings": {
      "vault": {
        "name": "Main Hall",
        "role": "Vault · Admissions · Discipline · Newsroom",
        "lead": "Beneath the headmaster's office, behind a heavy round vault door, lie the academy's business records.",
        "alt": "Inside the Vault: an open golden round vault door, filing cabinets, a green leather-topped writing desk and a set of scales",
        "room": {
          "rumor": [
            "They say the scales are almost always tilted, ever so slightly. Some say there is still a letter in the drawer that has never been entered in the books; others say that if you turn the ledger to its very last page, the scales will come level again. No one has actually tried."
          ]
        },
        "planned": [
          "Company Profile",
          "Brand & Business Model",
          "Stores & Expansion Plans",
          "Operating Data",
          "Investment Inquiries",
          "Pitch Deck Download"
        ]
      },
      "library": {
        "name": "Library",
        "role": "World & Lore",
        "lead": "Between the mezzanine gallery and the spiral staircase, the shelves record where this academy came from and the rules it lives by.",
        "alt": "Inside the Library: two tiers of bookshelves, a central globe, green-shaded lamps, a spiral staircase and mineral specimens",
        "room": {
          "rumor": [
            "The globe in the center, they say, never points to any known city. Someone heard it turn a single notch, all by itself, after closing time; others insist that in certain seasons a line of golden letters appears on the blank cloth upstairs, only for it to be plain again the next day."
          ]
        },
        "planned": [
          "History of the Academy",
          "School Rules",
          "Origin of the Crest",
          "Academy Map",
          "Club Directory",
          "Glossary",
          "Seasons & Traditions"
        ]
      },
      "canteen": {
        "name": "Canteen",
        "role": "Food & Menu",
        "lead": "Stained glass scatters the afternoon light across the long tables — what would you like to eat today?",
        "alt": "Inside the Canteen: a pitched timber roof, a stained-glass crest window, banners in four colors and three rows of long tables",
        "room": {
          "rumor": [
            "For those four banners of different colors, there is no entry in the Library's glossary. Some say they are only festive decorations, some that they stand for four scholarly temperaments, and some count the matter among the “Seven Mysteries.” The one thing mentioned more often than the rest: at every opening ceremony, all four banners lift in the wind at the same moment, as if nodding to one another."
          ]
        },
        "planned": [
          "Mains",
          "Set Services",
          "Drinks"
        ]
      },
      "club": {
        "name": "Maid Cafe",
        "role": "After-School Maid Research Club · The First Store",
        "lead": "The Science Academy's maid cafe — right here, waiting for you after school.",
        "alt": "Inside the Maid Cafe: a tea room facing the rose garden, a bay-window seat, round tables set with tea things and sweets",
        "room": {
          "rumor": [
            "At the table by the window, there always seems to be one extra seat left empty. Some say it is kept for a special guest who has yet to appear; someone else once found a small, unsigned card under a saucer that read only: “放課後、物語が始まる。” (“After school, the story begins.”) The next day, the card was gone."
          ]
        },
        "planned": [
          "Today's Notices",
          "About the Store",
          "Hours & Directions",
          "Reservations"
        ]
      },
      "events": {
        "name": "Event Hall",
        "role": "A Year of Academy Events",
        "lead": "A stage, strings of pennants and frames still waiting for their names keep track of everything the academy will celebrate through the year.",
        "alt": "Inside the Event Hall: a stage, a grand piano, pennant bunting, two blocks of ceremonial chairs and frames with no names written in yet",
        "room": {
          "rumor": [
            "Someone once counted the bows on those empty frames — and it seems that on the night before an event, their colors change by themselves to the palette of the season. Others say that on the eve of Halloween, the piano sounds a single low note in the empty hall, as if the distant clock tower were chiming in reply."
          ]
        },
        "planned": [
          "Entrance Ceremony",
          "Sakura Festival",
          "Summer Festival",
          "School Festival",
          "Halloween",
          "Christmas",
          "New Year",
          "Valentine's Day",
          "Spring Concert"
        ]
      },
      "gatepost": {
        "name": "Academy Gate"
      },
      "lounge": {
        "name": "Lounge",
        "role": "Meet the Characters",
        "lead": "In the frames by the fireplace — everyone who lives in this academy. This is where they all gather to chat and rest; after school, around the fire, the conversation never runs dry.",
        "alt": "Inside the Lounge: a fireplace, Chesterfield sofas, deep green wing chairs, a chess set and an upright piano",
        "room": {
          "rumor": [
            "No one admits to playing that game of chess, yet the positions of the pieces shift a little every day. The oval gilt frames hold no portraits yet, either — some say that only once you have truly come to know her will her likeness appear in one of them. As for the blank cream banner above the fireplace, it is said to be kept for “the one who has not yet been introduced.”"
          ]
        },
        "planned": [
          "Character Profiles",
          "Member Introductions"
        ]
      },
      "tour": {
        "name": "Guided Tour"
      }
    },
    "intro": {
      "lines": [
        "An academy-themed maid café brand",
        "Welcome, masters and young ladies",
        "The academy gates are opening for you"
      ]
    },
    "tour": {
      "title": "First time here? Take the guided tour",
      "time": "about 60–90 seconds"
    }
  },
  "ja": {
    "ui": {
      "enter": "マップへ入る",
      "navMap": "マップに戻る",
      "navTour": "学院ツアー",
      "navClub": "放課後メイド研究会",
      "navVault": "投資家",
      "boardStart": "ツアーを始める",
      "boardTimePre": "所要時間：",
      "quickTour": "学院ツアー",
      "skip": "スキップ",
      "roomPh": "シーン画像を読み込めませんでした",
      "roomLoading": "シーンを読み込み中…",
      "blkMood": "雰囲気",
      "blkTodo": "ここでできること",
      "blkFeatures": "空間の特徴",
      "blkRules": "ご利用案内とルール",
      "blkRumor": "学院のうわさ",
      "tourRole": "学院ツアー · GUIDED TOUR",
      "tourH1": "ツアーで学院を一周",
      "tourSub": "マップを裏返して、建物の中をのぞいてみよう。",
      "tourEnter": "中に入ってみる",
      "tourPrev": "前へ",
      "tourNext": "次へ",
      "tourPlay": "再生",
      "tourPause": "一時停止",
      "tourHint": "スクロールやスワイプで、自分のペースで進めます",
      "tourEndH": "ツアーはここまで",
      "tourEndP": "マップに戻って、好きな建物をタップして入ってみてね。",
      "tourAgain": "もう一度見る",
      "tourLoading": "ツアーを準備中…",
      "mapError": "マップを読み込めませんでした。ページを再読み込みしてください。",
      "mapPanHint": "← 左右にドラッグして学院全体を見る →",
      "xiaoxiAlt": "きさちゃんの立ち絵",
      "panHint": "← 左右にスワイプして全景を見る →",
      "gateFallback": "正門の画像を読み込めなかったため、マップ上の正門で代用しています",
      "bgm": "BGM のオン／オフ"
    },
    "buildings": {
      "vault": {
        "name": "本館",
        "role": "金庫・入学受付・風紀委員室・新聞部室",
        "lead": "理事長室の地下、重厚な円形の金庫扉の奥に、学院の経営資料が収められている。",
        "alt": "金庫の室内：開いた金色の円形金庫扉、書類棚、緑の革張りの書き物机と天秤",
        "room": {
          "rumor": [
            "あの天秤は、いつもほんの少しだけ傾いているという。引き出しにはまだ帳簿に載っていない手紙が一通残っている、という人もいれば、帳簿を最後のページまでめくれば天秤は再び釣り合う、という人もいる。本当に試した者は、まだいない。"
          ]
        },
        "planned": [
          "会社概要",
          "ブランドとビジネスモデル",
          "店舗・出店計画",
          "運営データ",
          "投資のお問い合わせ",
          "投資資料ダウンロード"
        ]
      },
      "library": {
        "name": "図書館",
        "role": "設定資料",
        "lead": "中二階の回廊と螺旋階段のあいだに並ぶ書架には、この学院の来歴と規矩が記されている。",
        "alt": "図書館の室内：二層の書架、中央の地球儀、緑のシェードの卓上ランプ、螺旋階段と鉱物標本",
        "room": {
          "rumor": [
            "中央の地球儀は、知られているどの都市も決して指さないという。閉館後に、ひとりでにそっとひと目盛りだけ回る音を聞いた者がいる。二階のあの無地の布には、決まった季節になると一行の金の文字が浮かび上がるのに、翌日にはまた無地に戻っている——そう言い張る者もいる。"
          ]
        },
        "planned": [
          "学院の沿革",
          "校則",
          "校章の由来",
          "学院マップ",
          "部活一覧",
          "用語集",
          "季節と伝統"
        ]
      },
      "canteen": {
        "name": "学生食堂",
        "role": "メニュー",
        "lead": "ステンドグラス越しの午後の光が、長テーブルに降り注ぐ。今日は何を食べようか。",
        "alt": "学生食堂の室内：木組みの尖り屋根、校章のステンドグラス、四色の垂れ幕と三列の長テーブル",
        "room": {
          "rumor": [
            "色の違うあの四枚の垂れ幕について、図書館の用語集に項目はない。ただの祭りの飾りだという人もいれば、四つの学びの気質に対応しているという人もいて、このことを「七不思議」のひとつに数える人もいる。ただひとつよく語られるのは、毎年の開校式で、四枚の旗がいっせいに風にはためき、互いにうなずき合っているように見える、ということだ。"
          ]
        },
        "planned": [
          "メイン",
          "セットサービス",
          "ドリンク"
        ]
      },
      "club": {
        "name": "メイドカフェ",
        "role": "放課後メイド研究会・一号店",
        "lead": "放課後の部室。学院の一号店はここにある。",
        "alt": "メイドカフェの室内：バラ園に面したティールーム、出窓のベンチ、丸テーブルのティーセットとスイーツ",
        "room": {
          "rumor": [
            "窓際のあのテーブルには、いつも席がひとつ余分に空けてあるらしい。まだ姿を見せていない特別なお客さまのための席だ、という人もいる。ティーソーサーの下から、署名のない小さなカードを見つけた人もいる。書かれていたのは、ただひと言——「放課後、物語が始まる。」翌日には、カードはもうなくなっていた。"
          ]
        },
        "planned": [
          "本日のお知らせ",
          "店舗紹介",
          "営業情報とアクセス",
          "予約"
        ]
      },
      "events": {
        "name": "イベントホール",
        "role": "学院の年間イベント",
        "lead": "舞台と三角旗、そしてまだ名前の書かれていない額縁が、学院が一年をかけて祝うことを記している。",
        "alt": "イベントホールの室内：舞台、グランドピアノ、三角旗、二列に並ぶ式典用の椅子、まだ名前の書かれていない額縁",
        "room": {
          "rumor": [
            "あの空の額縁のリボンを数えた人がいる。行事の前の晩になると、色がひとりでにその季節の配色へと変わるらしい。ハロウィンの前夜には、誰もいない広間でピアノが低い音をひとつだけ鳴らす、という話もある。遠くの時計塔が、それに応えているかのように。"
          ]
        },
        "planned": [
          "入学式",
          "桜祭り",
          "夏祭り",
          "学園祭",
          "ハロウィン",
          "クリスマス",
          "お正月",
          "バレンタイン",
          "春の音楽会"
        ]
      },
      "gatepost": {
        "name": "学院の正門"
      },
      "lounge": {
        "name": "ラウンジ",
        "role": "キャラクター紹介",
        "lead": "暖炉のそばの額縁には、学院のみんながいる。ここはみんながおしゃべりしたり、くつろいだりする場所。放課後、暖炉を囲んで座れば、話は尽きない。",
        "alt": "ラウンジの室内：暖炉、チェスターフィールドソファ、深緑のウイングチェア、チェス盤とアップライトピアノ",
        "room": {
          "rumor": [
            "あのチェスを指していると認める者は誰もいないのに、駒の位置は毎日少しずつ変わっている。楕円の金の額縁にも、まだ肖像は入っていない——彼女のことを本当に知ったとき、ようやくその姿がそのうちの一枚に現れるのだ、という人もいる。暖炉の上の、何も描かれていない生成りの垂れ幕は、「まだ紹介されていないあの一人」のために空けてあるのだという。"
          ]
        },
        "planned": [
          "キャラクタープロフィール",
          "メンバー紹介"
        ]
      },
      "tour": {
        "name": "学院ツアー"
      }
    },
    "intro": {
      "lines": [
        "学院テーマのメイドカフェブランド",
        "ご主人様・お嬢様、ようこそ",
        "学院の門が、あなたのために開きます"
      ]
    },
    "tour": {
      "title": "初めての方へ。ツアーで学院を一周しよう",
      "time": "約60〜90秒"
    }
  }
}
};

