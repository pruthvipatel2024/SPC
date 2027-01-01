import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'
import {
  defaultGalleryImages,
  defaultVideoStories,
  type GalleryImage,
  type VideoStory,
} from './default-content.js'

export type SiteImages = {
  heroImage: string
  aboutImage: string
}

const defaultSiteImages: SiteImages = {
  heroImage: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425045/SPC/images/hero.png',
  aboutImage: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425046/SPC/images/about.png',
}

type PageViewRecord = {
  id: string
  path: string
  referrer: string
  device: 'Desktop' | 'Mobile' | 'Tablet' | 'Bot'
  visitorHash: string
  createdAt: string
}

export type TrafficStats = {
  totalViews: number
  todayViews: number
  last7DaysViews: number
  last30DaysViews: number
  uniqueVisitors30d: number
  dailySeries: { date: string; label: string; views: number; uniqueVisitors: number }[]
  topPages: { path: string; views: number; share: number }[]
  deviceBreakdown: { device: string; views: number; share: number }[]
  recentVisits: { path: string; referrer: string; device: string; createdAt: string }[]
}

export type VolunteerStatus = 'New' | 'Contacted' | 'Active' | 'Archived'

export type VolunteerRecord = {
  id: string
  name: string
  phone: string
  email: string
  city: string
  interest: string
  availability: string
  message: string
  status: VolunteerStatus
  createdAt: string
}

export type AdminUserRecord = {
  id: string
  email: string
  name: string
  passwordHash: string
  sessionVersion: number
  createdAt: string
  lastLoginAt?: string | null
}

export type PublicAdminUser = Omit<AdminUserRecord, 'passwordHash' | 'sessionVersion'> & {
  isPrimary?: boolean
}

type LocalStoreSchema = {
  videos?: VideoStory[]
  gallery?: GalleryImage[]
  siteImages?: SiteImages
  pageViews: PageViewRecord[]
  volunteers?: VolunteerRecord[]
  adminUsers?: AdminUserRecord[]
}

const LOCAL_STORE_PATH = path.join(process.cwd(), '.data', 'store.json')

let cachedSqlUrl: string | null = null
let cachedSqlClient: ReturnType<typeof neon<false, false>> | null = null

function getSql() {
  const url = process.env.DATABASE_URL?.trim() || null
  if (!url) return null
  if (cachedSqlClient && cachedSqlUrl === url) return cachedSqlClient
  cachedSqlUrl = url
  cachedSqlClient = neon(url)
  return cachedSqlClient
}

export function getStorageStatus() {
  const hasCloudinary = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim(),
  )
  return {
    database: process.env.DATABASE_URL?.trim() ? ('postgres' as const) : ('local-file' as const),
    blob: hasCloudinary
      ? ('cloudinary' as const)
      : process.env.BLOB_READ_WRITE_TOKEN?.trim()
        ? ('vercel-blob' as const)
        : ('local-uploads' as const),
  }
}

let schemaInitialized = false
let schemaInitPromise: Promise<void> | null = null

async function ensurePostgresSchema() {
  if (schemaInitialized) return
  if (schemaInitPromise) return schemaInitPromise
  const sql = getSql()
  if (!sql) return

  schemaInitPromise = (async () => {
    try {
      await sql`
        CREATE TABLE IF NOT EXISTS spc_content_state (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE TABLE IF NOT EXISTS spc_page_views (
          id BIGSERIAL PRIMARY KEY,
          path TEXT NOT NULL,
          referrer TEXT NOT NULL DEFAULT '',
          device TEXT NOT NULL DEFAULT 'Desktop',
          visitor_hash TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE INDEX IF NOT EXISTS idx_spc_page_views_created_at
        ON spc_page_views (created_at DESC)
      `
      await sql`
        CREATE TABLE IF NOT EXISTS spc_volunteers (
          id BIGSERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          city TEXT NOT NULL DEFAULT '',
          interest TEXT NOT NULL DEFAULT '',
          availability TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'New',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE INDEX IF NOT EXISTS idx_spc_volunteers_created_at
        ON spc_volunteers (created_at DESC)
      `
      await sql`
        CREATE TABLE IF NOT EXISTS spc_admin_users (
          id BIGSERIAL PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL DEFAULT 'Admin',
          password_hash TEXT NOT NULL,
          session_version INTEGER NOT NULL DEFAULT 1,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          last_login_at TIMESTAMPTZ
        )
      `
      await sql`
        ALTER TABLE spc_admin_users
        ADD COLUMN IF NOT EXISTS session_version INTEGER NOT NULL DEFAULT 1
      `
      schemaInitialized = true
    } finally {
      schemaInitPromise = null
    }
  })()

  return schemaInitPromise
}

