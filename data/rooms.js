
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
  buildings: { vault: ['admission', 'vault', 'discipline', 'news'] },

  ui: {
    hint: { zh: '點點看房間裡發光的地方', en: 'Tap the glowing spots in the room', ja: '部屋の光っているところをタップしてみてね' },
    info: { zh: '房間介紹', en: 'About this room', ja: 'この部屋について' },
    list: { zh: '可以看的東西', en: 'Things to look at', ja: '見どころ一覧' },
    close: { zh: '關閉', en: 'Close', ja: '閉じる' },
    soon: { zh: '準備中', en: 'Coming soon', ja: '準備中' },
    price: { zh: 'NT$ —', en: 'NT$ —', ja: 'NT$ —' },
    hall: { zh: '本館', en: 'Main Hall', ja: '本館' },
    submit: { zh: '投出報名表', en: 'Submit application', ja: '応募用紙を投函する' },
    formOff: { zh: '表單尚未開放：按下送出不會傳出任何資料。', en: 'This form is not open yet. Nothing will be sent.', ja: 'フォームはまだ受付前です。送信してもデータは送られません。' },
    formMissing: { zh: '請填寫標有 * 的欄位，並勾選年滿 16 歲。', en: 'Please fill in the fields marked * and confirm you are 16 or older.', ja: '＊の項目を入力し、16歳以上であることにチェックしてください。' },
    igOpen: { zh: '前往學院 Instagram', en: 'Open our Instagram', ja: '学院の Instagram へ' },
    igNote: { zh: '照片牆是精選貼文，最新貼文請到學院 Instagram 看。', en: 'The wall shows selected posts — see our Instagram for the latest.', ja: '写真ボードはセレクト表示です。最新投稿は Instagram でどうぞ。' },
    pwAsk: { zh: '請輸入下載密碼', en: 'Enter the download password', ja: 'ダウンロードのパスワードを入力してください' },
    pwBad: { zh: '密碼不正確', en: 'Incorrect password', ja: 'パスワードが違います' },
    dlSubmit: { zh: '送出密碼', en: 'Submit password', ja: 'パスワードを送信' },
    go: { zh: '前往', en: 'Go to', ja: '移動：' },
    pickMonth: { zh: '選一個月份', en: 'Pick a month', ja: '月を選んでね' },
    maidName: { zh: '小希', en: 'Kisa-chan', ja: 'きさちゃん' },
    talk: { zh: '和她說話', en: 'Talk to her', ja: '話しかける' }
  },

  rooms: {
    /* ───────── 本館：金庫 ───────── */
    vault: {
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_key.webp', ar: 0.667, x: 430, y: 903, h: 610, from: 'l',
        line: { zh: '這裡是學院的金庫。帳簿跟鑰匙，都由小希保管喔。', en: 'This is the academy vault. Kisa-chan keeps the ledger — and the key.', ja: 'ここは学院の金庫。帳簿と鍵は、きさちゃんが預かっているよ。' },
        actions: [{ label: { zh: '看投資資料', en: 'Investor files', ja: '投資資料を見る' }, spot: 'door' }] }],
      name: { zh: '金庫', en: 'Vault', ja: '金庫' },
      info: [{ zh: '學院的經營資料都在這裡。想認識學院、想一起經營學院，都可以先來看看。', en: 'The academy’s business records are all kept here. Whether you want to know the academy, or help run it, this is the place to start.', ja: '学院の経営資料は、すべてここにあります。学院を知りたい方も、一緒に経営したい方も、まずはここからどうぞ。' }],
      role: { zh: '投資人', en: 'Investors', ja: '投資家の方へ' },
      spots: [
        { id: 'door', r: [655, 190, 650, 365], label: { zh: '金庫門', en: 'Vault door', ja: '金庫の扉' },
          panel: { type: 'tabs', style: 'drawers', title: { zh: '股東招募簡介', en: 'Shareholder recruitment brief', ja: '株主募集のご案内' },
            tabs: [
              { label: { zh: '公司簡介', en: 'Company', ja: '会社概要' },
                body: [{ zh: '希恩絲學院是以「學院」及「科學革命」為世界觀的女僕咖啡廳品牌。第一家實驗店「放課後女僕研究社」，就位在台中科博館前。我們提供創新的體驗互動與跨次元遊戲，讓每一個人都能創造屬於自己的學院故事。', en: 'Science Academy is a maid café brand built around a world of the academy and the scientific revolution. Its first experimental store, the After-School Maid Club, stands just in front of Taichung’s National Museum of Natural Science — offering innovative experiential interaction and cross-dimensional play, so everyone can create an academy story of their own.', ja: '希恩絲学院は、「学院」と「科学革命」を世界観とするメイドカフェブランドです。第一号の実験店「放課後メイド研究会」は、台中・国立自然科学博物館の前にあります。革新的な体験型インタラクションと、次元を超えたゲームデザインで、誰もが自分だけの学院の物語を創ることができます。' }] },
              { label: { zh: '品牌與商業模式', en: 'Brand & model', ja: 'ブランドとビジネスモデル' },
                list: [{ zh: '角色設計 ‧ IP 周邊聯名', en: 'Character design ‧ IP merchandise collaborations', ja: 'キャラクターデザイン ‧ IP グッズ・コラボ' }, { zh: '女僕咖啡廳連鎖加盟', en: 'Maid café chain & franchising', ja: 'メイドカフェチェーン・加盟店' }, { zh: 'App 遊戲設計', en: 'App & game design', ja: 'アプリ・ゲームデザイン' }, { zh: 'Cosplay 經紀 ‧ 周邊印刷', en: 'Cosplay talent management ‧ merchandise printing', ja: 'コスプレマネジメント ‧ グッズ印刷' }],
                list_note: null },
              { label: { zh: '門市與展店規劃', en: 'Shops & expansion', ja: '店舗と出店計画' },
                body: [{ zh: '第一家店：放課後女僕研究社（台中科學店）。後續展店規劃：台中旗艦店、台北分校、高雄分校、大阪分校。', en: 'First shop: the After-School Maid Club (Taichung Science shop). Planned next: a Taichung flagship, then Taipei, Kaohsiung and Osaka branches.', ja: '一号店：放課後メイド研究会（台中科学店）。今後の出店計画：台中旗艦店、台北分校、高雄分校、大阪分校。' }] },

            ] } },
        { id: 'ledger', r: [712, 585, 235, 50], label: { zh: '攤開的工作簿', en: 'Open workbook', ja: '開いたワークブック' },
          panel: { type: 'doc', title: { zh: '理事長的話', en: 'A word from the chair', ja: '理事長のことば' },
            body: [{ zh: '希恩絲學院想給每一位來訪的主人、大小姐，一段能重溫青春校園時光的放課後。在這裡，不用逞強，也不用趕時間——會有女僕笑著迎接你，接住你的每一份心情。把日常的煩惱先寄放在校門口吧，剩下的時間，就安心做回那個放學後最自在的自己。', en: 'Science Academy hopes to give every master and mistress an after-school hour where youth comes back to life. Here there is no need to hurry, and no need to hold it all together — a maid will greet you with a smile and catch whatever mood you bring. Leave the day’s worries at the gate, and for a little while, be your most carefree after-school self again.', ja: '希恩絲学院は、訪れるすべてのご主人様・お嬢様に、青春の放課後をもう一度味わってほしいと願っています。ここでは無理をしなくて大丈夫。メイドが笑顔で迎えて、あなたの気持ちをそっと受け止めます。日常の悩みは校門に預けて、放課後のいちばん自由な自分に戻ってください。' }] } },
        { id: 'cab_l', r: [0, 215, 320, 485], label: { zh: '左側檔案櫃', en: 'Left cabinet', ja: '左のキャビネット' },
          panel: { type: 'doc', title: { zh: '投資簡報下載', en: 'Investor deck', ja: '投資資料のダウンロード' },
            body: [{ zh: '面試時發給應徵者的學院介紹資料，已經整合成一份 PDF。按下載後輸入密碼，就能取得檔案。', en: 'The academy introduction handout from our interviews, combined into one PDF. Press download and enter the password to get the file.', ja: '面接でお渡しした学院紹介資料を、1つの PDF にまとめました。ダウンロードボタンを押してパスワードを入力すると取得できます。' }],
            actions: [{ label: { zh: '下載簡報（PDF）', en: 'Download the deck (PDF)', ja: '資料をダウンロード（PDF）' }, dl: 'download/investor-handout.pdf', pw: '0909658980' }] } },
        { id: 'scales', bare: true, r: [562, 515, 95, 105], label: { zh: '天秤', en: 'Scales', ja: '天秤' },
          panel: { type: 'scales' } }
      ]
    },

    /* ───────── 本館：招生處 ───────── */
    admission: {
      building: 'vault', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_letter.webp', ar: 0.494, x: 515, y: 900, h: 600, from: 'l',
        line: { zh: '這封邀請函給你——要不要一起加入學院？', en: 'This invitation is for you. Would you like to join the academy?', ja: 'この招待状、あなたに。いっしょに学院に入らない？' },
        actions: [{ label: { zh: '填寫投單', en: 'Apply', ja: '応募する' }, spot: 'box' }, { label: { zh: '招募條件', en: 'Requirements', ja: '募集要項' }, spot: 'papers' }] }],
      scene: { src: 'assets/img/room_admission-1280.webp', srcLarge: 'assets/img/room_admission.webp', width: 1672, height: 941,
        alt: { zh: '招生處室內：弧形接待櫃台、投單箱、女僕制服人台與簡介架', en: 'Admissions office: curved reception desk, application box, maid uniform on a mannequin, brochure rack', ja: '入学受付：弧形の受付カウンター、投函箱、メイド服のトルソー、パンフレット棚' } },
      name: { zh: '招生處', en: 'Admissions', ja: '入学受付' },
      role: { zh: '女僕招募', en: 'Maid recruitment', ja: 'メイド募集' },
      lead: { zh: '想成為學院的一員嗎？把報名表投進藏青色的投單箱吧。', en: 'Want to join the academy? Drop your application into the navy box.', ja: '学院の一員になりませんか？紺色の投函箱に応募用紙をどうぞ。' },
      info: [{ zh: '這裡是學院的女僕招募處。想加入學院當女僕，投單、看制服、問問題，都在這裡。', en: 'This is where the academy recruits its maids. Applying, seeing the uniform, asking questions — it all happens here.', ja: 'ここは学院のメイド募集窓口です。応募も、制服の紹介も、質問も、すべてここで受け付けています。' }],
      spots: [
        { id: 'box', r: [1195, 495, 190, 295], label: { zh: '投單箱', en: 'Application box', ja: '投函箱' }, primary: true,
          panel: { type: 'embed', title: { zh: '女僕投單', en: 'Maid application', ja: 'メイド応募' },
            body: [{ zh: '在這裡直接填好送出就可以。招生處會用妳留下的方式聯絡妳——年齡與身分，面試時再當面確認就好。', en: 'Fill it in and send it right here. Admissions will get in touch using the details you leave — age and ID are confirmed in person at the interview.', ja: 'ここでそのまま入力して送信できます。受付から、残していただいた連絡先にご連絡します。年齢と身分は面接のときに確認します。' }],
            src: 'https://tally.so/embed/7XKElL?alignLeft=1&hideTitle=1&transparentBackground=1' } },
        { id: 'papers', r: [858, 550, 112, 45], label: { zh: '櫃台上的報名表', en: 'Forms on the desk', ja: 'カウンターの応募用紙' },
          panel: { type: 'doc', title: { zh: '招募條件', en: 'Requirements', ja: '募集要項' },
            list: [
              { zh: '年滿 16 歲以上', en: '16 or older', ja: '16歳以上' },
              { zh: '工作地點：私立希恩絲學院 女僕研究社', en: 'Workplace: Science Academy — After-School Maid Club', ja: '勤務地：私立希恩絲学院 メイド研究会' },
              { zh: '工作內容：外場服務、表演服務、拍立得服務', en: 'Duties: floor service, performances, polaroid service', ja: '仕事内容：ホール接客、パフォーマンス、チェキ撮影' },
              { zh: '工作報酬：面議', en: 'Pay: negotiable', ja: '報酬：面談のうえ決定' },
              { zh: '沒有經驗也可以！有入學培訓，幫助大家進入狀態。', en: 'No experience? No problem! Entry training helps everyone settle in.', ja: '未経験でも大丈夫！入学研修があるので、安心してスタートできます。' },
              { zh: '聯絡招生處：yume.verse.studio@gmail.com', en: 'Contact admissions: yume.verse.studio@gmail.com', ja: '入学受付への連絡：yume.verse.studio@gmail.com' },
            ],
            actions: [{ label: { zh: '去投單', en: 'Apply', ja: '応募する' }, spot: 'box' }] } },
        { id: 'mannequin', r: [25, 318, 155, 440], label: { zh: '學院女僕制服', en: 'Academy maid uniform', ja: '学院のメイド服' },
          panel: { type: 'doc', title: { zh: '女僕制服設計', en: 'The maid uniform', ja: 'メイド制服デザイン' },
            body: [{ zh: '穿上女僕裝工作，是不是許多女孩子心裡偷偷藏著的夢想？在希恩絲學院，這個夢想有確切的模樣——藏青色的大蝴蝶結、領口正中的校徽胸針、腰封上的四顆金鈕，還有圍裙左下角大大的校徽。穿上它的那一天，妳就是學院的一員了。', en: 'Working in a maid outfit is a quiet dream for many girls, isn’t it? At Science Academy that dream has a definite shape — a big navy bow, the crest brooch at the centre of the collar, four gold buttons on the waist cincher, and the large crest on the lower-left of the apron. The day you put it on, you are one of the academy.', ja: 'メイド服で働くのは、多くの女の子のひそかな夢ですよね。希恩絲学院では、その夢に決まった形があります——大きな紺のリボン、襟の真ん中の校章ブローチ、ウエストの4つの金のボタン、エプロンの左下の大きな校章。袖を通した日、あなたは学院の一員です。' }, { zh: '制服由學院提供，上班時更換。請自備白色長襪、白色蓬裙與黑色小皮鞋。', en: 'The uniform is provided by the academy and changed into during shifts. Please bring your own white long socks, a white petticoat and black leather shoes.', ja: '制服は学院が貸与し、勤務中に着替えます。白いロングソックス、白いパニエ、黒い革靴はご用意ください。' }] } },
        { id: 'bell', r: [650, 527, 72, 58], label: { zh: '櫃台鈴', en: 'Desk bell', ja: '呼び鈴' },
          panel: { type: 'doc', sfx: 'bell', title: { zh: '櫃台鈴', en: 'Desk bell', ja: '呼び鈴' },
            body: [{ zh: '叮噹——招生處聽見了！招募條件與聯絡方式，都整理在櫃台上的報名表裡。', en: 'Ding — admissions heard you! Requirements and contact details are all on the forms on the desk.', ja: 'チーン——受付に聞こえたよ！募集要項と連絡先は、カウンターの応募用紙にまとめてあります。' }],
            actions: [{ label: { zh: '看招募條件', en: 'See the requirements', ja: '募集要項を見る' }, spot: 'papers' }] } },
        { id: 'brochure', r: [1412, 378, 213, 330], label: { zh: '招生簡介', en: 'Brochures', ja: 'パンフレット' },
          panel: { type: 'doc', title: { zh: '常見問題', en: 'FAQ', ja: 'よくある質問' },
            qa: [
              { q: { zh: '幾歲可以應徵？', en: 'How old do I need to be?', ja: '何歳から応募できる？' }, a: { zh: '年滿 16 歲就可以投單。', en: 'You can apply from age 16.', ja: '16歳から応募できます。' } },
              { q: { zh: '沒有經驗可以嗎？', en: 'Do I need experience?', ja: '未経験でも大丈夫？' }, a: { zh: '可以！沒有經驗完全沒問題。', en: 'Yes — no experience is no problem at all.', ja: '大丈夫です！未経験でもまったく問題ありません。' } },
              { q: { zh: '入學前會有培訓嗎？', en: 'Is there training before I start?', ja: '入る前に研修はある？' }, a: { zh: '會的。錄取後、正式入學前，學院會安排入學培訓，幫助大家進入狀態。', en: 'Yes. After you are accepted and before your first day, the academy runs entry training to help everyone settle in.', ja: 'あります。採用後、正式な入学の前に研修を行い、みんなが慣れるまでサポートします。' } },
              { q: { zh: '可以兼職嗎？', en: 'Can I do this part-time?', ja: 'アルバイトでもいい？' }, a: { zh: '可以兼職！', en: 'Part-time is welcome!', ja: 'アルバイトOKです！' } },
              { q: { zh: '制服要自己準備嗎？', en: 'Do I need my own uniform?', ja: '制服は自分で用意するの？' }, a: { zh: '制服由學院提供。只要自備白色長襪、白色蓬裙與黑色小皮鞋。', en: 'The academy provides the uniform. Just bring white long socks, a white petticoat and black leather shoes.', ja: '制服は学院が貸与します。白いロングソックス、白いパニエ、黒い革靴だけご用意ください。' } },
              { q: { zh: '要怎麼應徵？', en: 'How do I apply?', ja: '応募方法は？' }, a: { zh: '點招生處的投單箱，前往應徵頁面填寫送出就可以了。', en: 'Tap the application box in admissions and send the form on the application page.', ja: '入学受付の投函箱から応募ページへ進み、フォームを送信してください。' } }
            ] } },
      ]
    },

    /* ───────── 本館：風紀室 ───────── */
    discipline: {
      head: 'left',
      building: 'vault', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_rulebook.webp', ar: 0.667, x: 1400, y: 903, h: 590, from: 'r',
        line: { zh: '風紀室裡要輕聲細語喔。校規都在這本手冊裡。', en: 'Soft voices in the Discipline Office, please. All the rules are in this book.', ja: '風紀委員室ではお静かに。校則はこの手帳の中だよ。' },
        actions: [{ label: { zh: '看規則手冊', en: 'Read the rule book', ja: '規則の本を見る' }, spot: 'book' }] }],
      scene: { src: 'assets/img/room_discipline-1280.webp', srcLarge: 'assets/img/room_discipline.webp', width: 1671, height: 941,
        alt: { zh: '風紀室室內：牆上三張告示、厚重辦公桌、規則手冊、沙漏、臂章與掛鐘', en: 'Discipline office: three notices on the board, a heavy desk with rule book, hourglass and armbands, wall clock', ja: '風紀委員室：掲示板の3枚の掲示、重厚な机、規則の本、砂時計、腕章、掛け時計' } },
      name: { zh: '風紀室', en: 'Discipline Office', ja: '風紀委員室' },
      role: { zh: '學校規定', en: 'House rules', ja: '学院のきまり' },
      lead: { zh: '來學院之前，先看看牆上的三張告示吧。', en: 'Before your visit, please read the three notices on the wall.', ja: 'ご来校の前に、壁の3枚の掲示を読んでね。' },
      info: [{ zh: '學院的規定都在這裡。入社之前，先把規則看一遍。', en: 'All the academy’s rules are here. Before you step in, please read them once.', ja: '学院のきまりは、すべてここにあります。入校の前に、まず規則に目を通してください。' }],
      spots: [
        { id: 'n1', r: [617, 225, 142, 200], label: { zh: '告示一：店內規則', en: 'Notice 1: In the shop', ja: '掲示1：店内のきまり' },
          panel: { type: 'doc', paper: true, title: { zh: '告示一　店內規則', en: 'Notice 1 — In the shop', ja: '掲示1　店内のきまり' },
            list: [
              { zh: '請勿觸碰女僕與工作人員', en: 'Please do not touch maids or staff', ja: 'メイド・スタッフへのお触りは禁止です' },
              { zh: '請勿索取私人聯絡方式', en: 'Please do not ask for personal contact details', ja: '個人の連絡先は聞かないでください' },
              { zh: '請勿在店外等候或跟隨工作人員', en: 'Please do not wait outside for or follow staff', ja: '店外での待ち伏せ・つきまといは禁止です' },
              { zh: '請遵守用餐時間', en: 'Please keep to your seating time', ja: '利用時間を守ってください' }
            ] } },
        { id: 'n2', r: [803, 225, 145, 200], label: { zh: '告示二：拍照規則', en: 'Notice 2: Photos', ja: '掲示2：撮影のきまり' },
          panel: { type: 'doc', paper: true, title: { zh: '告示二　拍照規則', en: 'Notice 2 — Photos', ja: '掲示2　撮影のきまり' },
            list: [
              { zh: '可以拍攝自己的餐點', en: 'Photos of your own food are welcome', ja: 'ご自身のお料理の撮影はOK' },
              { zh: '全店禁止使用閃光燈拍攝', en: 'No flash photography anywhere in the academy', ja: '館内はフラッシュ撮影禁止です' },
              { zh: '店內禁止拍攝女僕與工作人員；想合照請使用拍立得服務', en: 'No photos of maids or staff; for a photo together, use the polaroid service', ja: 'メイド・スタッフの撮影は禁止。一緒に撮りたいときはチェキをどうぞ' },
              { zh: '請勿拍攝其他客人', en: 'Please do not photograph other guests', ja: '他のお客さまは撮らないでください' }
            ] } },
        { id: 'n3', r: [992, 225, 145, 200], label: { zh: '告示三：違規處理', en: 'Notice 3: If rules are broken', ja: '掲示3：違反したとき' },
          panel: { type: 'doc', paper: true, title: { zh: '告示三　違規處理', en: 'Notice 3 — If rules are broken', ja: '掲示3　違反したとき' },
            list: [
              { zh: '第一次：風紀委員提醒', en: 'First time: a reminder from staff', ja: '1回目：風紀委員から注意' },
              { zh: '再次違規：請離店', en: 'Again: asked to leave', ja: '2回目：ご退店いただきます' },
              { zh: '情節嚴重：謝絕再次入社', en: 'Serious cases: no return to the academy', ja: '悪質な場合：今後の入社をお断りします' }
            ] } },
        { id: 'book', r: [478, 592, 290, 82], label: { zh: '規則手冊', en: 'Rule book', ja: '規則の本' },
          panel: { type: 'doc', title: { zh: '校規全文', en: 'Full rules', ja: '校則全文' },
            body: [{ zh: '希恩絲學院的校規全文。來訪的每位主人、大小姐，都請先讀過一遍喔。', en: 'The full academy rules. Masters and mistresses, please read them once before you settle in.', ja: '希恩絲学院の校則全文です。ご来校のご主人様・お嬢様は、まず一読をお願いします。' }],
            list: [
              { zh: '規則一・保持距離：在學院裡，所有的接觸都由女僕主動；來賓的手，請留在故事之外。請勿觸碰社員的身體、頭髮與制服；只要社員覺得不舒服，互動會立即停止，且不退費。', en: 'Rule 1 — Keep your distance: in the academy, all contact is initiated by the maids; guests’ hands stay outside the story. Never touch a maid’s body, hair or uniform; if she feels uncomfortable, the interaction stops at once, with no refund.', ja: '規則一・距離を守る：学院では、すべての接触はメイドから。ご主人様・お嬢様の手は、物語の外に置いてください。メイドの体、髪、制服に触れないでください。メイドが不快に感じたら、その場で交流は終了し、返金もありません。' },
              { zh: '規則二・不問私事：請勿索取或交換社員的私人聯絡方式，也請勿追問社員的私人生活。', en: 'Rule 2 — No private questions: do not ask for or exchange personal contact details, and do not pry into a maid’s private life.', ja: '規則二・私事は聞かない：個人的な連絡先を聞いたり交換したりしないでください。メイドの私生活を詮索するのも禁止です。' },
              { zh: '規則三・禁止私約：私下邀約社員外出、在社外等候或跟隨社員，都是校規大忌。社員不會赴任何私下邀約。', en: 'Rule 3 — No private dates: inviting a maid out privately, waiting for her outside, or following her is strictly against the rules. Maids never accept private invitations.', ja: '規則三・私的な誘い禁止：メイドを個人的に誘うこと、出待ちやつきまといは校則違反です。メイドが私的な誘いを受けることはありません。' },
              { zh: '規則四・拍照守則：可以拍自己的餐點與店內佈置；禁止拍攝社員與其他客人。想和社員合照，請使用拍立得服務。', en: 'Rule 4 — Photos: your own food and the room décor are fine; never photograph maids or other guests. For a photo together, please use the polaroid service.', ja: '規則四・撮影のきまり：ご自身のお料理と店内の撮影はOK。メイドと他のご主人様・お嬢様の撮影は禁止です。一緒に撮りたいときはチェキをご利用ください。' },
              { zh: '規則五・禁止閃光燈：全店禁止閃光燈拍攝，也不可以使用補光燈與腳架。', en: 'Rule 5 — No flash: flash photography is banned throughout the academy, as are light panels and tripods.', ja: '規則五・フラッシュ禁止：館内はフラッシュ撮影禁止。照明機材と三脚の使用も禁止です。' },
              { zh: '規則六・禁止錄影錄音：店內禁止錄影、錄音與直播；手機請調成靜音。', en: 'Rule 6 — No recording: video recording, audio recording and livestreaming are not allowed. Please keep phones on silent.', ja: '規則六・録画録音禁止：館内の録画、録音、配信は禁止です。携帯はマナーモードでお願いします。' },
              { zh: '規則七・禮物守則：請勿贈送現金、禮券與貴重禮物。手寫信與小點心請交給櫃台，由學院轉交。', en: 'Rule 7 — Gifts: please do not give cash, gift vouchers or expensive gifts. Handwritten letters and small sweets can be left at the counter for us to pass on.', ja: '規則七・贈り物：現金、商品券、高価な贈り物はご遠慮ください。手紙と小さなお菓子は受付でお預かりし、学院から渡します。' },
              { zh: '規則八・好感度禮儀：好感度是社員的心意，由社員決定給不給、給多少；請勿以消費金額要求好感或特殊待遇，也請勿比較社員。', en: 'Rule 8 — Affection etiquette: affection points are a maid’s to give — she decides whether, and how much. Never demand affection or special treatment based on spending, and never compare maids.', ja: '規則八・好感度の作法：好感度はメイドの気持ちです。あげるかどうか、どれだけあげるかはメイドが決めます。消費額で好感度や特別扱いを求めたり、メイド同士を比べたりしないでください。' },
              { zh: '規則九・衣著與行李：穿 Cosplay 來訪很歡迎，但入社後請勿隨意走動，在座位上欣賞就好；大型道具與行李請寄放門口。', en: 'Rule 9 — Dress & belongings: cosplay visits are welcome, but once inside, please stay at your seat rather than wandering; large props and luggage go at the entrance.', ja: '規則九・服装と持ち物：コスプレでのご来校も歓迎です。ただし入校後は歩き回らず、ご自身の席でお楽しみください。大きな道具と荷物は入口でお預かりします。' },
              { zh: '規則十・座位時間：每次入座 90 分鐘。請勿佔用他人座位、躺臥或在店內睡覺。', en: 'Rule 10 — Seating time: 90 minutes per seating. Please do not take others’ seats, lie down, or sleep in the academy.', ja: '規則十・利用時間：1回90分です。他の方の席の使用、横になること、居眠りはご遠慮ください。' },
              { zh: '規則十一・飲食守則：可以自帶外食，不收清潔費，吃完請自己整理；禁止攜帶酒類與味道過重的食物。', en: 'Rule 11 — Food & drink: outside food is welcome, with no cleaning fee — please tidy up after yourself. Alcohol and strongly-smelling food are not allowed.', ja: '規則十一・飲食：持ち込みOK、清掃費も不要です。食べ終わったらご自身で片付けてください。お酒と匂いの強い食べ物は持ち込み禁止です。' },
              { zh: '規則十二・彼此尊重：請勿大聲喧嘩、騷擾其他客人，或對社員說出冒犯、歧視與性騷擾的言語。讓每個人都能安心享受放課後。', en: 'Rule 12 — Respect: no loud disturbance, no harassing other guests, and no offensive, discriminatory or sexually harassing words to maids. Let everyone enjoy their after-school hour in peace.', ja: '規則十二・互いへの敬意：大声で騒ぐこと、他のご主人様・お嬢様への迷惑行為、メイドへの暴言・差別・セクハラ発言は禁止です。みんなが安心して放課後を楽しめますように。' }
            ],
            note: { zh: '違反校規時：第一次由風紀委員提醒，再次違規請離社，情節嚴重者謝絕再次入社。', en: 'If rules are broken: a reminder the first time, then you will be asked to leave; serious cases will not be readmitted.', ja: '違反したとき：1回目は風紀委員から注意、2回目はご退社いただきます。悪質な場合は今後の入社をお断りします。' } } },
        { id: 'hourglass', r: [1003, 532, 88, 145], label: { zh: '沙漏', en: 'Hourglass', ja: '砂時計' },
          panel: { type: 'doc', title: { zh: '用餐時間', en: 'Seating time', ja: '利用時間' },
            body: [{ zh: '每次入座時間：90 分鐘。時間快到時，女僕會先提醒你。', en: 'Seating time: 90 minutes. A maid will let you know before time is up.', ja: '1回のご利用時間：90分。終了前にメイドがお知らせします。' }] } },
        { id: 'clock', r: [1362, 268, 145, 155], mk: [50, 5], label: { zh: '掛鐘', en: 'Wall clock', ja: '掛け時計' },
          panel: { type: 'doc', title: { zh: '營業時間', en: 'Opening hours', ja: '営業時間' },
            list: [{ zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }] } },
        { id: 'cabinet', r: [230, 213, 255, 455], label: { zh: '制服櫃', en: 'Uniform cabinet', ja: '制服の棚' },
          panel: { type: 'doc', title: { zh: '服裝與攜帶物品', en: 'Dress & belongings', ja: '服装と持ち物' },
            list: [{ zh: '一般服裝即可入場', en: 'Everyday clothes are fine', ja: '普段着でご来店いただけます' }, { zh: 'Cosplay 入社：可以穿 Cosplay 來玩，但入社後請勿隨意走動，在自己的座位欣賞就好', en: 'Cosplay: welcome — but once inside, please stay at your seat instead of wandering', ja: 'コスプレ入校：OK。ただし入校後は歩き回らず、ご自身の席でお楽しみください' }, { zh: '拍攝：全店禁止閃光燈', en: 'Photography: no flash anywhere in the academy', ja: '撮影：館内はフラッシュ禁止' }, { zh: '大型道具：請寄放在門口', en: 'Large props: please leave them at the entrance', ja: '大きな道具：入口でお預かりします' }, { zh: '外食：可以自帶餐點，女僕還能為餐點施魔法', en: 'Outside food: you may bring your own — a maid can even cast a spell on it', ja: '持ち込み：OK。メイドがおまじないをかけることもできます' }] } }
      ]
    },

    /* ───────── 本館：新聞室 ───────── */
    news: {
      building: 'vault', base: [1672, 941], head: 'left',
      chars: [{ src: 'assets/img/maid_wink.webp', ar: 0.472, x: 300, y: 900, h: 640, from: 'l', bub: [150, 130],
        line: { zh: '最新消息都貼在牆上囉！', en: 'All the latest news is up on the wall!', ja: '最新ニュースは壁に貼ってあるよ！' },
        actions: [{ label: { zh: '看照片牆', en: 'Photo wall', ja: '写真ボード' }, spot: 'ig0' }, { label: { zh: '最新消息', en: 'Latest news', ja: 'お知らせ' }, spot: 'paper' }] }],
      scene: { src: 'assets/img/room_news-1280.webp', srcLarge: 'assets/img/room_news.webp', width: 1672, height: 941,
        alt: { zh: '新聞室室內：九宮格照片牆、相機、報紙、拍立得與印刷機', en: 'Newsroom: a 3×3 photo wall, camera, newspapers, polaroids and a printing press', ja: '新聞部室：3×3の写真ボード、カメラ、新聞、チェキ、印刷機' } },
      name: { zh: '新聞室', en: 'Newsroom', ja: '新聞部室' },
      role: { zh: '學院新聞・IG', en: 'News & Instagram', ja: 'ニュース・Instagram' },
      lead: { zh: '牆上的九張照片，是學院最新的消息。', en: 'The nine photos on the wall are the latest from the academy.', ja: '壁の9枚の写真が、学院のいちばん新しいお知らせです。' },
      info: [{ zh: '學院的最新消息都在這裡。報紙、照片牆，都是學院最近發生的事。', en: 'All the academy’s latest news is here — the newspapers and the photo wall are everything that has been happening lately.', ja: '学院の最新ニュースは、すべてここにあります。新聞も写真ボードも、最近の学院の出来事ばかりです。' }],
      // 九宮格照片牆：接 @sci.maid Instagram 最新貼文（由 newsroom-ig-sync 排程同步）
      ig: {
        handle: '@sci.maid', url: 'https://www.instagram.com/sci.maid/',
        frames: [[640, 105, 93, 95], [789, 105, 93, 95], [938, 105, 93, 95], [640, 239, 93, 95], [789, 239, 93, 95], [938, 239, 93, 95], [640, 373, 93, 95], [789, 373, 93, 95], [938, 373, 93, 95]],
        posts: [
          { img: 'assets/img/ig-01.webp', date: '2026.12.03', url: 'https://www.instagram.com/reel/DgfI2ZVzUdD/', cap: { zh: "學院官網正式上線", en: "The academy website is live", ja: "学院の公式サイトがオープン" }, full: { zh: "✦ 學院官網，正式上線 ✦\n\n第一批女僕新生已陸續報到，\n學院也悄悄展開了開學前的準備！\n\n各位是不是也很好奇，\n未來的校園生活呢？\n\n線上校園正式開放參觀！♡\n每一處角落，都藏著等待探索的小小驚喜。\n\n在正式開學之前，\n不妨先來一場屬於你的校園巡禮吧 ♡\n\nsci-maid.moe\n\n✦ 12/14 試營運・準備迎接開學日\n期待與各位在學院相遇！\n\n#希恩絲學院 #放課後女僕研究社 #台中女僕咖啡 #女僕咖啡廳 #線上校園參觀", en: "✦ The Academy Website Is Now Live ✦\n\nThe first class of new maids has been arriving one by one,\nand the academy has quietly begun its preparations for the opening!\n\nAren't you curious, too,\nabout the campus life that awaits?\n\nThe online campus is now officially open for visits! ♡\nEvery corner hides a little surprise waiting to be discovered.\n\nBefore the school term officially begins,\nwhy not take a campus tour of your own? ♡\n\nsci-maid.moe\n\n✦ 12/14 Trial opening — getting ready to welcome the first day of school\nWe look forward to meeting you at the academy!\n\n#希恩絲學院 #放課後女僕研究社 #台中女僕咖啡 #女僕咖啡廳 #線上校園參觀", ja: "✦ 学院の公式サイト、正式オープン ✦\n\n第一期のメイド新入生たちが続々と到着し、\n学院でも開校前の準備がひそかに始まっています！\n\nみなさんも気になりませんか、\nこれからのキャンパスライフが？\n\nオンラインキャンパスが正式に公開されました！♡\nどの角にも、探索を待つ小さな驚きが隠れています。\n\n正式な開校の前に、\nあなただけのキャンパスツアーはいかがですか ♡\n\nsci-maid.moe\n\n✦ 12/14 プレオープン・開校日に向けて準備中\n学院でみなさんにお会いできるのを楽しみにしています！\n\n#希恩絲學院 #放課後女僕研究社 #台中女僕咖啡 #女僕咖啡廳 #線上校園參觀" } },
          { img: 'assets/img/ig-02.webp', date: '2026.11.19', url: 'https://www.instagram.com/p/Df7MXNCtRsw/', cap: { zh: '女僕招募中', en: 'Maid recruitment now open', ja: 'メイド募集中' }, full: { zh: "✦ ⋆ ˚｡⋆୨୧˚ 私立希恩絲學院 ˚୨୧⋆｡˚ ⋆ ✦\n\n放課後女僕研究社｜社員招募中！\n\n叮咚——🔔\n\n一封來自希恩絲學院的入學邀請，正等待著妳開啟。\n\n在這座充滿夢想的學院裡，\n每一位少女都有屬於自己的故事。\n\n放學後的鐘聲響起，\n神祕的研究社教室即將開放。\n\n而我們，正在尋找願意一起寫下故事的妳。\n\n✧ 本次招募對象\n・喜歡動漫、Cosplay、ACG 文化\n・喜歡與人互動，願意學習服務工作\n・對女僕文化及角色扮演有興趣\n・無相關經驗也歡迎報名！\n\n✧ 學院所在地\n台中市北區 ｜科博館對面\n\n✧ 入學申請方式\n填寫個人入學申請表單\nsci-maid.moe\n通過初步審核後，將另行通知面試。\n#女僕招募 #台中女僕咖啡 #希恩絲學院 #放課後女僕研究社" } }
        ]
      },
      spots: [
        { id: 'paper', r: [793, 563, 168, 78], label: { zh: '報紙：最新消息', en: 'Newspaper: latest news', ja: '新聞：お知らせ' },
          panel: { type: 'doc', paper: true, title: { zh: '最新消息', en: 'Latest news', ja: 'お知らせ' },
            news: [
              { date: '2026.12.14', t: { zh: '放課後女僕研究社・試營運開始', en: 'After-School Maid Club: trial opening begins', ja: '放課後メイド研究会・プレオープン開始' } },
              { date: '2026.12.09', t: { zh: '女僕招募・第二批面試', en: 'Maid recruitment: second-round interviews', ja: 'メイド募集・第二回面接' } },
              { date: '2026.12.08', t: { zh: '女僕招募・投單截止', en: 'Maid recruitment: applications close', ja: 'メイド募集・応募締切' } },
              { date: '2026.12.03', t: { zh: '學院官網・互動地圖公開', en: 'The academy website and interactive map are live', ja: '学院公式サイト・インタラクティブマップ公開' } },
              { date: '2026.11.19', t: { zh: '女僕招募中：招生處開放投單', en: 'Now recruiting maids — admissions are open', ja: 'メイド募集中：入学受付で応募受付中' } }
            ] } },
        { id: 'camera', r: [450, 550, 95, 75], label: { zh: '相機', en: 'Camera', ja: 'カメラ' },
          panel: { type: 'doc', title: { zh: '採訪與合作', en: 'Press & collaborations', ja: '取材・コラボ' },
            list: [{ zh: '採訪與聯名加盟聯絡：yume.verse.studio@gmail.com', en: 'Press, co-branding & franchising: yume.verse.studio@gmail.com', ja: '取材・コラボ・加盟の連絡先：yume.verse.studio@gmail.com' }] } },
        { id: 'polaroid', r: [1000, 573, 185, 68], label: { zh: '散落的拍立得', en: 'Polaroids', ja: 'チェキ' },
          panel: { type: 'doc', title: { zh: '拍立得', en: 'Polaroids', ja: 'チェキ' },
            list: [{ zh: '拍立得：一張 NT$200，附簡單的單色簽繪', en: 'Polaroid: NT$200 each, with a simple one-colour autograph drawing', ja: 'チェキ：1枚 NT$200、シンプルな単色サイン描き付き' }, { zh: '數位拍：NT$200', en: 'Digital photo: NT$200', ja: 'デジタル撮影：NT$200' }, { zh: '牆拍：NT$300', en: 'Wall photo: NT$300', ja: '壁撮影：NT$300' }],
            actions: [{ label: { zh: '去活動教室看年曆', en: 'See the events calendar', ja: 'イベント教室の年間予定へ' }, go: 'events' }] } },
      ]
    },

    /* ───────── 圖書館 ───────── */
    library: {
      building: 'library', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_book.webp', ar: 0.514, x: 1085, y: 888, h: 560, bub: [90, 120], from: 'r',
        line: { zh: '哇、書頁飛走了……！設定資料在左邊的書架上！', en: 'Whoa, the pages are flying…! The lore books are on the left shelves!', ja: 'わわっ、ページが…！設定資料は左の本棚だよ！' },
        actions: [{ label: { zh: '看設定資料', en: 'Read the lore', ja: '設定資料を見る' }, spot: 'shelves' }] }],
      info: [{ zh: '學院的來歷、世界觀跟傳說，都寫在這裡的書架上。', en: 'The academy’s history, its world and its legends are all written on these shelves.', ja: '学院の来歴も、世界観も、伝説も、ここの本棚に記されています。' }],
      spots: [
        { id: 'shelves', r: [0, 0, 365, 610], label: { zh: '書架', en: 'Bookshelves', ja: '本棚' }, primary: true,
          panel: { type: 'tabs', style: 'books', title: { zh: '學院設定資料', en: 'Academy lore', ja: '学院の設定資料' },
            tabs: [
              { label: { zh: '學院沿革', en: 'History', ja: '学院の沿革' }, body: [{ zh: '希恩絲學院誕生在第二次科學革命之後。那場革命把知識從少數學者與貴族的手中，交回每一個人的手裡——普通市民、工匠、學生，甚至年輕的女僕，都開始有機會參與實驗、發明與研究。', en: 'Science Academy was born after the Second Scientific Revolution — the movement that took knowledge out of the hands of a few scholars and nobles and gave it back to everyone. Ordinary citizens, craftspeople, students, and even young maids began to take part in experiments, inventions and research.', ja: '希恩絲学院は、第二次科学革命のあとに生まれました。その革命は、知識を少数の学者と貴族の手から、すべての人の手へと戻しました。普通の市民、職人、学生、そして若いメイドまでもが、実験や発明、研究に参加できるようになったのです。' }, { zh: '學院就是在這樣的浪潮裡成立的學術機構。學生們在這裡學習科學、天文學、人文哲學與優雅儀態，也透過手工製作、實驗與社團活動，把知識用進日常生活。學院的精神是：讓知識成為每個人的力量，讓好奇心成為探索世界的起點。', en: 'The academy was founded in that tide, as a place where students learn science, astronomy, humanistic philosophy and graceful deportment — and, through making, experiments and club activities, put knowledge to work in daily life. Its spirit: let knowledge become everyone’s strength, and curiosity the starting point of every exploration.', ja: '学院はその流れの中で生まれた学術機関です。学生たちは科学、天文学、人文哲学と優雅な立ち居振る舞いを学び、手作りや実験、部活動を通して知識を日常に活かします。学院の精神は——知識をすべての人の力に、好奇心を世界を探索する出発点に。' }] },
              { label: { zh: '詳細世界觀', en: 'The world in detail', ja: '世界観の詳細' }, body: [{ zh: '希恩絲學院所在的地方，是一個與我們的世界有著相同自然法則、卻走上不同道路的平行世界。這裡沒有經歷工業革命，人類沒有把文明建立在大型機械與電子設備上，而是在漫長的探索裡，發現自然界除了物質與能量，還存在著尚未被完全理解的資訊秩序。', en: 'The academy stands in a parallel world — the same laws of nature as ours, but a different road taken. There was no industrial revolution here. Instead of building civilisation on heavy machinery and electronics, people slowly discovered that nature holds not only matter and energy, but an order of information not yet fully understood.', ja: '希恩絲学院のある場所は、私たちの世界と同じ自然法則を持ちながら、違う道を歩んだ平行世界です。ここでは産業革命が起こらず、人類は文明を大型機械と電子機器の上に築きませんでした。長い探索の中で、自然には物質とエネルギーのほかに、まだ完全には理解されていない情報の秩序があると気づいたのです。' }, { zh: '這個世界最具代表性的技術，叫做「自然演算學」：讓晶體、礦物、植物與菌絲這些天然材料，透過結構、排列與交互作用，形成能處理資訊的系統。它有四大領域——晶體演算學、礦物交互學、生體演算學與複合演算學。而把這套技術推進到彷彿擁有智慧的程度，就是自然智慧：它不是會說話的機器人，也不是螢幕裡的助理，而是融進材料與工具之中的運算。', en: 'Its signature technology is called “Natural Computation”: crystals, minerals, plants and mycelium arranged so their structures and interactions process information. It has four fields — Crystal Computation, Mineral Interactions, Biotic Computation and Composite Computation. Pushed far enough, it becomes Natural Intelligence: not a talking robot, not an assistant on a screen, but computation woven into materials and tools themselves.', ja: 'この世界を代表する技術は「自然演算学」。結晶、鉱物、植物、菌糸といった天然素材が、構造と配列と相互作用によって情報を処理する仕組みです。分野は四つ——結晶演算学、鉱物交互学、生体演算学、複合演算学。そしてこの技術が知性のように振る舞うところまで進んだものが「自然知性」。話すロボットでも、画面の中のアシスタントでもなく、素材と道具の中に溶け込んだ演算です。' }, { zh: '所以這個世界的科技，常常不像科技：一件木製小玩具、一組玻璃器皿、一顆漂亮的水晶，都可能藏著複雜的設計。城市與學院保留著歐洲古典的模樣——石材、木材與玻璃，手稿、書信與圖書館。人們相信，科學與藝術、工藝從來沒有分開過。', en: 'So technology here rarely looks like technology: a small wooden toy, a set of glassware, a beautiful crystal may hide intricate design. Cities and academies keep a classical European face — stone, wood and glass; manuscripts, letters and libraries. Here, science, art and craft were never separate things.', ja: 'だからこの世界の技術は、技術らしく見えないことが多いのです。小さな木のおもちゃ、ガラス器具、美しい水晶の中に、複雑な設計が隠れていることも。街と学院はヨーロッパ古典の姿を保ち——石材、木材、ガラス、手稿、手紙、図書館。科学と芸術と工芸は、ここでは決して分かれていません。' }], actions: [{ label: { zh: '回地球儀看簡介', en: 'Back to the globe', ja: '地球儀の紹介へ' }, spot: 'globe' }] },
              { label: { zh: '自然演算學', en: 'Natural Computation', ja: '自然演算学' }, body: [{ zh: '自然演算學是希恩絲世界的科學根基。這個世界沒有工業革命，人們發現：某些晶體能記住受刺激後的狀態、對訊號產生反應，甚至像生物一樣彼此傳遞訊息——運算不是發生在機器裡，而是發生在材料與自然之中。', en: 'Natural Computation is the scientific foundation of this world. Here there was no industrial revolution; instead, people discovered that certain crystals can remember the state they were stimulated into, react to signals, and even pass messages to one another like living things. Computation does not happen inside machines — it happens in materials and in nature itself.', ja: '自然演算学は、希恩絲の世界の科学の根幹です。この世界に産業革命はなく、人々は発見しました——ある種の結晶は、刺激を受けた状態を記憶し、信号に反応し、生き物のように互いにメッセージを伝え合うことさえできる。演算は機械の中でではなく、素材と自然の中で行われるのです。' }, { zh: '學院的晶體計時器、狀態記憶裝置與自然演算盒，用的都是這門學問。在學院裡，它也化作一套抽卡系統：抽卡蒐集晶體碎片，把碎片合成，就能換到女僕周邊、掛軸、拍立得兌換券等學院收藏。', en: 'The academy’s crystal timers, state-memory devices and natural computation boxes all rest on this science. Within the academy it also takes the form of a gacha system: draw cards to gather crystal shards, synthesize the shards, and exchange them for academy treasures such as maid merchandise, hanging scrolls and polaroid vouchers.', ja: '学院の結晶時計、状態記憶装置、そして自然演算ボックスは、すべてこの学問の応用です。学院の中では、それはガチャシステムにもなっています——ガチャで結晶の欠片を集め、合成することで、メイドグッズや掛け軸、チェキ引換券などの学院の収蔵品と交換できます。' }], list: [{ zh: '晶體演算學：晶體如何承載、處理與傳遞資訊', en: 'Crystal Computation: how crystals carry, process and transmit information', ja: '結晶演算学 Crystal Computation：結晶が情報を担い、処理し、伝える仕組み' }, { zh: '礦物交互學：不同礦物組合後產生的複合物理反應', en: 'Mineral Interactions: the compound physical reactions produced when different minerals are combined', ja: '鉱物交互学 Mineral Interactions：異なる鉱物を組み合わせたときに生じる複合的な物理反応' }, { zh: '生體演算學：利用細胞、菌絲及植物的自然運算能力', en: 'Biotic Computation: harnessing the natural computing ability of cells, mycelium and plants', ja: '生体演算学 Biotic Computation：細胞・菌糸・植物の自然な演算能力を利用する学問' }, { zh: '複合演算學：多種天然材料協同形成的資訊處理系統', en: 'Composite Computation: information-processing systems formed by multiple natural materials working together', ja: '複合演算学 Composite Computation：複数の天然素材が協調して形づくる情報処理システム' }], actions: [{ label: { zh: '看礦晶標本', en: 'See the crystal specimens', ja: '鉱石の標本を見る' }, spot: 'crystals' }] },
              { label: { zh: '劇情故事', en: 'Storylines', ja: 'ストーリー' }, body: [{ zh: '在希恩絲學院，每一位女僕都有屬於自己的故事。', en: 'At Science Academy, every maid has a story of her own.', ja: '希恩絲学院では、メイド一人ひとりに、自分だけの物語があります。' }, { zh: '學院特色的好感度互動系統，記錄著你與每一位女僕的相遇。隨著好感度提升，專屬互動會一項一項解鎖——只有你能收到的訊息、只有你能參加的活動，還有只屬於你們兩個人的獨立劇情。', en: 'The academy’s signature bond system records every encounter between you and each maid. As your bond grows, exclusive interactions unlock one by one — messages only you receive, events only you can join, and an independent storyline that belongs to the two of you alone.', ja: '学院ならではの好感度システムは、あなたとメイド一人ひとりの出会いを記録します。好感度が上がるにつれて、専用の交流が一つずつ解放されます——あなただけが受け取るメッセージ、あなただけが参加できるイベント、そして二人だけの独立したストーリー。' }, { zh: '故事怎麼發展，由你們的相處決定。學院裡的每一位女僕，都可以發展出一段專屬於你的故事。', en: 'How the story unfolds is up to the two of you. Every maid in the academy can become the heroine of a story that is yours alone.', ja: '物語がどう進むかは、二人の過ごし方次第。学院のどのメイドとも、あなただけの物語を紡ぐことができます。' }] },
              { label: { zh: '七大不可思議', en: 'Seven mysteries', ja: '七不思議' }, body: [{ zh: '學院裡流傳著七個傳說。它們不是鬼故事，而是只有真正融入學院生活的人，才有機會遇見的七件事——在學院裡，你可以親自把這七個傳說一個一個解開。', en: 'Seven legends circulate around the academy. They are not ghost stories, but seven things only those who truly become part of academy life will ever meet — and here at the academy, you can unlock all seven yourself.', ja: '学院には七つの伝説が伝わっています。それは怪談ではなく、学院の生活に深く溶け込んだ人だけが出会える七つの出来事——学院の中で、そのすべてを自分の手で解き明かすことができます。' }], list: [{ zh: '封閉的教室：在未營業時間和一位女僕兩個人一起來過希恩絲學院', en: 'The Sealed Classroom: Come to Science Academy outside opening hours, alone with one maid.', ja: '閉ざされた教室：営業時間外に、メイドと二人きりで希恩絲学院に来たことがある' }, { zh: '新學年的準備：在試營運期間的希恩絲學院消費三次以上', en: 'Preparing for the New School Year: Visit and spend at Science Academy at least three times during the trial period.', ja: '新学年の準備：プレオープン期間中に、希恩絲学院で3回以上利用する' }, { zh: '校園萬人迷：在同一間希恩絲學院獲得三位女僕70以上的好感度', en: 'The Campus Heartthrob: Earn a bond of 70 or more with three maids at the same Science Academy.', ja: '学園一の人気者：同じ希恩絲学院で、3人のメイドの好感度を70以上にする' }, { zh: '交換生計畫：進店打卡過兩個國家的希恩絲學院', en: 'The Exchange Student Plan: Check in at Science Academy locations in two different countries.', ja: '交換留学プラン：2か国の希恩絲学院でチェックインする' }, { zh: '攻陷之神：在第一次指名的一個月內，獲得一位女僕80以上好感度', en: 'The Conquering God: Within one month of your first nomination, earn a bond of 80 or more with one maid.', ja: '攻略の神：初めての指名から1か月以内に、1人のメイドの好感度を80以上にする' }, { zh: '學院地縛靈：打卡滿同一間希恩絲學院任一個月每一個營業日，且時數累積超過100小時', en: 'The Academy Earthbound Spirit: Check in at the same Science Academy on every business day of a month, with over 100 hours accumulated in total.', ja: '学園の地縛霊：同じ希恩絲学院で、ある月のすべての営業日にチェックインし、滞在時間が累計100時間を超える' }, { zh: '惡名昭彰：在希恩絲以外的任何一間女僕店被出禁', en: 'The Notorious One: Be banned from any maid café other than Science Academy.', ja: '悪名高き者：希恩絲学院以外のいずれかのメイド店で出禁になる' }] }
            ] } },
        { id: 'globe', r: [770, 460, 140, 225], label: { zh: '地球儀', en: 'Globe', ja: '地球儀' },
          panel: { type: 'doc', title: { zh: '世界觀', en: 'The world', ja: '世界観' },
            body: [{ zh: '這顆地球儀畫的，不是你熟悉的那個世界。希恩絲學院所在的世界沒有經歷工業革命——人們發現，自然材料本身就能處理資訊：晶體會記憶狀態、菌絲會傳遞訊號。於是文明沿著「自然演算學」的路走下去，把智慧織進木頭、玻璃與水晶裡，城市也留住了歐洲古典的模樣。想讀完整的世界設定，左邊書架上有分冊。', en: 'This globe does not show the world you know. In the academy’s world there was no industrial revolution — people found that natural materials themselves can process information: crystals remember states, mycelium carries signals. So civilisation followed Natural Computation, weaving intelligence into wood, glass and crystal, and the cities kept their classical European face. The full setting is shelved on the left, in volumes.', ja: 'この地球儀に描かれているのは、あなたの知る世界ではありません。学院のある世界では産業革命が起こらず、人々は天然素材そのものが情報を処理できると発見しました——結晶は状態を記憶し、菌糸は信号を伝えます。文明は「自然演算学」の道を進み、知性を木とガラスと水晶に織り込み、街はヨーロッパ古典の姿を保ちました。詳しい設定は、左の本棚の分冊でどうぞ。' }],
            actions: [{ label: { zh: '看詳細世界觀', en: 'Read the detailed worldview', ja: '詳しい世界観を読む' }, spot: 'shelves', tab: 1 }] } },
        { id: 'banner', r: [783, 294, 148, 112], mk: [84, 50], label: { zh: '學院校徽', en: 'Academy crest', ja: '学院の校章' },
          panel: { type: 'doc', title: { zh: '學院校徽', en: 'The academy crest', ja: '学院の校章' },
            body: [{ zh: '二樓布幔上繡著的，是希恩絲學院的校徽。藏青色的盾徽中央，是希恩絲 Science 的首字母 S 與環繞它的軌道環——象徵知識像星辰一樣運轉，永遠繞著好奇心前進。盾裡有一本攤開的書，盾外環著月桂葉，頂上繫著一朵百合花結。', en: 'Embroidered on the balcony banner is the crest of Science Academy. At the centre of the navy shield, the letter S — the first letter of Science — wears a ring like an orbit — knowledge turning like the stars, forever circling curiosity. Inside the shield is an open book; laurel leaves wreath it, and a single lily knot crowns the top.', ja: '2階の垂れ幕に刺繍されているのは、希恩絲学院の校章です。紺色の盾の中央には、軌道の環をまとった、Science の頭文字である文字 S——知識が星のように巡り、好奇心のまわりを回り続ける象徴。盾の中には開かれた本、周りには月桂樹の葉、上には一輪の百合の結び目。' }, { zh: '盾徽下方寫著 SCIENCE ACADEMY——「希恩絲」就是 Science，科學的意思。盾牌的兩側垂著鈴蘭花，鈴蘭的花語是「幸福再度來臨」，是學院送給每一位來訪者的祝福。它出現在制服的胸針上、圍裙的左下角，還有學院的每一面旗幟上。', en: 'Beneath the shield are the words SCIENCE ACADEMY — the academy’s name simply means Science. Beside the shield hang lilies of the valley, whose flower language is “happiness will come again” — a small blessing the academy offers every visitor. You will find the crest on the uniform brooch, on the lower-left of the apron, and on every banner the academy flies.', ja: '盾の下には SCIENCE ACADEMY の文字——「希恩絲」は Science、科学という意味です。盾の両側には鈴蘭の花が垂れています。鈴蘭の花言葉は「再び幸せが訪れる」——学院から訪れる人への小さな祝福です。制服のブローチ、エプロンの左下、そして学院のすべての旗に、この校章があります。' }] } },
        { id: 'stairs', r: [1360, 195, 170, 365], label: { zh: '螺旋梯', en: 'Spiral stairs', ja: 'らせん階段' },
          panel: { type: 'doc', title: { zh: '二樓', en: 'Upper floor', ja: '2階' },
            body: [{ zh: '二樓環廊還沒開放，之後會放更多資料。', en: 'The upper gallery isn’t open yet. More to come.', ja: '2階の回廊はまだ開いていません。今後公開予定です。' }] } },
        { id: 'crystals', r: [1345, 590, 325, 75], label: { zh: '礦晶標本', en: 'Crystal specimens', ja: '鉱石の標本' },
          panel: { type: 'doc', title: { zh: '礦晶標本', en: 'Crystal specimens', ja: '鉱石の標本' },
            body: [{ zh: '右邊櫃子裡排著的礦晶標本，是自然演算學的起點。在這個世界裡，晶體不只是漂亮的石頭——它們的結構能回應訊號、保留受過刺激後的狀態，是把「資訊」寫進自然材料的第一把鑰匙。', en: 'The crystal specimens in the right-hand cabinet are where Natural Computation begins. In this world, crystals are not merely beautiful stones — their structures answer signals and retain the states that stimuli leave behind: the first key to writing information into natural materials.', ja: '右の棚に並ぶ鉱石の標本は、自然演算学の出発点です。この世界では、結晶はただの美しい石ではありません——その構造は信号に応答し、受けた刺激の状態を保ちます。自然素材に「情報」を書き込む、最初の鍵です。' }],
            list: [{ zh: '晶體計時器：利用晶體規律的振盪來測量時間', en: 'Crystal timers: measuring time by a crystal’s regular oscillation', ja: '結晶時計：結晶の規則的な振動で時間を測る' }, { zh: '狀態記憶：晶體保留受刺激後的物理狀態，成為自然演算的材料', en: 'State memory: crystals keep the physical state a stimulus leaves, becoming material for natural computation', ja: '状態記憶：刺激を受けた状態を保ち、自然演算の材料になる' }, { zh: '訊號反應：不同礦物組合，會產生單一材料沒有的功能', en: 'Signal response: combined minerals gain functions no single material has', ja: '信号応答：鉱物の組み合わせで、単体にはない機能が生まれる' }, { zh: '自然演算盒：以複合材料模組完成簡單的資訊判斷，礦晶是它的核心', en: 'Natural computing boxes: composite modules making simple judgements — with crystals at their core', ja: '自然演算ボックス：複合素材のモジュールで簡単な情報判断を行う、その核が鉱石' }], actions: [{ label: { zh: '什麼是自然演算學？', en: 'What is Natural Computation?', ja: '自然演算学とは？' }, spot: 'shelves', tab: 2 }] } }

      ]
    },

    /* ───────── 學生食堂 ───────── */
    canteen: {
      building: 'canteen', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_wave.webp', ar: 0.517, x: 1042, y: 830, h: 470, from: 'r',
        line: { zh: '歡迎光臨！今天想吃點什麼呢？', en: 'Welcome home! What would you like today?', ja: 'お帰りなさいませ！今日は何にしますか？' },
        actions: [{ label: { zh: '看菜單', en: 'See the menu', ja: 'メニューを見る' }, spot: 'table_m' }, { label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, spot: 'table_l' }] }],
      info: [{ zh: '肚子餓了就來這裡。學院的餐點跟飲料，都在這張菜單上。', en: 'Hungry? Come here — the academy’s meals and drinks are all on this menu.', ja: 'お腹が空いたら、ここへ。学院のお料理と飲み物は、すべてこのメニューにあります。' }],
      // 桌上的菜單本（畫在場景上的小道具，位置是像素）
      props: [{ type: 'plate', x: 312, y: 668, w: 66 }, { type: 'menu', x: 795, y: 666, w: 62 }, { type: 'cup', x: 1272, y: 664, w: 42 }],
      menu: {
        title: { zh: '學生食堂菜單', en: 'Canteen menu', ja: '学生食堂メニュー' },
        note: null,
        tabs: [
          { key: 'main', label: { zh: '主餐', en: 'Mains', ja: 'メイン' }, items: [
            { name: { zh: '海南舒肥雞胸', en: 'Hainan sous-vide chicken breast', ja: '海南スービエ鶏むね' }, img: 'assets/img/dish-01.webp', desc: { zh: '鮮嫩舒肥雞胸搭配鹹香蔥油醬，清爽順口，每一口都吃得到蔥香。', en: 'Tender sous-vide chicken breast with savoury scallion oil — light and full of flavour.', ja: 'しっとりスービエ鶏むねに香りよいネギ油ソース。あっさり爽やか。' }, price: 'NT$209', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '口水舒肥雞胸', en: 'Sous-vide chicken breast, mouth-watering style', ja: 'よだれ鶏むね（スービエ）' }, img: 'assets/img/dish-02.webp', desc: { zh: '鮮嫩舒肥雞胸淋上香辣口水醬，微麻帶勁、香氣十足，開胃又下飯。', en: 'Sous-vide chicken breast under a spicy, gently numbing sauce — very appetising.', ja: 'スービエ鶏むねに香辣ダレ。ほのかなシビれが食欲をそそります。' }, price: 'NT$209' },
            { name: { zh: '泰式檸香舒肥雞胸', en: 'Thai lemon sous-vide chicken breast', ja: 'タイ風レモン鶏むね（スービエ）' }, img: 'assets/img/dish-03.webp', desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香，酸香清爽。※ 含香菜。', en: 'Juicy sous-vide chicken with Thai lemon — bright and refreshing. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$209' },
            { name: { zh: '簡單素餐盒', en: 'Simple vegetarian box', ja: 'シンプルベジタブルボックス' }, img: 'assets/img/dish-04.webp', desc: { zh: '以時蔬與半顆蛋為主的素餐盒，簡單清爽。', en: 'A simple vegetarian box with seasonal vegetables and half an egg.', ja: '旬の野菜と半分の卵の、シンプルなベジボックス。' }, price: 'NT$209' },
            { name: { zh: '蔥油海南雞', en: 'Hainan chicken with scallion oil', ja: 'ネギ油の海南チキン' }, img: 'assets/img/dish-05.webp', desc: { zh: '使用新鮮雞腿肉舒肥，搭配經典蔥油醬，清爽油嫩多汁。', en: 'Sous-vide chicken leg with classic scallion oil — juicy and light.', ja: 'スービエ鶏ももに定番のネギ油。ジューシーで爽やか。' }, price: 'NT$229' },
            { name: { zh: '香辣口水雞', en: 'Spicy mouth-watering chicken', ja: '香辣よだれ鶏' }, img: 'assets/img/dish-06.webp', desc: { zh: '使用新鮮雞腿肉舒肥，搭配自製獨門口水醬，香而微辣。', en: 'Sous-vide chicken leg with the house spicy sauce — fragrant with a gentle kick.', ja: 'スービエ鶏ももに自家製の香辣ダレ。香り高く、ほどよい辛さ。' }, price: 'NT$229' },
            { name: { zh: '泰式檸香舒肥雞', en: 'Thai lemon sous-vide chicken', ja: 'タイ風レモンチキン（スービエ）' }, img: 'assets/img/dish-07.webp', desc: { zh: '舒肥雞肉鮮嫩多汁，搭配泰式檸香風味，酸香清爽、開胃順口。※ 含香菜。', en: 'Juicy sous-vide chicken leg with Thai lemon. *Contains coriander.', ja: 'タイ風レモンの酸味が爽やか。※パクチー入り。' }, price: 'NT$229' },
            { name: { zh: '義式香料爐烤雞', en: 'Italian-spiced roast chicken', ja: 'イタリアンスパイスのローストチキン' }, img: 'assets/img/dish-08.webp', desc: { zh: '選用去骨雞腿肉，以義式香料醃製爐烤。', en: 'Boneless chicken leg marinated in Italian spices and roasted.', ja: '骨なし鶏ももをイタリアンスパイスで漬け込み、炉焼きに。' }, price: 'NT$239' },
            { name: { zh: '香蒜雞腿排', en: 'Garlic chicken leg steak', ja: 'ガーリックチキンステーキ' }, img: 'assets/img/dish-09.webp', desc: { zh: '選用去骨雞腿肉，拌入新鮮蒜頭及椒鹽，經典台味。', en: 'Boneless chicken leg with fresh garlic and pepper salt — a classic Taiwanese flavour.', ja: '骨なし鶏ももに生ニンニクと椒塩。定番の台湾の味。' }, price: 'NT$239', tag: { zh: '人氣', en: 'Popular', ja: '人気' } },
            { name: { zh: '醬香照燒雞', en: 'Teriyaki-glazed chicken', ja: '照り焼きチキン' }, img: 'assets/img/dish-10.webp', desc: { zh: '去骨雞腿裹上醬香照燒醬，鹹甜下飯。', en: 'Boneless chicken leg in a savoury-sweet teriyaki glaze.', ja: '骨なし鶏ももに照り焼きソース。甘辛くてごはんが進みます。' }, price: 'NT$239' },
            { name: { zh: '義式香料蝦', en: 'Italian-spiced prawns', ja: 'イタリアンスパイス海老' }, img: 'assets/img/dish-11.webp', desc: { zh: '去殼鮮蝦以匈牙利紅椒與義式香料醃製，鮮甜彈牙，無需剝殼。', en: 'Peeled prawns marinated with Hungarian paprika and Italian spices — sweet and springy.', ja: '殻むき海老をパプリカとイタリアンスパイスで。甘くてぷりぷり、殻むき不要。' }, price: 'NT$270' },
            { name: { zh: '檸檬椒鹽鮭魚', en: 'Lemon pepper-salt salmon', ja: 'レモン椒塩サーモン' }, img: 'assets/img/dish-12.webp', desc: { zh: '鮮嫩鮭魚搭配檸檬清香與椒鹽提味，清爽不失鮮美。', en: 'Tender salmon with lemon and pepper salt — fresh and delicate.', ja: '柔らかなサーモンにレモンの香りと椒塩。爽やかで旨みたっぷり。' }, price: 'NT$270' },
            { name: { zh: '檸香慢蒸鱸魚', en: 'Lemon slow-steamed sea bass', ja: 'レモンの慢蒸スズキ' }, img: 'assets/img/dish-13.webp', desc: { zh: '選用新鮮鱸魚低溫慢蒸，保留細嫩口感，搭配自製香檸醬，清爽滑嫩。※ 含香菜。', en: 'Fresh sea bass slow-steamed with a house lemon sauce. *Contains coriander.', ja: '新鮮なスズキを低温でじっくり蒸し、自家製レモンソースで。※パクチー入り。' }, price: 'NT$270' },
            { name: { zh: '黑胡椒骰牛', en: 'Black-pepper diced beef', ja: '黒胡椒サイコロ牛' }, img: 'assets/img/dish-14.webp', desc: { zh: '選用美國 Choice 板腱舒肥，骰子牛撒上特選粗黑胡椒鹽。', en: 'US Choice flat-iron sous-vide, diced and dusted with coarse black-pepper salt.', ja: 'アメリカ産Choice板腱のスービエをサイコロ状に。粗挽き黒胡椒塩で。' }, price: 'NT$280' },
            { name: { zh: '老饕嫩牛', en: 'Gourmet tender beef', ja: '老饕嫩牛' }, img: 'assets/img/dish-15.webp', desc: { zh: '精選嫩牛肉，口感軟嫩，專為懂吃的客人準備。', en: 'Selected tender beef, soft and rich — for those who know.', ja: '厳選した嫩牛肉。柔らかく、味わい深く。' }, price: 'NT$240' },
            { name: { zh: '海南雞拼骰牛', en: 'Hainan chicken & diced beef', ja: '海南雞拼骰牛' }, img: 'assets/img/dish-16.webp', desc: { zh: '招牌蔥油海南雞配上一整份美國 Choice 板腱舒肥骰子牛，一次滿足想吃雞與牛的慾望。', en: 'Signature Hainan chicken plus a full portion of diced beef.', ja: '看板の海南チキンとサイコロ牛の盛り合わせ。' }, price: 'NT$320' },
            { name: { zh: '海南雞拼義式蝦', en: 'Hainan chicken & Italian prawns', ja: '海南雞拼義式蝦' }, img: 'assets/img/dish-17.webp', desc: { zh: '蔥油海南雞＋義式香料蝦，雞肉與海鮮一次滿足。', en: 'Hainan chicken + Italian-spiced prawns.', ja: '海南チキン＋イタリアンスパイス海老。' }, price: 'NT$320' },
            { name: { zh: '口水雞拼骰牛', en: 'Mouth-watering chicken & diced beef', ja: '口水雞拼骰牛' }, img: 'assets/img/dish-18.webp', desc: { zh: '獨門香辣口水雞，配上一整份美國 Choice 板腱骰子牛。', en: 'Spicy mouth-watering chicken + diced beef.', ja: '香辣よだれ鶏＋サイコロ牛。' }, price: 'NT$320' },
            { name: { zh: '口水雞拼義式蝦', en: 'Mouth-watering chicken & Italian prawns', ja: '口水雞拼義式蝦' }, img: 'assets/img/dish-19.webp', desc: { zh: '香辣口水雞＋義式香料蝦，香辣與鮮甜。', en: 'Spicy chicken + Italian-spiced prawns.', ja: '香辣よだれ鶏＋イタリアンスパイス海老。' }, price: 'NT$320' },
            { name: { zh: '爐烤雞拼骰牛', en: 'Roast chicken & diced beef', ja: '爐烤雞拼骰牛' }, img: 'assets/img/dish-20.webp', desc: { zh: '義式香料爐烤雞＋骰子牛。', en: 'Italian roast chicken + diced beef.', ja: 'イタリアンローストチキン＋サイコロ牛。' }, price: 'NT$320' },
            { name: { zh: '爐烤雞拼義式蝦', en: 'Roast chicken & Italian prawns', ja: '爐烤雞拼義式蝦' }, img: 'assets/img/dish-21.webp', desc: { zh: '義式香料爐烤雞＋義式香料蝦。', en: 'Italian roast chicken + Italian-spiced prawns.', ja: 'イタリアンローストチキン＋イタリアンスパイス海老。' }, price: 'NT$320' },
            { name: { zh: '香蒜雞拼骰牛', en: 'Garlic chicken & diced beef', ja: '香蒜雞拼骰牛' }, img: 'assets/img/dish-22.webp', desc: { zh: '香蒜雞腿排＋骰子牛，蒜香與肉香。', en: 'Garlic chicken + diced beef.', ja: 'ガーリックチキン＋サイコロ牛。' }, price: 'NT$320' },
            { name: { zh: '香蒜雞拼義式蝦', en: 'Garlic chicken & Italian prawns', ja: '香蒜雞拼義式蝦' }, img: 'assets/img/dish-23.webp', desc: { zh: '香蒜雞腿排＋義式香料蝦。', en: 'Garlic chicken + Italian-spiced prawns.', ja: 'ガーリックチキン＋イタリアンスパイス海老。' }, price: 'NT$320' },
            { name: { zh: '義式蝦拼骰牛', en: 'Italian prawns & diced beef', ja: '義式蝦拼骰牛' }, img: 'assets/img/dish-24.webp', desc: { zh: '義式香料蝦＋骰子牛，海陸雙拼。', en: 'Italian-spiced prawns + diced beef — surf and turf.', ja: 'イタリアンスパイス海老＋サイコロ牛の海陸盛り。' }, price: 'NT$340' },
            { name: { zh: '檸檬鮭魚拼義式蝦', en: 'Lemon salmon & Italian prawns', ja: '檸檬鮭魚拼義式蝦' }, img: 'assets/img/dish-25.webp', desc: { zh: '檸檬椒鹽鮭魚＋義式香料蝦，海鮮雙拼。', en: 'Lemon salmon + Italian-spiced prawns — a seafood duo.', ja: 'レモンサーモン＋イタリアンスパイス海老の海鮮盛り。' }, price: 'NT$340' },
            { name: { zh: '檸檬鮭魚拼骰牛', en: 'Lemon salmon & diced beef', ja: '檸檬鮭魚拼骰牛' }, img: 'assets/img/dish-26.webp', desc: { zh: '一整份檸檬椒鹽鮭魚配上美國 Choice 板腱牛，豪華享受，營養和蛋白質爆表。', en: 'A whole lemon salmon with US Choice beef — the deluxe choice.', ja: 'レモンサーモンと板腱牛の豪華な盛り合わせ。' }, price: 'NT$360' }
          ] },
          { key: 'set', label: { zh: '套餐服務', en: 'Set services', ja: 'セットサービス' }, items: [
            { img: 'assets/img/dish-27.webp', imgs: ['assets/img/dish-27.webp', 'assets/img/dish-27b.webp', 'assets/img/dish-27c.webp'], name: { zh: '畫盤', en: 'Plate drawing', ja: 'お皿アート' }, desc: { zh: '在學院的餐盤上，用巧克力醬為你畫圖；送兩塊英國餅乾，並為你鋪好桌墊。', en: 'A drawing in chocolate sauce on an academy plate; includes two British biscuits, and we lay your table mat.', ja: '学院のお皿にチョコレートソースで絵を描きます。イギリスのビスケット2枚付き、テーブルマットも敷きます。' }, price: 'NT$150' },
            { img: 'assets/img/dish-28.webp', name: { zh: '施魔法', en: 'Magic spell', ja: 'おまじない' }, desc: { zh: '為你鋪好桌墊，再為食物施上變好吃的魔法。', en: 'We lay your table mat, then cast the make-it-delicious spell on your food.', ja: 'テーブルマットを敷いて、お持ち込みの料理に「おいしくなるおまじない」をかけます。' }, price: 'NT$50' }
          ] },
          { key: 'drink', label: { zh: '飲料', en: 'Drinks', ja: 'ドリンク' }, items: [
            { img: 'assets/img/dish-29.webp', name: { zh: '可樂', en: 'Cola', ja: 'コーラ' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-30.webp', name: { zh: '雪碧', en: 'Sprite', ja: 'スプライト' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-31.webp', name: { zh: '咖啡', en: 'Coffee', ja: 'コーヒー' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-32.webp', name: { zh: '果汁', en: 'Juice', ja: 'ジュース' }, desc: { zh: '學院贈送。', en: 'On the academy.', ja: '学院からの贈り物。' }, price: { zh: '免費', en: 'Free', ja: '無料' } },
            { img: 'assets/img/dish-33.webp', name: { zh: '黃金蕎麥茶', en: 'Golden buckwheat tea', ja: '黄金そば茶' }, desc: { zh: '黃金蕎麥茶，茶香清爽、回甘順口。', en: 'Golden buckwheat tea — fragrant, with a clean, smooth finish.', ja: '黄金そば茶。香ばしく、すっきりした後味。' }, price: 'NT$100' },
            { img: 'assets/img/dish-34.webp', name: { zh: '玫瑰烏龍茶', en: 'Rose oolong tea', ja: 'ローズ烏龍茶' }, desc: { zh: '玫瑰烏龍茶，烏龍茶香裡帶著淡淡玫瑰氣息。', en: 'Rose oolong tea — oolong with a whisper of rose.', ja: 'ローズ烏龍茶。烏龍の香りにバラの気配。' }, price: 'NT$100' }
          ] }
        ]
      },
      spots: [
        { id: 'table_l', r: [175, 590, 425, 215], label: { zh: '左邊長桌：套餐服務', en: 'Left table: set services', ja: '左の長机：セットサービス' }, primary: true, panel: { type: 'menu', tab: 'set' } },
        { id: 'table_m', r: [660, 590, 350, 220], label: { zh: '中間長桌：主餐菜單', en: 'Middle table: mains', ja: '中央の長机：メイン' }, panel: { type: 'menu', tab: 'main' } },
        { id: 'table_r', r: [1075, 590, 430, 215], label: { zh: '右邊長桌：飲料', en: 'Right table: drinks', ja: '右の長机：ドリンク' }, panel: { type: 'menu', tab: 'drink' } },
        { id: 'fireplace', bare: true, nodot: true, r: [65, 415, 230, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'fire' } }
      ]
    },

    /* ───────── 女僕咖啡廳───────── */
    club: {
      building: 'club', base: [1671, 941],
      chars: [{ src: 'assets/img/maid_curtsy.webp', ar: 0.556, x: 735, y: 905, h: 560, from: 'l',
        line: { zh: '歡迎回來，主人。放學後辛苦了。', en: 'Welcome home, Master. You must be tired after school.', ja: 'お帰りなさいませ、ご主人様・お嬢様。放課後おつかれさまです。' },
        actions: [{ label: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' }, spot: 'shopinfo' }, { label: { zh: '預約方案', en: 'Plans & booking', ja: 'ご利用プラン' }, spot: 'table_r' }] }],
      info: [{ zh: '學院會有很多女僕表演、音樂演出，還有學院風的活動，歡迎來玩。', en: 'The academy has plenty of maid performances, music shows and academy-style events. Come and join us.', ja: '学院では、メイドのパフォーマンスや音楽の演奏、学院らしいイベントがたくさんあります。ぜひ遊びに来てください。' }],
      panels: {
        shopinfo: { type: 'doc', title: { zh: '店舖資訊', en: 'Shop info', ja: '店舗情報' },
          list: [{ zh: '地址：待公布', en: 'Address: to be announced', ja: '住所：公開をお待ちください' }, { zh: '營業時間：每日 13:00–22:00', en: 'Hours: 13:00–22:00, every day', ja: '営業時間：毎日 13:00–22:00' }, { zh: '公休日：無，週一至週日皆營業', en: 'Closed: none — open seven days a week', ja: '定休日：なし（月曜から日曜まで毎日営業）' }] }
      },
      spots: [
        { id: 'window', r: [130, 60, 420, 300], label: { zh: '窗戶：室外花園', en: 'Windows: the garden', ja: '窓：庭園' },
          panel: { type: 'doc', title: { zh: '室外花園', en: 'The garden', ja: '庭園' },
            body: [{ zh: '窗外是學院的玫瑰花園。這張地圖還沒有開放到花園——等玫瑰開的時候，再一起去散步吧。', en: 'Outside the window is the academy rose garden. This map does not reach the garden yet — when the roses bloom, let us take a walk together.', ja: '窓の外は学院のバラ園です。このマップはまだ庭園まで開いていません——バラの咲くころ、一緒にお散歩しましょう。' }] } },
        { id: 'table_r', r: [1095, 490, 525, 330], label: { zh: '前方茶桌：預約方案', en: 'Front table: plans & booking', ja: '手前のテーブル：ご利用プラン' },
          panel: { type: 'doc', title: { zh: '預約方案', en: 'Plans & booking', ja: 'ご利用プランとご予約' },
            list: [{ zh: '一般座位 NT$200（每次入座 90 分鐘）', en: 'Regular seat NT$200 (90 minutes per seating)', ja: '通常席 NT$200（1回90分）' }, { zh: '暢飲 NT$300（每次入座 90 分鐘）', en: 'Free-flow drinks NT$300 (90 minutes per seating)', ja: '飲み放題 NT$300（1回90分）' }, { zh: '拍立得合照另計', en: 'Polaroids are extra', ja: 'チェキは別料金' }, { hd: 1, zh: '訂位方式：', en: 'How to book:', ja: 'ご予約方法：' }, { sub: 1, zh: '學院官方App', en: 'The official Academy App', ja: '学院公式アプリ' }, { sub: 1, zh: 'Instagram 私訊（@sci.maid）', en: 'Instagram DM (@sci.maid)', ja: 'Instagram（@sci.maid）のDM' }, { sub: 1, zh: '希恩絲學院 LINE 官方帳號（@sci-maid）', en: 'Science Academy LINE official account (@sci-maid)', ja: '希恩絲学院のLINE公式アカウント（@sci-maid）' }, { sub: 1, zh: '官方網站（下方連結）', en: 'The official website (link below)', ja: '公式サイト（下のリンク）' }],
            actions: [{ label: { zh: '線上訂位', en: 'Book online', ja: 'オンライン予約' }, url: 'https://sci-maid.moe/reservation' }] } },
        { id: 'table_l', r: [125, 440, 400, 300], label: { zh: '左邊茶桌：菜單介紹', en: 'Left table: the menu', ja: '左のテーブル：メニュー紹介' },
          panel: { type: 'doc', title: { zh: '菜單介紹', en: 'About the menu', ja: 'メニューについて' },
            body: [{ zh: '咖啡廳的餐點在學生食堂：主餐、套餐服務與飲料都整理在食堂的菜單裡。學院沒有廚房，是用一點神奇的方法，把好吃的餐點送到你面前。', en: 'The café’s food lives in the Student Canteen: mains, set services and drinks are all on the canteen menu. The academy has no kitchen — your meal arrives by a slightly magical method.', ja: 'カフェのお食事は学生食堂で。メイン、セットサービス、ドリンクは食堂のメニューにまとめてあります。学院に厨房はありません——お料理は、ちょっと不思議な方法であなたの前に届きます。' }],
            actions: [{ label: { zh: '去學生食堂看菜單', en: 'See the canteen menu', ja: '学生食堂のメニューへ' }, go: 'canteen' }] } },
      ]
    },

    /* ───────── 活動教室 ───────── */
    events: {
      building: 'events', base: [1672, 941],
      chars: [{ src: 'assets/img/maid_run.webp', ar: 0.592, x: 820, y: 898, h: 520, from: 'r',
        line: { zh: '活動快開始了！要看看今年的行程嗎？', en: 'The event is about to start! Want to see this year’s schedule?', ja: 'もうすぐイベント！今年の予定、見てみる？' },
        actions: [{ label: { zh: '看年曆', en: 'See the calendar', ja: '年間予定を見る' }, spot: 'calendar' }] }],
      info: [{ zh: '學院一整年的活動都在這裡。音樂會、表演、節日活動，先來看今年的行程。', en: 'A whole year of academy events lives here — concerts, performances and seasonal celebrations. Come and see this year’s schedule.', ja: '学院の一年分のイベントは、すべてここにあります。音楽会、パフォーマンス、季節の行事。今年の予定を、まず見てみてください。' }],
      spots: [
        { id: 'calendar', r: [1105, 175, 550, 290], label: { zh: '年曆', en: 'Year calendar', ja: '年間予定' }, primary: true,
          panel: { type: 'calendar', title: { zh: '學院一年活動', en: 'The academy year', ja: '学院の一年' },
            months: [
              { img: 'assets/img/cal-01.webp', zh: '新年茶會', en: 'New Year tea party', ja: '新春お茶会' }, { img: 'assets/img/cal-02.webp', zh: '情人節', en: 'Valentine’s Day', ja: 'バレンタイン' },
              { img: 'assets/img/cal-03.webp', zh: '春日音樂會', en: 'Spring concert', ja: '春の音楽会' }, { img: 'assets/img/cal-04.webp', zh: '入學式・櫻花祭', en: 'Entrance ceremony & cherry blossoms', ja: '入学式・桜まつり' },
              { img: 'assets/img/cal-05.webp', zh: '社團招新週', en: 'Club recruitment week', ja: '部活勧誘週間' }, { img: 'assets/img/cal-06.webp', zh: '新娘服活動', en: 'Bridal outfit event', ja: '花嫁衣装イベント' },
              { img: 'assets/img/cal-07.webp', zh: '夏日祭', en: 'Summer festival', ja: '夏祭り' }, { img: 'assets/img/cal-08.webp', zh: '浴衣週', en: 'Yukata week', ja: '浴衣ウィーク' },
              { img: 'assets/img/cal-09.webp', zh: '學園祭準備', en: 'Festival prep', ja: '学園祭準備' }, { img: 'assets/img/cal-10.webp', zh: '學園祭・萬聖節', en: 'School festival & Halloween', ja: '学園祭・ハロウィン' },
              { img: 'assets/img/cal-11.webp', zh: '秋日讀書會', en: 'Autumn reading club', ja: '秋の読書会' }, { img: 'assets/img/cal-12.webp', zh: '聖誕晚會', en: 'Christmas party', ja: 'クリスマス会' }
            ],
            } },
        { id: 'stage', r: [500, 195, 600, 360], label: { zh: '舞台', en: 'Stage', ja: 'ステージ' },
          panel: { type: 'doc', title: { zh: '表演歌單', en: 'Performance setlist', ja: '演目リスト' },
            body: [{ zh: '女僕們的表演都在這個舞台上，她們的表演歌單未來會公布在這裡。', en: 'This is the stage where the maids perform — their setlists will be posted here.', ja: 'メイドたちの公演はこのステージで。演目リストは今後ここに掲載します。' }] } },
        { id: 'piano', r: [560, 338, 155, 145], label: { zh: '平台鋼琴', en: 'Grand piano', ja: 'グランドピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }, { src: 'assets/audio/bgm-3.mp3', title: { zh: '學院的背景音樂（純音樂）', en: 'Academy background music (Instrumental)', ja: '学院のBGM（インストゥルメンタル）' } }, { src: 'assets/audio/bgm-2.mp3', title: { zh: '學院的背景音樂（鋼琴版）', en: 'Academy background music (Piano version)', ja: '学院のBGM（ピアノ版）' } }] } },
        { id: 'chairs', r: [130, 515, 545, 300], label: { zh: '觀眾席：活動報名', en: 'Seats: sign up', ja: '客席：参加申し込み' },
          panel: { type: 'doc', title: { zh: '活動報名', en: 'Sign up', ja: '参加申し込み' },
            body: [{ zh: '學院試營運開幕日開放預約囉！', en: 'Bookings for the academy trial opening day are now open!', ja: '学院の試営業オープン日、ご予約の受付を開始しました！' }],
            actions: [{ label: { zh: '我要報名', en: 'Sign up', ja: '申し込む' }, url: 'https://sci-maid.moe/event' }] } }
      ]
    },

    /* ───────── 交誼廳 ───────── */
    lounge: {
      building: 'lounge', base: [1675, 939],
      chars: [{ src: 'assets/img/maid_teatray.webp', ar: 0.667, x: 1200, y: 932, h: 550, from: 'r',
        line: { zh: '茶泡好了。要不要先認識一下學院的大家？', en: 'The tea is ready. Shall we meet everyone in the academy?', ja: 'お茶が入ったよ。学院のみんなを紹介しようか。' },
        actions: [{ label: { zh: '看人物介紹', en: 'Meet the characters', ja: 'キャラクターを見る' }, spot: 'frames_l' }] }],
      info: [{ zh: '大家放學後聊天、休息的地方。圍著爐火坐下來，慢慢認識學院的大家。', en: 'Where everyone chats and rests after school. Sit down by the fire, and take your time getting to know everyone.', ja: 'みんなが放課後におしゃべりして、くつろぐ場所です。暖炉を囲んで座って、学院のみんなとゆっくり知り合ってください。' }],
      spots: [
        { id: 'frames_l', r: [228, 272, 180, 105], label: { zh: '左邊的橢圓相框：人物介紹', en: 'Oval frames: characters', ja: '楕円の額縁：キャラクター' }, primary: true, panel: { type: 'profiles', note: false } },
        { id: 'fireplace', bare: true, nodot: true, r: [410, 370, 325, 250], label: { zh: '壁爐', en: 'Fireplace', ja: '暖炉' }, panel: { type: 'fire' } },
        { id: 'chess', r: [668, 585, 160, 50], label: { zh: '下到一半的西洋棋', en: 'Unfinished chess game', ja: '指しかけのチェス' }, panel: { type: 'chess', title: { zh: '和小希下西洋棋', en: 'Chess with Kisa-chan', ja: 'きさちゃんとチェス' } } },
        { id: 'piano', r: [20, 462, 250, 235], label: { zh: '直立鋼琴', en: 'Upright piano', ja: 'アップライトピアノ' },
          panel: { type: 'player', title: { zh: '學院主題曲', en: 'Academy theme songs', ja: '学院テーマソング' },
            intro: { zh: '學院的主題曲都收在這裡。點一首，就把它換成現在的背景音樂。', en: 'The academy’s theme songs live here. Pick one to make it the background music.', ja: '学院のテーマソングはここに。選ぶと、その曲がBGMになります。' },
            tracks: [{ src: 'assets/audio/bgm.mp3', title: { zh: '學院的背景音樂', en: 'Academy background music', ja: '学院のBGM' } }, { src: 'assets/audio/bgm-3.mp3', title: { zh: '學院的背景音樂（純音樂）', en: 'Academy background music (Instrumental)', ja: '学院のBGM（インストゥルメンタル）' } }, { src: 'assets/audio/bgm-2.mp3', title: { zh: '學院的背景音樂（鋼琴版）', en: 'Academy background music (Piano version)', ja: '学院のBGM（ピアノ版）' } }] } },
      ],
      profiles: [
        { img: 'xiaoxi', name: { zh: '小希', en: 'Kisa-chan', ja: 'きさちゃん' }, role: { zh: '學院看板娘・2D 虛擬女僕', en: 'Academy mascot — 2D virtual maid', ja: '学院の看板娘・2Dバーチャルメイド' }, desc: { zh: '住在學院裡的看板娘。幸運物：小星星、月亮胸針；幸運色：月光金。', en: 'The academy mascot who lives right here in the academy. Lucky items: little stars and a moon brooch; lucky colour: moonlight gold.', ja: '学院に住む看板娘。ラッキーアイテム：小さな星と月のブローチ。ラッキーカラー：月光ゴールド。' } },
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

