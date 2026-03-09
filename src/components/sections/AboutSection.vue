<script setup>
import SectionHeading from '../ui/SectionHeading.vue'
import RevealOnScroll from '../ui/RevealOnScroll.vue'

const badges = ['Max Planck Institute', 'University of Oxford', 'University of Cambridge', 'Siemens AG']
</script>

<template>
  <section id="about" class="px-6 py-24">
    <div class="mx-auto max-w-4xl">
      <RevealOnScroll>
        <SectionHeading
          title="Über mich"
          subtitle="Vom Verständnis des menschlichen Geistes zur Anwendung von KI für Personalentscheidungen"
        />

        <div class="reveal space-y-4 text-lg leading-relaxed text-slate-300">
          <p>
            Mein Weg begann in der Psychologie und führte mich über eine Promotion in
            Neurowissenschaften am
            <span class="text-white font-medium">Max Planck Institut für Psychiatrie</span>
            zu Forschungsaufenthalten an der
            <span class="text-white font-medium">University of Oxford</span> und der
            <span class="text-white font-medium">University of Cambridge</span>.
          </p>
          <p>
            Heute verbinde ich wissenschaftliche Tiefe mit unternehmerischer Praxis: Als
            <span class="text-white font-medium">Senior Data Scientist für People Analytics bei Siemens AG</span>
            entwickle ich datengetriebene Lösungen, die Personalentscheidungen auf eine
            fundierte Grundlage stellen.
          </p>
          <p>
            Als Co-Autor des Handelsblatt-Kurses „KI-Kompetenz nach EU AI Act" und
            Dozent an der Quadriga Universität bringe ich Forschungsergebnisse
            verständlich in die Praxis – für Führungskräfte, Teams und Organisationen.
          </p>
        </div>

        <div class="reveal mt-10 flex flex-wrap justify-center gap-3">
          <span
            v-for="badge in badges"
            :key="badge"
            class="rounded-full border border-slate-700 bg-slate-800/60 px-4 py-1.5 text-sm font-medium text-slate-300"
          >
            {{ badge }}
          </span>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
