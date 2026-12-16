import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { fetchAuthStatus } from '@/lib/backend-api'
import { AdminLoginForm } from '@/components/admin/login-form'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>
}) {
  const params = await searchParams
  const accessKey = params.key || ''

  const status = await fetchAuthStatus(accessKey)
  if (status.authenticated) {
    redirect('/admin')
  }
  if (!status.accessAllowed) {
    notFound()
  }

  return (
    <AdminLoginForm
      isConfigured={status.isConfigured}
      usingDevFallback={status.usingDevFallback}
      defaultEmail={status.defaultEmail}
      accessKey={accessKey}
    />
  )
}
