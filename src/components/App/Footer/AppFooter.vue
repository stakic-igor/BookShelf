<script setup lang="ts">
import { routes } from '@/router/routes'

const date = new Date().getFullYear()

const navRoutes = routes.filter((route) => route.meta?.showInNav)
</script>

<template>
  <footer class="p-4 bg-brick-600 text-white">
    <section class="container flex flex-row justify-between">
      <div class="flex flex-col gap-2">
        <RouterLink to="/" class="flex flex-row items-center">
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
          <li v-for="route in navRoutes" :key="route.path">
            <RouterLink :to="route.path" class="hover:underline text-sm">{{
              route.meta?.label
            }}</RouterLink>
          </li>
        </ul>
      </div>
      <div>
        <RouterLink to="/" class="text-lg font-bold">Book Shelf</RouterLink>
        <p class="text-sm font-light">Discover and explore new worlds, one book at a time</p>
        <RouterLink to="/search">Discover</RouterLink>
      </div>
    </section>
  </footer>
</template>
