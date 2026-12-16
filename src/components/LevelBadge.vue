<script setup>
import { LEVELS } from "../levels.js"

defineProps({ level: String })
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm font-medium whitespace-nowrap"
    :class="LEVELS[level].classes"
  >
    <i class="bi" :class="LEVELS[level].icon" aria-hidden="true"></i>
    {{ LEVELS[level].label }}
  </span>
</template>
