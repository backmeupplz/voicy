require('reflect-metadata')
require('module-alias/register')

const assert = require('assert')

const handleSetLanguage = require('../dist/handlers/handleSetLanguage').default
const handleStart = require('../dist/commands/handleStart').default
const {
  findUiLanguage,
  uiLanguageForTelegramCode,
  uiLanguages,
} = require('../dist/helpers/language/uiLanguages')
const languageKeyboard =
  require('../dist/helpers/language/languageKeyboard').default
const configureBotCommands =
  require('../dist/helpers/configureBotCommands').default
const i18n = require('../dist/helpers/i18n').default
const { publicBotCommands } = require('../dist/helpers/botCommands')
const telegramAllowedUpdates =
  require('../dist/helpers/telegramAllowedUpdates').default

const languageCases = [
  ['en', 'English'],
  ['de', 'Deutsch'],
  ['es', 'Español'],
  ['pt', 'Português'],
  ['ru', 'Русский'],
  ['uk', 'Українська'],
  ['tr', 'Türkçe'],
  ['fr', 'Français'],
  ['it', 'Italiano'],
  ['nl', 'Nederlands'],
  ['pl', 'Polski'],
  ['sv', 'Svenska'],
  ['ar', 'العربية'],
  ['fa', 'فارسی'],
  ['hi', 'हिन्दी'],
  ['uz', 'Oʻzbekcha'],
  ['id', 'Bahasa Indonesia'],
  ['ms', 'Bahasa Melayu'],
  ['vi', 'Tiếng Việt'],
  ['th', 'ไทย'],
  ['ja', '日本語'],
  ['ko', '한국어'],
  ['zh-hans', '简体中文'],
  ['zh-hant', '繁體中文'],
]

function createContext({
  telegramLanguage = 'en',
  uiLanguage = 'en',
  selectedLanguage = 'ru',
  manual = false,
  editMessageText,
} = {}) {
  const calls = []
  const dbchat = {
    uiLanguage,
    uiLanguageSelectedManually: manual,
    async save() {
      calls.push(['save', this.uiLanguage, this.uiLanguageSelectedManually])
      return this
    },
  }

  const i18n = {
    currentLocale: uiLanguage,
    locale(language) {
      if (language) {
        this.currentLocale = language
      }
      return this.currentLocale
    },
    t(key, replacements) {
      return `${this.currentLocale}:${key}:${replacements?.language || ''}`
    },
  }

  return {
    ctx: {
      timeReceived: new Date(),
      callbackQuery: { data: `li~1~${selectedLanguage}` },
      dbchat,
      i18n,
      editMessageText:
        editMessageText ||
        (async (text, options) => calls.push(['edit', text, options])),
      answerCallbackQuery: async () => calls.push(['answerCallbackQuery']),
      reply: async (text, options) => calls.push(['reply', text, options]),
      msg: { message_id: 1 },
      from: { language_code: telegramLanguage },
      chat: { id: 1 },
    },
    calls,
  }
}

async function provesManualLanguageSurvivesStart() {
  const { ctx, calls } = createContext()

  await handleSetLanguage(ctx)

  assert.equal(ctx.dbchat.uiLanguage, 'ru')
  assert.equal(ctx.dbchat.uiLanguageSelectedManually, true)
  assert.deepEqual(calls[0], ['answerCallbackQuery'])
  assert.deepEqual(calls[1], ['save', 'ru', true])
  assert.equal(calls[2][0], 'edit')
  assert.equal(calls[2][1], 'ru:language_success:Русский')

  calls.length = 0

  await handleStart(ctx)

  assert.equal(ctx.dbchat.uiLanguage, 'ru')
  assert.equal(ctx.i18n.currentLocale, 'ru')
  assert.deepEqual(calls, [
    [
      'reply',
      'ru:start:',
      {
        link_preview_options: { is_disabled: true },
        parse_mode: 'Markdown',
        reply_markup: undefined,
      },
    ],
  ])
}

async function provesEverySupportedLanguageCanBeSelected() {
  for (const [code, name] of languageCases) {
    const { ctx, calls } = createContext({ selectedLanguage: code })

    await handleSetLanguage(ctx)

    assert.equal(ctx.dbchat.uiLanguage, code)
    assert.equal(ctx.dbchat.uiLanguageSelectedManually, true)
    assert.deepEqual(calls[0], ['answerCallbackQuery'])
    assert.deepEqual(calls[1], ['save', code, true])
    assert.equal(calls[2][0], 'edit')
    assert.equal(calls[2][1], `${code}:language_success:${name}`)
  }
}

function provesLanguageRegistryContainsExpectedLabels() {
  assert.deepEqual(
    uiLanguages.map(({ code, name }) => [code, name]),
    languageCases
  )

  for (const [code, name] of languageCases) {
    assert.equal(findUiLanguage(code).name, name)
    // The real i18n has this locale's own file, not the English fallback
    assert.equal(i18n.missingKeys(code).length, 0)
    assert.equal(i18n.createContext(code).locale(), code)
  }
}

