import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { VolunteerSection } from '@/components/volunteer-section'
import Link from 'next/link'
import { MapPin, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Volunteer With Us',
  description:
    'Join Shree Padm Charitable Trust as an active volunteer in Bhavnagar — teach street children, assist field counseling, or support nutritional drives.',
}

export default function VolunteerPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Get Involved"
        title="Give Your Time, Build a Future."
        subtitle="You do not need special credentials to make a difference — only consistency, kindness, and a willing spirit. Join our dedicated field volunteer circle in Bhavnagar."
      />
      <VolunteerSection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Have questions before joining?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Reach out directly to our volunteer coordinator or check our Bhavnagar field base.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Contact & Location
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate to Support Field Kits
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
