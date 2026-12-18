<script setup lang="ts">
import IconSearchCross from '@/components/Icons/IconSearchCross.vue';

defineProps <{
    searchQuery: string
}>()
</script>

<template>
  <section class="flex flex-col justify-center items-center">
    <div class="flex justify-center mb-4 w-20 h-auto">
        <IconSearchCross />
    </div>
    <h3 class="text-lg font-semibold mb-2">No Books found</h3>
    <p class="text-center mb-2">We couldn't find any books matching your search: <span class="font-semibold">{{ searchQuery }}</span></p>
    <p class="text-center font-semibold">Try a different title, author, or keyword</p>
</section>

</template>