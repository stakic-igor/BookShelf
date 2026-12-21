<script setup lang="ts">
import AppNavigation from '@/components/App/Navigation/AppNavigation.vue'
</script>

<template>
  <header class="py-6">
    <section class="container flex flex-row justify-between">
      <RouterLink to="/"> Book Shelf </RouterLink>
      <AppNavigation />
    </section>
  </header>
</template>
