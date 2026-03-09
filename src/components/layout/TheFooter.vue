<script setup>
import { legalLinks } from '../../data/navigation'
</script>

<template>
  <footer class="border-t border-slate-800 bg-slate-900">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row"
    >
      <p class="text-sm text-slate-500">
        &copy; {{ new Date().getFullYear() }} Dr. Nils Rek
      </p>
      <ul class="flex gap-6">
        <li v-for="link in legalLinks" :key="link.to">
          <RouterLink
            :to="link.to"
            class="text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </footer>
</template>