async function readLocalStore(): Promise<LocalStoreSchema> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf8')
    const parsed = JSON.parse(raw) as LocalStoreSchema
    return {
      videos: parsed.videos,
      gallery: parsed.gallery,
      siteImages: parsed.siteImages,
      pageViews: Array.isArray(parsed.pageViews) ? parsed.pageViews : [],
      volunteers: Array.isArray(parsed.volunteers) ? parsed.volunteers : [],
      adminUsers: Array.isArray(parsed.adminUsers) ? parsed.adminUsers : [],
    }
  } catch {
    return { pageViews: [], volunteers: [], adminUsers: [] }
  }
}

async function writeLocalStore(data: LocalStoreSchema): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true })
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8')
}

export type PublicContentBundle = {
  videos: VideoStory[]
  gallery: GalleryImage[]
  siteImages: SiteImages
}

const CONTENT_CACHE_TTL_MS = 60_000
let contentCache: { data: PublicContentBundle; expiresAt: number } | null = null
let contentInFlight: Promise<PublicContentBundle> | null = null

export async function getPublicContent(): Promise<PublicContentBundle> {
  const now = Date.now()
  if (contentCache && contentCache.expiresAt > now) {
    return contentCache.data
  }
  if (contentInFlight) {
    return contentInFlight
  }

  contentInFlight = (async () => {
    try {
      const sql = getSql()
      if (sql) {
        try {
          await ensurePostgresSchema()
          const rows = await sql`
            SELECT key, value
            FROM spc_content_state
            WHERE key IN ('videos', 'gallery', 'site_images')
          `
          let videos = defaultVideoStories
          let gallery = defaultGalleryImages
          let siteImages = defaultSiteImages

          for (const row of rows) {
            if (row.key === 'videos' && Array.isArray(row.value)) {
              videos = row.value as VideoStory[]
            } else if (row.key === 'gallery' && Array.isArray(row.value)) {
              gallery = row.value as GalleryImage[]
            } else if (
              row.key === 'site_images' &&
              row.value &&
              typeof row.value === 'object'
            ) {
              const val = row.value as Partial<SiteImages>
              siteImages = {
                heroImage: val.heroImage || defaultSiteImages.heroImage,
                aboutImage: val.aboutImage || defaultSiteImages.aboutImage,
              }
            }
          }

          const bundle: PublicContentBundle = { videos, gallery, siteImages }
          contentCache = { data: bundle, expiresAt: Date.now() + CONTENT_CACHE_TTL_MS }
          return bundle
        } catch {
          if (contentCache) return contentCache.data
          return {
            videos: defaultVideoStories,
            gallery: defaultGalleryImages,
            siteImages: defaultSiteImages,
          }
        }
      }

      const local = await readLocalStore()
      const bundle: PublicContentBundle = {
        videos: Array.isArray(local.videos) ? local.videos : defaultVideoStories,
        gallery: Array.isArray(local.gallery) ? local.gallery : defaultGalleryImages,
        siteImages: {
          heroImage: local.siteImages?.heroImage || defaultSiteImages.heroImage,
          aboutImage: local.siteImages?.aboutImage || defaultSiteImages.aboutImage,
        },
      }
      contentCache = { data: bundle, expiresAt: Date.now() + CONTENT_CACHE_TTL_MS }
      return bundle
    } finally {
      contentInFlight = null
    }
  })()

  return contentInFlight
}

export async function getVideos(): Promise<VideoStory[]> {
  return (await getPublicContent()).videos
}

export async function saveVideos(videos: VideoStory[]): Promise<VideoStory[]> {
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`
      INSERT INTO spc_content_state (key, value, updated_at)
      VALUES ('videos', ${JSON.stringify(videos)}::jsonb, NOW())
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `
    contentCache = null
    return videos
  }
  const local = await readLocalStore()
  local.videos = videos
  await writeLocalStore(local)
  contentCache = null
  return videos
}

export async function getGallery(): Promise<GalleryImage[]> {
  return (await getPublicContent()).gallery
}

