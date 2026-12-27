import { InlineKeyboard } from 'grammy'
import { uiLanguages } from '@/helpers/language/uiLanguages'

export default function languageKeyboard(isCommand: boolean) {
  const keyboard = new InlineKeyboard()
  ;[...uiLanguages]
    .sort((a, b) => (a.name < b.name ? -1 : 1))
    .forEach(({ code, name }, i) => {
      if (i && i % 2 === 0) {
        keyboard.row()
      }
      keyboard.text(name, `li~${isCommand ? 1 : 0}~${code}`)
    })
  return keyboard
}
