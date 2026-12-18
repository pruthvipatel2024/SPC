'use client'

import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

const baseFieldClass =
  'w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70'

export function getFieldClass(hasError?: boolean, extra?: string) {
  return cn(
    baseFieldClass,
    hasError
      ? 'border-destructive bg-destructive/[0.03] focus:border-destructive focus:ring-2 focus:ring-destructive/20'
      : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20',
    extra,
  )
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length >= 7
}

export function focusFirstErrorField(
  form: HTMLFormElement,
  errors: Record<string, string | undefined>,
) {
  const firstKey = Object.keys(errors).find((k) => Boolean(errors[k]))
  if (!firstKey) return
  const el = form.querySelector(`[name="${firstKey}"]`) as HTMLElement | null
  el?.focus()
}

export function FormField({
  htmlFor,
  label,
  error,
  children,
}: {
  htmlFor: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      <FieldError message={error} />
    </div>
  )
}

export function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export function FormBanner({
  message,
  variant = 'error',
  className,
}: {
  message?: string | null
  variant?: 'error' | 'info'
  className?: string
}) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.div
          role={variant === 'error' ? 'alert' : 'status'}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium leading-relaxed',
            variant === 'error'
              ? 'border-destructive/30 bg-destructive/8 text-destructive'
              : 'border-primary/25 bg-primary/8 text-primary',
            className,
          )}
        >
          {variant === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
