<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import { navLinks } from '../../data/navigation'
import { useScrollSpy } from '../../composables/useScrollSpy'

const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)

const { activeSection } = useScrollSpy(
  navLinks.map((l) => l.hash.slice(1)),
  80
)

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function handleNavClick() {
  mobileOpen.value = false
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300"
    :class="scrolled ? 'bg-slate-900/95 backdrop-blur shadow-lg shadow-slate-900/50' : ''"
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <RouterLink to="/" class="font-heading text-lg font-bold text-white">
        Dr. Nils Rek
      </RouterLink>

      <!-- Desktop links -->
      <ul class="hidden items-center gap-8 md:flex">
        <li v-for="link in navLinks" :key="link.hash">
          <RouterLink
            :to="{ path: '/', hash: link.hash }"
            class="text-sm font-medium transition-colors"
            :class="
              activeSection === link.hash.slice(1) && route.path === '/'
                ? 'text-blue-400'
                : 'text-slate-400 hover:text-white'
            "
          >
            {{ link.label }}
          </RouterLink>
        </li>
        <li>
          <a
            href="mailto:kontakt@nilsrek.de"
            class="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
          >
            Kontakt
          </a>
        </li>
      </ul>

      <!-- Mobile toggle -->
      <button
        class="text-slate-300 md:hidden"
        @click="mobileOpen = !mobileOpen"
        :aria-label="mobileOpen ? 'Menü schließen' : 'Menü öffnen'"
      >
        <X v-if="mobileOpen" class="h-6 w-6" />
        <Menu v-else class="h-6 w-6" />
      </button>
    </nav>

    <!-- Mobile menu -->
    <div
      v-if="mobileOpen"
      class="border-t border-slate-800 bg-slate-900/95 backdrop-blur md:hidden"
    >
      <ul class="flex flex-col gap-1 px-6 py-4">
        <li v-for="link in navLinks" :key="link.hash">
          <RouterLink
            :to="{ path: '/', hash: link.hash }"
            class="block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            @click="handleNavClick"
          >
            {{ link.label }}
          </RouterLink>
        </li>
        <li>
          <a
            href="mailto:kontakt@nilsrek.de"
            class="mt-2 block rounded-lg bg-blue-500 px-3 py-2 text-center text-sm font-semibold text-white"
            @click="handleNavClick"
          >
            Kontakt
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>
