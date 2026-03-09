<script setup>
import SectionHeading from '../ui/SectionHeading.vue'
import PublicationItem from '../ui/PublicationItem.vue'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
import { publications, publicationStats, scholarUrl } from '../../data/publications'
import { ExternalLink } from 'lucide-vue-next'
</script>

<template>
  <section id="publications" class="px-6 py-24">
    <div class="mx-auto max-w-4xl">
      <RevealOnScroll>
        <SectionHeading title="Publikationen" />

        <!-- Stats -->
        <div class="reveal mb-10 flex justify-center gap-12">
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-white">
              {{ publicationStats.count }}
            </p>
            <p class="text-sm text-slate-400">Publikationen</p>
          </div>
          <div class="text-center">
            <p class="font-heading text-3xl font-bold text-white">
              {{ publicationStats.citations }}
            </p>
            <p class="text-sm text-slate-400">Zitationen</p>
          </div>
        </div>

        <!-- Publication list -->
        <ul class="reveal rounded-xl border border-slate-700/50 bg-slate-800/50 px-6">
          <PublicationItem
            v-for="pub in publications"
            :key="pub.title"
            :title="pub.title"
            :authors="pub.authors"
            :journal="pub.journal"
            :year="pub.year"
          />
        </ul>

        <div class="reveal mt-8 text-center">
          <a
            :href="scholarUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-blue-400 transition-colors hover:text-blue-300"
          >
            Alle Publikationen auf Google Scholar
            <ExternalLink class="h-4 w-4" />
          </a>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
