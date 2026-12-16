<script setup>
defineProps({ links: Array })
</script>

<template>
  <header class="border-b border-gray-200 bg-white">
    <nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
      <RouterLink to="/" class="text-lg font-bold text-brand">Verificator permisiuni</RouterLink>
      <ul class="flex flex-wrap gap-4">
        <li v-for="link of links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="text-gray-700 hover:text-brand"
            exact-active-class="font-semibold text-brand underline underline-offset-4"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
