<script setup lang="ts">
import { routes } from '@/router/routes'

const navRoutes = routes.filter((route) => route.meta?.showInNav)
</script>

<template>
  <ul class="flex flex-row items-center gap-4">
    <li v-for="route in navRoutes" :key="route.path">
      <RouterLink :to="route.path">
        {{ route.meta?.label }}
      </RouterLink>
    </li>
  </ul>
</template>
