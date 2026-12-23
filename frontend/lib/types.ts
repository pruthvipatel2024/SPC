export type SiteImages = {
  heroImage: string
  aboutImage: string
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

export type PublicAdminUser = {
  id: string
  email: string
  name: string
  isPrimary?: boolean
  createdAt: string
  lastLoginAt?: string | null
}
