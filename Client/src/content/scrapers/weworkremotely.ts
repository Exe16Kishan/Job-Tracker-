export function extractWWRJob() {
  const title = document.querySelector('h1')?.textContent?.trim()
  const company = document.querySelector('.company-card h2, [class*="company"] h2')?.textContent?.trim()
  const jdText = document.querySelector('.listing-container, #job-listing-show-container')?.textContent?.trim()

  if (!title) return null
  return { title, company: company ?? 'Unknown', jdText: jdText?.slice(0, 5000) ?? '' }
}