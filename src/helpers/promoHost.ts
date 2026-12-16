import { InlineKeyboardMarkup } from '@grammyjs/types'
import { connection } from 'mongoose'
import { keyboard, markdown, mongoStore, promos } from '@/helpers/promo'
import Context from '@/models/Context'

// Prime Radiant's reply promos in Voicy (promo.ts): in private replies to
// /start and /help, and (group mode, approvals.md 2026-11-06) as a button on a
// transcription in a group whose transcript matches a group campaign's topics
// (publishCompletedTranscriptionJob). Never in guest mode, private
// transcriptions or payments.
export const promoHook = promos(
  'voicy',
  mongoStore(connection.collection('promos'))
)

// A Markdown reply that carries a promo line or button when the user's arm
// has one; recorded once it was sent
export async function replyWithPromo(ctx: Context, text: string) {
  const d =
    ctx.chat?.type === 'private'
      ? await promoHook.decide(
          ctx.from?.id,
          'private',
          ctx.dbchat?.uiLanguage || ctx.from?.language_code
        )
      : null
  await ctx.reply(text + markdown(d?.promo), {
    link_preview_options: { is_disabled: true },
    parse_mode: 'Markdown',
    reply_markup: keyboard(d?.promo) as InlineKeyboardMarkup | undefined,
  })
  await promoHook.record(d)
}
