const WIKI_API = 'https://en.wikipedia.org/api/rest_v1/page/summary'

/**
 * Get Wikipedia summary for a destination or landmark
 * @param {string} title - Wikipedia article title (e.g., "Goa", "Taj Mahal")
 * @returns {Promise<Object>} { title, description, extract, thumbnail }
 */
export async function getWikiSummary(title) {
  try {
    const encodedTitle = encodeURIComponent(title.replace(/ /g, '_'))
    const response = await fetch(`${WIKI_API}/${encodedTitle}`)

    if (!response.ok) throw new Error('Wikipedia article not found')

    const data = await response.json()
    return {
      title: data.title,
      description: data.description || '',
      extract: data.extract || '',
      extractShort: data.extract
        ? data.extract.substring(0, 200) + '...'
        : '',
      thumbnail: data.thumbnail?.source || null,
      pageUrl: data.content_urls?.desktop?.page || ''
    }
  } catch (error) {
    console.warn(`Wikipedia fetch failed for "${title}":`, error)
    return {
      title,
      description: '',
      extract: 'Description not available.',
      extractShort: 'Description not available.',
      thumbnail: null,
      pageUrl: ''
    }
  }
}

/**
 * Get summaries for multiple places at once
 * @param {string[]} titles
 * @returns {Promise<Object>} Map of title → summary
 */
export async function getMultipleWikiSummaries(titles) {
  const results = {}
  const promises = titles.map(async (title) => {
    results[title] = await getWikiSummary(title)
  })
  await Promise.allSettled(promises)
  return results
}
