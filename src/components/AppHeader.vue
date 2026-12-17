<script setup>
defineProps({ links: Array, user: Object })
const emit = defineEmits(["sign-out"])
</script>

<template>
  <header class="border-b border-line bg-surface">
    <nav class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
      <RouterLink to="/" class="text-lg font-bold text-brand">
        <i class="bi bi-shield-check" aria-hidden="true"></i> Verificator permisiuni
      </RouterLink>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <ul class="flex flex-wrap gap-4">
          <li v-for="link of links" :key="link.to">
            <RouterLink
              :to="link.to"
              class="text-muted underline-offset-4 hover:text-gb-aqua aria-[current=page]:font-semibold aria-[current=page]:text-gb-aqua aria-[current=page]:underline"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
        <div v-if="user" class="flex items-center gap-3 text-sm">
          <span class="text-muted"><i class="bi bi-person-circle" aria-hidden="true"></i> {{ user.name }}</span>
          <button type="button" class="rounded-md border border-gb-gray px-3 py-1 hover:bg-raised" @click="emit('sign-out')">
            Ieșire
          </button>
        </div>
        <RouterLink
          v-else
          to="/sign-in"
          class="rounded-md border border-brand px-3 py-1 text-sm text-gb-aqua hover:bg-raised"
        >
          Conectare
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
