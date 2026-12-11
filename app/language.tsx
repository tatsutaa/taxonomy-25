"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

export type Language =
  | "zh"
  | "es"
  | "en"
  | "hi"
  | "ar"
  | "bn"
  | "pt"
  | "ru"
  | "ja"
  | "fr"
  | "ur"
  | "id"
  | "de";

export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: "zh", label: "中文" },
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ar", label: "العربية" },
  { code: "bn", label: "বাংলা" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "ja", label: "日本語" },
  { code: "fr", label: "Français" },
  { code: "ur", label: "اردو" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "de", label: "Deutsch" },
];

const LANGUAGE_STORAGE_KEY = "site_language";
const LANGUAGE_CHANGE_EVENT = "site-language-change";

const messages = {
  ja: {
    siteTitle: "万物体系化計画",
    homeIntro: "～万物を地図に！～",
    festivalSection: "文化祭用",
    otherSection: "その他",
    ticketLink: "整理券の発行はこちら！",
    ticketLinkDescription: "スマホで待ち人数を確認できます",
    playLink: "的当てゲームをプレイ！",
    playLinkDescription: "名前を入力してリアルタイム加算スタート",
    rankingLink: "点数のランキングはこちら！",
    rankingLinkDescription: "高得点を目指して1位に君臨しよう",
    newsLink: "世界のニュースを見てみよう！",
    newsLinkDescription: "最新のニュースをチェックしよう",
    academicLink: "学問の世界を覗いてみよう！",
    academicLinkDescription: "学問の世界を覗いてみよう",
    staffLink: "店員・管理者はこちら",
    staffDescription: "整理券・ランキング管理画面",
    adminLink: "管理画面へ →",
    ticketPageTitle: "🍿 お客様用 整理券画面",
    ticketNumber: "{num}番",
    currentlyCalling: "現在お呼び出し中の番号",
    none: "なし",
    soundOn: "🔔 呼び出し音: 有効",
    soundOff: "🔕 呼び出し音: 無効",
    soundEnabledHint: "順番が来るとチャイムが鳴ります",
    soundDisabledHint: "音を鳴らすにはONにしてください",
    issueTicket: "整理券を発券する",
    yourTicket: "あなたの整理券番号",
    yourTurn: "📢 あなたの順番です！窓口へどうぞ！",
    otherTurn: "他の番号をお呼び出し中です。しばらくお待ちください。",
    waitingForCall: "呼び出し開始までそのままお待ちください。",
    cancelTicket: "整理券を取り消す",
    confirmCancelTicket: "この整理券を取り消しますか？",
    allTicketsToday: "📋 本日発券済みのすべての番号",
    noTicketsIssued: "まだ発券されていません",
    audioPermissionError: "❌ 画面を一度タップしてからもう一度お試しください。",
    shootingTitle: "🔫 リアルタイム・的当てマシン",
    shootingIntro: "複数人が同時にアクセスしてそれぞれのゲームを遊べます",
    playerNamePlaceholder: "プレイヤー名を入力...",
    prepareGame: "🎯 ゲームを準備する",
    enterNameAlert: "名前を入力してください",
    gameStartError: "ゲーム開始エラー:",
    connectionFailed: "接続に失敗しました。",
    authProviderSetupRequired: "Firebase ConsoleでAuthenticationを初期化し、匿名認証を有効にしてください。",
    targetConfirmStart: "参加者画面の準備ができたらゲームを開始してください。",
    targetStartButton: "ゲーム開始",
    cancel: "キャンセル",
    connectedPlaying: "● 接続中 - PLAYING",
    playerSuffix: "選手",
    currentScore: "現在のスコア",
    points: "点",
    finishAndSave: "🏁 ゲームを終了してランキングに保存",
    saveScoreSuccess: "🎉 {name}さんのスコア（{score}点）をランキングに保存しました！",
    saveRankingError: "ランキング保存エラー:",
    rankingTitle: "🎯 シューティングランキング",
    rankingDescription: "同じ名前の挑戦データも上書きされずにすべて集計されます",
    noRankingData: "データがまだありません。",
    adminTitle: "🔐 管理者認証",
    authChecking: "認証状態を確認しています...",
    email: "メールアドレス",
    emailPlaceholder: "管理者メールアドレス",
    password: "パスワード",
    passwordPlaceholder: "パスワード",
    login: "管理者としてログイン",
    logout: "🚪 ログアウト",
    noAdminPermission: "このアカウントには管理者権限がありません。",
    missingAdminUid: "管理者UIDが設定されていません。運用担当にお問い合わせください。",
    loginFailed: "メールアドレスまたはパスワードを確認してください。",
    adminBoard: "管理ボード",
    activeTicketCount: "総発券枚数（現在有効）",
    ticketCount: "{count} 枚",
    callingCount: "現在呼び出し中の数",
    groups: "組",
    cancelledNumbers: "❌ お客様がキャンセルした番号（抜け番）:",
    calledBadgeLegend: "📊 発行済みバッジ一覧（緑が現在呼び出し中）",
    notIssued: "未発券",
    invalidTicketAlert: "存在する正しい発券済み番号を指定してください",
    confirmUndoCall: "{num}番の呼び出しを取り消しますか？",
    cannotUndoCalledTicket: "呼び出し中の番号は発券取り消しできません。先に呼び出しを取り消してください。",
    confirmUndoIssue: "「{num}番」の発券を取り消します。この番号を持っているお客様の画面は自動的に「未発券」に戻ります。よろしいですか？",
    noUncalledTickets: "呼び出していない発券済み番号がありません。",
    confirmResetTickets: "全ての整理券データを完全にリセットしますか？（※ランキングは消えません）",
    confirmResetRanking: "🏆 シューティングゲームのランキングデータを全て削除し、完全にリセットしますか？（※整理券データは消えません）",
    rankingResetDone: "🗑️ ランキングを完全にリセットしました！",
    cancelledNone: "なし",
    issuedTicketsHeader: "📋 発行済みバッジ一覧（緑が現在呼び出し中）",
    numberOperations: "📋 各番号の操作（三択リスト）",
    noIssuedNumbers: "発券された番号はありません",
    call: "呼出",
    undoCall: "呼出取消",
    undoIssue: "発券取消",
    callNext: "📢 次の連番を呼び出す",
    resetRankingButton: "🏆 シューティングゲームのランキングのみを全リセット",
    resetTicketsButton: "🛠️ 整理券データを全リセット",
    newsTitle: "世界のニュース",
    newsSourcesLoading: "配信元一覧を読み込み中…",
    newsCountryFilter: "国で絞り込む：",
    newsSourcesRegistered: "登録配信元",
    newsCountryGoogleNews: "この国の記事はGoogle News RSSから取得します。",
    newsLoading: "ニュースを読み込み中…",
    newsNone: "ニュースがありません。",
    newsSourceError: "ニュース配信元を取得できませんでした。",
    newsFetchError: "ニュースを取得できませんでした。",
    newsListLabel: "ニュース一覧",
    newsSourceSite: "配信元サイト",
    newsReadArticle: "記事を読む ↗",
    academicArchive: "Academic Archive",
    academicFolderMissing: "記事フォルダが見つかりませんでした。",
    academicArticleCount: "全 {count} 記事",
    academicTitle: "学術記事・ノート一覧",
    academicDescription: "カテゴリフォルダをクリックすると下位の記事やサブフォルダが展開されます。",
    academicNone: "記事がまだありません。",
    academicSearchPlaceholder: "タイトルやカテゴリ名で記事を検索...",
    academicSearchClear: "検索をクリア",
    academicSearchNoResult: "「{query}」に一致する記事は見つかりませんでした。",
    academicRead: "読む →",
    articleList: "記事一覧",
    articleBreadcrumb: "パンくずリスト",
    backToArticleList: "← 一覧へ戻る",
    articleItemUnit: "件",
  },
  en: {
    siteTitle: "Systematization Plan of All Things",
    homeIntro: "~Mapping all things!~",
    festivalSection: "Cultural Festival",
    otherSection: "Other",
    ticketLink: "Get a Queue Ticket",
    ticketLinkDescription: "Check the current queue on your phone",
    playLink: "Play the Target Game",
    playLinkDescription: "Enter your name to start tracking your score live",
    rankingLink: "View the Leaderboard",
    rankingLinkDescription: "Aim for a high score and take the top spot",
    newsLink: "Check the Latest News",
    newsLinkDescription: "Stay updated with the latest news",
    academicLink: "Explore the World of Academia",
    academicLinkDescription: "Take a peek into the world of academia",
    staffLink: "Staff and Administrators",
    staffDescription: "Ticket and leaderboard management",
    adminLink: "Open Admin →",
    ticketPageTitle: "🍿 Visitor Queue Ticket",
    ticketNumber: "No. {num}",
    currentlyCalling: "Now Calling",
    none: "None",
    soundOn: "🔔 Call chime: On",
    soundOff: "🔕 Call chime: Off",
    soundEnabledHint: "A chime will play when it is your turn",
    soundDisabledHint: "Turn on sound to hear your call",
    issueTicket: "Get a Queue Ticket",
    yourTicket: "Your Ticket Number",
    yourTurn: "📢 It is your turn! Please go to the counter.",
    otherTurn: "Another number is being called. Please wait.",
    waitingForCall: "Please wait until calling begins.",
    cancelTicket: "Cancel Ticket",
    confirmCancelTicket: "Are you sure you want to cancel this ticket?",
    allTicketsToday: "📋 All Tickets Issued Today",
    noTicketsIssued: "No tickets have been issued yet.",
    audioPermissionError: "❌ Tap the screen once, then try again.",
    shootingTitle: "🔫 Real-Time Target Game",
    shootingIntro: "Multiple players can join and play their own games at the same time.",
    playerNamePlaceholder: "Enter player name...",
    prepareGame: "🎯 Set Up Game",
    enterNameAlert: "Please enter your name.",
    gameStartError: "Game start error:",
    connectionFailed: "Connection failed.",
    authProviderSetupRequired: "Initialize Firebase Authentication in the console and enable Anonymous sign-in.",
    targetConfirmStart: "Start the game when the player screen is ready.",
    targetStartButton: "Start Game",
    cancel: "Cancel",
    connectedPlaying: "● CONNECTED - PLAYING",
    playerSuffix: "",
    currentScore: "Current Score",
    points: "pts",
    finishAndSave: "🏁 Finish Game and Save Score",
    saveScoreSuccess: "🎉 {name}'s score ({score} pts) has been saved to the leaderboard!",
    saveRankingError: "Leaderboard save error:",
    rankingTitle: "🎯 Target Game Leaderboard",
    rankingDescription: "Every attempt is recorded, including multiple attempts by the same player.",
    noRankingData: "No scores yet.",
    adminTitle: "🔐 Administrator Sign-In",
    authChecking: "Checking sign-in status...",
    email: "Email address",
    emailPlaceholder: "Administrator email",
    password: "Password",
    passwordPlaceholder: "Enter password",
    login: "Sign in as Administrator",
    logout: "🚪 Sign out",
    noAdminPermission: "This account does not have administrator access.",
    missingAdminUid: "The administrator UID is not configured. Please contact the site operator.",
    loginFailed: "Check your email address and password.",
    adminBoard: "Admin Dashboard",
    activeTicketCount: "Active Tickets Issued",
    ticketCount: "{count} tickets",
    callingCount: "Currently Being Called",
    groups: "groups",
    cancelledNumbers: "❌ Cancelled Tickets:",
    calledBadgeLegend: "📊 Issued Tickets (green means currently called)",
    notIssued: "No tickets issued",
    invalidTicketAlert: "Enter a valid number for an issued ticket.",
    confirmUndoCall: "Cancel the call for ticket {num}?",
    cannotUndoCalledTicket: "A ticket being called cannot be cancelled. Cancel its call first.",
    confirmUndoIssue: "Cancel ticket {num}? The holder's screen will return to the unissued state.",
    noUncalledTickets: "There are no issued tickets waiting to be called.",
    confirmResetTickets: "Permanently reset all ticket data? (The leaderboard will not be affected.)",
    confirmResetRanking: "🏆 Permanently delete all target-game scores? (Ticket data will not be affected.)",
    rankingResetDone: "🗑️ The leaderboard has been reset.",
    cancelledNone: "None",
    issuedTicketsHeader: "📊 Issued Tickets (green means currently called)",
    numberOperations: "📋 Ticket Actions",
    noIssuedNumbers: "No tickets have been issued.",
    call: "Call",
    undoCall: "Undo Call",
    undoIssue: "Cancel Ticket",
    callNext: "📢 Call Next Ticket",
    resetRankingButton: "🏆 Reset Target Game Leaderboard",
    resetTicketsButton: "🛠️ Reset All Ticket Data",
    newsTitle: "World News",
    newsSourcesLoading: "Loading news sources…",
    newsCountryFilter: "Filter by country:",
    newsSourcesRegistered: "Registered sources",
    newsCountryGoogleNews: "Articles for this country are loaded from Google News RSS.",
    newsLoading: "Loading news…",
    newsNone: "No news articles.",
    newsSourceError: "Could not load news sources.",
    newsFetchError: "Could not load news.",
    newsListLabel: "News list",
    newsSourceSite: "Source website",
    newsReadArticle: "Read article ↗",
    academicArchive: "Academic Archive",
    academicFolderMissing: "The article folder was not found.",
    academicArticleCount: "{count} articles",
    academicTitle: "Academic Articles and Notes",
    academicDescription: "Click a category folder to expand its articles and subfolders.",
    academicNone: "No articles yet.",
    academicSearchPlaceholder: "Search articles by title or category...",
    academicSearchClear: "Clear search",
    academicSearchNoResult: "No articles found matching \"{query}\".",
    academicRead: "Read →",
    articleList: "Article list",
    articleBreadcrumb: "Breadcrumb",
    backToArticleList: "← Back to article list",
    articleItemUnit: " ",
  },
} as const;

