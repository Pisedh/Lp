import axios from "axios";
import {useAuthStore} from './store/auth'

const instance  = axios.create({
    baseURL:'http://127.0.0.1:8000/api',
    headers: {'Content-Type': 'application/json'}
});

instance.interceptors.request.use((config)=> {
    const authstore  = useAuthStore()
    if(authstore.token){
        config.headers.Authorization = `Bearer ${authstore.token}`
    }
    return config
})

export default instance;