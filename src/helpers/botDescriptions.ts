import { telegramLocales } from '@/helpers/language/uiLanguages'
import i18n from '@/helpers/i18n'

// The "What can this bot do?" text above the Start button (description) and
// the profile/share text (short description), set from code at startup so
// they can't drift from the bot again. Plain text: Telegram renders no markup.
// The texts live in locales/*.yaml as bot_*.
export type BotDescriptionText = {
  // undefined is the default for every language without its own text
  languageCode?: string
  intro: string
  commands: string
  donation: string
  source: string
  support: string
  shortDescription: string
}

export const sourceUrl = 'https://github.com/backmeupplz/voicy'
export const supportContact = '@borodutch_support'

// Telegram's limits for setMyDescription and setMyShortDescription
export const maxDescriptionLength = 512
export const maxShortDescriptionLength = 120

export const botDescriptionTexts: BotDescriptionText[] = telegramLocales.map(
  ({ languageCode, locale }) => ({
    languageCode,
    intro: i18n.t(locale, 'bot_intro'),
    commands: i18n.t(locale, 'bot_commands'),
    donation: i18n.t(locale, 'bot_donation'),
    source: i18n.t(locale, 'bot_source', { url: sourceUrl }),
    support: i18n.t(locale, 'bot_support', { contact: supportContact }),
    shortDescription: i18n.t(locale, 'bot_short_description'),
  })
)

// The donation sentence is only true while the donation wall is on
export function botDescription(
  text: BotDescriptionText,
  { donationWall }: { donationWall: boolean }
) {
  return [
    text.intro,
    text.commands,
    ...(donationWall ? [text.donation] : []),
    `${text.source}\n${text.support}`,
  ].join('\n\n')
}
