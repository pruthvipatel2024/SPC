import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { NewsSection } from '@/components/news-section'
import { EventsSection } from '@/components/events-section'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Media & News Coverage',
  description:
    'Read newspaper coverage, regional media articles, and upcoming community drives of Shree Padm Charitable Trust in Bhavnagar.',
}

export default function NewsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="In the Press"
        title="Public Recognition & Community Drives."
        subtitle="Discover newspaper articles, media reports, and public awareness campaigns celebrating the movement toward a Child Beggar-Free Bhavnagar."
      />
      <NewsSection />
      <EventsSection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Want to collaborate or cover our story?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Reach out directly for media inquiries, official statements, or community partnerships.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Contact Our Media Desk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Support the Trust
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
