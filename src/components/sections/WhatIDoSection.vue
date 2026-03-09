<script setup>
import SectionHeading from '../ui/SectionHeading.vue'
import ExpertiseCard from '../ui/ExpertiseCard.vue'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
import { expertiseCards } from '../../data/topics'
</script>

<template>
  <section id="expertise" class="px-6 py-24">
    <div class="mx-auto max-w-6xl">
      <RevealOnScroll>
        <SectionHeading title="Was ich mache" />

        <div class="reveal grid gap-6 sm:grid-cols-2">
          <ExpertiseCard
            v-for="card in expertiseCards"
            :key="card.title"
            :title="card.title"
            :description="card.description"
            :icon="card.icon"
          />
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
