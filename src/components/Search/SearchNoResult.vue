<script setup lang="ts">
import IconSearchCross from '@/components/Icons/IconSearchCross.vue'

defineProps<{
  searchQuery: string
}>()
</script>

<template>
  <section class="flex flex-col justify-center items-center">
    <div class="flex justify-center mb-4 w-30 h-auto">
      <IconSearchCross />
    </div>
    <h3 class="text-lg font-semibold mb-2">No Books found</h3>
    <p class="text-center mb-2">
      We couldn't find any books matching your search:
      <span class="font-semibold">{{ searchQuery }}</span>
    </p>
    <p class="text-center font-semibold">Try a different title, author, or keyword</p>
    <div class="mt-8 border-t border-t-gray-400 pt-8">
      <p class="text-sm">Here are some tips:</p>
      <ul class="list-disc list-inside text-sm">
        <li>Check the spelling of your search terms</li>
        <li>Try using different keywords</li>
        <li>Use more general terms</li>
        <li>Try searching by author or title</li>
      </ul>
    </div>
  </section>
</template>
