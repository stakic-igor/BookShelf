import { ref } from 'vue'
import type { BookSearchResult } from '../types/BookSearchResult'
import { bookService } from '../services/bookService'

const books = ref<BookSearchResult[]>([])
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

export const useBooks = () => {
  const searchBooks = async (query: string) => {
    loading.value = true
    error.value = null
    try {
      const result = await bookService(query)
      books.value = result
    } catch (err) {
      error.value = (err as Error).message
    } finally {
      loading.value = false
    }
  }

  return {
    books,
    loading,
    error,
    searchBooks,
  }
}
