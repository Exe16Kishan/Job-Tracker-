export function extractLinkedInJob() {
  const title = document.querySelector('h1.job-details-jobs-unified-top-card__job-title, h1[class*="job-title"]')?.textContent?.trim()
  const company = document.querySelector('[class*="company-name"] a, [class*="company-name"]')?.textContent?.trim()
  const jdText = document.querySelector('[class*="jobs-description"]')?.textContent?.trim()

  if (!title || !company) return null
  return { title, company, jdText: jdText?.slice(0, 5000) ?? '' }
}