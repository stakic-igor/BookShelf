<script setup lang="ts"></script>

<template>
  <div class="w-full relative">
    <img
      class="object-cover w-full h-[80vh]"
      src="@/assets/images/hero-books.jpg"
      alt="Books"
    />
    <RouterLink
      to="/search"
      class="absolute bottom-4 left-4 px-4 py-2 bg-blue-500 text-white rounded"
    >
      Your New Adventure
    </RouterLink>
  </div>
</template>
