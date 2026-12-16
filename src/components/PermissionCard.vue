<script setup>
import LevelBadge from "./LevelBadge.vue"

defineProps({ permission: Object, selected: Boolean })
const emit = defineEmits(["open"])
</script>

<template>
  <li>
    <button
      type="button"
      class="w-full rounded-lg border p-4 text-left"
      :class="selected ? 'border-brand bg-blue-50 ring-1 ring-brand' : 'border-gray-300 bg-white hover:bg-gray-50'"
      :aria-pressed="selected ? 'true' : 'false'"
      @click="emit('open', permission.id)"
    >
      <span class="flex flex-wrap items-center justify-between gap-2">
        <span>
          <span class="block font-semibold">{{ permission.token }} · {{ permission.amountText }}</span>
          <span class="block text-sm text-gray-600">aprobat {{ permission.dateText }}</span>
        </span>
        <LevelBadge :level="permission.level" />
      </span>
    </button>
  </li>
</template>
