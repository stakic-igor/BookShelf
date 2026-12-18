<script setup lang="ts">
import AppNavigation from '@/components/App/Navigation/AppNavigation.vue'
</script>

<template>
  <header class="py-2 border-b">
    <section class="container flex flex-row justify-between">
      <RouterLink to="/"> Book Shelf </RouterLink>
      <AppNavigation />
    </section>
  </header>
</template>
