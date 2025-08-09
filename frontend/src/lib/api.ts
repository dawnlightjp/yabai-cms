import {client} from './sanity'

export async function getGlobal(siteId: string, locale: string) {
  const query = `*[_type == "global" && site->siteId.current == $siteId && __i18n_lang == $locale][0]`
  const params = {siteId, locale}
  return client.fetch(query, params)
}

export async function getArticles(siteId: string, locale: string, category: string | null = null, sort: string | null = null) {
  let query = `*[_type == "article" && site->siteId.current == $siteId && __i18n_lang == $locale`
  const params: any = {siteId, locale}

  if (category) {
    query += ` && $category in categories[]->slug.current`
    params.category = category
  }

  query += `] | order(${sort || 'publishedAt desc'})`

  return client.fetch(query, params)
}

export async function getArticleBySlug(siteId: string, locale: string, slug: string) {
  const query = `*[_type == "article" && site->siteId.current == $siteId && __i18n_lang == $locale && slug.current == $slug][0]{
    ...,
    "audioUrl": audioFile.asset->url,
    "audioDuration": audioFile.duration,
    "audioTitle": audioFile.title
  }`
  const params = {siteId, locale, slug}
  return client.fetch(query, params)
}

export async function getHotArticles(siteId: string, locale: string, sort: string, limit: number, startDate: string | null = null) {
  let query = `*[_type == "article" && site->siteId.current == $siteId && __i18n_lang == $locale`
  const params: any = {siteId, locale}

  if (startDate) {
    query += ` && publishedAt >= $startDate`
    params.startDate = startDate
  }

  query += `] | order(${sort} desc) [0...$limit]`
  params.limit = limit

  return client.fetch(query, params)
}

export async function getCategories() {
  const query = `*[_type == "category"]`
  return client.fetch(query)
}