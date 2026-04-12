#!/usr/bin/env node
// Wrapper to ensure PATH includes node bin dir before spawning Next.js dev server
import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const nodeBinDir = '/tmp/node-v22.13.1-darwin-arm64/bin'
const nodeBinAlias = '/tmp/nodebin'

const env = {
  ...process.env,
  PATH: `${nodeBinDir}:${nodeBinAlias}:${process.env.PATH || '/usr/local/bin:/usr/bin:/bin'}`,
}

console.log('execPath:', process.execPath)
console.log('PATH being set:', env.PATH)

const child = spawn(
  process.execPath,
  [path.join(__dirname, 'node_modules/next/dist/bin/next'), 'dev', '--port', process.env.PORT || '3000'],
  { env, stdio: 'inherit', cwd: __dirname }
)

child.on('exit', (code) => process.exit(code ?? 0))
