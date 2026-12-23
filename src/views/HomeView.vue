<script setup lang="ts">
import HeroSection from '@/components/Hero/HeroSection.vue'
import FeaturedBooks from '@/components/FeaturedBooks/FeaturedBooks.vue'
</script>

<template>
  <HeroSection />
  <section class="container">
    <h1 class="text-3xl font-bold my-6 text-center">Welcome to Book Shelf</h1>
    <p class="text-center">Discover and explore new worlds one book at a time</p>
  </section>
  <FeaturedBooks />
</template>
