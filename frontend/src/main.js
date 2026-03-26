import { createApp } from 'vue'
import {createPinia} from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './store/auth'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

    const authstore = useAuthStore()
    async function bootstrap(){
        if(authstore.token){
            await authstore.fetchUser()
        }

    app.use(router)
    app.mount('#app')

    }
    bootstrap()




