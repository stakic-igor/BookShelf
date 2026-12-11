import type { BookSearchResult } from './BookSearchResult'

export interface OpenLibrarySearchResponse {
  docs: BookSearchResult[]
  num_found: number
}
