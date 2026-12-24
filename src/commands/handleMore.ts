import { InlineKeyboard } from 'grammy'
import { baseLang, unitOf } from '@/helpers/promo'
import { markChatReachable } from '@/helpers/chatReachability'
import { promoHook } from '@/helpers/promoHost'
import Context from '@/models/Context'

// /more: the maker's other products, for whoever asks in a private chat (a
// group gets no answer). The lines and buttons are copied from Prime Radiant's
// projects/telegram-bots/promo-targets.json (honest, each says it's from the
// same maker): change them there first. A language without a text gets English.
type Text = [line: string, button: string]
type Texts = { en: Text } & Record<string, Text>

// No reply promo: no arm, holdout or cap. It reports seen and shown under this
// campaign, whose one variant is a.
const CAMPAIGN = 'more1'

const PLAINTEXT: Texts = {
  en: [
    "🔐 From the makers of this bot: Plaintext, an open-source password manager whose server can't read your passwords",
    '🔐 Plaintext: password manager',
  ],
  ru: [
    '🔐 От создателей этого бота: Plaintext, менеджер паролей с открытым кодом, сервер которого не может прочитать ваши пароли',
    '🔐 Plaintext: менеджер паролей',
  ],
  es: [
    '🔐 De los creadores de este bot: Plaintext, un gestor de contraseñas de código abierto cuyo servidor no puede leerlas',
    '🔐 Plaintext: gestor de contraseñas',
  ],
  pt: [
    '🔐 Dos criadores deste bot: Plaintext, um gerenciador de senhas de código aberto cujo servidor não consegue lê-las',
    '🔐 Plaintext: gerenciador de senhas',
  ],
}

const BOTS: Record<string, Texts> = {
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
    pt: [
      '⚖️ Dos criadores deste bot: o Banofbot deixa o grupo votar para banir um troll',
      '⚖️ Banofbot: banir por votação',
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
    pt: [
      '✅ Dos criadores deste bot: o bot Todorant transforma suas mensagens no Telegram em tarefas e sapos',
      '✅ Todorant: tarefas no Telegram',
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
  },
}

// Plaintext's link goes through /go, which counts the tap, once campaigns.json
// has the campaign (/go doesn't know it before that), else straight to the site.
// The utm_source /go adds is the campaign's bot, whichever bot the tap was in.
function plaintextUrl(unit: string) {
  const cfg = promoHook.config()
  const live =
    cfg?.base &&
    Array.isArray(cfg.campaigns) &&
    cfg.campaigns.some(
      (c) => c?.id === CAMPAIGN && c.variants?.some((v) => v?.id === 'a')
    )
  return live
    ? `${cfg.base}/${CAMPAIGN}/a?u=${unit}`
    : `https://getplaintext.org/?utm_source=voicy&utm_medium=telegram&utm_campaign=${CAMPAIGN}-a&utm_content=a`
}

export default async function handleMore(ctx: Context) {
  if (ctx.chat?.type !== 'private' || !ctx.from) return
  const token = process.env.PROMO === 'off' ? '' : process.env.PROMO_TOKEN || ''
  const unit = unitOf(token, CAMPAIGN, ctx.from.id)
  const url = plaintextUrl(unit)
  const lang = baseLang(ctx.dbchat?.uiLanguage || ctx.from.language_code)
  const rows = [
    { texts: PLAINTEXT, url },
    ...Object.entries(BOTS).map(([bot, texts]) => ({
      texts,
      url: `https://t.me/${bot}?start=${CAMPAIGN}-a-voicy`,
    })),
  ].map(({ texts, url }) => ({ text: texts[lang] ?? texts.en, url }))
  await ctx.reply(rows.map(({ text }) => text[0]).join('\n\n'), {
    reply_markup: InlineKeyboard.from(
      rows.map(({ text, url }) => [InlineKeyboard.url(text[1], url)])
    ),
  })
  if (token)
    await promoHook.record({
      campaign: CAMPAIGN,
      arm: 'a',
      unit,
      promo: { text: '', url, format: 'button' },
    })
  await markChatReachable(ctx, '/more')
}
