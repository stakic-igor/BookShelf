<script setup lang="ts">
import type { BookSearchResult } from '../../types/BookSearchResult'

const props = defineProps<{
  book: BookSearchResult
}>()
</script>

<template>
  <div>
    <h2>{{ book.title }}</h2>
    <div v-if="book.author_name?.length">
      <ul>
        <li v-for="author in book.author_name" :key="author">{{ author }}</li>
      </ul>
    </div>
    <div v-if="book.first_publish_year">{{ book.first_publish_year }}</div>
    <hr />
  </div>
</template>
