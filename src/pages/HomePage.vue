<script setup>
import { useHead } from '@unhead/vue'
import HeroSection from '../components/sections/HeroSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import WhatIDoSection from '../components/sections/WhatIDoSection.vue'
import SpeakingSection from '../components/sections/SpeakingSection.vue'
import PublicationsSection from '../components/sections/PublicationsSection.vue'

useHead({
  title: 'Dr. Nils Rek – KI, Data Science & People Analytics',
  meta: [
    {
      name: 'description',
      content:
        'Dr. Nils Rek – Senior Data Scientist, Speaker und Trainer für KI, People Analytics und datengetriebenes HR. Keynotes, Workshops und Trainings.',
    },
  ],
})
</script>

<template>
  <HeroSection />
  <AboutSection />
  <WhatIDoSection />
  <SpeakingSection />
  <PublicationsSection />
</template>
