import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/styles/normalize.scss'
import App from './App.vue'
import router from './router'
import BaseIcon from './components/BaseIcon.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('BaseIcon', BaseIcon)

app.mount('#app')
