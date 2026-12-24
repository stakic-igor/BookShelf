import type { FeaturedBookResponse } from '../types/FeaturedBookResponse'
import type { BookSearchResult } from '@/types/BookSearchResult'

export const fetchFeaturedBooks = async (subject: string): Promise<BookSearchResult[]> => {
  const response = await fetch(
    `https://openlibrary.org/subjects/${subject}.json?details=true&limit=4`,
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch featured books. Status: ${response.status}`)
  }
  const data: FeaturedBookResponse = await response.json()

  const books: BookSearchResult[] = data.works.map((work) => ({
    key: work.key,
    title: work.title,
    first_publish_year: work.first_publish_year,
    author_name: work.authors?.map((author) => author.name) || [],
    cover_i: work.cover_id,
  }))

  return books
}
