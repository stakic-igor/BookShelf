<script setup lang="ts">
import AppHeader from '@/components/App/Header/AppHeader.vue'
import AppFooter from '@/components/App/Footer/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>
