export function extractIndeedJob() {
  const title = document.querySelector('h1.jobsearch-JobInfoHeader-title, [data-testid="jobsearch-JobInfoHeader-title"]')?.textContent?.trim()
  const company = document.querySelector('[data-testid="inlineHeader-companyName"], [data-company-name="true"]')?.textContent?.trim()
  const jdText = document.querySelector('#jobDescriptionText')?.textContent?.trim()

  if (!title || !company) return null
  return { title, company, jdText: jdText?.slice(0, 5000) ?? '' }
}