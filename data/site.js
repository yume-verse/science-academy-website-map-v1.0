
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
      "l": { "src": "assets/img/gate_leaf_l.webp", "x": 746, "y": 499, "w": 300, "h": 415, "hinge": 748 },
      "r": { "src": "assets/img/gate_leaf_r.webp", "x": 1046, "y": 499, "w": 301, "h": 415, "hinge": 1345 }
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
      "以學院為舞台的女僕咖啡品牌",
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
        "mood": [
          "走進這間房間，最先看見的是一扇已經打開的金色圓形金庫門。門後是更深一層的檔案庫，書架一排排向裡延伸，像把學院的經營秘密收在更裡面的房間。",
          "屋子兩側是深色木櫃，銅把手齊齊對好。正中央一張綠皮寫字桌，帳簿還攤在某一頁，桌角放著一架小天秤。午後的光從高窗斜進來，落在人字拼木的地板上。牆上的金色空畫框還沒放進畫，像在等一個尚未寫完的名字。"
        ],
        "todo": [
          "這裡是給投資人與合作夥伴看的房間。學院的公司簡介、品牌與商業模式、門市與展店規劃，都收在這扇金庫門後面。"
        ],
        "features": [
          "金色齒輪式圓形金庫門，門後可見檔案庫",
          "左右對稱、帶銅把手的多層檔案櫃",
          "綠皮寫字桌、攤開的帳簿與深藍精裝書",
          "黃銅檯燈，以及一架正義天秤",
          "尚未放入畫作的金色空框，與兩張深藍座椅",
          "拱頂中央的校徽圓飾，與兩側枝形吊燈"
        ],
        "rules": [
          "非公開參觀動線。僅供預約的投資人與理事會相關來訪，由學院安排帶領入內。",
          "一般來賓與學生請在地圖上改走其他建築。金庫門後的檔案，請不要自行翻閱。"
        ],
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
        "mood": [
          "這是一座挑高的雙層圖書廳。一樓正中央，一具黃銅地球儀停在深藍圓毯上，像把整個世界輕輕放在學院正中。左側長桌排列著綠罩檯燈，椅子是學院慣用的深藍絨面；右側矮櫃上，玻璃罩裡陳列著礦晶與標本。",
          "金色的移動梯靠在左側高櫃，右側則是一座黑色螺旋梯，通向二樓環廊。高窗的白簾以深藍絲帶束起，窗外是花園與遠處的塔樓。二樓欄杆正中，垂著一塊尚未刺繡的深藍布幔。"
        ],
        "todo": [
          "圖書館收藏的是這座學院的設定資料：沿革、校規、校徽由來、學院地圖、社團一覽、用語集，以及季節與傳統。想慢慢讀懂這裡的人，適合從這間房間開始。"
        ],
        "features": [
          "滿牆精裝書的雙層環廊",
          "中央黃銅地球儀與深藍圓毯",
          "綠罩檯燈與閱覽長桌",
          "玻璃罩中的礦晶與標本",
          "金色移動梯，以及通向二樓的黑色螺旋梯",
          "三扇拱窗望向花園；二樓正中的空白深藍帷幔"
        ],
        "rules": [
          "開館隨學院日間作息。請保持安靜。書籍與標本以館內閱覽為主，用語集與地圖可在館員協助下查閱。",
          "玻璃罩內的礦晶請不要觸碰。若有人問起「七大不可思議」寫在哪一冊——館員只會笑著說：那些不寫在任何一本書上。"
        ],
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
        "mood": [
          "食堂是學院裡最有人聲的地方——即使此刻長桌還空著，也聞得到木頭、鮮花與爐火的溫度。高聳的木構屋頂像一座小聖堂，正中那扇巨大的拱形彩繪玻璃裡，校徽的「S」被金葉與鈴蘭簇擁，星光從玻璃中落下。",
          "前方講台上有一張雕花長桌與深藍高背椅，像在等主持開餐的人。三列長桌鋪著白桌旗，淡粉玫瑰疏疏落落地插在淺瓶裡。左右牆面分別是石雕壁爐、風景畫，以及四幅不同顏色的直幡：藏青、深綠、赭棕與淡紫。"
        ],
        "todo": [
          "學院不供餐，但吃飯一點都不難。你可以攜帶外食進來，不收清潔費；想吃熱騰騰的餐點，學院有個神奇的方法——和隔壁的杉盒便當製所 博館店說好了，餐點就像被施了魔法一樣送過來。主餐、套餐服務與飲料，都寫在長桌上的菜單本裡。"
        ],
        "features": [
          "木構尖頂與三盞枝形吊燈",
          "校徽彩繪玻璃：S 字、金葉、鈴蘭與星芒",
          "四色直幡（藏青、綠、棕、紫），含義未載於公開資料",
          "三列長桌、深藍坐墊長椅與白桌旗",
          "左側石雕壁爐與風景畫",
          "右側高窗通向花園"
        ],
        "rules": [
          "攜帶外食完全免費，不收清潔費；只是吃完之後，請把自己的桌面整理乾淨哦。",
          "飲料由學院贈送：可樂、雪碧、咖啡與果汁，都附紙吸管。想吃主餐，跟女僕說一聲，杉盒便當製所 博館店的餐盒就會送到。",
          "取餐與入座請依現場指引。講台上的高背椅是儀式座位，日常用餐請不要坐上去。"
        ],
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
        "mood": [
          "鈴聲響起之後，這間面向玫瑰園的茶室就會亮起來。凸窗把整片花園與遠處塔樓框進室內，米白窗簾以深藍蝴蝶結束起，窗座上的靠枕繡著校徽。",
          "幾張圓桌已經擺好茶具與甜點：白瓷壺、切片蛋糕、覆盆子塔，還有一束淡粉玫瑰。牆上一幅校徽豎旗，旁邊是小小的花卉圓額。空氣裡是紅茶與花的味道。她說會在社團教室等你——推開門，第一眼看見的，就是這一桌還微微冒著熱氣的茶。"
        ],
        "todo": [
          "這裡是放課後女僕研究社的第一家店，位於台中市北區博館路88號六樓之3，2026 年 12 月試營運。店舖介紹與營業資訊，都可以在社團教室裡找到。",
          "來訪有兩種放學後可以選：在遠處看著她（一般座位），或坐進她的日常（暢飲）。每次入座 90 分鐘，細節以社團教室的公告為準。"
        ],
        "features": [
          "凸窗望向玫瑰園，以及遠處的塔樓",
          "米白窗簾與深藍蝴蝶結",
          "窗座，以及繡有校徽的靠枕",
          "三組圓桌、深藍圓背椅、茶具與甜點",
          "校徽豎旗與花卉飾板",
          "從花園斜斜鋪進來的午後光"
        ],
        "rules": [
          "放學鐘聲之後開放，採預約制。請帶著邀請函或預約紀錄來訪。",
          "在學院裡，所有的接觸都由女僕主動；來賓的手，請留在故事之外。方案與座位以當日公告與預約為準。"
        ],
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
        "mood": [
          "這是一間為儀式準備好的廳堂。兩列深藍圓背椅分向中央走道，前方不高的舞台上，深藍帷幕中央垂著校徽豎旗，左側是一架已打開琴蓋的平台鋼琴。",
          "天花板上掛著粉、米白與藏青的三角旗，像把一年的節慶預先掛好。右側牆上一字排開的空畫框，每個框上都繫著不同顏色的蝴蝶結，框裡卻還沒有名字。左側高大的窗通向花園，光會沿著走道一直鋪到舞台。"
        ],
        "todo": [
          "這裡是女僕們準備表演的地方。點舞台上的平台鋼琴，可以看學院的主題曲；點舞台，可以看女僕們的表演歌單；點牆上的年曆，可以看學院一整年的活動；坐進觀眾席，可以看活動報名的方式。抬頭點一點三角旗，還能聽到學院裡的小傳聞。"
        ],
        "features": [
          "低舞台、深藍帷幕與校徽豎旗",
          "打開琴蓋的平台鋼琴",
          "粉、米白與藏青的三角旗",
          "兩列深藍禮椅與中央走道",
          "右側空畫框，框上繫著彩色蝴蝶結",
          "左側高窗望向花園"
        ],
        "rules": [
          "平時可作為排練與參觀；正式活動依學年行事曆開放入場。活動期間請依引導入座，舞台與鋼琴僅供當次節目使用。",
          "空畫框會在對應的儀式前寫上名字，請不要自行放置物品。"
        ],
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
      "lead": "壁爐旁的相框裡，是學院裡的大家。",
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
        "mood": [
          "交誼廳是壁爐還醒著的地方。深棕的切斯特菲爾沙發圍著低桌，桌上的西洋棋正下到一半；對面是兩張深綠天鵝絨翼椅，像在等一個願意坐下來聽故事的人。壁爐架上有一座小座鐘，火焰穩穩地燒著。",
          "左側是一架直立鋼琴與藍墊琴凳，牆上一字排開的橢圓空框，還沒放進肖像。壁爐上方掛著三幅豎旗，中間那幅是素色米白。右側窗邊有書桌與綠罩檯燈，窗外是花園。深藍與金色花紋的地毯，把整間屋子收成一個可以慢慢說話的午後。"
        ],
        "todo": [
          "交誼廳是認識學院裡的人的地方。社員們的角色檔案，就掛在壁爐旁的橢圓相框裡。你可以坐在壁爐邊，先從一個人的故事開始讀。"
        ],
        "features": [
          "燃燒中的壁爐，以及架上的小座鐘",
          "深棕切斯特菲爾沙發與深藍靠枕",
          "深綠天鵝絨翼椅與花毯",
          "尚未下完的西洋棋",
          "左側直立鋼琴",
          "橢圓金框（尚空）、三幅豎旗，以及窗邊書桌與綠罩燈"
        ],
        "rules": [
          "下課後與來訪時段開放，適合慢慢坐、翻角色檔案，或與社員聊天。請把談話音量放柔和，壁爐附近也請小心火苗。",
          "棋盤上的棋子請維持原狀，除非你是被邀請接手那一局的人。"
        ],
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
      "head": { "zh": "其他地圖，待開放", "en": "More maps, coming soon", "ja": "ほかの地図は、近日公開" },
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
          "mood": [
            "Step into this room and the first thing you see is a round golden vault door, already standing open. Behind it lies a deeper archive, its shelves running back row after row, as if the academy's business secrets were kept in a room further in still.",
            "Dark wooden cabinets line both sides, their brass handles in neat rows. In the very center stands a green leather-topped writing desk, a ledger still lying open at some page, a small set of scales at its corner. Afternoon light slants in through the high windows and falls across the herringbone parquet floor. The empty golden frame on the wall holds no painting yet, as if waiting for a name not yet fully written."
          ],
          "todo": [
            "This is the room for investors and partners. The academy's company profile, brand and business model, and store and expansion plans are all kept behind this vault door."
          ],
          "features": [
            "A round golden vault door with a gear-like wheel, the archive visible beyond it",
            "Symmetrical banks of filing drawers with brass handles, left and right",
            "A green leather-topped writing desk, an open ledger and navy hardbound books",
            "A brass desk lamp and a set of scales of justice",
            "An empty golden frame still waiting for its painting, and two navy chairs",
            "A crest medallion at the center of the vaulted ceiling, with chandeliers on either side"
          ],
          "rules": [
            "Not on the public visiting route. The Vault is open only to investors with an appointment and to visitors on board business, who are shown in by the academy.",
            "Other guests and students are asked to choose another building on the map. Please do not look through the files behind the vault door on your own."
          ],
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
          "mood": [
            "This is a lofty, two-story library hall. At the very center of the ground floor, a brass globe rests on a round navy rug, as if the whole world had been set down gently in the middle of the academy. Green-shaded lamps line the long tables on the left, where the chairs are upholstered in the academy's customary navy velvet; on the low cabinets to the right, crystals and specimens are displayed under glass.",
            "A golden rolling ladder leans against the tall shelves on the left, while on the right a black spiral staircase leads up to the second-floor gallery. The white curtains of the tall windows are tied back with navy ribbons; beyond them lie the garden and a distant tower. From the center of the upper railing hangs a navy cloth, not yet embroidered."
          ],
          "todo": [
            "The Library keeps the academy's world and lore: its history, the school rules, the origin of the crest, the academy map, the club directory, the glossary, and its seasons and traditions. If you would like to come to understand this place slowly, this room is a good place to begin."
          ],
          "features": [
            "A two-tier gallery, its walls lined with hardbound books",
            "A brass globe at the center, on a round navy rug",
            "Green-shaded lamps and long reading tables",
            "Crystals and specimens under glass",
            "A golden rolling ladder, and a black spiral staircase to the second floor",
            "Three arched windows looking onto the garden; a blank navy hanging at the center of the second floor"
          ],
          "rules": [
            "The Library keeps the academy's daytime hours. Please stay quiet. Books and specimens are for reading and viewing inside the Library; the glossary and the maps can be consulted with a librarian's help.",
            "Please do not touch the crystals under glass. And if anyone asks which volume the “Seven Mysteries” are written in — the librarian will only smile and say: those are not written in any book."
          ],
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
          "mood": [
            "The canteen is the liveliest place in the academy — even now, with the long tables still empty, you can smell the warmth of wood, fresh flowers and the hearth. The soaring timber roof is like a small chapel, and in the great arched stained-glass window at its center, the “S” of the crest is wreathed in golden leaves and lilies of the valley, starlight falling through the glass.",
            "On the dais at the front stand a carved long table and a navy high-backed chair, as if waiting for whoever will open the meal. Three rows of long tables are laid with white runners, with pale pink roses arranged here and there in shallow vases. The walls to the left and right hold a carved stone fireplace, landscape paintings, and four banners, each a different color: navy, deep green, russet brown and pale purple."
          ],
          "todo": [
            "The academy serves no food of its own, but eating here is easy. You are welcome to bring your own food, and there is no cleaning fee. For a hot meal, the academy has a magical method: a standing arrangement with Shan He Bento next door, whose boxed meals arrive as if by magic. Mains, set services and drinks are all in the menu books on the long tables."
          ],
          "features": [
            "A pitched timber roof and three chandeliers",
            "The stained-glass crest: the letter S, golden leaves, lilies of the valley and starbursts",
            "Banners in four colors (navy, green, brown, purple); their meaning is not given in any public record",
            "Three rows of long tables, benches with navy cushions, and white table runners",
            "A carved stone fireplace and landscape paintings on the left",
            "Tall windows on the right, opening onto the garden"
          ],
          "rules": [
            "Outside food is welcome, with no cleaning fee — just tidy your own table when you finish, please.",
            "Drinks are on the academy: cola, Sprite, coffee and juice, each with a paper straw. For a main, just tell a maid, and a boxed meal from Shan He Bento (Boguan) will be brought over.",
            "Please follow the directions on site when collecting your meal and taking a seat. The high-backed chair on the dais is a ceremonial seat; please do not sit in it during everyday meals."
          ],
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
        "name": "Club Room",
        "role": "After-School Maid Research Club · The First Store",
        "lead": "The clubroom after school — the academy's first store is right here.",
        "alt": "Inside the Club Room: a tea room facing the rose garden, a bay-window seat, round tables set with tea things and sweets",
        "room": {
          "mood": [
            "Once the bell has rung, this tea room facing the rose garden lights up. The bay window frames the whole garden and the distant tower into the room; the cream curtains are tied back with navy bows, and the cushions on the window seat are embroidered with the crest.",
            "A few round tables are already set with tea things and sweets: a white porcelain pot, slices of cake, raspberry tarts, and a bunch of pale pink roses. A crest banner hangs on the wall, with a small floral medallion beside it. The air smells of black tea and flowers. She said she would be waiting for you in the clubroom — push the door open, and the first thing you see is this table of tea, still faintly steaming."
          ],
          "todo": [
            "This is the first store of the After-School Maid Club, at 6F-3, No. 88 Boguan Rd., North District, Taichung — trial opening in December 2026. Shop details and visitor information are all in the clubroom.",
            "There are two kinds of after-school visit to choose from: watching her from a distance (regular seat), or taking a seat in her everyday life (free-flow drinks). Each seating lasts 90 minutes; see the clubroom notices for details."
          ],
          "features": [
            "A bay window looking onto the rose garden and the distant tower",
            "Cream curtains with navy bows",
            "A window seat, with cushions embroidered with the crest",
            "Three round tables with navy round-backed chairs, tea things and sweets",
            "A crest banner and a floral plaque",
            "Afternoon light slanting in from the garden"
          ],
          "rules": [
            "Open after the end-of-school bell, by reservation only. Please bring your invitation or your reservation record when you visit.",
            "Within the academy, all contact is initiated by the maids; guests are asked to keep their hands outside the story. Plans and seating follow the day's notices and your reservation."
          ],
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
          "mood": [
            "This is a hall made ready for ceremony. Two blocks of navy round-backed chairs part on either side of a central aisle; on the low stage ahead, a crest banner hangs at the center of the navy curtains, and to the left stands a grand piano with its lid already raised.",
            "Pennants in pink, cream and navy hang from the ceiling, as if a whole year of festivals had been strung up in advance. Along the right-hand wall runs a row of empty frames, each tied with a bow of a different color, yet none of them holds a name. The tall windows on the left open onto the garden, and the light runs along the aisle all the way to the stage."
          ],
          "todo": [
            "This is where the maids get ready to perform. Tap the grand piano on the stage for the academy's theme songs; tap the stage for the maids' performance setlists; tap the calendar on the wall for the academy's year of events; take a seat in the audience to see how to sign up for events. And tap the bunting overhead for a little academy gossip."
          ],
          "features": [
            "A low stage, navy curtains and a crest banner",
            "A grand piano with its lid raised",
            "Pennants in pink, cream and navy",
            "Two blocks of navy ceremonial chairs and a central aisle",
            "Empty frames on the right, each tied with a colored bow",
            "Tall windows on the left, looking onto the garden"
          ],
          "rules": [
            "On ordinary days the hall can be used for rehearsals and visits; for formal events, admission follows the academic calendar. During events, please take your seat as guided; the stage and the piano are for that program only.",
            "Names will be written into the empty frames before the ceremony each one belongs to; please do not place anything in them yourself."
          ],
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
        "lead": "In the frames by the fireplace — everyone who lives in this academy.",
        "alt": "Inside the Lounge: a fireplace, Chesterfield sofas, deep green wing chairs, a chess set and an upright piano",
        "room": {
          "mood": [
            "The Lounge is where the fireplace is still awake. Dark brown Chesterfield sofas gather around a low table, where a game of chess stands half played; across from them are two deep green velvet wing chairs, as if waiting for someone willing to sit down and listen to a story. A small clock sits on the mantelpiece, and the fire burns steadily.",
            "On the left are an upright piano and a stool with a blue cushion; the oval frames lined up along the wall hold no portraits yet. Three banners hang above the fireplace, the middle one a plain cream. By the windows on the right are writing desks with green-shaded lamps, and outside lies the garden. A carpet patterned in navy and gold gathers the whole room into an afternoon made for unhurried talk."
          ],
          "todo": [
            "The Lounge is where you get to know the people of the academy. The members' profiles hang in the oval frames by the fireplace. Sit down by the fire and begin with one person's story."
          ],
          "features": [
            "A lit fireplace, with a small clock on the mantelpiece",
            "Dark brown Chesterfield sofas with navy cushions",
            "Deep green velvet wing chairs and a floral carpet",
            "A game of chess, not yet finished",
            "An upright piano on the left",
            "Oval gilt frames (still empty), three banners, and window-side desks with green-shaded lamps"
          ],
          "rules": [
            "Open after class and during visiting hours — a good place to sit a while, leaf through the character profiles, or chat with the club members. Please keep your voices soft, and mind the flames near the fireplace.",
            "Please leave the pieces on the chessboard as they are — unless you are the one who has been invited to take over the game."
          ],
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
        "A maid café brand set in an academy",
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
          "mood": [
            "この部屋に足を踏み入れると、まず目に入るのは、すでに開かれた金色の円形の金庫扉。その奥にはさらに深い書庫があり、書架が列をなして奥へと続いている。まるで学院の経営の秘密を、もうひとつ奥の部屋にしまい込んでいるかのようだ。",
            "部屋の両側には濃い色の木製キャビネットが並び、真鍮の取っ手がきちんと揃っている。中央には緑の革張りの書き物机。帳簿はあるページを開いたままで、机の隅には小さな天秤が置かれている。午後の光が高窓から斜めに差し込み、ヘリンボーン張りの床に落ちる。壁の金色の額縁にはまだ絵が入っておらず、書きかけの名前を待っているかのようだ。"
          ],
          "todo": [
            "ここは投資家とパートナーの皆さまに向けた部屋です。学院の会社概要、ブランドとビジネスモデル、店舗・出店計画は、この金庫の扉の向こうに収められています。"
          ],
          "features": [
            "歯車式の金色の円形金庫扉。奥には書庫が見える",
            "左右対称に並ぶ、真鍮の取っ手付きの多段書類棚",
            "緑の革張りの書き物机、開かれた帳簿、濃紺の上製本",
            "真鍮の卓上ランプと、正義の天秤",
            "まだ絵の入っていない金色の額縁と、濃紺の椅子が二脚",
            "ヴォールト天井の中央に校章のメダリオン、その両脇にシャンデリア"
          ],
          "rules": [
            "一般公開の見学ルートには含まれていません。ご予約のある投資家の方と理事会関係のご来訪に限り、学院がご案内してお入りいただきます。",
            "一般のお客さまと生徒の皆さんは、マップでほかの建物へお進みください。金庫扉の奥の書類を、ご自身でご覧になることはご遠慮ください。"
          ],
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
          "mood": [
            "ここは吹き抜けの二層の図書ホール。一階の中央では、真鍮の地球儀が濃紺の丸いラグの上に据えられている。まるで世界をまるごと、学院の真ん中にそっと置いたかのようだ。左手の長机には緑のシェードの卓上ランプが並び、椅子は学院でおなじみの濃紺のベルベット張り。右手の低い棚の上では、ガラスケースの中に鉱物の結晶と標本が飾られている。",
            "金色の移動式はしごが左手の高い書架に立てかけられ、右手には黒い螺旋階段が二階の回廊へと続いている。高窓の白いカーテンは濃紺のリボンで束ねられ、窓の外には庭園と遠くの塔が見える。二階の手すりの中央には、まだ刺繍の入っていない濃紺の布が掛かっている。"
          ],
          "todo": [
            "図書館に収められているのは、この学院の設定資料です。沿革、校則、校章の由来、学院マップ、部活一覧、用語集、そして季節と伝統。この場所をゆっくり読み解きたい方は、この部屋から始めるのがおすすめです。"
          ],
          "features": [
            "壁一面に上製本が並ぶ二層の回廊",
            "中央の真鍮の地球儀と、濃紺の丸いラグ",
            "緑のシェードの卓上ランプと、閲覧用の長机",
            "ガラスケースに収められた鉱物の結晶と標本",
            "金色の移動式はしごと、二階へ続く黒い螺旋階段",
            "庭園を望む三つのアーチ窓。二階中央に掛かる、無地の濃紺の布"
          ],
          "rules": [
            "開館時間は学院の日中の時間割に合わせています。館内ではお静かにお願いします。書籍と標本は館内での閲覧が基本です。用語集とマップは、司書のお手伝いのもとでご覧いただけます。",
            "ガラスケースの中の鉱物には手を触れないでください。「七不思議」はどの本に書いてあるのかと尋ねても——司書は笑ってこう答えるだけです。あれは、どの本にも書かれていませんよ、と。"
          ],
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
          "mood": [
            "食堂は、学院でいちばん人の声がにぎやかな場所。長テーブルがまだ空いている今も、木と生花と暖炉のぬくもりが香ってくる。高くそびえる木組みの屋根は小さな聖堂のようで、中央の大きなアーチ形のステンドグラスでは、校章の「S」が金の葉とスズランに囲まれ、ガラスから星の光がこぼれ落ちる。",
            "正面の壇上には、彫刻をほどこした長テーブルと濃紺のハイバックチェアが置かれ、食事の始まりを告げる人を待っているかのよう。三列の長テーブルには白いテーブルランナーが敷かれ、淡いピンクのバラが浅い花瓶にぽつぽつと生けられている。左右の壁には、石彫りの暖炉と風景画、そして色の異なる四枚の垂れ幕——紺、深緑、赤茶、淡い紫。"
          ],
          "todo": [
            "学院に給食はありませんが、食事に困ることはありません。お持ち込みは自由で、清掃料もかかりません。温かい食事がほしいときは、魔法のような方法があります——隣の杉盒便當製所 博館店と約束していて、お弁当が魔法みたいに届くのです。メイン、セットサービス、ドリンクは、長テーブルのメニューブックに。"
          ],
          "features": [
            "木組みの尖り屋根と、三基のシャンデリア",
            "校章のステンドグラス：Sの文字、金の葉、スズラン、星のきらめき",
            "四色の垂れ幕（紺・緑・茶・紫）。その意味は公開資料に記されていない",
            "三列の長テーブル、濃紺のクッションのベンチ、白いテーブルランナー",
            "左手に石彫りの暖炉と風景画",
            "右手の高窓は庭園へと続く"
          ],
          "rules": [
            "お持ち込みは無料で、清掃料もかかりません。食べ終わったら、自分のテーブルをきれいに片づけてくださいね。",
            "ドリンクは学院からの贈り物です。コーラ、スプライト、コーヒー、ジュースに、紙ストロー付き。メインがほしいときは、メイドに声をかけてください。杉盒便當製所 博館店のお弁当が届きます。",
            "お料理の受け取りとご着席は、その場の案内に従ってください。壇上のハイバックチェアは儀式用の席です。ふだんのお食事ではお座りにならないようお願いします。"
          ],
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
          "mood": [
            "チャイムが鳴ると、バラ園に面したこのティールームに明かりが灯る。出窓は庭園と遠くの塔をまるごと室内に切り取り、生成りのカーテンは濃紺の蝶結びのリボンで束ねられている。窓辺のベンチのクッションには、校章の刺繍。",
            "いくつかの丸テーブルには、もうティーセットとスイーツが並んでいる。白磁のポット、カットケーキ、ラズベリーのタルト、そして淡いピンクのバラの花束。壁には校章の垂れ幕が掛かり、その隣には小さな花の飾り額。空気には紅茶と花の香りが漂う。彼女は部室で待っていると言っていた——扉を開けて最初に目に入るのは、まだほのかに湯気を立てている、このテーブルのお茶だ。"
          ],
          "todo": [
            "ここは放課後メイド研究会の一号店です。台中市北区博館路88号6階之3、2026年12月にプレオープン。店舗紹介と営業情報は、部室の中でご覧いただけます。",
            "ご来店では、二つの放課後からお選びいただけます。遠くから彼女を見守る（通常席）、または彼女の日常に腰を下ろす（飲み放題）。1回90分、詳しくは部室のお知らせをご覧ください。"
          ],
          "features": [
            "バラ園と遠くの塔を望む出窓",
            "生成りのカーテンと、濃紺の蝶結びのリボン",
            "窓辺のベンチと、校章を刺繍したクッション",
            "三組の丸テーブル、濃紺の丸い背もたれの椅子、ティーセットとスイーツ",
            "校章の垂れ幕と、花の飾り額",
            "庭園から斜めに差し込む午後の光"
          ],
          "rules": [
            "放課後のチャイムが鳴ってから開放します。予約制です。招待状またはご予約の記録をお持ちのうえ、お越しください。",
            "学院では、ふれあいはすべてメイドの側から。お客さまの手は、どうか物語の外に置いたままで。プランとお席は、当日のお知らせとご予約の内容に準じます。"
          ],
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
          "mood": [
            "ここは、式典のために整えられた広間。濃紺の丸い背もたれの椅子が中央の通路をはさんで二列に並び、正面の低い舞台では、濃紺のカーテンの中央に校章の垂れ幕が掛かっている。左手には、すでに蓋を開けたグランドピアノ。",
            "天井にはピンク、生成り、紺の三角旗が渡され、一年分の祝祭をあらかじめ飾りつけてあるかのよう。右手の壁には空の額縁が一列に並び、それぞれに色の違う蝶結びのリボンが結ばれているが、中にはまだ名前がない。左手の背の高い窓は庭園へと続き、光は通路に沿って舞台まで伸びていく。"
          ],
          "todo": [
            "ここはメイドたちが公演の準備をする場所。ステージのグランドピアノを押すと学院のテーマソング、ステージを押すとメイドたちの演目リスト、壁の年間予定を押すと学院の一年の行事が見られます。客席に座れば、イベントへの参加申し込みも確認できます。天井のガーランドを押すと、学院の小さなうわさ話も聞けます。"
          ],
          "features": [
            "低い舞台、濃紺のカーテン、校章の垂れ幕",
            "蓋を開けたグランドピアノ",
            "ピンク、生成り、紺の三角旗",
            "二列に並ぶ濃紺の式典用の椅子と、中央の通路",
            "右手に並ぶ空の額縁と、そこに結ばれた色とりどりのリボン",
            "庭園を望む左手の高窓"
          ],
          "rules": [
            "ふだんはリハーサルや見学にご利用いただけます。正式な行事は、学年の行事予定に沿ってご入場いただけます。行事の間は案内に従ってご着席ください。舞台とピアノは、その回の演目専用です。",
            "空の額縁には、それぞれの式典の前に名前が書き入れられます。ご自身で物を置かないようお願いします。"
          ],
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
        "name": "談話室",
        "role": "キャラクター紹介",
        "lead": "暖炉のそばの額縁には、学院のみんながいる。",
        "alt": "談話室の室内：暖炉、チェスターフィールドソファ、深緑のウイングチェア、チェス盤とアップライトピアノ",
        "room": {
          "mood": [
            "談話室は、暖炉がまだ起きている場所。濃い茶色のチェスターフィールドソファがローテーブルを囲み、卓上のチェスは対局の途中。向かいには深緑のベルベットのウイングチェアが二脚、腰を下ろして物語に耳を傾けてくれる誰かを待っているかのようだ。マントルピースの上には小さな置き時計があり、炎は静かに燃えつづけている。",
            "左手にはアップライトピアノと青いクッションのピアノ椅子。壁に一列に並ぶ楕円の額縁には、まだ肖像が入っていない。暖炉の上には三枚の垂れ幕が掛かり、真ん中の一枚は無地の生成り。右手の窓辺には書き物机と緑のシェードの卓上ランプがあり、窓の外は庭園。濃紺と金の模様の絨毯が、部屋全体を、ゆっくり語り合える午後へとまとめている。"
          ],
          "todo": [
            "談話室は、学院の人たちと知り合う場所です。メンバーのプロフィールは、暖炉のそばの楕円の額縁に掛かっています。暖炉のそばに腰かけて、まずは誰かひとりの物語から読んでみてください。"
          ],
          "features": [
            "火の入った暖炉と、マントルピースの小さな置き時計",
            "濃い茶色のチェスターフィールドソファと、濃紺のクッション",
            "深緑のベルベットのウイングチェアと、花模様の絨毯",
            "まだ決着のついていないチェス",
            "左手のアップライトピアノ",
            "楕円の金の額縁（まだ空）、三枚の垂れ幕、窓辺の書き物机と緑のシェードのランプ"
          ],
          "rules": [
            "授業のあとと来訪の時間帯に開放しています。ゆっくり腰かけたり、キャラクタープロフィールをめくったり、メンバーとおしゃべりしたりするのにぴったりです。お話の声はやわらかめに。暖炉の近くでは、火にもお気をつけください。",
            "チェス盤の駒はそのままにしておいてください。あなたが、その一局を引き継ぐよう招かれた人でないかぎりは。"
          ],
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
        "学院を舞台にしたメイドカフェブランド",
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

