
import { createRouter, createWebHistory} from 'vue-router'
import {  useAuthStore } from './store/auth'
import Login from './views/Login.vue'
import Dashboard from './views/Dashboard.vue'
import NotFound from './views/NotFound.vue';
import Logout from './views/Logout.vue';
import Users from './views/Users.vue';
import House from './views/House.vue';
import Rental from './views/Rental.vue';
import Payments from './views/Payments.vue';

    



        const routes = [

            { 
                path: "/",    name: 'Dashboard' ,     component: Dashboard,   meta: {requiresAuth: true},

    children: [ 
        { path:  '/user' ,  name: 'User',    component: Users,    meta: { requiresAuth: true, requiresAdmin:true  } },
        { path: '/house',   name: 'House',   component: House,   meta: { requiresAuth: true, requiresAdmin: true } },
        { path: '/rental',  name: 'Rental',  component: Rental,  meta: { requiresAuth: true, requiresAdmin: true } },
        { path: '/payment', name: 'Payment', component: Payments, meta: { requiresAuth: true, requiresAdmin: true } },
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


   router.beforeEach((to, from, next) => {
  const authstore = useAuthStore()
 
  if (to.meta.requiresAuth && !authstore.isLoggedIn) {
    return next({ name: 'Login' })
  }
 
  if (to.meta.allowedRoles && !to.meta.allowedRoles.includes(authstore.user?.role)) {
    return next({ name: 'Dashboard' })
  }
 
  next()
})


export default router