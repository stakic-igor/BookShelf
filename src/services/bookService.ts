import type { OpenLibrarySearchResponse } from '../types/OpenLibrarySearchResponse'
import type { BookServiceResponse } from '../types/BookServiceResponse'

export const bookService = async (
  query: string,
  page: number,
  limit: number,
  signal: AbortSignal,
): Promise<BookServiceResponse> => {
  const queryString = query.trim()
  if (!queryString) {
    return {
      books: [],
      totalResults: 0,
    }
  }
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(queryString)}&page=${page}&limit=${limit}`,
    { signal },
  )

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`)
  }

  const data: OpenLibrarySearchResponse = await response.json()
  return {
    books: data.docs,
    totalResults: data.num_found,
  }
}
