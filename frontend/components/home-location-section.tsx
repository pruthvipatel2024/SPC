'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, MessageCircle, ExternalLink, Clock, ShieldCheck, ArrowRight } from 'lucide-react'
import { InstagramIcon } from '@/components/social-icons'
import { org } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function HomeLocationSection() {
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <section id="location" className="scroll-mt-20 border-t border-border bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-accent">
              Field Headquarters & Location
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Rooted in Bhavnagar, Gujarat.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Shree Padm Charitable Trust works directly on the ground across Bhavnagar. Our outreach teams
              actively engage at key intersections, transit points, and vulnerable settlements to guide children
              away from begging and into classroom education.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Service Region & Field Base
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium text-foreground">
                      {org.location}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      Comprehensive ground outreach across Bhavnagar city circles, temple perimeters, market squares, and local neighbourhoods.
                    </p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(org.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-accent"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Direct Field Contact & Assistance
                </h4>
                <ul className="mt-4 space-y-3.5 text-sm">
                  <li>
                    <a
                      href={`tel:${org.phone.replace(/\s/g, '')}`}
                      className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-muted-foreground">Helpline & Office</span>
                        <span className="font-medium">{org.phone}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${org.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-muted-foreground">WhatsApp</span>
                        <span className="font-medium">Direct Chat with Representative</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${org.email}`}
                      className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-muted-foreground">Email Support</span>
                        <span className="font-medium">{org.email}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={org.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-muted-foreground">Instagram</span>
                        <span className="font-medium">{org.instagramHandle}</span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-3xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Field Outreach Timings
                  </span>
                </div>
                <p className="mt-2 text-sm text-foreground/85">
                  Monday – Sunday: 9:00 AM – 7:00 PM (Daily ground counseling and child rehabilitation operations).
                </p>
              </div>
            </Reveal>

            {/* Quick Navigation CTAs */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Contact Page
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/volunteer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/25 px-5 py-2.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  Join Field Volunteers
                </Link>
                <Link
                  href="/our-work"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary/50"
                >
                  Explore Our Work
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
                {/* Floating Status Tag */}
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-border/80 bg-background/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">
                    Active Operations Hub &bull; Bhavnagar, Gujarat
                  </span>
                </div>

                {mapLoaded ? (
                  <iframe
                    title="Interactive Map of Shree Padm Charitable Trust Operations in Bhavnagar, Gujarat"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(org.mapQuery)}&output=embed`}
                    className="h-[460px] w-full sm:h-[540px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="relative flex h-[460px] w-full flex-col items-center justify-center bg-gradient-to-br from-secondary/50 via-background to-primary/10 px-6 text-center sm:h-[540px]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/12 text-primary shadow-xs">
                      <MapPin className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-foreground">
                      Bhavnagar, Gujarat, India
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                      21.7645° N, 72.1519° E &bull; Active field operations across city intersections, transit points, and bridge learning centers.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      Load Interactive Map
                    </button>
                  </div>
                )}

                <div className="border-t border-border bg-background/95 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground">
                  <span className="flex items-start sm:items-center gap-1.5 leading-relaxed">
                    <ShieldCheck className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Official Registered Charitable Trust &middot; Reg. No.: {org.regNo}</span>
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(org.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-semibold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Get Directions
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
