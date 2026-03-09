<script setup>
import CtaButton from '../ui/CtaButton.vue'
import { ChevronDown } from 'lucide-vue-next'
</script>

<template>
  <section
    class="relative flex min-h-screen items-center justify-center px-6 pt-20"
  >
    <!-- Subtle gradient background -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent"
    />

    <div class="relative mx-auto max-w-3xl text-center">
      <p
        class="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400"
      >
        Senior Data Scientist · Speaker · Trainer
      </p>

      <h1 class="font-heading text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
        Dr. Nils Rek
      </h1>

      <p class="mt-6 text-xl text-slate-300 sm:text-2xl">
        KI verständlich machen. Teams datengetrieben aufstellen.
      </p>

      <p class="mt-4 text-slate-500">
        PhD Max Planck · 30+ Publikationen · 2.000+ Zitationen
      </p>

      <div class="mt-10 flex flex-wrap justify-center gap-4">
        <CtaButton href="mailto:kontakt@nilsrek.de" variant="primary">
          Als Speaker buchen
        </CtaButton>
        <CtaButton href="/#expertise" variant="secondary">
          Themen entdecken
        </CtaButton>
      </div>
    </div>

    <!-- Scroll indicator -->
    <a
      href="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-600 transition-colors hover:text-slate-400"
      aria-label="Nach unten scrollen"
    >
      <ChevronDown class="h-6 w-6" />
    </a>
  </section>
</template>
