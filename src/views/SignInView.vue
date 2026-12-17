<script setup>
import { ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import FormField from "../components/FormField.vue"
import { accounts } from "../data/sampleData.js"
import { signIn, user } from "../session.js"

const route = useRoute()
const router = useRouter()

const email = ref("")
const password = ref("")
const errors = ref({ email: "", password: "" })

const send = function () {
  errors.value = { email: "", password: "" }
  const known = accounts.some((a) => a.email === email.value.trim().toLowerCase())
  if (!known) {
    errors.value.email = "Contul nu există în datele de exemplu."
  }
  if (password.value === "") {
    errors.value.password = "Scrie parola."
  }
  // The password is never checked or kept: forget it at once.
  password.value = ""
  if (errors.value.email || errors.value.password) {
    return
  }
  signIn(email.value)
  const home = user.value.role === "admin" ? "/review" : "/reports"
  router.push(typeof route.query.next === "string" ? route.query.next : home)
}
</script>

<template>
  <div class="mx-auto max-w-md">
    <h1 class="text-2xl font-bold">Conectare</h1>
    <p v-if="route.query.next" class="mt-2 text-muted">Conectează-te ca să deschizi pagina cerută.</p>

    <form novalidate class="mt-6 space-y-4 rounded-lg border border-line bg-surface p-5" @submit.prevent="send">
      <FormField label="Email" :value="email" :error="errors.email" @update="email = $event" />
      <FormField label="Parola" type="password" :value="password" :error="errors.password" @update="password = $event" />
      <button type="submit" class="w-full rounded-md bg-brand px-5 py-2 font-semibold text-ground">Intră în cont</button>
    </form>

    <div class="mt-4 rounded-md border border-gb-yellow/40 bg-gb-yellow/10 p-4 text-sm text-gb-yellow" role="note">
      <i class="bi bi-exclamation-triangle" aria-hidden="true"></i>
      Demo: parola nu e verificată și nu pleacă din browser. Nu folosi o parolă reală.
    </div>

    <div class="mt-4 text-sm">
      <p class="text-muted">Conturi de exemplu (orice parolă):</p>
      <ul class="mt-2 flex flex-wrap gap-2">
        <li v-for="account of accounts" :key="account.email">
          <button
            type="button"
            class="rounded-md border border-gb-gray px-3 py-1 hover:bg-raised"
            @click="email = account.email"
          >
            {{ account.email }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