export type MessageKey = keyof typeof messages.ja;

const additionalMessages: Partial<
  Record<Exclude<Language, "ja" | "en">, Partial<Record<MessageKey, string>>>
> = {
  zh: {
    siteTitle: "万物体系化计划", homeIntro: "～把万物绘成地图！～",
    festivalSection: "文化祭", otherSection: "其他",
    ticketLink: "领取排队票", ticketLinkDescription: "用手机查看排队人数",
    playLink: "玩射击游戏", playLinkDescription: "输入名字并实时计分",
    rankingLink: "查看排行榜", rankingLinkDescription: "争取高分登上第一名",
    newsLink: "查看世界新闻", newsLinkDescription: "关注最新新闻",
    academicLink: "探索学术世界", academicLinkDescription: "浏览学术内容",
    staffLink: "工作人员和管理员", staffDescription: "排队票与排行榜管理",
    adminLink: "进入管理页面 →", newsTitle: "世界新闻",
    newsSourcesLoading: "正在加载新闻来源…", newsCountryFilter: "按国家筛选：",
    newsLoading: "正在加载新闻…", newsNone: "没有新闻。",
    newsSourceSite: "来源网站", newsReadArticle: "阅读文章 ↗",
    academicTitle: "学术文章与笔记", academicDescription: "点击类别文件夹展开文章和子文件夹。",
    academicSearchPlaceholder: "按标题或类别搜索文章...", academicSearchClear: "清除搜索",
    academicRead: "阅读 →", articleList: "文章列表", backToArticleList: "← 返回文章列表",
    rankingTitle: "射击游戏排行榜", rankingDescription: "每位玩家的挑战记录都会被汇总。",
    noRankingData: "暂无数据。", points: "分",
    ticketPageTitle: "访客排队票", currentlyCalling: "正在叫号", none: "无",
    issueTicket: "领取排队票", yourTicket: "您的排队票号码", cancelTicket: "取消排队票",
    allTicketsToday: "今日已发放的所有号码", noTicketsIssued: "尚未发放排队票。",
    shootingTitle: "实时射击游戏", shootingIntro: "多人可以同时参与各自的游戏。",
    playerNamePlaceholder: "输入玩家名称...", prepareGame: "准备游戏", targetStartButton: "开始游戏",
    cancel: "取消", currentScore: "当前得分", finishAndSave: "结束游戏并保存分数",
    adminTitle: "管理员登录", authChecking: "正在检查登录状态…", email: "电子邮件",
    password: "密码", login: "以管理员身份登录", logout: "退出登录",
    adminBoard: "管理面板", call: "叫号", undoCall: "取消叫号", undoIssue: "取消发票",
    callNext: "叫下一个号码",
  },
  es: {
    siteTitle: "Plan de Sistematización de Todas las Cosas", homeIntro: "～¡Cartografiemos todas las cosas!～",
    festivalSection: "Festival cultural", otherSection: "Otros",
    ticketLink: "Obtener un ticket", ticketLinkDescription: "Consulta la cola desde tu móvil",
    playLink: "Jugar al juego", playLinkDescription: "Introduce tu nombre y empieza",
    rankingLink: "Ver clasificación", rankingLinkDescription: "Consigue el primer puesto",
    newsLink: "Ver las noticias", newsLinkDescription: "Consulta las noticias recientes",
    academicLink: "Explorar la academia", academicLinkDescription: "Descubre el mundo académico",
    staffLink: "Personal y administradores", staffDescription: "Gestión de tickets y clasificación",
    adminLink: "Abrir administración →", newsTitle: "Noticias del mundo",
    newsSourcesLoading: "Cargando fuentes…", newsCountryFilter: "Filtrar por país:",
    newsLoading: "Cargando noticias…", newsNone: "No hay noticias.",
    newsSourceSite: "Sitio de la fuente", newsReadArticle: "Leer artículo ↗",
    academicTitle: "Artículos y notas académicas", academicDescription: "Haz clic en una categoría para abrir sus artículos y subcarpetas.",
    academicSearchPlaceholder: "Buscar por título o categoría...", academicSearchClear: "Borrar búsqueda",
    academicRead: "Leer →", articleList: "Lista de artículos", backToArticleList: "← Volver a la lista",
    rankingTitle: "Clasificación del juego", rankingDescription: "Se muestran todos los intentos de los jugadores.",
    noRankingData: "Aún no hay datos.", points: "pts",
    ticketPageTitle: "Ticket de cola", currentlyCalling: "Turno actual", none: "Ninguno",
    issueTicket: "Obtener un ticket", yourTicket: "Tu número de ticket", cancelTicket: "Cancelar ticket",
    allTicketsToday: "Todos los tickets emitidos hoy", noTicketsIssued: "Aún no se ha emitido ningún ticket.",
    shootingTitle: "Juego de precisión en tiempo real", shootingIntro: "Varios jugadores pueden participar al mismo tiempo.",
    playerNamePlaceholder: "Introduce el nombre...", prepareGame: "Preparar juego", targetStartButton: "Empezar",
    cancel: "Cancelar", currentScore: "Puntuación actual", finishAndSave: "Terminar y guardar",
    adminTitle: "Acceso de administrador", authChecking: "Comprobando acceso…", email: "Correo electrónico",
    password: "Contraseña", login: "Iniciar sesión", logout: "Cerrar sesión",
    adminBoard: "Panel de administración", call: "Llamar", undoCall: "Deshacer llamada", undoIssue: "Cancelar ticket",
    callNext: "Llamar siguiente",
  },
  hi: {
    siteTitle: "सभी वस्तुओं की प्रणालीकरण योजना", homeIntro: "～सभी वस्तुओं को मानचित्र में!～",
    festivalSection: "सांस्कृतिक उत्सव", otherSection: "अन्य",
    ticketLink: "कतार टिकट लें", ticketLinkDescription: "फ़ोन से प्रतीक्षा संख्या देखें",
    playLink: "लक्ष्य खेल खेलें", playLinkDescription: "नाम दर्ज करें और लाइव खेलें",
    rankingLink: "रैंकिंग देखें", rankingLinkDescription: "उच्च अंक लेकर पहला स्थान पाएँ",
    newsLink: "विश्व समाचार देखें", newsLinkDescription: "नवीनतम समाचार देखें",
    academicLink: "शैक्षणिक दुनिया देखें", academicLinkDescription: "शैक्षणिक जानकारी देखें",
    staffLink: "कर्मचारी और व्यवस्थापक", staffDescription: "टिकट और रैंकिंग प्रबंधन",
    adminLink: "प्रबंधन खोलें →", newsTitle: "विश्व समाचार",
    newsSourcesLoading: "समाचार स्रोत लोड हो रहे हैं…", newsCountryFilter: "देश से फ़िल्टर:",
    newsLoading: "समाचार लोड हो रहे हैं…", newsNone: "कोई समाचार नहीं।",
    newsSourceSite: "स्रोत वेबसाइट", newsReadArticle: "लेख पढ़ें ↗",
    academicTitle: "शैक्षणिक लेख और नोट्स", academicDescription: "लेख और उपफ़ोल्डर देखने के लिए श्रेणी पर क्लिक करें।",
    academicSearchPlaceholder: "शीर्षक या श्रेणी से खोजें...", academicSearchClear: "खोज हटाएँ",
    academicRead: "पढ़ें →", articleList: "लेख सूची", backToArticleList: "← लेख सूची पर वापस जाएँ",
    rankingTitle: "टारगेट गेम रैंकिंग", noRankingData: "अभी कोई डेटा नहीं है।", points: "अंक",
    ticketPageTitle: "कतार टिकट", currentlyCalling: "अभी बुलाया जा रहा है", none: "कोई नहीं",
    issueTicket: "कतार टिकट लें", yourTicket: "आपका टिकट नंबर", cancelTicket: "टिकट रद्द करें",
    shootingTitle: "रीयल-टाइम टारगेट गेम", playerNamePlaceholder: "खिलाड़ी का नाम...",
    prepareGame: "गेम तैयार करें", targetStartButton: "गेम शुरू करें", cancel: "रद्द करें",
    currentScore: "वर्तमान स्कोर", finishAndSave: "गेम समाप्त कर स्कोर सहेजें",
    adminTitle: "प्रशासक लॉगिन", authChecking: "लॉगिन स्थिति जाँच रहे हैं…", email: "ईमेल",
    password: "पासवर्ड", login: "प्रशासक के रूप में लॉगिन", logout: "लॉग आउट",
    adminBoard: "प्रबंधन पैनल", call: "बुलाएँ", undoCall: "बुलाना वापस लें", undoIssue: "टिकट रद्द करें",
    callNext: "अगला नंबर बुलाएँ",
  },
  ar: {
    siteTitle: "خطة تنظيم كل الأشياء", homeIntro: "～لنرسم كل الأشياء في خريطة!～",
    festivalSection: "المهرجان الثقافي", otherSection: "أخرى",
    ticketLink: "احصل على تذكرة انتظار", ticketLinkDescription: "تحقق من قائمة الانتظار عبر الهاتف",
    playLink: "العب لعبة التصويب", playLinkDescription: "أدخل اسمك وابدأ النتيجة المباشرة",
    rankingLink: "عرض الترتيب", rankingLinkDescription: "احصل على أعلى نتيجة",
    newsLink: "عرض أخبار العالم", newsLinkDescription: "اطلع على آخر الأخبار",
    academicLink: "استكشف عالم المعرفة", academicLinkDescription: "تصفح المحتوى الأكاديمي",
    staffLink: "الموظفون والمديرون", staffDescription: "إدارة التذاكر والترتيب",
    adminLink: "فتح الإدارة ←", newsTitle: "أخبار العالم",
    newsSourcesLoading: "جار تحميل مصادر الأخبار…", newsCountryFilter: "تصفية حسب البلد:",
    newsLoading: "جار تحميل الأخبار…", newsNone: "لا توجد أخبار.",
    newsSourceSite: "موقع المصدر", newsReadArticle: "اقرأ المقال ←",
    academicTitle: "المقالات والملاحظات الأكاديمية", academicDescription: "انقر فئة لعرض مقالاتها ومجلداتها الفرعية.",
    academicSearchPlaceholder: "البحث بالعنوان أو الفئة...", academicSearchClear: "مسح البحث",
    academicRead: "قراءة ←", articleList: "قائمة المقالات", backToArticleList: "← العودة إلى القائمة",
  },
  bn: {
    siteTitle: "সব বস্তু ব্যবস্থায়নের পরিকল্পনা", homeIntro: "～সবকিছুকে মানচিত্রে!～",
    festivalSection: "সাংস্কৃতিক উৎসব", otherSection: "অন্যান্য",
    ticketLink: "সারি টিকিট নিন", ticketLinkDescription: "মোবাইলে অপেক্ষার সংখ্যা দেখুন",
    playLink: "গেম খেলুন", rankingLink: "রanking দেখুন",
    newsLink: "বিশ্ব সংবাদ দেখুন", academicLink: "একাডেমিক জগৎ দেখুন",
    adminLink: "ম্যানেজমেন্ট খুলুন →", newsTitle: "বিশ্ব সংবাদ",
    newsLoading: "সংবাদ লোড হচ্ছে…", newsNone: "কোনো সংবাদ নেই।",
  },
  pt: {
    siteTitle: "Plano de Sistematização de Todas as Coisas", homeIntro: "～Mapear todas as coisas!～",
    festivalSection: "Festival cultural", otherSection: "Outros",
    ticketLink: "Obter senha", ticketLinkDescription: "Veja a fila pelo celular",
    playLink: "Jogar", rankingLink: "Ver classificação",
    newsLink: "Ver notícias", academicLink: "Explorar a academia",
    staffLink: "Equipe e administradores", adminLink: "Abrir administração →",
    newsTitle: "Notícias do mundo", newsLoading: "Carregando notícias…", newsNone: "Nenhuma notícia.",
  },
  ru: {
    siteTitle: "План систематизации всего сущего", homeIntro: "～Картировать всё на свете!～",
    festivalSection: "Культурный фестиваль", otherSection: "Другое",
    ticketLink: "Получить талон", ticketLinkDescription: "Проверить очередь с телефона",
    playLink: "Играть", rankingLink: "Посмотреть рейтинг",
    newsLink: "Новости мира", academicLink: "Мир академических знаний",
    staffLink: "Персонал и администраторы", adminLink: "Открыть управление →",
    newsTitle: "Новости мира", newsLoading: "Загрузка новостей…", newsNone: "Новостей нет.",
  },
  fr: {
    siteTitle: "Plan de systématisation de toutes choses", homeIntro: "～Cartographier toutes les choses !～",
    festivalSection: "Festival culturel", otherSection: "Autre",
    ticketLink: "Obtenir un ticket", ticketLinkDescription: "Voir la file depuis votre téléphone",
    playLink: "Jouer", rankingLink: "Voir le classement",
    newsLink: "Voir les actualités", academicLink: "Explorer le monde académique",
    staffLink: "Personnel et administrateurs", adminLink: "Ouvrir l’administration →",
    newsTitle: "Actualités mondiales", newsLoading: "Chargement des actualités…", newsNone: "Aucune actualité.",
  },
  ur: {
    siteTitle: "تمام اشیاء کی نظام سازی کا منصوبہ", homeIntro: "～تمام اشیاء کو نقشے میں!～",
    festivalSection: "ثقافتی تہوار", otherSection: "دیگر",
    ticketLink: "قطار کا ٹکٹ لیں", rankingLink: "درجہ بندی دیکھیں",
    playLink: "گیم کھیلیں", newsLink: "دنیا کی خبریں",
    academicLink: "علمی دنیا دیکھیں", adminLink: "انتظامیہ کھولیں →",
  },
  id: {
    siteTitle: "Rencana Sistematisasi Segala Hal", homeIntro: "～Petakan segala hal!～",
    festivalSection: "Festival budaya", otherSection: "Lainnya",
    ticketLink: "Ambil tiket antrean", ticketLinkDescription: "Cek antrean dari ponsel",
    playLink: "Mainkan permainan", rankingLink: "Lihat peringkat",
    newsLink: "Lihat berita dunia", academicLink: "Telusuri dunia akademik",
    staffLink: "Staf dan administrator", adminLink: "Buka pengelolaan →",
    newsTitle: "Berita Dunia", newsLoading: "Memuat berita…", newsNone: "Tidak ada berita.",
  },
  de: {
    siteTitle: "Plan zur Systematisierung aller Dinge", homeIntro: "～Alle Dinge kartieren!～",
    festivalSection: "Kulturfestival", otherSection: "Sonstiges",
    ticketLink: "Wartemarke holen", ticketLinkDescription: "Warteschlange am Handy prüfen",
    playLink: "Spiel spielen", rankingLink: "Rangliste ansehen",
    newsLink: "Weltnachrichten ansehen", academicLink: "Akademische Welt erkunden",
    staffLink: "Personal und Administratoren", adminLink: "Verwaltung öffnen →",
    newsTitle: "Weltnachrichten", newsLoading: "Nachrichten werden geladen…", newsNone: "Keine Nachrichten.",
  },
};
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: MessageKey, values?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribeToLanguage(onStoreChange: () => void) {
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) onStoreChange();
  };

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);
  };
}

