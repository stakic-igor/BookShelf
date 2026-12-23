<script setup lang="ts">
import { ref } from 'vue'

const featureBooksSubjects = [
  { label: 'Fiction', value: 'fiction' },
  { label: 'Fantasy', value: 'fantasy' },
  { label: 'Science Fiction', value: 'science_fiction' },
  { label: 'History', value: 'history' },
  { label: 'Philosophy', value: 'philosophy' },
]
const selectedSubject = ref(featureBooksSubjects[0])

const selectSubject = (subject: string) => {
  selectedSubject.value = featureBooksSubjects.find((s) => s.value === subject)
}
</script>

<template>
  <section class="container">
    <h1 class="font-bold">Featured Books {{ selectedSubject?.value }}</h1>
    <ul class="flex flex-row">
      <li
        v-for="subject in featureBooksSubjects"
        :key="subject.value"
        @click="selectSubject(subject.value)"
      >
        {{ subject.label }}
      </li>
    </ul>
  </section>
</template>
