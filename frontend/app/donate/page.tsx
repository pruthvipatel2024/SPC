import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { DonationSection } from '@/components/donation-section'
import { TransparencySection } from '@/components/transparency-section'
import Link from 'next/link'
import { Users, Phone } from 'lucide-react'
import { org } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Donate & Support Our Mission',
  description:
    'Support Shree Padm Charitable Trust in Bhavnagar — bank transfer, UPI QR code, transparent fund allocation for child education, uniforms, and meals.',
}

export default function DonatePage() {
  return (
    <main>
      <PageHeader
        eyebrow="Support Our Mission"
        title="Direct Support for Child Education & Dignity."
        subtitle="100% of community contributions go directly into field kits, school admissions, notebooks, daily nutritional support, and bridge learning centers in Bhavnagar."
      />
      <DonationSection />
      <TransparencySection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Need assistance or a customized CSR contribution?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            For institutional contributions, CSR partnerships, or direct banking verification, speak directly with our trustees.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${org.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {org.phone}
            </a>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Join as a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
