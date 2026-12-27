import { BotCommand } from '@grammyjs/types'
import { publicBotCommands } from '@/helpers/botCommands'
import { telegramLocales } from '@/helpers/language/uiLanguages'
import i18n from '@/helpers/i18n'

type LanguageOption = { language_code?: string }

export type CommandsApi = {
  getMyCommands: (other: LanguageOption) => Promise<BotCommand[]>
  setMyCommands: (
    commands: BotCommand[],
    other: LanguageOption
  ) => Promise<unknown>
}

// One language at a time and only the menus Telegram has differently, so a
// restart doesn't spend the rate limit. A failing language is logged and the
// others still sync.
export default async function configureBotCommands(api: CommandsApi) {
  for (const { languageCode, locale } of telegramLocales) {
    const language = languageCode ? { language_code: languageCode } : {}
    const wanted = publicBotCommands.map((command) => ({
      command,
      description: i18n.t(locale, `command_${command}`),
    }))
    const same = (current: BotCommand[]) =>
      current.length === wanted.length &&
      wanted.every(
        ({ command, description }, i) =>
          current[i].command === command &&
          current[i].description === description
      )
    try {
      if (!same(await api.getMyCommands(language))) {
        await api.setMyCommands(wanted, language)
      }
    } catch (error) {
      console.error(
        `Could not configure bot command menu (${languageCode || 'default'})`,
        error
      )
    }
  }
}
