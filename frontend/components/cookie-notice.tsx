'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Cookie } from 'lucide-react'

const STORAGE_KEY = 'spc_cookie_consent'

export function CookieNotice() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (pathname?.startsWith('/admin')) {
      setVisible(false)
      return
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) setVisible(true)
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, [pathname])

  const handleAcknowledge = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted')
    } catch {
      // Ignore storage access errors
    }
    setVisible(false)
  }

  if (pathname?.startsWith('/admin')) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Cookie notice"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-4 bottom-4 z-50 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:max-w-md"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/95 p-4 text-card-foreground shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                We use essential cookies for security and basic first-party traffic analytics to
                improve our website.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAcknowledge}
              className="shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Got it
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
