import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadEnvFile } from 'node:process'
const env = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(env)) loadEnvFile(env)
export function databaseUrl() {
  const value = process.env.DATABASE_URL
  if (!value) throw new Error('DATABASE_URL is missing. Run npm run db:start or configure .env.')
  try {
    const url = new URL(value)
    const sslmode = url.searchParams.get('sslmode')
    if (['prefer', 'require', 'verify-ca'].includes(sslmode)) {
      url.searchParams.set('sslmode', 'verify-full')
      return url.toString()
    }
  } catch {
    // Leave validation of malformed connection strings to the PostgreSQL driver.
  }
  return value
}
