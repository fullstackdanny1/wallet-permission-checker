<script setup>
import { ref } from "vue"
import FormField from "../components/FormField.vue"
import ReportCard from "../components/ReportCard.vue"
import { myReports } from "../data/sampleData.js"
import { user } from "../session.js"

const MIN_DESCRIPTION = 50

// A copy, so that sending and withdrawing never change the sample data.
// Leaving the screen or reloading starts again from the sample.
const reports = ref(myReports.map((r) => ({ ...r })))

const address = ref("")
const hash = ref("")
const website = ref("")
const description = ref("")
const errors = ref({ address: "", hash: "", description: "" })
let nextId = 1

const send = function () {
  errors.value = { address: "", hash: "", description: "" }
  if (!/^0x[0-9a-fA-F]{40}$/.test(address.value.trim())) {
    errors.value.address = "Scrie o adresă validă: 0x și 40 de caractere."
  }
  if (!/^0x[0-9a-fA-F]{64}$/.test(hash.value.trim())) {
    errors.value.hash = "Scrie un hash valid: 0x și 64 de caractere."
  }
  if (description.value.trim().length < MIN_DESCRIPTION) {
    errors.value.description = "Descrierea are nevoie de cel puțin 50 de caractere."
  }
  if (errors.value.address || errors.value.hash || errors.value.description) {
    return
  }
  reports.value.unshift({
    id: "new" + nextId++,
    address: address.value.trim().toLowerCase(),
    hash: hash.value.trim().toLowerCase(),
    website: website.value.trim(),
    description: description.value.trim(),
    status: "Trimis",
  })
  address.value = ""
  hash.value = ""
  website.value = ""
  description.value = ""
}

const withdraw = function (id) {
  reports.value = reports.value.filter((r) => r.id !== id)
}
</script>

<template>
  <h1 class="text-2xl font-bold">Rapoartele mele</h1>
  <p class="mt-1 text-sm text-muted">Cont: {{ user?.name }} (exemplu)</p>

  <div class="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
    <form novalidate class="space-y-4" aria-labelledby="form-title" @submit.prevent="send">
      <h2 id="form-title" class="text-lg font-semibold">Raportează o adresă</h2>
      <FormField
        label="Adresa care a luat tokenurile"
        :value="address"
        :error="errors.address"
        @update="address = $event"
      />
      <div>
        <FormField
          label="Hash-ul tranzacției"
          :value="hash"
          :error="errors.hash"
          @update="hash = $event"
        />
        <p class="mt-1 text-sm text-muted">
          <i class="bi bi-exclamation-triangle" aria-hidden="true"></i>
          O cheie privată arată la fel ca un hash. Copiază hash-ul doar din Etherscan.
        </p>
      </div>
      <FormField
        label="Site-ul implicat (opțional)"
        :value="website"
        error=""
        @update="website = $event"
      />
      <div>
        <label for="description" class="block text-sm font-medium text-muted">Ce s-a întâmplat</label>
        <textarea
          id="description"
          v-model="description"
          rows="4"
          :aria-invalid="errors.description ? 'true' : 'false'"
          aria-describedby="description-count description-error"
          class="mt-1 w-full rounded-md border px-3 py-2 text-sm"
          :class="errors.description ? 'border-gb-red' : 'border-gb-gray'"
        ></textarea>
        <p id="description-count" class="text-sm text-muted">
          {{ description.trim().length }} / {{ MIN_DESCRIPTION }} caractere minim
        </p>
        <p v-if="errors.description" id="description-error" class="mt-1 text-sm text-gb-red">
          <i class="bi bi-exclamation-circle" aria-hidden="true"></i> {{ errors.description }}
        </p>
      </div>
      <button type="submit" class="rounded-md bg-brand px-5 py-2 font-semibold text-ground">Trimite raportul</button>
    </form>

    <section aria-labelledby="list-title">
      <h2 id="list-title" class="text-lg font-semibold">Rapoartele trimise</h2>
      <ul v-if="reports.length > 0" class="mt-2 space-y-3">
        <ReportCard
          v-for="report of reports"
          :key="report.id"
          :report="report"
          :button-text="report.status === 'Trimis' ? 'Retrage' : ''"
          @choose="withdraw"
        />
      </ul>
      <p v-else class="mt-2 rounded-md border border-line bg-surface p-4">Nu ai trimis niciun raport.</p>
    </section>
  </div>
</template>
