import { ref } from 'vue'
import type { BookSearchResult } from '../types/BookSearchResult'
import { bookService } from '../services/bookService'

const books = ref<BookSearchResult[]>([])
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

export const useBooks = () => {
  let controller: AbortController | null = null

  const searchBooks = async (query: string) => {
    if (controller) {
      controller.abort()
    }
    controller = new AbortController()
    const currentController = controller

    books.value = []
    loading.value = true
    error.value = null
    try {
      const result = await bookService(query, controller.signal)
      if (controller === currentController) {
        books.value = result
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        // Request was aborted, do nothing
      } else {
        error.value = err instanceof Error ? err.message : String(err)
      }
    } finally {
      if (controller === currentController) {
        loading.value = false
      }
    }
  }

  return {
    books,
    loading,
    error,
    searchBooks,
  }
}
