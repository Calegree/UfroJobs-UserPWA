<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 relative overflow-hidden">
    <div
      class="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2">
    </div>
    <div
      class="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2">
    </div>
    <div class="relative z-10 min-h-screen flex flex-col">
      <HeaderInicioSesion />
      <div class="flex flex-col items-center justify-center text-white text-center py-8 px-4">   
      </div>
      <div class="flex-1 px-6">
        <FormularioInicioSesion
          v-model:email="email"
          v-model:password="password"
          v-model:showPassword="showPassword"
          :isLoading="isLoading"
          v-model:showForgotModal="showForgotModal"
          v-model:forgotEmail="forgotEmail"
          @login="handleLogin"
          @googleLogin="handleGoogleLogin"
          @forgotPassword="handleForgotPassword"
        />

        <Acciones />
      </div>
      <FooterInicioSesion />
    </div>
    <ContraseñaOlvidada
      v-if="showForgotModal"
      :showForgotModal="showForgotModal"
      @update:showForgotModal="showForgotModal = $event"
      @forgotPassword="handleForgotPassword"
      v-model:forgotEmail="forgotEmail"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HeaderInicioSesion from '../components/HeaderInicioSesion.vue'
import FooterInicioSesion from '../components/FooterInicioSesion.vue'
import Acciones from '../components/Acciones.vue'
import ContraseñaOlvidada from '../components/ContraseñaOlvidada.vue'
import FormularioInicioSesion from '../components/FormularioInicioSesion.vue'
import { useUserStore } from '../stores/userStore' // o la ruta correspondiente
const userStore = useUserStore()



const email = ref('')
const password = ref('')
const showPassword = ref(false)
const isLoading = ref(false)
const showForgotModal = ref(false)
const forgotEmail = ref('')
const router = useRouter()

const handleLogin = async () => {
  isLoading.value = true
  try {
    await userStore.login(email.value, password.value)

    router.push('/dashboard')
  } catch (err) {
    console.error('Error de login:', err)
    alert('Correo o contraseña incorrectos')
  } finally {
    isLoading.value = false
  }
}


const handleGoogleLogin = () => {
  console.log('Google login attempt')
}

const handleForgotPassword = () => {
  console.log('Forgot password for:', forgotEmail.value)
  showForgotModal.value = false
  forgotEmail.value = ''
}
</script>

<style scoped>
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
* {
  -webkit-tap-highlight-color: transparent;
}
</style>
