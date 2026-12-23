import type { FeaturedBook } from './FeaturedBook'

export interface FeaturedBookResponse {
  key: string
  name: string
  subject_type: string
  work_count: number
  works: FeaturedBook[]
}
