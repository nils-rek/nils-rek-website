<script setup>
defineProps({
  href: String,
  variant: {
    type: String,
    default: 'primary',
  },
})
</script>

<template>
  <a
    :href="href"
    class="inline-block rounded-lg px-6 py-3 font-semibold transition-colors"
    :class="
      variant === 'primary'
        ? 'bg-blue-500 text-white hover:bg-blue-600'
        : 'border border-slate-600 text-slate-300 hover:border-blue-500 hover:text-white'
    "
  >
    <slot />
  </a>
</template>
