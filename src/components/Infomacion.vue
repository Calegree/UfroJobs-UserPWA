<template>
    <div v-if="showInfo" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50">
    <div class="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold text-gray-900">¿Por qué UFRO Laboral?</h3>
          <button @click="showInfo = false" class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="space-y-4">
          <div class="flex items-start gap-4 p-4 bg-blue-50 rounded-2xl">
            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-900 mb-1">Ofertas exclusivas</h4>
              <p class="text-gray-600 text-sm">Accede a oportunidades laborales diseñadas específicamente para la
                comunidad UFRO</p>
            </div>
          </div>

          <div class="flex items-start gap-4 p-4 bg-purple-50 rounded-2xl">
            <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-900 mb-1">Conexión directa</h4>
              <p class="text-gray-600 text-sm">Conecta con empresas que buscan específicamente tu perfil profesional</p>
            </div>
          </div>

          <div class="flex items-start gap-4 p-4 bg-green-50 rounded-2xl">
            <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a12 12 0 0124 0v10z" />
              </svg>
            </div>
            <div>
              <h4 class="font-semibold text-gray-900 mb-1">Notificaciones personalizadas</h4>
              <p class="text-gray-600 text-sm">Recibe alertas sobre oportunidades que coincidan con tus intereses y
                perfil</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  showInfo: {
    type: Boolean,
    required: true
  }
});
const emit = defineEmits(['update:showInfo']);
import { computed } from 'vue';

const showInfo = computed({
  get: () => props.showInfo,
  set: (val: boolean) => emit('update:showInfo', val),
});

</script>