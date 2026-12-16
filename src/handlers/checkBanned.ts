import { NextFunction } from 'grammy'
import Context from '@/models/Context'

export default function checkBanned(ctx: Context, next: NextFunction) {
  if (ctx.dbchat.banned) {
    return ctx.reply(ctx.i18n.t('banned'), {
      link_preview_options: { is_disabled: true },
    })
  }
  return next()
}
