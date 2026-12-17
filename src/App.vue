<script setup>
import { computed } from "vue"
import { useRouter } from "vue-router"
import AppHeader from "./components/AppHeader.vue"
import { user, signOut, canOpen } from "./session.js"

const router = useRouter()

// Each user sees only the screens their role may open.
// canOpen reads user, so the links change when someone signs in or out.
const links = computed(() =>
  [
    { to: "/", label: "Verifică" },
    { to: "/reports", label: "Rapoartele mele", role: "member" },
    { to: "/review", label: "Evaluare", role: "admin" },
  ].filter((link) => canOpen(link.role)),
)

const leave = function () {
  signOut()
  router.push("/")
}
</script>

<template>
  <AppHeader :links="links" :user="user" @sign-out="leave" />
  <p class="border-b border-gb-yellow/40 bg-gb-yellow/10 px-4 py-2 text-center text-sm text-gb-yellow" role="note">
    <i class="bi bi-cone-striped" aria-hidden="true"></i>
    Versiune demo, cu date de exemplu. Nu citește blockchain-ul.
  </p>
  <main class="mx-auto max-w-6xl px-4 py-6">
    <RouterView />
  </main>
</template>
