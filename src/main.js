import { createApp } from 'vue'
import { createUnhead } from '@unhead/vue'
import App from './App.vue'
import router from './router'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import './main.css'

const app = createApp(App)

const head = createUnhead({
  plugins: [
    {
      install(app) {
        app.config.globalProperties.$unhead = head
        app.config.globalProperties.$head = head
        app.provide('usehead', head)
      },
    },
  ],
})

app.provide('usehead', head)
app.use(router)
app.mount('#app')