function getLanguageSnapshot(): Language {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return LANGUAGE_OPTIONS.some((option) => option.code === stored)
    ? (stored as Language)
    : "ja";
}

function getServerLanguageSnapshot(): Language {
  return "ja";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = additionalMessages[language as Exclude<Language, "ja" | "en">]?.siteTitle
      ?? (language === "en" ? messages.en.siteTitle : messages.ja.siteTitle);
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  };

  const toggleLanguage = () => {
    const currentIndex = LANGUAGE_OPTIONS.findIndex((option) => option.code === language);
    const nextOption = LANGUAGE_OPTIONS[(currentIndex + 1) % LANGUAGE_OPTIONS.length];
    setLanguage(nextOption.code);
  };

  const t = (key: MessageKey, values: Record<string, string | number> = {}) => {
    let message: string =
      additionalMessages[language as Exclude<Language, "ja" | "en">]?.[key]
      ?? (messages.en[key] !== undefined ? messages.en[key] : messages.ja[key]);
    for (const [name, value] of Object.entries(values)) {
      message = message.replaceAll(`{${name}}`, String(value));
    }
    return message;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
        aria-label="Language"
        className="fixed right-4 top-4 z-50 max-w-[9rem] rounded-full border border-white/30 bg-slate-950/85 px-3 py-2 text-xs font-bold text-white shadow-lg backdrop-blur"
      >
        {LANGUAGE_OPTIONS.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
