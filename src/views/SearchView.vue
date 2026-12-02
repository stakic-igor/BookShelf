<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBooks } from '../composables/useBooks'

const { books, searchBooks } = useBooks()
const query = ref('')

searchBooks(query.value)
</script>

<template>
  <h1>Welcome to the Search View</h1>

  <form @submit.prevent="searchBooks(query)">
    <input v-model="query" type="text" placeholder="Search for books" />
    <button type="submit">Search</button>
  </form>

  <ul>
    <li v-for="book in books" :key="book.id" class="py-2">{{ book.title }}</li>
  </ul>
</template>
