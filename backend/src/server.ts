import 'dotenv/config'
import crypto from 'node:crypto'
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import multer from 'multer'
import {
  COOKIE_NAME,
  SESSION_TTL_SECONDS,
  createSessionToken,
  getAuthStatus,
  hashPassword,
  requireAdmin,
  revokeAdminSession,
  verifyActiveAdminSession,
  verifyDatabaseAdminLogin,
  type AdminSession,
} from './lib/auth.js'
import { createCloudinaryUploadSignature, uploadMediaBuffer } from './lib/media-upload.js'
import {
  countAdminUsers,
  createAdminUser,
  createVolunteer,
  deleteAdminUser,
  deleteVolunteer,
  getGallery,
  getPublicAdminUsers,
  getPublicContent,
  getSiteImages,
  getStorageStatus,
  getTrafficStats,
  getVideos,
  getVolunteers,
  recordPageView,
  saveGallery,
  saveSiteImages,
  saveVideos,
  updateVolunteerStatus,
  type SiteImages,
  type VolunteerStatus,
} from './lib/store.js'
import type { GalleryImage, VideoStory } from './lib/default-content.js'

const app = express()
const port = Number(process.env.PORT || 4000)
const allowedOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:3000'

app.disable('x-powered-by')
app.set('trust proxy', 1)

// Lightweight keep-alive health check (before CORS/cookie/body middleware, no DB or external calls)
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
)
app.use(cookieParser())
app.use(express.json({ limit: '512kb' }))

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 },
})

const MAX_RATE_LIMIT_ENTRIES = 10_000

function createRateLimiter(options: {
  windowMs: number
  max: number
  keyPrefix: string
  message: string
}) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  const cleanup = setInterval(() => {
    const now = Date.now()
    for (const [k, v] of hits.entries()) {
      if (v.resetAt <= now) hits.delete(k)
    }
  }, Math.min(options.windowMs, 60_000))
  cleanup.unref?.()

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now()
    const ip = getClientIp(req)
    const key = `${options.keyPrefix}:${ip}`

    if (hits.size >= MAX_RATE_LIMIT_ENTRIES && !hits.has(key)) {
      for (const [k, v] of hits.entries()) {
        if (v.resetAt <= now) hits.delete(k)
      }
      // If still full under a distributed flood, evict oldest entries
      if (hits.size >= MAX_RATE_LIMIT_ENTRIES) {
        const firstKey = hits.keys().next().value
        if (firstKey) hits.delete(firstKey)
      }
    }

    const existing = hits.get(key)
    const entry =
      existing && existing.resetAt > now ? existing : { count: 0, resetAt: now + options.windowMs }
    entry.count += 1
    hits.set(key, entry)

    const remaining = Math.max(0, options.max - entry.count)
    const resetSeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000))
    res.setHeader('RateLimit-Limit', String(options.max))
    res.setHeader('RateLimit-Remaining', String(remaining))
    res.setHeader('RateLimit-Reset', String(resetSeconds))

    if (entry.count > options.max) {
      res.setHeader('Retry-After', String(resetSeconds))
      res.status(429).json({ error: options.message })
      return
    }

    next()
  }
}

const apiGeneralLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 180,
  keyPrefix: 'api',
  message: 'Too many requests. Please slow down and try again shortly.',
})

const contentLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 120,
  keyPrefix: 'content',
  message: 'Too many content requests. Please try again in a minute.',
})

const analyticsLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 60,
  keyPrefix: 'analytics',
  message: 'Analytics rate limit exceeded.',
})

const volunteerLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyPrefix: 'volunteer',
  message: 'Too many volunteer submissions from this network. Please try again later.',
})

app.use('/api', apiGeneralLimiter)

const MAX_ATTEMPTS = 5
const WINDOW_MS = 15 * 60 * 1000
const failedAttempts = new Map<string, { count: number; resetAt: number }>()
const VALID_STATUSES = new Set<VolunteerStatus>(['New', 'Contacted', 'Active', 'Archived'])

