<template>
  <div class="px-6 pt-16 pb-8">
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-3">
        <div
          class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
          <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
        </div>
        <div>
          <h1 class="text-white text-xl font-bold">UFRO</h1>
          <p class="text-white/80 text-sm">Laboral</p>
        </div>
      </div>

      <button @click="showInfo = !showInfo"
        class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
    </div>

    <div class="text-center mb-8">
      <h2 class="text-white text-2xl font-bold mb-3">
        ¡Bienvenido de vuelta!
      </h2>
      <p class="text-white/80 text-base">
        Accede a tu plataforma laboral universitaria
      </p>
    </div>
  </div>

  
<Infomacion :showInfo="showInfo" @update:showInfo="showInfo = $event" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Infomacion from './Infomacion.vue';

const showInfo = ref(false)

</script>