<script setup>
import { ref } from 'vue'
import { useIntersectionReveal } from '../../composables/useIntersectionReveal'

const container = ref(null)
useIntersectionReveal(container)
</script>

<template>
  <div ref="container">
    <slot />
  </div>
</template>
