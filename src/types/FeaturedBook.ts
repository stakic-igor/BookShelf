import type { FeaturedBookAuthor } from './FeaturedBookAuthor'
export interface FeaturedBook {
  key: string
  title: string
  edition_count?: number
  cover_id?: number
  authors?: FeaturedBookAuthor[]
  first_publish_year?: number
}
