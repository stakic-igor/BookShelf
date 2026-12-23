<script setup lang="ts">
import type { BookSearchResult } from '../../types/BookSearchResult'

const props = defineProps<{
  book: BookSearchResult
}>()
</script>

<template>
  <div class="flex h-full flex-col overflow-hidden rounded-lg shadow-sm">
    <div class="aspect-2/3 w-full bg-gray-100">
      <img
        v-if="book.cover_i !== undefined"
        :src="`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`"
        class="h-full w-full object-cover"
        :alt="book.title"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-gray-400">
        No cover
      </div>
    </div>
    <div class="flex-1 border border-cream-500 rounded-b-lg p-2">
      <h2 class="text-lg font-semibold mb-2">{{ book.title }}</h2>
      <div v-if="book.author_name?.length">
        <ul class="flex flex-row">
          <li v-for="author in book.author_name" :key="author">{{ author }},</li>
        </ul>
      </div>
      <div v-if="book.first_publish_year">{{ book.first_publish_year }}</div>
    </div>
  </div>
</template>
