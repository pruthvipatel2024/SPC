'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'
import { volunteerInterests } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { FieldError, FormBanner, getFieldClass } from '@/components/ui/form-feedback'

const labelClass = 'mb-1.5 block text-sm font-medium text-foreground'

type VolunteerErrors = Partial<Record<'name' | 'phone' | 'email', string>>

export function VolunteerSection() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<VolunteerErrors>({})

  const clearError = (field: keyof VolunteerErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (fd: FormData): VolunteerErrors => {
    const errors: VolunteerErrors = {}
    const name = String(fd.get('name') || '').trim()
    const phone = String(fd.get('phone') || '').trim()
    const email = String(fd.get('email') || '').trim()

    if (!name) errors.name = 'Please enter your full name.'
    if (!phone) {
      errors.phone = 'Please enter your phone number.'
    } else if (phone.replace(/\D/g, '').length < 7) {
      errors.phone = 'Please enter a valid phone number.'
    }
    if (!email) {
      errors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.'
    }
    return errors
  }

  return (
    <section id="volunteer" className="scroll-mt-20 bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Get Involved
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
            You can be part of the change.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Change becomes possible when communities come together. Whether you can
            give an hour or an afternoon, your time helps a child move forward.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              'Work directly with children and families',
              'Support education and outreach',
              'Help spread awareness across Bhavnagar',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-14 text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl text-foreground">
                    Thank you for stepping forward.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    We&rsquo;ve received your interest and our team will reach out to
                    you soon. Together, we move closer to a Child Beggar-Free Bhavnagar.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    Submit another response
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={async (e) => {
                    e.preventDefault()
                    setServerError('')
                    const form = e.currentTarget
                    const fd = new FormData(form)
                    const errors = validate(fd)
                    if (Object.keys(errors).length > 0) {
                      setFieldErrors(errors)
                      const firstKey = Object.keys(errors)[0]
                      const el = form.querySelector(`[name="${firstKey}"]`) as HTMLElement | null
                      el?.focus()
                      return
                    }

                    setSubmitting(true)
                    try {
                      const res = await fetch('/api/volunteers', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          name: fd.get('name'),
                          phone: fd.get('phone'),
                          email: fd.get('email'),
                          city: fd.get('city'),
                          interest: fd.get('interest'),
                          availability: fd.get('availability'),
                          message: fd.get('message'),
                        }),
                      })
                      const data = (await res.json()) as { error?: string }
                      if (!res.ok) {
                        setServerError(data.error || 'Could not submit application.')
                        return
                      }
                      form.reset()
                      setFieldErrors({})
                      setSubmitted(true)
                    } catch {
                      setServerError('Network error. Please try again.')
                    } finally {
                      setSubmitting(false)
                    }
                  }}
                  className="space-y-5"
                >
                  <h3 className="font-serif text-xl text-foreground">Become a volunteer</h3>
                  <FormBanner message={serverError} />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="v-name" className={labelClass}>
                        Full name
                      </label>
                      <input
                        id="v-name"
                        name="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        onChange={() => clearError('name')}
                        className={getFieldClass(Boolean(fieldErrors.name))}
                        placeholder="Your name"
                      />
                      <FieldError message={fieldErrors.name} />
                    </div>
                    <div>
                      <label htmlFor="v-phone" className={labelClass}>
                        Phone
                      </label>
                      <input
                        id="v-phone"
                        name="phone"
                        type="tel"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        onChange={() => clearError('phone')}
                        className={getFieldClass(Boolean(fieldErrors.phone))}
                        placeholder="Phone number"
                      />
                      <FieldError message={fieldErrors.phone} />
                    </div>
                    <div>
                      <label htmlFor="v-email" className={labelClass}>
                        Email
                      </label>
                      <input
                        id="v-email"
                        name="email"
                        type="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        onChange={() => clearError('email')}
                        className={getFieldClass(Boolean(fieldErrors.email))}
                        placeholder="you@example.com"
                      />
                      <FieldError message={fieldErrors.email} />
                    </div>
                    <div>
                      <label htmlFor="v-city" className={labelClass}>
                        City
                      </label>
                      <input
                        id="v-city"
                        name="city"
                        className={getFieldClass()}
                        placeholder="Bhavnagar"
                      />
                    </div>
                    <div>
                      <label htmlFor="v-interest" className={labelClass}>
                        Area of interest
                      </label>
                      <select
                        id="v-interest"
                        name="interest"
                        className={getFieldClass()}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Choose an area
                        </option>
                        {volunteerInterests.map((i) => (
                          <option key={i} value={i}>
                            {i}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="v-availability" className={labelClass}>
                        Availability
                      </label>
                      <select
                        id="v-availability"
                        name="availability"
                        className={getFieldClass()}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          When are you free?
                        </option>
                        <option>Weekdays</option>
                        <option>Weekends</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="v-message" className={labelClass}>
                      Message
                    </label>
                    <textarea
                      id="v-message"
                      name="message"
                      rows={3}
                      className={getFieldClass()}
                      placeholder="Tell us a little about yourself"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Submitting...' : 'Submit application'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
