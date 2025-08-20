<!-- ContraseñaOlvidada.vue -->
<template>
  <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-3xl p-6 w-full max-w-sm">
      <h3 class="text-xl font-bold mb-4 text-gray-900">Recuperar contraseña</h3>
      <p class="text-gray-600 text-sm mb-6">Te enviaremos un enlace para restablecer tu contraseña</p>
      <input 
        v-model="email"
        type="email"
        placeholder="tu.correo@ufromail.cl"
        class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 mb-6 focus:ring-2 focus:ring-blue-500"
      >
      <div class="flex gap-3">
        <button 
          @click="$emit('update:showForgotModal', false)"
          class="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium"
        >
          Cancelar
        </button>
        <button 
          @click="submit"
          class="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-medium"
        >
          Enviar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  showForgotModal: Boolean,
  forgotEmail: String
})
const emits = defineEmits(['update:showForgotModal', 'forgotPassword', 'update:forgotEmail'])

const email = computed({
  get: () => props.forgotEmail,
  set: (value) => emits('update:forgotEmail', value)
})

const submit = () => {
  emits('forgotPassword')
}
</script>
