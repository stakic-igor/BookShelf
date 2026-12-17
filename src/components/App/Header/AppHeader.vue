<script setup lang="ts">
import AppNavigation from '@/components/App/Navigation/AppNavigation.vue'
</script>

<template>
  <header class="py-2 border-b">
    <section class="container mx-auto flex flex-row">
      <RouterLink to="/"> Book Shelf </RouterLink>
      <AppNavigation />
    </section>
  </header>
</template>
