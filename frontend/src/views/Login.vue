<template>
 <div class="bg-gray-100 flex items-center justify-center  min-h-screen">
  
<div class="bg-white p-8  rounded-xl shadow-lg  lg:w-2/6 md-1/4 sm:1/2 "> 
                <img src="../../public/assets/image/logo.jpg" class="rounded-full w-28 h-28 mx-auto mb-4">
                
                     <h2 class="text-xl mb-10 text-center ">ចូលប្រើប្រាស់ប្រព័ន្ធគ្រប់គ្រងផ្ទះជួល LP</h2>
                     <hr class="my-6 border-gray-300">

                <form  @submit.prevent="login">
                    <!-- email field -->
                    <div class="mb-4  items-center" >
                        <label class="block mb-1" for="email">អុីមែល</label> 
                        <input v-model="form.email"
                                type="email" 
                                placeholder="សូមបញ្ចូលអុីមែល" class="w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-3 py-2"/>
                    </div>
                            <!-- password field -->
                    <div class="mb-4 items-center" >
                          <label class="block mb-1  font-medium" for="password" >លេខសំងាត់</label>  
                        <input 
                        v-model="form.password"
                        type="password"
                        placeholder="សូមបញ្ចូលលេខសំងាត់" class="peer w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-3 py-2"/>
                    </div>
                      <p v-if="errorMSG" class="text-red-500 text-sm mb-3">{{ errorMSG }}</p>

                    <button 
                    type="submit"
                    :disabled="loading"

                    class="w-full mt-3 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition-colors  duration-300 text-sm ">
                    {{loading ? 'កំពុងចូល....' : 'ចូលប្រើប្រាស់ '}}
                    

                    </button>
                </form>
                
        </div>
   </div>
 
       
</template>

<script setup>

import axios from '../axios';
import {useAuthStore} from '../store/auth'
import { useRouter } from 'vue-router';
import { reactive, ref } from 'vue';


  const router = useRouter()
  const authstore = useAuthStore()

const form = reactive({
  email: '',
  password: ''
})
 const loading = ref(false)
 const errorMSG = ref('')

async function login(){
    loading.value = true
    errorMSG.value = ''
    try{
        const respone = await axios.post('/login',
            form)
       authstore.setAuth(respone.data.token , respone.data.user)
        router.push('/')
    }catch(error){
        errorMSG.value = 'Login Failed, Please Check phone number and Password'
        console.error(error);
    }finally{
        loading.value = false
    }
    
    
        
    

}

</script>

<style>

</style>