<script setup lang="ts">
import { navigationLinks } from '@/config/NavigationLinks'
</script>

<template>
  <RouterLink v-for="link in navigationLinks" :key="link.path" :to="link.path">
    {{ link.name }}
  </RouterLink>
</template>
