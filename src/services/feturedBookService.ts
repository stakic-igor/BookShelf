import type { FeaturedBookResponse } from '../types/FeaturedBookResponse'
import type { FeaturedBook } from '../types/FeaturedBook'

export const fetchFeaturedBooks = async (subject: string): Promise<FeaturedBook[]> => {
  const response = await fetch(
    `https://openlibrary.org/subjects/${subject}.json?details=true&limit=4`,
  )

  if (!response.ok) {
    throw new Error(`Failed to fetch featured books. Status: ${response.status}`)
  }
  const data: FeaturedBookResponse = await response.json()

  return data.works
}
