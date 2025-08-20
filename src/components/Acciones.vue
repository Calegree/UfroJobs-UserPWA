<template>
    <div class="grid grid-cols-2 gap-4 mb-6">
        <button @click="goToRegister"
            class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center hover:bg-white/20 transition-all duration-200">
            <svg class="w-6 h-6 text-white mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <p class="text-white text-sm font-medium">Crear cuenta</p>
        </button>

        <button @click="showInfo = true"
            class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center hover:bg-white/20 transition-all duration-200">
            <svg class="w-6 h-6 text-white mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-white text-sm font-medium">Información</p>
        </button>
    </div>

    <Infomacion :showInfo="showInfo" @update:showInfo="showInfo = $event" />

</template>

<script setup>
import { ref } from 'vue'
import Infomacion from './Infomacion.vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const showInfo = ref(false)
const goToRegister = () => {
    router.push('/registro')
}

</script>