// src/content/scrapeJob.ts
import { extractJobPostingSchema } from './scrapers/jsonld'
import { extractLinkedInJob } from './scrapers/linkedin'
import { extractIndeedJob } from './scrapers/indeed'
import { extractWWRJob } from './scrapers/weworkremotely'
import { extractWellfoundJob } from './scrapers/wellfound'
import { extractGenericJob } from './scrapers/generic'

export function scrapeJob() {
  // Tier 1: schema.org — sabse reliable
  const schemaResult = extractJobPostingSchema()
  if (schemaResult) return { ...schemaResult, method: 'schema' as const }

  // Tier 2: site-specific
  const host = window.location.hostname
  if (host.includes('linkedin.com')) {
    const result = extractLinkedInJob()
    if (result) return { ...result, method: 'css' as const }
  }
  if (host.includes('indeed.com')) {
    const result = extractIndeedJob()
    if (result) return { ...result, method: 'css' as const }
  }
  if (host.includes('weworkremotely.com')) {
    const result = extractWWRJob()
    if (result) return { ...result, method: 'css' as const }
  }
  if (host.includes('wellfound.com')) {
    const result = extractWellfoundJob()
    if (result) return { ...result, method: 'css' as const }
  }

  // Tier 3: generic fallback
  const generic = extractGenericJob()
  if (generic) return { ...generic, method: 'generic' as const }

  return null
}