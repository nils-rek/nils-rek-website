<script setup>
import * as icons from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
  title: String,
  description: String,
  icon: String,
})

const IconComponent = computed(() => icons[props.icon])
</script>

<template>
  <div
    class="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6 transition-colors hover:border-blue-500/30"
  >
    <div
      class="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10"
    >
      <component
        :is="IconComponent"
        v-if="IconComponent"
        class="h-6 w-6 text-blue-400"
      />
    </div>
    <h3 class="font-heading text-lg font-bold text-white">{{ title }}</h3>
    <p class="mt-2 text-slate-400">{{ description }}</p>
  </div>
</template>