function getRateLimitBlock(keys: string[], now: number): number | null {
  let maxResetAt: number | null = null
  for (const key of keys) {
    const entry = failedAttempts.get(key)
    if (!entry) continue
    if (entry.resetAt <= now) {
      failedAttempts.delete(key)
      continue
    }
    if (entry.count >= MAX_ATTEMPTS) {
      if (maxResetAt === null || entry.resetAt > maxResetAt) {
        maxResetAt = entry.resetAt
      }
    }
  }
  return maxResetAt
}

function recordFailedAttempt(keys: string[], now: number) {
  // Prune stale entries occasionally to keep memory bounded
  if (failedAttempts.size > 1000) {
    for (const [k, v] of failedAttempts.entries()) {
      if (v.resetAt <= now) failedAttempts.delete(k)
    }
  }
  for (const key of keys) {
    const existing = failedAttempts.get(key)
    const entry =
      existing && existing.resetAt > now ? existing : { count: 0, resetAt: now + WINDOW_MS }
    entry.count += 1
    failedAttempts.set(key, entry)
  }
}

function getClientIp(req: Request): string {
  const forwarded = (req.headers['x-forwarded-for'] as string) || ''
  return forwarded.split(',')[0]?.trim() || req.ip || 'unknown'
}

// Health & Public Content
app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'spc-backend',
    message: 'Shree Padm Charitable Trust API is running',
    health: '/api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=10')
  res.json({ ok: true, service: 'spc-backend', storage: getStorageStatus() })
})

let serializedContentCache: { json: string; etag: string; expiresAt: number } | null = null

async function getSerializedPublicContent(): Promise<{ json: string; etag: string }> {
  const now = Date.now()
  if (serializedContentCache && serializedContentCache.expiresAt > now) {
    return serializedContentCache
  }
  const content = await getPublicContent()
  const json = JSON.stringify(content)
  const etag = `"${crypto.createHash('sha1').update(json).digest('hex').slice(0, 16)}"`
  serializedContentCache = { json, etag, expiresAt: now + 60_000 }
  return serializedContentCache
}

app.get('/api/content', contentLimiter, async (req, res) => {
  const cached = await getSerializedPublicContent()
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=600')
  res.setHeader('ETag', cached.etag)
  if (req.headers['if-none-match'] === cached.etag) {
    res.status(304).end()
    return
  }
  res.type('application/json').send(cached.json)
})

// Public Analytics & Volunteers
app.post('/api/analytics/track', analyticsLimiter, async (req, res) => {
  try {
    // If an authenticated admin navigates back to the public website, end the admin session on the backend
    // and exclude the visit from website traffic analytics.
    const token = req.cookies?.[COOKIE_NAME] as string | undefined
    if (token) {
      const adminSession = await verifyActiveAdminSession(token)
      if (adminSession) {
        await revokeAdminSession(token)
        res.clearCookie(COOKIE_NAME, {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
        })
        res.json({ ok: true, skipped: true, sessionEnded: true })
        return
      }
    }

    const body = req.body as { path?: string; referrer?: string }
    await recordPageView({
      path: body.path || '/',
      referrer: body.referrer || (req.headers.referer as string) || '',
      userAgent: (req.headers['user-agent'] as string) || '',
      ip: getClientIp(req),
    })
    res.json({ ok: true })
  } catch {
    res.json({ ok: false })
  }
})

app.post('/api/volunteers', volunteerLimiter, async (req, res) => {
  try {
    const body = req.body as {
      name?: string
      phone?: string
      email?: string
      city?: string
      interest?: string
      availability?: string
      message?: string
    }
    if (!body.name?.trim() || !body.phone?.trim() || !body.email?.trim()) {
      res.status(400).json({ error: 'Please fill in your name, phone number, and email.' })
      return
    }
    const record = await createVolunteer({
      name: body.name,
      phone: body.phone,
      email: body.email,
      city: body.city,
      interest: body.interest,
      availability: body.availability,
      message: body.message,
    })
    res.status(201).json({ ok: true, id: record.id })
  } catch {
    res.status(500).json({ error: 'Unable to submit your application right now.' })
  }
})

function setNoCacheHeaders(res: Response) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
  res.setHeader('Pragma', 'no-cache')
  res.setHeader('Expires', '0')
}

