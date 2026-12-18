<script setup lang="ts">
import type { BookSearchResult } from '../../types/BookSearchResult'

const props = defineProps<{
  book: BookSearchResult
}>()
</script>

<template>
  <div class="border">
    <div v-if="book.cover_i !== undefined">
      <img
        :src="`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`"
        class="w-full h-auto"
        :alt="book.title"
      />
    </div>
    <h2 class="text-lg font-semibold mb-2">{{ book.title }}</h2>
    <div v-if="book.author_name?.length">
      <ul>
        <li v-for="author in book.author_name" :key="author">{{ author }}</li>
      </ul>
    </div>
    <div v-if="book.first_publish_year">{{ book.first_publish_year }}</div>
  </div>
</template>
