<script setup lang="ts">
defineProps<{
  subjects: { label: string; value: string }[]
}>()

defineEmits<{
  (e: 'selectSubject', value: string): void
}>()
</script>

<template>
  <div class="flex flex-row">
    <div
      v-for="subject in subjects"
      :key="subject.value"
      class="mr-2"
    >
      <button
        @click="$emit('selectSubject', subject.value)"
        class="cursor-pointer"
      >
        {{ subject.label }}
      </button>
    </div>
  </div>
</template>
