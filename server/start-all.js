/* 同时启动 SQLite API 与 Vite 前端
   运行：npm run dev:all */

import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const processes = []

const start = (label, args) => {
  const child = spawn(process.execPath, args, { cwd: root, stdio: 'inherit' })
  child.on('exit', code => console.log(`[${label}] 已退出，代码 ${code}`))
  processes.push(child)
}

start('API', ['--no-warnings', 'server/api.js'])
start('WEB', ['node_modules/vite/bin/vite.js', '--host', '0.0.0.0'])

const shutdown = () => {
  processes.forEach(p => p.kill())
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

console.log('佛门修行工作台：API 3001 · Web 5173')
