<script setup lang="ts">
import { useFeaturedBooks } from '@/composables/useFeaturedBooks'
import BookCard from '@/components/Card/BookCard.vue'
import BookCardSkeleton from '@/components/Card/BookCardSkeleton.vue'
import { computed } from 'vue'
import FeaturedBookCategories from './FeaturedBookCategories.vue'
import IconArt from '@/components/Icons/IconArt.vue'
import IconFantasy from '@/components/Icons/IconFantasy.vue'
import IconScienceFiction from '@/components/Icons/IconScienceFiction.vue'
import IconTextScroll from '@/components/Icons/IconTextScroll.vue'
import IconPhilosophy from '@/components/Icons/IconPhilosophy.vue'


const featureBooksSubjects = [
  { label: 'Art', value: 'history_of_art__art__design_styles', icon: IconArt },
  { label: 'Fantasy', value: 'fantasy', icon: IconFantasy },
  { label: 'Science Fiction', value: 'science_fiction', icon: IconScienceFiction },
  { label: 'History', value: 'history', icon: IconTextScroll },
  { label: 'Philosophy', value: 'philosophy', icon: IconPhilosophy },
]

const { books, loading, error, selectedSubject } = useFeaturedBooks()
const selectedSubjectLabel = computed(() => {
  const subject = featureBooksSubjects.find((s) => s.value === selectedSubject.value)
  return subject ? subject.label : ''
})

const selectSubject = (subject: string) => {
  selectedSubject.value = subject
}
</script>

<template>
  <section class="container my-6">
    <p class="text-base">
      Featured Books in <span class="font-semibold">{{ selectedSubjectLabel }}</span>
    </p>
    <FeaturedBookCategories
      @select-subject="selectSubject"
      :subjects="featureBooksSubjects"
      :selected-subject="selectedSubject"
    />
    <section class="my-4">
      <div
        v-if="loading"
        class="grid grid-cols-4 gap-4"
      >
        <BookCardSkeleton
          v-for="n in 4"
          :key="n"
        />
      </div>
      <div v-else-if="error">{{ error }}</div>
      <div
        v-else
        class="grid grid-cols-4 gap-4"
      >
        <BookCard
          v-for="book in books"
          :key="book.key"
          :book="book"
        />
      </div>
    </section>
  </section>
</template>
