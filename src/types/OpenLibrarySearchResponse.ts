import type { BookSearchResult } from '@/types/BookSearchResult'

export interface OpenLibrarySearchResponse {
  docs: BookSearchResult[]
  num_found: number
}
