<template>
    
    <div class="flex">
        <aside class="min-h-screen flex flex-col w-64 bg-white  P-4 ">
            <div class="mb-4">
                <img src="../../public/assets/image/logo.jpg" class=" rounded-full w-44 items-center mx-auto mb-5" >

                <ul >
                    <li >
                        <a href="" class="p-3 flex text-black hover:bg-gray-200 gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg"  height="27px" width="27px" viewBox="0 0 640 640"><path d="M341.8 72.6C329.5 61.2 310.5 61.2 298.3 72.6L74.3 280.6C64.7 289.6 61.5 303.5 66.3 315.7C71.1 327.9 82.8 336 96 336L112 336L112 512C112 547.3 140.7 576 176 576L464 576C499.3 576 528 547.3 528 512L528 336L544 336C557.2 336 569 327.9 573.8 315.7C578.6 303.5 575.4 289.5 565.8 280.6L341.8 72.6zM304 384L336 384C362.5 384 384 405.5 384 432L384 528L256 528L256 432C256 405.5 277.5 384 304 384z"/></svg>
                            ផ្ទាំងគ្រប់គ្រង</a>
                    </li>

                    <li>
                    <RouterLink to="/house" class="p-3 flex text-black hover:bg-gray-200 gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" height="27px" width="27px" viewBox="0 0 640 640">
                        <path d="M341.8 72.6C329.5 61.2 310.5 61.2 298.3 72.6L74.3 280.6C64.7 289.6 61.5 303.5 66.3 315.7C71.1 327.9 82.8 336 96 336L112 336L112 512C112 547.3 140.7 576 176 576L464 576C499.3 576 528 547.3 528 512L528 336L544 336C557.2 336 569 327.9 573.8 315.7C578.6 303.5 575.4 289.5 565.8 280.6L341.8 72.6zM304 384L336 384C362.5 384 384 405.5 384 432L384 528L256 528L256 432C256 405.5 277.5 384 304 384z"/>
                        </svg>
                        ផ្ទះ
                    </RouterLink>
                    </li>

                     <li>
                        <RouterLink to="/user" class="p-3 flex gap-3 text-black hover:bg-gray-200">
                            <svg xmlns="http://www.w3.org/2000/svg"  height="27px" width="27px" viewBox="0 0 640 640">><path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"/></svg>
                            អ្នកជួល
                        </RouterLink>
                    </li>
                     <li>
                    <RouterLink to="/payment" class="p-3 flex gap-3 text-black hover:bg-gray-200">
                        <svg xmlns="http://www.w3.org/2000/svg" height="27px" width="27px" viewBox="0 0 640 640">
                        <path d="M96 96C60.65 96 32 124.7 32 160V480C32 515.3 60.65 544 96 544H544C579.3 544 608 515.3 608 480V160C608 124.7 579.3 96 544 96H96zM96 160H544V208H96V160zM96 304H544V480H96V304z"/>
                        </svg>
                        ការទូទាត់
                    </RouterLink>
                    </li>
                              
                        <button @click="logout" class=" flex gap-3 p-3 hover:bg-gray-200 w-full">
                            <svg xmlns="http://www.w3.org/2000/svg" width="27px" height="27px" viewBox="0 0 640 640">
                                <path d="M224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L160 96C107 96 64 139 64 192L64 448C64 501 107 544 160 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480C142.3 480 128 465.7 128 448L128 192C128 174.3 142.3 160 160 160L224 160zM566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L438.6 169.3C426.1 156.8 405.8 156.8 393.3 169.3C380.8 181.8 380.8 202.1 393.3 214.6L466.7 288L256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L466.7 352L393.3 425.4C380.8 437.9 380.8 458.2 393.3 470.7C405.8 483.2 426.1 483.2 438.6 470.7L566.6 342.7z"/></svg>
                                 ចាកចេញ
                        </button>
                </ul>


            </div>

        </aside>

        <div class="flex-1 ">

            <header class="bg-white flex p-4 justify-between items-center shadow">
                <div class="flex items-center mx-10">
                    <input type="text"
                    placeholder="ស្វែងរក................." class="border border-gray-400 rounded-lg text-sm w-sm h-10 px-2 ">
                    
                </div>

                <div class="relative">
                <button @click="toggleMenu"
                 class="flex items-center gap-2  rounded cursor-pointer" >
                        <img src="../.././public/assets/image/icons/logo.jpg" class="w-10 h-10 rounded-full border border-gray-200">
                    <span class="font-medium">amin</span>
                </button>

                <div class="absolute   right-0  mt-2 w-35 h-32 bg-white border border-gray-200 rounded-lg  shadow" 
                    v-if="dropdown">
                
                <a href="#" class="px-3  gap-4 py-2 hover:bg-gray-300 flex">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20px" height="25px">
                        <path d="M320 312C386.3 312 440 258.3 440 192C440 125.7 386.3 72 320 72C253.7 72 200 125.7 200 192C200 258.3 253.7 312 320 312zM290.3 368C191.8 368 112 447.8 112 546.3C112 562.7 125.3 576 141.7 576L498.3 576C514.7 576 528 562.7 528 546.3C528 447.8 448.2 368 349.7 368L290.3 368z"/></svg>
                    Profile</a>
                <a href="#" class="px-3  gap-4 py-2 hover:bg-gray-300 flex">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="25px" width="20px">
                        <path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>
                    Setting</a>
                
                <button @click="logout" class="w-full text-left  p-2  hover:bg-gray-200 flex gap-3 px-4">

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width="20px" height="25px">
                        <path d="M569 337C578.4 327.6 578.4 312.4 569 303.1L425 159C418.1 152.1 407.8 150.1 398.8 153.8C389.8 157.5 384 166.3 384 176L384 256L272 256C245.5 256 224 277.5 224 304L224 336C224 362.5 245.5 384 272 384L384 384L384 464C384 473.7 389.8 482.5 398.8 486.2C407.8 489.9 418.1 487.9 425 481L569 337zM224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L160 96C107 96 64 139 64 192L64 448C64 501 107 544 160 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480C142.3 480 128 465.7 128 448L128 192C128 174.3 142.3 160 160 160L224 160z"/></svg>
                Logout
                </button>

                </div>
                    
                </div>
            </header>

            <main class=" p-6">
                <RouterView/>
            </main>



        </div>

                 

    </div>
</template>

    

<script setup>
import axios from '../axios';
import {RouterLink, RouterView , useRouter} from 'vue-router'
import {useAuthStore} from '../store/auth'
import { ref } from 'vue';

const router = useRouter()
const authstore = useAuthStore()
const dropdown = ref(false)




function toggleMenu(){
    dropdown.value = !dropdown.value 
}

async function logout(){
    try{
        await axios.post('/logout')
    }catch(e){

    }
    authstore.logout()
    router.push({name: 'Login'})
}

    
</script>
