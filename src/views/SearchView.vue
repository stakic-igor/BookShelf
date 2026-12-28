<script setup lang="ts">
import { ref } from 'vue'
import { useBooks } from '@/composables/useBooks'
import BookCard from '@/components/Card/BookCard.vue'
import AppPagination from '@/components/App/Pagination/AppPagination.vue'
import SearchNoResult from '@/components/Search/SearchNoResult.vue'
import BookCardSkeleton from '@/components/Card/BookCardSkeleton.vue'
import IconSearch from '@/components/Icons/IconSearch.vue'

const { books, loading, error, searchBooks, currentPage, totalPages } = useBooks()
const searchQuery = ref('')
const hasSearched = ref<boolean>(false)

const handleSearch = (searchQuery: string) => {
  const searchedTerm = searchQuery.trim()
  if (!searchedTerm) {
    return
  }
  searchBooks(searchedTerm)
  hasSearched.value = true
}
</script>

<template>
  <section class="container">
    <h1 class="text-3xl font-bold my-6 text-center">Find your next book</h1>
    <form
      @submit.prevent="handleSearch(searchQuery)"
      class="flex flex-row"
    >
      <div class="flex flex-col">
        <label
          for="searchQuery"
          class="text-sm"
          >Search millions of titles by title, author or keyword</label
        >
        <div class="flex flex-row mt-1">
          <input
            v-model="searchQuery"
            id="searchQuery"
            type="text"
            class="border border-leaf-500 rounded-tl-md rounded-bl-md text-base py-2 px-2 w-80"
            placeholder="Title, author or keyword..."
            aria-label="Search books"
          />
          <button
            type="submit"
            class="flex flex-row flex-nowrap items-center bg-leaf-500 px-4 text-clay-900 cursor-pointer rounded-tr-md rounded-br-md hover:bg-leaf-600 hover:text-clay-800"
          >
            <IconSearch /><span class="ml-2">Search</span>
          </button>
        </div>
      </div>
    </form>

    <div
      v-if="!hasSearched"
      class="mt-2"
    >
      <p class="text-gray-500 text-sm">
        Start typing to explore the catalog. Try
        <span class="font-semibold">"Dune", "Tolkien",</span> or
        <span class="font-semibold">"stoicism"</span>.
      </p>
    </div>
    <div
      v-else-if="loading"
      class="grid grid-cols-4 gap-4"
    >
      <BookCardSkeleton
        v-for="n in 4"
        :key="n"
      />
    </div>
    <div v-else-if="error">Something went wrong: {{ error }}</div>
    <SearchNoResult
      v-else-if="books.length === 0"
      :searchQuery="searchQuery"
    />
    <div
      v-else
      class="grid grid-cols-4 gap-4"
    >
      <BookCard
        v-for="book in books"
        :key="book.key"
        :book="book"
      />
    </div>
    <AppPagination
      v-if="totalPages"
      :totalPages="totalPages"
      :currentPage="currentPage"
      @change="currentPage = $event"
    />
  </section>
</template>
