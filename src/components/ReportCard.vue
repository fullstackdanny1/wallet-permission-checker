<script setup>
defineProps({ report: Object, buttonText: String })
const emit = defineEmits(["choose"])

// A reported website is shown as text, never as a link: "evil.com" becomes
// "evil[.]com", so nobody opens it by mistake.
const defang = function (website) {
  return website.replaceAll(".", "[.]")
}
</script>

<template>
  <li class="rounded-lg border border-gray-300 bg-white p-4">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <p class="min-w-0 font-mono text-sm break-all">{{ report.address }}</p>
      <span
        class="rounded-md border px-2 py-0.5 text-sm"
        :class="report.status === 'Validat' ? 'border-green-700 bg-green-50 text-green-900' : 'border-gray-400 bg-gray-50 text-gray-800'"
      >
        {{ report.status }}
      </span>
    </div>
    <p v-if="report.website" class="mt-1 text-sm text-gray-700">Site: {{ defang(report.website) }}</p>
    <p class="mt-1 line-clamp-2 text-sm text-gray-700">{{ report.description }}</p>
    <button
      v-if="buttonText"
      type="button"
      class="mt-3 rounded-md border border-gray-400 px-3 py-1 text-sm hover:bg-gray-100"
      @click="emit('choose', report.id)"
    >
      {{ buttonText }}
    </button>
  </li>
</template>
