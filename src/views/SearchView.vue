<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { bookService } from '../services/bookService'

onMounted(async () => {
  const books = await bookService('php')
  console.log(books)
})
</script>

<template>
  <h1>Welcome to the Search View</h1>
</template>
