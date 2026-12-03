// Helpers that connect content collections through their tags, so a new
// course, solution, case study or article appears on every relevant page
// without touching page code.
import { services, consultingService } from '../data/services.js'
import { industries } from '../data/industries.js'

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug)
// Any offer a page can recommend, including consulting (which has its own page).
export const offerBySlug = (slug) => [...services, consultingService].find((s) => s.slug === slug)
export const serviceHref = (s) => s.href || `/services/${s.slug}`
export const industryBySlug = (slug) => industries.find((i) => i.slug === slug)

// Items whose `services` or `industries` tag lists include the given slug.
export function relatedTo(items, { service, industry } = {}) {
  return items.filter(
    (item) =>
      (service && item.services?.includes(service)) || (industry && item.industries?.includes(industry)),
  )
}

export const published = (items) => items.filter((i) => !i.draft)
