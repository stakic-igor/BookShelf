<script setup lang="ts">
import { ref } from 'vue'
import { useBooks } from '@/composables/useBooks'
import BookCard from '@/components/Card/BookCard.vue'
import AppPagination from '@/components/App/Pagination/AppPagination.vue'
import SearchNoResult from '@/components/Search/SearchNoResult.vue'
import BookCardSkeleton from '@/components/Card/BookCardSkeleton.vue'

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
    <h1>Find your next book</h1>
    <p>Search millions of titles by title, author or keyword</p>
    <form @submit.prevent="handleSearch(searchQuery)">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Title, author or keyword..."
        aria-label="Search books"
      />
      <button type="submit">Search</button>
    </form>

    <div v-if="!hasSearched">
      Start typing to explore the catalog. Try "Dune", "Tolkien", or "stoicism".
    </div>
    <div v-else-if="loading" class="grid grid-cols-4 gap-4">
      <BookCardSkeleton v-for="n in 4" :key="n" />
    </div>
    <div v-else-if="error">Something went wrong: {{ error }}</div>
    <SearchNoResult v-else-if="books.length === 0" :searchQuery="searchQuery" />
    <div v-else class="grid grid-cols-4 gap-4">
      <BookCard v-for="book in books" :key="book.key" :book="book" />
    </div>
    <AppPagination
      :totalPages="totalPages"
      :currentPage="currentPage"
      @change="currentPage = $event"
    />
  </section>
</template>
