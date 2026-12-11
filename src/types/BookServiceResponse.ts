import type { BookSearchResult } from './BookSearchResult'

export interface BookServiceResponse {
  books: BookSearchResult[]
  totalResults: number
}