function provesTelegramLanguageCodesInitializeSupportedChats() {
  assert.equal(uiLanguageForTelegramCode('de').code, 'de')
  assert.equal(uiLanguageForTelegramCode('es-MX').code, 'es')
  assert.equal(uiLanguageForTelegramCode('pt-BR').code, 'pt')
  assert.equal(uiLanguageForTelegramCode('uk').code, 'uk')
  assert.equal(uiLanguageForTelegramCode('tr').code, 'tr')
  for (const [code] of languageCases) {
    assert.equal(uiLanguageForTelegramCode(code).code, code)
  }
  for (const code of ['zh', 'zh-CN', 'zh-hans', 'zh-Hans-HK', 'zh-hans-raw']) {
    assert.equal(uiLanguageForTelegramCode(code).code, 'zh-hans', code)
  }
  for (const code of ['zh-TW', 'zh-HK', 'zh-Hant', 'zh-hant-tw']) {
    assert.equal(uiLanguageForTelegramCode(code).code, 'zh-hant', code)
  }
  for (const code of ['cs', 'fil', '', undefined]) {
    assert.equal(uiLanguageForTelegramCode(code).code, 'en', code)
  }
}

function provesKeyboardOffersEveryLanguageOnce() {
  const rows = languageKeyboard(true).inline_keyboard
  assert(rows.every((row) => row.length === 2))
  assert.deepEqual(
    rows
      .flat()
      .map((button) => [button.callback_data, button.text])
      .sort(),
    languageCases.map(([code, name]) => [`li~1~${code}`, name]).sort()
  )
  assert.equal(uiLanguageForTelegramCode('cs').code, 'en')
}

async function provesCommandMenusSyncPerLanguage() {
  const menus = {}
  const sets = []
  const api = {
    getMyCommands: async ({ language_code = 'default' }) =>
      menus[language_code] || [],
    setMyCommands: async (commands, { language_code = 'default' }) => {
      if (language_code === 'es') {
        throw new Error('Too Many Requests')
      }
      sets.push(language_code)
      menus[language_code] = commands
    },
  }
  const errors = []
  const originalError = console.error
  console.error = (...args) => errors.push(args)
  try {
    await configureBotCommands(api)
  } finally {
    console.error = originalError
  }
  // One failing language doesn't stop the others; zh is one menu
  assert.equal(errors.length, 1)
  assert.deepEqual(
    [...sets, 'es'].sort(),
    [
      'default',
      'zh',
      ...languageCases
        .map(([code]) => code)
        .filter((code) => code.length === 2 && code !== 'en'),
    ].sort()
  )
  assert.equal(menus.default[0].description, 'Start Voicy')
  assert.equal(menus.zh[0].description, '启动 Voicy')

  // A restart with nothing changed only reads
  menus.es = i18nMenu('es')
  sets.length = 0
  await configureBotCommands(api)
  assert.deepEqual(sets, [])
}

function i18nMenu(locale) {
  return publicBotCommands.map((command) => ({
    command,
    description: i18n.t(locale, `command_${command}`),
  }))
}

async function provesTelegramLanguageStillInitializesUnselectedChats() {
  const { ctx, calls } = createContext({
    telegramLanguage: 'ru',
    uiLanguage: 'en',
    manual: false,
  })

  await handleStart(ctx)

  assert.equal(ctx.dbchat.uiLanguage, 'ru')
  assert.equal(ctx.dbchat.uiLanguageSelectedManually, false)
  assert.deepEqual(calls[0], ['save', 'ru', false])
  assert.deepEqual(calls[1], [
    'reply',
    'ru:start:',
    {
      link_preview_options: { is_disabled: true },
      parse_mode: 'Markdown',
      reply_markup: undefined,
    },
  ])
}

async function provesLanguageCallbackFallsBackWhenEditFails() {
  const { ctx, calls } = createContext({
    editMessageText: async () => {
      calls.push(['editFailed'])
      throw new Error('message is not modified')
    },
  })

  const originalLog = console.log
  console.log = () => undefined
  try {
    await handleSetLanguage(ctx)
  } finally {
    console.log = originalLog
  }

  assert.equal(ctx.dbchat.uiLanguage, 'ru')
  assert.equal(ctx.dbchat.uiLanguageSelectedManually, true)
  assert.deepEqual(calls[0], ['answerCallbackQuery'])
  assert.deepEqual(calls[1], ['save', 'ru', true])
  assert.deepEqual(calls[2], ['editFailed'])
  assert.deepEqual(calls[3], [
    'reply',
    'ru:language_success:Русский',
    { parse_mode: 'Markdown' },
  ])
}

function provesRuntimePollsForCallbackQueries() {
  assert(telegramAllowedUpdates.includes('callback_query'))
}

Promise.resolve()
  .then(provesRuntimePollsForCallbackQueries)
  .then(provesLanguageRegistryContainsExpectedLabels)
  .then(provesTelegramLanguageCodesInitializeSupportedChats)
  .then(provesKeyboardOffersEveryLanguageOnce)
  .then(provesCommandMenusSyncPerLanguage)
  .then(provesEverySupportedLanguageCanBeSelected)
  .then(provesManualLanguageSurvivesStart)
  .then(provesTelegramLanguageStillInitializesUnselectedChats)
  .then(provesLanguageCallbackFallsBackWhenEditFails)
  .then(() => {
    console.log('language selection proof passed')
  })
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
