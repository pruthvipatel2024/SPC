'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, Heart } from 'lucide-react'
import { navLinks, org } from '@/lib/content'
import { Wordmark } from '@/components/logo'
import { cn } from '@/lib/utils'

export function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const scrollY = window.scrollY
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyPosition = document.body.style.position
    const prevBodyTop = document.body.style.top
    const prevBodyWidth = document.body.style.width

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = '100%'

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.style.position = prevBodyPosition
      document.body.style.top = prevBodyTop
      document.body.style.width = prevBodyWidth
      window.scrollTo(0, scrollY)
    }
  }, [open])

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isNavVisible = !isHome || scrolled || open

  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out',
          isNavVisible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-full opacity-0 pointer-events-none',
        )}
        aria-hidden={!isNavVisible}
      >
      <div className="border-b border-border/70 bg-background/90 backdrop-blur-md shadow-xs transition-all duration-300">
        <nav
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8',
            scrolled ? 'h-16' : 'h-20',
          )}
          aria-label="Primary"
        >
          <Link href="/" className="shrink-0" aria-label={`${org.name} home`}>
            <Wordmark />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative text-sm font-medium transition-colors hover:text-primary',
                    isActive ? 'font-semibold text-primary' : 'text-foreground/80',
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/volunteer"
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-semibold transition-colors',
                pathname === '/volunteer'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-primary/25 text-primary hover:bg-primary/5',
              )}
            >
              Volunteer
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate Now
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center rounded-full border border-border p-2 text-foreground lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 touch-none bg-foreground/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm overscroll-contain flex-col bg-background p-6 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setOpen(false)}>
                  <Wordmark />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-border p-2"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-1 overflow-y-auto">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={cn(
                    'border-b border-border/60 py-3 font-serif text-lg transition-colors',
                    pathname === '/' ? 'font-bold text-primary' : 'text-foreground hover:text-primary',
                  )}
                >
                  Home
                </Link>
                {navLinks.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'border-b border-border/60 py-3 font-serif text-lg transition-colors',
                        isActive ? 'font-bold text-primary' : 'text-foreground hover:text-primary',
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Link
                  href="/volunteer"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-primary/30 px-5 py-3 text-center text-sm font-semibold text-primary"
                >
                  Volunteer
                </Link>
                <Link
                  href="/donate"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  Donate Now
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