export async function saveGallery(images: GalleryImage[]): Promise<GalleryImage[]> {
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`
      INSERT INTO spc_content_state (key, value, updated_at)
      VALUES ('gallery', ${JSON.stringify(images)}::jsonb, NOW())
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `
    contentCache = null
    return images
  }
  const local = await readLocalStore()
  local.gallery = images
  await writeLocalStore(local)
  contentCache = null
  return images
}

export async function getSiteImages(): Promise<SiteImages> {
  return (await getPublicContent()).siteImages
}

export async function saveSiteImages(images: SiteImages): Promise<SiteImages> {
  const sanitized: SiteImages = {
    heroImage: images.heroImage || defaultSiteImages.heroImage,
    aboutImage: images.aboutImage || defaultSiteImages.aboutImage,
  }
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`
      INSERT INTO spc_content_state (key, value, updated_at)
      VALUES ('site_images', ${JSON.stringify(sanitized)}::jsonb, NOW())
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `
    contentCache = null
    return sanitized
  }
  const local = await readLocalStore()
  local.siteImages = sanitized
  await writeLocalStore(local)
  contentCache = null
  return sanitized
}

function detectDevice(ua: string): 'Desktop' | 'Mobile' | 'Tablet' | 'Bot' {
  const lower = ua.toLowerCase()
  if (/bot|crawler|spider|slurp|lighthouse|pingdom/.test(lower)) return 'Bot'
  if (/ipad|tablet|playbook|silk/.test(lower)) return 'Tablet'
  if (/mobi|android|iphone|ipod/.test(lower)) return 'Mobile'
  return 'Desktop'
}

function hashVisitor(ip: string, ua: string, dateStr: string): string {
  return crypto.createHash('sha256').update(`${ip}|${ua}|${dateStr}`).digest('hex').slice(0, 16)
}

type PendingPageView = {
  path: string
  referrer: string
  device: 'Desktop' | 'Mobile' | 'Tablet' | 'Bot'
  visitorHash: string
}

const MAX_PENDING_PAGE_VIEWS = 2000
const PAGE_VIEW_BATCH_SIZE = 100
let pendingPageViews: PendingPageView[] = []
let flushingPageViews = false

async function flushPageViews(): Promise<void> {
  if (flushingPageViews || pendingPageViews.length === 0) return
  flushingPageViews = true
  try {
    while (pendingPageViews.length > 0) {
      const batch = pendingPageViews.splice(0, PAGE_VIEW_BATCH_SIZE)
      const sql = getSql()
      if (sql) {
        await ensurePostgresSchema()
        await sql`
          INSERT INTO spc_page_views (path, referrer, device, visitor_hash)
          SELECT path, referrer, device, "visitorHash"
          FROM jsonb_to_recordset(${JSON.stringify(batch)}::jsonb)
            AS x(path TEXT, referrer TEXT, device TEXT, "visitorHash" TEXT)
        `
      } else {
        const local = await readLocalStore()
        const nowIso = new Date().toISOString()
        for (const item of batch) {
          local.pageViews.push({
            id: crypto.randomUUID(),
            path: item.path,
            referrer: item.referrer,
            device: item.device,
            visitorHash: item.visitorHash,
            createdAt: nowIso,
          })
        }
        if (local.pageViews.length > 5000) {
          local.pageViews = local.pageViews.slice(-5000)
        }
        await writeLocalStore(local)
      }
    }
  } catch {
    // Drop failed analytics batch silently rather than blocking or leaking memory
  } finally {
    flushingPageViews = false
  }
}

const flushTimer = setInterval(() => {
  void flushPageViews()
}, 2000)
flushTimer.unref?.()

export async function recordPageView(input: {
  path: string
  referrer?: string
  userAgent?: string
  ip?: string
}): Promise<void> {
  const cleanPath = (input.path || '/').split('?')[0].slice(0, 200) || '/'
  if (cleanPath.startsWith('/admin') || cleanPath.startsWith('/api')) return

  const ua = input.userAgent || ''
  const device = detectDevice(ua)
  const dateStr = new Date().toISOString().slice(0, 10)
  const visitorHash = hashVisitor(input.ip || 'unknown', ua, dateStr)
  let cleanReferrer = ''
  if (input.referrer) {
    try {
      cleanReferrer = new URL(input.referrer).hostname
    } catch {
      cleanReferrer = input.referrer.slice(0, 120)
    }
  }

  if (pendingPageViews.length >= MAX_PENDING_PAGE_VIEWS) {
    return
  }

  pendingPageViews.push({
    path: cleanPath,
    referrer: cleanReferrer,
    device,
    visitorHash,
  })

  if (pendingPageViews.length >= PAGE_VIEW_BATCH_SIZE) {
    void flushPageViews()
  }
}