// Auth Routes
app.use('/api/auth', (_req, res, next) => {
  setNoCacheHeaders(res)
  next()
})

app.get('/api/auth/status', async (req, res) => {
  const token = req.cookies?.[COOKIE_NAME] as string | undefined
  const session = await verifyActiveAdminSession(token)
  const authStatus = await getAuthStatus()
  res.json({
    authenticated: Boolean(session),
    session: session ? { email: session.email, exp: session.exp } : null,
    accessAllowed: true,
    ...authStatus,
  })
})

app.get('/api/auth/me', async (req, res) => {
  const token = req.cookies?.[COOKIE_NAME] as string | undefined
  const session = await verifyActiveAdminSession(token)
  if (!session) {
    res.status(401).json({ authenticated: false })
    return
  }
  res.json({ authenticated: true, email: session.email })
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const authStatus = await getAuthStatus()
    if (!authStatus.isConfigured) {
      res.status(503).json({
        error: 'Admin authentication is not configured (missing ADMIN_SESSION_SECRET or seeded admin user).',
      })
      return
    }

    const body = req.body as { email?: string; password?: string }
    const email = body.email?.trim() || ''
    const password = body.password || ''
    const normalizedEmail = email.toLowerCase()
    const ip = getClientIp(req)
    const now = Date.now()
    const limitKeys = [`ip:${ip}`, ...(normalizedEmail ? [`email:${normalizedEmail}`] : [])]

    const blockedUntil = getRateLimitBlock(limitKeys, now)
    if (blockedUntil !== null) {
      const retryAfterSeconds = Math.max(1, Math.ceil((blockedUntil - now) / 1000))
      const waitMinutes = Math.ceil(retryAfterSeconds / 60)
      res.setHeader('Retry-After', String(retryAfterSeconds))
      res.status(429).json({
        error: `Too many failed login attempts. Please try again in ${waitMinutes} minute(s).`,
      })
      return
    }

    const result = await verifyDatabaseAdminLogin(email, password)

    if (!result.ok || !result.email) {
      recordFailedAttempt(limitKeys, now)
      res.status(401).json({ error: 'Invalid email or password.' })
      return
    }

    for (const key of limitKeys) {
      failedAttempts.delete(key)
    }
    const token = createSessionToken(result.email, result.sessionVersion || 1)
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: SESSION_TTL_SECONDS * 1000,
    })
    res.json({ ok: true, email: result.email })
  } catch {
    res.status(400).json({ error: 'Unable to process login request.' })
  }
})

app.post('/api/auth/logout', async (req, res) => {
  try {
    const token = req.cookies?.[COOKIE_NAME] as string | undefined
    await revokeAdminSession(token)
  } catch {
    // Always clear cookie even if session revocation fails
  }
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  })
  res.json({ ok: true })
})

// Protected Admin Routes
app.use('/api/admin', (_req, res, next) => {
  setNoCacheHeaders(res)
  next()
})

app.get('/api/admin/overview', requireAdmin, async (req, res) => {
  const session = (req as Request & { adminSession?: AdminSession }).adminSession!
  const [stats, videos, gallery, siteImages, volunteers, adminUsers] = await Promise.all([
    getTrafficStats(14),
    getVideos(),
    getGallery(),
    getSiteImages(),
    getVolunteers(),
    getPublicAdminUsers(),
  ])
  res.json({
    stats,
    videos,
    gallery,
    siteImages,
    volunteers,
    adminUsers,
    storageStatus: getStorageStatus(),
    adminEmail: session.email,
  })
})

app.put('/api/admin/videos', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { videos?: VideoStory[] }
    if (!Array.isArray(body.videos)) {
      res.status(400).json({ error: 'Invalid videos payload.' })
      return
    }
    const updated = await saveVideos(body.videos)
    serializedContentCache = null
    res.json({ ok: true, videos: updated })
  } catch {
    res.status(500).json({ error: 'Failed to save videos.' })
  }
})

app.put('/api/admin/gallery', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { gallery?: GalleryImage[] }
    if (!Array.isArray(body.gallery)) {
      res.status(400).json({ error: 'Invalid gallery payload.' })
      return
    }
    const updated = await saveGallery(body.gallery)
    serializedContentCache = null
    res.json({ ok: true, gallery: updated })
  } catch {
    res.status(500).json({ error: 'Failed to save gallery.' })
  }
})

