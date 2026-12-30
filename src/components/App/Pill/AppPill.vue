<script setup lang="ts">
import IconSearch from '@/components/Icons/IconSearch.vue'
import IconFantasy from '@/components/Icons/IconFantasy.vue'
</script>

<template>
  <div class="flex flex-row px-1 py-1 border border-gray-200 rounded-full cursor-pointer">
    <div class="rounded-full bg-rose-300 w-9 h-9 flex items-center justify-center">
      <IconFantasy />
    </div>
    <slot></slot>
  </div>
</template>
