import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ImpactStrip } from '@/components/impact-strip'
import { JourneySection } from '@/components/journey-section'
import Link from 'next/link'
import { ArrowRight, Video } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Impact & Journey',
  description:
    'Track the measurable milestones and long-term journey of Shree Padm Charitable Trust toward a Child Beggar-Free Bhavnagar.',
}

export default function ImpactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Milestones & Transparency"
        title="Measuring Change One Child at a Time."
        subtitle="Real change is slow, steady, and personal. We document every step from street discovery and bridge schooling to sustained classroom attendance."
      />
      <ImpactStrip />
      <JourneySection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Watch real stories from the field
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Hear directly from administration leaders, district authorities, and children whose lives have shifted.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Video className="h-4 w-4" aria-hidden="true" />
              Watch Video Stories
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Browse Photo Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
