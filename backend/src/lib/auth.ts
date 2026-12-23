import crypto from 'node:crypto'
import type { Request, Response, NextFunction } from 'express'
import {
  countAdminUsers,
  createAdminUser,
  findAdminUserByEmail,
  incrementAdminSessionVersion,
  touchAdminLastLogin,
} from './store.js'

export const COOKIE_NAME = 'spc_admin_session'
export const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours absolute expiration

export type AdminSession = {
  email: string
  ver: number
  iat: number
  exp: number
}

function getAuthConfig() {
  const isProd = process.env.NODE_ENV === 'production'
  const email = process.env.ADMIN_EMAIL?.trim() || ''
  const password = process.env.ADMIN_PASSWORD?.trim() || ''
  const secret =
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    (isProd ? '' : 'spc-local-dev-secret-change-in-production')

  return {
    email,
    password,
    secret,
    isConfigured: Boolean(secret),
    usingDevFallback: !isProd && !process.env.ADMIN_SESSION_SECRET,
  }
}

export async function getAuthStatus() {
  const cfg = getAuthConfig()
  const adminCount = await countAdminUsers()
  return {
    isConfigured: cfg.isConfigured && (adminCount > 0 || Boolean(cfg.email && cfg.password)),
    usingDevFallback: cfg.usingDevFallback,
    defaultEmail: cfg.email,
  }
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex')
  const derived = crypto.scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${derived}`
}

function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':')
  if (parts.length !== 2) return false
  const [salt, expectedHex] = parts
  if (!salt || !expectedHex) return false
  try {
    const derivedBuf = crypto.scryptSync(password, salt, 64)
    const expectedBuf = Buffer.from(expectedHex, 'hex')
    if (derivedBuf.length !== expectedBuf.length) return false
    return crypto.timingSafeEqual(derivedBuf, expectedBuf)
  } catch {
    return false
  }
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url')
}

export function createSessionToken(email: string, sessionVersion = 1): string {
  const cfg = getAuthConfig()
  if (!cfg.secret) throw new Error('ADMIN_SESSION_SECRET is not configured.')
  const now = Math.floor(Date.now() / 1000)
  const payload: AdminSession = {
    email,
    ver: sessionVersion,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  }
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  const sig = signPayload(payloadB64, cfg.secret)
  return `${payloadB64}.${sig}`
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null
  const cfg = getAuthConfig()
  if (!cfg.secret) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payloadB64, sig] = parts
  const expectedSig = signPayload(payloadB64, cfg.secret)
  if (!safeEqual(sig, expectedSig)) return null

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as AdminSession
    if (!parsed.email || typeof parsed.exp !== 'number' || typeof parsed.ver !== 'number') {
      return null
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null
    return parsed
  } catch {
    return null
  }
}

export async function verifyActiveAdminSession(
  token: string | undefined,
): Promise<AdminSession | null> {
  const parsed = verifySessionToken(token)
  if (!parsed) return null
  const user = await findAdminUserByEmail(parsed.email)
  if (!user) return null
  if ((user.sessionVersion || 1) !== parsed.ver) return null
  return parsed
}

export async function revokeAdminSession(token: string | undefined): Promise<void> {
  const parsed = verifySessionToken(token)
  if (!parsed) return
  await incrementAdminSessionVersion(parsed.email)
}

async function ensureInitialAdminSeeded(): Promise<void> {
  const cfg = getAuthConfig()
  if (!cfg.email || !cfg.password) return
  const count = await countAdminUsers()
  if (count === 0) {
    await createAdminUser({
      email: cfg.email,
      name: 'Primary Admin',
      passwordHash: hashPassword(cfg.password),
    })
  }
}

export async function verifyDatabaseAdminLogin(
  email: string,
  password: string,
): Promise<{ ok: boolean; email?: string; sessionVersion?: number }> {
  await ensureInitialAdminSeeded()
  const user = await findAdminUserByEmail(email)
  if (user) {
    const valid = verifyPasswordHash(password, user.passwordHash)
    if (!valid) return { ok: false }
    await touchAdminLastLogin(user.email)
    return { ok: true, email: user.email, sessionVersion: user.sessionVersion || 1 }
  }
  return { ok: false }
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[COOKIE_NAME] as string | undefined
  const session = await verifyActiveAdminSession(token)
  if (!session) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }
  ;(req as Request & { adminSession?: AdminSession }).adminSession = session
  next()
}
