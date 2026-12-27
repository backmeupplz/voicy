const fs = require('fs')
const path = require('path')
const yaml = require('js-yaml')

const root = path.join(__dirname, '..')
const localeDir = path.join(root, 'locales')
const sourceDir = path.join(root, 'src')
const supportedLocaleFiles = [
  ...fs
    .readFileSync(
      path.join(root, 'src', 'helpers', 'language', 'uiLanguages.ts'),
      'utf8'
    )
    .matchAll(/code: '([^']+)', name:/g),
].map((match) => `${match[1]}.yaml`)

function walk(dir) {
  return fs.readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry)
    return fs.statSync(full).isDirectory() ? walk(full) : [full]
  })
}

function localeKeys(filePath) {
  return fs
    .readFileSync(filePath, 'utf8')
    .split('\n')
    .map((line) => line.match(/^([A-Za-z0-9_]+):/))
    .filter(Boolean)
    .map((match) => match[1])
}

function localeValueLines(filePath) {
  return fs
    .readFileSync(filePath, 'utf8')
    .split('\n')
    .map((line, index) => {
      const keyMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
      return {
        lineNumber: index + 1,
        text: keyMatch ? keyMatch[2] : line,
      }
    })
}

function localeValues(filePath) {
  const values = []
  let currentValue

  const lines = fs.readFileSync(filePath, 'utf8').split('\n')
  for (const [index, line] of lines.entries()) {
    const lineNumber = index + 1
    const keyMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (keyMatch) {
      currentValue = {
        key: keyMatch[1],
        lineNumber,
        text: keyMatch[2],
      }
      values.push(currentValue)
      continue
    }

    if (currentValue) {
      currentValue.text += `\n${line}`
    }
  }

  return values
}

function unescapedCharacterCount(text, character) {
  let count = 0
  let previousCharacter = ''

  for (const currentCharacter of text) {
    if (currentCharacter === character && previousCharacter !== '\\') {
      count += 1
    }
    previousCharacter = currentCharacter
  }

  return count
}

function unmatchedMarkdownMarkers(text) {
  const markers = []
  const unescapedBackticks = unescapedCharacterCount(text, '`')
  const textWithoutCode = text.replace(/(^|[^\\])`[^`]*`/g, '$1')

  if (unescapedBackticks % 2 !== 0) {
    markers.push('`')
  }

  for (const marker of ['*', '_']) {
    if (unescapedCharacterCount(textWithoutCode, marker) % 2 !== 0) {
      markers.push(marker)
    }
  }

  return markers
}

