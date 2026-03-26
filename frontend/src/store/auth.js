import axios from 'axios'
import {defineStore} from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: ()=> ({
        token: sessionStorage.getItem('token') || null,
        user: null
    }),

    getters:{
        isLoggedIn: (state)=> !!state.token,
        isAdmin: (state) => state.user?.role == 'admin',
        isRenter: (state)=> state.user?.role == 'renter',
        allowedTools:  (state) => state.user?.tools || [],
    },

    actions:{
        setAuth(token, user){
            this.token = token
            this.user = user

            sessionStorage.setItem('token', token)
            sessionStorage.setItem('user', JSON.stringify(user))
        },

        async fetchUser(){
            try{
                const response = await axios.get('/me')
                this.user = response.data
                sessionStorage.setItem('user', JSON.stringify(response.data))
            }catch(error){
                this.clearAuth()
            }
        },


         logout(){
            this.clearAuth()
         },

         clearAuth(){
            this.token = null
            this.user = null,
            sessionStorage.removeItem('token')
            sessionStorage.removeItem('user')
         }
    },
    
})
