<script setup lang="ts">
import AppHeader from './components/App/Navigation/AppNavigation.vue'
import AppFooter from './components/App/Footer/AppFooter.vue'
</script>

<template>
  <h1>Book Shelf</h1>

  <AppHeader />
  <router-view />
  <AppFooter />
</template>
