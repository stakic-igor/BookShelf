import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { useBooks } from '../composables/useBooks'
import { bookService } from '../services/bookService'
import type { BookSearchResult } from '@/types/BookSearchResult'

const mockBookResponse: BookSearchResult[] = [
  {
    key: '/works/OL81633W',
    title: 'The Shining',
    subtitle: 'The Shining subtitle',
    first_publish_year: 1977,
    author_name: ['Stephen King'],
    cover_i: 12376585,
  },
  {
    key: '/works/OL81631W',
    title: 'Pet Sematary',
    subtitle: 'Pet Sematary subtitle',
    first_publish_year: 1983,
    author_name: ['Stephen King'],
    cover_i: 12376585,
  },
]

vi.mock('../services/bookService', () => ({
  bookService: vi.fn(),
}))

const TestComponent = defineComponent({
  setup() {
    return useBooks()
  },
})

describe('useBooks', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return books after a successful search', async () => {
    // Arrange
    vi.mocked(bookService).mockResolvedValue(mockBookResponse)
    const wrapper = mount(TestComponent)
    // Act
    await wrapper.vm.searchBooks('The Shining')
    // Assert
    expect(bookService).toHaveBeenCalledWith('The Shining', expect.any(AbortSignal))
    expect(wrapper.vm.books).toEqual(mockBookResponse)
    expect(wrapper.vm.error).toBeNull()
    expect(wrapper.vm.loading).toBe(false)
  })

  it('should handle API errors', async () => {
    // Arrange
    vi.mocked(bookService).mockRejectedValue(new Error('API Error'))
    const wrapper = mount(TestComponent)
    // Act
    await wrapper.vm.searchBooks('The Shining')
    // Assert
    expect(wrapper.vm.error).toBe('API Error')
    expect(wrapper.vm.books).toEqual([])
    expect(wrapper.vm.loading).toBe(false)
  })

  it('should set loading while searching', async () => {
    // Arrange
    let resolveRequest: (value: BookSearchResult[]) => void

    const pendingRequest = new Promise<BookSearchResult[]>((resolve) => {
      resolveRequest = resolve
    })
    vi.mocked(bookService).mockReturnValue(pendingRequest)
    const wrapper = mount(TestComponent)
    const searchPromise = wrapper.vm.searchBooks('The Shining')
    // Act
    expect(wrapper.vm.loading).toBe(true)
    resolveRequest!(mockBookResponse)
    await searchPromise
    // Assert
  })
})
