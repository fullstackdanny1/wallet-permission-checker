<script setup>
import { useId } from "vue"

defineProps({ label: String, value: String, error: String, type: { type: String, default: "text" } })
const emit = defineEmits(["update"])
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="block text-sm font-medium text-muted">{{ label }}</label>
    <input
      :id="id"
      :value="value"
      :type="type"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? id + '-error' : undefined"
      autocomplete="off"
      spellcheck="false"
      class="mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm"
      :class="error ? 'border-gb-red' : 'border-gb-gray'"
      @input="emit('update', $event.target.value)"
    />
    <p v-if="error" :id="id + '-error'" class="mt-1 text-sm text-gb-red">
      <i class="bi bi-exclamation-circle" aria-hidden="true"></i> {{ error }}
    </p>
  </div>
</template>
