<script setup>
import { ref, computed, nextTick } from "vue"
import ReportCard from "../components/ReportCard.vue"
import CriterionCheck from "../components/CriterionCheck.vue"
import { queueReports } from "../data/sampleData.js"

// The four criteria of product-spec section 7.2. Validating needs two.
const CRITERIA = [
  "O tranzacție arată că adresa a luat tokenuri, fără să dea nimic înapoi proprietarului.",
  "Același tipar afectează mai multe portofele fără legătură între ele.",
  "Site-ul raportat imită o aplicație cunoscută.",
  "O sursă independentă listează și ea adresa.",
]

const queue = ref(queueReports.map((r) => ({ ...r })))
const opened = ref(null)
const criteria = ref([])
const reason = ref("")
const message = ref("")

const ticked = computed(() => criteria.value.filter((c) => c.checked).length)
const canValidate = computed(() => ticked.value >= 2 && reason.value.trim() !== "")
const canReject = computed(() => reason.value.trim() !== "")

// Every report starts with no ticks and no reason.
const openReport = function (id) {
  opened.value = queue.value.find((r) => r.id === id)
  criteria.value = CRITERIA.map((text, i) => ({ id: i, text: text, checked: false }))
  reason.value = ""
  message.value = ""
  // On a phone the report opens above the queue: move there.
  nextTick(() => document.getElementById("report-title").focus())
}

const toggle = function (id) {
  const criterion = criteria.value.find((c) => c.id === id)
  criterion.checked = !criterion.checked
}

const decide = function (decision) {
  queue.value = queue.value.filter((r) => r.id !== opened.value.id)
  message.value = decision === "valid" ? "Raportul a fost validat." : "Raportul a fost respins."
  opened.value = null
}
</script>

<template>
  <h1 class="text-2xl font-bold">Rapoarte de evaluat</h1>
  <p class="mt-1 text-sm text-gray-600">Administrator: România</p>

  <p v-if="message" class="mt-4 rounded-md border border-gray-300 bg-gray-50 p-4" role="status">
    <i class="bi bi-check2-circle" aria-hidden="true"></i> {{ message }}
  </p>

  <div class="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
    <article v-if="opened" class="space-y-4 rounded-lg border border-gray-300 bg-white p-5" aria-labelledby="report-title">
      <h2 id="report-title" tabindex="-1" class="text-lg font-semibold">Raport deschis</h2>
      <dl class="space-y-2 text-sm">
        <div>
          <dt class="text-gray-600">Adresa raportată</dt>
          <dd class="font-mono break-all">{{ opened.address }}</dd>
        </div>
        <div>
          <dt class="text-gray-600">Hash-ul tranzacției</dt>
          <dd class="font-mono break-all">{{ opened.hash }}</dd>
        </div>
        <div v-if="opened.website">
          <dt class="text-gray-600">Site</dt>
          <dd>{{ opened.website.replaceAll(".", "[.]") }}</dd>
        </div>
        <div>
          <dt class="text-gray-600">Descriere</dt>
          <dd>{{ opened.description }}</dd>
        </div>
      </dl>

      <fieldset>
        <legend class="font-semibold">Criterii confirmate (cel puțin două pentru validare)</legend>
        <ul class="mt-2 space-y-2">
          <CriterionCheck v-for="criterion of criteria" :key="criterion.id" :criterion="criterion" @toggle="toggle" />
        </ul>
        <p class="mt-2 text-sm text-gray-600">Bifate: {{ ticked }} din 4</p>
      </fieldset>

      <div>
        <label for="reason" class="block font-semibold">Motivul deciziei</label>
        <textarea id="reason" v-model="reason" rows="3" class="mt-1 w-full rounded-md border border-gray-400 px-3 py-2 text-sm"></textarea>
      </div>

      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          :disabled="!canValidate"
          class="rounded-md bg-brand px-5 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
          @click="decide('valid')"
        >
          Validează
        </button>
        <button
          type="button"
          :disabled="!canReject"
          class="rounded-md border border-gray-500 px-5 py-2 font-semibold disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-500"
          @click="decide('reject')"
        >
          Respinge
        </button>
      </div>
    </article>
    <p v-else-if="queue.length > 0" class="hidden rounded-lg border border-dashed border-gray-300 p-5 text-gray-600 lg:block">
      Deschide un raport ca să-l evaluezi.
    </p>

    <section class="lg:order-first" aria-labelledby="queue-title">
      <h2 id="queue-title" class="text-lg font-semibold">În așteptare ({{ queue.length }})</h2>
      <ul v-if="queue.length > 0" class="mt-2 space-y-3">
        <ReportCard v-for="report of queue" :key="report.id" :report="report" button-text="Deschide" @choose="openReport" />
      </ul>
      <p v-else class="mt-2 rounded-md border border-gray-300 bg-gray-50 p-4">Niciun raport de evaluat.</p>
    </section>
  </div>
</template>
