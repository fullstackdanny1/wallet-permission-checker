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
  <li class="rounded-lg border border-line bg-surface p-4">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <p class="min-w-0 font-mono text-sm break-all">{{ report.address }}</p>
      <span
        class="rounded-md border px-2 py-0.5 text-sm"
        :class="report.status === 'Validat' ? 'border-brand bg-brand/15 text-gb-aqua' : 'border-gb-gray bg-raised text-fg'"
      >
        {{ report.status }}
      </span>
    </div>
    <p v-if="report.website" class="mt-1 text-sm text-muted">Site: {{ defang(report.website) }}</p>
    <p class="mt-1 line-clamp-2 text-sm text-muted">{{ report.description }}</p>
    <button
      v-if="buttonText"
      type="button"
      class="mt-3 rounded-md border border-gb-gray px-3 py-1 text-sm hover:bg-raised"
      @click="emit('choose', report.id)"
    >
      {{ buttonText }}
    </button>
  </li>
</template>
