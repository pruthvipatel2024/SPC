import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { GallerySection } from '@/components/gallery-section'
import { fetchPublicContent } from '@/lib/backend-api'
import Link from 'next/link'
import { Newspaper, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Photo Gallery',
  description:
    'Browse the authentic field gallery of Shree Padm Charitable Trust — capturing street interventions, educational sessions, community distribution, and children smiling.',
}

export const dynamic = 'force-dynamic'

export default async function GalleryPage() {
  const { gallery: images } = await fetchPublicContent()
  return (
    <main>
      <PageHeader
        eyebrow="Visual Moments"
        title="Moments of Hope, Learning & Joy."
        subtitle="A photographic record of children transitioning from sidewalk begging to open-air classrooms, receiving stationery, meals, uniforms, and mentorship in Bhavnagar."
      />
      <GallerySection initialImages={images} />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Read about our press coverage
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            See regional newspaper features, articles, and community campaigns covering the trust.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              Media & Press Coverage
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Join as a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
