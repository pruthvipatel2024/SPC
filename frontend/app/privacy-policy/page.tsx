import type { Metadata } from 'next'
import { LegalPageLayout } from '@/components/legal-page-layout'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for Shree Padm Charitable Trust (padmtrust.co.in) explaining how we handle contact details, volunteer forms, analytics, and child privacy.',
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How Shree Padm Charitable Trust collects, uses, and protects information shared on padmtrust.co.in."
      currentPath="/privacy-policy"
    >
      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          1. Who We Are
        </h2>
        <p>
          This Privacy Policy applies to{' '}
          <a
            href="https://padmtrust.co.in/"
            className="font-medium text-primary underline underline-offset-2"
          >
            https://padmtrust.co.in/
          </a>
          , operated by <strong className="text-foreground">Shree Padm Charitable Trust</strong>{' '}
          (Trust Reg. No.: E/3704 / Bhavnagar), based in Bhavnagar, Gujarat, India.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          2. Information We Collect
        </h2>
        <p>
          We only collect personal details that you voluntarily provide when you reach out to us
          or apply to volunteer:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Name, phone number, email address, and city/location.</li>
          <li>Messages, availability, or areas of interest submitted through our Contact or Volunteer forms.</li>
          <li>
            Basic, non-personal website analytics (such as page views and device type) and essential
            cookies used to keep the website secure and functional.
          </li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          3. How We Use Your Information
        </h2>
        <p>
          Any details you share are used strictly to:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Respond to your questions or inquiries.</li>
          <li>Coordinate volunteer participation and outreach activities in Bhavnagar.</li>
          <li>Verify and issue donation acknowledgments or receipts when requested.</li>
          <li>Improve website reliability and understand general visitor traffic.</li>
        </ul>
        <p>
          We <strong className="text-foreground">do not sell, rent, or trade</strong> your personal
          information with any third parties.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          4. Payment Privacy
        </h2>
        <p>
          We <strong className="text-foreground">do not use any third-party payment gateway</strong>{' '}
          on this website. All donations are made voluntarily and directly to the trust&rsquo;s
          official bank account via UPI QR code or direct UPI/bank transfer. Because payments happen
          directly in your own banking or UPI app, our website never collects, processes, or stores
          debit/credit card numbers, CVVs, UPI PINs, or banking passwords.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          5. Child Privacy
        </h2>
        <p>
          We do not knowingly collect personal information directly from minors online. Any field
          photographs or video stories featured on this website are shared with appropriate trust
          and guardian awareness, solely to highlight our charitable and educational work.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-serif text-xl font-medium text-foreground sm:text-2xl">
          6. Your Data Rights &amp; Contact
        </h2>
        <p>
          You may request access to, correction of, or deletion of any personal details you have
          submitted through our forms at any time. To make a request or ask questions about this
          policy, please contact us:
        </p>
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
