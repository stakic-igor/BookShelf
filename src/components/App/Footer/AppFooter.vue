<script setup lang="ts">
const date = new Date().getFullYear()
</script>

<template>
  <footer class="p-2 bg-amber-800 text-amber-50">
    <section class="container mx-auto"></section>
    <section class="container mx-auto">
      <div class="text-center text-xs">&copy; {{ date }} | BookShelf</div>
    </section>
  </footer>
</template>
