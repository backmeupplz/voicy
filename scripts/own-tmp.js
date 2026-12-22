// Required first by the proofs that write temp files: gives the process a temp dir of its own (os.tmpdir() and its
// children's), deleted when it exits, also when the proof fails or is stopped.
const fs = require('fs')
const os = require('os')
const path = require('path')

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'voicy-proof-'))
process.env.TMPDIR = process.env.TEMP = process.env.TMP = dir
process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }))
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => process.exit(1)) // no 'exit' event otherwise; `on`, as the runner and npm can both send it
}
