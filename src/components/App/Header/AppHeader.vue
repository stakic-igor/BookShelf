<script setup lang="ts">
import AppNavigation from '@/components/App/Navigation/AppNavigation.vue'
</script>

<template>
  <header class="py-6">
    <section class="container flex flex-row justify-between">
      <RouterLink to="/" class="flex flex-row items-center">
        <img src="@/assets/images/Open_Book_logo.png" alt="Book Shelf logo"
        class="inline-block mr-2 w-10" />
        Book Shelf </RouterLink>
      <AppNavigation />
    </section>
  </header>
</template>
