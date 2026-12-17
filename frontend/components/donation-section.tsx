'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShieldCheck, ReceiptText, Info, Copy, Check, Smartphone, ExternalLink } from 'lucide-react'
import { org } from '@/lib/content'
import { Reveal } from '@/components/reveal'

function GooglePayIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
        <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z" />
        <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22z" />
        <path fill="#FBBC05" d="M6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.4l3.3-2.6z" />
        <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 3 14.7 2 12 2 8.1 2 4.7 4.2 3 7.6l3.3 2.6C7.1 7.8 9.3 6 12 6z" />
      </svg>
    </span>
  )
}

function PhonePeIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5F259F] text-white shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
        <path
          d="M7 6.5h9.5M14 6.5v11M9.5 6.5v5.8c0 1.8 1.3 2.7 3.2 2.7 1 0 1.8-.3 2.3-.7"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function PaytmIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#002970] text-white shadow-2xs" aria-hidden="true">
      <span className="font-sans text-[10px] font-extrabold tracking-tight">
        <span className="text-white">P</span>
        <span className="text-[#00BAF2]">₹</span>
      </span>
    </span>
  )
}

function AllUpiIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
        <polygon points="10,4 18,12 10,20 12.2,12" fill="#F37E20" />
        <polygon points="6,4 14,12 6,20 8.2,12" fill="#097939" />
      </svg>
    </span>
  )
}

/*
 * Previous tiered donation form (commented out until online gateway / Razorpay is enabled):
 *
 * import { Heart } from 'lucide-react'
 * import { donationTiers } from '@/lib/content'
 * import { FieldError, FormBanner } from '@/components/ui/form-feedback'
 * import { cn } from '@/lib/utils'
 *
 * const [selected, setSelected] = useState<number | null>(1000)
 * const [custom, setCustom] = useState('')
 * const [notice, setNotice] = useState<string | null>(null)
 * const [amountError, setAmountError] = useState<string | undefined>()
 * const amount = custom ? Number(custom) : selected
 */

export function DonationSection() {
  const [copied, setCopied] = useState(false)

  const upiParams = new URLSearchParams({
    pa: org.upiId,
    pn: org.name,
    cu: 'INR',
  }).toString()

  const upiApps = [
    {
      name: 'Google Pay',
      href: `tez://upi/pay?${upiParams}`,
      icon: GooglePayIcon,
    },
    {
      name: 'PhonePe',
      href: `phonepe://pay?${upiParams}`,
      icon: PhonePeIcon,
    },
    {
      name: 'Paytm',
      href: `paytmmp://pay?${upiParams}`,
      icon: PaytmIcon,
    },
    {
      name: 'Amazon Pay / UPI',
      href: `upi://pay?${upiParams}`,
      icon: AllUpiIcon,
    },
  ]

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(org.upiId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API may be unavailable on insecure contexts
    }
  }

  return (
    <section id="donate" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Donate</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-balance sm:text-4xl lg:text-5xl">
            Help a child take the next step.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/80">
            Your support can help create access to education, guidance and
            opportunity for children who need it most.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-sm leading-relaxed text-primary-foreground/80">
                Support is directed toward outreach, education access and family
                guidance in Bhavnagar.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ReceiptText className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-sm leading-relaxed text-primary-foreground/80">
                Direct UPI transfer to Shree Padm Charitable Trust&rsquo;s official
                Union Bank of India account ({org.upiId}).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-sm leading-relaxed text-primary-foreground/80">
                Any applicable tax-benefit information will be shown here only once
                verified by the organization.
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-background p-6 text-foreground shadow-xl sm:p-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Official Trust UPI QR
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl">
                Scan &amp; Pay via any UPI App
              </h3>
            </div>

            {/* Official QR Code inside Trust-branded frame */}
            <div className="mt-5 flex justify-center">
              <div className="w-60 overflow-hidden rounded-3xl border border-primary/15 bg-card shadow-sm sm:w-64">
                <div className="bg-primary px-4 py-2.5 text-center text-primary-foreground">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/80">
                    Verified Trust Account
                  </p>
                  <p className="mt-0.5 font-serif text-sm font-medium">
                    {org.name}
                  </p>
                </div>
                <div className="bg-white p-4">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                    <Image
                      src={org.upiQrImage}
                      alt="Official UPI QR Code for Shree Padm Charitable Trust (88222601@ubin)"
                      fill
                      sizes="224px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Copy UPI ID Bar */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3">
              <div className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Official UPI ID
                </span>
                <span className="block truncate font-mono text-sm font-semibold text-foreground">
                  {org.upiId}
                </span>
              </div>
              <button
                type="button"
                onClick={copyUpiId}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/25 bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy ID
                  </>
                )}
              </button>
            </div>

            {/* Direct Mobile UPI App Buttons */}
            <div className="mt-6">
              <p className="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Smartphone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Tap to open UPI app on mobile
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {upiApps.map((app) => {
                  const AppIcon = app.icon
                  return (
                    <a
                      key={app.name}
                      href={app.href}
                      className="group flex items-center justify-between gap-2 rounded-2xl border border-border bg-card px-3.5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-primary/5"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <AppIcon />
                        <span className="truncate">{app.name}</span>
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </div>
            </div>

            <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">
              On mobile, tap any app above to open it directly—simply enter your
              contribution amount and UPI PIN. For queries, email{' '}
              <a
                href={`mailto:${org.email}`}
                className="font-medium text-primary underline underline-offset-2"
              >
                {org.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
