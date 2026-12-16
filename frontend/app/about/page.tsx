import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { AboutSection } from '@/components/about-section'
import { TransparencySection } from '@/components/transparency-section'
import { fetchPublicContent } from '@/lib/backend-api'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Shree Padm Charitable Trust (S.P.C. Seva Trust), our mission to build a Child Beggar-Free Bhavnagar, our founders, and our core values.',
}

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const { siteImages } = await fetchPublicContent()
  return (
    <main>
      <PageHeader
        eyebrow="Who We Are"
        title="Turning Compassion into Concrete Action."
        subtitle="Shree Padm Charitable Trust works directly on the ground in Bhavnagar, Gujarat to move children away from begging and toward education, dignity, and a future of their own choosing."
      />
      <AboutSection aboutImage={siteImages.aboutImage} />
      <TransparencySection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Be part of the change in Bhavnagar
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Every volunteer hour and every contribution helps bring another child off the street and into school.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Become a Volunteer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Support Our Mission
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
