import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { StoriesSection } from '@/components/stories-section'
import { fetchPublicContent } from '@/lib/backend-api'
import Link from 'next/link'
import { Images, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Video Stories & Commendations',
  description:
    'Watch official video stories commending Shree Padm Charitable Trust by Collector IAS Manish Bansal, IG of Bhavnagar, and field outreach reports.',
}

export const dynamic = 'force-dynamic'

export default async function StoriesPage() {
  const { videos: stories } = await fetchPublicContent()
  return (
    <main>
      <PageHeader
        eyebrow="Voices from the Field"
        title="Official Commendations & Field Stories."
        subtitle="Watch official addresses from District Collector IAS Manish Bansal and the IG of Bhavnagar, alongside real footage documenting how vulnerable street children are given a pathway to school."
      />
      <StoriesSection initialStories={stories} />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            See our visual archive and news coverage
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Explore authentic photographs from ground activities and newspaper articles highlighting the movement.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              View Photo Gallery
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Support the Movement
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
