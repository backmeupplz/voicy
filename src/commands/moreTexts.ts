// What /more says about each product, per language: the lines and buttons are
// copied from Prime Radiant's projects/telegram-bots/promo-targets.json
// (honest, each says it's from the same maker), so change them there first. zh
// covers both Chinese interfaces. A language without a text gets English:
// Check my text only checks Russian, Ukrainian and English.
export type Texts = { en: Text } & Record<string, Text>
type Text = [line: string, button: string]

export const PLAINTEXT: Texts = {
  en: [
    "🔐 From the makers of this bot: Plaintext, a post-quantum password manager whose server can't read your passwords",
    '🔐 Post-quantum password manager',
  ],
  ru: [
    '🔐 От создателей этого бота: Plaintext, постквантовый менеджер паролей, сервер которого не может прочитать ваши пароли',
    '🔐 Постквантовый менеджер паролей',
  ],
  es: [
    '🔐 De los creadores de este bot: Plaintext, un gestor de contraseñas poscuántico cuyo servidor no puede leerlas',
    '🔐 Gestor de contraseñas poscuántico',
  ],
  pt: [
    '🔐 Dos criadores deste bot: Plaintext, um gerenciador de senhas pós-quântico cujo servidor não consegue lê-las',
    '🔐 Gerenciador de senhas pós-quântico',
  ],
  de: [
    '🔐 Von den Machern dieses Bots: Plaintext, ein Post-Quanten-Passwortmanager, dessen Server keine Passwörter lesen kann',
    '🔐 Post-Quanten-Passwortmanager',
  ],
  fr: [
    '🔐 Des créateurs de ce bot : Plaintext, un gestionnaire de mots de passe post-quantique dont le serveur ne peut les lire',
    '🔐 Gestionnaire de mdp post-quantique',
  ],
  it: [
    '🔐 Dai creatori di questo bot: Plaintext, un gestore di password post-quantistico il cui server non può leggerle',
    '🔐 Gestore di password post-quantistico',
  ],
  nl: [
    '🔐 Van de makers van deze bot: Plaintext, post-kwantum wachtwoordmanager waarvan de server geen wachtwoorden kan lezen',
    '🔐 Post-kwantum wachtwoordmanager',
  ],
  pl: [
    '🔐 Od twórców tego bota: Plaintext, postkwantowy menedżer haseł, którego serwer nie może odczytać Twoich haseł',
    '🔐 Postkwantowy menedżer haseł',
  ],
  sv: [
    '🔐 Från botens skapare: Plaintext, lösenordshanterare med postkvantkryptografi där servern inte kan läsa dina lösenord',
    '🔐 Lösenordshanterare, postkvantkrypto',
  ],
  uk: [
    '🔐 Від творців цього бота: Plaintext, постквантовий менеджер паролів, сервер якого не може прочитати ваші паролі',
    '🔐 Постквантовий менеджер паролів',
  ],
  tr: [
    '🔐 Bu botun yapımcılarından: Plaintext, sunucusu parolalarınızı okuyamayan kuantum sonrası bir parola yöneticisi',
    '🔐 Kuantum sonrası parola yöneticisi',
  ],
  ar: [
    '🔐 من مطوّري هذا البوت: Plaintext، مدير كلمات مرور بتشفير ما بعد الكم لا يستطيع خادمه قراءة كلمات مرورك',
    '🔐 مدير كلمات مرور بتشفير ما بعد الكم',
  ],
  fa: [
    '🔐 از سازندگان این ربات: Plaintext، مدیر رمز عبور پساکوانتومی که سرورش نمی‌تواند رمزهای شما را بخواند',
    '🔐 مدیر رمز عبور پساکوانتومی',
  ],
  hi: [
    '🔐 इस बॉट के निर्माताओं की ओर से: Plaintext, एक पोस्ट-क्वांटम पासवर्ड मैनेजर जिसका सर्वर आपके पासवर्ड नहीं पढ़ सकता',
    '🔐 पोस्ट-क्वांटम पासवर्ड मैनेजर',
  ],
  uz: [
    '🔐 Shu bot yaratuvchilaridan: Plaintext, serveri parollaringizni oʻqiy olmaydigan postkvant parol menejeri',
    '🔐 Postkvant parol menejeri',
  ],
  id: [
    '🔐 Dari pembuat bot ini: Plaintext, pengelola kata sandi pascakuantum yang servernya tidak bisa membaca kata sandi Anda',
    '🔐 Pengelola kata sandi pascakuantum',
  ],
  ms: [
    '🔐 Daripada pembuat bot ini: Plaintext, pengurus kata laluan pascakuantum dengan pelayan yang tidak dapat membacanya',
    '🔐 Pengurus kata laluan pascakuantum',
  ],
  vi: [
    '🔐 Từ tác giả của bot này: Plaintext, trình quản lý mật khẩu hậu lượng tử mà máy chủ không thể đọc mật khẩu của bạn',
    '🔐 Trình quản lý mật khẩu hậu lượng tử',
  ],
  th: [
    '🔐 จากผู้สร้างบอทนี้: Plaintext ตัวจัดการรหัสผ่านหลังควอนตัมที่เซิร์ฟเวอร์อ่านรหัสผ่านของคุณไม่ได้',
    '🔐 ตัวจัดการรหัสผ่านหลังควอนตัม',
  ],
  ja: [
    '🔐 このボットの作者より：Plaintextは、サーバーがあなたのパスワードを読めないポスト量子パスワードマネージャーです',
    '🔐 ポスト量子パスワードマネージャー',
  ],
  ko: [
    '🔐 이 봇의 제작자가 만든 Plaintext: 서버가 비밀번호를 읽을 수 없는 포스트 양자 비밀번호 관리자',
    '🔐 포스트 양자 비밀번호 관리자',
  ],
  zh: [
    '🔐 来自本机器人的作者：Plaintext，后量子密码管理器，服务器无法读取你的密码',
    '🔐 后量子密码管理器',
  ],
}

