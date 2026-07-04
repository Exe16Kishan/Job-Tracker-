export function extractJobPostingSchema(): {
  title: string
  company: string
  jdText: string
  location?: string
} | null {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]')

  for (const script of scripts) {
    try {
      const data = JSON.parse(script.textContent || '{}')
      const items = Array.isArray(data) ? data : [data]

      for (const item of items) {
        if (item['@type'] === 'JobPosting') {
          return {
            title: item.title,
            company: item.hiringOrganization?.name ?? 'Unknown',
            jdText: stripHtml(item.description ?? '').slice(0, 5000),
            location: item.jobLocation?.address?.addressLocality
          }
        }
      }
    } catch {
      continue // malformed JSON, agla script try karo
    }
  }
  return null
}

function stripHtml(html: string) {
  const div = document.createElement('div')
  div.innerHTML = html
  return div.textContent || ''
}