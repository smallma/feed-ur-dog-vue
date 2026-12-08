import { createApp } from 'vue'
import App from './App.vue'
import router from './routers'
import store from './store'
import i18n from './locale/i18n'

const app = createApp(App)
app.config.globalProperties.$i18n = i18n
app.config.globalProperties.$t = i18n.t
app.use(router).use(store).mount('#app')
