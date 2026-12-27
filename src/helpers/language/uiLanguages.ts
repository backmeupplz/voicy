export type UiLanguage = {
  code: string
  name: string
}

// Each code has its locales/<code>.yaml
export const uiLanguages: UiLanguage[] = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'pt', name: 'Português' },
  { code: 'ru', name: 'Русский' },
  { code: 'uk', name: 'Українська' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'sv', name: 'Svenska' },
  { code: 'ar', name: 'العربية' },
  { code: 'fa', name: 'فارسی' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'uz', name: 'Oʻzbekcha' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Bahasa Melayu' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'th', name: 'ไทย' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'zh-hans', name: '简体中文' },
  { code: 'zh-hant', name: '繁體中文' },
]

// Where the command menu and bot descriptions go. Telegram takes only
// two-letter codes there, so every zh user gets the Simplified text; undefined
// is the default for all languages without their own.
export const telegramLocales: { languageCode?: string; locale: string }[] =
  uiLanguages
    .filter(({ code }) => code !== 'zh-hant')
    .map(({ code }) => ({
      languageCode: code === 'en' ? undefined : code.split('-')[0],
      locale: code,
    }))

export function uiLanguageForTelegramCode(code?: string): UiLanguage {
  const tag = code?.toLowerCase()
  const base = tag?.split('-')[0]
  const locale =
    base === 'zh'
      ? /^zh-(hant|tw|hk|mo)\b/.test(tag)
        ? 'zh-hant'
        : 'zh-hans'
      : base
  return findUiLanguage(locale) || uiLanguages[0]
}

export function findUiLanguage(code: string): UiLanguage | undefined {
  return uiLanguages.find((language) => language.code === code)
}
