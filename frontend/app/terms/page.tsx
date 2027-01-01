import type { Metadata } from 'next'
import { LegalPageLayout } from '@/components/legal-page-layout'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms & Conditions for using the Shree Padm Charitable Trust website (padmtrust.co.in).',
}

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="Terms governing your use of the Shree Padm Charitable Trust website."
      currentPath="/terms"
    >
      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or browsing{' '}
          <a
            href="https://padmtrust.co.in/"
            className="font-medium text-primary underline underline-offset-2"
          >
            https://padmtrust.co.in/
          </a>
          , you agree to these Terms &amp; Conditions. This website is operated by{' '}
          <strong className="text-foreground">Shree Padm Charitable Trust</strong> (Trust Reg. No.:
          E/3704 / Bhavnagar), located in Bhavnagar, Gujarat, India. If you do not agree with any
          part of these terms, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          2. Intellectual Property &amp; Content Ownership
        </h2>
        <p>
          All content published on this website—including text, photographs, field videos,
          graphics, logos, and layout—belongs to{' '}
          <strong className="text-foreground">
            Shree Padm Charitable Trust (&copy; 2027 Shree Padm Charitable Trust. All rights
            reserved.)
          </strong>
          , unless otherwise credited (such as regional newspaper clippings). You may not copy,
          republish, or misuse any photographs, videos, or branding for commercial or misleading
          purposes without prior written permission from the trust.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          3. Good-Faith Information
        </h2>
        <p>
          All information on this website is shared in good faith to raise public awareness about
          our charitable initiatives, child education support, and outreach work in Bhavnagar. While
          we aim to keep every detail accurate and up to date, program schedules, field locations,
          and media updates may change without prior notice.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          4. Verifying Official Donation Details
        </h2>
        <p>
          We <strong className="text-foreground">do not use any third-party payment gateway</strong>.
          All contributions are made voluntarily and directly to the trust&rsquo;s official bank
          account via the UPI QR code or direct UPI/bank details published on{' '}
          <a
            href="/donate"
            className="font-medium text-primary underline underline-offset-2"
          >
            padmtrust.co.in/donate
          </a>
          . Before transferring funds, donors must verify that the recipient account name and UPI ID
          match Shree Padm Charitable Trust&rsquo;s official details listed on this website.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          5. External Links &amp; Limitation of Liability
        </h2>
        <p>
          Our website includes links to external services such as WhatsApp, Google Maps, Instagram,
          and mobile UPI payment apps for your convenience. Shree Padm Charitable Trust does not
          control and is not responsible for the availability, privacy practices, or technical
          performance of those external platforms. To the extent permitted by law, the trust is not
          liable for any indirect or technical issues arising from your use of external links or
          third-party payment applications.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          6. Contact Us
        </h2>
        <div className="rounded-2xl border border-border bg-secondary/30 p-4 text-sm">
          <p className="font-semibold text-foreground">Shree Padm Charitable Trust</p>
          <p>Trust Reg. No.: E/3704 / Bhavnagar &middot; Bhavnagar, Gujarat, India</p>
          <p className="mt-1">
            Email:{' '}
            <a
              href="mailto:shreepadmtrust@gmail.com"
              className="font-medium text-primary underline underline-offset-2"
            >
              shreepadmtrust@gmail.com
            </a>{' '}
            &middot; Phone:{' '}
            <a
              href="tel:+917383954101"
              className="font-medium text-primary underline underline-offset-2"
            >
              +91 73839 54101
            </a>
          </p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
