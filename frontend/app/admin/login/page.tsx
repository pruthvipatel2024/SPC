import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { fetchAuthStatus } from '@/lib/backend-api'
import { AdminLoginForm } from '@/components/admin/login-form'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage() {
  const status = await fetchAuthStatus()
  if (status.authenticated) {
    redirect('/admin')
  }

  return (
    <AdminLoginForm
      isConfigured={status.isConfigured}
      usingDevFallback={status.usingDevFallback}
      defaultEmail={status.defaultEmail}
    />
  )
}
