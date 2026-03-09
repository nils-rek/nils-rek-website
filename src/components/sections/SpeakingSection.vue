<script setup>
import SectionHeading from '../ui/SectionHeading.vue'
import CtaButton from '../ui/CtaButton.vue'
import RevealOnScroll from '../ui/RevealOnScroll.vue'
import { speakingTopics, speakingFormats } from '../../data/topics'
import { Mic, Presentation } from 'lucide-vue-next'
</script>

<template>
  <section id="speaking" class="px-6 py-24">
    <div class="mx-auto max-w-5xl">
      <RevealOnScroll>
        <SectionHeading
          title="Vorträge & Training"
          subtitle="Ich spreche über KI, People Analytics und datengetriebene Personalarbeit – praxisnah und verständlich."
        />

        <div class="reveal grid gap-8 md:grid-cols-2">
          <!-- Topics -->
          <div class="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div class="mb-4 flex items-center gap-3">
              <Mic class="h-5 w-5 text-blue-400" />
              <h3 class="font-heading text-lg font-bold text-white">Themen</h3>
            </div>
            <ul class="space-y-2">
              <li
                v-for="topic in speakingTopics"
                :key="topic"
                class="flex items-start gap-2 text-slate-300"
              >
                <span class="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                {{ topic }}
              </li>
            </ul>
          </div>

          <!-- Formats -->
          <div class="rounded-xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div class="mb-4 flex items-center gap-3">
              <Presentation class="h-5 w-5 text-blue-400" />
              <h3 class="font-heading text-lg font-bold text-white">Formate</h3>
            </div>
            <ul class="space-y-2">
              <li
                v-for="format in speakingFormats"
                :key="format"
                class="flex items-start gap-2 text-slate-300"
              >
                <span class="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                {{ format }}
              </li>
            </ul>
          </div>
        </div>

        <div class="reveal mt-10 text-center">
          <p class="mb-6 text-slate-400">
            Interesse an einem Vortrag oder Training?
          </p>
          <CtaButton href="mailto:kontakt@nilsrek.de" variant="primary">
            Jetzt anfragen
          </CtaButton>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
