'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import {
  BarChart3,
  Video,
  Images,
  ImageIcon,
  LogOut,
  ExternalLink,
  RefreshCw,
  Upload,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Users,
  Calendar,
  TrendingUp,
  UserCheck,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  X,
  Link2,
} from 'lucide-react'
import { Wordmark } from '@/components/logo'
import { galleryFilters, type VideoStory, type GalleryImage } from '@/lib/content'
import type {
  PublicAdminUser,
  SiteImages,
  TrafficStats,
  VolunteerRecord,
  VolunteerStatus,
} from '@/lib/types'
import { cn } from '@/lib/utils'

type AdminDashboardProps = {
  initialStats: TrafficStats
  initialVideos: VideoStory[]
  initialGallery: GalleryImage[]
  initialSiteImages: SiteImages
  initialVolunteers: VolunteerRecord[]
  initialAdminUsers: PublicAdminUser[]
  storageStatus: {
    database: 'postgres' | 'local-file'
    blob: 'cloudinary' | 'vercel-blob' | 'local-uploads'
  }
  adminEmail: string
}

type TabId = 'traffic' | 'volunteers' | 'videos' | 'gallery' | 'site-images' | 'admins'

export function AdminDashboard({
  initialStats,
  initialVideos,
  initialGallery,
  initialSiteImages,
  initialVolunteers,
  initialAdminUsers,
  storageStatus,
  adminEmail,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabId>('traffic')
  const [stats, setStats] = useState<TrafficStats>(initialStats)
  const [videos, setVideos] = useState<VideoStory[]>(initialVideos)
  const [gallery, setGallery] = useState<GalleryImage[]>(initialGallery)
  const [siteImages, setSiteImages] = useState<SiteImages>(initialSiteImages)
  const [volunteers, setVolunteers] = useState<VolunteerRecord[]>(initialVolunteers)
  const [adminUsers, setAdminUsers] = useState<PublicAdminUser[]>(initialAdminUsers)
  const [volunteerFilter, setVolunteerFilter] = useState<'All' | VolunteerStatus>('All')
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' })

  const [refreshing, setRefreshing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [authVerified, setAuthVerified] = useState(true)
  const [uploadingKey, setUploadingKey] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState<number | null>(null)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [showAddVideoForm, setShowAddVideoForm] = useState(false)
  const [expandedUrlKeys, setExpandedUrlKeys] = useState<Record<string, boolean>>({})

  const createEmptyVideo = (): VideoStory => ({
    id: `story-${Date.now()}`,
    title: '',
    subtitle: '',
    category: 'Ground Outreach',
    badge: 'Field Work',
    location: 'Bhavnagar, Gujarat',
    situation: '',
    intervention: '',
    outcome: '',
    quote: '',
    description: '',
    src: '',
    poster: '',
    durationLabel: 'Full Video',
  })

  const [newVideo, setNewVideo] = useState<VideoStory>(createEmptyVideo)

  const toggleManualUrl = (key: string) => {
    setExpandedUrlKeys((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const verifySessionOrRedirect = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
      })
      if (!res.ok) {
        setAuthVerified(false)
        window.location.replace('/admin/login')
      }
    } catch {
      setAuthVerified(false)
      window.location.replace('/admin/login')
    }
  }, [])

  const triggerSilentLogout = useCallback(() => {
    try {
      sessionStorage.clear()
    } catch {
      // Ignore storage errors
    }
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      navigator.sendBeacon('/api/auth/logout')
    } else {
      fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        keepalive: true,
      }).catch(() => {})
    }
  }, [])

  // Auto-logout when pressing Back/leaving /admin, and block bfcache Forward restore
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setAuthVerified(false)
        void verifySessionOrRedirect()
      }
    }
    const onPageHide = (e: PageTransitionEvent) => {
      // When browser freezes /admin into bfcache (e.g., Back button), revoke session immediately
      if (e.persisted) {
        setAuthVerified(false)
        triggerSilentLogout()
      }
    }
    const onPopState = () => {
      if (!window.location.pathname.startsWith('/admin')) {
        setAuthVerified(false)
        triggerSilentLogout()
      } else {
        void verifySessionOrRedirect()
      }
    }

    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('pagehide', onPageHide)
      window.removeEventListener('popstate', onPopState)
      // If React unmounts AdminDashboard during client navigation away from /admin, revoke session
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin')) {
        triggerSilentLogout()
      }
    }
  }, [triggerSilentLogout, verifySessionOrRedirect])

  const [newPhoto, setNewPhoto] = useState<GalleryImage>({
    src: '',
    title: '',
    category: 'Classroom & Learning',
    alt: '',
  })

  const notify = (type: 'success' | 'error', text: string) => {
    setToast({ type, text })
    setTimeout(() => setToast(null), 4000)
  }

  const handleLogout = async () => {
    setAuthVerified(false)
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
      })
    } finally {
      try {
        sessionStorage.clear()
      } catch {
        // Ignore storage errors
      }
      window.location.replace('/admin/login')
    }
  }

  const handleRefreshStats = async () => {
    setRefreshing(true)
    try {
      const res = await fetch('/api/admin/overview')
      if (res.status === 401) {
        setAuthVerified(false)
        window.location.replace('/admin/login')
        return
      }
      const data = await res.json()
      if (data.stats) setStats(data.stats)
      notify('success', 'Traffic analytics refreshed.')
    } catch {
      notify('error', 'Failed to refresh traffic analytics.')
    } finally {
      setRefreshing(false)
    }
  }

  const uploadFile = async (
    file: File,
    folder: 'images' | 'videos',
    key: string,
    onUrl: (url: string) => void,
  ) => {
    const maxBytes = folder === 'videos' ? 100 * 1024 * 1024 : 10 * 1024 * 1024
    if (file.size > maxBytes) {
      notify(
        'error',
        folder === 'videos'
          ? 'Video file is too large (max 100 MB).'
          : 'Image file is too large (max 10 MB).',
      )
      return
    }

    setUploadingKey(key)
    setUploadProgress(0)
    try {
      const sigRes = await fetch('/api/admin/upload-signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ folder }),
      })

      if (sigRes.status === 401) {
        setAuthVerified(false)
        window.location.replace('/admin/login')
        return
      }

      if (sigRes.ok) {
        const sig = (await sigRes.json()) as
          | {
              mode: 'cloudinary'
              cloudName: string
              apiKey: string
              timestamp: string
              signature: string
              folder: string
              resourceType: 'image' | 'video'
            }
          | { mode: 'proxy' }

        if (sig.mode === 'cloudinary') {
          const uploadedUrl = await new Promise<string>((resolve, reject) => {
            const fd = new FormData()
            fd.append('file', file)
            fd.append('api_key', sig.apiKey)
            fd.append('timestamp', sig.timestamp)
            fd.append('folder', sig.folder)
            fd.append('signature', sig.signature)

            const xhr = new XMLHttpRequest()
            xhr.open(
              'POST',
              `https://api.cloudinary.com/v1_1/${sig.cloudName}/${sig.resourceType}/upload`,
            )
            xhr.upload.onprogress = (e) => {
              if (e.lengthComputable && e.total > 0) {
                setUploadProgress(Math.round((e.loaded / e.total) * 100))
              }
            }
            xhr.onload = () => {
              try {
                const body = JSON.parse(xhr.responseText) as {
                  secure_url?: string
                  error?: { message?: string }
                }
                if (xhr.status >= 200 && xhr.status < 300 && body.secure_url) {
                  const optimized =
                    body.secure_url.includes('/upload/') &&
                    !body.secure_url.includes('/upload/f_auto')
                      ? body.secure_url.replace('/upload/', '/upload/f_auto,q_auto:good/')
                      : body.secure_url
                  resolve(optimized)
                } else {
                  reject(new Error(body.error?.message || 'Cloud upload failed.'))
                }
              } catch {
                reject(new Error('Invalid response from media server.'))
              }
            }
            xhr.onerror = () => reject(new Error('Network error during upload.'))
            xhr.send(fd)
          })

          onUrl(uploadedUrl)
          notify('success', 'File uploaded from your device.')
          return
        }
      }

      // Fallback to backend proxy upload when Cloudinary is not configured
      const fd = new FormData()
      fd.append('file', file)
      fd.append('folder', folder)
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        credentials: 'same-origin',
        body: fd,
      })
      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) {
        notify('error', data.error || 'Upload failed.')
        return
      }
      onUrl(data.url)
      notify('success', 'File uploaded from your device.')
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Upload request failed.')
    } finally {
      setUploadingKey(null)
      setUploadProgress(null)
    }
  }

  const saveVideosList = async (nextVideos = videos) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/videos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videos: nextVideos }),
      })
      if (!res.ok) throw new Error('Failed')
      notify('success', 'Video stories saved and published.')
    } catch {
      notify('error', 'Could not save video stories.')
    } finally {
      setSaving(false)
    }
  }

  const saveGalleryList = async (nextGallery = gallery) => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gallery: nextGallery }),
      })
      if (!res.ok) throw new Error('Failed')
      notify('success', 'Gallery images saved and published.')
    } catch {
      notify('error', 'Could not save gallery images.')
    } finally {
      setSaving(false)
    }
  }

  const saveSiteImagesState = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/site-images', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siteImages }),
      })
      if (!res.ok) throw new Error('Failed')
      notify('success', 'Site images saved and published.')
    } catch {
      notify('error', 'Could not save site images.')
    } finally {
      setSaving(false)
    }
  }

  const openAddVideoForm = () => {
    setNewVideo(createEmptyVideo())
    setShowAddVideoForm(true)
  }

  const handleCreateVideoStory = async () => {
    if (!newVideo.src.trim()) {
      notify('error', 'Please upload a video file from your device first.')
      return
    }
    if (!newVideo.title.trim()) {
      notify('error', 'Please enter a title for the video story.')
      return
    }
    const created: VideoStory = {
      ...newVideo,
      id: `story-${Date.now()}`,
      title: newVideo.title.trim(),
      subtitle: newVideo.subtitle.trim() || 'Field story from Shree Padm Charitable Trust',
      category: newVideo.category.trim() || 'Ground Outreach',
      location: newVideo.location.trim() || 'Bhavnagar, Gujarat',
      description: newVideo.description.trim(),
      src: newVideo.src.trim(),
      poster: newVideo.poster.trim() || siteImages.heroImage || '/images/real-work-1.jpg',
    }
    const next = [created, ...videos]
    setVideos(next)
    setShowAddVideoForm(false)
    setNewVideo(createEmptyVideo())
    await saveVideosList(next)
  }

  const addGalleryPhoto = async () => {
    if (!newPhoto.src.trim() || !newPhoto.title.trim()) {
      notify('error', 'Please provide both an image (upload or URL) and a title.')
      return
    }
    const item: GalleryImage = {
      src: newPhoto.src.trim(),
      title: newPhoto.title.trim(),
      category: newPhoto.category || 'Classroom & Learning',
      alt: newPhoto.alt.trim() || newPhoto.title.trim(),
    }
    const next = [item, ...gallery]
    setGallery(next)
    setNewPhoto({ src: '', title: '', category: 'Classroom & Learning', alt: '' })
    await saveGalleryList(next)
  }

  const handleVolunteerStatus = async (id: string, status: VolunteerStatus) => {
    try {
      const res = await fetch('/api/admin/volunteers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      if (!res.ok) throw new Error('Failed')
      setVolunteers((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)))
      notify('success', `Volunteer marked as ${status}.`)
    } catch {
      notify('error', 'Could not update volunteer status.')
    }
  }

  const handleDeleteVolunteer = async (id: string) => {
    try {
      const res = await fetch('/api/admin/volunteers', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed')
      setVolunteers((prev) => prev.filter((v) => v.id !== id))
      notify('success', 'Volunteer entry removed.')
    } catch {
      notify('error', 'Could not remove volunteer entry.')
    }
  }

  const handleCreateAdminUser = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAdmin),
      })
      const data = (await res.json()) as { user?: PublicAdminUser; error?: string }
      if (!res.ok || !data.user) {
        notify('error', data.error || 'Could not create admin user.')
        return
      }
      setAdminUsers((prev) => [...prev, data.user!])
      setNewAdmin({ name: '', email: '', password: '' })
      notify('success', 'Admin user created with hashed password.')
    } catch {
      notify('error', 'Failed to create admin user.')
    }
  }

  const handleDeleteAdminUser = async (id: string, email: string) => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, email }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        notify('error', data.error || 'Could not remove admin user.')
        return
      }
      setAdminUsers((prev) => prev.filter((u) => u.id !== id))
      notify('success', 'Admin user removed.')
    } catch {
      notify('error', 'Failed to remove admin user.')
    }
  }

  const maxDailyViews = Math.max(1, ...stats.dailySeries.map((d) => d.views))

  const tabs: { id: TabId; label: string; icon: typeof BarChart3 }[] = [
    { id: 'traffic', label: 'Traffic Analytics', icon: BarChart3 },
    { id: 'volunteers', label: `Volunteers (${volunteers.length})`, icon: UserCheck },
    { id: 'videos', label: `Videos (${videos.length})`, icon: Video },
    { id: 'gallery', label: `Gallery (${gallery.length})`, icon: Images },
    { id: 'site-images', label: 'Site Images', icon: ImageIcon },
    { id: 'admins', label: `Admins (${adminUsers.length})`, icon: ShieldCheck },
  ]

  if (!authVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Verifying session...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-4">
            <Wordmark />
            <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:inline-flex">
              Admin Panel
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
              className={cn(
                'rounded-full border px-2.5 py-1 font-medium',
                storageStatus.database === 'postgres'
                  ? 'border-primary/30 bg-primary/10 text-primary'
                  : 'border-accent/30 bg-accent/10 text-accent',
              )}
            >
              DB: {storageStatus.database === 'postgres' ? 'Postgres' : 'Local Dev File'}
            </span>
            <span
              className={cn(
                'rounded-full border px-2.5 py-1 font-medium',
                storageStatus.blob === 'cloudinary' || storageStatus.blob === 'vercel-blob'
                  ? 'border-primary/30 bg-primary/10 text-primary'
                  : 'border-accent/30 bg-accent/10 text-accent',
              )}
            >
              Media:{' '}
              {storageStatus.blob === 'cloudinary'
                ? 'Cloudinary'
                : storageStatus.blob === 'vercel-blob'
                  ? 'Vercel Blob'
                  : 'Local Uploads'}
            </span>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-medium text-foreground transition-colors hover:bg-secondary/60"
            >
              View Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              title={`Signed in as ${adminEmail}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-medium text-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 pb-0 sm:px-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            if (!authVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Verifying session...
      </div>
    )
  }

  return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium shadow-xl">
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-primary" />
          ) : (
            <AlertCircle className="h-4 w-4 text-destructive" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* TRAFFIC TAB */}
        {activeTab === 'traffic' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                  Website Traffic Overview
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Live visitor counts, daily trends, and top-performing pages across the trust website.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefreshStats}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary/60"
              >
                <RefreshCw className={cn('h-3.5 w-3.5', refreshing && 'animate-spin')} />
                Refresh Stats
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total Page Views', value: stats.totalViews, icon: Eye },
                { label: "Today's Views", value: stats.todayViews, icon: Calendar },
                { label: 'Last 7 Days', value: stats.last7DaysViews, icon: TrendingUp },
                { label: 'Unique Visitors (30d)', value: stats.uniqueVisitors30d, icon: Users },
              ].map((kpi) => {
                const Icon = kpi.icon
                if (!authVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Verifying session...
      </div>
    )
  }

  return (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-border bg-card p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {kpi.label}
                      </span>
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="mt-3 font-serif text-3xl font-semibold text-foreground">
                      {kpi.value.toLocaleString('en-IN')}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* 14-day Chart */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-medium text-foreground">
                  Daily Page Views (Last 14 Days)
                </h2>
                <span className="text-xs text-muted-foreground">
                  30-day total: {stats.last30DaysViews} views
                </span>
              </div>

              <div className="mt-6 flex h-48 items-end gap-2">
                {stats.dailySeries.map((day) => {
                  const pct = Math.max(4, Math.round((day.views / maxDailyViews) * 100))
                  if (!authVerified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Verifying session...
      </div>
    )
  }

  return (
                    <div
                      key={day.date}
                      className="group flex flex-1 flex-col items-center gap-2"
                      title={`${day.label}: ${day.views} views (${day.uniqueVisitors} unique)`}
                    >
                      <span className="text-[11px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
                        {day.views}
                      </span>
                      <div className="flex h-36 w-full items-end">
                        <div
                          style={{ height: `${day.views === 0 ? 4 : pct}%` }}
                          className={cn(
                            'w-full rounded-t-lg transition-all',
                            day.views > 0
                              ? 'bg-primary group-hover:bg-accent'
                              : 'bg-secondary',
                          )}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground">{day.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Top Pages + Devices */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-xs lg:col-span-2">
                <h2 className="font-serif text-lg font-medium text-foreground">Top Pages</h2>
                {stats.topPages.length === 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">
                    No page views recorded yet. Visit public pages on the site to see live traffic here.
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {stats.topPages.map((p) => (
                      <div key={p.path} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-foreground">{p.path}</span>
                          <span className="text-xs text-muted-foreground">
                            {p.views} views ({p.share}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${p.share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
                <h2 className="font-serif text-lg font-medium text-foreground">Devices</h2>
                {stats.deviceBreakdown.length === 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">No device data yet.</p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {stats.deviceBreakdown.map((d) => (
                      <div
                        key={d.device}
                        className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5 text-sm"
                      >
                        <span className="font-medium">{d.device}</span>
                        <span className="text-xs text-muted-foreground">
                          {d.views} ({d.share}%)
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Visits */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
              <h2 className="font-serif text-lg font-medium text-foreground">Recent Visits</h2>
              {stats.recentVisits.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">No visits recorded yet.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                        <th className="pb-2.5 pr-4">Page</th>
                        <th className="pb-2.5 pr-4">Referrer</th>
                        <th className="pb-2.5 pr-4">Device</th>
                        <th className="pb-2.5">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stats.recentVisits.map((v, idx) => (
                        <tr key={`${v.createdAt}-${idx}`}>
                          <td className="py-2.5 pr-4 font-medium">{v.path}</td>
                          <td className="py-2.5 pr-4 text-muted-foreground">{v.referrer}</td>
                          <td className="py-2.5 pr-4 text-muted-foreground">{v.device}</td>
                          <td className="py-2.5 text-xs text-muted-foreground">
                            {new Date(v.createdAt).toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                  Manage Video Stories
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upload or replace videos, update poster thumbnails, or edit titles on the Stories page.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={openAddVideoForm}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  <Plus className="h-4 w-4" />
                  Add Video Story
                </button>
                <button
                  type="button"
                  onClick={() => saveVideosList()}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save All Videos
                </button>
              </div>
            </div>

            {/* Dedicated Add New Video Story Form */}
            {showAddVideoForm && (
              <div className="rounded-3xl border-2 border-primary/25 bg-card p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl font-medium text-foreground">
                      Add New Video Story
                    </h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Upload a video from your device, add a title and details, then click Add &amp; Save Video.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddVideoForm(false)}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary/60"
                  >
                    <X className="h-3.5 w-3.5" />
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-secondary/40">
                      {newVideo.src ? (
                        <video
                          key={newVideo.src}
                          src={newVideo.src}
                          poster={newVideo.poster || undefined}
                          controls
                          className="h-full w-full bg-black object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 p-4 text-center text-muted-foreground">
                          <Video className="h-8 w-8 opacity-50" />
                          <p className="text-xs font-medium">No video selected yet</p>
                          <p className="text-[11px] opacity-80">MP4, WebM or MOV (up to 100 MB)</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-xs hover:opacity-95">
                        {uploadingKey === 'new-video' ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        {uploadingKey === 'new-video'
                          ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                          : newVideo.src
                            ? 'Change Video'
                            : 'Upload Video from Device'}
                        <input
                          type="file"
                          accept="video/mp4,video/webm,video/quicktime,video/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              uploadFile(file, 'videos', 'new-video', (url) => {
                                setNewVideo((prev) => ({ ...prev, src: url }))
                              })
                            }
                            e.target.value = ''
                          }}
                        />
                      </label>

                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium hover:bg-secondary/60">
                        {uploadingKey === 'new-video-poster' ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        {uploadingKey === 'new-video-poster'
                          ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                          : newVideo.poster
                            ? 'Change Poster'
                            : 'Upload Poster (Optional)'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              uploadFile(file, 'images', 'new-video-poster', (url) => {
                                setNewVideo((prev) => ({ ...prev, poster: url }))
                              })
                            }
                            e.target.value = ''
                          }}
                        />
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleManualUrl('new-video-urls')}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                    >
                      <Link2 className="h-3 w-3" />
                      {expandedUrlKeys['new-video-urls'] ? 'Hide manual URLs' : 'Or enter URLs manually'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Title <span className="text-destructive">*</span>
                      </label>
                      <input
                        value={newVideo.title}
                        onChange={(e) => setNewVideo((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="e.g. Morning School Enrollment Drive"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Subtitle
                      </label>
                      <input
                        value={newVideo.subtitle}
                        onChange={(e) => setNewVideo((prev) => ({ ...prev, subtitle: e.target.value }))}
                        placeholder="Short summary shown under the title"
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>

                    {expandedUrlKeys['new-video-urls'] && (
                      <>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-muted-foreground">
                            Video URL (Optional)
                          </label>
                          <input
                            value={newVideo.src}
                            onChange={(e) => setNewVideo((prev) => ({ ...prev, src: e.target.value }))}
                            placeholder="https://..."
                            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-muted-foreground">
                            Poster Image URL (Optional)
                          </label>
                          <input
                            value={newVideo.poster}
                            onChange={(e) => setNewVideo((prev) => ({ ...prev, poster: e.target.value }))}
                            placeholder="https://..."
                            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Category
                      </label>
                      <input
                        value={newVideo.category}
                        onChange={(e) => setNewVideo((prev) => ({ ...prev, category: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Location
                      </label>
                      <input
                        value={newVideo.location}
                        onChange={(e) => setNewVideo((prev) => ({ ...prev, location: e.target.value }))}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={newVideo.description}
                        onChange={(e) => setNewVideo((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Tell visitors what happens in this field video..."
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2.5 sm:col-span-2">
                      <button
                        type="button"
                        onClick={() => setShowAddVideoForm(false)}
                        className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:bg-secondary/60"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleCreateVideoStory}
                        disabled={saving || uploadingKey !== null}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-accent-foreground shadow-sm disabled:opacity-60"
                      >
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Add &amp; Save Video
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {videos.map((v, idx) => (
                <div
                  key={v.id}
                  className="rounded-3xl border border-border bg-card p-6 shadow-xs"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      Video #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => setVideos((prev) => prev.filter((_, i) => i !== idx))}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="space-y-3 lg:col-span-4">
                      <div className="overflow-hidden rounded-2xl border border-border bg-black">
                        <video
                          key={v.src}
                          src={v.src}
                          poster={v.poster}
                          controls
                          className="aspect-video w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-secondary/60">
                          {uploadingKey === `video-${idx}` ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          {uploadingKey === `video-${idx}`
                            ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                            : 'Replace Video'}
                          <input
                            type="file"
                            accept="video/mp4,video/webm,video/quicktime,video/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                uploadFile(file, 'videos', `video-${idx}`, (url) => {
                                  setVideos((prev) =>
                                    prev.map((item, i) => (i === idx ? { ...item, src: url } : item)),
                                  )
                                })
                              }
                              e.target.value = ''
                            }}
                          />
                        </label>

                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium hover:bg-secondary/60">
                          {uploadingKey === `poster-${idx}` ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          {uploadingKey === `poster-${idx}`
                            ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                            : 'Replace Poster'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                uploadFile(file, 'images', `poster-${idx}`, (url) => {
                                  setVideos((prev) =>
                                    prev.map((item, i) =>
                                      i === idx ? { ...item, poster: url } : item,
                                    ),
                                  )
                                })
                              }
                              e.target.value = ''
                            }}
                          />
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleManualUrl(`video-urls-${idx}`)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                      >
                        <Link2 className="h-3 w-3" />
                        {expandedUrlKeys[`video-urls-${idx}`] ? 'Hide manual URLs' : 'Edit URLs manually'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Title
                        </label>
                        <input
                          value={v.title}
                          onChange={(e) =>
                            setVideos((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, title: e.target.value } : item,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Subtitle
                        </label>
                        <input
                          value={v.subtitle}
                          onChange={(e) =>
                            setVideos((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, subtitle: e.target.value } : item,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                        />
                      </div>

                      {expandedUrlKeys[`video-urls-${idx}`] && (
                        <>
                          <div>
                            <label className="mb-1 block text-xs font-medium text-muted-foreground">
                              Video URL / Path
                            </label>
                            <input
                              value={v.src}
                              onChange={(e) =>
                                setVideos((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, src: e.target.value } : item,
                                  ),
                                )
                              }
                              className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                            />
                          </div>

                          <div>
                            <label className="mb-1 block text-xs font-medium text-muted-foreground">
                              Poster Image URL / Path
                            </label>
                            <input
                              value={v.poster}
                              onChange={(e) =>
                                setVideos((prev) =>
                                  prev.map((item, i) =>
                                    i === idx ? { ...item, poster: e.target.value } : item,
                                  ),
                                )
                              }
                              className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                            />
                          </div>
                        </>
                      )}

                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Category
                        </label>
                        <input
                          value={v.category}
                          onChange={(e) =>
                            setVideos((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, category: e.target.value } : item,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Location
                        </label>
                        <input
                          value={v.location}
                          onChange={(e) =>
                            setVideos((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, location: e.target.value } : item,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-medium text-muted-foreground">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          value={v.description}
                          onChange={(e) =>
                            setVideos((prev) =>
                              prev.map((item, i) =>
                                i === idx ? { ...item, description: e.target.value } : item,
                              ),
                            )
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                  Manage Gallery Images
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add new field photos, replace existing images, or remove photos from the Gallery page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => saveGalleryList()}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Gallery Changes
              </button>
            </div>

            {/* Add New Photo Card */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
              <h2 className="font-serif text-lg font-medium text-foreground">Add New Photo</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Upload a photo directly from your device, set its title and category, then click Add to Gallery.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-4">
                  <div className="flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border bg-secondary/40">
                    {newPhoto.src ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={newPhoto.src}
                        alt={newPhoto.alt || newPhoto.title || 'New gallery photo preview'}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 p-4 text-center text-muted-foreground">
                        <ImageIcon className="h-8 w-8 opacity-50" />
                        <p className="text-xs font-medium">No photo selected yet</p>
                        <p className="text-[11px] opacity-80">JPG, PNG or WebP (up to 10 MB)</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-xs hover:opacity-95">
                      {uploadingKey === 'new-gallery' ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5" />
                      )}
                      {uploadingKey === 'new-gallery'
                        ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                        : newPhoto.src
                          ? 'Change Photo'
                          : 'Upload Photo from Device'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            uploadFile(file, 'images', 'new-gallery', (url) => {
                              setNewPhoto((prev) => ({ ...prev, src: url }))
                            })
                          }
                          e.target.value = ''
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => toggleManualUrl('new-gallery-url')}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                    >
                      <Link2 className="h-3 w-3" />
                      {expandedUrlKeys['new-gallery-url'] ? 'Hide URL' : 'Or paste URL'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Title <span className="text-destructive">*</span>
                    </label>
                    <input
                      value={newPhoto.title}
                      onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                      placeholder="e.g. School Kit Distribution"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Category
                    </label>
                    <select
                      value={newPhoto.category}
                      onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                    >
                      {galleryFilters
                        .filter((f) => f !== 'All')
                        .map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-medium text-muted-foreground">
                      Alt Description
                    </label>
                    <input
                      value={newPhoto.alt}
                      onChange={(e) => setNewPhoto({ ...newPhoto, alt: e.target.value })}
                      placeholder="Short description for accessibility"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                    />
                  </div>
                  {expandedUrlKeys['new-gallery-url'] && (
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-muted-foreground">
                        Image URL (Optional)
                      </label>
                      <input
                        value={newPhoto.src}
                        onChange={(e) => setNewPhoto({ ...newPhoto, src: e.target.value })}
                        placeholder="https://..."
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    </div>
                  )}
                  <div className="flex items-end justify-end sm:col-span-2">
                    <button
                      type="button"
                      onClick={addGalleryPhoto}
                      disabled={saving || uploadingKey !== null}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-accent-foreground shadow-sm disabled:opacity-60"
                    >
                      <Plus className="h-4 w-4" />
                      Add to Gallery
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Existing Gallery Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((img, idx) => (
                <div
                  key={`${img.src}-${idx}`}
                  className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs"
                >
                  <div className="relative aspect-4/3 w-full bg-secondary/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-4">
                    <input
                      value={img.title}
                      onChange={(e) =>
                        setGallery((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, title: e.target.value } : item,
                          ),
                        )
                      }
                      className="w-full rounded-xl border border-border bg-background px-3 py-1.5 text-sm font-medium"
                    />
                    <select
                      value={img.category}
                      onChange={(e) =>
                        setGallery((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, category: e.target.value } : item,
                          ),
                        )
                      }
                      className="w-full rounded-xl border border-border bg-background px-3 py-1.5 text-xs"
                    >
                      {galleryFilters
                        .filter((f) => f !== 'All')
                        .map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                    </select>
                    {expandedUrlKeys[`gal-url-${idx}`] && (
                      <input
                        value={img.src}
                        onChange={(e) =>
                          setGallery((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, src: e.target.value } : item,
                            ),
                          )
                        }
                        className="w-full rounded-xl border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground"
                      />
                    )}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                      <div className="flex items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary/60">
                          {uploadingKey === `gal-${idx}` ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          {uploadingKey === `gal-${idx}`
                            ? `${uploadProgress ?? 0}%`
                            : 'Replace'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                uploadFile(file, 'images', `gal-${idx}`, (url) => {
                                  setGallery((prev) =>
                                    prev.map((item, i) =>
                                      i === idx ? { ...item, src: url } : item,
                                    ),
                                  )
                                })
                              }
                              e.target.value = ''
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => toggleManualUrl(`gal-url-${idx}`)}
                          className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                        >
                          {expandedUrlKeys[`gal-url-${idx}`] ? 'Hide URL' : 'URL'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGallery((prev) => prev.filter((_, i) => i !== idx))}
                        className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SITE IMAGES TAB */}
        {activeTab === 'site-images' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                  Key Site Images
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Update the Home Hero banner image and the About Us section image.
                </p>
              </div>
              <button
                type="button"
                onClick={saveSiteImagesState}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Site Images
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {[
                {
                  key: 'heroImage' as const,
                  label: 'Home Hero Banner Image',
                  hint: 'Displayed full-screen at the top of the home page (/).',
                },
                {
                  key: 'aboutImage' as const,
                  label: 'About Section Image',
                  hint: 'Displayed on the About Us page (/about).',
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="rounded-3xl border border-border bg-card p-6 shadow-xs"
                >
                  <h2 className="font-serif text-lg font-medium text-foreground">{item.label}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p>

                  <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-secondary/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={siteImages[item.key]}
                      alt={item.label}
                      className="aspect-video w-full object-cover"
                    />
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold hover:bg-secondary/60">
                        {uploadingKey === item.key ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        {uploadingKey === item.key
                          ? `Uploading${uploadProgress !== null ? ` ${uploadProgress}%` : '...'}`
                          : 'Upload Replacement Image'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              uploadFile(file, 'images', item.key, (url) => {
                                setSiteImages((prev) => ({ ...prev, [item.key]: url }))
                              })
                            }
                            e.target.value = ''
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => toggleManualUrl(`site-${item.key}`)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                      >
                        <Link2 className="h-3 w-3" />
                        {expandedUrlKeys[`site-${item.key}`] ? 'Hide manual URL' : 'Edit URL manually'}
                      </button>
                    </div>

                    {expandedUrlKeys[`site-${item.key}`] && (
                      <input
                        value={siteImages[item.key]}
                        onChange={(e) =>
                          setSiteImages((prev) => ({ ...prev, [item.key]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VOLUNTEERS TAB */}
        {activeTab === 'volunteers' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                  Volunteer Applications
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Review people who submitted the Join as a Volunteer form, track outreach status, and contact them directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['All', 'New', 'Contacted', 'Active', 'Archived'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setVolunteerFilter(status)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      volunteerFilter === status
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {volunteers.filter((v) => volunteerFilter === 'All' || v.status === volunteerFilter)
              .length === 0 ? (
              <div className="rounded-3xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
                No volunteer applications found for this filter yet.
              </div>
            ) : (
              <div className="space-y-4">
                {volunteers
                  .filter((v) => volunteerFilter === 'All' || v.status === volunteerFilter)
                  .map((v) => (
                    <div
                      key={v.id}
                      className="rounded-3xl border border-border bg-card p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-serif text-xl font-medium text-foreground">
                              {v.name}
                            </h3>
                            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                              {v.status}
                            </span>
                            {v.interest && (
                              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                                {v.interest}
                              </span>
                            )}
                            {v.availability && (
                              <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                                {v.availability}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                            <a
                              href={`tel:${v.phone}`}
                              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
                            >
                              <Phone className="h-3.5 w-3.5 text-primary" />
                              {v.phone}
                            </a>
                            <a
                              href={`mailto:${v.email}`}
                              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary"
                            >
                              <Mail className="h-3.5 w-3.5 text-primary" />
                              {v.email}
                            </a>
                            {v.city && (
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-accent" />
                                {v.city}
                              </span>
                            )}
                            <span>
                              Applied: {new Date(v.createdAt).toLocaleString('en-IN')}
                            </span>
                          </div>

                          {v.message && (
                            <p className="mt-3 rounded-2xl bg-background px-4 py-3 text-sm leading-relaxed text-foreground/90">
                              {v.message}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={v.status}
                            onChange={(e) =>
                              handleVolunteerStatus(v.id, e.target.value as VolunteerStatus)
                            }
                            aria-label={`Status for ${v.name}`}
                            className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-medium"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Active">Active</option>
                            <option value="Archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteVolunteer(v.id)}
                            className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* ADMIN USERS TAB */}
        {activeTab === 'admins' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
                Admin Accounts &amp; Security
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Admin accounts stored in the database with salted scrypt password hashes.
              </p>
            </div>

            <form
              autoComplete="off"
              onSubmit={handleCreateAdminUser}
              className="rounded-3xl border border-border bg-card p-6 shadow-xs"
            >
              <h2 className="font-serif text-lg font-medium text-foreground">Add New Admin User</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="new-admin-name" className="mb-1 block text-xs font-medium text-muted-foreground">
                    Name
                  </label>
                  <input
                    id="new-admin-name"
                    name="new_admin_display_name"
                    required
                    readOnly
                    autoComplete="off"
                    onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
                    value={newAdmin.name}
                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                    placeholder="Trustee / Coordinator Name"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="new-admin-email" className="mb-1 block text-xs font-medium text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="new-admin-email"
                    name="new_admin_email_input"
                    type="email"
                    required
                    readOnly
                    autoComplete="off"
                    onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
                    value={newAdmin.email}
                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                    placeholder="admin@example.org"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="new-admin-pass" className="mb-1 block text-xs font-medium text-muted-foreground">
                    Password (min 8 chars)
                  </label>
                  <input
                    id="new-admin-pass"
                    name="new_admin_password_input"
                    type="password"
                    required
                    minLength={8}
                    readOnly
                    autoComplete="new-password"
                    onFocus={(e) => e.currentTarget.removeAttribute('readonly')}
                    value={newAdmin.password}
                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                    placeholder="Strong password"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm"
              >
                <Plus className="h-4 w-4" />
                Create Admin Account
              </button>
            </form>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
              <h2 className="font-serif text-lg font-medium text-foreground">Registered Admins</h2>
              <div className="mt-4 space-y-3">
                {adminUsers.map((u) => {
                  const isCurrent = u.email.toLowerCase() === adminEmail.toLowerCase()
                  const canRemove = !u.isPrimary && !isCurrent && adminUsers.length > 1
                  return (
                    <div
                      key={u.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background px-4 py-3"
                    >
                      <div>
                        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
                          <span>{u.name}</span>
                          {u.isPrimary && (
                            <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
                              Primary Admin
                            </span>
                          )}
                          {isCurrent && (
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                              Current Session
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">{u.email}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          Last login:{' '}
                          {u.lastLoginAt
                            ? new Date(u.lastLoginAt).toLocaleString('en-IN')
                            : 'Never'}
                        </p>
                      </div>

                      {canRemove && (
                        <button
                          type="button"
                          onClick={() => handleDeleteAdminUser(u.id, u.email)}
                          className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