function markdownSensitiveTokens(text) {
  return [
    ...text
      .replace(/`[^`]*`/g, '')
      .matchAll(/(^|[^\\])([@/#$]?[A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)+)\b/g),
  ].map((match) => match[2])
}

// What a translation must carry over from en.yaml unchanged
function fixedTokens(text) {
  return [
    ...text.matchAll(
      /\$\{\w+\}|https:\/\/[\w./]+\w|<\/?\w+>|(?<![\p{L}\w<./])\/[a-z]+(?:\\?_[a-z]+)*(?: o(?:n|ff)\b| 15\.69)?|@\w+(?:\\_\w+)*|borodutch\.eth|(?<!\\)\*|\b6[.,]99\b|\b(?:50|100)\b/gu
    ),
  ]
    .map((match) => match[0].replace('6,99', '6.99'))
    .sort()
}

// In right-to-left text a leading / @ $ needs a left-to-right mark (U+200E)
// before it, or it's drawn on the wrong side of its word
function missingLeftToRightMarks(text) {
  return [
    ...text.matchAll(
      /(?<=\S )(?:<\w+>)?(?:\/[a-z]|@[a-z]|\$\{(?:amount|contact)|\$\d)/g
    ),
  ].filter(({ index }) => !/<code>\/donate $/.test(text.slice(0, index))).length
}

const maxLengths = {
  telegram_stars_invoice_title: 32,
  telegram_stars_invoice_description: 255,
}

const files = fs
  .readdirSync(localeDir)
  .filter((file) => file.endsWith('.yaml'))
  .sort()

const referenceKeys = new Set(localeKeys(path.join(localeDir, 'en.yaml')))
const sourceText = walk(sourceDir)
  .filter((file) => file.endsWith('.ts'))
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n')

const directKeys = new Set([
  ...[...sourceText.matchAll(/i18n\.t\(\s*['"]([A-Za-z0-9_]+)['"]/g)].map(
    (match) => match[1]
  ),
  ...[
    ...sourceText.matchAll(/i18n\.t\(\s*[^,\n]+,\s*['"]([A-Za-z0-9_]+)['"]/g),
  ].map((match) => match[1]),
  ...[
    ...sourceText.matchAll(/markdownI18n\([^,]+,\s*['"]([A-Za-z0-9_]+)['"]/g),
  ].map((match) => match[1]),
  ...[
    ...sourceText.matchAll(/htmlI18n\([^,]+,\s*['"]([A-Za-z0-9_]+)['"]/g),
  ].map((match) => match[1]),
  ...[
    ...sourceText.matchAll(
      /localizedTranscriptionText\([^,]+,\s*['"]([A-Za-z0-9_]+)['"]/g
    ),
  ].map((match) => match[1]),
  ...[
    ...sourceText.matchAll(
      /transcriptionProgressStatus(?:Html|Line)\([^,]+,\s*['"]([A-Za-z0-9_]+)['"]/g
    ),
  ].map((match) => match[1]),
])
const dynamicKeys = new Set([
  'files_false',
  'files_true',
  'lock_true',
  'lock_false',
  'silent_true',
  'silent_false',
  'transcribe_all_true',
  'transcribe_all_false',
  'promos_status_on',
  'promos_status_off',
  'promos_off',
  'promos_on',
  'promos_admins_only',
  'promos_error',
  'error_transcription_queue_full',
  'golden_borodutch_subscription_required',
  'golden_borodutch_free_transcriptions_exhausted',
  'golden_borodutch_membership_check_failed',
])
const menuKeys = [
  ...fs
    .readFileSync(path.join(sourceDir, 'helpers', 'botCommands.ts'), 'utf8')
    .matchAll(/'([a-z_]+)'/g),
].map((match) => `command_${match[1]}`)
const usedKeys = new Set([...directKeys, ...dynamicKeys, ...menuKeys])

const reference = yaml.load(
  fs.readFileSync(path.join(localeDir, 'en.yaml'), 'utf8')
)
let hasFailures = false

console.log(`Reference keys: ${referenceKeys.size}`)
console.log(`Used keys found in source: ${usedKeys.size}`)

const unexpectedFiles = files.filter(
  (file) => !supportedLocaleFiles.includes(file)
)
const missingFiles = supportedLocaleFiles.filter(
  (file) => !files.includes(file)
)

if (unexpectedFiles.length > 0) {
  hasFailures = true
  console.log(`Unsupported locale files: ${unexpectedFiles.join(', ')}`)
}

if (missingFiles.length > 0) {
  hasFailures = true
  console.log(`Missing supported locale files: ${missingFiles.join(', ')}`)
}

const missingReferenceKeys = [...usedKeys].filter(
  (key) => !referenceKeys.has(key)
)
if (missingReferenceKeys.length > 0) {
  hasFailures = true
  console.log(
    `Keys used in source but missing from en.yaml: ${missingReferenceKeys.join(
      ', '
    )}`
  )
}

for (const file of files) {
  const keys = localeKeys(path.join(localeDir, file))
  const staleKeys = keys.filter((key) => !usedKeys.has(key))
  const missingKeys = [...usedKeys].filter((key) => !keys.includes(key))

  if (staleKeys.length > 0) {
    hasFailures = true
  }

  if (missingKeys.length > 0) {
    hasFailures = true
  }

  console.log(
    `${file}: ${keys.length} keys, ${missingKeys.length} missing used keys, ${staleKeys.length} stale keys`
  )

  if (missingKeys.length > 0) {
    console.log(`  missing: ${missingKeys.join(', ')}`)
  }

  if (staleKeys.length > 0) {
    console.log(`  stale: ${staleKeys.join(', ')}`)
  }

  const messages = yaml.load(
    fs.readFileSync(path.join(localeDir, file), 'utf8')
  )
  for (const [key, text] of Object.entries(messages)) {
    const problems = []
    const expected = fixedTokens(reference[key] || '').join(' ')
    const actual = fixedTokens(text).join(' ')
    if (actual !== expected) {
      problems.push(`has "${actual}", en.yaml has "${expected}"`)
    }
    if (
      file !== 'en.yaml' &&
      text === reference[key] &&
      !['bot_source', 'bot_support'].includes(key)
    ) {
      problems.push('is still the English text')
    }
    if (text.length > (maxLengths[key] || Infinity)) {
      problems.push(`is over ${maxLengths[key]} characters`)
    }
    if (
      ['ar.yaml', 'fa.yaml'].includes(file) &&
      missingLeftToRightMarks(text)
    ) {
      problems.push('needs a U+200E before an inline / @ or $')
    }
    if (problems.length > 0) {
      hasFailures = true
      console.log(`  ${key} ${problems.join('; ')}`)
    }
  }

  const unsafeMarkdownTokens = localeValueLines(path.join(localeDir, file))
    .map(({ lineNumber, text }) => ({
      lineNumber,
      tokens: markdownSensitiveTokens(text),
    }))
    .filter(({ tokens }) => tokens.length > 0)

  if (unsafeMarkdownTokens.length > 0) {
    hasFailures = true
    console.log(
      `  unsafe bare Markdown tokens: ${unsafeMarkdownTokens
        .map(({ lineNumber, tokens }) => `${lineNumber}: ${tokens.join(', ')}`)
        .join('; ')}`
    )
  }

  const unmatchedMarkers = localeValues(path.join(localeDir, file))
    .map(({ key, lineNumber, text }) => ({
      key,
      lineNumber,
      markers: unmatchedMarkdownMarkers(text),
    }))
    .filter(({ markers }) => markers.length > 0)

  if (unmatchedMarkers.length > 0) {
    hasFailures = true
    console.log(
      `  unmatched Markdown markers: ${unmatchedMarkers
        .map(
          ({ key, lineNumber, markers }) =>
            `${key} (${lineNumber}): ${markers.join(', ')}`
        )
        .join('; ')}`
    )
  }
}

if (hasFailures) {
  process.exitCode = 1
}
