const QUIZ_DATA = [
  {
    "rank": 1001,
    "word": "cruel",
    "meaning": "残酷な、つらい",
    "choices": [
      "残酷な、つらい",
      "他国からの移住",
      "降雨、降雨量",
      "子孫"
    ],
    "answer": 0,
    "example": "He enjoys making cruel jokes about his friends.",
    "translation": "彼は友人に残酷な冗談を言うのが好きだ。"
  },
  {
    "rank": 1002,
    "word": "abuse",
    "meaning": "乱用、虐待 を乱用する",
    "choices": [
      "ソフトウェア",
      "を隠す、を変装させる 見せかけ",
      "乱用、虐待 を乱用する",
      "過失などを認める"
    ],
    "answer": 2,
    "example": "People in government positions should never abuse their power.",
    "translation": "公職に就く人は権力を乱用してはいけない。"
  },
  {
    "rank": 1003,
    "word": "thought",
    "meaning": "考え、思いつき",
    "choices": [
      "を曲げる 曲がる、かがむ bent＞bent",
      "考え、思いつき",
      "案内する、指導する 案内人〔書",
      "色などがあせる、衰える"
    ],
    "answer": 1,
    "example": "I suddenly got an idea and realized how to solve the problem.",
    "translation": "ふと考えが浮かび，問題を解決する方法に気づいた。"
  },
  {
    "rank": 1004,
    "word": "diverse",
    "meaning": "さまざまな",
    "choices": [
      "に忠告〔助言〕する",
      "さまざまな",
      "キリスト教徒 キリスト教の",
      "花嫁、新婦"
    ],
    "answer": 1,
    "example": "This company employs people from diverse backgrounds.",
    "translation": "この会社では多様な経歴の人が働いている。"
  },
  {
    "rank": 1005,
    "word": "cope",
    "meaning": "うまく対処する",
    "choices": [
      "任務、義務",
      "うまく対処する",
      "を隠す、を変装させる 見せかけ",
      "優雅さ，優美さ、神の恩寵"
    ],
    "answer": 1,
    "example": "I do not know how to cope with the increasing workload.",
    "translation": "増大する仕事量にどのように対処していいのかわからない。"
  },
  {
    "rank": 1006,
    "word": "perspective",
    "meaning": "観点、見通し",
    "choices": [
      "観点、見通し",
      "預金、堆積物 を預ける",
      "を引っ込める、預金を引き出す 退く withdrew＞withdrawn",
      "過失などを認める"
    ],
    "answer": 0,
    "example": "We need to look at the problem from a broader perspective.",
    "translation": "その問題はもっと広い視野で考えるべきだ。"
  },
  {
    "rank": 1007,
    "word": "mindset",
    "meaning": "考え方，思考",
    "choices": [
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "考え方，思考",
      "を脅迫する、をおびやかす",
      "かなり、公正に"
    ],
    "answer": 1,
    "example": "You will never succeed unless you change your mindset.",
    "translation": "考え方を変えなければ成功はない。"
  },
  {
    "rank": 1008,
    "word": "moreover",
    "meaning": "さらに（≒ in addition",
    "choices": [
      "容易さ、安楽さ を和らげる",
      "月々の給料",
      "さらに（≒ in addition",
      "を輸出する 輸出（品"
    ],
    "answer": 2,
    "example": "The way this word is used is wrong, and moreover, the whole sentence does not make sense.",
    "translation": "この単語の用法が間違っている。その上，文全体の意味が分からない。"
  },
  {
    "rank": 1009,
    "word": "demonstrate",
    "meaning": "を証明する、を実演する",
    "choices": [
      "を証明する、を実演する",
      "を曲げる 曲がる、かがむ bent＞bent",
      "を非難する、のせいにする 責任",
      "まもなく、少し（前"
    ],
    "answer": 0,
    "example": "The salesperson showed us how the machine worked.",
    "translation": "その販売員は機械がどのように機能するかを実演した。"
  },
  {
    "rank": 1010,
    "word": "approve",
    "meaning": "賛成するof 計画・考えなどを承認する",
    "choices": [
      "賛成するof 計画・考えなどを承認する",
      "洞察（力、見識",
      "出来事、事件",
      "密接に、綿密に"
    ],
    "answer": 0,
    "example": "I cannot support his plan.",
    "translation": "彼の計画には賛成できない。"
  },
  {
    "rank": 1011,
    "word": "defend",
    "meaning": "守る",
    "choices": [
      "信じられない、素晴らしい",
      "守る",
      "物や時間の長さ",
      "を治療する 治療"
    ],
    "answer": 1,
    "example": "Many martial arts teach you how to protect yourself in dangerous situations.",
    "translation": "多くの格闘技は，危険な状況で自分自身を守るのに役立つ。"
  },
  {
    "rank": 1012,
    "word": "democracy",
    "meaning": "民主主義（国",
    "choices": [
      "旅行、行程（に要する時間",
      "民主主義（国",
      "余剰、黒字 余剰の",
      "腐敗する、老朽化する 腐敗"
    ],
    "answer": 1,
    "example": "The democracy in our country works, but it still has many problems.",
    "translation": "我が国の民主主義は機能しているが，多くの問題を抱えている。"
  },
  {
    "rank": 1013,
    "word": "liberty",
    "meaning": "拘束のない自由",
    "choices": [
      "を思い出す、を呼び戻す",
      "拘束のない自由",
      "堅い、厳格な",
      "を転換するinto"
    ],
    "answer": 1,
    "example": "In American politics, the idea of liberty is extremely important.",
    "translation": "自由という概念はアメリカの政治において非常に重要だ。"
  },
  {
    "rank": 1014,
    "word": "abandon",
    "meaning": "を捨てる、をあきらめる",
    "choices": [
      "涙 を引き裂く tore＞torn同綴異音語",
      "慣習などに従う、規則などに適合するto",
      "最新〔最近〕の",
      "を捨てる、をあきらめる"
    ],
    "answer": 3,
    "example": "Far too many people leave their pets in parks.",
    "translation": "ペットを公園に捨てる人が多すぎる。"
  },
  {
    "rank": 1015,
    "word": "neglect",
    "meaning": "を軽視する、を怠る 放置，無視",
    "choices": [
      "相当するto、一致するwith",
      "を軽視する、を怠る 放置，無視",
      "を引きつける、を雇う",
      "解決する、する決心するto do"
    ],
    "answer": 1,
    "example": "Be sure to make reservations ahead of time.",
    "translation": "前もって予約することを忘れないように。"
  },
  {
    "rank": 1016,
    "word": "quiet",
    "meaning": "静かな、平穏な",
    "choices": [
      "容易さ、安楽さ を和らげる",
      "静かな、平穏な",
      "を編集する、を修正する",
      "保険"
    ],
    "answer": 1,
    "example": "The library is a quiet and comfortable place to study.",
    "translation": "図書館は勉強するには静かでいいところだ。"
  },
  {
    "rank": 1017,
    "word": "whisper",
    "meaning": "ささやくto ささやき",
    "choices": [
      "ささやくto ささやき",
      "外見上は、文修飾でどうやら",
      "を浸す、を吸収するup 浸る",
      "商業の コマーシャル"
    ],
    "answer": 0,
    "example": "The two students went on whispering to each other in the back of the classroom.",
    "translation": "２人の生徒が教室の後ろでひそひそ話を続けていた。"
  },
  {
    "rank": 1018,
    "word": "capacity",
    "meaning": "能力、容量",
    "choices": [
      "を隠す、を変装させる 見せかけ",
      "相手，敵、反対者",
      "気が進まない（⇔ready",
      "能力、容量"
    ],
    "answer": 3,
    "example": "All of us can think rationally, but we do not always use that ability.",
    "translation": "私たちは誰でも理性的な思考能力を持っているが，時にそれを使いこなせないことがある。"
  },
  {
    "rank": 1019,
    "word": "capable",
    "meaning": "できる、有能な",
    "choices": [
      "できる、有能な",
      "粘土",
      "民主主義（国",
      "微生物、細菌"
    ],
    "answer": 0,
    "example": "If he works hard, he is capable of getting into a top university.",
    "translation": "彼は努力すれば一流大学に入ることができる。"
  },
  {
    "rank": 1020,
    "word": "injury",
    "meaning": "負傷",
    "choices": [
      "を輸出する 輸出（品",
      "降雨、降雨量",
      "優雅さ，優美さ、神の恩寵",
      "負傷"
    ],
    "answer": 3,
    "example": "His leg injury is slowly improving.",
    "translation": "彼の足のけがは徐々によくなってきている。"
  },
  {
    "rank": 1021,
    "word": "vulnerable",
    "meaning": "傷つきやすい、攻撃を受けやすい",
    "choices": [
      "傷つきやすい、攻撃を受けやすい",
      "さまざまな",
      "原理、原則",
      "積み重ね 積み重ねる〔なる"
    ],
    "answer": 0,
    "example": "Compared with younger people, Elderly people are more vulnerable to viruses.",
    "translation": "年配の人は若い人よりウイルスに弱い。"
  },
  {
    "rank": 1022,
    "word": "fragile",
    "meaning": "壊れやすい、もろい",
    "choices": [
      "投票で）選ぶ",
      "を最小限にする",
      "壊れやすい、もろい",
      "を思いつく、だと思う 想像するof"
    ],
    "answer": 2,
    "example": "This complex and fragile ecosystem includes Every animal.",
    "translation": "すべての動物がこの複雑でもろい生態系の一部だ。"
  },
  {
    "rank": 1023,
    "word": "delicate",
    "meaning": "繊細な、精巧な",
    "choices": [
      "残酷な、つらい",
      "光景、場面",
      "急な、速い",
      "繊細な、精巧な"
    ],
    "answer": 3,
    "example": "It is a very delicate flower, so it can die easily.",
    "translation": "それはとても繊細な花で，簡単に枯れてしまう。"
  },
  {
    "rank": 1024,
    "word": "investigate",
    "meaning": "事件などを調査する",
    "choices": [
      "を管理する、法律などを施行する",
      "分析 ［複］analyses",
      "事件などを調査する",
      "を取り除く、を安心させる"
    ],
    "answer": 2,
    "example": "The police are looking into the crime.",
    "translation": "警察はその犯罪を捜査している。"
  },
  {
    "rank": 1025,
    "word": "conclude",
    "meaning": "と結論づける、を終える 終える",
    "choices": [
      "誇張する",
      "と結論づける、を終える 終える",
      "反対の the逆",
      "言語の"
    ],
    "answer": 1,
    "example": "To conclude my speech, I would enjoy make some suggestions for improvement.",
    "translation": "スピーチを終えるにあたって，改善すべき点をいくつか提案したいと思います。"
  },
  {
    "rank": 1026,
    "word": "invasion",
    "meaning": "侵入、侵略",
    "choices": [
      "解決する、する決心するto do",
      "残業 時間外の〔で",
      "伝統、慣習",
      "侵入、侵略"
    ],
    "answer": 3,
    "example": "The invasion of our country violates international law.",
    "translation": "我が国への侵略は国際法に違反している。"
  },
  {
    "rank": 1027,
    "word": "descendant",
    "meaning": "子孫",
    "choices": [
      "を逆にする、を一変させる the逆 逆の",
      "保険",
      "内部の、精神的な，内面の",
      "子孫"
    ],
    "answer": 3,
    "example": "He discovered that he was a descendant of the King of England.",
    "translation": "彼は自分がイングランド王の子孫であることを知った。"
  },
  {
    "rank": 1028,
    "word": "core",
    "meaning": "the中心、核心",
    "choices": [
      "を記録する、を登録する を登録する 登録簿",
      "the中心、核心",
      "毛、毛皮",
      "方法、行儀"
    ],
    "answer": 1,
    "example": "Even though the company is very large, its core business is still car production.",
    "translation": "非常に大きな会社だが，中核事業はいまだに自動車製造だ。"
  },
  {
    "rank": 1029,
    "word": "edge",
    "meaning": "端、ふち",
    "choices": [
      "に忠告〔助言〕する",
      "端、ふち",
      "さらに（≒ in addition",
      "意義のある"
    ],
    "answer": 1,
    "example": "Be careful—the glass is near the edge of the table.",
    "translation": "気をつけて！ グラスがテーブルの端に近いよ。"
  },
  {
    "rank": 1030,
    "word": "tip",
    "meaning": "先（端、秘訣",
    "choices": [
      "その結果（≒therefore",
      "先（端、秘訣",
      "胸、箱",
      "堅い、厳格な"
    ],
    "answer": 1,
    "example": "I cannot remember the word, but it is on the tip of my tongue.",
    "translation": "その言葉は思い出せないが，舌の先にはある〔すぐそこまで出かかっている〕。"
  },
  {
    "rank": 1031,
    "word": "tough",
    "meaning": "困難な、丈夫な",
    "choices": [
      "Ａに…する",
      "困難な、丈夫な",
      "千年 ［複］millennia",
      "言語の"
    ],
    "answer": 1,
    "example": "Deciding to leave the job was tough decision.",
    "translation": "その仕事を辞めるのは厳しい決断だった。"
  },
  {
    "rank": 1032,
    "word": "harsh",
    "meaning": "状況などが厳しい、不快な",
    "choices": [
      "状況などが厳しい、不快な",
      "を代わりに使う 代用品、代理人",
      "航海、船旅",
      "設立、施設"
    ],
    "answer": 0,
    "example": "The the outdoor concert was canceled because of the harsh weather.",
    "translation": "厳しい天候のため，その屋外コンサートは中止された。"
  },
  {
    "rank": 1033,
    "word": "firm",
    "meaning": "会社 堅い、安定した",
    "choices": [
      "を隠す",
      "暇、余暇",
      "宗教的）儀式、日常の習慣",
      "会社 堅い、安定した"
    ],
    "answer": 3,
    "example": "Even after the rain, the ground is still quite firm.",
    "translation": "雨が降っているにもかかわらず，地面はまだとても固い。"
  },
  {
    "rank": 1034,
    "word": "rigid",
    "meaning": "堅い、厳格な",
    "choices": [
      "名誉、敬意 を尊敬する",
      "堅い、厳格な",
      "料理などの材料、成分",
      "投資するin、をに与える"
    ],
    "answer": 1,
    "example": "Our education system focuses far too much on tests and is too rigid.",
    "translation": "私たちの教育制度はあまりにも厳格で，過度にテストに重点を置いている。"
  },
  {
    "rank": 1035,
    "word": "practical",
    "meaning": "現実的な、実用的な",
    "choices": [
      "単に、名詞句の前で単なる",
      "這う、のろのろ進む",
      "月々の給料",
      "現実的な、実用的な"
    ],
    "answer": 3,
    "example": "He is very good at giving practical advice about problems in life.",
    "translation": "彼は人生の問題に対して実践的なアドバイスをするのが非常に得意だ。"
  },
  {
    "rank": 1036,
    "word": "commit",
    "meaning": "罪を犯す、真剣にに取り組む",
    "choices": [
      "を除去する、人から奪う 細長い一片",
      "罪を犯す、真剣にに取り組む",
      "絶えず",
      "Ａに…する"
    ],
    "answer": 1,
    "example": "He was sent to prison because he had committed two robberies.",
    "translation": "彼は2件の強盗事件を起こしたので，刑務所に入った。"
  },
  {
    "rank": 1037,
    "word": "commission",
    "meaning": "委任、制作の）依頼",
    "choices": [
      "不正直な，不誠実な",
      "静かな、平穏な",
      "委任、制作の）依頼",
      "料理などの材料、成分"
    ],
    "answer": 2,
    "example": "The artist got many commissions from them.",
    "translation": "その画家は彼らからたくさんの仕事の依頼を受けた。"
  },
  {
    "rank": 1038,
    "word": "donate",
    "meaning": "を寄付する、臓器などを提供する",
    "choices": [
      "悲劇",
      "を代わりに使う 代用品、代理人",
      "を寄付する、臓器などを提供する",
      "言語の"
    ],
    "answer": 2,
    "example": "He gave a large sum of money to charity.",
    "translation": "彼は慈善団体に多額のお金を寄付した。"
  },
  {
    "rank": 1039,
    "word": "media",
    "meaning": "単複両扱いtheマスメディア >medium情報伝達手段 [複] media",
    "choices": [
      "連邦の",
      "考え、思いつき",
      "余剰、黒字 余剰の",
      "単複両扱いtheマスメディア >medium情報伝達手段 [複] media"
    ],
    "answer": 3,
    "example": "In my country, the media has too much power.",
    "translation": "私の国ではマスメディアが過剰な権力を享受している。"
  },
  {
    "rank": 1040,
    "word": "tackle",
    "meaning": "に取り組む タックル",
    "choices": [
      "２カ国語を話す（人",
      "に取り組む タックル",
      "層",
      "を隠す"
    ],
    "answer": 1,
    "example": "Tackling the problem of child labor is very difficult.",
    "translation": "児童労働の問題に取り組むのは非常に難しい。"
  },
  {
    "rank": 1041,
    "word": "insert",
    "meaning": "を挿入する",
    "choices": [
      "問い合わせ、調査",
      "を挿入する",
      "悪化する",
      "名誉、敬意 を尊敬する"
    ],
    "answer": 1,
    "example": "Please put your bank card into the machine.",
    "translation": "銀行のカードを機械に挿入してください。"
  },
  {
    "rank": 1042,
    "word": "install",
    "meaning": "を取り付ける、をインストールする",
    "choices": [
      "を取り付ける、をインストールする",
      "急な、速い",
      "に同行する、を伴う",
      "天才、才能"
    ],
    "answer": 0,
    "example": "I installed the game software on my computer.",
    "translation": "コンピューターにゲームソフトをインストールした。"
  },
  {
    "rank": 1043,
    "word": "attach",
    "meaning": "を取り付ける、を添付する",
    "choices": [
      "その結果（≒therefore",
      "を舗装する通例be -d",
      "を取り付ける、を添付する",
      "誇張する"
    ],
    "answer": 2,
    "example": "I have attached a copy of the photograph to this email.",
    "translation": "写真1部をこのメールに添付します。"
  },
  {
    "rank": 1044,
    "word": "strict",
    "meaning": "厳しい、厳密な",
    "choices": [
      "革、革製品 革製の",
      "を挿入する",
      "偽物（の",
      "厳しい、厳密な"
    ],
    "answer": 3,
    "example": "the school has many strict rules.",
    "translation": "その学校にはたくさんの厳しい規則がある。"
  },
  {
    "rank": 1045,
    "word": "restrict",
    "meaning": "を制限する",
    "choices": [
      "円",
      "反逆 反乱を起こす",
      "を制限する",
      "気性、短気"
    ],
    "answer": 2,
    "example": "Only passengers with business class tickets can use the lounge.",
    "translation": "ラウンジの利用はビジネスクラスのチケットを持つ乗客に限られている。"
  },
  {
    "rank": 1046,
    "word": "threaten",
    "meaning": "を脅迫する、をおびやかす",
    "choices": [
      "分子",
      "を脅迫する、をおびやかす",
      "規定、暗号",
      "を強調する 事件・催し物などのハイライト"
    ],
    "answer": 1,
    "example": "The man used a knife to threaten the shoppers.",
    "translation": "その男は買い物客をナイフで脅した。"
  },
  {
    "rank": 1047,
    "word": "aspect",
    "meaning": "側面、観点",
    "choices": [
      "に下線を引く、を強調する",
      "側面、観点",
      "企業、株式会社",
      "現在（は"
    ],
    "answer": 1,
    "example": "The situation has begun to show a new aspect.",
    "translation": "情勢は新しい局面を呈した。"
  },
  {
    "rank": 1048,
    "word": "impression",
    "meaning": "印象、感動",
    "choices": [
      "を監視する モニター",
      "誇張する",
      "印象、感動",
      "を逮捕する 逮捕"
    ],
    "answer": 2,
    "example": "What impression did the US make on you at first?",
    "translation": "アメリカの第一印象はどうでしたか。"
  },
  {
    "rank": 1049,
    "word": "lottery",
    "meaning": "宝くじ",
    "choices": [
      "宝くじ",
      "交渉する を交渉して取り決める",
      "面白さ、娯楽",
      "話題、主題"
    ],
    "answer": 0,
    "example": "He bought some tickets for the national lottery.",
    "translation": "彼は国の宝くじのチケットを買った。"
  },
  {
    "rank": 1050,
    "word": "commercial",
    "meaning": "商業の コマーシャル",
    "choices": [
      "気づいてof，that、意識的な",
      "かなり、公正に",
      "商業の コマーシャル",
      "を評価する，を査定する"
    ],
    "answer": 2,
    "example": "Because of the excellent acting, the movie was a commercial success.",
    "translation": "その映画は素晴らしい演技のおかげで商業的な成功を収めた。"
  },
  {
    "rank": 1051,
    "word": "retail",
    "meaning": "小売り を小売りする",
    "choices": [
      "小売り を小売りする",
      "呼吸する",
      "手荷物 （≒baggage",
      "恐ろしい"
    ],
    "answer": 0,
    "example": "The product sells for $15 at retail.",
    "translation": "その製品の小売価格は15ドルです。"
  },
  {
    "rank": 1052,
    "word": "technically",
    "meaning": "専門的〔厳密〕に言うと、技術的には",
    "choices": [
      "粘土",
      "死者や物を埋める",
      "専門的〔厳密〕に言うと、技術的には",
      "案内する、指導する 案内人〔書"
    ],
    "answer": 2,
    "example": "From a technical point of view, Our company’s products are more advanced than those of our competitors.",
    "translation": "わが社の製品は技術的に競合他社より進んでいる。"
  },
  {
    "rank": 1053,
    "word": "dishonest",
    "meaning": "不正直な，不誠実な",
    "choices": [
      "不正直な，不誠実な",
      "を脅迫する、をおびやかす",
      "動物の生息地",
      "さまざまな"
    ],
    "answer": 0,
    "example": "I regret making a dishonest excuse.",
    "translation": "私は不誠実な言い訳をしたことを後悔している。"
  },
  {
    "rank": 1054,
    "word": "candidate",
    "meaning": "候補（者、志願者",
    "choices": [
      "批判的なof、重大な",
      "彫刻（作品",
      "候補（者、志願者",
      "もともと"
    ],
    "answer": 2,
    "example": "There are three people running for the new position at our office.",
    "translation": "私たちの事務所の新しい役職には3人の候補者がいる。"
  },
  {
    "rank": 1055,
    "word": "campaign",
    "meaning": "社会的運動 運動を起こす",
    "choices": [
      "ぜいたく（品",
      "従来の、型にはまった",
      "社会的運動 運動を起こす",
      "委任、制作の）依頼"
    ],
    "answer": 2,
    "example": "One of the most common election campaign is Social media.",
    "translation": "ソーシャルメディアは最もよくある選挙運動の道具の１つだ。"
  },
  {
    "rank": 1056,
    "word": "assist",
    "meaning": "を助ける 助けるin",
    "choices": [
      "出来事、事件",
      "を助ける 助けるin",
      "を監督する，を監視する",
      "を取り付ける、を添付する"
    ],
    "answer": 1,
    "example": "I have to help the manager prepare for the presentation.",
    "translation": "私は上司が発表の準備をするのを手伝わなければならない。"
  },
  {
    "rank": 1057,
    "word": "aid",
    "meaning": "支援、救援 を援助する",
    "choices": [
      "ひと続きの階段、階段の一段",
      "泥",
      "宗教的）儀式、日常の習慣",
      "支援、救援 を援助する"
    ],
    "answer": 3,
    "example": "The Japanese government gives a great deal of aid to Asian countries.",
    "translation": "日本政府はアジア諸国に多くの支援を提供している。"
  },
  {
    "rank": 1058,
    "word": "semester",
    "meaning": "2学期制の学期",
    "choices": [
      "密接に、綿密に",
      "を打ち負かす（≒beat、を失敗させる 敗北",
      "重要なことには、重大に",
      "2学期制の学期"
    ],
    "answer": 3,
    "example": "You have to take this course in the first semester.",
    "translation": "最初の学期にはこのコースを取る必要がある。"
  },
  {
    "rank": 1059,
    "word": "terminal",
    "meaning": "末期の 発着場、終着〔始発〕地",
    "choices": [
      "を移動させる、を振り込む",
      "末期の 発着場、終着〔始発〕地",
      "結果などを帰するto 特質",
      "器具、楽器"
    ],
    "answer": 1,
    "example": "The doctor specializes in care for terminal patients.",
    "translation": "その医師は終末医療を専門としている。"
  },
  {
    "rank": 1060,
    "word": "deadline",
    "meaning": "締切",
    "choices": [
      "同等の、相当する 同等のもの",
      "締切",
      "公務員、職員",
      "に取り組む タックル"
    ],
    "answer": 1,
    "example": "I managed to hand in the report well before the deadline.",
    "translation": "私は締切よりもかなり前にレポートを提出することができた。"
  },
  {
    "rank": 1061,
    "word": "inquiry",
    "meaning": "問い合わせ、調査",
    "choices": [
      "問い合わせ、調査",
      "入場、参加（申し込み",
      "を魅了する",
      "針金、ケーブル"
    ],
    "answer": 0,
    "example": "Thank you for asking about our product.",
    "translation": "当社の製品についてお問い合わせいただきありがとうございます。"
  },
  {
    "rank": 1062,
    "word": "advertise",
    "meaning": "広告する，宣伝する",
    "choices": [
      "広告する，宣伝する",
      "Ａに…する",
      "洗練された、精巧な",
      "保険"
    ],
    "answer": 0,
    "example": "Many companies advertise their products online.",
    "translation": "多くの会社がインターネットで自社の製品を広告している。"
  },
  {
    "rank": 1063,
    "word": "honest",
    "meaning": "正直な，誠実な、率直な",
    "choices": [
      "保険料、割増料金 高級な",
      "正直な，誠実な、率直な",
      "をだます いかさま〔カンニング〕をする",
      "単に、名詞句の前で単なる"
    ],
    "answer": 1,
    "example": "Honestly, I am a little nervous.",
    "translation": "正直に言うと少し緊張している。"
  },
  {
    "rank": 1064,
    "word": "honor",
    "meaning": "名誉、敬意 を尊敬する",
    "choices": [
      "解決する、する決心するto do",
      "勝利、偉業 勝利する",
      "名誉、敬意 を尊敬する",
      "円"
    ],
    "answer": 2,
    "example": "I am honored to finally meet you in person.",
    "translation": "ようやくあなたに直接お会いできて光栄です。"
  },
  {
    "rank": 1065,
    "word": "reputation",
    "meaning": "名声、評判",
    "choices": [
      "物を利用〔活用〕する",
      "名声、評判",
      "反逆 反乱を起こす",
      "を暗示する、を示す"
    ],
    "answer": 1,
    "example": "The English professor has an excellent reputation among the students.",
    "translation": "その英国人教授は学生の間でとても評判がよい。"
  },
  {
    "rank": 1066,
    "word": "innocent",
    "meaning": "無実の，無罪の、無邪気な",
    "choices": [
      "を脅迫する、をおびやかす",
      "無実の，無罪の、無邪気な",
      "物を利用〔活用〕する",
      "を染める 染料"
    ],
    "answer": 1,
    "example": "When the police realized the man was innocent, they released him.",
    "translation": "警察は彼が無実であることがわかり釈放した。"
  },
  {
    "rank": 1067,
    "word": "opponent",
    "meaning": "相手，敵、反対者",
    "choices": [
      "必死の、絶望的な",
      "暇、余暇",
      "相手，敵、反対者",
      "提唱者、支援者 を提唱する"
    ],
    "answer": 2,
    "example": "The player looked at his opponent and thought the match would be easy to win.",
    "translation": "その選手は対戦相手を見て簡単に勝てると思った。"
  },
  {
    "rank": 1068,
    "word": "illegal",
    "meaning": "違法の",
    "choices": [
      "計画、陰謀",
      "分子",
      "違法の",
      "を思いつく、だと思う 想像するof"
    ],
    "answer": 2,
    "example": "Japan does not allow some types of Some types of drugs.",
    "translation": "日本では一部に違法な薬もある。"
  },
  {
    "rank": 1069,
    "word": "confuse",
    "meaning": "を当惑させる、を混同する",
    "choices": [
      "自動車",
      "を当惑させる、を混同する",
      "本物の、信頼できる",
      "投資するin、をに与える"
    ],
    "answer": 1,
    "example": "You should not confuse liberty with license.",
    "translation": "自由を勝手気ままと混同してはいけない。"
  },
  {
    "rank": 1070,
    "word": "ad",
    "meaning": "広告advertisementの短縮形",
    "choices": [
      "明るい、頭のよい",
      "余剰、黒字 余剰の",
      "を蘇生させる、を復活させる 生き返る",
      "広告advertisementの短縮形"
    ],
    "answer": 3,
    "example": "I checked the ads in the newspaper to find a new apartment.",
    "translation": "私は新聞で新しいアパートの広告を見た。"
  },
  {
    "rank": 1071,
    "word": "consequently",
    "meaning": "その結果（≒therefore",
    "choices": [
      "地域、地区",
      "設計，配置、レイアウト",
      "恐ろしい",
      "その結果（≒therefore"
    ],
    "answer": 3,
    "example": "He stole money from the company and consequently lost his job.",
    "translation": "彼は会社からお金を盗んだので，その結果職を失った。"
  },
  {
    "rank": 1072,
    "word": "exaggerate",
    "meaning": "誇張する",
    "choices": [
      "批判的なof、重大な",
      "前もって（≒in advance",
      "年1回の、1年間の",
      "誇張する"
    ],
    "answer": 3,
    "example": "I think this article overstates the dangers of social media.",
    "translation": "この記事はソーシャルメディアの危険性を誇張していると思う。"
  },
  {
    "rank": 1073,
    "word": "advocate",
    "meaning": "提唱者、支援者 を提唱する",
    "choices": [
      "予定の）目的地",
      "提唱者、支援者 を提唱する",
      "を否定する、と矛盾する",
      "回転する、頭が混乱する を回転させる"
    ],
    "answer": 1,
    "example": "He is well known as an advocate for peace in the region.",
    "translation": "彼はその地域の平和の提唱者として有名だ。"
  },
  {
    "rank": 1074,
    "word": "pill",
    "meaning": "錠剤、ピル",
    "choices": [
      "錠剤、ピル",
      "投票で）選ぶ",
      "に反対する >opposed 反対する",
      "を記録する、を登録する を登録する 登録簿"
    ],
    "answer": 0,
    "example": "My elderly mother has to take three pills a day for her medical condition.",
    "translation": "私の年老いた母は，病気のために1日に3錠の薬を飲んでいる。"
  },
  {
    "rank": 1075,
    "word": "cure",
    "meaning": "を治療する 治療",
    "choices": [
      "を治す 傷などが治る",
      "原始的な、原始の",
      "を変化〔変形〕させる",
      "を治療する 治療"
    ],
    "answer": 3,
    "example": "Doctors think they may have discovered a cure for the common cold.",
    "translation": "医者は普通の風邪の治療法を見つけたと思っている。"
  },
  {
    "rank": 1076,
    "word": "heal",
    "meaning": "を治す 傷などが治る",
    "choices": [
      "を治す 傷などが治る",
      "保険料、割増料金 高級な",
      "する気があるto do、いとわない",
      "祝賀、複］おめでとう"
    ],
    "answer": 0,
    "example": "Do not worry—your injuries will heal with time.",
    "translation": "けがは時間が経てば治るから心配しないで。"
  },
  {
    "rank": 1077,
    "word": "corporation",
    "meaning": "企業、株式会社",
    "choices": [
      "を吸収する、を夢中にさせる",
      "企業、株式会社",
      "腐敗する、老朽化する 腐敗",
      "試練などを経験する、検査などを受ける underwent＞undergone"
    ],
    "answer": 1,
    "example": "He works for a large international corporation in the city center.",
    "translation": "彼は市内の大きな国際企業に勤めている。"
  },
  {
    "rank": 1078,
    "word": "pioneer",
    "meaning": "開拓者、先駆者",
    "choices": [
      "政策などを実行する しばしば［複］道具、手段",
      "泥",
      "専門的〔厳密〕に言うと、技術的には",
      "開拓者、先駆者"
    ],
    "answer": 3,
    "example": "Our professor is a pioneer in cloning research.",
    "translation": "私たちの教授はクローン技術の分野の先駆者だ。"
  },
  {
    "rank": 1079,
    "word": "assert",
    "meaning": "正当性などを主張する",
    "choices": [
      "急な、速い",
      "見ること、景色",
      "危機 ［複］crises",
      "正当性などを主張する"
    ],
    "answer": 3,
    "example": "You need to speak up more in meetings.",
    "translation": "あなたは会議でもっと自己主張するべきだ。"
  },
  {
    "rank": 1080,
    "word": "criticize",
    "meaning": "を批判する、を批評する",
    "choices": [
      "を批判する、を批評する",
      "を変化〔変形〕させる",
      "をくつろがせる くつろぐ >relaxingほっとする",
      "空想的な、恋愛の"
    ],
    "answer": 0,
    "example": "He criticized me because I did not hand in the report on time.",
    "translation": "彼は期限内にレポートを提出しなかったと私を批判した。"
  },
  {
    "rank": 1081,
    "word": "accuse",
    "meaning": "を訴える、を非難する",
    "choices": [
      "を訴える、を非難する",
      "平らな、パンクした 英アパート",
      "方言",
      "細かく調べる、ざっと見る"
    ],
    "answer": 0,
    "example": "The manager accused his worker of stealing the company secrets.",
    "translation": "マネージャーは従業員が会社の機密を盗んだと訴えた。"
  },
  {
    "rank": 1082,
    "word": "automate",
    "meaning": "自動化する",
    "choices": [
      "自動化する",
      "層",
      "彫る",
      "手荷物 （≒baggage"
    ],
    "answer": 0,
    "example": "Since the company automated its production line, it has made huge profits.",
    "translation": "会社は生産を自動化して以来，莫大な利益を上げている。"
  },
  {
    "rank": 1083,
    "word": "blame",
    "meaning": "を非難する、のせいにする 責任",
    "choices": [
      "楽しい、心地よい",
      "を持続させる、を支える >sustained持続した",
      "糖尿病",
      "を非難する、のせいにする 責任"
    ],
    "answer": 3,
    "example": "My sister said it was my fault for making our parents angry.",
    "translation": "妹は両親を怒らせたことで私を責めた。"
  },
  {
    "rank": 1084,
    "word": "scatter",
    "meaning": "をまき散らす 分散する 散布",
    "choices": [
      "千年 ［複］millennia",
      "経済的な、倹約する",
      "無実の，無罪の、無邪気な",
      "をまき散らす 分散する 散布"
    ],
    "answer": 3,
    "example": "The child's toys lay scattered on the floor.",
    "translation": "子供のおもちゃが床に散乱していた。"
  },
  {
    "rank": 1085,
    "word": "fake",
    "meaning": "偽物（の",
    "choices": [
      "するのを断るto do、を断る ゴミ",
      "経済学",
      "名誉、敬意 を尊敬する",
      "偽物（の"
    ],
    "answer": 3,
    "example": "The picture I bought at the market was a fake.",
    "translation": "私が市場で買った絵は偽物だった。"
  },
  {
    "rank": 1086,
    "word": "pretend",
    "meaning": "ふりをする、装う",
    "choices": [
      "預金、堆積物 を預ける",
      "ふりをする、装う",
      "に同行する、を伴う",
      "考え方，思考"
    ],
    "answer": 1,
    "example": "The man pretended to be listening to his wife.",
    "translation": "その男は妻の話を聞いているふりをした。"
  },
  {
    "rank": 1087,
    "word": "imitate",
    "meaning": "をまねる",
    "choices": [
      "キリスト教徒 キリスト教の",
      "騒々しい",
      "をまねる",
      "に忠告〔助言〕する"
    ],
    "answer": 2,
    "example": "Researchers discovered that apes often imitate the actions of humans.",
    "translation": "研究者たちは，類人猿が人間の行動をまねることを発見した。"
  },
  {
    "rank": 1088,
    "word": "contradict",
    "meaning": "を否定する、と矛盾する",
    "choices": [
      "言語の",
      "先（端、秘訣",
      "を否定する、と矛盾する",
      "進行中の"
    ],
    "answer": 2,
    "example": "That contradicts what you said yesterday.",
    "translation": "それは昨日あなたが言ったことと矛盾している。"
  },
  {
    "rank": 1089,
    "word": "contrary",
    "meaning": "反対の the逆",
    "choices": [
      "近所，地域",
      "反対の the逆",
      "前へ、外へ",
      "伝統、慣習"
    ],
    "answer": 1,
    "example": "Against all his teachers' expectations, he passed the examination easily.",
    "translation": "すべての教師の予想に反して，彼は簡単に試験に合格した。"
  },
  {
    "rank": 1090,
    "word": "paradox",
    "meaning": "矛盾、逆説",
    "choices": [
      "を編集する、を修正する",
      "を経由して（≒by way of、によって（≒by means of",
      "ふりをする、装う",
      "矛盾、逆説"
    ],
    "answer": 3,
    "example": "The sentence “Everything I say is a lie” is a famous example of a paradox.",
    "translation": "「私の言うことはすべてうそだ」は逆説のよく知られた例だ。"
  },
  {
    "rank": 1091,
    "word": "software",
    "meaning": "ソフトウェア",
    "choices": [
      "周期、循環 循環する",
      "高価な、奇抜な を想像する 空想",
      "ソフトウェア",
      "余剰、黒字 余剰の"
    ],
    "answer": 2,
    "example": "You can get the printer software from our website.",
    "translation": "プリンターのソフトウェアは当社のウェブサイトからダウンロードできます。"
  },
  {
    "rank": 1092,
    "word": "signature",
    "meaning": "書類などへの署名",
    "choices": [
      "任務、義務",
      "植民地、群棲〔群生",
      "余剰、黒字 余剰の",
      "書類などへの署名"
    ],
    "answer": 3,
    "example": "Please sign your name at the bottom of the page.",
    "translation": "ページの一番下に署名をしてください。"
  },
  {
    "rank": 1093,
    "word": "surprisingly",
    "meaning": "驚くほど（に、文修飾驚いたことに",
    "choices": [
      "負傷",
      "驚くほど（に、文修飾驚いたことに",
      "同等の、相当する 同等のもの",
      "候補（者、志願者"
    ],
    "answer": 1,
    "example": "To my surprise, my friend arrived on time for the first time ever.",
    "translation": "驚いたことに，私の友人は初めて時間通りに到着した。"
  },
  {
    "rank": 1094,
    "word": "beat",
    "meaning": "たたく、打ち負かす beat＞beat(en) たたく",
    "choices": [
      "たたく、打ち負かす beat＞beat(en) たたく",
      "毛、毛皮",
      "を取り付ける、をインストールする",
      "状況などが厳しい、不快な"
    ],
    "answer": 0,
    "example": "The champion easily beat the new player.",
    "translation": "チャンピオンは新人選手に簡単に勝った。"
  },
  {
    "rank": 1095,
    "word": "seemingly",
    "meaning": "外見上は、文修飾でどうやら",
    "choices": [
      "生物学",
      "外見上は、文修飾でどうやら",
      "設立、施設",
      "細かく調べる、ざっと見る"
    ],
    "answer": 1,
    "example": "We waited for a seemingly endless amount of time for the bus to arrive.",
    "translation": "私たちは永遠に思えるほど長い間バスの到着を待った。"
  },
  {
    "rank": 1096,
    "word": "withdraw",
    "meaning": "を引っ込める、預金を引き出す 退く withdrew＞withdrawn",
    "choices": [
      "を引っ込める、預金を引き出す 退く withdrew＞withdrawn",
      "前もって（≒in advance",
      "重要でない、少数の（⇔major",
      "現代の、同時代の 同時代の人"
    ],
    "answer": 0,
    "example": "She withdrew that suggestion as soon as she was criticized for it.",
    "translation": "批判されると，彼女はすぐにその提案を引っ込めた。"
  },
  {
    "rank": 1097,
    "word": "ethical",
    "meaning": "倫理の、道義にかなった",
    "choices": [
      "倫理の、道義にかなった",
      "夢中でabout、正気でない",
      "食堂などのカウンター、逆 に対抗〔対応〕する",
      "同盟国、to"
    ],
    "answer": 0,
    "example": "There are some ethical issues concerning animal experiments.",
    "translation": "動物実験に関しては倫理的な問題がある。"
  },
  {
    "rank": 1098,
    "word": "rational",
    "meaning": "理性的な、合理的な",
    "choices": [
      "開拓者、先駆者",
      "理性的な、合理的な",
      "を入手する、を得る（≒gain",
      "投票で）選ぶ"
    ],
    "answer": 1,
    "example": "Try to stay rational even when you are very angry.",
    "translation": "とても腹が立っても理性的であろうと努めなさい。"
  },
  {
    "rank": 1099,
    "word": "vice",
    "meaning": "道徳上の悪徳 複合語で副",
    "choices": [
      "方法、行儀",
      "を取り付ける、を添付する",
      "信頼、信仰（≒belief",
      "道徳上の悪徳 複合語で副"
    ],
    "answer": 3,
    "example": "What people see as a vice differs from one culture to another.",
    "translation": "何が悪とみなされるかは文化によって異なる。"
  },
  {
    "rank": 1100,
    "word": "appeal",
    "meaning": "訴える、魅力がある 魅力",
    "choices": [
      "訴える、魅力がある 魅力",
      "内密に，ひそかに",
      "指針、目標",
      "その結果（≒therefore"
    ],
    "answer": 0,
    "example": "The new product is designed especially to appeal to young women.",
    "translation": "その新製品は特に若い女性に魅力があるように設計されている。"
  },
  {
    "rank": 1101,
    "word": "recipe",
    "meaning": "調理法、秘訣",
    "choices": [
      "離れて、個々に",
      "田舎の",
      "容易さ、安楽さ を和らげる",
      "調理法、秘訣"
    ],
    "answer": 3,
    "example": "I found a recipe online, and the dish turned out to be very tasty.",
    "translation": "インターネットでレシピを見つけたのですが，本当においしい。"
  },
  {
    "rank": 1102,
    "word": "ingredient",
    "meaning": "料理などの材料、成分",
    "choices": [
      "利用できる，手が届く、行ける",
      "不可欠な、生命の",
      "料理などの材料、成分",
      "を台なしにする、を甘やかす"
    ],
    "answer": 2,
    "example": "You can get all the ingredients at a nearby supermarket.",
    "translation": "材料はすべて地元のスーパーで買える。"
  },
  {
    "rank": 1103,
    "word": "platform",
    "meaning": "駅のホーム、演壇",
    "choices": [
      "物を利用〔活用〕する",
      "駅のホーム、演壇",
      "前もって（≒in advance",
      "航行する 帆、航海"
    ],
    "answer": 1,
    "example": "The train will leave from platform 1.",
    "translation": "電車は1番ホームから出発します。"
  },
  {
    "rank": 1104,
    "word": "currently",
    "meaning": "現在（は",
    "choices": [
      "Ａに…する",
      "論争を呼ぶ、論争の",
      "宮殿",
      "現在（は"
    ],
    "answer": 3,
    "example": "The new flavor of coffee is currently available at all our stores.",
    "translation": "コーヒーの新フレーバーは現在弊社全店で販売されています。"
  },
  {
    "rank": 1105,
    "word": "admit",
    "meaning": "を認める、の入場〔入学〕を認める",
    "choices": [
      "を認める、の入場〔入学〕を認める",
      "先（端、秘訣",
      "支配する",
      "祝賀、複］おめでとう"
    ],
    "answer": 0,
    "example": "I admit that I had the last cookie.",
    "translation": "私が最後のクッキーを食べたことを認める。"
  },
  {
    "rank": 1106,
    "word": "acknowledge",
    "meaning": "過失などを認める",
    "choices": [
      "慣習などに従う、規則などに適合するto",
      "過失などを認める",
      "接待、受付",
      "難民"
    ],
    "answer": 1,
    "example": "He acknowledged his fault.",
    "translation": "彼は自分の過失を認めた。"
  },
  {
    "rank": 1107,
    "word": "stair",
    "meaning": "ひと続きの階段、階段の一段",
    "choices": [
      "昇進、販売）促進",
      "劇的な、演劇の",
      "ひと続きの階段、階段の一段",
      "守る"
    ],
    "answer": 2,
    "example": "Please take the stairs to the second floor.",
    "translation": "2階に行くには階段を使ってください。"
  },
  {
    "rank": 1108,
    "word": "assess",
    "meaning": "を評価する，を査定する",
    "choices": [
      "を送る、情報などを伝える",
      "死者や物を埋める",
      "出発する から出発する",
      "を評価する，を査定する"
    ],
    "answer": 3,
    "example": "The mechanic quickly assessed the damage to the car.",
    "translation": "整備士はすぐに車の損傷を査定した。"
  },
  {
    "rank": 1109,
    "word": "cooperation",
    "meaning": "協力",
    "choices": [
      "乗り物、伝達手段",
      "を引っ込める、預金を引き出す 退く withdrew＞withdrawn",
      "摂取（量、燃料などの取り入れ",
      "協力"
    ],
    "answer": 3,
    "example": "Because the two companies cooperated, both of us expanded our markets.",
    "translation": "両社の協力により，双方とも市場を拡大することができた。"
  },
  {
    "rank": 1110,
    "word": "rural",
    "meaning": "田舎の",
    "choices": [
      "浮く、漂う",
      "田舎の",
      "重要でない、少数の（⇔major",
      "設立、施設"
    ],
    "answer": 1,
    "example": "An increasing number of people are leaving rural areas for cities.",
    "translation": "より多くの人々が田舎の地域から都会に移り住むようになっている。"
  },
  {
    "rank": 1111,
    "word": "absorb",
    "meaning": "を吸収する、を夢中にさせる",
    "choices": [
      "を吸収する、を夢中にさせる",
      "を教育する >-educated連結要素…な教育を受けた",
      "洞察（力、見識",
      "通勤〔通学〕する"
    ],
    "answer": 0,
    "example": "This new material absorbs water, so it is really useful in the kitchen.",
    "translation": "この新素材は水を吸収するので，キッチンでとても重宝している。"
  },
  {
    "rank": 1112,
    "word": "crazy",
    "meaning": "夢中でabout、正気でない",
    "choices": [
      "札入れ、財布",
      "夢中でabout、正気でない",
      "を思い出す、を呼び戻す",
      "方法、行儀"
    ],
    "answer": 1,
    "example": "My sister really loves gardening.",
    "translation": "妹はガーデニングに夢中だ。"
  },
  {
    "rank": 1113,
    "word": "coal",
    "meaning": "石炭",
    "choices": [
      "月々の給料",
      "会議、協議",
      "石炭",
      "授業料、指導"
    ],
    "answer": 2,
    "example": "There were once many coal mines in the north of England.",
    "translation": "かつてイングランド北部には多くの炭鉱があった。"
  },
  {
    "rank": 1114,
    "word": "soak",
    "meaning": "を浸す、を吸収するup 浸る",
    "choices": [
      "乗り物乗って",
      "駅のホーム、演壇",
      "を浸す、を吸収するup 浸る",
      "客観的な 目標"
    ],
    "answer": 2,
    "example": "Because it was raining hard, I got completely soaked.",
    "translation": "雨がひどかったので，本当にびしょ濡れになった。"
  },
  {
    "rank": 1115,
    "word": "excess",
    "meaning": "余分の，超過した 超過、過度",
    "choices": [
      "反応、感想",
      "面白さ、娯楽",
      "余分の，超過した 超過、過度",
      "を軽視する、を怠る 放置，無視"
    ],
    "answer": 2,
    "example": "When you fly, you have to pay for any excess luggage.",
    "translation": "飛行機での旅行の際には、超過手荷物には料金を支払わなければならない。"
  },
  {
    "rank": 1116,
    "word": "rainfall",
    "meaning": "降雨、降雨量",
    "choices": [
      "を輸入する 輸入（品",
      "生物学",
      "を助ける 助けるin",
      "降雨、降雨量"
    ],
    "answer": 3,
    "example": "This area is known for its heavy rainfall in spring.",
    "translation": "この地域は春に雨が多いことで知られている。"
  },
  {
    "rank": 1117,
    "word": "hurricane",
    "meaning": "ハリケーン",
    "choices": [
      "喜劇",
      "を置く、を横たえる",
      "板、委員会",
      "ハリケーン"
    ],
    "answer": 3,
    "example": "A hurricane is approaching Hawaii.",
    "translation": "ハリケーンがハワイに接近している。"
  },
  {
    "rank": 1118,
    "word": "tropical",
    "meaning": "熱帯の",
    "choices": [
      "市民の、国内の",
      "小川、流れ",
      "熱帯の",
      "不正直な，不誠実な"
    ],
    "answer": 2,
    "example": "Many countries are cutting down their tropical rainforests to expand agriculture.",
    "translation": "多くの国が農業の拡大のために熱帯雨林を伐採している。"
  },
  {
    "rank": 1119,
    "word": "humidity",
    "meaning": "湿気，湿度",
    "choices": [
      "社会的運動 運動を起こす",
      "湿気，湿度",
      "許可",
      "を治す 傷などが治る"
    ],
    "answer": 1,
    "example": "When you leave the air-conditioned airport, the humidity of Singapore really hits you.",
    "translation": "エアコンの効いた空港を出ると，シンガポールの湿気がとても身にしみる。"
  },
  {
    "rank": 1120,
    "word": "appointment",
    "meaning": "任命、会合の約束",
    "choices": [
      "器具、楽器",
      "を否定する、と矛盾する",
      "を誓う 誓約",
      "任命、会合の約束"
    ],
    "answer": 3,
    "example": "I have an appointment at the hairdresser's at two o'clock.",
    "translation": "私は2時に美容院に行く予約をしている。"
  },
  {
    "rank": 1121,
    "word": "launch",
    "meaning": "事業などを開始する、ロケットなどを打ち上げる 開始",
    "choices": [
      "を雇う、方法などを使用する",
      "論争を呼ぶ、論争の",
      "預金、堆積物 を預ける",
      "事業などを開始する、ロケットなどを打ち上げる 開始"
    ],
    "answer": 3,
    "example": "The space agency successfully launched their new rocket.",
    "translation": "宇宙局は新しいロケットの打ち上げに成功した。"
  },
  {
    "rank": 1122,
    "word": "initial",
    "meaning": "初めの 頭文字",
    "choices": [
      "初めの 頭文字",
      "針金、ケーブル",
      "料理などの材料、成分",
      "広告する，宣伝する"
    ],
    "answer": 0,
    "example": "We have completed the initial stage of the project.",
    "translation": "私たちはプロジェクトの初期段階を完了した。"
  },
  {
    "rank": 1123,
    "word": "pledge",
    "meaning": "を誓う 誓約",
    "choices": [
      "を誓う 誓約",
      "を変える、を交換する スイッチ",
      "かなり、公正に",
      "をまき散らす 分散する 散布"
    ],
    "answer": 0,
    "example": "On graduation day, the students pledged to meet again in 10 years.",
    "translation": "卒業の日，学生たちは10年後の再会を誓った。"
  },
  {
    "rank": 1124,
    "word": "burden",
    "meaning": "重荷，負担",
    "choices": [
      "を変える、を交換する スイッチ",
      "考え、思いつき",
      "代理（店、政府などの機関",
      "重荷，負担"
    ],
    "answer": 3,
    "example": "The scholarship will ease the financial burden on students.",
    "translation": "その奨学金は学生への経済的負担を減らすだろう。"
  },
  {
    "rank": 1125,
    "word": "manner",
    "meaning": "方法、行儀",
    "choices": [
      "を輸送する、人を別の場所〔時〕にいるような気持ちにさせる 交通手段",
      "堅い、厳格な",
      "方法、行儀",
      "型 を形成する"
    ],
    "answer": 2,
    "example": "She has a very gentle manner with the smaller children.",
    "translation": "彼女は小さい子供たちにとても優しい態度で接する。"
  },
  {
    "rank": 1126,
    "word": "implement",
    "meaning": "政策などを実行する しばしば［複］道具、手段",
    "choices": [
      "提唱者、支援者 を提唱する",
      "洞察（力、見識",
      "政策などを実行する しばしば［複］道具、手段",
      "をひねる、を曲げる ねじれ"
    ],
    "answer": 2,
    "example": "The school will implement the new rules from the beginning of the new school year.",
    "translation": "その学校は新学期の開始から新しい規則を実施する。"
  },
  {
    "rank": 1127,
    "word": "machinery",
    "meaning": "集合的に機械",
    "choices": [
      "を記録する、を登録する を登録する 登録簿",
      "試練などを経験する、検査などを受ける underwent＞undergone",
      "集合的に機械",
      "熱帯の"
    ],
    "answer": 2,
    "example": "The machinery in this factory is really loud.",
    "translation": "この工場の機械は本当にうるさい。"
  },
  {
    "rank": 1128,
    "word": "foster",
    "meaning": "才能などを育む、を養育する 里親の",
    "choices": [
      "錠剤、ピル",
      "広告する，宣伝する",
      "才能などを育む、を養育する 里親の",
      "伝統、慣習"
    ],
    "answer": 2,
    "example": "The school is very good at fostering students' interests and dreams.",
    "translation": "この学校は生徒の興味と夢を育てるのがとても上手だ。"
  },
  {
    "rank": 1129,
    "word": "scheme",
    "meaning": "計画、陰謀",
    "choices": [
      "に相談する、辞書などを調べる",
      "才能などを育む、を養育する 里親の",
      "計画、陰謀",
      "頻繁な に頻繁に行く"
    ],
    "answer": 2,
    "example": "Before you start work, we have a training scheme that you need to complete.",
    "translation": "仕事を始める前に，皆さんが修了する必要がある研修計画があります。"
  },
  {
    "rank": 1130,
    "word": "ecosystem",
    "meaning": "生態系",
    "choices": [
      "原理、原則",
      "を賞賛する、に感心する",
      "手荷物 （≒baggage",
      "生態系"
    ],
    "answer": 3,
    "example": "The ecosystems of the rainforests are being destroyed by human activities.",
    "translation": "熱帯雨林の生態系は人間の活動によって破壊されつつある。"
  },
  {
    "rank": 1131,
    "word": "biology",
    "meaning": "生物学",
    "choices": [
      "風景（画、全般的状況",
      "汚れ、泥",
      "生物学",
      "怠惰な、くつろいだ"
    ],
    "answer": 2,
    "example": "I want to study biology and the evolution of plants.",
    "translation": "私は生物学と植物の進化を研究したい。"
  },
  {
    "rank": 1132,
    "word": "neighborhood",
    "meaning": "近所，地域",
    "choices": [
      "壊れやすい、もろい",
      "を取り付ける、をインストールする",
      "近所，地域",
      "航行する、うまく切り抜ける"
    ],
    "answer": 2,
    "example": "I have just moved into a new neighborhood.",
    "translation": "私は新しい地域に引っ越したばかりだ。"
  },
  {
    "rank": 1133,
    "word": "valuable",
    "meaning": "貴重な、高価な ［複］貴重品",
    "choices": [
      "物を利用〔活用〕する",
      "最近、新たに",
      "任務、義務",
      "貴重な、高価な ［複］貴重品"
    ],
    "answer": 3,
    "example": "My father gave me a really valuable watch.",
    "translation": "父は本当に貴重な時計を私にくれた。"
  },
  {
    "rank": 1134,
    "word": "designate",
    "meaning": "を指定するas、for",
    "choices": [
      "代理（店、政府などの機関",
      "刑事、探偵 調査の",
      "を指定するas、for",
      "資格などを認める、を与える"
    ],
    "answer": 2,
    "example": "Smoking is only allowed in designated areas.",
    "translation": "喫煙は指定された場所でのみ許可されている。"
  },
  {
    "rank": 1135,
    "word": "assign",
    "meaning": "人に割り当てる、人を任命する",
    "choices": [
      "から始まる、発生するin，from",
      "を移動させる、を振り込む",
      "政治・歴史上重要な時代",
      "人に割り当てる、人を任命する"
    ],
    "answer": 3,
    "example": "The professor assigned his students a report on the topic of the lecture.",
    "translation": "教授は講義のテーマについて学生にレポートを課した。"
  },
  {
    "rank": 1136,
    "word": "code",
    "meaning": "規定、暗号",
    "choices": [
      "を寄付する、臓器などを提供する",
      "規定、暗号",
      "出口、退出 退出する",
      "ソフトウェア"
    ],
    "answer": 1,
    "example": "The bank has introduced a code of conduct for employees interacting with clients.",
    "translation": "銀行は顧客とやり取りする従業員の行動規定を導入した。"
  },
  {
    "rank": 1137,
    "word": "monitor",
    "meaning": "を監視する モニター",
    "choices": [
      "を監視する モニター",
      "発明（品",
      "栄養（物、摂取",
      "湿気，湿度"
    ],
    "answer": 0,
    "example": "The government is monitoring the situation, and if things get worse, they will act.",
    "translation": "政府は状況を監視しており，事態が悪化すれば行動を起こすだろう。"
  },
  {
    "rank": 1138,
    "word": "alert",
    "meaning": "用心深いto 警戒警報 に通報する",
    "choices": [
      "芸術の",
      "を助ける 助けるin",
      "用心深いto 警戒警報 に通報する",
      "つまずく つまずき"
    ],
    "answer": 2,
    "example": "Kazue was alert to signs of disease in her child.",
    "translation": "カズエは自分の子供の病気の兆候に注意していた。"
  },
  {
    "rank": 1139,
    "word": "conscious",
    "meaning": "気づいてof，that、意識的な",
    "choices": [
      "不正直な，不誠実な",
      "批判的なof、重大な",
      "気づいてof，that、意識的な",
      "に耐える"
    ],
    "answer": 2,
    "example": "I was not conscious of her presence.",
    "translation": "私は彼女がいたことに気づかなかった。"
  },
  {
    "rank": 1140,
    "word": "via",
    "meaning": "を経由して（≒by way of、によって（≒by means of",
    "choices": [
      "交渉する を交渉して取り決める",
      "方言",
      "を経由して（≒by way of、によって（≒by means of",
      "処分するof を配置する"
    ],
    "answer": 2,
    "example": "I traveled to Rome via Dubai.",
    "translation": "私はドバイ経由でローマに行った。"
  },
  {
    "rank": 1141,
    "word": "update",
    "meaning": "を更新する 最新情報、アップデート",
    "choices": [
      "食堂などのカウンター、逆 に対抗〔対応〕する",
      "を軽視する、を怠る 放置，無視",
      "をくつろがせる くつろぐ >relaxingほっとする",
      "を更新する 最新情報、アップデート"
    ],
    "answer": 3,
    "example": "Please update your phone's operating system as soon as possible.",
    "translation": "できるだけ早く電話の操作システムを更新してください。"
  },
  {
    "rank": 1142,
    "word": "inform",
    "meaning": "を人などに知らせるof",
    "choices": [
      "ハリケーン",
      "事業などを開始する、ロケットなどを打ち上げる 開始",
      "を人などに知らせるof",
      "人から奪うof"
    ],
    "answer": 2,
    "example": "He informed me that he had succeeded.",
    "translation": "彼は私にうまくいったと知らせてきた。"
  },
  {
    "rank": 1143,
    "word": "sustain",
    "meaning": "を持続させる、を支える >sustained持続した",
    "choices": [
      "経済学",
      "をだます いかさま〔カンニング〕をする",
      "生じる、起因するfrom arose＞arisen",
      "を持続させる、を支える >sustained持続した"
    ],
    "answer": 3,
    "example": "The country has sustained economic growth for over 20 years.",
    "translation": "その国は20年以上にわたり経済成長を維持している。"
  },
  {
    "rank": 1144,
    "word": "engage",
    "meaning": "を引きつける、を雇う",
    "choices": [
      "を引きつける、を雇う",
      "を孤立させるfrom",
      "熱心な、熱望してfor（≒anxious",
      "をふく、を消し去る"
    ],
    "answer": 0,
    "example": "He was engaged in medical research.",
    "translation": "彼は医学の研究に従事していた。"
  },
  {
    "rank": 1145,
    "word": "divorce",
    "meaning": "離婚 離婚する",
    "choices": [
      "誇張する",
      "に住む",
      "離婚 離婚する",
      "経済的な、倹約する"
    ],
    "answer": 2,
    "example": "After he divorced his wife, he hardly ever saw his children.",
    "translation": "妻と離婚した後，彼は子供たちにほとんど会わなかった。"
  },
  {
    "rank": 1146,
    "word": "yield",
    "meaning": "作物などを産出する、を生ずる 屈するto 収穫高",
    "choices": [
      "を最小限にする",
      "横切る 十字（路、混合物",
      "考え、思いつき",
      "作物などを産出する、を生ずる 屈するto 収穫高"
    ],
    "answer": 3,
    "example": "Our investments are yielding a nice profit.",
    "translation": "私たちの投資は大きな利益を生んでいる。"
  },
  {
    "rank": 1147,
    "word": "reply",
    "meaning": "返事をするto 返事",
    "choices": [
      "授業料、指導",
      "結果などを帰するto 特質",
      "を暗示する、を示す",
      "返事をするto 返事"
    ],
    "answer": 3,
    "example": "I replied to the company's letter immediately.",
    "translation": "会社からの手紙にすぐに返信した。"
  },
  {
    "rank": 1148,
    "word": "correspond",
    "meaning": "相当するto、一致するwith",
    "choices": [
      "熱心な、熱望してfor（≒anxious",
      "重い物を引きずる のろのろと進む",
      "相当するto、一致するwith",
      "細かく調べる、ざっと見る"
    ],
    "answer": 2,
    "example": "The number on your key card corresponds to the number of your room.",
    "translation": "あなたのカードキーの番号があなたの部屋の番号と一致します。"
  },
  {
    "rank": 1149,
    "word": "directly",
    "meaning": "直接に",
    "choices": [
      "設立、施設",
      "人に思い出させる",
      "複数扱い職員，社員、単複両扱い人事部",
      "直接に"
    ],
    "answer": 3,
    "example": "He walked directly to the station.",
    "translation": "彼は直接駅まで歩いた。"
  },
  {
    "rank": 1150,
    "word": "wipe",
    "meaning": "をふく、を消し去る",
    "choices": [
      "をふく、を消し去る",
      "を寄付する、臓器などを提供する",
      "同情、共感",
      "生態系"
    ],
    "answer": 0,
    "example": "After the lesson, the teacher wiped the whiteboard clean.",
    "translation": "授業の後，先生はホワイトボードをきれいにふいた。"
  },
  {
    "rank": 1151,
    "word": "sweep",
    "meaning": "を）一掃（する、を）掃除 swept＞swept",
    "choices": [
      "思いがけない",
      "を）一掃（する、を）掃除 swept＞swept",
      "を孤立させるfrom",
      "駅のホーム、演壇"
    ],
    "answer": 1,
    "example": "After school, the students usually sweep the floor of their classroom.",
    "translation": "生徒たちはいつも放課後に教室の床を掃除する。"
  },
  {
    "rank": 1152,
    "word": "tidy",
    "meaning": "整然とした 整頓する",
    "choices": [
      "十分なfor（≒enough",
      "企業、株式会社",
      "無頓着な、関係なくof",
      "整然とした 整頓する"
    ],
    "answer": 3,
    "example": "The students helped the teacher to tidy the classroom after the lesson.",
    "translation": "生徒たちは授業のあと，先生が教室を片付けるのを手伝った。"
  },
  {
    "rank": 1153,
    "word": "custom",
    "meaning": "慣習、複］関税",
    "choices": [
      "受け継ぐ、相続する",
      "洗練された、精巧な",
      "を非難する、のせいにする 責任",
      "慣習、複］関税"
    ],
    "answer": 3,
    "example": "Customs vary from country to country.",
    "translation": "慣習は国によって異なる。"
  },
  {
    "rank": 1154,
    "word": "conventional",
    "meaning": "従来の、型にはまった",
    "choices": [
      "その結果（≒therefore",
      "従来の、型にはまった",
      "委任、制作の）依頼",
      "彫る"
    ],
    "answer": 1,
    "example": "My friend does not trust conventional medicine and uses only herbs and plants.",
    "translation": "私の友人は従来の薬を信用せず，ハーブと植物だけを使っている。"
  },
  {
    "rank": 1155,
    "word": "refer",
    "meaning": "言及する、を参照するto",
    "choices": [
      "駅のホーム、演壇",
      "調理法、秘訣",
      "平等",
      "言及する、を参照するto"
    ],
    "answer": 3,
    "example": "Please refer to the instruction booklet that came with your new TV.",
    "translation": "新しいテレビに付属していた取扱説明書を参照してください。"
  },
  {
    "rank": 1156,
    "word": "pleasant",
    "meaning": "楽しい、心地よい",
    "choices": [
      "楽しい、心地よい",
      "写真 写真を撮る を写真に撮る",
      "印象、感動",
      "先（端、秘訣"
    ],
    "answer": 0,
    "example": "What a pleasant surprise to meet you here!",
    "translation": "ここであなたに会えるとは嬉しい驚きです！"
  },
  {
    "rank": 1157,
    "word": "delight",
    "meaning": "を喜ばせる 大喜び",
    "choices": [
      "内部の、室内の 内部",
      "を喜ばせる 大喜び",
      "をふく、を消し去る",
      "暇、余暇"
    ],
    "answer": 1,
    "example": "He was delighted to receive the job offer.",
    "translation": "彼はその仕事のオファーを受けて喜んでいた。"
  },
  {
    "rank": 1158,
    "word": "atmosphere",
    "meaning": "the大気、雰囲気",
    "choices": [
      "the大気、雰囲気",
      "を取り入れるinto",
      "極めて重要な，重大な、必須の",
      "明らかな、外見上の"
    ],
    "answer": 0,
    "example": "There was a great atmosphere at the concert.",
    "translation": "そのコンサートには素晴らしい雰囲気があった。"
  },
  {
    "rank": 1159,
    "word": "scream",
    "meaning": "甲高い声で叫ぶ 悲鳴",
    "choices": [
      "出発する から出発する",
      "返事をするto 返事",
      "甲高い声で叫ぶ 悲鳴",
      "能力、学部"
    ],
    "answer": 2,
    "example": "The child screamed at his father for help.",
    "translation": "その子供は助けを求めて父親に向かって叫んだ。"
  },
  {
    "rank": 1160,
    "word": "regardless",
    "meaning": "無頓着な、関係なくof",
    "choices": [
      "賛成するof 計画・考えなどを承認する",
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "通貨、普及",
      "無頓着な、関係なくof"
    ],
    "answer": 3,
    "example": "I will go abroad, regardless of what you say.",
    "translation": "あなたが何を言おうと関係なく，私は海外に行きます。"
  },
  {
    "rank": 1161,
    "word": "essentially",
    "meaning": "本質的に、文修飾基本的には",
    "choices": [
      "を治す 傷などが治る",
      "批判的なof、重大な",
      "本質的に、文修飾基本的には",
      "を暗示する、を示す"
    ],
    "answer": 2,
    "example": "It is essentially a sales job.",
    "translation": "それは基本的には営業の仕事だ。"
  },
  {
    "rank": 1162,
    "word": "switch",
    "meaning": "を変える、を交換する スイッチ",
    "choices": [
      "汚れ、泥",
      "面白さ、娯楽",
      "を変える、を交換する スイッチ",
      "を孤立させるfrom"
    ],
    "answer": 2,
    "example": "Could you switch on the lights, please?",
    "translation": "電気をつけていただけますか。"
  },
  {
    "rank": 1163,
    "word": "topic",
    "meaning": "話題、主題",
    "choices": [
      "田舎の",
      "重要なことには、重大に",
      "話題、主題",
      "複数扱い職員，社員、単複両扱い人事部"
    ],
    "answer": 2,
    "example": "I enjoy the class because the topics we talk about are really interesting.",
    "translation": "私たちが話す話題が本当に面白いので，私はその授業を楽しんでいる。"
  },
  {
    "rank": 1164,
    "word": "relax",
    "meaning": "をくつろがせる くつろぐ >relaxingほっとする",
    "choices": [
      "繊細な、精巧な",
      "をくつろがせる くつろぐ >relaxingほっとする",
      "自動車",
      "割引〔引換〕券，クーポン"
    ],
    "answer": 1,
    "example": "When I want to relax, I take a bath.",
    "translation": "リラックスしたい時，私は風呂に入る。"
  },
  {
    "rank": 1165,
    "word": "loose",
    "meaning": "ゆるい、解き放たれて",
    "choices": [
      "設計，配置、レイアウト",
      "ゆるい、解き放たれて",
      "手頃な価格の",
      "意義のある"
    ],
    "answer": 1,
    "example": "It is more comfortable to wear loose clothes in summer.",
    "translation": "夏はゆったりした服装を着る方が快適だ。"
  },
  {
    "rank": 1166,
    "word": "originate",
    "meaning": "から始まる、発生するin，from",
    "choices": [
      "から始まる、発生するin，from",
      "訴える、魅力がある 魅力",
      "を更新する 最新情報、アップデート",
      "汚れ、泥"
    ],
    "answer": 0,
    "example": "Although curry originated in India, many countries have their own versions.",
    "translation": "カレーはインド発祥だが，多くの国々は独自のバージョンを持っている。"
  },
  {
    "rank": 1167,
    "word": "originally",
    "meaning": "もともと",
    "choices": [
      "もともと",
      "人に割り当てる、人を任命する",
      "出来事、事件",
      "現実的な、実用的な"
    ],
    "answer": 0,
    "example": "Originally I wanted to study science, but I have changed to studying English.",
    "translation": "もともと科学を勉強したかったが，英語を勉強することに変更した。"
  },
  {
    "rank": 1168,
    "word": "closely",
    "meaning": "密接に、綿密に",
    "choices": [
      "経済学",
      "密接に、綿密に",
      "前の the２つのうちの前者",
      "極めて重要な，重大な、必須の"
    ],
    "answer": 1,
    "example": "Our senses of smell and taste are very closely related.",
    "translation": "私たちの嗅覚と味覚は非常に密接に関連している。"
  },
  {
    "rank": 1169,
    "word": "ally",
    "meaning": "同盟国、to",
    "choices": [
      "急な、速い",
      "生じる、起因するfrom arose＞arisen",
      "同盟国、to",
      "それにもかかわらず"
    ],
    "answer": 2,
    "example": "The president of the country criticized the allies in his speech.",
    "translation": "その国の大統領はスピーチの中で同盟国を批判した。"
  },
  {
    "rank": 1170,
    "word": "federal",
    "meaning": "連邦の",
    "choices": [
      "素敵な、美しい",
      "熱帯の",
      "自動車",
      "連邦の"
    ],
    "answer": 3,
    "example": "The U.S. federal government is sometimes referred to as \"Washington.\"",
    "translation": "米国連邦政府は「ワシントン」と呼ばれることもある。"
  },
  {
    "rank": 1171,
    "word": "tradition",
    "meaning": "伝統、慣習",
    "choices": [
      "偶然に、うっかり",
      "伝統、慣習",
      "を入手する、を得る（≒gain",
      "丸太 記録する"
    ],
    "answer": 1,
    "example": "Having a picnic under the cherry blossoms is a famous tradition in Japan.",
    "translation": "桜の木の下でピクニックをすることは有名な日本の伝統だ。"
  },
  {
    "rank": 1172,
    "word": "heritage",
    "meaning": "文化的遺産",
    "choices": [
      "かなり、公正に",
      "集合的に機械",
      "単に、名詞句の前で単なる",
      "文化的遺産"
    ],
    "answer": 3,
    "example": "Japan has a lot of world heritage sites.",
    "translation": "日本には多くの世界遺産がある。"
  },
  {
    "rank": 1173,
    "word": "anytime",
    "meaning": "する時はいつでも、常に",
    "choices": [
      "を吸収する、を夢中にさせる",
      "複数扱い職員，社員、単複両扱い人事部",
      "する時はいつでも、常に",
      "主に，たいていは"
    ],
    "answer": 2,
    "example": "You can come anytime in the afternoon.",
    "translation": "午後はいつでも来ていいよ。"
  },
  {
    "rank": 1174,
    "word": "goodness",
    "meaning": "神、善良さ，親切心",
    "choices": [
      "高価な、奇抜な を想像する 空想",
      "摂取（量、燃料などの取り入れ",
      "名声、評判",
      "神、善良さ，親切心"
    ],
    "answer": 3,
    "example": "Thank goodness I had a smartphone.",
    "translation": "スマートフォンを持っていてよかった。"
  },
  {
    "rank": 1175,
    "word": "pray",
    "meaning": "祈る",
    "choices": [
      "を引きつける、を雇う",
      "任命、会合の約束",
      "祈る",
      "代理（店、政府などの機関"
    ],
    "answer": 2,
    "example": "Please do not disturb the people praying in the temple.",
    "translation": "お寺でお祈りをしている人たちの邪魔をしないでください。"
  },
  {
    "rank": 1176,
    "word": "incorporate",
    "meaning": "を取り入れるinto",
    "choices": [
      "を取り入れるinto",
      "権威、権限",
      "訴える、魅力がある 魅力",
      "湿気，湿度"
    ],
    "answer": 0,
    "example": "The new plan incorporates ideas from all members of the group.",
    "translation": "その新しいプランは，グループ全員のアイデアを取り入れている。"
  },
  {
    "rank": 1177,
    "word": "incredible",
    "meaning": "信じられない、素晴らしい",
    "choices": [
      "洞察（力、見識",
      "熱望、野心",
      "繁栄",
      "信じられない、素晴らしい"
    ],
    "answer": 3,
    "example": "The holiday was incredible and I will never forget it.",
    "translation": "この休暇は本当に素晴らしく，私はこれを決して忘れないだろう。"
  },
  {
    "rank": 1178,
    "word": "tremendous",
    "meaning": "ものすごい、素晴らしい",
    "choices": [
      "親切な行為、支持  を支持する",
      "経済的な、倹約する",
      "料理などの材料、成分",
      "ものすごい、素晴らしい"
    ],
    "answer": 3,
    "example": "I had tremendous fun at the festival.",
    "translation": "お祭りではものすごく楽しんだ。"
  },
  {
    "rank": 1179,
    "word": "miracle",
    "meaning": "奇跡",
    "choices": [
      "領土、知識・活動の領域",
      "悪化する",
      "繁栄",
      "奇跡"
    ],
    "answer": 3,
    "example": "Deciding to get tickets for the concert was miracle that we were able.",
    "translation": "私たちがそのコンサートのチケットを取れたのは奇跡だった。"
  },
  {
    "rank": 1180,
    "word": "bright",
    "meaning": "明るい、頭のよい",
    "choices": [
      "明るい、頭のよい",
      "莫大な、巨大な",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
      "料理などの材料、成分"
    ],
    "answer": 0,
    "example": "I love the bright colors of the painting.",
    "translation": "その絵の明るい色が好きだ。"
  },
  {
    "rank": 1181,
    "word": "crucial",
    "meaning": "極めて重要な，重大な、必須の",
    "choices": [
      "政策などを実行する しばしば［複］道具、手段",
      "極めて重要な，重大な、必須の",
      "出口、退出 退出する",
      "這う、のろのろ進む"
    ],
    "answer": 1,
    "example": "It is crucial that we finish this project by the end of the month.",
    "translation": "月末までにこのプロジェクトを終わらせることが必須だ。"
  },
  {
    "rank": 1182,
    "word": "vital",
    "meaning": "不可欠な、生命の",
    "choices": [
      "不可欠な、生命の",
      "資格などを認める、を与える",
      "壊れやすい、もろい",
      "専門的〔厳密〕に言うと、技術的には"
    ],
    "answer": 0,
    "example": "Yeast is a vital ingredient in bread.",
    "translation": "酵母はパンに不可欠な材料だ。"
  },
  {
    "rank": 1183,
    "word": "defeat",
    "meaning": "を打ち負かす（≒beat、を失敗させる 敗北",
    "choices": [
      "会議、協議",
      "その結果（≒therefore",
      "を打ち負かす（≒beat、を失敗させる 敗北",
      "を否定する"
    ],
    "answer": 2,
    "example": "After a long game, the player managed to defeat the champion.",
    "translation": "長い試合のあと，その選手はなんとかチャンピオンを倒した。"
  },
  {
    "rank": 1184,
    "word": "triumph",
    "meaning": "勝利、偉業 勝利する",
    "choices": [
      "考え、思いつき",
      "勝利、偉業 勝利する",
      "直接に",
      "動物の生息地"
    ],
    "answer": 1,
    "example": "Tokyo Skytree is a triumph of engineering.",
    "translation": "東京スカイツリーはエンジニアリングの偉業だ。"
  },
  {
    "rank": 1185,
    "word": "compose",
    "meaning": "を構成する、を作曲する",
    "choices": [
      "子孫",
      "を構成する、を作曲する",
      "奇跡",
      "石炭"
    ],
    "answer": 1,
    "example": "Common salt is composed primarily of sodium chloride.",
    "translation": "一般的な塩は主に塩化ナトリウムで構成されている。"
  },
  {
    "rank": 1186,
    "word": "apparent",
    "meaning": "明らかな、外見上の",
    "choices": [
      "ささやくto ささやき",
      "診療所",
      "明らかな、外見上の",
      "光景、場面"
    ],
    "answer": 2,
    "example": "It was quickly apparent that he did not understand the situation.",
    "translation": "彼が状況を理解していなかったことはすぐに明らかだった。"
  },
  {
    "rank": 1187,
    "word": "newly",
    "meaning": "最近、新たに",
    "choices": [
      "液体（の",
      "最近、新たに",
      "思いがけない",
      "生態系"
    ],
    "answer": 1,
    "example": "I am satisfied with my newly built house.",
    "translation": "私は新築の家に満足している。"
  },
  {
    "rank": 1188,
    "word": "renew",
    "meaning": "を更新する、を再開する",
    "choices": [
      "容易さ、安楽さ を和らげる",
      "を更新する、を再開する",
      "花嫁、新婦",
      "を送る、情報などを伝える"
    ],
    "answer": 1,
    "example": "The company decided not to renew its contract with its Internet provider.",
    "translation": "その会社はインターネットプロバイダーとの契約を更新しないことに決めた。"
  },
  {
    "rank": 1189,
    "word": "constantly",
    "meaning": "絶えず",
    "choices": [
      "平らな、パンクした 英アパート",
      "を制限する",
      "を蘇生させる、を復活させる 生き返る",
      "絶えず"
    ],
    "answer": 3,
    "example": "Why do you constantly change your mind?",
    "translation": "なぜあなたはいつも考えを変えるのですか。"
  },
  {
    "rank": 1190,
    "word": "consistent",
    "meaning": "一貫した、継続的な，安定した",
    "choices": [
      "喜劇",
      "正直な，誠実な、率直な",
      "を標準〔規格〕化する",
      "一貫した、継続的な，安定した"
    ],
    "answer": 3,
    "example": "Your grades have been consistent over the whole term.",
    "translation": "あなたの成績は学期全体を通して安定している。"
  },
  {
    "rank": 1191,
    "word": "path",
    "meaning": "小道、進路",
    "choices": [
      "を治す 傷などが治る",
      "小道、進路",
      "領土、知識・活動の領域",
      "美術館、ゴルフなどの観客"
    ],
    "answer": 1,
    "example": "We walked along the path to that temple.",
    "translation": "私たちはその寺に続く小道を歩いた。"
  },
  {
    "rank": 1192,
    "word": "pave",
    "meaning": "を舗装する通例be -d",
    "choices": [
      "違法の",
      "を舗装する通例be -d",
      "生態系",
      "他国からの移住"
    ],
    "answer": 1,
    "example": "The local authority decided to pave the shopping street.",
    "translation": "地元当局は商店街を舗装することを決定した。"
  },
  {
    "rank": 1193,
    "word": "pedestrian",
    "meaning": "歩行者",
    "choices": [
      "案内する、指導する 案内人〔書",
      "歩行者",
      "大いに、非常に",
      "洞察（力、見識"
    ],
    "answer": 1,
    "example": "This street is for pedestrians only, so no cars are allowed to use it.",
    "translation": "この通りは歩行者専用であり，車は使用することを許可されていない。"
  },
  {
    "rank": 1194,
    "word": "stumble",
    "meaning": "つまずく つまずき",
    "choices": [
      "集まり、会議",
      "討論、紛争 を議論する",
      "つまずく つまずき",
      "大いに、非常に"
    ],
    "answer": 2,
    "example": "He was so tired that he stumbled on his way home.",
    "translation": "彼はとても疲れていたので，家に帰る途中でつまずいた。"
  },
  {
    "rank": 1195,
    "word": "drag",
    "meaning": "重い物を引きずる のろのろと進む",
    "choices": [
      "重い物を引きずる のろのろと進む",
      "経済学",
      "保険",
      "洞察（力、見識"
    ],
    "answer": 0,
    "example": "He dragged the chair across the floor.",
    "translation": "彼はその椅子を引きずって床を横断した。"
  },
  {
    "rank": 1196,
    "word": "crawl",
    "meaning": "這う、のろのろ進む",
    "choices": [
      "政府に敵対する）反逆者 反抗する",
      "這う、のろのろ進む",
      "内部の、室内の 内部",
      "通貨、普及"
    ],
    "answer": 1,
    "example": "The baby crawled toward his mother.",
    "translation": "赤ちゃんは母親に向かって這っていった。"
  },
  {
    "rank": 1197,
    "word": "promotion",
    "meaning": "昇進、販売）促進",
    "choices": [
      "を否定する、と矛盾する",
      "昇進、販売）促進",
      "たたく、打ち負かす beat＞beat(en) たたく",
      "を当惑させる、を混同する"
    ],
    "answer": 1,
    "example": "Given your accomplishments, you will soon get a promotion.",
    "translation": "その成果を考慮すると，君はすぐに昇進するだろう。"
  },
  {
    "rank": 1198,
    "word": "salary",
    "meaning": "月々の給料",
    "choices": [
      "を指定するas、for",
      "を超える",
      "月々の給料",
      "広告する，宣伝する"
    ],
    "answer": 2,
    "example": "You will receive an increase in your salary after your first year.",
    "translation": "１年目を終えると，あなたの給料は上がるでしょう。"
  },
  {
    "rank": 1199,
    "word": "wallet",
    "meaning": "札入れ、財布",
    "choices": [
      "札入れ、財布",
      "を隠す",
      "宗教的）儀式、日常の習慣",
      "質・量が十分な、適切な"
    ],
    "answer": 0,
    "example": "My girlfriend bought me a new leather wallet.",
    "translation": "ガールフレンドが私に新しい革の財布を買ってくれた。"
  },
  {
    "rank": 1200,
    "word": "objective",
    "meaning": "客観的な 目標",
    "choices": [
      "を思いつく、だと思う 想像するof",
      "客観的な 目標",
      "を教育する >-educated連結要素…な教育を受けた",
      "ひと続きの階段、階段の一段"
    ],
    "answer": 1,
    "example": "Our team's main objective is to reach the final of the competition.",
    "translation": "私たちのチームの一番の目標は大会の決勝戦に進出することだ。"
  },
  {
    "rank": 1201,
    "word": "motivation",
    "meaning": "動機づけ、やる気",
    "choices": [
      "動機づけ、やる気",
      "を吸収する、を夢中にさせる",
      "を見落とす、を大目に見る",
      "を魅了する"
    ],
    "answer": 0,
    "example": "Some students lack the motivation to learn a second language.",
    "translation": "第二言語を学ぶ意欲がない学生もいる。"
  },
  {
    "rank": 1202,
    "word": "incentive",
    "meaning": "動機、励み",
    "choices": [
      "を修正する、を改訂する",
      "動機、励み",
      "丸太 記録する",
      "子孫"
    ],
    "answer": 1,
    "example": "You have a huge incentive to study hard.",
    "translation": "あなたには一生懸命勉強する大きな動機がある。"
  },
  {
    "rank": 1203,
    "word": "inspire",
    "meaning": "を鼓舞する、感情を喚起する",
    "choices": [
      "専門家集団、パネル",
      "を鼓舞する、感情を喚起する",
      "生じる、起因するfrom arose＞arisen",
      "美人、美しさ"
    ],
    "answer": 1,
    "example": "Her victory at the championship really inspired me to try harder.",
    "translation": "彼女のその選手権での優勝は，私をさらに努力するよう奮い立たせた。"
  },
  {
    "rank": 1204,
    "word": "vote",
    "meaning": "投票（する",
    "choices": [
      "投票（する",
      "返事をするto 返事",
      "誇張する",
      "を転換するinto"
    ],
    "answer": 0,
    "example": "People aged 18 and over can now vote in Japan.",
    "translation": "日本では現在は18歳以上の人々が投票できる。"
  },
  {
    "rank": 1205,
    "word": "elect",
    "meaning": "投票で）選ぶ",
    "choices": [
      "たたく、打ち負かす beat＞beat(en) たたく",
      "集まり、会議",
      "急な、速い",
      "投票で）選ぶ"
    ],
    "answer": 3,
    "example": "He was elected chair of the university.",
    "translation": "彼は大学の理事長に選ばれた。"
  },
  {
    "rank": 1206,
    "word": "surgeon",
    "meaning": "外科医",
    "choices": [
      "内密に，ひそかに",
      "を変える、を交換する スイッチ",
      "外科医",
      "ぜいたく（品"
    ],
    "answer": 2,
    "example": "The surgeon completed the operation in less than 2 hours.",
    "translation": "その外科医は2時間未満でその手術を終えた。"
  },
  {
    "rank": 1207,
    "word": "former",
    "meaning": "前の the２つのうちの前者",
    "choices": [
      "前の the２つのうちの前者",
      "をまねる",
      "無頓着な、関係なくof",
      "候補（者、志願者"
    ],
    "answer": 0,
    "example": "My former teacher is now working in China.",
    "translation": "私の以前の先生は今中国で働いている。"
  },
  {
    "rank": 1208,
    "word": "latter",
    "meaning": "後者の、後半の the２つのうちの後者",
    "choices": [
      "をまき散らす 分散する 散布",
      "危機 ［複］crises",
      "手荷物 （≒baggage",
      "後者の、後半の the２つのうちの後者"
    ],
    "answer": 3,
    "example": "The latter half of the 18th century saw great changes in industry.",
    "translation": "18世紀後半には産業に大きな変化が起こった。"
  },
  {
    "rank": 1209,
    "word": "tolerate",
    "meaning": "を許す，を大目に見る、に耐える",
    "choices": [
      "を許す，を大目に見る、に耐える",
      "集まり、会議",
      "生じる、起因するfrom arose＞arisen",
      "経済的な、倹約する"
    ],
    "answer": 0,
    "example": "I will not tolerate this bad behavior.",
    "translation": "私はこの悪い振る舞いを許容しない。"
  },
  {
    "rank": 1210,
    "word": "endure",
    "meaning": "に耐える",
    "choices": [
      "予定の）目的地",
      "に耐える",
      "を浸す、を吸収するup 浸る",
      "２カ国語を話す（人"
    ],
    "answer": 1,
    "example": "I endured the long meeting without complaining.",
    "translation": "私は文句を言うことなく，その長い会議に耐えた。"
  },
  {
    "rank": 1211,
    "word": "temper",
    "meaning": "気性、短気",
    "choices": [
      "さらに（≒ in addition",
      "割引 を割引する、話などを軽視〔無視〕する",
      "気性、短気",
      "支援、救援 を援助する"
    ],
    "answer": 2,
    "example": "She lost her temper and started to shout at me.",
    "translation": "彼女はカッとなって私に怒鳴り始めた。"
  },
  {
    "rank": 1212,
    "word": "primarily",
    "meaning": "主として、第一に",
    "choices": [
      "通貨、普及",
      "主として、第一に",
      "を更新する 最新情報、アップデート",
      "まもなく、少し（前"
    ],
    "answer": 1,
    "example": "The target group for the fashion is primarily high school students.",
    "translation": "このファッションのターゲット層は主に高校生である。"
  },
  {
    "rank": 1213,
    "word": "refuse",
    "meaning": "するのを断るto do、を断る ゴミ",
    "choices": [
      "明るい、頭のよい",
      "能力、学部",
      "するのを断るto do、を断る ゴミ",
      "大いに、非常に"
    ],
    "answer": 2,
    "example": "She refused to apologize as she had done nothing wrong.",
    "translation": "彼女は何も悪いことはしていないので謝ることを拒否した。"
  },
  {
    "rank": 1214,
    "word": "deny",
    "meaning": "を否定する",
    "choices": [
      "宗教的）儀式、日常の習慣",
      "原理、原則",
      "錠剤、ピル",
      "を否定する"
    ],
    "answer": 3,
    "example": "The boy denied that he had taken the money.",
    "translation": "その少年はその金を取ったことを否定した。"
  },
  {
    "rank": 1215,
    "word": "reject",
    "meaning": "を拒絶する",
    "choices": [
      "を拒絶する",
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "負傷",
      "物を利用〔活用〕する"
    ],
    "answer": 0,
    "example": "They rejected our offer to buy their house.",
    "translation": "彼らは，彼らの家を買うという我々の申し出を拒否した。"
  },
  {
    "rank": 1216,
    "word": "shorten",
    "meaning": "を短くする",
    "choices": [
      "まもなく、少し（前",
      "を短くする",
      "感情・思考などを伝える、を運ぶ",
      "するつもりだto do"
    ],
    "answer": 1,
    "example": "Lack of sleep can shorten your life.",
    "translation": "睡眠不足は寿命を縮める可能性がある。"
  },
  {
    "rank": 1217,
    "word": "scary",
    "meaning": "恐ろしい",
    "choices": [
      "恐ろしい",
      "を取り入れるinto",
      "写真 写真を撮る を写真に撮る",
      "こする"
    ],
    "answer": 0,
    "example": "That dog looks really scary.",
    "translation": "あの犬は本当に怖そうに見える。"
  },
  {
    "rank": 1218,
    "word": "submit",
    "meaning": "を提出する、を服従させる 服従する",
    "choices": [
      "宮殿",
      "協力",
      "物を利用〔活用〕する",
      "を提出する、を服従させる 服従する"
    ],
    "answer": 3,
    "example": "Please submit your report by Friday.",
    "translation": "金曜日までにレポートを提出してください。"
  },
  {
    "rank": 1219,
    "word": "conform",
    "meaning": "慣習などに従う、規則などに適合するto",
    "choices": [
      "美人、美しさ",
      "割引〔引換〕券，クーポン",
      "慣習などに従う、規則などに適合するto",
      "に反対する >opposed 反対する"
    ],
    "answer": 2,
    "example": "There is a lot of pressure to conform to social roles.",
    "translation": "社会的役割に従わなければならないという大きなプレッシャーがある。"
  },
  {
    "rank": 1220,
    "word": "annual",
    "meaning": "年1回の、1年間の",
    "choices": [
      "正当性などを主張する",
      "ハリケーン",
      "年1回の、1年間の",
      "だと思うthat、を疑う 容疑者"
    ],
    "answer": 2,
    "example": "I just had my annual physical checkup.",
    "translation": "年に1度の健康診断を受けたばかりだ。"
  },
  {
    "rank": 1221,
    "word": "millennium",
    "meaning": "千年 ［複］millennia",
    "choices": [
      "過失などを認める",
      "整然とした 整頓する",
      "千年 ［複］millennia",
      "最大限（の"
    ],
    "answer": 2,
    "example": "This city has over a millennium of history.",
    "translation": "この都市は1,000年以上の歴史をもっている。"
  },
  {
    "rank": 1222,
    "word": "session",
    "meaning": "集まり、会議",
    "choices": [
      "ものすごい、素晴らしい",
      "集まり、会議",
      "開拓者、先駆者",
      "を喜ばせる 大喜び"
    ],
    "answer": 1,
    "example": "The session lasted ten hours.",
    "translation": "その集会は10時間続いた。"
  },
  {
    "rank": 1223,
    "word": "conference",
    "meaning": "会議、協議",
    "choices": [
      "会議、協議",
      "花嫁、新婦",
      "あとで",
      "風景（画、全般的状況"
    ],
    "answer": 0,
    "example": "I am attending a conference on studying abroad this Saturday.",
    "translation": "私は今週土曜日に海外留学に関する会議に出席する。"
  },
  {
    "rank": 1224,
    "word": "worsen",
    "meaning": "悪化する",
    "choices": [
      "悪化する",
      "広告advertisementの短縮形",
      "板、委員会",
      "批判的なof、重大な"
    ],
    "answer": 0,
    "example": "The weather is worsening, so we cannot go to the park today.",
    "translation": "天気が悪くなってきているので，今日は公園に行けません。"
  },
  {
    "rank": 1225,
    "word": "fade",
    "meaning": "色などがあせる、衰える",
    "choices": [
      "を教育する >-educated連結要素…な教育を受けた",
      "色などがあせる、衰える",
      "を思いつく、だと思う 想像するof",
      "を治す 傷などが治る"
    ],
    "answer": 1,
    "example": "The photograph has faded, but you should be able to recognize me.",
    "translation": "写真が色あせてしまったが，私を認識できるはずだ。"
  },
  {
    "rank": 1226,
    "word": "decay",
    "meaning": "腐敗する、老朽化する 腐敗",
    "choices": [
      "末期の 発着場、終着〔始発〕地",
      "腐敗する、老朽化する 腐敗",
      "単複両扱いtheマスメディア >medium情報伝達手段 [複] media",
      "重要でない、少数の（⇔major"
    ],
    "answer": 1,
    "example": "Vacuum packing can prevent food from decaying.",
    "translation": "真空包装は食品が腐るのを防ぐことができる。"
  },
  {
    "rank": 1227,
    "word": "advise",
    "meaning": "に忠告〔助言〕する",
    "choices": [
      "を除去する、人から奪う 細長い一片",
      "に忠告〔助言〕する",
      "する気があるto do、いとわない",
      "を思いつく、だと思う 想像するof"
    ],
    "answer": 1,
    "example": "My parents advised me to spend the summer relaxing.",
    "translation": "両親は私に夏をのんびり過ごすよう勧めた。"
  },
  {
    "rank": 1228,
    "word": "intake",
    "meaning": "摂取（量、燃料などの取り入れ",
    "choices": [
      "それにもかかわらず",
      "摂取（量、燃料などの取り入れ",
      "通例the地方、田舎，田園地方",
      "を送る、情報などを伝える"
    ],
    "answer": 1,
    "example": "A person's recommended daily intake of water is said to be 3.5 liters.",
    "translation": "人の1日の推奨水分摂取量は3.5リットルと言われている。"
  },
  {
    "rank": 1229,
    "word": "harm",
    "meaning": "害，損害 を害する",
    "choices": [
      "害，損害 を害する",
      "をまねる",
      "過失などを認める",
      "スキャンダル，醜聞"
    ],
    "answer": 0,
    "example": "The chemicals farmers use to grow crops can seriously harm the environment.",
    "translation": "農家が農作物を栽培するために使用する化学薬品は，環境に深刻な害を及ぼす可能性がある。"
  },
  {
    "rank": 1230,
    "word": "altitude",
    "meaning": "高度，標高",
    "choices": [
      "交渉する を交渉して取り決める",
      "失業、失業者数",
      "高度，標高",
      "に相談する、辞書などを調べる"
    ],
    "answer": 2,
    "example": "As you reach higher altitudes, it becomes more difficult to breathe.",
    "translation": "標高が高くなるにつれて呼吸が難しくなる。"
  },
  {
    "rank": 1231,
    "word": "overlook",
    "meaning": "を見落とす、を大目に見る",
    "choices": [
      "情熱",
      "横切る 十字（路、混合物",
      "を見落とす、を大目に見る",
      "代理（店、政府などの機関"
    ],
    "answer": 2,
    "example": "The teacher overlooked a few simple mistakes.",
    "translation": "その先生はいくつかの単純なミスを見落とした。"
  },
  {
    "rank": 1232,
    "word": "register",
    "meaning": "を記録する、を登録する を登録する 登録簿",
    "choices": [
      "を記録する、を登録する を登録する 登録簿",
      "違法の",
      "政治・歴史上重要な時代",
      "気分、雰囲気"
    ],
    "answer": 0,
    "example": "You need to register for the class at the start of the term.",
    "translation": "学期の初めに授業に登録する必要がある。"
  },
  {
    "rank": 1233,
    "word": "log",
    "meaning": "丸太 記録する",
    "choices": [
      "小川、流れ",
      "丸太 記録する",
      "予定の）目的地",
      "従来の、型にはまった"
    ],
    "answer": 1,
    "example": "There is a small log house on the hill.",
    "translation": "丘の上に小さな丸太小屋がある。"
  },
  {
    "rank": 1234,
    "word": "intact",
    "meaning": "無傷の、手つかずで",
    "choices": [
      "無傷の、手つかずで",
      "を魅了する",
      "不利益、不利（な点",
      "に反対する >opposed 反対する"
    ],
    "answer": 0,
    "example": "After the war, few buildings in the city remained intact.",
    "translation": "戦後，その都市で無傷で残った建物はほとんどなかった。"
  },
  {
    "rank": 1235,
    "word": "entry",
    "meaning": "入場、参加（申し込み",
    "choices": [
      "入場、参加（申し込み",
      "に反対する >opposed 反対する",
      "洗練された、精巧な",
      "程度、範囲"
    ],
    "answer": 0,
    "example": "The company is considering entry into the Asian market.",
    "translation": "その会社はアジア市場への参入を検討している。"
  },
  {
    "rank": 1236,
    "word": "chest",
    "meaning": "胸、箱",
    "choices": [
      "胸、箱",
      "容易さ、安楽さ を和らげる",
      "空想、幻想",
      "を隠す"
    ],
    "answer": 0,
    "example": "I had to have a chest x-ray before I could start work.",
    "translation": "仕事を始められるようになる前に胸部X線検査を受けなければならなかった。"
  },
  {
    "rank": 1237,
    "word": "meaningful",
    "meaning": "意義のある",
    "choices": [
      "年1回の、1年間の",
      "内密に，ひそかに",
      "を構成する、を作曲する",
      "意義のある"
    ],
    "answer": 3,
    "example": "This job is so meaningful to me.",
    "translation": "私にとってこの仕事は非常に意義がある。"
  },
  {
    "rank": 1238,
    "word": "diabetes",
    "meaning": "糖尿病",
    "choices": [
      "甲高い声で叫ぶ 悲鳴",
      "糖尿病",
      "を更新する 最新情報、アップデート",
      "を批判する、を批評する"
    ],
    "answer": 1,
    "example": "Diabetes is often caused by an unhealthy diet and a lack of exercise.",
    "translation": "糖尿病は多くの場合，不健康な食事と運動不足によって引き起こされる。"
  },
  {
    "rank": 1239,
    "word": "mold",
    "meaning": "型 を形成する",
    "choices": [
      "型 を形成する",
      "程度、範囲",
      "支配する",
      "人に割り当てる、人を任命する"
    ],
    "answer": 0,
    "example": "She poured the jelly into heart-shaped molds.",
    "translation": "彼女はハートの形をした型にゼリーを流し込んだ。"
  },
  {
    "rank": 1240,
    "word": "bend",
    "meaning": "を曲げる 曲がる、かがむ bent＞bent",
    "choices": [
      "を制限する",
      "連邦の",
      "交渉する を交渉して取り決める",
      "を曲げる 曲がる、かがむ bent＞bent"
    ],
    "answer": 3,
    "example": "She bent over the desk and looked at the screen.",
    "translation": "彼女は机に前かがみになり画面を見た。"
  },
  {
    "rank": 1241,
    "word": "twist",
    "meaning": "をひねる、を曲げる ねじれ",
    "choices": [
      "をひねる、を曲げる ねじれ",
      "領土、知識・活動の領域",
      "花嫁、新婦",
      "を置く、を横たえる"
    ],
    "answer": 0,
    "example": "When I was running, I twisted my ankle and it really hurts.",
    "translation": "走っていたら足首をひねってしまって，本当に痛いんです。"
  },
  {
    "rank": 1242,
    "word": "carve",
    "meaning": "彫る",
    "choices": [
      "専門家集団、パネル",
      "板、委員会",
      "彫る",
      "札入れ、財布"
    ],
    "answer": 2,
    "example": "Two students carved their names into their desks.",
    "translation": "２人の生徒が机に自分の名前を彫った。"
  },
  {
    "rank": 1243,
    "word": "maximum",
    "meaning": "最大限（の",
    "choices": [
      "呼吸する",
      "公務員、職員",
      "人から奪うof",
      "最大限（の"
    ],
    "answer": 3,
    "example": "The maximum number of students for this course is 25.",
    "translation": "このコースにおける学生の最大人数は25名だ。"
  },
  {
    "rank": 1244,
    "word": "importantly",
    "meaning": "重要なことには、重大に",
    "choices": [
      "候補（者、志願者",
      "を人などに知らせるof",
      "汚れ、泥",
      "重要なことには、重大に"
    ],
    "answer": 3,
    "example": "Most importantly, you must have the motivation to succeed.",
    "translation": "最も重要なこととして，成功するためのモチベーションを持たなければならない。"
  },
  {
    "rank": 1245,
    "word": "clinic",
    "meaning": "診療所",
    "choices": [
      "を置く、を横たえる",
      "才能などを育む、を養育する 里親の",
      "診療所",
      "革新"
    ],
    "answer": 2,
    "example": "The clinic was so crowded that I had to wait for hours.",
    "translation": "診療所が非常に混んでいたため，何時間も待たなければならなかった。"
  },
  {
    "rank": 1246,
    "word": "scan",
    "meaning": "細かく調べる、ざっと見る",
    "choices": [
      "人工知能（artificial intelligenceの略",
      "を）一掃（する、を）掃除 swept＞swept",
      "空想的な、恋愛の",
      "細かく調べる、ざっと見る"
    ],
    "answer": 3,
    "example": "Scan this code to access the Internet site.",
    "translation": "インターネットサイトにアクセスするためにこのコードをスキャンしてください。"
  },
  {
    "rank": 1247,
    "word": "analysis",
    "meaning": "分析 ［複］analyses",
    "choices": [
      "the中心、核心",
      "を逮捕する 逮捕",
      "論争を呼ぶ、論争の",
      "分析 ［複］analyses"
    ],
    "answer": 3,
    "example": "Something is wrong with our analysis.",
    "translation": "私たちの分析には何か間違いがある。"
  },
  {
    "rank": 1248,
    "word": "depart",
    "meaning": "出発する から出発する",
    "choices": [
      "彫る",
      "内部の、精神的な，内面の",
      "天才、才能",
      "出発する から出発する"
    ],
    "answer": 3,
    "example": "Your train departs at 11 o'clock.",
    "translation": "君が乗る列車は11時に出発する。"
  },
  {
    "rank": 1249,
    "word": "expedition",
    "meaning": "遠征、探検隊",
    "choices": [
      "遠征、探検隊",
      "端、ふち",
      "しそうにない、ありそうにない （⇔likely",
      "高度，標高"
    ],
    "answer": 0,
    "example": "The researchers set off on the expedition to the Antarctic a month ago.",
    "translation": "その研究者たちは１カ月前に南極の探検に出発した。"
  },
  {
    "rank": 1250,
    "word": "voyage",
    "meaning": "航海、船旅",
    "choices": [
      "航海、船旅",
      "をふく、を消し去る",
      "を更新する 最新情報、アップデート",
      "に取り組む タックル"
    ],
    "answer": 0,
    "example": "We decided to go on a long sea voyage as a special holiday.",
    "translation": "私たちは特別休暇として長い船旅に出ることにした。"
  },
  {
    "rank": 1251,
    "word": "palace",
    "meaning": "宮殿",
    "choices": [
      "観点、見通し",
      "花嫁、新婦",
      "宮殿",
      "板、委員会"
    ],
    "answer": 2,
    "example": "The tourists took many photos of Buckingham Palace.",
    "translation": "その観光客たちはバッキンガム宮殿の写真をたくさん撮った。"
  },
  {
    "rank": 1252,
    "word": "primitive",
    "meaning": "原始的な、原始の",
    "choices": [
      "残業 時間外の〔で",
      "従来の、型にはまった",
      "千年 ［複］millennia",
      "原始的な、原始の"
    ],
    "answer": 3,
    "example": "The museum now features life in primitive societies.",
    "translation": "その博物館では現在，原始社会の生活をテーマとして展示を行っている。"
  },
  {
    "rank": 1253,
    "word": "archaeologist",
    "meaning": "考古学者",
    "choices": [
      "方法、行儀",
      "を蘇生させる、を復活させる 生き返る",
      "考古学者",
      "重要なことには、重大に"
    ],
    "answer": 2,
    "example": "Archaeologists have recently discovered new rooms in the Pyramid of Giza.",
    "translation": "考古学者は最近，ギザのピラミッドで新しい部屋を発見した。"
  },
  {
    "rank": 1254,
    "word": "leather",
    "meaning": "革、革製品 革製の",
    "choices": [
      "名声、評判",
      "を強調する 事件・催し物などのハイライト",
      "を浸す、を吸収するup 浸る",
      "革、革製品 革製の"
    ],
    "answer": 3,
    "example": "He looked great in his new leather jacket.",
    "translation": "彼は新しい革のジャケットがよく似合っていた。"
  },
  {
    "rank": 1255,
    "word": "fur",
    "meaning": "毛、毛皮",
    "choices": [
      "毛、毛皮",
      "回転する、頭が混乱する を回転させる",
      "出発する から出発する",
      "相当するto、一致するwith"
    ],
    "answer": 0,
    "example": "The woman in the fur coat over there is my mother.",
    "translation": "あそこにいる毛皮のコートの女性は私の母です。"
  },
  {
    "rank": 1256,
    "word": "instrument",
    "meaning": "器具、楽器",
    "choices": [
      "器具、楽器",
      "精神の、霊的な",
      "手段、財力",
      "分析 ［複］analyses"
    ],
    "answer": 0,
    "example": "Can you play any musical instruments?",
    "translation": "何か楽器を弾けますか。"
  },
  {
    "rank": 1257,
    "word": "mud",
    "meaning": "泥",
    "choices": [
      "泥",
      "広告advertisementの短縮形",
      "ある手段に訴えるto 行楽地",
      "失業、失業者数"
    ],
    "answer": 0,
    "example": "Take your shoes off as they have mud on them.",
    "translation": "泥がついているから靴を脱ぎなさい。"
  },
  {
    "rank": 1258,
    "word": "dirt",
    "meaning": "汚れ、泥",
    "choices": [
      "情熱",
      "を制限する",
      "汚れ、泥",
      "内部の、精神的な，内面の"
    ],
    "answer": 2,
    "example": "He removed the dirt from the shoes with a brush.",
    "translation": "彼はブラシで靴の汚れを取り除いた。"
  },
  {
    "rank": 1259,
    "word": "clay",
    "meaning": "粘土",
    "choices": [
      "粘土",
      "罰（金",
      "を暗示する、を示す",
      "広告advertisementの短縮形"
    ],
    "answer": 0,
    "example": "In class we made our own mugs using clay.",
    "translation": "私たちは，授業で粘土を使って自分のマグカップを作った。"
  },
  {
    "rank": 1260,
    "word": "stream",
    "meaning": "小川、流れ",
    "choices": [
      "結果などを帰するto 特質",
      "を監視する モニター",
      "小川、流れ",
      "を脅迫する、をおびやかす"
    ],
    "answer": 2,
    "example": "There was a steady stream of people headed for the concert hall.",
    "translation": "そのコンサートホールに向かって絶え間ない人の流れがあった。"
  },
  {
    "rank": 1261,
    "word": "weave",
    "meaning": "を織る、計画などを作り上げる",
    "choices": [
      "を織る、計画などを作り上げる",
      "喜劇",
      "明るい、頭のよい",
      "あとで"
    ],
    "answer": 0,
    "example": "I watched a demonstration of traditional silk weaving.",
    "translation": "伝統的な絹織りの実演を見た。"
  },
  {
    "rank": 1262,
    "word": "dye",
    "meaning": "を染める 染料",
    "choices": [
      "を染める 染料",
      "を輸出する 輸出（品",
      "を強調する 事件・催し物などのハイライト",
      "を寄付する、臓器などを提供する"
    ],
    "answer": 0,
    "example": "He decided to dye his hair brown when he started college.",
    "translation": "彼は大学に通い始めた時，髪を茶色に染めることを決めた。"
  },
  {
    "rank": 1263,
    "word": "currency",
    "meaning": "通貨、普及",
    "choices": [
      "を取り付ける、を添付する",
      "を思い出す、を呼び戻す",
      "に反対する >opposed 反対する",
      "通貨、普及"
    ],
    "answer": 3,
    "example": "I need to change my money into the local currency.",
    "translation": "私は自分のお金を現地通貨に両替する必要がある。"
  },
  {
    "rank": 1264,
    "word": "contemporary",
    "meaning": "現代の、同時代の 同時代の人",
    "choices": [
      "現代の、同時代の 同時代の人",
      "小川、流れ",
      "を寄付する、臓器などを提供する",
      "這う、のろのろ進む"
    ],
    "answer": 0,
    "example": "I am not that fond of contemporary music.",
    "translation": "私は現代音楽がそれほど好きではない。"
  },
  {
    "rank": 1265,
    "word": "escape",
    "meaning": "逃げる を免れる 逃亡",
    "choices": [
      "性格・習慣などの特色",
      "逃げる を免れる 逃亡",
      "生じる、起因するfrom arose＞arisen",
      "才能などを育む、を養育する 里親の"
    ],
    "answer": 1,
    "example": "I wanted to escape from the city for a few days.",
    "translation": "私は数日間都会から離れたかった。"
  },
  {
    "rank": 1266,
    "word": "refugee",
    "meaning": "難民",
    "choices": [
      "広範囲に及ぶ、幅・面積の広い",
      "美人、美しさ",
      "難民",
      "熱中、熱意"
    ],
    "answer": 2,
    "example": "A boat carrying 50 refugees sank and only a few survived.",
    "translation": "50人の難民を乗せたボートが沈没し，数人だけが生き残った。"
  },
  {
    "rank": 1267,
    "word": "inspect",
    "meaning": "を検査する",
    "choices": [
      "を検査する",
      "避難（所、住まい を保護する",
      "物や時間の長さ",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の"
    ],
    "answer": 0,
    "example": "We carefully inspect all our goods before we ship them to our customers.",
    "translation": "私たちは商品を顧客に発送する前に，すべての商品を注意深く検査する。"
  },
  {
    "rank": 1268,
    "word": "cycle",
    "meaning": "周期、循環 循環する",
    "choices": [
      "周期、循環 循環する",
      "を訴える、を非難する",
      "大いに、非常に",
      "を構成する、を作曲する"
    ],
    "answer": 0,
    "example": "We studied the water cycle in class today.",
    "translation": "今日の授業で水の循環について勉強した。"
  },
  {
    "rank": 1269,
    "word": "circle",
    "meaning": "円",
    "choices": [
      "自動化する",
      "円",
      "高価な、奇抜な を想像する 空想",
      "自動車"
    ],
    "answer": 1,
    "example": "The children all stood in a circle.",
    "translation": "子供たちはみんな輪になって立った。"
  },
  {
    "rank": 1270,
    "word": "circulation",
    "meaning": "循環、流通",
    "choices": [
      "魅力的な",
      "領土、知識・活動の領域",
      "伝統、慣習",
      "循環、流通"
    ],
    "answer": 3,
    "example": "Poor blood circulation can cause many diseases.",
    "translation": "血液の循環が悪いと多くの病気を引き起こす可能性がある。"
  },
  {
    "rank": 1271,
    "word": "pile",
    "meaning": "積み重ね 積み重ねる〔なる",
    "choices": [
      "積み重ね 積み重ねる〔なる",
      "他国からの移住",
      "末期の 発着場、終着〔始発〕地",
      "利用できる，手が届く、行ける"
    ],
    "answer": 0,
    "example": "I finally washed the huge pile of dirty clothes in my room.",
    "translation": "私は自分の部屋にあった大量の汚れた服の山をようやく洗濯した。"
  },
  {
    "rank": 1272,
    "word": "fairly",
    "meaning": "かなり、公正に",
    "choices": [
      "をくつろがせる くつろぐ >relaxingほっとする",
      "人工知能（artificial intelligenceの略",
      "かなり、公正に",
      "必死の、絶望的な"
    ],
    "answer": 2,
    "example": "It is fairly common for trains to be late in the UK.",
    "translation": "イギリスでは電車が遅れるのはかなり一般的なことだ。"
  },
  {
    "rank": 1273,
    "word": "resolve",
    "meaning": "解決する、する決心するto do",
    "choices": [
      "罪を犯す、真剣にに取り組む",
      "解決する、する決心するto do",
      "を当惑させる、を混同する",
      "生態系"
    ],
    "answer": 1,
    "example": "The couple couldn't resolve their differences and decided to break up.",
    "translation": "そのカップルは相違点を解決できず，別れることにした。"
  },
  {
    "rank": 1274,
    "word": "steadily",
    "meaning": "着実に、絶えず",
    "choices": [
      "容易さ、安楽さ を和らげる",
      "着実に、絶えず",
      "堅い、厳格な",
      "熱心な、熱望してfor（≒anxious"
    ],
    "answer": 1,
    "example": "It rained steadily all day.",
    "translation": "一日中絶え間なく雨が降った。"
  },
  {
    "rank": 1275,
    "word": "length",
    "meaning": "物や時間の長さ",
    "choices": [
      "主に，たいていは",
      "物や時間の長さ",
      "領土、知識・活動の領域",
      "繁栄"
    ],
    "answer": 1,
    "example": "Keep the length of your presentation to no more than 30 minutes.",
    "translation": "発表の長さは30分までにしてください。"
  },
  {
    "rank": 1276,
    "word": "sail",
    "meaning": "航行する 帆、航海",
    "choices": [
      "細菌、病原菌",
      "を挽く",
      "航行する 帆、航海",
      "受け継ぐ、相続する"
    ],
    "answer": 2,
    "example": "The ship sails for the United States.",
    "translation": "その船はアメリカ合衆国に向けて航行する。"
  },
  {
    "rank": 1277,
    "word": "navigate",
    "meaning": "航行する、うまく切り抜ける",
    "choices": [
      "器具、楽器",
      "子孫",
      "航行する、うまく切り抜ける",
      "ハリケーン"
    ],
    "answer": 2,
    "example": "In the past, sailors navigated by the stars.",
    "translation": "昔は船乗りは星を見て航行していた。"
  },
  {
    "rank": 1278,
    "word": "journey",
    "meaning": "旅行、行程（に要する時間",
    "choices": [
      "を検査する",
      "円",
      "事業などを開始する、ロケットなどを打ち上げる 開始",
      "旅行、行程（に要する時間"
    ],
    "answer": 3,
    "example": "My journey to college takes about 45 minutes.",
    "translation": "大学までの通学には約45分かかる。"
  },
  {
    "rank": 1279,
    "word": "commute",
    "meaning": "通勤〔通学〕する",
    "choices": [
      "政策などを実行する しばしば［複］道具、手段",
      "通勤〔通学〕する",
      "美術館、ゴルフなどの観客",
      "投票で）選ぶ"
    ],
    "answer": 1,
    "example": "I have to commute to the office every day.",
    "translation": "私は毎日オフィスに通勤しなければならない。"
  },
  {
    "rank": 1280,
    "word": "luggage",
    "meaning": "手荷物 （≒baggage",
    "choices": [
      "信じられない、素晴らしい",
      "帝国",
      "手荷物 （≒baggage",
      "矛盾、逆説"
    ],
    "answer": 2,
    "example": "I lost my luggage on the flight.",
    "translation": "飛行機で荷物を紛失した。"
  },
  {
    "rank": 1281,
    "word": "arise",
    "meaning": "生じる、起因するfrom arose＞arisen",
    "choices": [
      "生じる、起因するfrom arose＞arisen",
      "相手，敵、反対者",
      "分子",
      "即座の、目下の"
    ],
    "answer": 0,
    "example": "Various health risks arise from an unhealthy diet.",
    "translation": "さまざまな健康リスクは不健康な食事に起因する。"
  },
  {
    "rank": 1282,
    "word": "migration",
    "meaning": "移住、移動",
    "choices": [
      "空想、幻想",
      "高度，標高",
      "移住、移動",
      "容易さ、安楽さ を和らげる"
    ],
    "answer": 2,
    "example": "There has been a large migration of people to the city.",
    "translation": "都市への人の大移動があった。"
  },
  {
    "rank": 1283,
    "word": "immigration",
    "meaning": "他国からの移住",
    "choices": [
      "最大限（の",
      "を賞賛する、に感心する",
      "他国からの移住",
      "子孫"
    ],
    "answer": 2,
    "example": "One way to solve the shortage of workers is to allow immigration.",
    "translation": "労働者不足を解決する一つの方法は他国からの移住を受け入れることだ。"
  },
  {
    "rank": 1284,
    "word": "inhabit",
    "meaning": "に住む",
    "choices": [
      "に住む",
      "反対の the逆",
      "貴重な、高価な ［複］貴重品",
      "前へ、外へ"
    ],
    "answer": 0,
    "example": "Humans inhabit nearly every corner of the earth.",
    "translation": "人間は地球のほぼ全域をすみかとしている。"
  },
  {
    "rank": 1285,
    "word": "habitat",
    "meaning": "動物の生息地",
    "choices": [
      "思いがけない",
      "喜劇",
      "質・量が十分な、適切な",
      "動物の生息地"
    ],
    "answer": 3,
    "example": "The jungle is the natural habitat for thousands of different animals.",
    "translation": "ジャングルは何千種類もの動物にとって自然の生息地である。"
  },
  {
    "rank": 1286,
    "word": "duty",
    "meaning": "任務、義務",
    "choices": [
      "計画、陰謀",
      "を治す 傷などが治る",
      "見ること、景色",
      "任務、義務"
    ],
    "answer": 3,
    "example": "One of the duties of my job is to clean the tables.",
    "translation": "私の職務の１つはテーブルをきれいにすることだ。"
  },
  {
    "rank": 1287,
    "word": "compel",
    "meaning": "Ａに…する",
    "choices": [
      "最近、新たに",
      "近所，地域",
      "貴重な、高価な ［複］貴重品",
      "Ａに…する"
    ],
    "answer": 3,
    "example": "The scandal compelled him to resign.",
    "translation": "そのスキャンダルにより，彼は辞任することを余儀なくされた。"
  },
  {
    "rank": 1288,
    "word": "steam",
    "meaning": "蒸気",
    "choices": [
      "落ち着く〔かせる、定住する を解決する",
      "蒸気",
      "才能などを育む、を養育する 里親の",
      "を喜ばせる 大喜び"
    ],
    "answer": 1,
    "example": "The coffee was so hot that steam was rising from it.",
    "translation": "コーヒーはとても熱かったので，湯気が立ち上っていた。"
  },
  {
    "rank": 1289,
    "word": "bubble",
    "meaning": "泡",
    "choices": [
      "泡",
      "を見落とす、を大目に見る",
      "風景（画、全般的状況",
      "信頼できる"
    ],
    "answer": 0,
    "example": "Force out any air bubbles when applying the film to the screen.",
    "translation": "画面にフィルムを貼る際には気泡を外に押し出してください。"
  },
  {
    "rank": 1290,
    "word": "breathe",
    "meaning": "呼吸する",
    "choices": [
      "移住、移動",
      "動機、励み",
      "呼吸する",
      "計画、陰謀"
    ],
    "answer": 2,
    "example": "I like going to the mountains and breathing the fresh air.",
    "translation": "私は山に行って新鮮な空気を吸うのが好きだ。"
  },
  {
    "rank": 1291,
    "word": "cross",
    "meaning": "横切る 十字（路、混合物",
    "choices": [
      "天才、才能",
      "横切る 十字（路、混合物",
      "the大気、雰囲気",
      "する時はいつでも、常に"
    ],
    "answer": 1,
    "example": "I crossed the street to get to the bank on the other side.",
    "translation": "私は向こう側の銀行に行くために通りを横切った。"
  },
  {
    "rank": 1292,
    "word": "destination",
    "meaning": "予定の）目的地",
    "choices": [
      "予定の）目的地",
      "先（端、秘訣",
      "をまき散らす 分散する 散布",
      "を取り付ける、を添付する"
    ],
    "answer": 0,
    "example": "We will reach our final destination at 3 o'clock.",
    "translation": "私たちは最終目的地に3時に着く。"
  },
  {
    "rank": 1293,
    "word": "lay",
    "meaning": "を置く、を横たえる",
    "choices": [
      "を短くする",
      "手段、財力",
      "状況などが厳しい、不快な",
      "を置く、を横たえる"
    ],
    "answer": 3,
    "example": "His theory laid the foundation of modern computer science.",
    "translation": "彼の理論が現代のコンピューター科学の基礎を築いた。"
  },
  {
    "rank": 1294,
    "word": "layer",
    "meaning": "層",
    "choices": [
      "面白さ、娯楽",
      "宮殿",
      "同僚、同等の人 見にくいので凝視するat",
      "層"
    ],
    "answer": 3,
    "example": "He put a layer of sugar on top of the cake.",
    "translation": "彼はそのケーキの上に砂糖の層を加えた。"
  },
  {
    "rank": 1295,
    "word": "layout",
    "meaning": "設計，配置、レイアウト",
    "choices": [
      "を治療する 治療",
      "を変える、を交換する スイッチ",
      "広告する，宣伝する",
      "設計，配置、レイアウト"
    ],
    "answer": 3,
    "example": "The map shows the layout of the amusement park.",
    "translation": "その地図は遊園地のレイアウトを示している。"
  },
  {
    "rank": 1296,
    "word": "dispose",
    "meaning": "処分するof を配置する",
    "choices": [
      "あとで",
      "優雅さ，優美さ、神の恩寵",
      "処分するof を配置する",
      "を許す，を大目に見る、に耐える"
    ],
    "answer": 2,
    "example": "We dispose of plastic waste on Mondays and burnable waste on Wednesdays.",
    "translation": "私たちはプラスチックゴミは月曜日に，可燃ゴミは水曜日に処分する。"
  },
  {
    "rank": 1297,
    "word": "scent",
    "meaning": "香り，におい",
    "choices": [
      "保険",
      "を暗示する、を示す",
      "香り，におい",
      "を指定するas、for"
    ],
    "answer": 2,
    "example": "The scent of the roses was really beautiful.",
    "translation": "そのバラの香りは本当に素晴らしかった。"
  },
  {
    "rank": 1298,
    "word": "shortly",
    "meaning": "まもなく、少し（前",
    "choices": [
      "まもなく、少し（前",
      "いつか、そのうち",
      "出発する から出発する",
      "しそうにない、ありそうにない （⇔likely"
    ],
    "answer": 0,
    "example": "My father started a new business shortly after I graduated from college.",
    "translation": "私が大学を卒業してまもなく，父は新しい事業を始めた。"
  },
  {
    "rank": 1299,
    "word": "immediate",
    "meaning": "即座の、目下の",
    "choices": [
      "即座の、目下の",
      "訴える、魅力がある 魅力",
      "離婚 離婚する",
      "革、革製品 革製の"
    ],
    "answer": 0,
    "example": "This injury needs the immediate attention of a doctor.",
    "translation": "このけがは緊急の医師の手当てが必要だ。"
  },
  {
    "rank": 1300,
    "word": "transport",
    "meaning": "を輸送する、人を別の場所〔時〕にいるような気持ちにさせる 交通手段",
    "choices": [
      "パッケージ、小包 を荷造り〔包装〕する",
      "毛、毛皮",
      "を輸送する、人を別の場所〔時〕にいるような気持ちにさせる 交通手段",
      "をくつろがせる くつろぐ >relaxingほっとする"
    ],
    "answer": 2,
    "example": "We will transport your goods to you at the end of this week.",
    "translation": "今週末に商品をお届けします。"
  },
  {
    "rank": 1301,
    "word": "import",
    "meaning": "を輸入する 輸入（品",
    "choices": [
      "重い物を引きずる のろのろと進む",
      "計算、推定",
      "をくつろがせる くつろぐ >relaxingほっとする",
      "を輸入する 輸入（品"
    ],
    "answer": 3,
    "example": "Much of our food comes from Europe through imports.",
    "translation": "我々の食品のほとんどはヨーロッパから輸入されている。"
  },
  {
    "rank": 1302,
    "word": "export",
    "meaning": "を輸出する 輸出（品",
    "choices": [
      "能力、学部",
      "事件などを調査する",
      "驚くほど（に、文修飾驚いたことに",
      "を輸出する 輸出（品"
    ],
    "answer": 3,
    "example": "We export our products to customers all over the world.",
    "translation": "私たちは世界中の顧客に製品を輸出している。"
  },
  {
    "rank": 1303,
    "word": "vehicle",
    "meaning": "乗り物、伝達手段",
    "choices": [
      "精神の、霊的な",
      "千年 ［複］millennia",
      "乗り物、伝達手段",
      "分析 ［複］analyses"
    ],
    "answer": 2,
    "example": "There was an accident on the expressway involving over 10 vehicles.",
    "translation": "高速道路で10台以上の車が絡む事故があった。"
  },
  {
    "rank": 1304,
    "word": "automobile",
    "meaning": "自動車",
    "choices": [
      "を置く、を横たえる",
      "同等の、相当する 同等のもの",
      "自動車",
      "祝賀、複］おめでとう"
    ],
    "answer": 2,
    "example": "This city is well known for automobile manufacturing.",
    "translation": "この都市は自動車製造業で有名だ。"
  },
  {
    "rank": 1305,
    "word": "aboard",
    "meaning": "乗り物乗って",
    "choices": [
      "偶然に、うっかり",
      "用心深いto 警戒警報 に通報する",
      "積み重ね 積み重ねる〔なる",
      "乗り物乗って"
    ],
    "answer": 3,
    "example": "I was aboard the plane from Japan to South Korea then.",
    "translation": "私はその時日本から韓国への飛行機に乗っていた。"
  },
  {
    "rank": 1306,
    "word": "tiny",
    "meaning": "とても小さい、ごくわずかの",
    "choices": [
      "を転換するinto",
      "不正直な，不誠実な",
      "とても小さい、ごくわずかの",
      "客観的な 目標"
    ],
    "answer": 2,
    "example": "The plant was covered with tiny insects.",
    "translation": "その植物はとても小さな虫で覆われていた。"
  },
  {
    "rank": 1307,
    "word": "minimize",
    "meaning": "を最小限にする",
    "choices": [
      "を治す 傷などが治る",
      "熱中、熱意",
      "についた汚れon を汚す",
      "を最小限にする"
    ],
    "answer": 3,
    "example": "To minimize the risk of infection, please wash your hands regularly with alcohol.",
    "translation": "感染のリスクを最小化するため，定期的にアルコールで手を洗ってください。"
  },
  {
    "rank": 1308,
    "word": "particle",
    "meaning": "粒子、微量",
    "choices": [
      "初めの 頭文字",
      "訴える、魅力がある 魅力",
      "近所，地域",
      "粒子、微量"
    ],
    "answer": 3,
    "example": "The particles of dust drifted in the sunlight.",
    "translation": "ほこりの粒子が太陽光の中を漂った。"
  },
  {
    "rank": 1309,
    "word": "molecule",
    "meaning": "分子",
    "choices": [
      "相当するto、一致するwith",
      "偶然に、うっかり",
      "投票（する",
      "分子"
    ],
    "answer": 3,
    "example": "Two atoms of hydrogen and one atom of oxygen make one molecule of water.",
    "translation": "水素原子2つと酸素原子1つで水分子になる。"
  },
  {
    "rank": 1310,
    "word": "revive",
    "meaning": "を蘇生させる、を復活させる 生き返る",
    "choices": [
      "側面、観点",
      "を蘇生させる、を復活させる 生き返る",
      "に取り組む タックル",
      "を更新する 最新情報、アップデート"
    ],
    "answer": 1,
    "example": "The doctor tried to revive the patient.",
    "translation": "医師はその患者を蘇生させようとした。"
  },
  {
    "rank": 1311,
    "word": "amusement",
    "meaning": "面白さ、娯楽",
    "choices": [
      "慣習、複］関税",
      "回転する、頭が混乱する を回転させる",
      "面白さ、娯楽",
      "を引きつける、を雇う"
    ],
    "answer": 2,
    "example": "The teacher played some music for the children's amusement.",
    "translation": "先生は，その子供たちの楽しみのために音楽を流した。"
  },
  {
    "rank": 1312,
    "word": "refresh",
    "meaning": "人を元気づける、記憶を蘇らせる",
    "choices": [
      "もともと",
      "不利な点、欠点",
      "人を元気づける、記憶を蘇らせる",
      "を最小限にする"
    ],
    "answer": 2,
    "example": "I feel really refreshed after a long bath.",
    "translation": "長い風呂の後は本当にすっきりする。"
  },
  {
    "rank": 1313,
    "word": "district",
    "meaning": "地域、地区",
    "choices": [
      "地域、地区",
      "を最小限にする",
      "を変化〔変形〕させる",
      "能力、容量"
    ],
    "answer": 0,
    "example": "The local district school is the best in the city.",
    "translation": "その地元の地区の学校は市内で一番だ。"
  },
  {
    "rank": 1314,
    "word": "wire",
    "meaning": "針金、ケーブル",
    "choices": [
      "the中心、核心",
      "手段、財力",
      "を監督する，を監視する",
      "針金、ケーブル"
    ],
    "answer": 3,
    "example": "I finally learned how to wire a plug.",
    "translation": "やっとプラグをつなぐ方法を覚えた。"
  },
  {
    "rank": 1315,
    "word": "float",
    "meaning": "浮く、漂う",
    "choices": [
      "ユーモア、機嫌",
      "祈る",
      "不正直な，不誠実な",
      "浮く、漂う"
    ],
    "answer": 3,
    "example": "Her balloon floated up into the air.",
    "translation": "彼女の風船は空へ浮かんでいった。"
  },
  {
    "rank": 1316,
    "word": "administer",
    "meaning": "を管理する、法律などを施行する",
    "choices": [
      "を管理する、法律などを施行する",
      "這う、のろのろ進む",
      "石炭",
      "会社 堅い、安定した"
    ],
    "answer": 0,
    "example": "Our city administers this park.",
    "translation": "私たちの市がこの公園を管理している。"
  },
  {
    "rank": 1317,
    "word": "supervise",
    "meaning": "を監督する，を監視する",
    "choices": [
      "パッケージ、小包 を荷造り〔包装〕する",
      "移り変わり、過渡期",
      "を監督する，を監視する",
      "楽しい、心地よい"
    ],
    "answer": 2,
    "example": "The children are always supervised by at least two members of staff.",
    "translation": "子供たちは常に少なくとも2人のスタッフによって監督されている。"
  },
  {
    "rank": 1318,
    "word": "panel",
    "meaning": "専門家集団、パネル",
    "choices": [
      "名誉、敬意 を尊敬する",
      "専門家集団、パネル",
      "避難（所、住まい を保護する",
      "を人などに知らせるof"
    ],
    "answer": 1,
    "example": "The final decision will be made by a panel of judges.",
    "translation": "最終決定は審査員団によって下される。"
  },
  {
    "rank": 1319,
    "word": "oppose",
    "meaning": "に反対する >opposed 反対する",
    "choices": [
      "に反対する >opposed 反対する",
      "思いがけない",
      "市民の、国内の",
      "程度、範囲"
    ],
    "answer": 0,
    "example": "The teachers oppose any changes in class size.",
    "translation": "先生たちはクラスのサイズを変えることに反対している。"
  },
  {
    "rank": 1320,
    "word": "counter",
    "meaning": "食堂などのカウンター、逆 に対抗〔対応〕する",
    "choices": [
      "破裂する、burst out …ingで突然…し始める burst＞burst",
      "に対する修正to",
      "食堂などのカウンター、逆 に対抗〔対応〕する",
      "宗教的）儀式、日常の習慣"
    ],
    "answer": 2,
    "example": "The government is introducing new policies to counter the inflation.",
    "translation": "政府はインフレに対抗するために新しい政策を導入している。"
  },
  {
    "rank": 1321,
    "word": "reverse",
    "meaning": "を逆にする、を一変させる the逆 逆の",
    "choices": [
      "を逆にする、を一変させる the逆 逆の",
      "考古学者",
      "昇進、販売）促進",
      "任務、義務"
    ],
    "answer": 0,
    "example": "You can reverse the order of data using this function.",
    "translation": "この機能を使ってデータの順番を逆にすることができる。"
  },
  {
    "rank": 1322,
    "word": "rebel",
    "meaning": "政府に敵対する）反逆者 反抗する",
    "choices": [
      "処分するof を配置する",
      "政府に敵対する）反逆者 反抗する",
      "するのを断るto do、を断る ゴミ",
      "死者や物を埋める"
    ],
    "answer": 1,
    "example": "A group of rebels has started to fight the government in this area.",
    "translation": "この地域では反政府勢力のグループが政府との戦いを始めている。"
  },
  {
    "rank": 1323,
    "word": "revolt",
    "meaning": "反逆 反乱を起こす",
    "choices": [
      "生じる、起因するfrom arose＞arisen",
      "方法、行儀",
      "設計，配置、レイアウト",
      "反逆 反乱を起こす"
    ],
    "answer": 3,
    "example": "The northern areas of the country revolted against the central government.",
    "translation": "国の北部地域は中央政府に対して反乱を起こした。"
  },
  {
    "rank": 1324,
    "word": "tear",
    "meaning": "涙 を引き裂く tore＞torn同綴異音語",
    "choices": [
      "まもなく、少し（前",
      "をふく、を消し去る",
      "涙 を引き裂く tore＞torn同綴異音語",
      "厳しい、厳密な"
    ],
    "answer": 2,
    "example": "The child burst into tears when he lost his favorite toy.",
    "translation": "その子はお気に入りのおもちゃをなくして泣き出した。"
  },
  {
    "rank": 1325,
    "word": "recall",
    "meaning": "を思い出す、を呼び戻す",
    "choices": [
      "批判的なof、重大な",
      "通貨、普及",
      "信頼できる",
      "を思い出す、を呼び戻す"
    ],
    "answer": 3,
    "example": "I know we have met before but I cannot recall your name.",
    "translation": "以前お会いしたことはわかるのですが，お名前を思い出せません。"
  },
  {
    "rank": 1326,
    "word": "sight",
    "meaning": "見ること、景色",
    "choices": [
      "通勤〔通学〕する",
      "見ること、景色",
      "を更新する 最新情報、アップデート",
      "旅行、行程（に要する時間"
    ],
    "answer": 1,
    "example": "I lost sight of my friend in the crowded station.",
    "translation": "その混雑した駅で友人の姿を見失った。"
  },
  {
    "rank": 1327,
    "word": "remind",
    "meaning": "人に思い出させる",
    "choices": [
      "人に思い出させる",
      "遠征、探検隊",
      "急な、速い",
      "専門的〔厳密〕に言うと、技術的には"
    ],
    "answer": 0,
    "example": "That reminded me of the happy days that I had spent there.",
    "translation": "それは，そこで過ごした幸せな日々を私に思い出させた。"
  },
  {
    "rank": 1328,
    "word": "unlikely",
    "meaning": "しそうにない、ありそうにない （⇔likely",
    "choices": [
      "候補（者、志願者",
      "駅のホーム、演壇",
      "しそうにない、ありそうにない （⇔likely",
      "芸術の"
    ],
    "answer": 2,
    "example": "It is unlikely that I will be able to go to the party.",
    "translation": "私はそのパーティーには行けそうにない。"
  },
  {
    "rank": 1329,
    "word": "briefly",
    "meaning": "少しの間、簡潔に",
    "choices": [
      "駅のホーム、演壇",
      "観点、見通し",
      "少しの間、簡潔に",
      "を更新する 最新情報、アップデート"
    ],
    "answer": 2,
    "example": "The teacher briefly explained the purpose of the event.",
    "translation": "先生はそのイベントの目的を簡単に説明した。"
  },
  {
    "rank": 1330,
    "word": "temporary",
    "meaning": "一時的な",
    "choices": [
      "一時的な",
      "に同行する、を伴う",
      "投票で）選ぶ",
      "設計，配置、レイアウト"
    ],
    "answer": 0,
    "example": "This is my temporary address until I can buy a new apartment.",
    "translation": "私が新しいマンションを買えるまで，ここが私の一時的な住所だ。"
  },
  {
    "rank": 1331,
    "word": "countryside",
    "meaning": "通例the地方、田舎，田園地方",
    "choices": [
      "瞑想、通例［複］熟考on",
      "糖尿病",
      "通例the地方、田舎，田園地方",
      "書類などへの署名"
    ],
    "answer": 2,
    "example": "We decided to buy a house in the countryside after we retired.",
    "translation": "私たちは引退したあと，田舎で家を買うことを決めた。"
  },
  {
    "rank": 1332,
    "word": "landscape",
    "meaning": "風景（画、全般的状況",
    "choices": [
      "を入手する、を得る（≒gain",
      "を寄付する、臓器などを提供する",
      "極めて重要な，重大な、必須の",
      "風景（画、全般的状況"
    ],
    "answer": 3,
    "example": "The landscape of this part of Japan is really beautiful.",
    "translation": "日本のこの地域の風景は本当に美しい。"
  },
  {
    "rank": 1333,
    "word": "scene",
    "meaning": "光景、場面",
    "choices": [
      "光景、場面",
      "とても小さい、ごくわずかの",
      "賛成するof 計画・考えなどを承認する",
      "単複両扱いtheマスメディア >medium情報伝達手段 [複] media"
    ],
    "answer": 0,
    "example": "I watched the scene through the coffee shop window.",
    "translation": "私はコーヒー店の窓からその光景を見た。"
  },
  {
    "rank": 1334,
    "word": "photograph",
    "meaning": "写真 写真を撮る を写真に撮る",
    "choices": [
      "出口、退出 退出する",
      "写真 写真を撮る を写真に撮る",
      "を賞賛する、に感心する",
      "失業、失業者数"
    ],
    "answer": 1,
    "example": "I took so many photographs on my trip to Kyoto.",
    "translation": "京都旅行で，私はたくさんの写真を撮った。"
  },
  {
    "rank": 1335,
    "word": "genuine",
    "meaning": "本物の、心からの",
    "choices": [
      "本物の、心からの",
      "月々の給料",
      "手荷物 （≒baggage",
      "降雨、降雨量"
    ],
    "answer": 0,
    "example": "There was a look of genuine surprise on his face.",
    "translation": "彼の顔には心からの驚きの表情があった。"
  },
  {
    "rank": 1336,
    "word": "authentic",
    "meaning": "本物の、信頼できる",
    "choices": [
      "本物の、信頼できる",
      "現代の、同時代の 同時代の人",
      "小道、進路",
      "を軽視する、を怠る 放置，無視"
    ],
    "answer": 0,
    "example": "This restaurant serves authentic Thai food.",
    "translation": "このレストランは本格的なタイ料理を提供する。"
  },
  {
    "rank": 1337,
    "word": "fancy",
    "meaning": "高価な、奇抜な を想像する 空想",
    "choices": [
      "高価な、奇抜な を想像する 空想",
      "集中的な、徹底的な",
      "明るい、頭のよい",
      "彫刻（作品"
    ],
    "answer": 0,
    "example": "I fancy going to a nice expensive restaurant tonight.",
    "translation": "私は今夜素敵な高級レストランに行くのを想像している。"
  },
  {
    "rank": 1338,
    "word": "sophisticated",
    "meaning": "洗練された、精巧な",
    "choices": [
      "を引きつける、を雇う",
      "理性的な、合理的な",
      "一貫した、継続的な，安定した",
      "洗練された、精巧な"
    ],
    "answer": 3,
    "example": "She looks very sophisticated in that dress.",
    "translation": "彼女はあのドレスを着ると，とても洗練されて見える。"
  },
  {
    "rank": 1339,
    "word": "era",
    "meaning": "政治・歴史上重要な時代",
    "choices": [
      "考え方，思考",
      "熱心な、熱望してfor（≒anxious",
      "政治・歴史上重要な時代",
      "周期、循環 循環する"
    ],
    "answer": 2,
    "example": "During the Meiji era, Japan opened to the rest of the world.",
    "translation": "明治時代に日本は全世界に対して開国した。"
  },
  {
    "rank": 1340,
    "word": "outstanding",
    "meaning": "傑出した、目立った",
    "choices": [
      "洗練された、精巧な",
      "を蘇生させる、を復活させる 生き返る",
      "傑出した、目立った",
      "民主主義（国"
    ],
    "answer": 2,
    "example": "I got an outstanding score on the test for the first time.",
    "translation": "私は初めてテストで優秀な成績を取った。"
  },
  {
    "rank": 1341,
    "word": "trait",
    "meaning": "性格・習慣などの特色",
    "choices": [
      "初めの 頭文字",
      "彫る",
      "名誉、敬意 を尊敬する",
      "性格・習慣などの特色"
    ],
    "answer": 3,
    "example": "This test measures character traits of job candidates.",
    "translation": "このテストは求職者の性格の特徴を測る。"
  },
  {
    "rank": 1342,
    "word": "attribute",
    "meaning": "結果などを帰するto 特質",
    "choices": [
      "結果などを帰するto 特質",
      "天才、才能",
      "に反対する >opposed 反対する",
      "集中的な、徹底的な"
    ],
    "answer": 0,
    "example": "You should not easily attribute your mistakes to carelessness.",
    "translation": "安易に自分の失敗を不注意のせいにすべきではない。"
  },
  {
    "rank": 1343,
    "word": "grant",
    "meaning": "資格などを認める、を与える",
    "choices": [
      "色などがあせる、衰える",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
      "資格などを認める、を与える",
      "に忠告〔助言〕する"
    ],
    "answer": 2,
    "example": "We take the blessing of the sun for granted.",
    "translation": "私たちは太陽の恩恵を当たり前のことだと思っている。"
  },
  {
    "rank": 1344,
    "word": "mood",
    "meaning": "気分、雰囲気",
    "choices": [
      "内部の、精神的な，内面の",
      "出口、退出 退出する",
      "経済学",
      "気分、雰囲気"
    ],
    "answer": 3,
    "example": "Why are you always in such a bad mood in the mornings?",
    "translation": "あなたはどうしていつも朝にそんなに機嫌が悪いのですか。"
  },
  {
    "rank": 1345,
    "word": "profile",
    "meaning": "プロフィール、横顔 の概略を示す",
    "choices": [
      "革、革製品 革製の",
      "をまき散らす 分散する 散布",
      "思いがけない",
      "プロフィール、横顔 の概略を示す"
    ],
    "answer": 3,
    "example": "I read the profile of the engineer and contacted him.",
    "translation": "私はそのエンジニアのプロフィールを読み，連絡を取った。"
  },
  {
    "rank": 1346,
    "word": "dominate",
    "meaning": "支配する",
    "choices": [
      "支配する",
      "を批判する、を批評する",
      "名誉、敬意 を尊敬する",
      "余分の，超過した 超過、過度"
    ],
    "answer": 0,
    "example": "The four big teams dominate the league.",
    "translation": "4つの大きなチームがリーグで優位を占めている。"
  },
  {
    "rank": 1347,
    "word": "colony",
    "meaning": "植民地、群棲〔群生",
    "choices": [
      "本物の、信頼できる",
      "寮くだけて dorm とも",
      "同盟国、to",
      "植民地、群棲〔群生"
    ],
    "answer": 3,
    "example": "The island is a former colony of France.",
    "translation": "その島はフランスの元植民地だ。"
  },
  {
    "rank": 1348,
    "word": "lovely",
    "meaning": "素敵な、美しい",
    "choices": [
      "だと思うthat、を疑う 容疑者",
      "たたく、打ち負かす beat＞beat(en) たたく",
      "死者や物を埋める",
      "素敵な、美しい"
    ],
    "answer": 3,
    "example": "You have a lovely house in a really nice part of town.",
    "translation": "あなたは町の本当にいい場所に素敵な家をお持ちですね。"
  },
  {
    "rank": 1349,
    "word": "beauty",
    "meaning": "美人、美しさ",
    "choices": [
      "人工知能（artificial intelligenceの略",
      "規定、暗号",
      "経済学",
      "美人、美しさ"
    ],
    "answer": 3,
    "example": "The beauty of the countryside has inspired many artists.",
    "translation": "田舎の美しさは多くの芸術家にインスピレーションを与えてきた。"
  },
  {
    "rank": 1350,
    "word": "grace",
    "meaning": "優雅さ，優美さ、神の恩寵",
    "choices": [
      "繊細な、精巧な",
      "を除去する、人から奪う 細長い一片",
      "を管理する、法律などを施行する",
      "優雅さ，優美さ、神の恩寵"
    ],
    "answer": 3,
    "example": "She walked with such grace that everybody watched her.",
    "translation": "彼女は誰もが見惚れる程の上品さで歩いた。"
  },
  {
    "rank": 1351,
    "word": "secretly",
    "meaning": "内密に，ひそかに",
    "choices": [
      "側面、観点",
      "悪化する",
      "を治療する 治療",
      "内密に，ひそかに"
    ],
    "answer": 3,
    "example": "They were quietly sending text messages to each other during the meeting.",
    "translation": "彼らは会議中にひそかにテキストメッセージをやり取りしていた。"
  },
  {
    "rank": 1352,
    "word": "modification",
    "meaning": "に対する修正to",
    "choices": [
      "に対する修正to",
      "一晩中（の、一晩のうち（に",
      "その結果（≒therefore",
      "広告する，宣伝する"
    ],
    "answer": 0,
    "example": "The plan needs no modifications as it is perfect already.",
    "translation": "この計画はすでに完璧なので，修正を必要としない。"
  },
  {
    "rank": 1353,
    "word": "scandal",
    "meaning": "スキャンダル，醜聞",
    "choices": [
      "を構成する、を作曲する",
      "スキャンダル，醜聞",
      "気づいてof，that、意識的な",
      "構造などがしっかりした、固体の"
    ],
    "answer": 1,
    "example": "The Prime Minister resigned due to a political scandal.",
    "translation": "政治的スキャンダルにより首相は辞任した。"
  },
  {
    "rank": 1354,
    "word": "rumor",
    "meaning": "うわさ",
    "choices": [
      "報酬、褒美 に報いる",
      "うわさ",
      "を非難する、のせいにする 責任",
      "主流、大勢 主流の"
    ],
    "answer": 1,
    "example": "There is a rumor that the idol is going to get married soon.",
    "translation": "そのアイドルがもうすぐ結婚するといううわさがある。"
  },
  {
    "rank": 1355,
    "word": "imply",
    "meaning": "を暗示する、を示す",
    "choices": [
      "を暗示する、を示す",
      "初めの 頭文字",
      "不利な点、欠点",
      "を打ち負かす（≒beat、を失敗させる 敗北"
    ],
    "answer": 0,
    "example": "Are you implying that I am lying to you?",
    "translation": "私があなたに嘘をついていると言いたいのですか。"
  },
  {
    "rank": 1356,
    "word": "reliable",
    "meaning": "信頼できる",
    "choices": [
      "さまざまな",
      "事件などを調査する",
      "とても小さい、ごくわずかの",
      "信頼できる"
    ],
    "answer": 3,
    "example": "The trains in Japan are far more reliable than those in other countries.",
    "translation": "日本の電車は他の国よりはるかに信頼できる。"
  },
  {
    "rank": 1357,
    "word": "faith",
    "meaning": "信頼、信仰（≒belief",
    "choices": [
      "即座の、速い",
      "胸、箱",
      "信頼、信仰（≒belief",
      "余剰、黒字 余剰の"
    ],
    "answer": 2,
    "example": "You need to have faith in yourself if you want to succeed.",
    "translation": "成功したければ自分に信頼を持つ必要がある。"
  },
  {
    "rank": 1358,
    "word": "detective",
    "meaning": "刑事、探偵 調査の",
    "choices": [
      "つまずく つまずき",
      "他国からの移住",
      "刑事、探偵 調査の",
      "甲高い声で叫ぶ 悲鳴"
    ],
    "answer": 2,
    "example": "It was a mystery movie with a famous actor as the detective.",
    "translation": "それは有名な俳優が刑事であるミステリー映画だった。"
  },
  {
    "rank": 1359,
    "word": "arrest",
    "meaning": "を逮捕する 逮捕",
    "choices": [
      "分析 ［複］analyses",
      "主として、第一に",
      "を逮捕する 逮捕",
      "ささやくto ささやき"
    ],
    "answer": 2,
    "example": "The men were arrested for fighting in the shopping mall.",
    "translation": "男たちはショッピングモールで喧嘩をしたことで逮捕された。"
  },
  {
    "rank": 1360,
    "word": "fascinate",
    "meaning": "を魅了する",
    "choices": [
      "を魅了する",
      "宮殿",
      "商業の コマーシャル",
      "遠い、態度が冷やかな"
    ],
    "answer": 0,
    "example": "I was fascinated by the beautiful song.",
    "translation": "私はその美しい歌に魅了された。"
  },
  {
    "rank": 1361,
    "word": "fascinating",
    "meaning": "魅力的な",
    "choices": [
      "を曲げる 曲がる、かがむ bent＞bent",
      "魅力的な",
      "2学期制の学期",
      "会議、協議"
    ],
    "answer": 1,
    "example": "The country was fascinating and I wanted to stay much longer.",
    "translation": "その国は魅力的で，私はもっと長く滞在したかった。"
  },
  {
    "rank": 1362,
    "word": "educate",
    "meaning": "を教育する >-educated連結要素…な教育を受けた",
    "choices": [
      "少しの間、簡潔に",
      "を曲げる 曲がる、かがむ bent＞bent",
      "を教育する >-educated連結要素…な教育を受けた",
      "人に思い出させる"
    ],
    "answer": 2,
    "example": "She decided to educate her children at home.",
    "translation": "彼女は子供たちを家庭で教育することに決めた。"
  },
  {
    "rank": 1363,
    "word": "spiritual",
    "meaning": "精神の、霊的な",
    "choices": [
      "精神の、霊的な",
      "平らな、パンクした 英アパート",
      "に忠告〔助言〕する",
      "芸術の"
    ],
    "answer": 0,
    "example": "He is the spiritual leader of millions of people all over the world.",
    "translation": "彼は世界中の何百万人もの人々の精神的指導者である。"
  },
  {
    "rank": 1364,
    "word": "ritual",
    "meaning": "宗教的）儀式、日常の習慣",
    "choices": [
      "宗教的）儀式、日常の習慣",
      "同情、共感",
      "彫刻（作品",
      "明るい、頭のよい"
    ],
    "answer": 0,
    "example": "Religious rituals once played an important role in ruling the community.",
    "translation": "かつては宗教的な儀式が集団の統治において重要な役割を果たした。"
  },
  {
    "rank": 1365,
    "word": "reception",
    "meaning": "接待、受付",
    "choices": [
      "手段、財力",
      "人に思い出させる",
      "新人、を新規採用する",
      "接待、受付"
    ],
    "answer": 3,
    "example": "The company is holding a reception to welcome the new manager.",
    "translation": "その会社は新しいマネージャーを歓迎する宴会を開いている。"
  },
  {
    "rank": 1366,
    "word": "trial",
    "meaning": "試み、裁判",
    "choices": [
      "設立、施設",
      "試み、裁判",
      "程度、範囲",
      "絶えず"
    ],
    "answer": 1,
    "example": "At the end of the trial, the man was found guilty of shoplifting.",
    "translation": "その裁判の終わりに，その男は万引きで有罪となった。"
  },
  {
    "rank": 1367,
    "word": "penalty",
    "meaning": "罰（金",
    "choices": [
      "締切",
      "相当するto、一致するwith",
      "賃金 運動などを起こす",
      "罰（金"
    ],
    "answer": 3,
    "example": "The penalty for robbery is a term in prison.",
    "translation": "強盗に対する罰は実刑である。"
  },
  {
    "rank": 1368,
    "word": "punish",
    "meaning": "を罰する",
    "choices": [
      "を染める 染料",
      "熱望、野心",
      "を罰する",
      "遠征、探検隊"
    ],
    "answer": 2,
    "example": "He was punished for telling a lie.",
    "translation": "彼はうそをついたことで罰せられた。"
  },
  {
    "rank": 1369,
    "word": "enormous",
    "meaning": "莫大な、巨大な",
    "choices": [
      "外見上は、文修飾でどうやら",
      "莫大な、巨大な",
      "空想的な、恋愛の",
      "繁栄"
    ],
    "answer": 1,
    "example": "I had an enormous steak for dinner and I am still full.",
    "translation": "私は夕食に巨大なステーキを食べて，まだ満腹だ。"
  },
  {
    "rank": 1370,
    "word": "sanctuary",
    "meaning": "保護区域、聖域",
    "choices": [
      "保護区域、聖域",
      "報酬、褒美 に報いる",
      "を治療する 治療",
      "を挿入する"
    ],
    "answer": 0,
    "example": "The government built a bird sanctuary near the coast.",
    "translation": "政府は海岸近くに鳥獣保護区を建設した。"
  },
  {
    "rank": 1371,
    "word": "resort",
    "meaning": "ある手段に訴えるto 行楽地",
    "choices": [
      "を否定する",
      "ある手段に訴えるto 行楽地",
      "喜劇",
      "性格・習慣などの特色"
    ],
    "answer": 1,
    "example": "Don't resort to violence.",
    "translation": "暴力に訴えてはいけない。"
  },
  {
    "rank": 1372,
    "word": "ease",
    "meaning": "容易さ、安楽さ を和らげる",
    "choices": [
      "容易さ、安楽さ を和らげる",
      "重い物を引きずる のろのろと進む",
      "喜劇",
      "事業などを開始する、ロケットなどを打ち上げる 開始"
    ],
    "answer": 0,
    "example": "You can complete the introductory course with ease.",
    "translation": "君なら初心者コースは簡単に修了できるよ。"
  },
  {
    "rank": 1373,
    "word": "relieve",
    "meaning": "を取り除く、を安心させる",
    "choices": [
      "を入手する、を得る（≒gain",
      "を取り除く、を安心させる",
      "細かく調べる、ざっと見る",
      "一時的な"
    ],
    "answer": 1,
    "example": "This medicine will relieve your headaches.",
    "translation": "この薬は頭痛を和らげる。"
  },
  {
    "rank": 1374,
    "word": "desperate",
    "meaning": "必死の、絶望的な",
    "choices": [
      "反応、感想",
      "必死の、絶望的な",
      "を罰する",
      "を管理する、法律などを施行する"
    ],
    "answer": 1,
    "example": "The man was desperate to know the truth of the incident.",
    "translation": "その男は事件の真相を知りたくてたまらなかった。"
  },
  {
    "rank": 1375,
    "word": "incident",
    "meaning": "出来事、事件",
    "choices": [
      "出来事、事件",
      "調理法、秘訣",
      "いつか、そのうち",
      "板、委員会"
    ],
    "answer": 0,
    "example": "The actor was involved in an incident with a member of the press.",
    "translation": "その俳優は，報道機関の一員との事件に関与していた。"
  },
  {
    "rank": 1376,
    "word": "accidentally",
    "meaning": "偶然に、うっかり",
    "choices": [
      "偶然に、うっかり",
      "を逆にする、を一変させる the逆 逆の",
      "側面、観点",
      "芸術の"
    ],
    "answer": 0,
    "example": "I accidentally broke my mother's favorite dish.",
    "translation": "母のお気に入りの皿を誤って割ってしまった。"
  },
  {
    "rank": 1377,
    "word": "grind",
    "meaning": "を挽く",
    "choices": [
      "周期、循環 循環する",
      "を挽く",
      "ささやくto ささやき",
      "感情・思考などを伝える、を運ぶ"
    ],
    "answer": 1,
    "example": "I grind my own coffee beans every morning.",
    "translation": "私は毎朝自分のコーヒー豆を挽く。"
  },
  {
    "rank": 1378,
    "word": "combine",
    "meaning": "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
    "choices": [
      "洗練された、精巧な",
      "余剰、黒字 余剰の",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
      "胸、箱"
    ],
    "answer": 2,
    "example": "If we combine our efforts, we can finish this much more quickly.",
    "translation": "私たちが力を合わせれば，ずっと早くこれを終わらせることができる。"
  },
  {
    "rank": 1379,
    "word": "minor",
    "meaning": "重要でない、少数の（⇔major",
    "choices": [
      "美術館、ゴルフなどの観客",
      "死者や物を埋める",
      "現代の、同時代の 同時代の人",
      "重要でない、少数の（⇔major"
    ],
    "answer": 3,
    "example": "There were just a few minor problems with the project.",
    "translation": "プロジェクトにはほんの数点の小さな問題があった。"
  },
  {
    "rank": 1380,
    "word": "luxury",
    "meaning": "ぜいたく（品",
    "choices": [
      "ぜいたく（品",
      "神、善良さ，親切心",
      "死者や物を埋める",
      "を引きつける、を雇う"
    ],
    "answer": 0,
    "example": "After winning the money, he has led a life of luxury.",
    "translation": "そのお金を獲得したあと，彼はぜいたくな生活を送っている。"
  },
  {
    "rank": 1381,
    "word": "prosperity",
    "meaning": "繁栄",
    "choices": [
      "企業、株式会社",
      "現実的な、実用的な",
      "繁栄",
      "失業、失業者数"
    ],
    "answer": 2,
    "example": "We hope that the new policy will bring prosperity to everybody.",
    "translation": "我々はこの新しい政策がみんなに繁栄をもたらすことを願っている。"
  },
  {
    "rank": 1382,
    "word": "mostly",
    "meaning": "主に，たいていは",
    "choices": [
      "主に，たいていは",
      "広告advertisementの短縮形",
      "を更新する 最新情報、アップデート",
      "意義のある"
    ],
    "answer": 0,
    "example": "The symptoms of the disease are seen mostly in the form of mild fever and headache.",
    "translation": "その病気の症状はほとんど微熱や頭痛の形で見られる。"
  },
  {
    "rank": 1383,
    "word": "exceed",
    "meaning": "を超える",
    "choices": [
      "を超える",
      "を制限する、を閉じ込める",
      "内部の、精神的な，内面の",
      "案内する、指導する 案内人〔書"
    ],
    "answer": 0,
    "example": "Do not exceed the speed limit in this part of town.",
    "translation": "町のこの地域では制限速度を超えないように。"
  },
  {
    "rank": 1384,
    "word": "inner",
    "meaning": "内部の、精神的な，内面の",
    "choices": [
      "ささやくto ささやき",
      "考え方，思考",
      "騒々しい",
      "内部の、精神的な，内面の"
    ],
    "answer": 3,
    "example": "We sometimes hide our inner feelings to avoid conflict.",
    "translation": "私たちは時に，争いを避けるために心の内の気持ちを隠すことがある。"
  },
  {
    "rank": 1385,
    "word": "interior",
    "meaning": "内部の、室内の 内部",
    "choices": [
      "内部の、室内の 内部",
      "移住、移動",
      "細菌、病原菌",
      "ポキンと折れる をポキンと折る"
    ],
    "answer": 0,
    "example": "This machine allows us to see the interior of the human body.",
    "translation": "この機械のおかげで我々は人体の内部を見ることができる。"
  },
  {
    "rank": 1386,
    "word": "mainstream",
    "meaning": "主流、大勢 主流の",
    "choices": [
      "主流、大勢 主流の",
      "道徳上の悪徳 複合語で副",
      "勝利、偉業 勝利する",
      "田舎の"
    ],
    "answer": 0,
    "example": "The government's policy has a lot of support in the mainstream press.",
    "translation": "政府の方針は主要な報道機関で多くの支持を得ている。"
  },
  {
    "rank": 1387,
    "word": "extent",
    "meaning": "程度、範囲",
    "choices": [
      "程度、範囲",
      "労働力（≒labor force、通例the総労働人口",
      "粘土",
      "精神の、霊的な"
    ],
    "answer": 0,
    "example": "We are still unsure of the extent of the damage caused by the fire.",
    "translation": "我々は，その火災による被害の程度についてまだよくわからない。"
  },
  {
    "rank": 1388,
    "word": "reward",
    "meaning": "報酬、褒美 に報いる",
    "choices": [
      "報酬、褒美 に報いる",
      "を超える",
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "集中的な、徹底的な"
    ],
    "answer": 0,
    "example": "There is a reward for finding and returning the cat.",
    "translation": "その猫を見つけて返すことへの報酬がある。"
  },
  {
    "rank": 1389,
    "word": "revenue",
    "meaning": "総）収入、収益",
    "choices": [
      "総）収入、収益",
      "会社 堅い、安定した",
      "を非難する、のせいにする 責任",
      "粒子、微量"
    ],
    "answer": 0,
    "example": "The government's revenues have increased with the new tax.",
    "translation": "新しい税金で政府の収入は増えた。"
  },
  {
    "rank": 1390,
    "word": "surplus",
    "meaning": "余剰、黒字 余剰の",
    "choices": [
      "を送る、情報などを伝える",
      "余剰、黒字 余剰の",
      "2学期制の学期",
      "程度、範囲"
    ],
    "answer": 1,
    "example": "The government stores surplus rice for a future date.",
    "translation": "政府は将来のために余剰米を貯蔵している。"
  },
  {
    "rank": 1391,
    "word": "deposit",
    "meaning": "預金、堆積物 を預ける",
    "choices": [
      "最新〔最近〕の",
      "偽物（の",
      "預金、堆積物 を預ける",
      "平等"
    ],
    "answer": 2,
    "example": "I deposited my New Year's gift money in the bank.",
    "translation": "私はお年玉を銀行に預けた。"
  },
  {
    "rank": 1392,
    "word": "personnel",
    "meaning": "複数扱い職員，社員、単複両扱い人事部",
    "choices": [
      "残業 時間外の〔で",
      "複数扱い職員，社員、単複両扱い人事部",
      "胸、箱",
      "厳しい、厳密な"
    ],
    "answer": 1,
    "example": "I asked the personnel manager if I could change departments.",
    "translation": "私は部署を変更できるかを人事部長に尋ねた。"
  },
  {
    "rank": 1393,
    "word": "officer",
    "meaning": "公務員、職員",
    "choices": [
      "印象、感動",
      "旅行、行程（に要する時間",
      "公務員、職員",
      "企業、株式会社"
    ],
    "answer": 2,
    "example": "The police officers were rewarded for their service to the community.",
    "translation": "その警察官たちは，彼らの地域社会への奉仕に対して報酬を与えられた。"
  },
  {
    "rank": 1394,
    "word": "eager",
    "meaning": "熱心な、熱望してfor（≒anxious",
    "choices": [
      "熱心な、熱望してfor（≒anxious",
      "勝利、偉業 勝利する",
      "ささやくto ささやき",
      "反逆 反乱を起こす"
    ],
    "answer": 0,
    "example": "He is so eager to start college.",
    "translation": "彼はとても大学生活を始めたがっている。"
  },
  {
    "rank": 1395,
    "word": "willing",
    "meaning": "する気があるto do、いとわない",
    "choices": [
      "する気があるto do、いとわない",
      "受け継ぐ、相続する",
      "を最小限にする",
      "正当性などを主張する"
    ],
    "answer": 0,
    "example": "I am willing to help you with your homework.",
    "translation": "私はあなたの宿題を手伝う気がある〔手伝ってもいいですよ〕。"
  },
  {
    "rank": 1396,
    "word": "reluctant",
    "meaning": "気が進まない（⇔ready",
    "choices": [
      "気が進まない（⇔ready",
      "進行中の",
      "熱心な、熱望してfor（≒anxious",
      "傑出した、目立った"
    ],
    "answer": 0,
    "example": "The boy was really reluctant to go to his new school.",
    "translation": "その少年は新しい学校に行くのをとても嫌がっていた。"
  },
  {
    "rank": 1397,
    "word": "enthusiasm",
    "meaning": "熱中、熱意",
    "choices": [
      "社会的運動 運動を起こす",
      "熱中、熱意",
      "を暗示する、を示す",
      "原理、原則"
    ],
    "answer": 1,
    "example": "He joined in the game with lots of enthusiasm.",
    "translation": "彼は非常に熱心にそのゲームに参加した。"
  },
  {
    "rank": 1398,
    "word": "passion",
    "meaning": "情熱",
    "choices": [
      "情熱",
      "美人、美しさ",
      "開拓者、先駆者",
      "を入手する、を得る（≒gain"
    ],
    "answer": 0,
    "example": "His passion for music disappeared.",
    "translation": "彼の音楽に対する情熱は消え去った。"
  },
  {
    "rank": 1399,
    "word": "ambition",
    "meaning": "熱望、野心",
    "choices": [
      "論争を呼ぶ、論争の",
      "美術館、ゴルフなどの観客",
      "熱望、野心",
      "無傷の、手つかずで"
    ],
    "answer": 2,
    "example": "His ambition is to become a millionaire in the future.",
    "translation": "彼の野望は将来大富豪になることだ。"
  },
  {
    "rank": 1400,
    "word": "ongoing",
    "meaning": "進行中の",
    "choices": [
      "進行中の",
      "小道、進路",
      "余剰、黒字 余剰の",
      "怠惰な、くつろいだ"
    ],
    "answer": 0,
    "example": "There is an ongoing debate about the result of the trial.",
    "translation": "その裁判の結果について進行中の議論がある。"
  },
  {
    "rank": 1401,
    "word": "accelerate",
    "meaning": "を加速する、を促進する",
    "choices": [
      "を加速する、を促進する",
      "を治す 傷などが治る",
      "考古学者",
      "偽物（の"
    ],
    "answer": 0,
    "example": "The new economic policy has made inflation rise faster.",
    "translation": "その新しい経済政策は，インフレ率を加速させた。"
  },
  {
    "rank": 1402,
    "word": "pace",
    "meaning": "歩調、速度",
    "choices": [
      "熱望、野心",
      "歩調、速度",
      "the大気、雰囲気",
      "を思い出す、を呼び戻す"
    ],
    "answer": 1,
    "example": "Globalization accelerates the pace of change in the world.",
    "translation": "グローバル化は世界の変化の速度を上げる。"
  },
  {
    "rank": 1403,
    "word": "disadvantage",
    "meaning": "不利益、不利（な点",
    "choices": [
      "不利益、不利（な点",
      "観点、見通し",
      "を管理する、法律などを施行する",
      "帝国"
    ],
    "answer": 0,
    "example": "The crowded streets and trains are the main disadvantage of living in the city.",
    "translation": "混雑した通りや電車は，都会に住むことの主な不便な点だ。"
  },
  {
    "rank": 1404,
    "word": "drawback",
    "meaning": "不利な点、欠点",
    "choices": [
      "規定、暗号",
      "を舗装する通例be -d",
      "矛盾、逆説",
      "不利な点、欠点"
    ],
    "answer": 3,
    "example": "This machine has a serious drawback: maintenance is expensive.",
    "translation": "この機械には重大な欠点がある。維持にお金がかかるのだ。"
  },
  {
    "rank": 1405,
    "word": "loyalty",
    "meaning": "忠誠",
    "choices": [
      "子孫",
      "過失などを認める",
      "忠誠",
      "書類などへの署名"
    ],
    "answer": 2,
    "example": "His loyalty to the company makes him work harder.",
    "translation": "会社への忠誠心によって彼はより熱心に働いている。"
  },
  {
    "rank": 1406,
    "word": "discount",
    "meaning": "割引 を割引する、話などを軽視〔無視〕する",
    "choices": [
      "光景、場面",
      "割引 を割引する、話などを軽視〔無視〕する",
      "する気があるto do、いとわない",
      "拘束のない自由"
    ],
    "answer": 1,
    "example": "Our store is offering a 20% discount on all items.",
    "translation": "当店は全品を20％割引で提供している。"
  },
  {
    "rank": 1407,
    "word": "coupon",
    "meaning": "割引〔引換〕券，クーポン",
    "choices": [
      "をまねる",
      "割引〔引換〕券，クーポン",
      "平らな、パンクした 英アパート",
      "遠征、探検隊"
    ],
    "answer": 1,
    "example": "With this coupon, you can get 10% off all our clothes.",
    "translation": "このクーポンを使うと，当店の洋服が全品10％割引になります。"
  },
  {
    "rank": 1408,
    "word": "obtain",
    "meaning": "を入手する、を得る（≒gain",
    "choices": [
      "神、善良さ，親切心",
      "を入手する、を得る（≒gain",
      "を持続させる、を支える >sustained持続した",
      "航行する 帆、航海"
    ],
    "answer": 1,
    "example": "You have to obtain permission to use the computer.",
    "translation": "コンピューターを使用するには許可を得る必要がある。"
  },
  {
    "rank": 1409,
    "word": "inherit",
    "meaning": "受け継ぐ、相続する",
    "choices": [
      "をふく、を消し去る",
      "文化的遺産",
      "名声、評判",
      "受け継ぐ、相続する"
    ],
    "answer": 3,
    "example": "I inherited a lot of money from my grandparents.",
    "translation": "私は祖父母から多額のお金を相続した。"
  },
  {
    "rank": 1410,
    "word": "insurance",
    "meaning": "保険",
    "choices": [
      "保険",
      "を最小限にする",
      "授業料、指導",
      "正当性などを主張する"
    ],
    "answer": 0,
    "example": "You must have car insurance to drive a car in Japan.",
    "translation": "日本で車を運転するには自動車保険に加入しなければならない。"
  },
  {
    "rank": 1411,
    "word": "premium",
    "meaning": "保険料、割増料金 高級な",
    "choices": [
      "を強調する 事件・催し物などのハイライト",
      "動機づけ、やる気",
      "保険料、割増料金 高級な",
      "同情、共感"
    ],
    "answer": 2,
    "example": "This fruit is very expensive, but it is premium quality.",
    "translation": "この果物はとても高価だが，上等な品質のものだ。"
  },
  {
    "rank": 1412,
    "word": "convert",
    "meaning": "を転換するinto",
    "choices": [
      "考え方，思考",
      "性格・習慣などの特色",
      "割引 を割引する、話などを軽視〔無視〕する",
      "を転換するinto"
    ],
    "answer": 3,
    "example": "I need to convert these distances from miles to kilometers.",
    "translation": "これらの距離をマイルからキロメートルに変換する必要がある。"
  },
  {
    "rank": 1413,
    "word": "standardize",
    "meaning": "を標準〔規格〕化する",
    "choices": [
      "を標準〔規格〕化する",
      "資格などを認める、を与える",
      "大いに、非常に",
      "を経由して（≒by way of、によって（≒by means of"
    ],
    "answer": 0,
    "example": "We need to standardize the process to make it cheaper.",
    "translation": "私たちは，それをより安くするために工程を規格化する必要がある。"
  },
  {
    "rank": 1414,
    "word": "invest",
    "meaning": "投資するin、をに与える",
    "choices": [
      "喜劇",
      "不可欠な、生命の",
      "政府に敵対する）反逆者 反抗する",
      "投資するin、をに与える"
    ],
    "answer": 3,
    "example": "He decided to invest all of his money in his friend's company.",
    "translation": "彼は全財産を友人の会社に投資することにした。"
  },
  {
    "rank": 1415,
    "word": "invention",
    "meaning": "発明（品",
    "choices": [
      "美術館、ゴルフなどの観客",
      "写真 写真を撮る を写真に撮る",
      "遠征、探検隊",
      "発明（品"
    ],
    "answer": 3,
    "example": "Edison’s greatest invention was the electric light.",
    "translation": "エジソンの最大の発明は電灯だった。"
  },
  {
    "rank": 1416,
    "word": "intend",
    "meaning": "するつもりだto do",
    "choices": [
      "するつもりだto do",
      "必死の、絶望的な",
      "投票で）選ぶ",
      "ハリケーン"
    ],
    "answer": 0,
    "example": "I don’t intend to stay here very long.",
    "translation": "私はここにそれほど長く滞在するつもりはない。"
  },
  {
    "rank": 1417,
    "word": "intensive",
    "meaning": "集中的な、徹底的な",
    "choices": [
      "を拒絶する",
      "人から奪うof",
      "集中的な、徹底的な",
      "交渉する を交渉して取り決める"
    ],
    "answer": 2,
    "example": "I start a three-week intensive English course next month.",
    "translation": "私は，来月3週間の集中英語コースを始める。"
  },
  {
    "rank": 1418,
    "word": "substitute",
    "meaning": "を代わりに使う 代用品、代理人",
    "choices": [
      "を代わりに使う 代用品、代理人",
      "最新〔最近〕の",
      "代理（店、政府などの機関",
      "を持続させる、を支える >sustained持続した"
    ],
    "answer": 0,
    "example": "This is an ideal substitute for sugar.",
    "translation": "これは砂糖の理想的な代用品だ。"
  },
  {
    "rank": 1419,
    "word": "agent",
    "meaning": "代理人〔業者",
    "choices": [
      "代理人〔業者",
      "程度、範囲",
      "を隠す",
      "the大気、雰囲気"
    ],
    "answer": 0,
    "example": "I booked my air ticket with a local travel agent.",
    "translation": "私は地元の旅行代理店で航空券を予約した。"
  },
  {
    "rank": 1420,
    "word": "agency",
    "meaning": "代理（店、政府などの機関",
    "choices": [
      "瞑想、通例［複］熟考on",
      "保険料、割増料金 高級な",
      "指針、目標",
      "代理（店、政府などの機関"
    ],
    "answer": 3,
    "example": "She works for a government agency.",
    "translation": "彼女は政府の機関で働いている。"
  },
  {
    "rank": 1421,
    "word": "sufficient",
    "meaning": "十分なfor（≒enough",
    "choices": [
      "を否定する、と矛盾する",
      "単に、名詞句の前で単なる",
      "十分なfor（≒enough",
      "莫大な、巨大な"
    ],
    "answer": 2,
    "example": "Be sure to get sufficient sleep, otherwise you will be sleepy at school.",
    "translation": "十分な睡眠をとるようにしなさい，そうしないと学校で眠くなるよ。"
  },
  {
    "rank": 1422,
    "word": "adequate",
    "meaning": "質・量が十分な、適切な",
    "choices": [
      "質・量が十分な、適切な",
      "伝統、慣習",
      "を脅迫する、をおびやかす",
      "保険"
    ],
    "answer": 0,
    "example": "There hasn't been enough rain to provide an adequate supply of water.",
    "translation": "十分な水を供給するほどの雨が降っていない。"
  },
  {
    "rank": 1423,
    "word": "transfer",
    "meaning": "を移動させる、を振り込む",
    "choices": [
      "を移動させる、を振り込む",
      "守る",
      "逃げる を免れる 逃亡",
      "調理法、秘訣"
    ],
    "answer": 0,
    "example": "I’m going to transfer to a different section of the company.",
    "translation": "私は会社の別の部門に異動する予定だ。"
  },
  {
    "rank": 1424,
    "word": "transition",
    "meaning": "移り変わり、過渡期",
    "choices": [
      "内部の、精神的な，内面の",
      "統治者、定規",
      "を加速する、を促進する",
      "移り変わり、過渡期"
    ],
    "answer": 3,
    "example": "The transition to the new system was very smooth.",
    "translation": "新システムへの移行は非常にスムーズだった。"
  },
  {
    "rank": 1425,
    "word": "artistic",
    "meaning": "芸術の",
    "choices": [
      "芸術の",
      "同僚、同等の人 見にくいので凝視するat",
      "侵入、侵略",
      "うわさ"
    ],
    "answer": 0,
    "example": "She’s very artistic and designs all her own clothes.",
    "translation": "彼女はとても芸術的で，自分の服をすべて自分でデザインする。"
  },
  {
    "rank": 1426,
    "word": "economical",
    "meaning": "経済的な、倹約する",
    "choices": [
      "を否定する、と矛盾する",
      "経済的な、倹約する",
      "湿気，湿度",
      "作物などを産出する、を生ずる 屈するto 収穫高"
    ],
    "answer": 1,
    "example": "It’s a very economical air conditioner; it costs very little to run.",
    "translation": "これはとても経済的なエアコンだ。稼働にほとんどお金がかからないのだ。"
  },
  {
    "rank": 1427,
    "word": "economics",
    "meaning": "経済学",
    "choices": [
      "を制限する、を閉じ込める",
      "平らな、パンクした 英アパート",
      "主として、第一に",
      "経済学"
    ],
    "answer": 3,
    "example": "I want to study economics at university.",
    "translation": "私は大学で経済学を学びたい。"
  },
  {
    "rank": 1428,
    "word": "means",
    "meaning": "手段、財力",
    "choices": [
      "手段、財力",
      "交渉する を交渉して取り決める",
      "訴える、魅力がある 魅力",
      "職業、the同業者集団"
    ],
    "answer": 0,
    "example": "The most common means of communication now is using chat on a smartphone.",
    "translation": "今，最も一般的なコミュニケーション手段は，スマートフォンのチャットを使うことだ。"
  },
  {
    "rank": 1429,
    "word": "convey",
    "meaning": "感情・思考などを伝える、を運ぶ",
    "choices": [
      "熱帯の",
      "を脅迫する、をおびやかす",
      "感情・思考などを伝える、を運ぶ",
      "事件などを調査する"
    ],
    "answer": 2,
    "example": "Facial expressions sometimes convey strong messages.",
    "translation": "顔の表情は時に強いメッセージを伝える。"
  },
  {
    "rank": 1430,
    "word": "package",
    "meaning": "パッケージ、小包 を荷造り〔包装〕する",
    "choices": [
      "パッケージ、小包 を荷造り〔包装〕する",
      "同盟国、to",
      "革新",
      "航海、船旅"
    ],
    "answer": 0,
    "example": "I’m expecting a package from my grandfather today.",
    "translation": "私は今日，祖父からの小包を待っています。"
  },
  {
    "rank": 1431,
    "word": "Christian",
    "meaning": "キリスト教徒 キリスト教の",
    "choices": [
      "を除去する、人から奪う 細長い一片",
      "政治・歴史上重要な時代",
      "キリスト教徒 キリスト教の",
      "手先の）技術、工芸"
    ],
    "answer": 2,
    "example": "Easter is part of Christian culture.",
    "translation": "イースターはキリスト教文化の一部だ。"
  },
  {
    "rank": 1432,
    "word": "solid",
    "meaning": "構造などがしっかりした、固体の",
    "choices": [
      "怠惰な、くつろいだ",
      "構造などがしっかりした、固体の",
      "割引 を割引する、話などを軽視〔無視〕する",
      "小道、進路"
    ],
    "answer": 1,
    "example": "His hypothesis is based on solid evidence.",
    "translation": "彼の仮説は確かな証拠に基づいている。"
  },
  {
    "rank": 1433,
    "word": "liquid",
    "meaning": "液体（の",
    "choices": [
      "を修正する、を改訂する",
      "液体（の",
      "熱望、野心",
      "空想的な、恋愛の"
    ],
    "answer": 1,
    "example": "The ice cream melted and became a liquid.",
    "translation": "アイスクリームは溶けて液状になった。"
  },
  {
    "rank": 1434,
    "word": "disguise",
    "meaning": "を隠す、を変装させる 見せかけ",
    "choices": [
      "任務、義務",
      "を隠す、を変装させる 見せかけ",
      "名声、評判",
      "気性、短気"
    ],
    "answer": 1,
    "example": "The man turned out to be a police officer in disguise.",
    "translation": "その男は変装した警察官だとわかった。"
  },
  {
    "rank": 1435,
    "word": "conceal",
    "meaning": "を隠す",
    "choices": [
      "動機、励み",
      "写真 写真を撮る を写真に撮る",
      "出来事、事件",
      "を隠す"
    ],
    "answer": 3,
    "example": "She concealed the information from me.",
    "translation": "彼女はその情報を私に隠した。"
  },
  {
    "rank": 1436,
    "word": "uncover",
    "meaning": "を暴露する",
    "choices": [
      "親切な行為、支持  を支持する",
      "残業 時間外の〔で",
      "を逆にする、を一変させる the逆 逆の",
      "を暴露する"
    ],
    "answer": 3,
    "example": "He hoped to uncover the truth.",
    "translation": "彼は真実を明らかにすることを望んでいた。"
  },
  {
    "rank": 1437,
    "word": "undergo",
    "meaning": "試練などを経験する、検査などを受ける underwent＞undergone",
    "choices": [
      "信頼、信仰（≒belief",
      "ハリケーン",
      "魅力的な",
      "試練などを経験する、検査などを受ける underwent＞undergone"
    ],
    "answer": 3,
    "example": "I need to undergo surgery on my foot.",
    "translation": "私は足の手術を受ける必要がある。"
  },
  {
    "rank": 1438,
    "word": "craft",
    "meaning": "手先の）技術、工芸",
    "choices": [
      "をまねる",
      "手先の）技術、工芸",
      "乗り物乗って",
      "用心深いto 警戒警報 に通報する"
    ],
    "answer": 1,
    "example": "Many traditional crafts are disappearing as time goes by.",
    "translation": "多くの伝統工芸は，時の経過とともに消えつつある。"
  },
  {
    "rank": 1439,
    "word": "sculpture",
    "meaning": "彫刻（作品",
    "choices": [
      "任命、会合の約束",
      "地域、地区",
      "彫刻（作品",
      "を更新する、を再開する"
    ],
    "answer": 2,
    "example": "There was a sculpture of the king in the center of the city.",
    "translation": "街の中心に王の彫像があった。"
  },
  {
    "rank": 1440,
    "word": "edit",
    "meaning": "を編集する、を修正する",
    "choices": [
      "十分に，完全に",
      "を編集する、を修正する",
      "感情・思考などを伝える、を運ぶ",
      "情熱"
    ],
    "answer": 1,
    "example": "Be sure to check and edit your report before you submit it.",
    "translation": "提出する前に，自分のレポートを必ずチェックし，修正しなさい。"
  },
  {
    "rank": 1441,
    "word": "revise",
    "meaning": "を修正する、を改訂する",
    "choices": [
      "を修正する、を改訂する",
      "を隠す、を変装させる 見せかけ",
      "２カ国語を話す（人",
      "小道、進路"
    ],
    "answer": 0,
    "example": "I need to revise my report because I have found a few mistakes.",
    "translation": "私はいくつか誤りを見つけたのでレポートを修正する必要がある。"
  },
  {
    "rank": 1442,
    "word": "greatly",
    "meaning": "大いに、非常に",
    "choices": [
      "親切な行為、支持  を支持する",
      "を引きつける、を雇う",
      "大いに、非常に",
      "処分するof を配置する"
    ],
    "answer": 2,
    "example": "We were greatly assisted by local volunteers.",
    "translation": "私たちは地元のボランティアに大いに助けられた。"
  },
  {
    "rank": 1443,
    "word": "leisure",
    "meaning": "暇、余暇",
    "choices": [
      "を罰する",
      "賛成するof 計画・考えなどを承認する",
      "社会的運動 運動を起こす",
      "暇、余暇"
    ],
    "answer": 3,
    "example": "Now that I’ve quit my part-time job, I have a lot more leisure time.",
    "translation": "今はもうアルバイトを辞めたので，私にはずっと多くの自由時間がある。"
  },
  {
    "rank": 1444,
    "word": "lazy",
    "meaning": "怠惰な、くつろいだ",
    "choices": [
      "熱心な、熱望してfor（≒anxious",
      "案内する、指導する 案内人〔書",
      "祝賀、複］おめでとう",
      "怠惰な、くつろいだ"
    ],
    "answer": 3,
    "example": "Last weekend, I was very lazy and did nothing.",
    "translation": "先週末，私はとても怠惰で何もしなかった。"
  },
  {
    "rank": 1445,
    "word": "apart",
    "meaning": "離れて、個々に",
    "choices": [
      "離れて、個々に",
      "死者や物を埋める",
      "経済的な、倹約する",
      "領土、知識・活動の領域"
    ],
    "answer": 0,
    "example": "The sisters are so similar that it is difficult to tell them apart.",
    "translation": "その姉妹は非常によく似ているので見分けるのが難しい。"
  },
  {
    "rank": 1446,
    "word": "equality",
    "meaning": "平等",
    "choices": [
      "平等",
      "を輸送する、人を別の場所〔時〕にいるような気持ちにさせる 交通手段",
      "腐敗する、老朽化する 腐敗",
      "堅い、厳格な"
    ],
    "answer": 0,
    "example": "Women are still fighting for equality in the workplace.",
    "translation": "女性はまだ職場における平等のために戦っている。"
  },
  {
    "rank": 1447,
    "word": "accessible",
    "meaning": "利用できる，手が届く、行ける",
    "choices": [
      "を強調する 事件・催し物などのハイライト",
      "利用できる，手が届く、行ける",
      "同情、共感",
      "する時はいつでも、常に"
    ],
    "answer": 1,
    "example": "Our office is easily accessible by train.",
    "translation": "私たちのオフィスは電車で容易に行ける。"
  },
  {
    "rank": 1448,
    "word": "utilize",
    "meaning": "物を利用〔活用〕する",
    "choices": [
      "偶然に、うっかり",
      "物や時間の長さ",
      "を取り付ける、を添付する",
      "物を利用〔活用〕する"
    ],
    "answer": 3,
    "example": "We will try to utilize technology to improve our services.",
    "translation": "当社はサービスを向上させるためにテクノロジーを活用するようにします。"
  },
  {
    "rank": 1449,
    "word": "exert",
    "meaning": "力などを用いる，行使する",
    "choices": [
      "力などを用いる，行使する",
      "を認める、の入場〔入学〕を認める",
      "を暴露する",
      "革、革製品 革製の"
    ],
    "answer": 0,
    "example": "The government had to exert a lot of pressure on the bank.",
    "translation": "政府はその銀行に大きな圧力を行使しなければならなかった。"
  },
  {
    "rank": 1450,
    "word": "negotiate",
    "meaning": "交渉する を交渉して取り決める",
    "choices": [
      "信頼、信仰（≒belief",
      "矛盾、逆説",
      "循環、流通",
      "交渉する を交渉して取り決める"
    ],
    "answer": 3,
    "example": "The employees negotiated a new contract with the managers.",
    "translation": "従業員は経営陣と新しい契約について交渉した。"
  },
  {
    "rank": 1451,
    "word": "consult",
    "meaning": "に相談する、辞書などを調べる",
    "choices": [
      "に相談する、辞書などを調べる",
      "を拒絶する",
      "彫刻（作品",
      "を魅了する"
    ],
    "answer": 0,
    "example": "I went to see a doctor about my ear infection.",
    "translation": "私は耳の感染症について医者に診てもらいに行った。"
  },
  {
    "rank": 1452,
    "word": "broad",
    "meaning": "広範囲に及ぶ、幅・面積の広い",
    "choices": [
      "問い合わせ、調査",
      "主として、第一に",
      "広範囲に及ぶ、幅・面積の広い",
      "を魅了する"
    ],
    "answer": 2,
    "example": "The meeting covered a broad range of issues.",
    "translation": "その会議は広い範囲の問題を扱った。"
  },
  {
    "rank": 1453,
    "word": "broadcast",
    "meaning": "放送 放送する broadcast＞broadcast",
    "choices": [
      "を輸送する、人を別の場所〔時〕にいるような気持ちにさせる 交通手段",
      "風景（画、全般的状況",
      "放送 放送する broadcast＞broadcast",
      "香り，におい"
    ],
    "answer": 2,
    "example": "The news is always broadcast at 9 o'clock in the evening.",
    "translation": "ニュースはいつも夜の9時に放送される。"
  },
  {
    "rank": 1454,
    "word": "critical",
    "meaning": "批判的なof、重大な",
    "choices": [
      "質・量が十分な、適切な",
      "気づいてof，that、意識的な",
      "批判的なof、重大な",
      "問い合わせ、調査"
    ],
    "answer": 2,
    "example": "This is a critical problem that we must solve.",
    "translation": "これは私たちが解決しなければならない重要な問題だ。"
  },
  {
    "rank": 1455,
    "word": "crisis",
    "meaning": "危機 ［複］crises",
    "choices": [
      "危機 ［複］crises",
      "器具、楽器",
      "規定、暗号",
      "をふく、を消し去る"
    ],
    "answer": 0,
    "example": "The financial crisis has affected many countries in Asia.",
    "translation": "金融危機はアジアの多くの国に影響を及ぼしている。"
  },
  {
    "rank": 1456,
    "word": "territory",
    "meaning": "領土、知識・活動の領域",
    "choices": [
      "親切な行為、支持  を支持する",
      "航行する 帆、航海",
      "作物などを産出する、を生ずる 屈するto 収穫高",
      "領土、知識・活動の領域"
    ],
    "answer": 3,
    "example": "Many birds have their own territory that others cannot enter.",
    "translation": "多くの鳥は，他の鳥が入れない自分の縄張りを持っている。"
  },
  {
    "rank": 1457,
    "word": "empire",
    "meaning": "帝国",
    "choices": [
      "開拓者、先駆者",
      "を引っ込める、預金を引き出す 退く withdrew＞withdrawn",
      "帝国",
      "を標準〔規格〕化する"
    ],
    "answer": 2,
    "example": "The Roman Empire covered most of Europe and parts of Asia and Africa.",
    "translation": "ローマ帝国はヨーロッパの大部分とアジア，アフリカの一部に及んだ。"
  },
  {
    "rank": 1458,
    "word": "ruler",
    "meaning": "統治者、定規",
    "choices": [
      "騒々しい",
      "統治者、定規",
      "本物の、信頼できる",
      "出口、退出 退出する"
    ],
    "answer": 1,
    "example": "The rulers tried hard to stay in control during the protests.",
    "translation": "支配者たちは抗議の間，懸命に統制を保とうと試みた。"
  },
  {
    "rank": 1459,
    "word": "distant",
    "meaning": "遠い、態度が冷やかな",
    "choices": [
      "名声、評判",
      "罰（金",
      "に下線を引く、を強調する",
      "遠い、態度が冷やかな"
    ],
    "answer": 3,
    "example": "You could see the distant mountains on the horizon.",
    "translation": "地平線に遠くの山々が見えるはずだ。"
  },
  {
    "rank": 1460,
    "word": "remote",
    "meaning": "距離・時間が遠く離れた",
    "choices": [
      "恐ろしい",
      "距離・時間が遠く離れた",
      "祝賀、複］おめでとう",
      "物や時間の長さ"
    ],
    "answer": 1,
    "example": "I live in a remote village in the mountains.",
    "translation": "私は遠く離れた山の中の村に住んでいる。"
  },
  {
    "rank": 1461,
    "word": "bride",
    "meaning": "花嫁、新婦",
    "choices": [
      "方言",
      "に対する修正to",
      "花嫁、新婦",
      "を指定するas、for"
    ],
    "answer": 2,
    "example": "The bride looked beautiful in her wedding dress.",
    "translation": "その花嫁はウエディングドレスを着て美しく見えた。"
  },
  {
    "rank": 1462,
    "word": "romantic",
    "meaning": "空想的な、恋愛の",
    "choices": [
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "才能などを育む、を養育する 里親の",
      "空想的な、恋愛の",
      "ささやくto ささやき"
    ],
    "answer": 2,
    "example": "Romantic love is a common theme in literature.",
    "translation": "恋愛は文学においてよくあるテーマだ。"
  },
  {
    "rank": 1463,
    "word": "controversial",
    "meaning": "論争を呼ぶ、論争の",
    "choices": [
      "残酷な、つらい",
      "論争を呼ぶ、論争の",
      "後者の、後半の the２つのうちの後者",
      "彫刻（作品"
    ],
    "answer": 1,
    "example": "The topic is quite controversial and shouldn’t be discussed in class.",
    "translation": "この話題はかなり論議を呼ぶので，クラスで議論すべきではない。"
  },
  {
    "rank": 1464,
    "word": "dispute",
    "meaning": "討論、紛争 を議論する",
    "choices": [
      "討論、紛争 を議論する",
      "話題、主題",
      "生じる、起因するfrom arose＞arisen",
      "を引っ込める、預金を引き出す 退く withdrew＞withdrawn"
    ],
    "answer": 0,
    "example": "The dispute between the workers and the management went on for weeks.",
    "translation": "労働者と経営陣の論争は何週間も続いた。"
  },
  {
    "rank": 1465,
    "word": "profession",
    "meaning": "職業、the同業者集団",
    "choices": [
      "繁栄",
      "連邦の",
      "候補（者、志願者",
      "職業、the同業者集団"
    ],
    "answer": 3,
    "example": "He joined the teaching profession as soon as he left university.",
    "translation": "彼は大学を出るとすぐに教職に就いた。"
  },
  {
    "rank": 1466,
    "word": "insight",
    "meaning": "洞察（力、見識",
    "choices": [
      "を編集する、を修正する",
      "たたく、打ち負かす beat＞beat(en) たたく",
      "洞察（力、見識",
      "を曲げる 曲がる、かがむ bent＞bent"
    ],
    "answer": 2,
    "example": "The book gave him some insight into the life in the Edo period.",
    "translation": "その本は，江戸時代の生活に対しての見識を彼に与えた。"
  },
  {
    "rank": 1467,
    "word": "exit",
    "meaning": "出口、退出 退出する",
    "choices": [
      "に同行する、を伴う",
      "出口、退出 退出する",
      "規定、暗号",
      "を批判する、を批評する"
    ],
    "answer": 1,
    "example": "Please use the exits at the back of the room.",
    "translation": "部屋の奥の出口を使ってください。"
  },
  {
    "rank": 1468,
    "word": "confine",
    "meaning": "を制限する、を閉じ込める",
    "choices": [
      "に対する修正to",
      "を制限する、を閉じ込める",
      "を証明する、を実演する",
      "賛成するof 計画・考えなどを承認する"
    ],
    "answer": 1,
    "example": "The storm confined them to the cottage.",
    "translation": "その嵐は彼らをその山小屋に閉じ込めた。"
  },
  {
    "rank": 1469,
    "word": "isolate",
    "meaning": "を孤立させるfrom",
    "choices": [
      "提唱者、支援者 を提唱する",
      "入場、参加（申し込み",
      "市民の、国内の",
      "を孤立させるfrom"
    ],
    "answer": 3,
    "example": "We need to isolate all the people who have the virus.",
    "translation": "私たちは，そのウイルスを持っているすべての人たちを隔離する必要がある。"
  },
  {
    "rank": 1470,
    "word": "highlight",
    "meaning": "を強調する 事件・催し物などのハイライト",
    "choices": [
      "を強調する 事件・催し物などのハイライト",
      "を逆にする、を一変させる the逆 逆の",
      "過失などを認める",
      "を挽く"
    ],
    "answer": 0,
    "example": "You can watch the highlights of the soccer game later tonight.",
    "translation": "あなたはそのサッカーの試合のハイライトを今夜遅くに見ることができる。"
  },
  {
    "rank": 1471,
    "word": "underline",
    "meaning": "に下線を引く、を強調する",
    "choices": [
      "返事をするto 返事",
      "に下線を引く、を強調する",
      "その結果（≒therefore",
      "を監視する モニター"
    ],
    "answer": 1,
    "example": "The Prime Minister 's speech underlined the importance of world peace.",
    "translation": "首相のスピーチは世界平和の重要性を強調した。"
  },
  {
    "rank": 1472,
    "word": "qualify",
    "meaning": "資格を持つfor、資格を得るasに資格を与えるfor",
    "choices": [
      "に相談する、辞書などを調べる",
      "慣習などに従う、規則などに適合するto",
      "資格を持つfor、資格を得るasに資格を与えるfor",
      "を魅了する"
    ],
    "answer": 2,
    "example": "I want to qualify as a high school teacher.",
    "translation": "高校教師の資格を取りたい。"
  },
  {
    "rank": 1473,
    "word": "rub",
    "meaning": "こする",
    "choices": [
      "駅のホーム、演壇",
      "こする",
      "会議、協議",
      "反対の the逆"
    ],
    "answer": 1,
    "example": "She rubbed her hands together to warm them up.",
    "translation": "彼女は手をこすり合わせて温めた。"
  },
  {
    "rank": 1474,
    "word": "deprive",
    "meaning": "人から奪うof",
    "choices": [
      "反逆 反乱を起こす",
      "人から奪うof",
      "を魅了する",
      "を編集する、を修正する"
    ],
    "answer": 1,
    "example": "Her anger deprived her of all reason.",
    "translation": "怒りは彼女からすべての理性を奪った。"
  },
  {
    "rank": 1475,
    "word": "strip",
    "meaning": "を除去する、人から奪う 細長い一片",
    "choices": [
      "を除去する、人から奪う 細長い一片",
      "毛、毛皮",
      "予定の）目的地",
      "をまねる"
    ],
    "answer": 0,
    "example": "The poster was stripped off the wall.",
    "translation": "そのポスターは壁からはがされた。"
  },
  {
    "rank": 1476,
    "word": "wage",
    "meaning": "賃金 運動などを起こす",
    "choices": [
      "気性、短気",
      "賃金 運動などを起こす",
      "をだます いかさま〔カンニング〕をする",
      "落ち着く〔かせる、定住する を解決する"
    ],
    "answer": 1,
    "example": "The wages at my part-time job are really low.",
    "translation": "私のアルバイトの賃金は本当に低い。"
  },
  {
    "rank": 1477,
    "word": "afterward(s)",
    "meaning": "あとで",
    "choices": [
      "細かく調べる、ざっと見る",
      "乗り物、伝達手段",
      "を助ける 助けるin",
      "あとで"
    ],
    "answer": 3,
    "example": "The meeting was so tiring that I went straight home afterward.",
    "translation": "打ち合わせがとても疲れるものだったので，そのあとまっすぐ家に帰った。"
  },
  {
    "rank": 1478,
    "word": "beforehand",
    "meaning": "前もって（≒in advance",
    "choices": [
      "前もって（≒in advance",
      "提唱者、支援者 を提唱する",
      "最新〔最近〕の",
      "分析 ［複］analyses"
    ],
    "answer": 0,
    "example": "If you can come to my house on Saturday, please tell me beforehand.",
    "translation": "土曜日に私の家に来られるなら，事前に私に言ってください。"
  },
  {
    "rank": 1479,
    "word": "sometime",
    "meaning": "いつか、そのうち",
    "choices": [
      "熱中、熱意",
      "規定、暗号",
      "いつか、そのうち",
      "キリスト教徒 キリスト教の"
    ],
    "answer": 2,
    "example": "I want to go abroad sometime in the future.",
    "translation": "いつかそのうち海外に行きたい。"
  },
  {
    "rank": 1480,
    "word": "forth",
    "meaning": "前へ、外へ",
    "choices": [
      "能力、容量",
      "を治療する 治療",
      "前へ、外へ",
      "宿泊施設、収容能力"
    ],
    "answer": 2,
    "example": "The arguments went back and forth for about an hour.",
    "translation": "その議論は１時間ほど行ったり来たりした。"
  },
  {
    "rank": 1481,
    "word": "frequent",
    "meaning": "頻繁な に頻繁に行く",
    "choices": [
      "千年 ［複］millennia",
      "を挿入する",
      "広告する，宣伝する",
      "頻繁な に頻繁に行く"
    ],
    "answer": 3,
    "example": "He’s a frequent customer at that restaurant.",
    "translation": "彼はそのレストランの常連客だ。"
  },
  {
    "rank": 1482,
    "word": "board",
    "meaning": "板、委員会",
    "choices": [
      "経済的な、倹約する",
      "を隠す、を変装させる 見せかけ",
      "それにもかかわらず",
      "板、委員会"
    ],
    "answer": 3,
    "example": "Would passengers kindly board the plane as we are ready to depart?",
    "translation": "出発の準備が整いましたので，乗客の皆様は飛行機にご搭乗いただけますか。"
  },
  {
    "rank": 1483,
    "word": "equivalent",
    "meaning": "同等の、相当する 同等のもの",
    "choices": [
      "ふりをする、装う",
      "同等の、相当する 同等のもの",
      "専門家集団、パネル",
      "動物の生息地"
    ],
    "answer": 1,
    "example": "One dollar was equivalent to 80 yen at that time.",
    "translation": "当時は１ドルが80円に相当した。"
  },
  {
    "rank": 1484,
    "word": "accommodation",
    "meaning": "宿泊施設、収容能力",
    "choices": [
      "単に、名詞句の前で単なる",
      "無頓着な、関係なくof",
      "本物の、心からの",
      "宿泊施設、収容能力"
    ],
    "answer": 3,
    "example": "We arranged some accommodation through an Internet website.",
    "translation": "私たちはインターネットのウェブサイトを通じて宿を手配した。"
  },
  {
    "rank": 1485,
    "word": "overnight",
    "meaning": "一晩中（の、一晩のうち（に",
    "choices": [
      "物を利用〔活用〕する",
      "診療所",
      "一晩中（の、一晩のうち（に",
      "専門家集団、パネル"
    ],
    "answer": 2,
    "example": "The video posted on social media made him famous overnight.",
    "translation": "SNSに投稿されたその動画は彼を一晩で有名にした。"
  },
  {
    "rank": 1486,
    "word": "establishment",
    "meaning": "設立、施設",
    "choices": [
      "職業、the同業者集団",
      "設立、施設",
      "湿気，湿度",
      "離れて、個々に"
    ],
    "answer": 1,
    "example": "The establishment of our company was in 1925.",
    "translation": "私たちの会社の創立は1925年だった。"
  },
  {
    "rank": 1487,
    "word": "wander",
    "meaning": "歩き回る、ぶらつく",
    "choices": [
      "を更新する 最新情報、アップデート",
      "拘束のない自由",
      "歩き回る、ぶらつく",
      "を誓う 誓約"
    ],
    "answer": 2,
    "example": "He wandered through the streets of Kyoto for a couple of hours.",
    "translation": "彼は京都の通りを2, 3時間歩き回った。"
  },
  {
    "rank": 1488,
    "word": "transform",
    "meaning": "を変化〔変形〕させる",
    "choices": [
      "を変化〔変形〕させる",
      "を雇う、方法などを使用する",
      "信頼できる",
      "劇的な、演劇の"
    ],
    "answer": 0,
    "example": "A little makeup can transform a person’s face.",
    "translation": "ちょっとした化粧が人の顔を変える。"
  },
  {
    "rank": 1489,
    "word": "transmit",
    "meaning": "を送る、情報などを伝える",
    "choices": [
      "を送る、情報などを伝える",
      "事業などを開始する、ロケットなどを打ち上げる 開始",
      "航行する 帆、航海",
      "生態系"
    ],
    "answer": 0,
    "example": "The tower transmits radio programs all over Western Japan.",
    "translation": "この電波塔は西日本全域にラジオ番組を送信する。"
  },
  {
    "rank": 1490,
    "word": "accompany",
    "meaning": "に同行する、を伴う",
    "choices": [
      "失業、失業者数",
      "通勤〔通学〕する",
      "に同行する、を伴う",
      "無実の，無罪の、無邪気な"
    ],
    "answer": 2,
    "example": "We accompanied the police officer to the police station.",
    "translation": "私たちは署まで警察官に同行した。"
  },
  {
    "rank": 1491,
    "word": "civil",
    "meaning": "市民の、国内の",
    "choices": [
      "市民の、国内の",
      "出口、退出 退出する",
      "手頃な価格の",
      "十分に，完全に"
    ],
    "answer": 0,
    "example": "We see it as our civil duty to keep the area clean.",
    "translation": "私たちはその地域を清潔に保つことを市民の義務と考えている。"
  },
  {
    "rank": 1492,
    "word": "comedy",
    "meaning": "喜劇",
    "choices": [
      "を挽く",
      "喜劇",
      "伝統、慣習",
      "を変える、を交換する スイッチ"
    ],
    "answer": 1,
    "example": "I saw a great comedy show on TV last night.",
    "translation": "昨夜テレビで素晴らしいコメディー番組を見た。"
  },
  {
    "rank": 1493,
    "word": "humor",
    "meaning": "ユーモア、機嫌",
    "choices": [
      "をだます いかさま〔カンニング〕をする",
      "考え、思いつき",
      "ユーモア、機嫌",
      "無傷の、手つかずで"
    ],
    "answer": 2,
    "example": "He has a great sense of humor and always makes people laugh.",
    "translation": "彼には素晴らしいユーモアのセンスがあり，いつも人々を笑わせてくれる。"
  },
  {
    "rank": 1494,
    "word": "tragedy",
    "meaning": "悲劇",
    "choices": [
      "宿泊施設、収容能力",
      "を取り除く、を安心させる",
      "印象、感動",
      "悲劇"
    ],
    "answer": 3,
    "example": "It was a terrible tragedy that so many people died in the accident.",
    "translation": "その事故で多くの人が亡くなったことは大変な悲劇だった。"
  },
  {
    "rank": 1495,
    "word": "fellow",
    "meaning": "仲間、やつ 仲間の",
    "choices": [
      "仲間、やつ 仲間の",
      "パッケージ、小包 を荷造り〔包装〕する",
      "委任、制作の）依頼",
      "高度，標高"
    ],
    "answer": 0,
    "example": "I get on really well with my fellow workers.",
    "translation": "私は同僚ととてもうまくやっている。"
  },
  {
    "rank": 1496,
    "word": "peer",
    "meaning": "同僚、同等の人 見にくいので凝視するat",
    "choices": [
      "旅行、行程（に要する時間",
      "同僚、同等の人 見にくいので凝視するat",
      "しそうにない、ありそうにない （⇔likely",
      "を批判する、を批評する"
    ],
    "answer": 1,
    "example": "He peered at my screen.",
    "translation": "彼は私のスクリーンをのぞき込んだ。"
  },
  {
    "rank": 1497,
    "word": "tuition",
    "meaning": "授業料、指導",
    "choices": [
      "革新",
      "授業料、指導",
      "害，損害 を害する",
      "勝利、偉業 勝利する"
    ],
    "answer": 1,
    "example": "This organization provides tuition for junior high school students.",
    "translation": "多くの大学生が中学生に指導を提供する。"
  },
  {
    "rank": 1498,
    "word": "dialect",
    "meaning": "方言",
    "choices": [
      "方言",
      "呼吸する",
      "あとで",
      "に反対する >opposed 反対する"
    ],
    "answer": 0,
    "example": "I have difficulty understanding the dialect of the people in the area.",
    "translation": "その地域の人の方言を理解するのに苦労している。"
  },
  {
    "rank": 1499,
    "word": "linguistic",
    "meaning": "言語の",
    "choices": [
      "を証明する、を実演する",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
      "言語の",
      "外科医"
    ],
    "answer": 2,
    "example": "Many people blame English for the reduction in linguistic diversity in the world.",
    "translation": "多くの人は，世界の言語多様性の減少を英語のせいにする。"
  },
  {
    "rank": 1500,
    "word": "bilingual",
    "meaning": "２カ国語を話す（人",
    "choices": [
      "賃金 運動などを起こす",
      "とを組み合わせるA with B、を兼ね備える 組み合わさる >combined 合計の",
      "遠征、探検隊",
      "２カ国語を話す（人"
    ],
    "answer": 3,
    "example": "She’s bilingual in Japanese and English.",
    "translation": "彼女は日本語と英語のバイリンガルだ。"
  },
  {
    "rank": 1501,
    "word": "noisy",
    "meaning": "騒々しい",
    "choices": [
      "代理（店、政府などの機関",
      "考え方，思考",
      "騒々しい",
      "言及する、を参照するto"
    ],
    "answer": 2,
    "example": "This coffee shop is so noisy that I cannot concentrate here.",
    "translation": "この喫茶店はとてもうるさいので，私はここで勉強できない。"
  },
  {
    "rank": 1502,
    "word": "bury",
    "meaning": "死者や物を埋める",
    "choices": [
      "賛成するof 計画・考えなどを承認する",
      "気分、雰囲気",
      "乱用、虐待 を乱用する",
      "死者や物を埋める"
    ],
    "answer": 3,
    "example": "The story is about some boys looking for buried treasure.",
    "translation": "その話は埋蔵された宝を探す少年たちに関するものだ。"
  },
  {
    "rank": 1503,
    "word": "favor",
    "meaning": "親切な行為、支持  を支持する",
    "choices": [
      "ひと続きの階段、階段の一段",
      "細菌、病原菌",
      "親切な行為、支持  を支持する",
      "気性、短気"
    ],
    "answer": 2,
    "example": "Could you do me a favor and buy some milk from the supermarket?",
    "translation": "お願いがあるのですが，スーパーで牛乳を買ってきてくれませんか。"
  },
  {
    "rank": 1504,
    "word": "gallery",
    "meaning": "美術館、ゴルフなどの観客",
    "choices": [
      "作物などを産出する、を生ずる 屈するto 収穫高",
      "Ａに…する",
      "美術館、ゴルフなどの観客",
      "広告する，宣伝する"
    ],
    "answer": 2,
    "example": "The gallery was holding an exhibition by a famous local artist.",
    "translation": "その美術館は地元の有名な芸術家の展覧会を開いていた。"
  },
  {
    "rank": 1505,
    "word": "permission",
    "meaning": "許可",
    "choices": [
      "を移動させる、を振り込む",
      "寮くだけて dorm とも",
      "主に，たいていは",
      "許可"
    ],
    "answer": 3,
    "example": "The school granted the student permission to be absent for two weeks.",
    "translation": "学校はその生徒に2週間欠席する許可を与えた。"
  },
  {
    "rank": 1506,
    "word": "authority",
    "meaning": "権威、権限",
    "choices": [
      "案内する、指導する 案内人〔書",
      "を監視する モニター",
      "理性的な、合理的な",
      "権威、権限"
    ],
    "answer": 3,
    "example": "The local authorities decided to build a new library.",
    "translation": "地方当局は新しい図書館を建設することを決定した。"
  },
  {
    "rank": 1507,
    "word": "admire",
    "meaning": "を賞賛する、に感心する",
    "choices": [
      "平等",
      "を賞賛する、に感心する",
      "を指定するas、for",
      "最大限（の"
    ],
    "answer": 1,
    "example": "I really admire her for her hard work and dedication.",
    "translation": "私は，その努力と献身があるので彼女を本当に尊敬している。"
  },
  {
    "rank": 1508,
    "word": "congratulation",
    "meaning": "祝賀、複］おめでとう",
    "choices": [
      "見ること、景色",
      "不利益、不利（な点",
      "本物の、心からの",
      "祝賀、複］おめでとう"
    ],
    "answer": 3,
    "example": "Congratulations on passing your examinations.",
    "translation": "試験合格おめでとう。"
  },
  {
    "rank": 1509,
    "word": "sympathy",
    "meaning": "同情、共感",
    "choices": [
      "後者の、後半の the２つのうちの後者",
      "を経由して（≒by way of、によって（≒by means of",
      "同情、共感",
      "企業、株式会社"
    ],
    "answer": 2,
    "example": "I have sympathy for him because I have experienced similar situations.",
    "translation": "似たような状況を経験したことがあるので，私は彼に同情している。"
  },
  {
    "rank": 1510,
    "word": "affordable",
    "meaning": "手頃な価格の",
    "choices": [
      "手頃な価格の",
      "同盟国、to",
      "花嫁、新婦",
      "前もって（≒in advance"
    ],
    "answer": 0,
    "example": "It’s a good car and quite affordable.",
    "translation": "それはよい車で，とてもお手頃だ。"
  },
  {
    "rank": 1511,
    "word": "faculty",
    "meaning": "能力、学部",
    "choices": [
      "ポキンと折れる をポキンと折る",
      "するのを断るto do、を断る ゴミ",
      "罰（金",
      "能力、学部"
    ],
    "answer": 3,
    "example": "I want to join the faculty of science and engineering at university.",
    "translation": "大学の理工学部に入りたい。"
  },
  {
    "rank": 1512,
    "word": "calculation",
    "meaning": "計算、推定",
    "choices": [
      "かなり、公正に",
      "計算、推定",
      "驚くほど（に、文修飾驚いたことに",
      "を誓う 誓約"
    ],
    "answer": 1,
    "example": "By my calculations, we should arrive at about 3 o’clock.",
    "translation": "私の計算では，私たちは3時ごろに到着するはずだ。"
  },
  {
    "rank": 1513,
    "word": "latest",
    "meaning": "最新〔最近〕の",
    "choices": [
      "最新〔最近〕の",
      "本物の、信頼できる",
      "を取り付ける、をインストールする",
      "千年 ［複］millennia"
    ],
    "answer": 0,
    "example": "We report all of the latest news from around the world.",
    "translation": "我々は世界中の最新ニュースを報道している。"
  },
  {
    "rank": 1514,
    "word": "principle",
    "meaning": "原理、原則",
    "choices": [
      "原理、原則",
      "割引 を割引する、話などを軽視〔無視〕する",
      "人工知能（artificial intelligenceの略",
      "接待、受付"
    ],
    "answer": 0,
    "example": "I understand the basic principles of economics but no more.",
    "translation": "私は経済学の基本原則を理解しているが，それ以上はわからない。"
  },
  {
    "rank": 1515,
    "word": "nevertheless",
    "meaning": "それにもかかわらず",
    "choices": [
      "状況などが厳しい、不快な",
      "を検査する",
      "奇跡",
      "それにもかかわらず"
    ],
    "answer": 3,
    "example": "I didn’t feel well; nevertheless I went to school.",
    "translation": "私は気分が悪かった，それでも私は学校に行った。"
  },
  {
    "rank": 1516,
    "word": "nonetheless",
    "meaning": "それにもかかわらず",
    "choices": [
      "それにもかかわらず",
      "を認める、の入場〔入学〕を認める",
      "倫理の、道義にかなった",
      "人から奪うof"
    ],
    "answer": 0,
    "example": "The meeting was boring, but important nonetheless.",
    "translation": "その会議は退屈だったが，それでも重要なものだった。"
  },
  {
    "rank": 1517,
    "word": "genius",
    "meaning": "天才、才能",
    "choices": [
      "名誉、敬意 を尊敬する",
      "を指定するas、for",
      "天才、才能",
      "摂取（量、燃料などの取り入れ"
    ],
    "answer": 2,
    "example": "He is a genius at mathematics.",
    "translation": "彼は数学の天才だ。"
  },
  {
    "rank": 1518,
    "word": "scratch",
    "meaning": "ひっかき傷 ひっかく",
    "choices": [
      "難民",
      "企業、株式会社",
      "ひっかき傷 ひっかく",
      "をまねる"
    ],
    "answer": 2,
    "example": "The cat scratched me when I tried to stroke it.",
    "translation": "その猫は，私が撫でようとしたら引っかいてきた。"
  },
  {
    "rank": 1519,
    "word": "stain",
    "meaning": "についた汚れon を汚す",
    "choices": [
      "近所，地域",
      "についた汚れon を汚す",
      "危機 ［複］crises",
      "外見上は、文修飾でどうやら"
    ],
    "answer": 1,
    "example": "I spilled red wine on the carpet and stained it.",
    "translation": "カーペットに赤ワインをこぼして汚してしまった。"
  },
  {
    "rank": 1520,
    "word": "guide",
    "meaning": "案内する、指導する 案内人〔書",
    "choices": [
      "こする",
      "専門的〔厳密〕に言うと、技術的には",
      "する時はいつでも、常に",
      "案内する、指導する 案内人〔書"
    ],
    "answer": 3,
    "example": "I will guide you around the town.",
    "translation": "私が君にその町を案内するよ。"
  },
  {
    "rank": 1521,
    "word": "guideline",
    "meaning": "指針、目標",
    "choices": [
      "複数扱い職員，社員、単複両扱い人事部",
      "困難な、丈夫な",
      "同情、共感",
      "指針、目標"
    ],
    "answer": 3,
    "example": "The group set guidelines for healthy eating habits.",
    "translation": "その団体は健康的な食生活の指針を設定した。"
  },
  {
    "rank": 1522,
    "word": "conceive",
    "meaning": "を思いつく、だと思う 想像するof",
    "choices": [
      "を思いつく、だと思う 想像するof",
      "年1回の、1年間の",
      "を舗装する通例be -d",
      "移住、移動"
    ],
    "answer": 0,
    "example": "As I got older, I couldn't conceive of the idea of not working.",
    "translation": "年をとるにつれ，働かないという考えを想像できなくなった。"
  },
  {
    "rank": 1523,
    "word": "fantasy",
    "meaning": "空想、幻想",
    "choices": [
      "罪を犯す、真剣にに取り組む",
      "乗り物、伝達手段",
      "原始的な、原始の",
      "空想、幻想"
    ],
    "answer": 3,
    "example": "His story sounds like a fantasy.",
    "translation": "彼の話は空想のように聞こえる。"
  },
  {
    "rank": 1524,
    "word": "cheat",
    "meaning": "をだます いかさま〔カンニング〕をする",
    "choices": [
      "Ａに…する",
      "矛盾、逆説",
      "正直な，誠実な、率直な",
      "をだます いかさま〔カンニング〕をする"
    ],
    "answer": 3,
    "example": "The teacher caught the boy cheating in an exam.",
    "translation": "先生はその少年が試験でカンニングしているのを見つけた。"
  },
  {
    "rank": 1525,
    "word": "suspect",
    "meaning": "だと思うthat、を疑う 容疑者",
    "choices": [
      "だと思うthat、を疑う 容疑者",
      "器具、楽器",
      "思いがけない",
      "投票で）選ぶ"
    ],
    "answer": 0,
    "example": "The police suspect that the robber had help.",
    "translation": "警察はその強盗が手助けを受けたと疑っている。"
  },
  {
    "rank": 1526,
    "word": "fully",
    "meaning": "十分に，完全に",
    "choices": [
      "喜劇",
      "十分に，完全に",
      "授業料、指導",
      "スキャンダル，醜聞"
    ],
    "answer": 1,
    "example": "I didn’t fully understand what he was saying.",
    "translation": "私は彼が何を言っているのか十分に理解できなかった。"
  },
  {
    "rank": 1527,
    "word": "warn",
    "meaning": "に警告する",
    "choices": [
      "人に思い出させる",
      "に警告する",
      "を構成する、を作曲する",
      "子孫"
    ],
    "answer": 1,
    "example": "He warned us not to enter the room.",
    "translation": "彼は我々に部屋に入らないようにと警告した。"
  },
  {
    "rank": 1528,
    "word": "AI",
    "meaning": "人工知能（artificial intelligenceの略",
    "choices": [
      "宿泊施設、収容能力",
      "締切",
      "人工知能（artificial intelligenceの略",
      "細菌、病原菌"
    ],
    "answer": 2,
    "example": "The company is trying to develop ways of using AI.",
    "translation": "その会社はAIを使う方法を開発しようとしている。"
  },
  {
    "rank": 1529,
    "word": "nutrition",
    "meaning": "栄養（物、摂取",
    "choices": [
      "革、革製品 革製の",
      "をくつろがせる くつろぐ >relaxingほっとする",
      "栄養（物、摂取",
      "駅のホーム、演壇"
    ],
    "answer": 2,
    "example": "Some people think that there is very little nutrition in lettuce.",
    "translation": "レタスには栄養がほとんどないと考える人もいる。"
  },
  {
    "rank": 1530,
    "word": "spin",
    "meaning": "回転する、頭が混乱する を回転させる",
    "choices": [
      "回転する、頭が混乱する を回転させる",
      "宗教的）儀式、日常の習慣",
      "色などがあせる、衰える",
      "情熱"
    ],
    "answer": 0,
    "example": "My head was spinning after I heard the news.",
    "translation": "そのニュースを聞いて，私の頭は混乱していました。"
  },
  {
    "rank": 1531,
    "word": "innovation",
    "meaning": "革新",
    "choices": [
      "を罰する",
      "見ること、景色",
      "革新",
      "端、ふち"
    ],
    "answer": 2,
    "example": "The company is known for its innovation and style.",
    "translation": "この会社はその革新性とスタイルで知られている。"
  },
  {
    "rank": 1532,
    "word": "dramatic",
    "meaning": "劇的な、演劇の",
    "choices": [
      "を監督する，を監視する",
      "歩行者",
      "劇的な、演劇の",
      "許可"
    ],
    "answer": 2,
    "example": "The movie was really dramatic and I couldn’t stop watching it.",
    "translation": "その映画は本当にドラマチックで，見るのを止められなかった。"
  },
  {
    "rank": 1533,
    "word": "settle",
    "meaning": "落ち着く〔かせる、定住する を解決する",
    "choices": [
      "型 を形成する",
      "落ち着く〔かせる、定住する を解決する",
      "驚くほど（に、文修飾驚いたことに",
      "2学期制の学期"
    ],
    "answer": 1,
    "example": "We decided to settle down in a nice quiet village.",
    "translation": "私たちは素敵な静かな村に定住することにした。"
  },
  {
    "rank": 1534,
    "word": "shelter",
    "meaning": "避難（所、住まい を保護する",
    "choices": [
      "前の the２つのうちの前者",
      "残酷な、つらい",
      "避難（所、住まい を保護する",
      "傑出した、目立った"
    ],
    "answer": 2,
    "example": "The government wants to open a shelter for refugees in the city.",
    "translation": "政府は市内に難民のための避難所を開設したいと考えている。"
  },
  {
    "rank": 1535,
    "word": "dormitory",
    "meaning": "寮くだけて dorm とも",
    "choices": [
      "寮くだけて dorm とも",
      "風景（画、全般的状況",
      "繊細な、精巧な",
      "問い合わせ、調査"
    ],
    "answer": 0,
    "example": "My university is far from my home, so I live in the dormitory.",
    "translation": "大学は家から遠いので，私は寮に住んでいます。"
  },
  {
    "rank": 1536,
    "word": "flat",
    "meaning": "平らな、パンクした 英アパート",
    "choices": [
      "平らな、パンクした 英アパート",
      "必死の、絶望的な",
      "思いがけない",
      "を浸す、を吸収するup 浸る"
    ],
    "answer": 0,
    "example": "He lives in a flat in London.",
    "translation": "彼はロンドンのアパートに住んでいる。"
  },
  {
    "rank": 1537,
    "word": "spoil",
    "meaning": "を台なしにする、を甘やかす",
    "choices": [
      "プロフィール、横顔 の概略を示す",
      "を台なしにする、を甘やかす",
      "現在（は",
      "を蘇生させる、を復活させる 生き返る"
    ],
    "answer": 1,
    "example": "She really spoils her child and it will cause problems later.",
    "translation": "彼女は本当に子供を甘やかしており，のちに問題になるだろう。"
  },
  {
    "rank": 1538,
    "word": "employ",
    "meaning": "を雇う、方法などを使用する",
    "choices": [
      "物を利用〔活用〕する",
      "を雇う、方法などを使用する",
      "を思い出す、を呼び戻す",
      "言語の"
    ],
    "answer": 1,
    "example": "The company employs around 200 people.",
    "translation": "その会社は約200人の人を雇っている。"
  },
  {
    "rank": 1539,
    "word": "unemployment",
    "meaning": "失業、失業者数",
    "choices": [
      "害，損害 を害する",
      "明るい、頭のよい",
      "失業、失業者数",
      "報酬、褒美 に報いる"
    ],
    "answer": 2,
    "example": "The unemployment rate has dropped thanks to the new policy.",
    "translation": "新しい政策のおかげで失業率が下がった。"
  },
  {
    "rank": 1540,
    "word": "recruit",
    "meaning": "新人、を新規採用する",
    "choices": [
      "不可欠な、生命の",
      "生物学",
      "乱用、虐待 を乱用する",
      "新人、を新規採用する"
    ],
    "answer": 3,
    "example": "The company plans to recruit about 10 extra engineers this year.",
    "translation": "その会社は今年，エンジニアを追加で約10名採用することを計画している。"
  },
  {
    "rank": 1541,
    "word": "unexpected",
    "meaning": "思いがけない",
    "choices": [
      "に忠告〔助言〕する",
      "思いがけない",
      "見ること、景色",
      "最近、新たに"
    ],
    "answer": 1,
    "example": "The novelist always gives his readers an unexpected surprise.",
    "translation": "その小説家はいつも読者に予想外の驚きを与えてくれる。"
  },
  {
    "rank": 1542,
    "word": "workforce",
    "meaning": "労働力（≒labor force、通例the総労働人口",
    "choices": [
      "労働力（≒labor force、通例the総労働人口",
      "傑出した、目立った",
      "を批判する、を批評する",
      "重要なことには、重大に"
    ],
    "answer": 0,
    "example": "Due to the aging population, Japan's workforce is shrinking rapidly.",
    "translation": "高齢化する人口により，日本の労働人口は急速に減少している。"
  },
  {
    "rank": 1543,
    "word": "overtime",
    "meaning": "残業 時間外の〔で",
    "choices": [
      "統治者、定規",
      "残業 時間外の〔で",
      "気分、雰囲気",
      "ソフトウェア"
    ],
    "answer": 1,
    "example": "I get paid for all the overtime that I do at my company.",
    "translation": "私は，私が会社でするすべての残業に対して報酬をもらっている。"
  },
  {
    "rank": 1544,
    "word": "microbe",
    "meaning": "微生物、細菌",
    "choices": [
      "広告advertisementの短縮形",
      "微生物、細菌",
      "器具、楽器",
      "を逮捕する 逮捕"
    ],
    "answer": 1,
    "example": "The exposure to a variety of microbes helps humans shape their immune system.",
    "translation": "多様な細菌にさらされることが人間が免疫系を形成する助けになる。"
  },
  {
    "rank": 1545,
    "word": "germ",
    "meaning": "細菌、病原菌",
    "choices": [
      "力などを用いる，行使する",
      "気が進まない（⇔ready",
      "商業の コマーシャル",
      "細菌、病原菌"
    ],
    "answer": 3,
    "example": "It is amazing how many germs grow in your bathroom.",
    "translation": "浴室でどれだけの細菌が繁殖するかは驚きです。"
  },
  {
    "rank": 1546,
    "word": "rapid",
    "meaning": "急な、速い",
    "choices": [
      "を魅了する",
      "報酬、褒美 に報いる",
      "許可",
      "急な、速い"
    ],
    "answer": 3,
    "example": "There was a rapid rise in the price of oil.",
    "translation": "石油価格が急速に上昇した。"
  },
  {
    "rank": 1547,
    "word": "swift",
    "meaning": "即座の、速い",
    "choices": [
      "論争を呼ぶ、論争の",
      "もともと",
      "即座の、速い",
      "を見落とす、を大目に見る"
    ],
    "answer": 2,
    "example": "I received a very swift response from the company regarding my complaint.",
    "translation": "その会社から私の苦情について非常に迅速な返答を受けた。"
  },
  {
    "rank": 1548,
    "word": "burst",
    "meaning": "破裂する、burst out …ingで突然…し始める burst＞burst",
    "choices": [
      "周期、循環 循環する",
      "人に思い出させる",
      "破裂する、burst out …ingで突然…し始める burst＞burst",
      "傷つきやすい、攻撃を受けやすい"
    ],
    "answer": 2,
    "example": "The small child started to cry when the balloon burst.",
    "translation": "風船が割れた時，その小さな子供は泣き出した。"
  },
  {
    "rank": 1549,
    "word": "feedback",
    "meaning": "反応、感想",
    "choices": [
      "内部の、室内の 内部",
      "反応、感想",
      "ゆるい、解き放たれて",
      "祈る"
    ],
    "answer": 1,
    "example": "We regularly collect feedback on our products from our customers.",
    "translation": "私たちは定期的に顧客から製品に対するフィードバックを集めている。"
  },
  {
    "rank": 1550,
    "word": "meditation",
    "meaning": "瞑想、通例［複］熟考on",
    "choices": [
      "仲間、やつ 仲間の",
      "植民地、群棲〔群生",
      "状況などが厳しい、不快な",
      "瞑想、通例［複］熟考on"
    ],
    "answer": 3,
    "example": "I have started to take meditation classes to help me relax.",
    "translation": "リラックスできるように，私は瞑想教室に通い始めました。"
  },
  {
    "rank": 1551,
    "word": "snap",
    "meaning": "ポキンと折れる をポキンと折る",
    "choices": [
      "社会的運動 運動を起こす",
      "ポキンと折れる をポキンと折る",
      "本質的に、文修飾基本的には",
      "離れて、個々に"
    ],
    "answer": 1,
    "example": "He snapped the cookie in half for the two children.",
    "translation": "彼はその2人の子供のためにそのクッキーを半分に割った。"
  },
  {
    "rank": 1552,
    "word": "merely",
    "meaning": "単に、名詞句の前で単なる",
    "choices": [
      "単に、名詞句の前で単なる",
      "重い物を引きずる のろのろと進む",
      "代理（店、政府などの機関",
      "かなり、公正に"
    ],
    "answer": 0,
    "example": "She didn't say anything, but merely smiled at the reporter.",
    "translation": "彼女は何も言わなかったが，ただその記者に微笑んだ。"
  }
];