const STATS_CACHE_TTL_MS = 15_000
let statsCache: { days: number; data: TrafficStats; expiresAt: number } | null = null
let statsInFlight: Promise<TrafficStats> | null = null

export async function getTrafficStats(days = 14): Promise<TrafficStats> {
  const now = Date.now()
  if (statsCache && statsCache.days === days && statsCache.expiresAt > now) {
    return statsCache.data
  }
  if (statsInFlight) {
    return statsInFlight
  }

  statsInFlight = computeTrafficStats(days)
    .then((data) => {
      statsCache = { days, data, expiresAt: Date.now() + STATS_CACHE_TTL_MS }
      return data
    })
    .finally(() => {
      statsInFlight = null
    })

  return statsInFlight
}

async function computeTrafficStats(days = 14): Promise<TrafficStats> {
  const now = new Date()
  const todayKey = now.toISOString().slice(0, 10)
  const d7 = new Date(now.getTime() - 7 * 86400000)
  const d30 = new Date(now.getTime() - 30 * 86400000)

  let rows: { path: string; referrer: string; device: string; visitorHash: string; createdAt: Date }[] = []

  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    const dbRows = await sql`
      SELECT path, referrer, device, visitor_hash, created_at
      FROM spc_page_views
      ORDER BY created_at DESC
      LIMIT 10000
    `
    rows = dbRows.map((r) => ({
      path: String(r.path || '/'),
      referrer: String(r.referrer || ''),
      device: String(r.device || 'Desktop'),
      visitorHash: String(r.visitor_hash || ''),
      createdAt: new Date(String(r.created_at)),
    }))
  } else {
    const local = await readLocalStore()
    rows = [...local.pageViews].reverse().map((r) => ({
      path: r.path,
      referrer: r.referrer,
      device: r.device,
      visitorHash: r.visitorHash,
      createdAt: new Date(r.createdAt),
    }))
  }

  let todayViews = 0
  let last7DaysViews = 0
  let last30DaysViews = 0
  const unique30Set = new Set<string>()
  const pageCounts = new Map<string, number>()
  const deviceCounts = new Map<string, number>()
  const dailyMap = new Map<string, { views: number; visitors: Set<string> }>()

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000)
    dailyMap.set(d.toISOString().slice(0, 10), { views: 0, visitors: new Set() })
  }

  for (const row of rows) {
    const isoDay = row.createdAt.toISOString().slice(0, 10)
    if (isoDay === todayKey) todayViews++
    if (row.createdAt >= d7) last7DaysViews++
    if (row.createdAt >= d30) {
      last30DaysViews++
      if (row.visitorHash) unique30Set.add(row.visitorHash)
    }
    pageCounts.set(row.path, (pageCounts.get(row.path) || 0) + 1)
    deviceCounts.set(row.device, (deviceCounts.get(row.device) || 0) + 1)
    const dayBucket = dailyMap.get(isoDay)
    if (dayBucket) {
      dayBucket.views++
      if (row.visitorHash) dayBucket.visitors.add(row.visitorHash)
    }
  }

  const totalViews = rows.length
  const dailySeries = Array.from(dailyMap.entries()).map(([date, data]) => {
    const dt = new Date(`${date}T00:00:00Z`)
    const label = dt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', timeZone: 'UTC' })
    return { date, label, views: data.views, uniqueVisitors: data.visitors.size }
  })

  const topPages = Array.from(pageCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([p, views]) => ({
      path: p,
      views,
      share: totalViews > 0 ? Math.round((views / totalViews) * 100) : 0,
    }))

  const deviceBreakdown = Array.from(deviceCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([device, views]) => ({
      device,
      views,
      share: totalViews > 0 ? Math.round((views / totalViews) * 100) : 0,
    }))

  const recentVisits = rows.slice(0, 15).map((r) => ({
    path: r.path,
    referrer: r.referrer || 'Direct',
    device: r.device,
    createdAt: r.createdAt.toISOString(),
  }))

  return {
    totalViews,
    todayViews,
    last7DaysViews,
    last30DaysViews,
    uniqueVisitors30d: unique30Set.size,
    dailySeries,
    topPages,
    deviceBreakdown,
    recentVisits,
  }
}

