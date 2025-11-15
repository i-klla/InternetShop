import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/styles/normalize.scss'
import App from './App.vue'
import router from './router'
import BaseIcon from './components/BaseIcon.vue'
import VButton from '@/components/V/VButton.vue'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('BaseIcon', BaseIcon)
app.component('VButton', VButton)
app.use(Antd)

app.mount('#app')
