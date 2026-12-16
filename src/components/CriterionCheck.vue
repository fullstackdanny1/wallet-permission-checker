<script setup>
defineProps({ criterion: Object })
const emit = defineEmits(["toggle"])
</script>

<template>
  <li>
    <label class="flex items-start gap-2">
      <input
        type="checkbox"
        class="mt-1 size-4"
        :checked="criterion.checked"
        @change="emit('toggle', criterion.id)"
      />
      <span>{{ criterion.text }}</span>
    </label>
  </li>
</template>