function mapVolunteerRow(r: Record<string, unknown>): VolunteerRecord {
  return {
    id: String(r.id),
    name: String(r.name),
    phone: String(r.phone),
    email: String(r.email),
    city: String(r.city || ''),
    interest: String(r.interest || ''),
    availability: String(r.availability || ''),
    message: String(r.message || ''),
    status: (r.status as VolunteerStatus) || 'New',
    createdAt: new Date(String(r.created_at)).toISOString(),
  }
}

export async function createVolunteer(input: {
  name: string
  phone: string
  email: string
  city?: string
  interest?: string
  availability?: string
  message?: string
}): Promise<VolunteerRecord> {
  const name = input.name.trim().slice(0, 120)
  const phone = input.phone.trim().slice(0, 40)
  const email = input.email.trim().toLowerCase().slice(0, 160)
  const city = (input.city || '').trim().slice(0, 100)
  const interest = (input.interest || '').trim().slice(0, 120)
  const availability = (input.availability || '').trim().slice(0, 60)
  const message = (input.message || '').trim().slice(0, 2000)

  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    const rows = await sql`
      INSERT INTO spc_volunteers (name, phone, email, city, interest, availability, message)
      VALUES (${name}, ${phone}, ${email}, ${city}, ${interest}, ${availability}, ${message})
      RETURNING id, name, phone, email, city, interest, availability, message, status, created_at
    `
    return mapVolunteerRow(rows[0])
  }

  const local = await readLocalStore()
  const record: VolunteerRecord = {
    id: crypto.randomUUID(),
    name,
    phone,
    email,
    city,
    interest,
    availability,
    message,
    status: 'New',
    createdAt: new Date().toISOString(),
  }
  local.volunteers = [record, ...(local.volunteers || [])]
  await writeLocalStore(local)
  return record
}

export async function getVolunteers(): Promise<VolunteerRecord[]> {
  const sql = getSql()
  if (sql) {
    try {
      await ensurePostgresSchema()
      const rows = await sql`
        SELECT id, name, phone, email, city, interest, availability, message, status, created_at
        FROM spc_volunteers
        ORDER BY created_at DESC
        LIMIT 1000
      `
      return rows.map((r) => mapVolunteerRow(r))
    } catch {
      return []
    }
  }
  const local = await readLocalStore()
  return local.volunteers || []
}

export async function updateVolunteerStatus(id: string, status: VolunteerStatus): Promise<boolean> {
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`UPDATE spc_volunteers SET status = ${status} WHERE id = ${Number(id)}`
    return true
  }
  const local = await readLocalStore()
  local.volunteers = (local.volunteers || []).map((v) => (v.id === id ? { ...v, status } : v))
  await writeLocalStore(local)
  return true
}

export async function deleteVolunteer(id: string): Promise<boolean> {
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`DELETE FROM spc_volunteers WHERE id = ${Number(id)}`
    return true
  }
  const local = await readLocalStore()
  local.volunteers = (local.volunteers || []).filter((v) => v.id !== id)
  await writeLocalStore(local)
  return true
}

export async function countAdminUsers(): Promise<number> {
  const sql = getSql()
  if (sql) {
    try {
      await ensurePostgresSchema()
      const rows = await sql`SELECT COUNT(*)::int AS cnt FROM spc_admin_users`
      return Number(rows[0]?.cnt || 0)
    } catch {
      return 0
    }
  }
  const local = await readLocalStore()
  return (local.adminUsers || []).length
}

export async function findAdminUserByEmail(email: string): Promise<AdminUserRecord | null> {
  const cleanEmail = email.trim().toLowerCase()
  const sql = getSql()
  if (sql) {
    try {
      await ensurePostgresSchema()
      const rows = await sql`
        SELECT id, email, name, password_hash, COALESCE(session_version, 1) AS session_version, created_at, last_login_at
        FROM spc_admin_users
        WHERE LOWER(email) = ${cleanEmail}
        LIMIT 1
      `
      if (rows.length === 0) return null
      const r = rows[0]
      return {
        id: String(r.id),
        email: String(r.email),
        name: String(r.name || 'Admin'),
        passwordHash: String(r.password_hash),
        sessionVersion: Number(r.session_version || 1),
        createdAt: new Date(String(r.created_at)).toISOString(),
        lastLoginAt: r.last_login_at ? new Date(String(r.last_login_at)).toISOString() : null,
      }
    } catch {
      return null
    }
  }
  const local = await readLocalStore()
  return (local.adminUsers || []).find((u) => u.email.toLowerCase() === cleanEmail) || null
}

