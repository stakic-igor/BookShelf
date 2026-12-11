<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  totalPages: number
  currentPage: number
}>()
</script>

<template>
  <div class="flex flex-col">
    <div class="flex flex-row">
      <button class="p-2 bg-amber-800 text-amber-50"><</button>
      <div>Current page: {{ currentPage }}</div>
      <button class="p-2 bg-amber-800 text-amber-50">></button>
    </div>
    <div v-if="totalPages">Total pages: {{ totalPages }}</div>
  </div>
</template>
