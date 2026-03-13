
import { createRouter, createWebHistory} from 'vue-router'
import {  useAuthStore } from './store/auth'
import DefaultComponent from './components/DefaultComponent.vue'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import NotFound from './views/NotFound.vue';
import Logout from './views/Logout.vue';





        const routes = [

            { 
                path: "/", 
            component: DefaultComponent,
            meta: {requiresAuth: true},
        children: [ 
            {
            path: '/' ,
            name: 'Dashboard',
            component: Dashboard},
        ]
    },
            {path: '/login', name: 'Login', component: Login}, 
            {path: '/logout', name: 'Logout', component: Logout}, 
            
            { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound},
           
          
        ];

    const router = createRouter({
    history: createWebHistory(),
    routes


})


    router.beforeEach((to, from, next)=> {
    const authstore =useAuthStore()

    if(to.meta.requiresAuth && !authstore.isLoggedIn){
        next('/login')

    }else{
        next()
    }
})

export default router