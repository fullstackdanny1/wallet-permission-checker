<script setup>
import { useId } from "vue"

defineProps({ label: String, value: String, error: String })
const emit = defineEmits(["update"])
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="block text-sm font-medium text-gray-700">{{ label }}</label>
    <input
      :id="id"
      :value="value"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? id + '-error' : undefined"
      autocomplete="off"
      spellcheck="false"
      class="mt-1 w-full rounded-md border px-3 py-2 font-mono text-sm"
      :class="error ? 'border-red-600' : 'border-gray-400'"
      @input="emit('update', $event.target.value)"
    />
    <p v-if="error" :id="id + '-error'" class="mt-1 text-sm text-red-700">
      <i class="bi bi-exclamation-circle" aria-hidden="true"></i> {{ error }}
    </p>
  </div>
</template>
