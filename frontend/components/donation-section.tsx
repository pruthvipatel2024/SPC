'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShieldCheck, ReceiptText, Info, Copy, Check, Smartphone, ExternalLink } from 'lucide-react'
import { org } from '@/lib/content'
import { Reveal } from '@/components/reveal'

function GooglePayIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white px-1 shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#4285F4">
        <path d="M3.963 7.235A3.963 3.963 0 00.422 9.419a3.963 3.963 0 000 3.559 3.963 3.963 0 003.541 2.184c1.07 0 1.97-.352 2.627-.957.748-.69 1.18-1.71 1.18-2.916a4.722 4.722 0 00-.07-.806H3.964v1.526h2.14a1.835 1.835 0 01-.79 1.205c-.356.241-.814.379-1.35.379-1.034 0-1.911-.697-2.225-1.636a2.375 2.375 0 010-1.517c.314-.94 1.191-1.636 2.225-1.636a2.152 2.152 0 011.52.594l1.132-1.13a3.808 3.808 0 00-2.652-1.033zm6.501.55v6.9h.886V11.89h1.465c.603 0 1.11-.196 1.522-.588a1.911 1.911 0 00.635-1.464 1.92 1.92 0 00-.635-1.456 2.125 2.125 0 00-1.522-.598zm2.427.85a1.156 1.156 0 01.823.365 1.176 1.176 0 010 1.686 1.171 1.171 0 01-.877.357H11.35V8.635h1.487a1.156 1.156 0 01.054 0zm4.124 1.175c-.842 0-1.477.308-1.907.925l.781.491c.288-.417.68-.626 1.175-.626a1.255 1.255 0 01.856.323 1.009 1.009 0 01.366.785v.202c-.34-.193-.774-.289-1.3-.289-.617 0-1.11.145-1.479.434-.37.288-.554.677-.554 1.165a1.476 1.476 0 00.525 1.156c.35.308.785.463 1.305.463.61 0 1.098-.27 1.465-.81h.038v.655h.848v-2.909c0-.61-.19-1.09-.568-1.44-.38-.35-.896-.525-1.551-.525zm2.263.154l1.946 4.422-1.098 2.38h.915L24 9.963h-.965l-1.368 3.391h-.02l-1.406-3.39zm-2.146 2.368c.494 0 .88.11 1.156.33 0 .372-.147.696-.44.973a1.413 1.413 0 01-.997.414 1.081 1.081 0 01-.69-.232.708.708 0 01-.293-.578c0-.257.12-.47.363-.647.24-.173.54-.26.9-.26Z" />
      </svg>
    </span>
  )
}

function PhonePeIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#5F259F">
        <path d="M10.206 9.941h2.949v4.692c-.402.201-.938.268-1.34.268-1.072 0-1.609-.536-1.609-1.743V9.941zm13.47 4.816c-1.523 6.449-7.985 10.442-14.433 8.919C2.794 22.154-1.199 15.691.324 9.243 1.847 2.794 8.309-1.199 14.757.324c6.449 1.523 10.442 7.985 8.919 14.433zm-6.231-5.888a.887.887 0 0 0-.871-.871h-1.609l-3.686-4.222c-.335-.402-.871-.536-1.407-.402l-1.274.401c-.201.067-.268.335-.134.469l4.021 3.82H6.386c-.201 0-.335.134-.335.335v.67c0 .469.402.871.871.871h.938v3.217c0 2.413 1.273 3.82 3.418 3.82.67 0 1.206-.067 1.877-.335v2.145c0 .603.469 1.072 1.072 1.072h.938a.432.432 0 0 0 .402-.402V9.874h1.542c.201 0 .335-.134.335-.335v-.67z" />
      </svg>
    </span>
  )
}

function PaytmIcon() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white px-1 shadow-2xs" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#20336B">
        <path d="M15.85 8.167a.204.204 0 0 0-.04.004c-.68.19-.543 1.148-1.781 1.23h-.12a.23.23 0 0 0-.052.005h-.001a.24.24 0 0 0-.184.235v1.09c0 .134.106.241.237.241h.645v4.623c0 .132.104.238.233.238h1.058a.236.236 0 0 0 .233-.238v-4.623h.6c.13 0 .236-.107.236-.241v-1.09a.239.239 0 0 0-.236-.24h-.612V8.386a.218.218 0 0 0-.216-.22zm4.225 1.17c-.398 0-.762.15-1.042.395v-.124a.238.238 0 0 0-.234-.224h-1.07a.24.24 0 0 0-.236.242v5.92a.24.24 0 0 0 .236.242h1.07c.12 0 .217-.091.233-.209v-4.25a.393.393 0 0 1 .371-.408h.196a.41.41 0 0 1 .226.09.405.405 0 0 1 .145.319v4.074l.004.155a.24.24 0 0 0 .237.241h1.07a.239.239 0 0 0 .235-.23l-.001-4.246c0-.14.062-.266.174-.34a.419.419 0 0 1 .196-.068h.198c.23.02.37.2.37.408.005 1.396.004 2.8.004 4.224a.24.24 0 0 0 .237.241h1.07c.13 0 .236-.108.236-.241v-4.543c0-.31-.034-.442-.08-.577a1.601 1.601 0 0 0-1.51-1.09h-.015a1.58 1.58 0 0 0-1.152.5c-.291-.308-.7-.5-1.153-.5zM.232 9.4A.234.234 0 0 0 0 9.636v5.924c0 .132.096.238.216.241h1.09c.13 0 .237-.107.237-.24l.004-1.658H2.57c.857 0 1.453-.605 1.453-1.481v-1.538c0-.877-.596-1.484-1.453-1.484H.232zm9.032 0a.239.239 0 0 0-.237.241v2.47c0 .94.657 1.608 1.579 1.608h.675s.016 0 .037.004a.253.253 0 0 1 .222.253c0 .13-.096.235-.219.251l-.018.004-.303.006H9.739a.239.239 0 0 0-.236.24v1.09a.24.24 0 0 0 .236.242h1.75c.92 0 1.577-.669 1.577-1.608v-4.56a.239.239 0 0 0-.236-.24h-1.07a.239.239 0 0 0-.236.24c-.005.787 0 1.525 0 2.255a.253.253 0 0 1-.25.25h-.449a.253.253 0 0 1-.25-.255c.005-.754-.005-1.5-.005-2.25a.239.239 0 0 0-.236-.24zm-4.004.006a.232.232 0 0 0-.238.226v1.023c0 .132.113.24.252.24h1.413c.112.017.2.1.213.23v.14c-.013.124-.1.214-.207.224h-.7c-.93 0-1.594.63-1.594 1.515v1.269c0 .88.57 1.506 1.495 1.506h1.94c.348 0 .63-.27.63-.6v-4.136c0-1.004-.508-1.637-1.72-1.637zm-3.713 1.572h.678c.139 0 .25.115.25.256v.836a.253.253 0 0 1-.25.256h-.1c-.192.002-.386 0-.578 0zm4.67 1.977h.445c.139 0 .252.108.252.24v.932a.23.23 0 0 1-.014.076.25.25 0 0 1-.238.164h-.445a.247.247 0 0 1-.252-.24v-.933c0-.132.113-.239.252-.239Z" />
      </svg>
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
