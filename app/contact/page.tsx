import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ContactSection } from '@/components/contact-section'
import Link from 'next/link'
import { Users, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us & Field Location',
  description:
    'Reach out to Shree Padm Charitable Trust in Bhavnagar, Gujarat — phone, email, WhatsApp, field location, and contact form.',
}

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Reach Us"
        title="We Are Always Open for Conversation."
        subtitle="Whether you want to volunteer, contribute, report a child in need of schooling, or visit our field operations in Bhavnagar, get in touch with us."
      />
      <ContactSection />

      {/* Page Footer CTA */}
      <section className="border-t border-border bg-secondary/20 py-16 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
            Want to help us reach more children?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Every voice, every hand, and every rupee moves Bhavnagar closer to a child beggar-free future.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/volunteer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Sign Up to Volunteer
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Make a Donation
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
