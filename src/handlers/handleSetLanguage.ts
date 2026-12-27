import { findUiLanguage } from '@/helpers/language/uiLanguages'
import { markdownI18n } from '@/helpers/telegramMarkdown'
import Context from '@/models/Context'
import logAnswerTime from '@/helpers/logAnswerTime'
import report from '@/helpers/report'
import sendStart from '@/helpers/sendStart'

export default async function handleSetLanguage(ctx: Context) {
  const [, command, language] = ctx.callbackQuery.data.split('~')
  const isCommand = command === '1'

  try {
    await ctx.answerCallbackQuery()
  } catch (error) {
    report(error, { ctx, location: 'handleSetLanguage.answerCallbackQuery' })
  }

  const languageObject = findUiLanguage(language)
  if (!languageObject) {
    return
  }

  ctx.dbchat.uiLanguage = languageObject.code
  ctx.dbchat.uiLanguageSelectedManually = true
  await ctx.dbchat.save()
  ctx.i18n.locale(languageObject.code)

  const successMessage = markdownI18n(ctx, 'language_success', {
    language: languageObject.name,
  })

  try {
    await ctx.editMessageText(successMessage, {
      parse_mode: 'Markdown',
    })
  } catch (error) {
    report(error, { ctx, location: 'handleSetLanguage.successEdit' })
    await ctx.reply(successMessage, {
      parse_mode: 'Markdown',
    })
  }

  if (!isCommand) {
    await sendStart(ctx)
  }

  logAnswerTime(ctx, 'setting language')
}
