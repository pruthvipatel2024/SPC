import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://shreepadmacharitabletrust.org'
  const now = new Date()

  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/our-work', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/impact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/stories', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/gallery', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/news', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/volunteer', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/donate', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
  ]

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
