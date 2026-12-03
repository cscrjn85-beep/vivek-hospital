import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

/**
 * The local sandbox platform injects `DATABASE_URL=file:...` as a real process
 * env var, which overrides values from `.env` files. When we detect that
 * injected SQLite URL (dev sandbox only), we re-load the project `.env` so the
 * app uses the configured PostgreSQL/Supabase database instead.
 *
 * On Vercel the real environment variables are already correct, so this is a
 * no-op in production.
 */
function resolveEnvFromDotEnv(): void {
  const needsFix =
    !process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith('file:')
  if (!needsFix) return

  try {
    const envPath = path.join(process.cwd(), '.env')
    if (!fs.existsSync(envPath)) return
    const content = fs.readFileSync(envPath, 'utf8')
    for (const rawLine of content.split('\n')) {
      const line = rawLine.trim()
      if (!line || line.startsWith('#')) continue
      const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
      if (!match) continue
      const [, key, rawValue] = match
      const value = rawValue.replace(/^"(.*)"$/, '$1').trim()
      if (!value) continue
      if (
        key === 'DATABASE_URL' ||
        key === 'DIRECT_URL' ||
        key === 'ADMIN_TOKEN'
      ) {
        process.env[key] = value
      }
    }
  } catch {
    // Fall through — Prisma will surface a clear error if the URL is invalid.
  }
}

resolveEnvFromDotEnv()

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
