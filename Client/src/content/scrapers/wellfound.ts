export function extractWellfoundJob() {
  const h1 = document.querySelector('h1')
  const title = h1?.textContent?.trim()

  const companyLink = document.querySelector('a[href*="/company/"]')
  const company = companyLink?.textContent?.trim()

  const allText = Array.from(document.querySelectorAll('div'))
    .filter(el => (el.textContent?.length ?? 0) > 300 && el.children.length < 5)
  const jdText = allText[0]?.textContent?.trim().slice(0, 5000)

  if (!title) return null
  return { title, company: company ?? 'Unknown', jdText: jdText ?? '' }
}


