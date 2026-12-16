<script setup>
import { ref } from "vue"
import FormField from "../components/FormField.vue"
import LevelBadge from "../components/LevelBadge.vue"
import PermissionCard from "../components/PermissionCard.vue"
import { wallets, spenders, tokens } from "../data/sampleData.js"
import { LEVELS, LEVEL_ORDER, describePermission } from "../levels.js"

const address = ref("")
const error = ref("")
const message = ref("")
const permissions = ref([])
const summary = ref([])
const opened = ref(null)

// 12 or more words could be a seed phrase; 64 hex characters could be a
// private key. Neither may stay on the page or be stored anywhere.
const looksLikeSecret = function (text) {
  const words = text.split(/\s+/)
  return words.length >= 12 || /^(0x)?[0-9a-fA-F]{64}$/.test(text)
}

const clearResult = function () {
  error.value = ""
  message.value = ""
  permissions.value = []
  summary.value = []
  opened.value = null
}

const fillSample = function (wallet) {
  clearResult()
  address.value = wallet.address
}

const check = function () {
  const text = address.value.trim()
  clearResult()
  if (text === "") {
    return
  }
  if (looksLikeSecret(text)) {
    address.value = ""
    error.value = "Asta poate fi o frază de recuperare sau o cheie privată. Nu o da nimănui."
    return
  }
  if (!/^0x[0-9a-fA-F]{40}$/.test(text)) {
    error.value = "Scrie o adresă validă: 0x și 40 de caractere."
    return
  }
  const wallet = wallets.find((w) => w.address === text.toLowerCase())
  if (!wallet) {
    message.value = "Adresa nu e în datele de exemplu, deci nu știm ce permisiuni are."
    return
  }
  if (wallet.permissions.length === 0) {
    message.value = "Nicio permisiune activă în datele de exemplu."
    return
  }
  permissions.value = wallet.permissions.map((p) =>
    describePermission(p, spenders[p.spender], tokens[p.token]),
  )
  summary.value = LEVEL_ORDER.map((level) => ({
    level: level,
    count: permissions.value.filter((p) => p.level === level).length,
  }))
}

const openPermission = function (id) {
  opened.value = permissions.value.find((p) => p.id === id)
}
</script>

<template>
  <h1 class="text-2xl font-bold">Verifică un portofel</h1>

  <form novalidate class="mt-4 max-w-3xl" @submit.prevent="check">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-start">
      <FormField
        class="flex-1"
        label="Adresa portofelului"
        :value="address"
        :error="error"
        @update="address = $event"
      />
      <button
        type="submit"
        :disabled="address.trim() === ''"
        class="rounded-md bg-brand px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600 sm:mt-6"
      >
        Verifică
      </button>
    </div>
    <p class="mt-2 text-sm text-gray-700">
      <i class="bi bi-shield-lock" aria-hidden="true"></i>
      Nu îți cerem niciodată fraza de recuperare sau cheia privată.
    </p>
    <div class="mt-3 flex flex-wrap items-center gap-2 text-sm">
      <span class="text-gray-600">Exemple:</span>
      <button
        v-for="wallet of wallets"
        :key="wallet.address"
        type="button"
        class="rounded-md border border-gray-400 px-3 py-1 hover:bg-gray-100"
        @click="fillSample(wallet)"
      >
        {{ wallet.name }}
      </button>
    </div>
  </form>

  <p v-if="message" class="mt-6 max-w-3xl rounded-md border border-gray-300 bg-gray-50 p-4" role="status">
    <i class="bi bi-info-circle" aria-hidden="true"></i> {{ message }}
  </p>

  <section v-if="permissions.length > 0" class="mt-8" aria-labelledby="summary-title">
    <h2 id="summary-title" class="text-lg font-semibold">Rezumat</h2>
    <ul class="mt-2 grid gap-2 sm:flex sm:flex-wrap">
      <li
        v-for="item of summary"
        :key="item.level"
        class="inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-sm"
        :class="LEVELS[item.level].classes"
      >
        <i class="bi" :class="LEVELS[item.level].icon" aria-hidden="true"></i>
        <strong>{{ item.count }}</strong> {{ LEVELS[item.level].summary }}
      </li>
    </ul>

    <div class="mt-6 grid gap-6 lg:grid-cols-2 lg:items-start">
      <div>
        <h2 class="text-lg font-semibold">Permisiuni active</h2>
        <ul class="mt-2 space-y-3">
          <PermissionCard
            v-for="permission of permissions"
            :key="permission.id"
            :permission="permission"
            :selected="opened !== null && opened.id === permission.id"
            @open="openPermission"
          />
        </ul>
      </div>

      <article v-if="opened" class="space-y-4 rounded-lg border border-gray-300 bg-white p-5" aria-live="polite">
        <LevelBadge :level="opened.level" />
        <h2 class="text-xl font-semibold">{{ opened.title }}</h2>
        <p>{{ opened.detail }}</p>
        <p class="text-gray-700">{{ opened.levelText }}</p>

        <div>
          <p class="text-sm text-gray-600">Adresa care poate cheltui tokenurile:</p>
          <p class="font-mono text-sm break-all">{{ opened.spender }}</p>
        </div>

        <div v-if="opened.reasons.length > 0">
          <h3 class="font-semibold">De ce am semnalat-o</h3>
          <ul class="mt-1 list-disc space-y-1 pl-5">
            <li v-for="reason of opened.reasons" :key="reason.code">{{ reason.text }}</li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold">Cum o anulezi</h3>
          <ol class="mt-1 list-decimal space-y-1 pl-5">
            <li>
              Deschide
              <a href="https://revoke.cash" target="_blank" rel="noopener noreferrer" class="text-brand underline">Revoke.cash</a>
              sau
              <a href="https://etherscan.io/tokenapprovalchecker" target="_blank" rel="noopener noreferrer" class="text-brand underline">Etherscan</a>.
            </li>
            <li>Verifică dacă adresa de acolo e exact cea de mai sus.</li>
            <li>Anulează permisiunea.</li>
          </ol>
        </div>
      </article>
      <p v-else class="hidden rounded-lg border border-dashed border-gray-300 p-5 text-gray-600 lg:block">
        Deschide o permisiune ca să vezi ce înseamnă și cum o anulezi.
      </p>
    </div>
  </section>
</template>
