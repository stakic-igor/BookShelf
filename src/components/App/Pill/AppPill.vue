<script setup lang="ts">
defineEmits<{
  (e: 'click'): void
}>()

defineProps<{
  active?: boolean
}>()
</script>

<template>
  <button 
  type="button"
  @click="$emit('click')"
  :class="['flex flex-row items-center pl-1 pr-4 py-1 min-w-32 border border-rose-100 rounded-full cursor-pointer hover:bg-rose-100', { 'bg-rose-100': active }]">
    <div class="rounded-full bg-rose-100 w-9 h-9 flex items-center justify-center mr-2">
      <slot name="icon" />
    </div>
    <slot />
  </button>
</template>
