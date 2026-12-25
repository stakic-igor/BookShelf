<script setup lang="ts"></script>

<template>
  <div class="py-4 bg-clay-900 flex flex-col items-center">
    <p class="font-light text-white text-2xl">Looking for new adventure?</p>
    <p class="font-light text-white text-sm">
      Discover and explore new worlds, one book at a time.
    </p>
    <RouterLink
      to="/search"
      class="inline-block mt-6 px-4 py-2 bg-leaf-500 text-clay-900 rounded hover:bg-leaf-600 hover:text-clay-800"
    >
      Discover Books
    </RouterLink>
  </div>
</template>
