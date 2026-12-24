import { ref, watch } from 'vue'
import type { BookSearchResult } from '@/types/BookSearchResult'
import { featuredBookService } from '@/services/featuredBookService'

export const useFeaturedBooks = () => {
  const books = ref<BookSearchResult[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const selectedSubject = ref('history_of_art__art__design_styles')

  const fetchFeaturedBooks = async () => {
    loading.value = true
    error.value = null

    try {
      books.value = await featuredBookService(selectedSubject.value)
    } catch (err) {
      error.value = err instanceof Error ? err.message : String(err)
    } finally {
      loading.value = false
    }
  }

  watch(selectedSubject, fetchFeaturedBooks, { immediate: true })

  return {
    books,
    loading,
    error,
    selectedSubject,
  }
}
