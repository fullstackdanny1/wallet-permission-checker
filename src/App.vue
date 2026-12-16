<script setup>
import AppHeader from "./components/AppHeader.vue"

const links = [
  { to: "/", label: "Verifică" },
  { to: "/reports", label: "Rapoartele mele" },
  { to: "/review", label: "Evaluare" },
]
</script>

<template>
  <AppHeader :links="links" />
  <p class="border-b border-yellow-300 bg-yellow-50 px-4 py-2 text-center text-sm text-yellow-900" role="note">
    <i class="bi bi-cone-striped" aria-hidden="true"></i>
    Versiune demo, cu date de exemplu. Nu citește blockchain-ul.
  </p>
  <main class="mx-auto max-w-6xl px-4 py-6">
    <RouterView />
  </main>
</template>
