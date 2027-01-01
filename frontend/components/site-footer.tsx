'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '@/components/social-icons'
import { org } from '@/lib/content'
import { Wordmark } from '@/components/logo'

const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Impact & Journey', href: '/impact' },
  { label: 'Video Stories', href: '/stories' },
  { label: 'Photo Gallery', href: '/gallery' },
  { label: 'Media & News', href: '/news' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Donate & Support', href: '/donate' },
  { label: 'Contact & Location', href: '/contact' },
]

const socials = [
  { label: 'Instagram', href: org.instagram, icon: InstagramIcon },
  { label: 'Facebook', href: '#', icon: FacebookIcon },
  { label: 'YouTube', href: '#', icon: YoutubeIcon },
  { label: 'WhatsApp', href: `https://wa.me/${org.whatsapp.replace(/\D/g, '')}`, icon: MessageCircle },
]

export function SiteFooter() {
  const pathname = usePathname()
  if (pathname?.startsWith('/admin')) return null

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-28 sm:px-8 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="rounded-xl bg-background/95 p-3 [display:inline-block] transition-transform hover:scale-[1.02]">
              <Wordmark />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              Working toward a Child Beggar-Free Bhavnagar by creating pathways to
              education, dignity and opportunity.
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-primary-foreground/65">
              Reg. No.: {org.regNo}
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
              <li>{org.location}</li>
              <li>
                <a href={`tel:${org.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-primary-foreground">
                  {org.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${org.email}`} className="transition-colors hover:text-primary-foreground">
                  {org.email}
                </a>
              </li>
              <li>
                <a href={org.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary-foreground">
                  {org.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>&copy; {new Date().getFullYear()} {org.name}. All rights reserved.</p>
              <span className="hidden text-primary-foreground/30 sm:inline" aria-hidden="true">|</span>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <Link href="/privacy-policy" className="transition-colors hover:text-primary-foreground">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">&middot;</span>
                <Link href="/terms" className="transition-colors hover:text-primary-foreground">
                  Terms &amp; Conditions
                </Link>
                <span aria-hidden="true">&middot;</span>
                <Link href="/donation-policy" className="transition-colors hover:text-primary-foreground">
                  Donation Policy
                </Link>
              </div>
            </div>
            <p className="text-xs text-primary-foreground/60">
              Designed, Developed &amp; Maintain by{' '}
              <a
                href="https://pruthvi-surati.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary-foreground/85 underline underline-offset-4 transition-colors hover:text-primary-foreground"
              >
                Pruthvi Surati & Team 
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/contact" className="transition-colors hover:text-primary-foreground">Field Location & Contact</Link>
            <Link href="/volunteer" className="transition-colors hover:text-primary-foreground">Join as Volunteer</Link>
            <Link href="/donate" className="transition-colors hover:text-primary-foreground">Donate</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
