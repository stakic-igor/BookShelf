import { ref, onUnmounted, computed, watch } from 'vue'
import type { BookSearchResult } from '../types/BookSearchResult'
import { bookService } from '../services/bookService'

export const useBooks = () => {
  const books = ref<BookSearchResult[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  let controller: AbortController | null = null
  const currentQuery = ref('')
  let isNewSearch = false

  const totalResults = ref(0)
  const currentPage = ref(1)
  const itemsPerPage = ref(20)

  onUnmounted(() => {
    if (controller) {
      controller.abort()
      controller = null
    }
  })

  const totalPages = computed(() => Math.ceil(totalResults.value / itemsPerPage.value))

  const fetchBooks = async (page: number) => {
    // Abort any ongoing request before starting a new one
    if (controller) {
      controller.abort()
    }

    // Create a new AbortController for the current request
    controller = new AbortController()
    const currentController = controller

    books.value = []
    loading.value = true
    error.value = null
    totalResults.value = 0

    try {
      const result = await bookService(
        currentQuery.value,
        page,
        itemsPerPage.value,
        currentController.signal,
      )
      if (controller === currentController) {
        books.value = result.books
        totalResults.value = result.totalResults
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

  const searchBooks = (query: string) => {
    currentQuery.value = query

    if (currentPage.value !== 1) {
      isNewSearch = true
      currentPage.value = 1
    }

    fetchBooks(1)
  }

  watch(currentPage, (newPage) => {
    if (isNewSearch) {
      isNewSearch = false
      return
    }

    fetchBooks(newPage)
  })

  return {
    books,
    loading,
    error,
    currentPage,
    itemsPerPage,
    totalResults,
    totalPages,
    searchBooks,
  }
}
