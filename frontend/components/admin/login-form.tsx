'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react'
import { Wordmark } from '@/components/logo'

type LoginFormProps = {
  isConfigured: boolean
  usingDevFallback: boolean
  defaultEmail: string
  accessKey?: string
}

export function AdminLoginForm({
  isConfigured,
  usingDevFallback,
  defaultEmail,
  accessKey = '',
}: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState(defaultEmail)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, accessKey }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.')
        setLoading(false)
        return
      }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('Network error. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <Wordmark />
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Lock className="h-3.5 w-3.5" />
            Admin Portal
          </div>
          <h1 className="mt-3 font-serif text-2xl font-medium text-foreground">
            Sign in to manage website
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View traffic analytics and update videos &amp; photos.
          </p>
        </div>

        {!isConfigured && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <strong>Missing configuration:</strong> Set <code>ADMIN_PASSWORD</code> and{' '}
              <code>ADMIN_SESSION_SECRET</code> in your Vercel / environment variables to enable
              admin login in production.
            </div>
          </div>
        )}

        {usingDevFallback && (
          <div className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 p-3.5 text-xs leading-relaxed text-foreground">
            <strong>Local Dev Mode:</strong> <code>ADMIN_PASSWORD</code> is not set in{' '}
            <code>.env.local</code>, so the default dev password <code>admin123</code> is active.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-foreground">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-foreground">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !isConfigured}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to public website
          </Link>
        </div>
      </div>
    </div>
  )
}
