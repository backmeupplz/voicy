import { BOTS, PLAINTEXT } from '@/commands/moreTexts'
import { InlineKeyboard } from 'grammy'
import { baseLang, unitOf } from '@/helpers/promo'
import { markChatReachable } from '@/helpers/chatReachability'
import { promoHook } from '@/helpers/promoHost'
import Context from '@/models/Context'

// /more: the maker's other products (moreTexts.ts), for whoever asks in a
// private chat (a group gets no answer).

// No reply promo: no arm, holdout or cap. It reports seen and shown under this
// campaign, whose one variant is a.
const CAMPAIGN = 'more1'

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
