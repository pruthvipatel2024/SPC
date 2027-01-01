import Link from 'next/link'
import type { ReactNode } from 'react'
import { ShieldCheck } from 'lucide-react'
import { PageHeader } from '@/components/page-header'

interface LegalPageLayoutProps {
  title: string
  subtitle: string
  effectiveDate?: string
  currentPath: '/privacy-policy' | '/terms' | '/donation-policy'
  children: ReactNode
}

const policyLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Donation & Refund Policy', href: '/donation-policy' },
] as const

export function LegalPageLayout({
  title,
  subtitle,
  effectiveDate = 'January 2027',
  currentPath,
  children,
}: LegalPageLayoutProps) {
  return (
    <main>
      <PageHeader
        eyebrow="Legal & Transparency"
        title={title}
        subtitle={subtitle}
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-6 text-xs text-muted-foreground sm:text-sm">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Shree Padm Charitable Trust &middot; Reg. No.: E/3704 / Bhavnagar</span>
              </div>
              <span>Effective Date: {effectiveDate}</span>
            </div>

            <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {children}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {policyLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      item.href === currentPath
                        ? 'font-semibold text-primary'
                        : 'transition-colors hover:text-primary'
                    }
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact"
                className="font-semibold text-primary hover:underline"
              >
                Questions? Contact Us &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
