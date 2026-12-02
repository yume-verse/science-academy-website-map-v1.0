
// 室內互動設定檔：每個房間可以點的物件（熱點）與點開後的內容。改室內互動只改這個檔。
//
// rooms.<房間id>
//   building  這個房間屬於地圖上的哪一棟（對應 site.js buildings 的 id）
//   base      熱點座標用的圖片尺寸（像素）；r:[x, y, 寬, 高] 都是這張圖上的像素位置
//   scene     這間自己的場景圖（只有本館新增的三間需要；其他房間沿用 site.js 的 scene）
//   name／role／lead  房間名稱、用途、一句介紹（沒寫就沿用 site.js 的建築文字）
//   info      「房間介紹」的段落（沒寫就沿用 site.js 的 room 五區塊）
//   props     畫在場景上的小道具（目前只有食堂桌上的菜單本），x、y、w 是像素
//   spots     熱點；panel 是點開後的內容，type 有：
//             doc（一般內容）、menu（菜單本）、tabs（抽屜／書本／分頁）、calendar（年曆）、
//             profiles（人物）、form（投單表單）、ig（IG 九宮格）、block（沿用 site.js 的房間文字）
//   chars     站在房間裡的女僕：src 圖檔、x 腳底中心、y 腳底位置、h 身高（都是像素）、ar 圖片寬高比、
//             from 進場方向（'l' 或 'r'）、line 打招呼的台詞、actions 台詞下方的按鈕（spot＝打開同房間的物件）
//
// 文字都是 {zh, en, ja}；只寫 zh 時，其他語言會顯示中文。
// 【待填】＝正式資料尚未提供，請勿自行填寫數字、地址、價格。
window.SITE_ROOMS = {
  // 一棟有多個房間時，房間的順序（會顯示成上方的分頁）
  buildings: { vault: ['vault', 'admission', 'discipline', 'news'] },

  ui: {
    hint: { zh: '點點看房間裡發光的地方', en: 'Tap the glowing spots in the room', ja: '部屋の光っているところをタップしてみてね' },
    info: { zh: '房間介紹', en: 'About this room', ja: 'この部屋について' },
    list: { zh: '可以看的東西', en: 'Things to look at', ja: '見どころ一覧' },
    close: { zh: '關閉', en: 'Close', ja: '閉じる' },
    sample: { zh: '內容皆為示意，待定稿', en: 'Sample content, not final', ja: '内容はサンプルです（確定前）' },
    soon: { zh: '準備中', en: 'Coming soon', ja: '準備中' },
    price: { zh: 'NT$ —', en: 'NT$ —', ja: 'NT$ —' },
    priceNote: { zh: '價格待定', en: 'Prices to be announced', ja: '価格は未定です' },
    hall: { zh: '本館', en: 'Main Hall', ja: '本館' },
    submit: { zh: '投出報名表', en: 'Submit application', ja: '応募用紙を投函する' },
    formOff: { zh: '表單尚未開放：按下送出不會傳出任何資料。', en: 'This form is not open yet. Nothing will be sent.', ja: 'フォームはまだ受付前です。送信してもデータは送られません。' },
    formMissing: { zh: '請填寫標有 * 的欄位，並勾選年滿 18 歲。', en: 'Please fill in the fields marked * and confirm you are 18 or older.', ja: '＊の項目を入力し、18歳以上であることにチェックしてください。' },
    igOpen: { zh: '前往學院 Instagram（準備中）', en: 'Open our Instagram (coming soon)', ja: '学院の Instagram へ（準備中）' },
    igNote: { zh: '正式上線後，照片牆會自動顯示 IG 最新九則貼文。', en: 'Once live, this wall will show our nine latest Instagram posts.', ja: '公開後は、Instagram の最新9件が自動で表示されます。' },
    go: { zh: '前往', en: 'Go to', ja: '移動：' },
    pickMonth: { zh: '選一個月份', en: 'Pick a month', ja: '月を選んでね' },
    maidName: { zh: '小希', en: 'Xiaoxi', ja: 'シャオシー' },
    talk: { zh: '和她說話', en: 'Talk to her', ja: '話しかける' }
  },

  rooms: {
    /* ───────── 本館：金庫 ───────── */
    vault: {
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_key.webp', ar: 0.667, x: 430, y: 938, h: 610, from: 'l',
        line: { zh: '這裡是學院的金庫。帳簿跟鑰匙，都由小希保管喔。', en: 'This is the academy vault. Xiaoxi keeps the ledger — and the key.', ja: 'ここは学院の金庫。帳簿と鍵は、シャオシーが預かっているよ。' },
        actions: [{ label: { zh: '看投資資料', en: 'Investor files', ja: '投資資料を見る' }, spot: 'door' }] }],
      name: { zh: '金庫', en: 'Vault', ja: '金庫' },
      role: { zh: '投資人', en: 'Investors', ja: '投資家の方へ' },
      spots: [
        { id: 'door', r: [655, 190, 650, 365], label: { zh: '金庫門', en: 'Vault door', ja: '金庫の扉' },
          panel: { type: 'tabs', style: 'drawers', title: { zh: '投資資料庫', en: 'Investor files', ja: '投資資料庫' },
            tabs: [
              { label: { zh: '公司簡介', en: 'Company', ja: '会社概要' },
                body: [{ zh: '希恩絲學院是以「學院」為世界觀的女僕咖啡品牌，第一家店為「放課後女僕研究社」。', en: 'Science Academy is a maid café brand set in an academy world. Our first shop is the After-School Maid Club.', ja: '希恩絲学院は「学院」を世界観にしたメイドカフェブランドです。一号店は「放課後メイド研究会」。' }],
                list: [{ zh: '公司名稱：夢次元股份有限公司', en: 'Company name: Yume Verse Co., Ltd.', ja: '会社名：夢次元株式会社' }, { zh: '成立時間：【待填】', en: 'Founded: [TBD]', ja: '設立：【未定】' }, { zh: '所在地：台中市北區博館路88號六樓之3', en: 'Location: 6F-3, No. 88 Boguan Rd., North District, Taichung', ja: '所在地：台中市北区博館路88号6階之3' }] },
              { label: { zh: '品牌與商業模式', en: 'Brand & model', ja: 'ブランドとビジネスモデル' },
                list: [{ zh: '門市餐飲：學院主題女僕咖啡', en: 'Café: academy-themed maid café', ja: '店舗飲食：学院テーマのメイドカフェ' }, { zh: '角色 IP：學院角色與周邊商品', en: 'Character IP and merchandise', ja: 'キャラクター IP とグッズ' }, { zh: '季節活動與會員經營', en: 'Seasonal events and membership', ja: '季節イベントと会員運営' }],
                note: { zh: '詳細內容【待填】', en: 'Details [TBD]', ja: '詳細【未定】' } },
              { label: { zh: '門市與展店規劃', en: 'Shops & expansion', ja: '店舗と出店計画' },
                body: [{ zh: '第一家店：放課後女僕研究社（台中實驗店，籌備中）。後續展店規劃：台中旗艦店、台北分校、高雄分校、大阪分校。', en: 'First shop: the After-School Maid Club (Taichung pilot shop, in preparation). Planned next: a Taichung flagship, then Taipei, Kaohsiung and Osaka branches.', ja: '一号店：放課後メイド研究会（台中実験店、準備中）。今後の出店計画：台中旗艦店、台北分校、高雄分校、大阪分校。' }] },
              { label: { zh: '營運數據', en: 'Key figures', ja: '運営データ' },
                list: [{ zh: '月來客數：【待填】', en: 'Monthly visitors: [TBD]', ja: '月間来客数：【未定】' }, { zh: '回訪率：【待填】', en: 'Return rate: [TBD]', ja: 'リピート率：【未定】' }, { zh: '平均客單價：【待填】', en: 'Average spend: [TBD]', ja: '平均客単価：【未定】' }],
                note: { zh: '數字由公司提供後更新，網站不自行填寫。', en: 'Figures will be added once provided by the company.', ja: '数値は会社から提供され次第更新します。' } }
            ] } },
        { id: 'ledger', r: [712, 585, 235, 50], label: { zh: '攤開的帳簿', en: 'Open ledger', ja: '開いた帳簿' },
          panel: { type: 'doc', title: { zh: '理事長的話', en: 'A word from the chair', ja: '理事長のことば' },
            body: [{ zh: '【待填】給投資人與合作夥伴的一段話。', en: '[TBD] A message to investors and partners.', ja: '【未定】投資家・パートナーの皆さまへのメッセージ。' }] } },
        { id: 'cab_l', r: [0, 215, 320, 485], label: { zh: '左側檔案櫃', en: 'Left cabinet', ja: '左のキャビネット' },
          panel: { type: 'doc', title: { zh: '投資簡報下載', en: 'Investor deck', ja: '投資資料のダウンロード' },
            body: [{ zh: '投資簡報與財務摘要將放在這裡供下載。', en: 'Our investor deck and financial summary will be available here.', ja: '投資資料と財務サマリーはここからダウンロードできるようになります。' }],
            actions: [{ label: { zh: '下載簡報', en: 'Download deck', ja: '資料をダウンロード' }, soon: true }] } },
        { id: 'cab_r', r: [1355, 215, 317, 485], label: { zh: '右側檔案櫃', en: 'Right cabinet', ja: '右のキャビネット' },
          panel: { type: 'doc', title: { zh: '媒體報導', en: 'Press', ja: 'メディア掲載' },
            body: [{ zh: '【待填】媒體報導與合作紀錄。', en: '[TBD] Press coverage and partnerships.', ja: '【未定】メディア掲載とコラボ実績。' }] } },
        { id: 'frame', r: [372, 218, 243, 222], label: { zh: '空著的金色畫框', en: 'Empty gold frame', ja: '空の金の額縁' },
          panel: { type: 'doc', title: { zh: '投資洽詢', en: 'Investor contact', ja: '投資のお問い合わせ' },
            body: [{ zh: '這個畫框還空著，等著下一位合作夥伴。', en: 'This frame is still empty, waiting for our next partner.', ja: 'この額縁はまだ空いています。次のパートナーを待っています。' }],
            list: [{ zh: '洽詢信箱：yume.verse.studio@gmail.com', en: 'Email: yume.verse.studio@gmail.com', ja: 'メール：yume.verse.studio@gmail.com' }, { zh: '聯絡窗口：【待填】', en: 'Contact person: [TBD]', ja: '担当：【未定】' }] } },
        { id: 'scales', r: [562, 515, 95, 105], label: { zh: '天秤', en: 'Scales', ja: '天秤' },
          panel: { type: 'block', key: 'rumor' } }
      ]
    },

    /* ───────── 本館：招生處 ───────── */
    admission: {
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_letter.webp', ar: 0.494, x: 515, y: 935, h: 600, from: 'l',
        line: { zh: '這封邀請函給你——要不要一起加入學院？', en: 'This invitation is for you. Would you like to join the academy?', ja: 'この招待状、あなたに。いっしょに学院に入らない？' },
        actions: [{ label: { zh: '填寫投單', en: 'Apply', ja: '応募する' }, spot: 'box' }, { label: { zh: '招募條件', en: 'Requirements', ja: '募集要項' }, spot: 'papers' }] }],
      scene: { src: 'assets/img/room_admission-1280.webp', srcLarge: 'assets/img/room_admission.webp', width: 1672, height: 941,
        alt: { zh: '招生處室內：弧形接待櫃台、投單箱、女僕制服人台與簡介架', en: 'Admissions office: curved reception desk, application box, maid uniform on a mannequin, brochure rack', ja: '入学受付：弧形の受付カウンター、投函箱、メイド服のトルソー、パンフレット棚' } },
      name: { zh: '招生處', en: 'Admissions', ja: '入学受付' },
      role: { zh: '女僕招募', en: 'Maid recruitment', ja: 'メイド募集' },
      lead: { zh: '想成為學院的一員嗎？把報名表投進藏青色的投單箱吧。', en: 'Want to join the academy? Drop your application into the navy box.', ja: '学院の一員になりませんか？紺色の投函箱に応募用紙をどうぞ。' },
      info: [{ zh: '本館的招生處，負責學院的女僕招募。櫃台上有報名表與小鈴鐺，左邊人台穿著學院制服，右邊是投單箱與招生簡介。', en: 'The admissions office handles maid recruitment. Application forms and a little bell sit on the desk; the uniform is on the mannequin, and the application box and brochures are on the right.', ja: '本館の入学受付では、メイドの募集をしています。カウンターには応募用紙と呼び鈴、左のトルソーには制服、右には投函箱とパンフレットがあります。' }],
      spots: [
        { id: 'box', r: [1195, 495, 190, 295], label: { zh: '投單箱', en: 'Application box', ja: '投函箱' }, primary: true,
          panel: { type: 'form', title: { zh: '女僕投單', en: 'Maid application', ja: 'メイド応募フォーム' },
            intro: { zh: '填好後投進箱子，招生處會用你留下的方式聯絡你。這張表不需要照片或證件，面試時再當面確認。', en: 'Fill this in and drop it in the box. We will contact you using the details you leave. No photos or ID needed here; we confirm those in person at the interview.', ja: '記入して投函してください。いただいた連絡先にご連絡します。写真や身分証は不要です。面接のときに確認します。' },
            fields: [
              { name: 'nick', type: 'text', required: true, label: { zh: '稱呼（暱稱也可以）', en: 'Name (nickname is fine)', ja: 'お名前（ニックネーム可）' } },
              { name: 'email', type: 'email', required: true, label: { zh: '聯絡 Email', en: 'Email', ja: 'メールアドレス' } },
              { name: 'phone', type: 'tel', label: { zh: '聯絡電話（選填）', en: 'Phone (optional)', ja: '電話番号（任意）' } },
              { name: 'job', type: 'select', label: { zh: '想應徵的工作', en: 'Position', ja: '希望の仕事' },
                options: [{ zh: '女僕（外場服務）', en: 'Maid (floor service)', ja: 'メイド（ホール）' }, { zh: '廚房', en: 'Kitchen', ja: 'キッチン' }, { zh: '活動企劃', en: 'Event planning', ja: 'イベント企画' }] },
              { name: 'time', type: 'checks', label: { zh: '可以上班的時段', en: 'When can you work?', ja: '勤務できる時間帯' },
                options: [{ zh: '平日白天', en: 'Weekday daytime', ja: '平日昼' }, { zh: '平日晚上', en: 'Weekday evening', ja: '平日夜' }, { zh: '週末', en: 'Weekends', ja: '週末' }] },
              { name: 'note', type: 'textarea', label: { zh: '想對我們說的話', en: 'Anything you would like to tell us', ja: 'ひとこと' } },
              { name: 'adult', type: 'check', required: true, label: { zh: '我已年滿 16 歲', en: 'I am 16 or older', ja: '16歳以上です' } },
              { name: 'privacy', type: 'check', required: true, label: { zh: '我同意學院依隱私權政策處理我的資料（政策準備中）', en: 'I agree my data will be handled under the privacy policy (policy coming soon)', ja: 'プライバシーポリシーに基づく個人情報の取り扱いに同意します（ポリシー準備中）' } }
            ] } },
        { id: 'papers', r: [858, 550, 112, 45], label: { zh: '櫃台上的報名表', en: 'Forms on the desk', ja: 'カウンターの応募用紙' },
          panel: { type: 'doc', title: { zh: '招募條件', en: 'Requirements', ja: '募集要項' },
            list: [
              { zh: '年滿 16 歲以上', en: '16 or older', ja: '16歳以上' },
              { zh: '雇用公司：夢次元股份有限公司', en: 'Employer: Yume Verse Co., Ltd.', ja: '雇用会社：夢次元株式会社' },
              { zh: '工作地點：台中市北區博館路88號六樓之3（希恩絲學院）', en: 'Location: Science Academy, 6F-3, No. 88 Boguan Rd., North District, Taichung', ja: '勤務地：台中市北区博館路88号6階之3（希恩絲学院）' },
              { zh: '工作內容：外場服務、點餐與送餐、拍立得服務', en: 'Duties: floor service, taking and serving orders, polaroid service', ja: '仕事内容：ホール接客、注文・配膳、チェキ撮影' },
              { zh: '待遇與時薪：【待填】', en: 'Pay: [TBD]', ja: '時給・待遇：【未定】' },
              { zh: '沒有經驗也可以，有培訓', en: 'No experience needed; training provided', ja: '未経験OK、研修あり' }
            ],
            actions: [{ label: { zh: '去投單', en: 'Apply', ja: '応募する' }, spot: 'box' }] } },
        { id: 'mannequin', r: [25, 318, 155, 440], label: { zh: '學院女僕制服', en: 'Academy maid uniform', ja: '学院のメイド服' },
          panel: { type: 'doc', title: { zh: '工作內容與制服', en: 'Work & uniform', ja: '仕事内容と制服' },
            body: [{ zh: '制服由學院提供，上班時更換。主要工作是迎接客人、點餐與送餐、陪客人拍拍立得。', en: 'Uniforms are provided and worn only during shifts. You will welcome guests, take and serve orders, and take polaroids with guests.', ja: '制服は学院が貸与し、勤務中に着用します。お出迎え、注文・配膳、チェキ撮影が主なお仕事です。' }],
            note: { zh: '詳細工作內容【待填】', en: 'Full duties [TBD]', ja: '詳細【未定】' } } },
        { id: 'interview', r: [198, 485, 247, 170], label: { zh: '面談桌', en: 'Interview table', ja: '面談テーブル' },
          panel: { type: 'doc', title: { zh: '面試流程', en: 'How it works', ja: '選考の流れ' },
            list: [{ zh: '① 投單', en: '1. Apply', ja: '① 応募' }, { zh: '② 招生處聯絡你，約面試時間', en: '2. We contact you to arrange an interview', ja: '② 受付から面接日のご連絡' }, { zh: '③ 到店面試（當面確認年齡與身分）', en: '3. Interview at the shop (age and ID checked in person)', ja: '③ 店舗で面接（年齢・身分は面接時に確認）' }, { zh: '④ 錄取通知', en: '4. Offer', ja: '④ 採用のご連絡' }, { zh: '⑤ 培訓後上班', en: '5. Training, then your first shift', ja: '⑤ 研修後に勤務開始' }] } },
        { id: 'bell', r: [650, 527, 72, 58], label: { zh: '櫃台鈴', en: 'Desk bell', ja: '呼び鈴' },
          panel: { type: 'doc', title: { zh: '聯絡招生處', en: 'Contact admissions', ja: '入学受付への連絡' },
            list: [{ zh: '招募信箱：yume.verse.studio@gmail.com', en: 'Email: yume.verse.studio@gmail.com', ja: 'メール：yume.verse.studio@gmail.com' }, { zh: 'LINE 官方帳號：@yume.verse', en: 'LINE Official Account: @yume.verse', ja: 'LINE公式アカウント：@yume.verse' }] } },
        { id: 'brochure', r: [1412, 378, 213, 330], label: { zh: '招生簡介', en: 'Brochures', ja: 'パンフレット' },
          panel: { type: 'doc', title: { zh: '常見問題', en: 'FAQ', ja: 'よくある質問' },
            qa: [
              { q: { zh: '沒有經驗可以嗎？', en: 'Do I need experience?', ja: '未経験でも大丈夫？' }, a: { zh: '可以，上班前會有培訓。', en: 'No, training is provided.', ja: '大丈夫です。研修があります。' } },
              { q: { zh: '要自己準備服裝嗎？', en: 'Do I bring my own outfit?', ja: '服は自分で用意？' }, a: { zh: '不用，制服由學院提供。', en: 'No, uniforms are provided.', ja: 'いいえ、制服は貸与します。' } },
              { q: { zh: '可以兼職嗎？', en: 'Part-time OK?', ja: 'アルバイトでもいい？' }, a: { zh: '【待填】', en: '[TBD]', ja: '【未定】' } }
            ] } },
        { id: 'frame_l', r: [425, 222, 263, 196], label: { zh: '左邊的畫框', en: 'Left frame', ja: '左の額縁' },
          panel: { type: 'doc', title: { zh: '工作環境', en: 'Where you will work', ja: '働く場所' },
            body: [{ zh: '店內照片準備中。', en: 'Shop photos coming soon.', ja: '店内写真は準備中です。' }] } },
        { id: 'frame_r', r: [1013, 222, 265, 196], label: { zh: '右邊的畫框', en: 'Right frame', ja: '右の額縁' },
          panel: { type: 'doc', title: { zh: '前輩的話', en: 'From our staff', ja: '先輩の声' },
            body: [{ zh: '前輩心得準備中。', en: 'Staff stories coming soon.', ja: '先輩のコメントは準備中です。' }] } }
      ]
    },

    /* ───────── 本館：風紀室 ───────── */
    discipline: {
      building: 'vault', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_rulebook.webp', ar: 0.667, x: 1400, y: 938, h: 590, from: 'r',
        line: { zh: '風紀室裡要輕聲細語喔。校規都在這本手冊裡。', en: 'Soft voices in the Discipline Office, please. All the rules are in this book.', ja: '風紀委員室ではお静かに。校則はこの手帳の中だよ。' },
        actions: [{ label: { zh: '看規則手冊', en: 'Read the rule book', ja: '規則の本を見る' }, spot: 'book' }] }],
      scene: { src: 'assets/img/room_discipline-1280.webp', srcLarge: 'assets/img/room_discipline.webp', width: 1671, height: 941,
        alt: { zh: '風紀室室內：牆上三張告示、厚重辦公桌、規則手冊、沙漏、臂章與掛鐘', en: 'Discipline office: three notices on the board, a heavy desk with rule book, hourglass and armbands, wall clock', ja: '風紀委員室：掲示板の3枚の掲示、重厚な机、規則の本、砂時計、腕章、掛け時計' } },
      name: { zh: '風紀室', en: 'Discipline Office', ja: '風紀委員室' },
      role: { zh: '學校規定', en: 'House rules', ja: '学院のきまり' },
      lead: { zh: '來學院之前，先看看牆上的三張告示吧。', en: 'Before your visit, please read the three notices on the wall.', ja: 'ご来校の前に、壁の3枚の掲示を読んでね。' },
      info: [{ zh: '風紀室管理學院的規定。牆上三張告示寫著最重要的事，桌上的規則手冊是完整版。遇到問題，請找配戴臂章的風紀委員。', en: 'This office keeps the academy rules. The three notices cover the essentials; the rule book on the desk has everything. If anything comes up, look for staff wearing an armband.', ja: '風紀委員室は学院のきまりを管理しています。壁の3枚に大切なこと、机の規則の本に全文があります。困ったときは腕章の風紀委員へ。' }],
      spots: [
        { id: 'n1', r: [617, 225, 142, 200], label: { zh: '告示一：店內規則', en: 'Notice 1: In the shop', ja: '掲示1：店内のきまり' },
          panel: { type: 'doc', paper: true, title: { zh: '告示一　店內規則', en: 'Notice 1 — In the shop', ja: '掲示1　店内のきまり' },
            list: [
              { zh: '請勿觸碰女僕與工作人員', en: 'Please do not touch maids or staff', ja: 'メイド・スタッフへのお触りは禁止です' },
              { zh: '請勿索取私人聯絡方式', en: 'Please do not ask for personal contact details', ja: '個人の連絡先は聞かないでください' },
              { zh: '請勿在店外等候或跟隨工作人員', en: 'Please do not wait outside for or follow staff', ja: '店外での待ち伏せ・つきまといは禁止です' },
              { zh: '請遵守用餐時間', en: 'Please keep to your seating time', ja: '利用時間を守ってください' }
            ], note: { zh: '完整規定【待定稿】', en: 'Full rules [to be finalised]', ja: '全文【確定前】' } } },
        { id: 'n2', r: [803, 225, 145, 200], label: { zh: '告示二：拍照規則', en: 'Notice 2: Photos', ja: '掲示2：撮影のきまり' },
          panel: { type: 'doc', paper: true, title: { zh: '告示二　拍照規則', en: 'Notice 2 — Photos', ja: '掲示2　撮影のきまり' },
            list: [
              { zh: '可以拍攝自己的餐點', en: 'Photos of your own food are welcome', ja: 'ご自身のお料理の撮影はOK' },
              { zh: '店內禁止拍攝女僕與工作人員；想合照請使用拍立得服務', en: 'No photos of maids or staff; for a photo together, use the polaroid service', ja: 'メイド・スタッフの撮影は禁止。一緒に撮りたいときはチェキをどうぞ' },
              { zh: '請勿拍攝其他客人', en: 'Please do not photograph other guests', ja: '他のお客さまは撮らないでください' }
            ] } },
        { id: 'n3', r: [992, 225, 145, 200], label: { zh: '告示三：違規處理', en: 'Notice 3: If rules are broken', ja: '掲示3：違反したとき' },
          panel: { type: 'doc', paper: true, title: { zh: '告示三　違規處理', en: 'Notice 3 — If rules are broken', ja: '掲示3　違反したとき' },
            list: [
              { zh: '第一次：風紀委員提醒', en: 'First time: a reminder from staff', ja: '1回目：風紀委員から注意' },
              { zh: '再次違規：請離店', en: 'Again: asked to leave', ja: '2回目：ご退店いただきます' },
              { zh: '情節嚴重：謝絕再次入店', en: 'Serious cases: no future entry', ja: '悪質な場合：今後のご来店をお断りします' }
            ] } },
        { id: 'book', r: [478, 592, 290, 82], label: { zh: '規則手冊', en: 'Rule book', ja: '規則の本' },
          panel: { type: 'doc', title: { zh: '校規全文', en: 'Full rules', ja: '校則全文' },
            body: [{ zh: '完整校規【待定稿】。目前請先參考牆上的三張告示。', en: 'Full rules [to be finalised]. For now, please see the three notices on the wall.', ja: '校則全文【確定前】。いまは壁の3枚の掲示をご覧ください。' }],
            actions: [{ label: { zh: '看告示一', en: 'Read notice 1', ja: '掲示1を見る' }, spot: 'n1' }] } },
        { id: 'arm', r: [1122, 588, 140, 82], label: { zh: '風紀臂章', en: 'Armbands', ja: '風紀の腕章' },
          panel: { type: 'doc', title: { zh: '風紀委員', en: 'Prefects', ja: '風紀委員' },
            body: [{ zh: '店內配戴藏青色臂章的是風紀委員（現場工作人員）。遇到任何不舒服的事，請直接告訴他們。', en: 'Staff wearing a navy armband are our prefects. If anything makes you uncomfortable, tell them right away.', ja: '紺色の腕章をつけているのが風紀委員（スタッフ）です。困ったことがあれば、すぐに声をかけてください。' }] } },
        { id: 'hourglass', r: [1003, 532, 88, 145], label: { zh: '沙漏', en: 'Hourglass', ja: '砂時計' },
          panel: { type: 'doc', title: { zh: '用餐時間', en: 'Seating time', ja: '利用時間' },
            body: [{ zh: '每次入座時間：90 分鐘。時間快到時，女僕會先提醒你。', en: 'Seating time: 90 minutes. A maid will let you know before time is up.', ja: '1回のご利用時間：90分。終了前にメイドがお知らせします。' }] } },
        { id: 'clock', r: [1362, 268, 145, 155], label: { zh: '掛鐘', en: 'Wall clock', ja: '掛け時計' },
          panel: { type: 'doc', title: { zh: '營業時間', en: 'Opening hours', ja: '営業時間' },
            list: [{ zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }] } },
        { id: 'cabinet', r: [230, 213, 255, 455], label: { zh: '制服櫃', en: 'Uniform cabinet', ja: '制服の棚' },
          panel: { type: 'doc', title: { zh: '服裝與攜帶物品', en: 'Dress & belongings', ja: '服装と持ち物' },
            list: [{ zh: '一般服裝即可入場', en: 'Everyday clothes are fine', ja: '普段着でご来店いただけます' }, { zh: 'Cosplay 入場規定：【待填】', en: 'Cosplay entry: [TBD]', ja: 'コスプレでのご来店：【未定】' }, { zh: '外食：可以自帶餐點，女僕還能為餐點施魔法', en: 'Outside food: you may bring your own — a maid can even cast a spell on it', ja: '持ち込み：OK。メイドが魔法をかけることもできます' }] } }
      ]
    },

    /* ───────── 本館：新聞室 ───────── */
    news: {
      building: 'vault', base: [1672, 941], head: 'left', // 名牌放左上，避開照片牆
      chars: [{ src: 'assets/img/maid_wink.webp', ar: 0.472, x: 300, y: 935, h: 640, from: 'l',
        line: { zh: '最新消息都貼在牆上囉！', en: 'All the latest news is up on the wall!', ja: '最新ニュースは壁に貼ってあるよ！' },
        actions: [{ label: { zh: '看照片牆', en: 'Photo wall', ja: '写真ボード' }, spot: 'ig0' }, { label: { zh: '最新消息', en: 'Latest news', ja: 'お知らせ' }, spot: 'laptop' }] }],
      scene: { src: 'assets/img/room_news-1280.webp', srcLarge: 'assets/img/room_news.webp', width: 1672, height: 941,
        alt: { zh: '新聞室室內：九宮格照片牆、相機、筆電、報紙、拍立得與印刷機', en: 'Newsroom: a 3×3 photo wall, camera, laptop, newspapers, polaroids and a printing press', ja: '新聞部室：3×3の写真ボード、カメラ、ノートPC、新聞、チェキ、印刷機' } },
      name: { zh: '新聞室', en: 'Newsroom', ja: '新聞部室' },
      role: { zh: '學院新聞・IG', en: 'News & Instagram', ja: 'ニュース・Instagram' },
      lead: { zh: '牆上的九張照片，是學院最新的消息。', en: 'The nine photos on the wall are the latest from the academy.', ja: '壁の9枚の写真が、学院のいちばん新しいお知らせです。' },
      info: [{ zh: '學院的校園報社。牆上的照片牆會和學院 Instagram 連動，桌上的筆電與報紙放著最新消息。', en: 'The academy newspaper. The photo wall will link to our Instagram; the laptop and newspapers hold the latest news.', ja: '学院の新聞部。写真ボードは Instagram と連動予定で、机のノートPCと新聞に最新ニュースがあります。' }],
      // 九宮格：九個相框裡的示意貼文（正式上線改接 IG）
      ig: {
        handle: '@sci.maid',
        frames: [[640, 105, 93, 95], [789, 105, 93, 95], [938, 105, 93, 95], [640, 239, 93, 95], [789, 239, 93, 95], [938, 239, 93, 95], [640, 373, 93, 95], [789, 373, 93, 95], [938, 373, 93, 95]],
        posts: [
          { tint: ['#F4B3C8', '#FBF6EE'], cap: { zh: '【示意】新菜單試吃日', en: '[Sample] New menu tasting day', ja: '【サンプル】新メニュー試食会' } },
          { tint: ['#34417A', '#8fa3d9'], cap: { zh: '【示意】本月活動預告', en: '[Sample] This month’s events', ja: '【サンプル】今月のイベント予告' } },
          { tint: ['#D2A64A', '#F3E6D3'], cap: { zh: '【示意】拍立得新邊框', en: '[Sample] New polaroid frames', ja: '【サンプル】チェキの新フレーム' } },
          { tint: ['#8CC44E', '#F3E6D3'], cap: { zh: '【示意】夏季限定飲品', en: '[Sample] Summer drinks', ja: '【サンプル】夏限定ドリンク' } },
          { tint: ['#F29FBB', '#34417A'], cap: { zh: '【示意】生日會花絮', en: '[Sample] Birthday party', ja: '【サンプル】生誕祭の様子' } },
          { tint: ['#6FA9E6', '#FBF6EE'], cap: { zh: '【示意】店休公告', en: '[Sample] Closed day notice', ja: '【サンプル】休業のお知らせ' } },
          { tint: ['#3F7D3A', '#D2A64A'], cap: { zh: '【示意】學院制服介紹', en: '[Sample] Our uniform', ja: '【サンプル】制服紹介' } },
          { tint: ['#F3E6D3', '#F4B3C8'], cap: { zh: '【示意】招募女僕中', en: '[Sample] We’re hiring', ja: '【サンプル】メイド募集中' } },
          { tint: ['#2B3158', '#F4B3C8'], cap: { zh: '【示意】週末限定甜點', en: '[Sample] Weekend dessert', ja: '【サンプル】週末限定スイーツ' } }
        ]
      },
      spots: [
        { id: 'laptop', r: [597, 525, 160, 115], label: { zh: '筆電：最新消息', en: 'Laptop: latest news', ja: 'ノートPC：お知らせ' },
          panel: { type: 'doc', title: { zh: '最新消息', en: 'Latest news', ja: 'お知らせ' },
            news: [
              { date: '2026.12', t: { zh: '學院官網・互動地圖公開', en: 'The academy website and interactive map are live', ja: '学院公式サイト・インタラクティブマップ公開' } },
              { date: '2026.12', t: { zh: '女僕招募中：招生處開放投單', en: 'Now recruiting maids — admissions are open', ja: 'メイド募集中：入学受付で応募受付中' } },
              { date: '2026.12', t: { zh: '放課後女僕研究社・12 月試營運', en: 'After-School Maid Club: trial opening in December', ja: '放課後メイド研究会・12月プレオープン' } }
            ] } },
        { id: 'paper', r: [793, 563, 168, 78], label: { zh: '學院報紙', en: 'Academy paper', ja: '学院新聞' },
          panel: { type: 'doc', paper: true, title: { zh: '希恩絲學院報', en: 'The Science Academy Times', ja: '希恩絲学院新聞' },
            body: [{ zh: '【示意】本期頭條：放課後女僕研究社準備開張。正式報導待撰寫。', en: '[Sample] Headline: the After-School Maid Club is getting ready to open. Full story to come.', ja: '【サンプル】今号のトップ：放課後メイド研究会、オープン準備中。記事は執筆予定です。' }] } },
        { id: 'camera', r: [450, 550, 95, 75], label: { zh: '相機', en: 'Camera', ja: 'カメラ' },
          panel: { type: 'doc', title: { zh: '採訪與合作', en: 'Press & collaborations', ja: '取材・コラボ' },
            list: [{ zh: '媒體採訪聯絡：yume.verse.studio@gmail.com', en: 'Press contact: yume.verse.studio@gmail.com', ja: '取材窓口：yume.verse.studio@gmail.com' }, { zh: '品牌合作聯絡：yume.verse.studio@gmail.com', en: 'Collaborations: yume.verse.studio@gmail.com', ja: 'コラボ窓口：yume.verse.studio@gmail.com' }] } },
        { id: 'polaroid', r: [1000, 573, 185, 68], label: { zh: '散落的拍立得', en: 'Polaroids', ja: 'チェキ' },
          panel: { type: 'doc', title: { zh: '活動花絮', en: 'Event photos', ja: 'イベントの様子' },
            body: [{ zh: '活動照片準備中。', en: 'Event photos coming soon.', ja: 'イベント写真は準備中です。' }],
            actions: [{ label: { zh: '去活動教室看年曆', en: 'See the events calendar', ja: 'イベント教室の年間予定へ' }, go: 'events' }] } },
        { id: 'press', r: [1280, 355, 265, 230], label: { zh: '印刷機', en: 'Printing press', ja: '印刷機' },
          panel: { type: 'doc', title: { zh: '訂閱學院報', en: 'Subscribe', ja: '学院新聞の購読' },
            body: [{ zh: '電子報訂閱準備中。', en: 'Newsletter coming soon.', ja: 'メールマガジンは準備中です。' }],
            actions: [{ label: { zh: '訂閱', en: 'Subscribe', ja: '購読する' }, soon: true }] } },
      ]
    },

    /* ───────── 圖書館 ───────── */
    library: {
      building: 'library', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_book.webp', ar: 0.514, x: 1085, y: 920, h: 560, from: 'r',
        line: { zh: '哇、書頁飛走了……！設定資料在左邊的書架上！', en: 'Whoa, the pages are flying…! The lore books are on the left shelves!', ja: 'わわっ、ページが…！設定資料は左の本棚だよ！' },
        actions: [{ label: { zh: '看設定資料', en: 'Read the lore', ja: '設定資料を見る' }, spot: 'shelves' }] }],
      spots: [
        { id: 'shelves', r: [0, 0, 365, 610], label: { zh: '書架', en: 'Bookshelves', ja: '本棚' }, primary: true,
          panel: { type: 'tabs', style: 'books', title: { zh: '學院設定資料', en: 'Academy lore', ja: '学院の設定資料' },
            tabs: [
              { label: { zh: '學院沿革', en: 'History', ja: '学院の沿革' }, body: [{ zh: '【待定稿】希恩絲學院的由來。', en: '[Draft] How the academy began.', ja: '【確定前】学院のはじまり。' }] },
              { label: { zh: '校徽由來', en: 'The crest', ja: '校章の由来' }, body: [{ zh: '【待定稿】藏青色盾徽、書本與月桂葉的意思。', en: '[Draft] What the navy shield, book and laurel mean.', ja: '【確定前】紺色の盾、本、月桂樹の意味。' }] },
              { label: { zh: '校規', en: 'Rules', ja: '校則' }, body: [{ zh: '校規放在本館的風紀室。', en: 'The rules are kept in the Discipline Office in the Main Hall.', ja: '校則は本館の風紀委員室にあります。' }], actions: [{ label: { zh: '去風紀室', en: 'Go to the Discipline Office', ja: '風紀委員室へ' }, go: 'discipline' }] },
              { label: { zh: '用語集', en: 'Glossary', ja: '用語集' }, list: [{ zh: '放課後：女僕研究社的營業時間', en: 'After school: when the Maid Club is open', ja: '放課後：メイド研究会の営業時間' }, { zh: '入學：第一次來店', en: 'Enrolment: your first visit', ja: '入学：はじめてのご来店' }, { zh: '更多用語【待定稿】', en: 'More terms [draft]', ja: 'ほかの用語【確定前】' }] },
              { label: { zh: '季節與傳統', en: 'Seasons', ja: '季節と伝統' }, body: [{ zh: '學院一年的活動在活動教室的年曆上。', en: 'The year’s events are on the calendar in the Event Hall.', ja: '1年の行事はイベント教室の年間予定にあります。' }], actions: [{ label: { zh: '看年曆', en: 'See the calendar', ja: '年間予定を見る' }, go: 'events' }] }
            ] } },
        { id: 'globe', r: [770, 460, 140, 225], label: { zh: '地球儀', en: 'Globe', ja: '地球儀' },
          panel: { type: 'doc', title: { zh: '世界觀', en: 'The world', ja: '世界観' },
            body: [{ zh: '【待定稿】學院座落在哪裡、是什麼樣的地方。', en: '[Draft] Where the academy is and what kind of place it is.', ja: '【確定前】学院はどこにあって、どんな場所なのか。' }] } },
        { id: 'banner', r: [775, 295, 165, 110], label: { zh: '二樓布幔', en: 'Balcony banner', ja: '2階の垂れ幕' },
          panel: { type: 'doc', title: { zh: '校訓', en: 'Motto', ja: '校訓' },
            body: [{ zh: '布幔還沒繡上字。校訓【待定稿】。', en: 'The banner hasn’t been embroidered yet. Motto [draft].', ja: '垂れ幕にはまだ刺繍がありません。校訓【確定前】。' }] } },
        { id: 'stairs', r: [1360, 195, 170, 365], label: { zh: '螺旋梯', en: 'Spiral stairs', ja: 'らせん階段' },
          panel: { type: 'doc', title: { zh: '二樓', en: 'Upper floor', ja: '2階' },
            body: [{ zh: '二樓環廊還沒開放，之後會放更多資料。', en: 'The upper gallery isn’t open yet. More to come.', ja: '2階の回廊はまだ開いていません。今後公開予定です。' }] } },
        { id: 'crystals', r: [1345, 590, 325, 75], label: { zh: '礦晶標本', en: 'Crystal specimens', ja: '鉱石の標本' },
          panel: { type: 'block', key: 'rumor' } },
        { id: 'tables', r: [40, 585, 600, 280], label: { zh: '閱覽桌', en: 'Reading tables', ja: '閲覧机' },
          panel: { type: 'block', key: 'rules' } }
      ]
    },

    /* ───────── 學生食堂 ───────── */
    canteen: {
      building: 'canteen', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_wave.webp', ar: 0.517, x: 1042, y: 830, h: 470, from: 'r',
        line: { zh: '歡迎光臨！今天想吃點什麼呢？', en: 'Welcome! What would you like today?', ja: 'いらっしゃいませ！今日は何にしますか？' },
        actions: [{ label: { zh: '看菜單', en: 'See the menu', ja: 'メニューを見る' }, spot: 'table_m' }, { label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, spot: 'table_l' }] }],
      // 桌上的菜單本（畫在場景上的小道具，位置是像素）
      props: [{ type: 'menu', x: 312, y: 668, w: 62 }, { type: 'menu', x: 806, y: 700, w: 62 }, { type: 'menu', x: 1300, y: 668, w: 62 }],
      menu: {
        title: { zh: '學生食堂菜單', en: 'Canteen menu', ja: '学生食堂メニュー' },
        note: { zh: '主餐由杉盒便當製所 博館店供應，價格依店家公告為準', en: 'Mains are supplied by Shan He Bento (Boguan); prices follow the shop’s announcements', ja: 'メインは杉盒便當製所 博館店の提供です。価格は店舗の表示に準じます' },
        tabs: [
          { key: 'main', label: { zh: '主餐', en: 'Mains', ja: 'メイン' }, items: [
            { name: { zh: '海南舒肥雞胸', en: 'Hainan sous-vide chicken breast', ja: '海南スービエ鶏むね' }, desc: { zh: '鮮嫩舒肥雞胸搭配鹹香蔥油醬，清爽順口，每一口都吃得到蔥香。', en: 'Tender sous-vide chicken breast with savoury scallion oil — light and full of flavour.', ja: 'しっとりスービエ鶏むねに香りよいネギ油ソース。あっさり爽やか。' }, price: 'NT$169', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '口水舒肥雞胸', en: 'Sous-vide chicken breast, mouth-watering style', ja: 'よだれ鶏むね（スービエ）' }, desc: { zh: '鮮嫩舒肥雞胸淋上香辣口水醬，微麻帶勁、香氣十足，開胃又下飯。', en: 'Sous-vide chicken breast under a spicy, gently numbing sauce — very appetising.', ja: 'スービエ鶏むねに香辣ダレ。ほのかなシビれが食欲をそそります。' }, price: 'NT$169' },
            { name: { zh: '泰式檸香舒肥雞胸', en: 'Thai lemon sous-vide chicken breast', ja: 'タイ風レモン鶏むね（スービエ）' }, desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香，酸香清爽。※ 含香菜。', en: 'Juicy sous-vide chicken with Thai lemon — bright and refreshing. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$169' },
            { name: { zh: '簡單素餐盒', en: 'Simple vegetarian box', ja: 'シンプルベジタブルボックス' }, desc: { zh: '以時蔬與半顆蛋為主的素餐盒，簡單清爽。', en: 'A simple vegetarian box with seasonal vegetables and half an egg.', ja: '旬の野菜と半分の卵の、シンプルなベジボックス。' }, price: 'NT$169' },
            { name: { zh: '蔥油海南雞', en: 'Hainan chicken with scallion oil', ja: 'ネギ油の海南チキン' }, desc: { zh: '使用新鮮雞腿肉舒肥，搭配經典蔥油醬，清爽油嫩多汁。', en: 'Sous-vide chicken leg with classic scallion oil — juicy and light.', ja: 'スービエ鶏ももに定番のネギ油。ジューシーで爽やか。' }, price: 'NT$189' },
            { name: { zh: '香辣口水雞', en: 'Spicy mouth-watering chicken', ja: '香辣よだれ鶏' }, desc: { zh: '使用新鮮雞腿肉舒肥，搭配自製獨門口水醬，香而微辣。', en: 'Sous-vide chicken leg with the house spicy sauce — fragrant with a gentle kick.', ja: 'スービエ鶏ももに自家製の香辣ダレ。香り高く、ほどよい辛さ。' }, price: 'NT$189' },
            { name: { zh: '泰式檸香舒肥雞', en: 'Thai lemon sous-vide chicken', ja: 'タイ風レモンチキン（スービエ）' }, desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香風味，酸香清爽、開胃順口。※ 含香菜。', en: 'Juicy sous-vide chicken leg with Thai lemon. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$189' },
            { name: { zh: '義式香料爐烤雞', en: 'Italian-spiced roast chicken', ja: 'イタリアンスパイスのローストチキン' }, desc: { zh: '選用去骨雞腿肉，以義式香料醃製爐烤，杉盒獨特風味。', en: 'Boneless chicken leg marinated in Italian spices and roasted.', ja: '骨なし鶏ももをイタリアンスパイスで漬け込み、炉焼きに。' }, price: 'NT$199' },
            { name: { zh: '香蒜雞腿排', en: 'Garlic chicken leg steak', ja: 'ガーリックチキンステーキ' }, desc: { zh: '選用去骨雞腿肉，拌入新鮮蒜頭及椒鹽，經典台味。', en: 'Boneless chicken leg with fresh garlic and pepper salt — a classic Taiwanese flavour.', ja: '骨なし鶏ももに生ニンニクと椒塩。定番の台湾の味。' }, price: 'NT$199', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '醬香照燒雞', en: 'Teriyaki-glazed chicken', ja: '照り焼きチキン' }, desc: { zh: '去骨雞腿裹上醬香照燒醬，鹹甜下飯。', en: 'Boneless chicken leg in a savoury-sweet teriyaki glaze.', ja: '骨なし鶏ももに照り焼きソース。甘辛くてごはんが進みます。' }, price: 'NT$199' },
            { name: { zh: '義式香料蝦', en: 'Italian-spiced prawns', ja: 'イタリアンスパイス海老' }, desc: { zh: '去殼鮮蝦以匈牙利紅椒與義式香料醃製，鮮甜彈牙，無需剝殼。', en: 'Peeled prawns marinated with Hungarian paprika and Italian spices — sweet and springy.', ja: '殻むき海老をパプリカとイタリアンスパイスで。甘くてぷりぷり、殻むき不要。' }, price: 'NT$230' },
            { name: { zh: '檸檬椒鹽鮭魚', en: 'Lemon pepper-salt salmon', ja: 'レモン椒塩サーモン' }, desc: { zh: '鮮嫩鮭魚搭配檸檬清香與椒鹽提味，清爽不失鮮美。', en: 'Tender salmon with lemon and pepper salt — fresh and delicate.', ja: '柔らかなサーモンにレモンの香りと椒塩。爽やかで旨みたっぷり。' }, price: 'NT$230' },
            { name: { zh: '檸香慢蒸鱸魚', en: 'Lemon slow-steamed sea bass', ja: 'レモンの慢蒸スズキ' }, desc: { zh: '選用新鮮鱸魚低溫慢蒸，保留細嫩口感，搭配自製香檸醬，清爽滑嫩。※ 含香菜。', en: 'Fresh sea bass slow-steamed with a house lemon sauce. *Contains coriander.', ja: '新鮮なスズキを低温でじっくり蒸し、自家製レモンソースで。※パクチー入り。' }, price: 'NT$230' },
            { name: { zh: '黑胡椒骰牛', en: 'Black-pepper diced beef', ja: '黒胡椒サイコロ牛' }, desc: { zh: '選用美國 Choice 板腱舒肥，骰子牛撒上特選粗黑胡椒鹽。', en: 'US Choice flat-iron sous-vide, diced and dusted with coarse black-pepper salt.', ja: 'アメリカ産Choice板腱のスービエをサイコロ状に。粗挽き黒胡椒塩で。' }, price: 'NT$240' },
            { name: { zh: '老饕嫩牛', en: 'Gourmet tender beef', ja: '老饕嫩牛' }, desc: { zh: '精選嫩牛肉，口感軟嫩，專為懂吃的客人準備。', en: 'Selected tender beef, soft and rich — for those who know.', ja: '厳選した嫩牛肉。柔らかく、味わい深く。' }, price: 'NT$240' },
            { name: { zh: '山藥排骨湯', en: 'Yam and pork-rib soup', ja: '山芋とスペアリブのスープ' }, desc: { zh: '山藥的自然甜味融進湯裡，山藥綿、排骨香，清爽又好喝。', en: 'Yam melts into the broth with pork ribs — clear, sweet and comforting.', ja: '山芋の自然な甘みが溶け込む澄んだスープ。ほっとする味。' }, price: 'NT$99' },
            { name: { zh: '海南雞拼骰牛', en: 'Hainan chicken & diced beef', ja: '海南雞拼骰牛' }, desc: { zh: '招牌蔥油海南雞配上一整份美國 Choice 板腱舒肥骰子牛，一次滿足想吃雞與牛的慾望。', en: 'Signature Hainan chicken plus a full portion of diced beef.', ja: '看板の海南チキンとサイコロ牛の盛り合わせ。' }, price: 'NT$280' },
            { name: { zh: '海南雞拼義式蝦', en: 'Hainan chicken & Italian prawns', ja: '海南雞拼義式蝦' }, desc: { zh: '蔥油海南雞＋義式香料蝦，雞肉與海鮮一次滿足。', en: 'Hainan chicken + Italian-spiced prawns.', ja: '海南チキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '口水雞拼骰牛', en: 'Mouth-watering chicken & diced beef', ja: '口水雞拼骰牛' }, desc: { zh: '獨門香辣口水雞，配上一整份美國 Choice 板腱骰子牛。', en: 'Spicy mouth-watering chicken + diced beef.', ja: '香辣よだれ鶏＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '口水雞拼義式蝦', en: 'Mouth-watering chicken & Italian prawns', ja: '口水雞拼義式蝦' }, desc: { zh: '香辣口水雞＋義式香料蝦，香辣與鮮甜。', en: 'Spicy chicken + Italian-spiced prawns.', ja: '香辣よだれ鶏＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '爐烤雞拼骰牛', en: 'Roast chicken & diced beef', ja: '爐烤雞拼骰牛' }, desc: { zh: '義式香料爐烤雞＋骰子牛。', en: 'Italian roast chicken + diced beef.', ja: 'イタリアンローストチキン＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '爐烤雞拼義式蝦', en: 'Roast chicken & Italian prawns', ja: '爐烤雞拼義式蝦' }, desc: { zh: '義式香料爐烤雞＋義式香料蝦。', en: 'Italian roast chicken + Italian-spiced prawns.', ja: 'イタリアンローストチキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '香蒜雞拼骰牛', en: 'Garlic chicken & diced beef', ja: '香蒜雞拼骰牛' }, desc: { zh: '香蒜雞腿排＋骰子牛，蒜香與肉香。', en: 'Garlic chicken + diced beef.', ja: 'ガーリックチキン＋サイコロ牛。' }, price: 'NT$280' },
            { name: { zh: '香蒜雞拼義式蝦', en: 'Garlic chicken & Italian prawns', ja: '香蒜雞拼義式蝦' }, desc: { zh: '香蒜雞腿排＋義式香料蝦。', en: 'Garlic chicken + Italian-spiced prawns.', ja: 'ガーリックチキン＋イタリアンスパイス海老。' }, price: 'NT$280' },
            { name: { zh: '義式蝦拼骰牛', en: 'Italian prawns & diced beef', ja: '義式蝦拼骰牛' }, desc: { zh: '義式香料蝦＋骰子牛，海陸雙拼。', en: 'Italian-spiced prawns + diced beef — surf and turf.', ja: 'イタリアンスパイス海老＋サイコロ牛の海陸盛り。' }, price: 'NT$300' },
            { name: { zh: '檸檬鮭魚拼義式蝦', en: 'Lemon salmon & Italian prawns', ja: '檸檬鮭魚拼義式蝦' }, desc: { zh: '檸檬椒鹽鮭魚＋義式香料蝦，海鮮雙拼。', en: 'Lemon salmon + Italian-spiced prawns — a seafood duo.', ja: 'レモンサーモン＋イタリアンスパイス海老の海鮮盛り。' }, price: 'NT$300' },
            { name: { zh: '檸檬鮭魚拼骰牛', en: 'Lemon salmon & diced beef', ja: '檸檬鮭魚拼骰牛' }, desc: { zh: '一整份檸檬椒鹽鮭魚配上美國 Choice 板腱牛，豪華享受，營養和蛋白質爆表。', en: 'A whole lemon salmon with US Choice beef — the deluxe choice.', ja: 'レモンサーモンと板腱牛の豪華な盛り合わせ。' }, price: 'NT$320' }
          ] },
          { key: 'set', label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, items: [
            { name: { zh: '畫盤', en: 'Plate drawing', ja: 'お皿アート' }, desc: { zh: '在學院的餐盤上，用巧克力醬為你畫圖；送兩塊英國餅乾，並為你鋪好桌墊。', en: 'A drawing in chocolate sauce on an academy plate; includes two British biscuits, and we lay your table mat.', ja: '学院のお皿にチョコレートソースで絵を描きます。イギリスのビスケット2枚付き、テーブルマットも敷きます。' }, price: 'NT$150' },
            { name: { zh: '施魔法', en: 'Magic spell', ja: '魔法' }, desc: { zh: '為你鋪好桌墊，再為外食施上變好吃的魔法。', en: 'We lay your table mat, then cast the make-it-delicious spell on your food.', ja: 'テーブルマットを敷いて、お持ち込みの料理に「おいしくなる魔法」をかけます。' }, price: 'NT$50' }
          ] },
          { key: 'drink', label: { zh: '飲料', en: 'Drinks', ja: 'ドリンク' }, items: [
            { name: { zh: '可樂', en: 'Cola', ja: 'コーラ' }, desc: { zh: '學院贈送，附紙吸管。', en: 'On the academy, with a paper straw.', ja: '学院からの贈り物。紙ストロー付き。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { name: { zh: '雪碧', en: 'Sprite', ja: 'スプライト' }, desc: { zh: '學院贈送，附紙吸管。', en: 'On the academy, with a paper straw.', ja: '学院からの贈り物。紙ストロー付き。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { name: { zh: '咖啡', en: 'Coffee', ja: 'コーヒー' }, desc: { zh: '學院贈送，附紙吸管。', en: 'On the academy, with a paper straw.', ja: '学院からの贈り物。紙ストロー付き。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { name: { zh: '果汁', en: 'Juice', ja: 'ジュース' }, desc: { zh: '學院贈送，附紙吸管。', en: 'On the academy, with a paper straw.', ja: '学院からの贈り物。紙ストロー付き。' }, price: { zh: '免費', en: 'Free', ja: '無料' } }
          ] }
        ]
      },
      spots: [
        { id: 'table_l', r: [175, 590, 425, 215], label: { zh: '左邊長桌：套餐服務', en: 'Left table: set services', ja: '左の長机：セットサービス' }, primary: true, panel: { type: 'menu', tab: 'set' } },
        { id: 'table_m', r: [660, 590, 350, 220], label: { zh: '中間長桌：主餐菜單', en: 'Middle table: mains', ja: '中央の長机：メイン' }, panel: { type: 'menu', tab: 'main' } },
        { id: 'table_r', r: [1075, 590, 430, 215], label: { zh: '右邊長桌：飲料', en: 'Right table: drinks', ja: '右の長机：ドリンク' }, panel: { type: 'menu', tab: 'drink' } },
        { id: 'fireplace', r: [65, 415, 230, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'doc', title: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, body: [{ zh: '點一下，爐火就燒起來了。坐下來烤烤火，聽一會兒木柴燃燒的聲音。', en: 'One tap, and the fire lights. Sit down, warm up, and listen to the wood crackle.', ja: 'タップすると、暖炉に火が灯ります。座って温まって、薪のはぜる音を聞いていって。' }], sfx: 'fire' } }
      ]
    },

    /* ───────── 部活教室（放課後女僕研究社）───────── */
    club: {
      building: 'club', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_curtsy.webp', ar: 0.556, x: 735, y: 905, h: 560, from: 'l',
        line: { zh: '歡迎回來，主人。放學後辛苦了。', en: 'Welcome home. You must be tired after school.', ja: 'おかえりなさいませ。放課後おつかれさまです。' },
        actions: [{ label: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' }, spot: 'window' }, { label: { zh: '預約訂位', en: 'Reservations', ja: 'ご予約' }, spot: 'table_l' }] }],
      spots: [
        { id: 'banner', r: [1015, 15, 82, 235], label: { zh: '社團旗幟', en: 'Club banner', ja: '部の旗' }, primary: true,
          panel: { type: 'doc', title: { zh: '放課後女僕研究社', en: 'After-School Maid Club', ja: '放課後メイド研究会' },
            body: [{ zh: '學院的第一家店。放學後來社團教室坐坐，喝杯茶、吃塊點心，和女僕聊聊天。', en: 'The academy’s first shop. Drop by the clubroom after school for tea, a sweet and a chat with the maids.', ja: '学院の一号店。放課後に部室へどうぞ。お茶とお菓子、メイドとのおしゃべりを。' }],
            actions: [{ label: { zh: '看菜單（學生食堂）', en: 'See the menu (Canteen)', ja: 'メニューを見る（学生食堂）' }, go: 'canteen' }] } },
        { id: 'window', r: [130, 60, 420, 300], label: { zh: '窗戶：店舖資訊', en: 'Windows: shop info', ja: '窓：店舗情報' },
          panel: { type: 'doc', title: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' },
            list: [{ zh: '地址：台中市北區博館路88號六樓之3', en: 'Address: 6F-3, No. 88 Boguan Rd., North District, Taichung', ja: '住所：台中市北区博館路88号6階之3' }, { zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }, { zh: '交通方式：【待填】', en: 'Getting here: [TBD]', ja: 'アクセス：【未定】' }],
            actions: [{ label: { zh: '開啟地圖', en: 'Open map', ja: '地図を開く' }, soon: true }] } },
        { id: 'table_r', r: [1095, 490, 525, 330], label: { zh: '前方茶桌：體驗方案', en: 'Front table: how it works', ja: '手前のテーブル：ご利用方法' },
          panel: { type: 'doc', title: { zh: '體驗方案', en: 'How a visit works', ja: 'ご利用の流れ' },
            list: [{ zh: '入座後點一份餐點或飲品', en: 'Order a dish or drink after you sit down', ja: '席についたらお料理かドリンクを注文' }, { zh: '每次入座時間：90 分鐘', en: 'Seating time: 90 minutes', ja: 'ご利用時間：90分' }, { zh: '座位費：一般座位 NT$200／暢飲 NT$300（每次入座 90 分鐘）', en: 'Seat fee: NT$200 regular seat / NT$300 free-flow drinks, per 90-minute seating', ja: 'シート料金：通常席 NT$200／飲み放題 NT$300（1回90分）' }, { zh: '拍立得合照另計', en: 'Polaroids are extra', ja: 'チェキは別料金' }] } },
        { id: 'table_l', r: [125, 440, 400, 300], label: { zh: '左邊茶桌：預約訂位', en: 'Left table: reservations', ja: '左のテーブル：ご予約' },
          panel: { type: 'doc', title: { zh: '預約訂位', en: 'Reservations', ja: 'ご予約' },
            body: [{ zh: '訂位方式：客人 App、Instagram（@sci.maid）私訊，或希恩絲學院 LINE 官方帳號（即將開通）。', en: 'Book through the guest app, by Instagram DM (@sci.maid), or via the Science Academy LINE official account (coming soon).', ja: 'ご予約は、ゲストアプリ、Instagram（@sci.maid）のDM、または希恩絲学院のLINE公式アカウント（近日開設）から。' }],
            actions: [{ label: { zh: '線上訂位', en: 'Book online', ja: 'オンライン予約' }, soon: true }] } },
        { id: 'table_b', r: [845, 390, 315, 180], label: { zh: '後方茶桌：入社須知', en: 'Back table: before you visit', ja: '奥のテーブル：入部のきまり' },
          panel: { type: 'doc', title: { zh: '入社須知', en: 'Before you visit', ja: '入部のきまり' },
            body: [{ zh: '請勿觸碰女僕、店內禁止拍攝女僕，想合照請點拍立得。完整規定在本館的風紀室。', en: 'No touching the maids and no photos of them; ask for a polaroid instead. Full rules are in the Discipline Office.', ja: 'メイドへのお触り・撮影は禁止。一緒に撮るならチェキをどうぞ。全文は本館の風紀委員室に。' }],
            actions: [{ label: { zh: '去風紀室', en: 'Go to the Discipline Office', ja: '風紀委員室へ' }, go: 'discipline' }] } },
        { id: 'frame', r: [888, 132, 78, 115], label: { zh: '玫瑰畫框', en: 'Rose frame', ja: 'バラの額' },
          panel: { type: 'block', key: 'rumor' } }
      ]
    },

    /* ───────── 活動教室 ───────── */
    events: {
      building: 'events', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_run.webp', ar: 0.592, x: 820, y: 930, h: 520, from: 'r',
        line: { zh: '活動快開始了！要看看今年的行程嗎？', en: 'The event is about to start! Want to see this year’s schedule?', ja: 'もうすぐイベント！今年の予定、見てみる？' },
        actions: [{ label: { zh: '看年曆', en: 'See the calendar', ja: '年間予定を見る' }, spot: 'calendar' }] }],
      spots: [
        { id: 'calendar', r: [1105, 175, 550, 290], label: { zh: '年曆', en: 'Year calendar', ja: '年間予定' }, primary: true,
          panel: { type: 'calendar', title: { zh: '學院一年活動', en: 'The academy year', ja: '学院の一年' },
            months: [
              { zh: '新年茶會', en: 'New Year tea party', ja: '新春お茶会' }, { zh: '情人節', en: 'Valentine’s Day', ja: 'バレンタイン' },
              { zh: '春日音樂會', en: 'Spring concert', ja: '春の音楽会' }, { zh: '入學式・櫻花祭', en: 'Entrance ceremony & cherry blossoms', ja: '入学式・桜まつり' },
              { zh: '社團招新週', en: 'Club recruitment week', ja: '部活勧誘週間' }, { zh: '新娘服活動', en: 'Bridal outfit event', ja: '花嫁衣装イベント' },
              { zh: '夏日祭', en: 'Summer festival', ja: '夏祭り' }, { zh: '浴衣週', en: 'Yukata week', ja: '浴衣ウィーク' },
              { zh: '學園祭準備', en: 'Festival prep', ja: '学園祭準備' }, { zh: '學園祭・萬聖節', en: 'School festival & Halloween', ja: '学園祭・ハロウィン' },
              { zh: '秋日讀書會', en: 'Autumn reading club', ja: '秋の読書会' }, { zh: '聖誕晚會', en: 'Christmas party', ja: 'クリスマス会' }
            ],
            note: { zh: '【示意】活動與日期待定稿', en: '[Sample] Events and dates to be finalised', ja: '【サンプル】行事・日程は確定前' } } },
        { id: 'stage', r: [500, 195, 600, 360], label: { zh: '舞台', en: 'Stage', ja: 'ステージ' },
          panel: { type: 'doc', title: { zh: '表演歌單', en: 'Performance setlist', ja: '演目リスト' },
            body: [{ zh: '女僕們的表演都在這個舞台上，她們的表演歌單未來會公布在這裡。', en: 'This is the stage where the maids perform — their setlists will be posted here.', ja: 'メイドたちの公演はこのステージで。演目リストは今後ここに掲載します。' }] } },
        { id: 'piano', r: [560, 338, 155, 145], label: { zh: '平台鋼琴', en: 'Grand piano', ja: 'グランドピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }] } },
        { id: 'chairs', r: [130, 515, 545, 300], label: { zh: '觀眾席：活動報名', en: 'Seats: sign up', ja: '客席：参加申し込み' },
          panel: { type: 'doc', title: { zh: '活動報名', en: 'Sign up', ja: '参加申し込み' },
            body: [{ zh: '活動報名將在 sci-maid.moe/event 開放，採用投單表單（與招募表單相同的形式）。', en: 'Event sign-ups will open at sci-maid.moe/event, using a submission form like the recruitment form.', ja: '参加申し込みは sci-maid.moe/event で、応募フォームと同じ形式の投函フォームで受け付けます。' }],
            actions: [{ label: { zh: '我要報名', en: 'Sign up', ja: '申し込む' }, soon: true }] } },
        { id: 'bunting', r: [330, 40, 1080, 115], label: { zh: '三角旗', en: 'Bunting', ja: 'ガーランド' },
          panel: { type: 'block', key: 'rumor' } }
      ]
    },

    /* ───────── 交誼廳 ───────── */
    lounge: {
      building: 'lounge', base: [1675, 939],
      chars: [{ src: 'assets/img/maid_teatray.webp', ar: 0.667, x: 1200, y: 932, h: 550, from: 'r',
        line: { zh: '茶泡好了。要不要先認識一下學院的大家？', en: 'The tea is ready. Shall we meet everyone in the academy?', ja: 'お茶が入ったよ。学院のみんなを紹介しようか。' },
        actions: [{ label: { zh: '看人物介紹', en: 'Meet the characters', ja: 'キャラクターを見る' }, spot: 'frames_l' }] }],
      spots: [
        { id: 'frames_l', r: [228, 272, 180, 105], label: { zh: '左邊的橢圓相框：人物介紹', en: 'Oval frames: characters', ja: '楕円の額縁：キャラクター' }, primary: true, panel: { type: 'profiles', note: false } },
        { id: 'fireplace', r: [410, 370, 325, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'doc', title: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, body: [{ zh: '爐火燒得正暖。坐下來，聽一會兒木柴燃燒的聲音。', en: 'The fire is burning warm. Sit a while and listen to the wood crackle.', ja: '暖炉の火があたたかく燃えています。しばらく、薪のはぜる音を聞いていってください。' }], sfx: 'fire' } },
        { id: 'chess', r: [668, 585, 160, 50], label: { zh: '下到一半的西洋棋', en: 'Unfinished chess game', ja: '指しかけのチェス' }, panel: { type: 'chess', title: { zh: '和小希下西洋棋', en: 'Chess with Xiaoxi', ja: 'シャオシーとチェス' } } },
        { id: 'piano', r: [20, 462, 250, 235], label: { zh: '直立鋼琴', en: 'Upright piano', ja: 'アップライトピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }] } },
      ],
      profiles: [
        { img: 'xiaoxi', name: { zh: '小希', en: 'Xiaoxi', ja: 'シャオシー' }, role: { zh: '學院看板娘・2D 虛擬女僕', en: 'Academy mascot — 2D virtual maid', ja: '学院の看板娘・2Dバーチャルメイド' }, desc: { zh: '住在客人 App 裡的學院看板娘。幸運物：小星星、月亮胸針；幸運色：月光金。', en: 'The academy mascot who lives in the guest app. Lucky items: little stars and a moon brooch; lucky colour: moonlight gold.', ja: 'ゲストアプリに住む学院の看板娘。ラッキーアイテム：小さな星と月のブローチ。ラッキーカラー：月光ゴールド。' } },
        { name: { zh: '第一位已招募女僕', en: 'Recruited maid No. 1', ja: '採用メイド1人目' } },
        { name: { zh: '第二位已招募女僕', en: 'Recruited maid No. 2', ja: '採用メイド2人目' } },
        { name: { zh: '第三位已招募女僕', en: 'Recruited maid No. 3', ja: '採用メイド3人目' } },
        { name: { zh: '第四位已招募女僕', en: 'Recruited maid No. 4', ja: '採用メイド4人目' } },
        { name: { zh: '第五位已招募女僕', en: 'Recruited maid No. 5', ja: '採用メイド5人目' } },
        { name: { zh: '第六位已招募女僕', en: 'Recruited maid No. 6', ja: '採用メイド6人目' } },
        { name: { zh: '第七位已招募女僕', en: 'Recruited maid No. 7', ja: '採用メイド7人目' } },
        { name: { zh: '第八位已招募女僕', en: 'Recruited maid No. 8', ja: '採用メイド8人目' } },
        { name: { zh: '第九位已招募女僕', en: 'Recruited maid No. 9', ja: '採用メイド9人目' } },
        { name: { zh: '第十位已招募女僕', en: 'Recruited maid No. 10', ja: '採用メイド10人目' } },
        { name: { zh: '第十一位已招募女僕', en: 'Recruited maid No. 11', ja: '採用メイド11人目' } },
        { name: { zh: '第十二位已招募女僕', en: 'Recruited maid No. 12', ja: '採用メイド12人目' } },
        { name: { zh: '第十三位已招募女僕', en: 'Recruited maid No. 13', ja: '採用メイド13人目' } },
        { name: { zh: '第十四位已招募女僕', en: 'Recruited maid No. 14', ja: '採用メイド14人目' } },
        { name: { zh: '第十五位已招募女僕', en: 'Recruited maid No. 15', ja: '採用メイド15人目' } },
        { name: { zh: '第十六位已招募女僕', en: 'Recruited maid No. 16', ja: '採用メイド16人目' } },
        { name: { zh: '第十七位已招募女僕', en: 'Recruited maid No. 17', ja: '採用メイド17人目' } },
        { name: { zh: '第十八位已招募女僕', en: 'Recruited maid No. 18', ja: '採用メイド18人目' } },
        { name: { zh: '第十九位已招募女僕', en: 'Recruited maid No. 19', ja: '採用メイド19人目' } },
        { name: { zh: '第二十位已招募女僕', en: 'Recruited maid No. 20', ja: '採用メイド20人目' } }
      ]
    }
  }
};

