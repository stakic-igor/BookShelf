import type { RouteRecordRaw } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import SearchView from '../views/SearchView.vue'
import LibraryView from '../views/LibraryView.vue'
import AboutView from '../views/AboutView.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      label: 'Home',
      showInNav: true,
    },
  },
  {
    path: '/library',
    name: 'library',
    component: LibraryView,
    meta: {
      label: 'Library',
      showInNav: true,
    },
  },
  {
    path: '/search',
    name: 'search',
    component: SearchView,
    meta: {
      label: 'Search',
      showInNav: true,
    },
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: {
      label: 'About',
      showInNav: true,
    },
  },
]
