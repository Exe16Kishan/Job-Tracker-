export function extractGenericJob() {
  // heuristic 1: page ka pehla h1 usually job title hota hai
  const title = document.querySelector('h1')?.textContent?.trim() 
    ?? document.title.split('|')[0].split('-')[0].trim()

  // heuristic 2: meta og:site_name se company nikaalne ki koshish
  const ogSiteName = document.querySelector('meta[property="og:site_name"]')?.getAttribute('content')

  // heuristic 3: sabse bada text block dhundo (likely JD)
  const paragraphs = Array.from(document.querySelectorAll('p, div'))
    .filter(el => (el.textContent?.length ?? 0) > 200)
    .sort((a, b) => (b.textContent?.length ?? 0) - (a.textContent?.length ?? 0))

  const jdText = paragraphs[0]?.textContent?.trim().slice(0, 5000) ?? ''

  if (!title) return null
  return { title, company: ogSiteName ?? 'Unknown', jdText }
}