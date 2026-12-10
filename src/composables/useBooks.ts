import { ref, onUnmounted } from 'vue'
import type { BookSearchResult } from '../types/BookSearchResult'
import { bookService } from '../services/bookService'

export const useBooks = () => {
  const books = ref<BookSearchResult[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  let controller: AbortController | null = null

  const currentPage = ref(1)
  const itemsPerPage = ref(20)

  onUnmounted(() => {
    if (controller) {
      controller.abort()
      controller = null
    }
  })

  const searchBooks = async (query: string) => {
    if (controller) {
      controller.abort()
    }
    controller = new AbortController()
    const currentController = controller

    books.value = []
    loading.value = true
    error.value = null
    currentPage.value = 1
    try {
      const result = await bookService(
        query,
        currentPage.value,
        itemsPerPage.value,
        currentController.signal,
      )
      if (controller === currentController) {
        books.value = result
      }
    } catch (err) {
      if (controller !== currentController) return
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
    currentPage,
    itemsPerPage,
    searchBooks,
  }
}
