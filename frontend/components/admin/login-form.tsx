'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react'
import { Wordmark } from '@/components/logo'
import { FieldError, FormBanner, getFieldClass } from '@/components/ui/form-feedback'

type LoginFormProps = {
  isConfigured: boolean
  usingDevFallback: boolean
  defaultEmail: string
}

export function AdminLoginForm({
  isConfigured,
  usingDevFallback,
  defaultEmail,
}: LoginFormProps) {
  const router = useRouter()
  const [email, setEmail] = useState(defaultEmail)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const errors: { email?: string; password?: string } = {}
    if (!email.trim()) {
      errors.email = 'Please enter your admin email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!password) {
      errors.password = 'Please enter your password.'
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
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
              <strong>Missing configuration:</strong> Set <code>ADMIN_SESSION_SECRET</code> in your
              backend environment variables and ensure an admin account exists in{' '}
              <code>spc_admin_users</code> (via <code>npm run seed:admin</code>).
            </div>
          </div>
        )}

        {usingDevFallback && (
          <div className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 p-3.5 text-xs leading-relaxed text-foreground">
            <strong>Local Dev Mode:</strong> Using default dev <code>ADMIN_SESSION_SECRET</code>.
            Add your own secret in <code>backend/.env</code> before deploying.
          </div>
        )}

        <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
          <FormBanner message={error} />
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-foreground">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              aria-invalid={Boolean(fieldErrors.email)}
              onChange={(e) => {
                setEmail(e.target.value)
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }))
              }}
              placeholder="padm@gmail.com"
              className={getFieldClass(Boolean(fieldErrors.email))}
            />
            <FieldError message={fieldErrors.email} />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-foreground">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              aria-invalid={Boolean(fieldErrors.password)}
              onChange={(e) => {
                setPassword(e.target.value)
                if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: undefined }))
              }}
              placeholder="Enter admin password"
              className={getFieldClass(Boolean(fieldErrors.password))}
            />
            <FieldError message={fieldErrors.password} />
          </div>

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
