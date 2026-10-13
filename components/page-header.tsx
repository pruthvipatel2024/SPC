import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  badge?: string
  breadcrumbs?: Array<{ label: string; href?: string }>
  className?: string
}

export function PageHeader({
  title,
  subtitle,
  eyebrow,
  badge,
  breadcrumbs,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/8 via-background to-background pt-32 pb-14 sm:pt-36 sm:pb-18',
        className,
      )}
    >
      {/* Subtle background ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          {breadcrumbs && breadcrumbs.length > 0 ? (
            breadcrumbs.map((b, idx) => (
              <span key={idx} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-muted-foreground/60" aria-hidden="true" />
                {b.href ? (
                  <Link href={b.href} className="transition-colors hover:text-primary">
                    {b.label}
                  </Link>
                ) : (
                  <span className="font-medium text-foreground">{b.label}</span>
                )}
              </span>
            ))
          ) : (
            <span className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 text-muted-foreground/60" aria-hidden="true" />
              <span className="font-medium text-foreground">{title}</span>
            </span>
          )}
        </nav>

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              {eyebrow}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            {badge && (
              <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {badge}
              </span>
            )}
          </div>

          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
