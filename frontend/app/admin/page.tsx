import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { fetchAdminOverview } from '@/lib/backend-api'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
}

export default async function AdminPage() {
  const overview = await fetchAdminOverview()
  if (!overview) {
    redirect('/admin/login')
  }

  return (
    <AdminDashboard
      initialStats={overview.stats}
      initialVideos={overview.videos}
      initialGallery={overview.gallery}
      initialSiteImages={overview.siteImages}
      initialVolunteers={overview.volunteers}
      initialAdminUsers={overview.adminUsers}
      storageStatus={overview.storageStatus}
      adminEmail={overview.adminEmail}
    />
  )
}
