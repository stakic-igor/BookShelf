<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { FeaturedBook } from '../../types/FeaturedBook'
import { fetchFeaturedBooks } from '../../services/feturedBookService'
const featureBooksSubjects = [
  { label: 'Art', value: 'history_of_art__art__design_styles' },
  { label: 'Fantasy', value: 'fantasy' },
  { label: 'Science Fiction', value: 'science_fiction' },
  { label: 'History', value: 'history' },
  { label: 'Philosophy', value: 'philosophy' },
]
const selectedSubject = ref(featureBooksSubjects[0]?.value)
const featuredBooks = ref<FeaturedBook[]>([])
onMounted(async () => {
  featuredBooks.value = await fetchFeaturedBooks('magic')
})

const selectSubject = async (subject: string) => {
  selectedSubject.value = subject
  featuredBooks.value = await fetchFeaturedBooks(subject)
}
</script>

<template>
  <section class="container my-6">
    {{ featuredBooks }}
    <h1 class="font-bold">Featured Books {{ selectedSubject }}</h1>
    <ul class="flex flex-row">
      <li v-for="subject in featureBooksSubjects" :key="subject.value">
        <button @click="selectSubject(subject.value)">{{ subject.label }}</button>
      </li>
    </ul>
  </section>
</template>
