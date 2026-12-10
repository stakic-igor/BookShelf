import type { BookSearchResult } from '../types/BookSearchResult'
import type { OpenLibrarySearchResponse } from '../types/OpenLibrarySearchResponse'

export const bookService = async (
  query: string,
  page: number,
  limit: number,
  signal: AbortSignal,
): Promise<BookSearchResult[]> => {
  const queryString = query.trim()
  if (!queryString) {
    return []
  }
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(queryString)}&page=${page}&limit=${limit}`,
    { signal },
  )

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`)
  }

  const data: OpenLibrarySearchResponse = await response.json()
  return data.docs
}