app.put('/api/admin/site-images', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { siteImages?: SiteImages }
    if (!body.siteImages) {
      res.status(400).json({ error: 'Invalid siteImages payload.' })
      return
    }
    const updated = await saveSiteImages(body.siteImages)
    serializedContentCache = null
    res.json({ ok: true, siteImages: updated })
  } catch {
    res.status(500).json({ error: 'Failed to save site images.' })
  }
})

app.post('/api/admin/upload-signature', requireAdmin, (req: Request, res: Response) => {
  const folder = req.body?.folder === 'videos' ? 'videos' : 'images'
  res.json(createCloudinaryUploadSignature(folder))
})

app.post('/api/admin/upload', requireAdmin, upload.single('file'), async (req: Request, res: Response) => {
  try {
    const file = req.file
    const folder = req.body?.folder === 'videos' ? 'videos' : 'images'
    if (!file) {
      res.status(400).json({ error: 'No file provided.' })
      return
    }
    const result = await uploadMediaBuffer({
      buffer: file.buffer,
      mimeType: file.mimetype,
      originalName: file.originalname,
      folder,
    })
    res.json({ ok: true, ...result })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload failed.'
    res.status(400).json({ error: message })
  }
})

app.get('/api/admin/volunteers', requireAdmin, async (_req, res) => {
  const volunteers = await getVolunteers()
  res.json({ volunteers })
})

app.patch('/api/admin/volunteers', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { id?: string; status?: VolunteerStatus }
    if (!body.id || !body.status || !VALID_STATUSES.has(body.status)) {
      res.status(400).json({ error: 'Invalid volunteer status update.' })
      return
    }
    await updateVolunteerStatus(body.id, body.status)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Failed to update volunteer status.' })
  }
})

app.delete('/api/admin/volunteers', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { id?: string }
    if (!body.id) {
      res.status(400).json({ error: 'Missing volunteer id.' })
      return
    }
    await deleteVolunteer(body.id)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Failed to delete volunteer.' })
  }
})

app.get('/api/admin/users', requireAdmin, async (_req, res) => {
  const users = await getPublicAdminUsers()
  res.json({ users })
})

app.post('/api/admin/users', requireAdmin, async (req, res) => {
  try {
    const body = req.body as { email?: string; name?: string; password?: string }
    const email = body.email?.trim().toLowerCase() || ''
    const name = body.name?.trim() || 'Admin'
    const password = body.password || ''
    if (!email || !password || password.length < 8) {
      res.status(400).json({
        error: 'Please provide a valid email and a password of at least 8 characters.',
      })
      return
    }
    const user = await createAdminUser({
      email,
      name,
      passwordHash: hashPassword(password),
    })
    res.status(201).json({ ok: true, user })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create admin user.'
    res.status(400).json({ error: message })
  }
})

app.delete('/api/admin/users', requireAdmin, async (req, res) => {
  const session = (req as Request & { adminSession?: AdminSession }).adminSession!
  try {
    const users = await getPublicAdminUsers()
    if (users.length <= 1) {
      res.status(400).json({ error: 'Cannot delete the last remaining admin account.' })
      return
    }
    const body = req.body as { id?: string; email?: string }
    if (!body.id) {
      res.status(400).json({ error: 'Missing admin user id.' })
      return
    }
    const target = users.find((u) => u.id === String(body.id))
    if (!target) {
      res.status(404).json({ error: 'Admin user not found.' })
      return
    }
    if (target.isPrimary) {
      res.status(403).json({ error: 'The Primary Admin account cannot be removed.' })
      return
    }
    if (target.email.toLowerCase() === session.email.toLowerCase()) {
      res.status(400).json({ error: 'You cannot delete the currently signed-in admin account.' })
      return
    }
    await deleteAdminUser(target.id)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Failed to delete admin user.' })
  }
})

const server = app.listen(port, () => {
  console.log(`SPC Backend listening on http://127.0.0.1:${port}`)
})
server.keepAliveTimeout = 61000
server.headersTimeout = 62000
