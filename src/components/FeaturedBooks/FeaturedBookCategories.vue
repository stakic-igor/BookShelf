<script setup lang="ts">
import AppPill from '@/components/App/Pill/AppPill.vue'
defineProps<{
  subjects: { label: string; value: string }[]
  selectedSubject: string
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
      <AppPill>
        <button
          @click="$emit('selectSubject', subject.value)"
          class="cursor-pointer"
          :class="{ 'text-amber-300': subject.value === selectedSubject }"
        >
          {{ subject.label }}
        </button>
      </AppPill>
    </div>
  </div>
</template>
