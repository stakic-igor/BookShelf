import type { Component } from 'vue'
import IconArt from '@/components/Icons/IconArt.vue'
import IconFantasy from '@/components/Icons/IconFantasy.vue'
import IconScienceFiction from '@/components/Icons/IconScienceFiction.vue'
import IconTextScroll from '@/components/Icons/IconTextScroll.vue'
import IconPhilosophy from '@/components/Icons/IconPhilosophy.vue'

interface FeaturedBookSubject {
  label: string
  value: string
  icon: Component
}
export const featureBooksSubjects: FeaturedBookSubject[] = [
  { label: 'Science Fiction', value: 'science_fiction', icon: IconScienceFiction },
  { label: 'Art', value: 'history_of_art__art__design_styles', icon: IconArt },
  { label: 'Fantasy', value: 'fantasy', icon: IconFantasy },
  { label: 'History', value: 'history', icon: IconTextScroll },
  { label: 'Philosophy', value: 'philosophy', icon: IconPhilosophy },
]
