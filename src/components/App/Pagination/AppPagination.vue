<script setup lang="ts">
import IconLeft from '@/components/Icons/IconLeft.vue'
import IconRight from '@/components/Icons/IconRight.vue'
const props = defineProps<{
  totalPages: number
  currentPage: number
}>()

const emit = defineEmits<{
  change: [page: number]
}>()

const goToPreviousPage = () => {
  if (props.currentPage > 1) emit('change', props.currentPage - 1)
}

const goToNextPage = () => {
  if (props.currentPage < props.totalPages) emit('change', props.currentPage + 1)
}
</script>

<template>
  <div class="flex flex-col">
    <div class="flex flex-row">
      <button
        class="p-2 bg-amber-800 disabled:opacity-50 "
        :disabled="currentPage <= 1"
        @click="goToPreviousPage"
      >
        <IconLeft class="size-4" />
      </button>
      <div>Current page: {{ currentPage }}</div>
      <button
        class="p-2 bg-amber-800 disabled:opacity-50"
        :disabled="currentPage >= totalPages"
        @click="goToNextPage"
      >
        <IconRight class="size-4" />
      </button>
    </div>
    <div v-if="totalPages">Total pages: {{ totalPages }}</div>
  </div>
</template>
