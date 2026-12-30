<script setup lang="ts">
import type { Component } from 'vue'
import AppPill from '@/components/App/Pill/AppPill.vue'
defineProps<{
  subjects: { label: string; value: string; icon: Component }[]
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
      <AppPill 
        @click="$emit('selectSubject', subject.value)" 
        :active="subject.value === selectedSubject">
        <template #icon>
          <component :is="subject.icon" />
        </template>

        {{ subject.label }}
      </AppPill>
    </div>
  </div>
</template>