export const BOTS: Record<string, Texts> = {
  videodownloadbot: {
    en: [
      '🎬 From the makers of this bot: VideoDownloadBot turns a TikTok, YouTube or Instagram link into the video',
      '🎬 Download videos from links',
    ],
    ru: [
      '🎬 От создателей этого бота: VideoDownloadBot превращает ссылку на TikTok, YouTube или Instagram в видео',
      '🎬 Скачать видео по ссылке',
    ],
    es: [
      '🎬 De los creadores de este bot: VideoDownloadBot convierte un enlace de TikTok, YouTube o Instagram en vídeo',
      '🎬 Descargar vídeos por enlace',
    ],
    pt: [
      '🎬 Dos criadores deste bot: o VideoDownloadBot transforma um link do TikTok, YouTube ou Instagram em vídeo',
      '🎬 Baixar vídeos por link',
    ],
    de: [
      '🎬 Von den Machern dieses Bots: VideoDownloadBot macht aus einem TikTok-, YouTube- oder Instagram-Link das Video',
      '🎬 Videos per Link herunterladen',
    ],
    fr: [
      '🎬 Des créateurs de ce bot : VideoDownloadBot transforme un lien TikTok, YouTube ou Instagram en vidéo',
      '🎬 Télécharger des vidéos par lien',
    ],
    it: [
      '🎬 Dai creatori di questo bot: VideoDownloadBot trasforma un link di TikTok, YouTube o Instagram nel video',
      '🎬 Scarica video da un link',
    ],
    nl: [
      '🎬 Van de makers van deze bot: VideoDownloadBot maakt van een TikTok-, YouTube- of Instagram-link een video',
      "🎬 Video's downloaden via een link",
    ],
    pl: [
      '🎬 Od twórców tego bota: VideoDownloadBot zamienia link z TikToka, YouTube’a lub Instagrama w film',
      '🎬 Pobieranie filmów z linku',
    ],
    sv: [
      '🎬 Från botens skapare: VideoDownloadBot gör om en länk från TikTok, YouTube eller Instagram till själva videon',
      '🎬 Ladda ner videor via länk',
    ],
    uk: [
      '🎬 Від творців цього бота: VideoDownloadBot перетворює посилання з TikTok, YouTube чи Instagram на відео',
      '🎬 Завантажити відео за посиланням',
    ],
    tr: [
      '🎬 Bu botun yapımcılarından VideoDownloadBot: TikTok, YouTube veya Instagram bağlantısını videoya dönüştürür',
      '🎬 Bağlantıdan video indir',
    ],
    ar: [
      '🎬 من مطوّري هذا البوت: VideoDownloadBot يحوّل رابط TikTok أو YouTube أو Instagram إلى فيديو',
      '🎬 تنزيل الفيديو من الرابط',
    ],
    fa: [
      '🎬 از سازندگان این ربات: VideoDownloadBot لینک TikTok، YouTube یا Instagram را به ویدیو تبدیل می‌کند',
      '🎬 دانلود ویدیو از لینک',
    ],
    hi: [
      '🎬 इस बॉट के निर्माताओं की ओर से: VideoDownloadBot आपके TikTok, YouTube या Instagram लिंक को वीडियो में बदल देता है',
      '🎬 लिंक से वीडियो डाउनलोड करें',
    ],
    uz: [
      '🎬 Shu bot yaratuvchilaridan: VideoDownloadBot TikTok, YouTube yoki Instagram havolasini videoga aylantiradi',
      '🎬 Havola orqali video yuklab olish',
    ],
    id: [
      '🎬 Dari pembuat bot ini: VideoDownloadBot mengubah tautan TikTok, YouTube, atau Instagram menjadi video',
      '🎬 Unduh video dari tautan',
    ],
    ms: [
      '🎬 Daripada pembuat bot ini: VideoDownloadBot menukar pautan TikTok, YouTube atau Instagram kepada video',
      '🎬 Muat turun video daripada pautan',
    ],
    vi: [
      '🎬 Từ tác giả của bot này: VideoDownloadBot biến liên kết TikTok, YouTube hoặc Instagram thành video',
      '🎬 Tải video từ liên kết',
    ],
    th: [
      '🎬 จากผู้สร้างบอทนี้: VideoDownloadBot เปลี่ยนลิงก์ TikTok, YouTube หรือ Instagram ให้เป็นวิดีโอ',
      '🎬 ดาวน์โหลดวิดีโอจากลิงก์',
    ],
    ja: [
      '🎬 このボットの作者より：VideoDownloadBotは、TikTok、YouTube、Instagramのリンクを動画に変えます',
      '🎬 リンクから動画をダウンロード',
    ],
    ko: [
      '🎬 이 봇의 제작자가 만든 VideoDownloadBot: TikTok, YouTube, Instagram 링크를 동영상으로 바꿔 줍니다',
      '🎬 링크로 동영상 다운로드',
    ],
    zh: [
      '🎬 来自本机器人的作者：VideoDownloadBot 可将 TikTok、YouTube 或 Instagram 链接变成视频',
      '🎬 通过链接下载视频',
    ],
  },
  randymbot: {
    en: [
      '🎁 From the makers of this bot: Randy runs fair raffles in Telegram groups and channels',
      '🎁 Randy: raffles in Telegram',
    ],
    ru: [
      '🎁 От создателей этого бота: Randy честно проводит розыгрыши в группах и каналах Telegram',
      '🎁 Randy: розыгрыши в Telegram',
    ],
    es: [
      '🎁 De los creadores de este bot: Randy hace sorteos justos en grupos y canales de Telegram',
      '🎁 Randy: sorteos en Telegram',
    ],
    pt: [
      '🎁 Dos criadores deste bot: o Randy faz sorteios justos em grupos e canais do Telegram',
      '🎁 Randy: sorteios no Telegram',
    ],
    de: [
      '🎁 Von den Machern dieses Bots: Randy führt faire Verlosungen in Telegram-Gruppen und -Kanälen durch',
      '🎁 Randy: Verlosungen in Telegram',
    ],
    fr: [
      '🎁 Des créateurs de ce bot : Randy organise des tirages au sort équitables dans les groupes et canaux Telegram',
      '🎁 Randy : tirages au sort sur Telegram',
    ],
    it: [
      '🎁 Dai creatori di questo bot: Randy organizza estrazioni a premi eque nei gruppi e canali Telegram',
      '🎁 Randy: estrazioni a premi su Telegram',
    ],
    nl: [
      '🎁 Van de makers van deze bot: Randy houdt eerlijke verlotingen in Telegram-groepen en -kanalen',
      '🎁 Randy: verlotingen in Telegram',
    ],
    pl: [
      '🎁 Od twórców tego bota: Randy przeprowadza uczciwe losowania w grupach i na kanałach na Telegramie',
      '🎁 Randy: losowania na Telegramie',
    ],
    sv: [
      '🎁 Från botens skapare: Randy ordnar rättvisa utlottningar i grupper och kanaler på Telegram',
      '🎁 Randy: utlottningar på Telegram',
    ],
    uk: [
      '🎁 Від творців цього бота: Randy чесно проводить розіграші в групах і каналах Telegram',
      '🎁 Randy: розіграші в Telegram',
    ],
    tr: [
      '🎁 Bu botun yapımcılarından: Randy, Telegram gruplarında ve kanallarında adil çekilişler yapar',
      "🎁 Randy: Telegram'da çekiliş",
    ],
    ar: [
      '🎁 من مطوّري هذا البوت: Randy يجري سحوبات عادلة على جوائز في مجموعات Telegram وقنواته',
      '🎁 سحب على جوائز في Telegram مع Randy',
    ],
    fa: [
      '🎁 از سازندگان این ربات: Randy در گروه‌ها و کانال‌های تلگرام قرعه‌کشی منصفانه برگزار می‌کند',
      '🎁 قرعه‌کشی در تلگرام با Randy',
    ],
    hi: [
      '🎁 इस बॉट के निर्माताओं की ओर से: Randy Telegram ग्रुप और चैनलों में निष्पक्ष लकी ड्रॉ कराता है',
      '🎁 Randy: Telegram में लकी ड्रॉ',
    ],
    uz: [
      '🎁 Shu bot yaratuvchilaridan: Randy Telegram guruh va kanallarida adolatli qurʼa oʻtkazadi',
      '🎁 Randy: Telegramda qurʼa tashlash',
    ],
    id: [
      '🎁 Dari pembuat bot ini: Randy mengadakan undian yang adil di grup dan channel Telegram',
      '🎁 Randy: undian di Telegram',
    ],
    ms: [
      '🎁 Daripada pembuat bot ini: Randy mengendalikan cabutan bertuah yang adil dalam kumpulan dan saluran Telegram',
      '🎁 Randy: cabutan bertuah di Telegram',
    ],
    vi: [
      '🎁 Từ tác giả của bot này: Randy tổ chức bốc thăm công bằng trong các nhóm và kênh Telegram',
      '🎁 Randy: bốc thăm trên Telegram',
    ],
    th: [
      '🎁 จากผู้สร้างบอทนี้: Randy จัดการจับรางวัลอย่างยุติธรรมในกลุ่มและช่อง Telegram',
      '🎁 Randy: จับรางวัลใน Telegram',
    ],
    ja: [
      '🎁 このボットの作者より：Randyは、Telegramのグループやチャンネルで公正な抽選を行います',
      '🎁 Randy：Telegramで抽選',
    ],
    ko: [
      '🎁 이 봇의 제작자가 만든 Randy: Telegram 그룹과 채널에서 공정한 추첨을 진행합니다',
      '🎁 Randy: Telegram 추첨',
    ],
    zh: [
      '🎁 来自本机器人的作者：Randy 可在 Telegram 群组和频道中进行公平抽奖',
      '🎁 Randy：Telegram 抽奖',
    ],
  },
  jev_antispam_bot: {
    en: [
      '🛡 From the makers of this bot: Jev Antispam quietly deletes spam in your groups',
      '🛡 Jev: antispam for groups',
    ],
    ru: [
      '🛡 От создателей этого бота: Jev Antispam тихо удаляет спам в ваших группах',
      '🛡 Jev: антиспам для групп',
    ],
    es: [
      '🛡 De los creadores de este bot: Jev Antispam borra en silencio el spam de tus grupos',
      '🛡 Jev: antispam para grupos',
    ],
    pt: [
      '🛡 Dos criadores deste bot: o Jev Antispam apaga em silêncio o spam dos seus grupos',
      '🛡 Jev: antispam para grupos',
    ],
    de: [
      '🛡 Von den Machern dieses Bots: Jev Antispam löscht unauffällig Spam in deinen Gruppen',
      '🛡 Jev: Antispam für Gruppen',
    ],
    fr: [
      '🛡 Des créateurs de ce bot : Jev Antispam supprime discrètement le spam dans vos groupes',
      '🛡 Jev : antispam pour les groupes',
    ],
    it: [
      '🛡 Dai creatori di questo bot: Jev Antispam elimina in silenzio lo spam dai tuoi gruppi',
      '🛡 Jev: antispam per i gruppi',
    ],
    nl: [
      '🛡 Van de makers van deze bot: Jev Antispam verwijdert stilletjes spam in je groepen',
      '🛡 Jev: antispam voor groepen',
    ],
    pl: [
      '🛡 Od twórców tego bota: Jev Antispam po cichu usuwa spam z Twoich grup',
      '🛡 Jev: antyspam dla grup',
    ],
    sv: [
      '🛡 Från botens skapare: Jev Antispam tar i tysthet bort spam i dina grupper',
      '🛡 Jev: antispam för grupper',
    ],
    uk: [
      '🛡 Від творців цього бота: Jev Antispam тихо видаляє спам у ваших групах',
      '🛡 Jev: антиспам для груп',
    ],
    tr: [
      '🛡 Bu botun yapımcılarından: Jev Antispam, gruplarınızdaki spam mesajları sessizce siler',
      '🛡 Jev: gruplar için antispam',
    ],
    ar: [
      '🛡 من مطوّري هذا البوت: Jev Antispam يحذف الرسائل المزعجة من مجموعاتك بهدوء',
      '🛡 مكافحة الرسائل المزعجة مع Jev',
    ],
    fa: [
      '🛡 از سازندگان این ربات: Jev Antispam اسپم را بی‌سروصدا از گروه‌های شما پاک می‌کند',
      '🛡 ضداسپم گروه‌ها با Jev',
    ],
    hi: [
      '🛡 इस बॉट के निर्माताओं की ओर से: Jev Antispam आपके ग्रुप से स्पैम चुपचाप हटा देता है',
      '🛡 Jev: ग्रुप के लिए एंटीस्पैम',
    ],
    uz: [
      '🛡 Shu bot yaratuvchilaridan: Jev Antispam guruhlaringizdagi spamni jimgina oʻchiradi',
      '🛡 Jev: guruhlar uchun antispam',
    ],
    id: [
      '🛡 Dari pembuat bot ini: Jev Antispam diam-diam menghapus spam di grup Anda',
      '🛡 Jev: antispam untuk grup',
    ],
    ms: [
      '🛡 Daripada pembuat bot ini: Jev Antispam memadam spam dalam kumpulan anda secara senyap',
      '🛡 Jev: antispam untuk kumpulan',
    ],
    vi: [
      '🛡 Từ tác giả của bot này: Jev Antispam lặng lẽ xóa tin rác trong nhóm của bạn',
      '🛡 Jev: chống tin rác cho nhóm',
    ],
    th: [
      '🛡 จากผู้สร้างบอทนี้: Jev Antispam ลบสแปมในกลุ่มของคุณอย่างเงียบ ๆ',
      '🛡 Jev: กันสแปมในกลุ่ม',
    ],
    ja: [
      '🛡 このボットの作者より：Jev Antispamは、グループ内のスパムを静かに削除します',
      '🛡 Jev：グループのスパム対策',
    ],
    ko: [
      '🛡 이 봇의 제작자가 만든 Jev Antispam: 그룹의 스팸을 조용히 삭제합니다',
      '🛡 Jev: 그룹용 스팸 차단',
    ],
    zh: [
      '🛡 来自本机器人的作者：Jev Antispam 会悄悄删除你群组里的垃圾消息',
      '🛡 Jev：群组反垃圾消息',
    ],
  },
  banofbot: {
    en: [
      '⚖️ From the makers of this bot: Banofbot lets your group vote to ban a troll',
      '⚖️ Banofbot: vote bans',
    ],
    ru: [
      '⚖️ От создателей этого бота: Banofbot даёт группе проголосовать за бан тролля',
      '⚖️ Banofbot: бан голосованием',
    ],
    es: [
      '⚖️ De los creadores de este bot: Banofbot permite a tu grupo votar para expulsar a un trol',
      '⚖️ Banofbot: expulsar por votación',
    ],
    pt: [
      '⚖️ Dos criadores deste bot: o Banofbot deixa o grupo votar para banir um troll',
      '⚖️ Banofbot: banir por votação',
    ],
    de: [
      '⚖️ Von den Machern dieses Bots: Mit Banofbot kann deine Gruppe abstimmen, ob ein Troll gebannt wird',
      '⚖️ Banofbot: Bann per Abstimmung',
    ],
    fr: [
      '⚖️ Des créateurs de ce bot : Banofbot permet à votre groupe de voter pour bannir un troll',
      '⚖️ Banofbot : bannir par vote',
    ],
    it: [
      '⚖️ Dai creatori di questo bot: Banofbot permette al tuo gruppo di votare per bannare un troll',
      '⚖️ Banofbot: ban con votazione',
    ],
    nl: [
      '⚖️ Van de makers van deze bot: met Banofbot kan je groep stemmen om een trol te verbannen',
      '⚖️ Banofbot: verbannen via stemming',
    ],
    pl: [
      '⚖️ Od twórców tego bota: Banofbot pozwala grupie zagłosować za zbanowaniem trolla',
      '⚖️ Banofbot: ban przez głosowanie',
    ],
    sv: [
      '⚖️ Från botens skapare: Banofbot låter din grupp rösta om att banna ett troll',
      '⚖️ Banofbot: banna genom omröstning',
    ],
    uk: [
      '⚖️ Від творців цього бота: Banofbot дозволяє групі проголосувати за бан троля',
      '⚖️ Banofbot: бан голосуванням',
    ],
    tr: [
      '⚖️ Bu botun yapımcılarından: Banofbot, grubunuzun bir trolü oylamayla yasaklamasını sağlar',
      '⚖️ Banofbot: oylamayla yasaklama',
    ],
    ar: [
      '⚖️ من مطوّري هذا البوت: Banofbot يتيح لمجموعتك التصويت لحظر شخص مزعج',
      '⚖️ الحظر بالتصويت مع Banofbot',
    ],
    fa: [
      '⚖️ از سازندگان این ربات: Banofbot به گروه شما امکان می‌دهد برای مسدود کردن یک ترول رأی بدهد',
      '⚖️ مسدود کردن با رأی‌گیری در Banofbot',
    ],
    hi: [
      '⚖️ इस बॉट के निर्माताओं की ओर से: Banofbot से आपका ग्रुप किसी ट्रोल को बैन करने के लिए वोट कर सकता है',
      '⚖️ Banofbot: वोट से बैन',
    ],
    uz: [
      '⚖️ Shu bot yaratuvchilaridan: Banofbot guruhingizga trollni ovoz berish orqali bloklash imkonini beradi',
      '⚖️ Banofbot: ovoz berib bloklash',
    ],
    id: [
      '⚖️ Dari pembuat bot ini: Banofbot memungkinkan grup Anda memblokir troll lewat voting',
      '⚖️ Banofbot: blokir lewat voting',
    ],
    ms: [
      '⚖️ Daripada pembuat bot ini: Banofbot membolehkan kumpulan anda mengundi untuk menyekat troll',
      '⚖️ Banofbot: sekat melalui undian',
    ],
    vi: [
      '⚖️ Từ tác giả của bot này: Banofbot cho phép nhóm của bạn bỏ phiếu để cấm một kẻ phá rối',
      '⚖️ Banofbot: cấm bằng bỏ phiếu',
    ],
    th: [
      '⚖️ จากผู้สร้างบอทนี้: Banofbot ให้กลุ่มของคุณโหวตแบนคนป่วนได้',
      '⚖️ Banofbot: โหวตแบน',
    ],
    ja: [
      '⚖️ このボットの作者より：Banofbotを使うと、グループの投票で荒らしをBANできます',
      '⚖️ Banofbot：投票でBAN',
    ],
    ko: [
      '⚖️ 이 봇의 제작자가 만든 Banofbot: 그룹에서 투표로 트롤을 차단할 수 있습니다',
      '⚖️ Banofbot: 투표로 차단',
    ],
    zh: [
      '⚖️ 来自本机器人的作者：Banofbot 让你的群组投票封禁捣乱者',
      '⚖️ Banofbot：投票封禁',
    ],
  },
  todorant_bot: {
    en: [
      '✅ From the makers of this bot: Todorant bot turns your Telegram messages into todos and frogs',
      '✅ Todorant: todos in Telegram',
    ],
    ru: [
      '✅ От создателей этого бота: бот Todorant превращает ваши сообщения в Telegram в задачи и лягушки',
      '✅ Todorant: задачи в Telegram',
    ],
    es: [
      '✅ De los creadores de este bot: el bot de Todorant convierte tus mensajes de Telegram en tareas',
      '✅ Todorant: tareas en Telegram',
    ],
    pt: [
      '✅ Dos criadores deste bot: o bot Todorant transforma suas mensagens no Telegram em tarefas e sapos',
      '✅ Todorant: tarefas no Telegram',
    ],
    de: [
      '✅ Von den Machern dieses Bots: Der Todorant-Bot macht aus deinen Telegram-Nachrichten Aufgaben',
      '✅ Todorant: Aufgaben in Telegram',
    ],
    fr: [
      '✅ Des créateurs de ce bot : le bot Todorant transforme vos messages Telegram en tâches',
      '✅ Todorant : tâches dans Telegram',
    ],
    it: [
      '✅ Dai creatori di questo bot: il bot di Todorant trasforma i tuoi messaggi Telegram in attività',
      '✅ Todorant: cose da fare su Telegram',
    ],
    nl: [
      '✅ Van de makers van deze bot: de Todorant-bot maakt taken van je Telegram-berichten',
      '✅ Todorant: taken in Telegram',
    ],
    pl: [
      '✅ Od twórców tego bota: bot Todorant zamienia Twoje wiadomości z Telegrama w zadania',
      '✅ Todorant: zadania na Telegramie',
    ],
    sv: [
      '✅ Från botens skapare: Todorant-boten gör dina Telegram-meddelanden till uppgifter',
      '✅ Todorant: uppgifter i Telegram',
    ],
    uk: [
      '✅ Від творців цього бота: бот Todorant перетворює ваші повідомлення в Telegram на завдання',
      '✅ Todorant: завдання в Telegram',
    ],
    tr: [
      '✅ Bu botun yapımcılarından: Todorant botu, Telegram mesajlarınızı görevlere dönüştürür',
      "✅ Todorant: Telegram'da görevler",
    ],
    ar: [
      '✅ من مطوّري هذا البوت: بوت Todorant يحوّل رسائلك على Telegram إلى مهام',
      '✅ مهامك في Telegram مع Todorant',
    ],
    fa: [
      '✅ از سازندگان این ربات: ربات Todorant پیام‌های تلگرام شما را به فهرست کارها تبدیل می‌کند',
      '✅ فهرست کارها در تلگرام با Todorant',
    ],
    hi: [
      '✅ इस बॉट के निर्माताओं की ओर से: Todorant बॉट आपके Telegram मैसेज को टू-डू में बदल देता है',
      '✅ Todorant: Telegram में टू-डू',
    ],
    uz: [
      '✅ Shu bot yaratuvchilaridan: Todorant boti Telegramdagi xabarlaringizni vazifalarga aylantiradi',
      '✅ Todorant: Telegramda vazifalar',
    ],
    id: [
      '✅ Dari pembuat bot ini: bot Todorant mengubah pesan Telegram Anda menjadi tugas',
      '✅ Todorant: tugas di Telegram',
    ],
    ms: [
      '✅ Daripada pembuat bot ini: bot Todorant menukar mesej Telegram anda kepada tugasan',
      '✅ Todorant: tugasan di Telegram',
    ],
    vi: [
      '✅ Từ tác giả của bot này: bot Todorant biến tin nhắn Telegram của bạn thành việc cần làm',
      '✅ Todorant: việc cần làm trên Telegram',
    ],
    th: [
      '✅ จากผู้สร้างบอทนี้: บอท Todorant เปลี่ยนข้อความ Telegram ของคุณเป็นรายการสิ่งที่ต้องทำ',
      '✅ Todorant: สิ่งที่ต้องทำใน Telegram',
    ],
    ja: [
      '✅ このボットの作者より：Todorantボットは、Telegramのメッセージをタスクに変えます',
      '✅ Todorant：Telegramでタスク管理',
    ],
    ko: [
      '✅ 이 봇의 제작자가 만든 Todorant 봇: Telegram 메시지를 할 일로 바꿔 줍니다',
      '✅ Todorant: Telegram 할 일',
    ],
    zh: [
      '✅ 来自本机器人的作者：Todorant 机器人可将你的 Telegram 消息变成待办事项',
      '✅ Todorant：Telegram 待办事项',
    ],
  },
  temply_bot: {
    en: [
      '📋 From the makers of this bot: Temply keeps message templates you can paste into any chat',
      '📋 Temply: message templates',
    ],
    ru: [
      '📋 От создателей этого бота: Temply хранит шаблоны сообщений, которые можно вставить в любой чат',
      '📋 Temply: шаблоны сообщений',
    ],
    es: [
      '📋 De los creadores de este bot: Temply guarda plantillas de mensajes que puedes pegar en cualquier chat',
      '📋 Temply: plantillas de mensajes',
    ],
    pt: [
      '📋 Dos criadores deste bot: o Temply guarda modelos de mensagens que você pode colar em qualquer chat',
      '📋 Temply: modelos de mensagens',
    ],
    de: [
      '📋 Von den Machern dieses Bots: Temply speichert Nachrichtenvorlagen, die du in jeden Chat einfügen kannst',
      '📋 Temply: Nachrichtenvorlagen',
    ],
    fr: [
      '📋 Des créateurs de ce bot : Temply garde des modèles de messages à coller dans n’importe quel chat',
      '📋 Temply : modèles de messages',
    ],
    it: [
      '📋 Dai creatori di questo bot: Temply conserva modelli di messaggi da incollare in qualsiasi chat',
      '📋 Temply: modelli di messaggi',
    ],
    nl: [
      '📋 Van de makers van deze bot: Temply bewaart berichtsjablonen die je in elke chat kunt plakken',
      '📋 Temply: berichtsjablonen',
    ],
    pl: [
      '📋 Od twórców tego bota: Temply przechowuje szablony wiadomości, które wkleisz w dowolnym czacie',
      '📋 Temply: szablony wiadomości',
    ],
    sv: [
      '📋 Från botens skapare: Temply sparar meddelandemallar som du kan klistra in i vilken chatt som helst',
      '📋 Temply: meddelandemallar',
    ],
    uk: [
      '📋 Від творців цього бота: Temply зберігає шаблони повідомлень, які можна вставити в будь-який чат',
      '📋 Temply: шаблони повідомлень',
    ],
    tr: [
      '📋 Bu botun yapımcılarından: Temply, her sohbete yapıştırabileceğiniz mesaj şablonlarını saklar',
      '📋 Temply: mesaj şablonları',
    ],
    ar: [
      '📋 من مطوّري هذا البوت: Temply يحفظ قوالب رسائل يمكنك لصقها في أي محادثة',
      '📋 قوالب الرسائل مع Temply',
    ],
    fa: [
      '📋 از سازندگان این ربات: Temply قالب‌های پیام را نگه می‌دارد تا در هر گفتگویی بچسبانید',
      '📋 قالب‌های پیام با Temply',
    ],
    hi: [
      '📋 इस बॉट के निर्माताओं की ओर से: Temply मैसेज टेम्पलेट सहेजता है जिन्हें आप किसी भी चैट में पेस्ट कर सकते हैं',
      '📋 Temply: मैसेज टेम्पलेट',
    ],
    uz: [
      '📋 Shu bot yaratuvchilaridan: Temply istalgan chatga qoʻyish mumkin boʻlgan xabar shablonlarini saqlaydi',
      '📋 Temply: xabar shablonlari',
    ],
    id: [
      '📋 Dari pembuat bot ini: Temply menyimpan templat pesan yang bisa Anda tempel di obrolan mana pun',
      '📋 Temply: templat pesan',
    ],
    ms: [
      '📋 Daripada pembuat bot ini: Temply menyimpan templat mesej yang boleh anda tampal dalam mana-mana sembang',
      '📋 Temply: templat mesej',
    ],
    vi: [
      '📋 Từ tác giả của bot này: Temply lưu các mẫu tin nhắn để bạn dán vào bất kỳ cuộc trò chuyện nào',
      '📋 Temply: mẫu tin nhắn',
    ],
    th: [
      '📋 จากผู้สร้างบอทนี้: Temply เก็บเทมเพลตข้อความที่คุณวางในแชทใดก็ได้',
      '📋 Temply: เทมเพลตข้อความ',
    ],
    ja: [
      '📋 このボットの作者より：Templyは、どのチャットにも貼り付けられるメッセージのテンプレートを保存します',
      '📋 Temply：メッセージのテンプレート',
    ],
    ko: [
      '📋 이 봇의 제작자가 만든 Temply: 어떤 채팅에나 붙여넣을 수 있는 메시지 템플릿을 보관합니다',
      '📋 Temply: 메시지 템플릿',
    ],
    zh: [
      '📋 来自本机器人的作者：Temply 可保存消息模板，供你粘贴到任意聊天中',
      '📋 Temply：消息模板',
    ],
  },
  check_my_text_bot: {
    en: [
      '✍️ From the makers of this bot: Check my text checks spelling in your Telegram channel posts',
      '✍️ Check my text: channel spellcheck',
    ],
    ru: [
      '✍️ От создателей этого бота: Check my text проверяет орфографию в постах вашего Telegram-канала',
      '✍️ Check my text: орфография канала',
    ],
    uk: [
      '✍️ Від творців цього бота: Check my text перевіряє правопис у дописах вашого Telegram-каналу',
      '✍️ Check my text: правопис каналу',
    ],
  },
}