export async function getPublicAdminUsers(): Promise<PublicAdminUser[]> {
  const sql = getSql()
  if (sql) {
    try {
      await ensurePostgresSchema()
      const rows = await sql`
        SELECT id, email, name, created_at, last_login_at
        FROM spc_admin_users
        ORDER BY created_at ASC, id ASC
      `
      return rows.map((r, idx) => ({
        id: String(r.id),
        email: String(r.email),
        name: String(r.name || 'Admin'),
        isPrimary: idx === 0 || String(r.name || '').trim().toLowerCase() === 'primary admin',
        createdAt: new Date(String(r.created_at)).toISOString(),
        lastLoginAt: r.last_login_at ? new Date(String(r.last_login_at)).toISOString() : null,
      }))
    } catch {
      return []
    }
  }
  const local = await readLocalStore()
  return (local.adminUsers || []).map(({ passwordHash: _ph, sessionVersion: _sv, ...rest }, idx) => ({
    ...rest,
    isPrimary: idx === 0 || rest.name.trim().toLowerCase() === 'primary admin',
  }))
}

export async function createAdminUser(input: {
  email: string
  name: string
  passwordHash: string
}): Promise<PublicAdminUser> {
  const cleanEmail = input.email.trim().toLowerCase()
  const cleanName = input.name.trim() || 'Admin'
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    const rows = await sql`
      INSERT INTO spc_admin_users (email, name, password_hash)
      VALUES (${cleanEmail}, ${cleanName}, ${input.passwordHash})
      RETURNING id, email, name, created_at, last_login_at
    `
    const r = rows[0]
    return {
      id: String(r.id),
      email: String(r.email),
      name: String(r.name),
      createdAt: new Date(String(r.created_at)).toISOString(),
      lastLoginAt: null,
    }
  }
  const local = await readLocalStore()
  const users = local.adminUsers || []
  if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
    throw new Error('Admin user with this email already exists.')
  }
  const record: AdminUserRecord = {
    id: crypto.randomUUID(),
    email: cleanEmail,
    name: cleanName,
    passwordHash: input.passwordHash,
    sessionVersion: 1,
    createdAt: new Date().toISOString(),
    lastLoginAt: null,
  }
  local.adminUsers = [...users, record]
  await writeLocalStore(local)
  const { passwordHash: _ph, sessionVersion: _sv, ...pub } = record
  return { ...pub, isPrimary: users.length === 0 }
}

export async function incrementAdminSessionVersion(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase()
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`
      UPDATE spc_admin_users
      SET session_version = COALESCE(session_version, 1) + 1
      WHERE LOWER(email) = ${cleanEmail}
    `
    return
  }
  const local = await readLocalStore()
  local.adminUsers = (local.adminUsers || []).map((u) =>
    u.email.toLowerCase() === cleanEmail
      ? { ...u, sessionVersion: (u.sessionVersion || 1) + 1 }
      : u,
  )
  await writeLocalStore(local)
}

export async function touchAdminLastLogin(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase()
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`UPDATE spc_admin_users SET last_login_at = NOW() WHERE LOWER(email) = ${cleanEmail}`
    return
  }
  const local = await readLocalStore()
  local.adminUsers = (local.adminUsers || []).map((u) =>
    u.email.toLowerCase() === cleanEmail ? { ...u, lastLoginAt: new Date().toISOString() } : u,
  )
  await writeLocalStore(local)
}

export async function deleteAdminUser(id: string): Promise<void> {
  const sql = getSql()
  if (sql) {
    await ensurePostgresSchema()
    await sql`DELETE FROM spc_admin_users WHERE id = ${Number(id)}`
    return
  }
  const local = await readLocalStore()
  local.adminUsers = (local.adminUsers || []).filter((u) => u.id !== id)
  await writeLocalStore(local)
}
