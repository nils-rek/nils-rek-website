<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div class="mb-12 text-center">
    <h2 class="font-heading text-3xl font-bold text-white sm:text-4xl">
      {{ title }}
    </h2>
    <p v-if="subtitle" class="mt-4 text-lg text-slate-400">
      {{ subtitle }}
    </p>
  </div>
</template>
