import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

if (process.env.VERCEL !== '1') process.exit(0)

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const publicDir = join(root, 'public')
mkdirSync(publicDir, { recursive: true })
rmSync(join(publicDir, 'assets'), { recursive: true, force: true })
rmSync(join(publicDir, 'index.html'), { force: true })
cpSync(dist, publicDir, { recursive: true, force: true })
console.log('Prepared Vite static assets for Vercel')
