<script setup lang="ts">
import { routes } from '@/router/routes'

const date = new Date().getFullYear()

const navRoutes = routes.filter((route) => route.meta?.showInNav)
</script>

<template>
  <footer class="p-4 bg-brick-600 text-white">
    <section class="container flex flex-col md:flex-row gap-4 justify-between">
      <div class="flex flex-col gap-2 order-last md:order-first">
        <RouterLink
          to="/"
          class="flex flex-row items-center"
        >
          <img
            src="@/assets/images/logo.svg"
            alt="Book Shelf logo"
            class="inline-block mr-2 w-10"
          />
          <span class="text-lg">Book Shelf</span>
        </RouterLink>
        <div class="text-xs font-light">&copy; {{ date }} BookShelf. All rights reserved.</div>
      </div>
      <div class="flex flex-col gap-2">
        <ul class="flex flex-col gap-1">
          <li
            v-for="route in navRoutes"
            :key="route.path"
          >
            <RouterLink
              :to="route.path"
              class="hover:underline text-sm"
              >{{ route.meta?.label }}</RouterLink
            >
          </li>
        </ul>
      </div>
      <div>
        <RouterLink
          to="/"
          class="text-lg font-bold"
          >Book Shelf</RouterLink
        >
        <p class="text-sm font-light">Discover and explore new worlds, one book at a time</p>
        <RouterLink
          to="/search"
          class="block w-full md:w-auto px-2 py-1 mt-4 text-center border text-brick-500
            border-cream-500 rounded-md bg-cream-500 hover:bg-transparent hover:text-cream-500"
          >Discover</RouterLink
        >
      </div>
    </section>
  </footer>
</template>
