import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { InitiativeSection } from '@/components/initiative-section'
import { OurWork } from '@/components/our-work'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Work & Initiatives',
  description:
    'Explore the ground programs of Shree Padm Charitable Trust in Bhavnagar — from street counseling and school admissions to nutrition, health, and family rehabilitation.',
}

export default function OurWorkPage() {
  return (
    <main>
      <PageHeader
        eyebrow="What We Do"
        title="Action-Driven Programs That Change Lives."
        subtitle="We address child begging at its root causes: providing street-involved children with foundational learning, school enrollment, nourishment, and family guidance in Bhavnagar."
      />
      <InitiativeSection />
      <OurWork />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            See the impact of our field interventions
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Explore our milestone timeline, real stories from parents, and authentic photo gallery.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/impact"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              View Impact Milestones
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Sponsor a Child&apos;s Education
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
