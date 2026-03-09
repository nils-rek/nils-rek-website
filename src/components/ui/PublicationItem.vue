<script setup>
defineProps({
  title: String,
  authors: String,
  journal: String,
  year: Number,
})
</script>

<template>
  <li class="border-b border-slate-700/50 py-4 last:border-0">
    <p class="font-medium text-white">{{ title }}</p>
    <p class="mt-1 text-sm text-slate-400">
      {{ authors }} · <span class="text-blue-400">{{ journal }}</span> ({{ year }})
    </p>
  </li>
</template>
