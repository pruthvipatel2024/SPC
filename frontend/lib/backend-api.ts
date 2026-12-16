import { cookies } from 'next/headers'
import {
  galleryImages as defaultGalleryImages,
  videoStories as defaultVideoStories,
  type GalleryImage,
  type VideoStory,
} from '@/lib/content'
import type {
  PublicAdminUser,
  SiteImages,
  TrafficStats,
  VolunteerRecord,
} from '@/lib/types'

const BACKEND_URL = (process.env.BACKEND_URL || 'http://127.0.0.1:4000').replace(/\/+$/, '')

const defaultSiteImages: SiteImages = {
  heroImage: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425045/SPC/images/hero.png',
  aboutImage: 'https://res.cloudinary.com/tq2wjk5s/image/upload/f_auto,q_auto:good/v1797425046/SPC/images/about.png',
}

async function getCookieHeader(): Promise<string> {
  const cookieStore = await cookies()
  return cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ')
}

export async function fetchPublicContent(): Promise<{
  videos: VideoStory[]
  gallery: GalleryImage[]
  siteImages: SiteImages
}> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/content`, { cache: 'no-store' })
    if (!res.ok) throw new Error('Backend error')
    const data = (await res.json()) as {
      videos?: VideoStory[]
      gallery?: GalleryImage[]
      siteImages?: SiteImages
    }
    return {
      videos: Array.isArray(data.videos) ? data.videos : defaultVideoStories,
      gallery: Array.isArray(data.gallery) ? data.gallery : defaultGalleryImages,
      siteImages: data.siteImages || defaultSiteImages,
    }
  } catch {
    return {
      videos: defaultVideoStories,
      gallery: defaultGalleryImages,
      siteImages: defaultSiteImages,
    }
  }
}

export async function fetchAuthStatus(accessKey = ''): Promise<{
  authenticated: boolean
  accessAllowed: boolean
  isConfigured: boolean
  usingDevFallback: boolean
  defaultEmail: string
}> {
  const cookieHeader = await getCookieHeader()
  const url = new URL(`${BACKEND_URL}/api/auth/status`)
  if (accessKey) url.searchParams.set('key', accessKey)

  const res = await fetch(url.toString(), {
    cache: 'no-store',
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
  })
  if (!res.ok) {
    throw new Error('Unable to reach backend auth service.')
  }
  return res.json()
}

export async function fetchAdminOverview(): Promise<{
  stats: TrafficStats
  videos: VideoStory[]
  gallery: GalleryImage[]
  siteImages: SiteImages
  volunteers: VolunteerRecord[]
  adminUsers: PublicAdminUser[]
  storageStatus: {
    database: 'postgres' | 'local-file'
    blob: 'cloudinary' | 'vercel-blob' | 'local-uploads'
  }
  adminEmail: string
} | null> {
  const cookieHeader = await getCookieHeader()
  const res = await fetch(`${BACKEND_URL}/api/admin/overview`, {
    cache: 'no-store',
    headers: cookieHeader ? { cookie: cookieHeader } : undefined,
  })
  if (res.status === 401) return null
  if (!res.ok) throw new Error('Failed to load admin overview from backend.')
  return res.json()
}
