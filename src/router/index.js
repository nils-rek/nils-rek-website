import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'

const routes = [
  { path: '/', component: HomePage },
  {
    path: '/impressum',
    component: () => import('../pages/ImpressumPage.vue'),
  },
  {
    path: '/datenschutz',
    component: () => import('../pages/DatenschutzPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 }
    }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

export default router
