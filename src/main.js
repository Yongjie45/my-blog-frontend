import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus' // 引入 Element Plus
import 'element-plus/dist/index.css'   // 引入样式

const app = createApp(App)
app.use(router)
app.use(ElementPlus) // 使用 Element Plus
app.mount('#app')