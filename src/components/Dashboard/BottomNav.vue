<!-- src/components/Dashboard/BottomNav.vue -->
<template>
  <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-pb ">
    <div class="flex justify-around">
      <!-- Botón "Inicio" -->
      <router-link
        :to="{ name: 'DashboardInicio' }"
        class="flex flex-col items-center gap-1 py-2 px-3"
        :class="isActiveRoute('DashboardInicio') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'"
      >
        <svg class="w-6 h-6" :fill="isActiveRoute('DashboardInicio') ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
        <span class="text-xs font-medium">Inicio</span>
      </router-link>

      <!-- Botón "Guardados" -->
      <router-link
        :to="{ name: 'TrabajosGuardados' }"
        class="flex flex-col items-center gap-1 py-2 px-3"
        :class="isActiveRoute('TrabajosGuardados') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'"
      >
        <svg class="w-6 h-6" :fill="isActiveRoute('TrabajosGuardados') ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
        <span class="text-xs font-medium">Guardados</span>
      </router-link>

      <!-- Botón "Postulaciones" -->
      <router-link
        :to="{ name: 'Postulaciones' }"
        class="flex flex-col items-center gap-1 py-2 px-3"
        :class="isActiveRoute('Postulaciones') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
        <span class="text-xs font-medium">Postulaciones</span>
      </router-link>

      <!-- Botón "Perfil" -->
      <router-link
        :to="{ name: 'Perfil' }"
        class="flex flex-col items-center gap-1 py-2 px-3"
        :class="isActiveRoute('Perfil') ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
        <span class="text-xs font-medium">Perfil</span>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

// Helper que compara el nombre de la ruta actual con la que le pasemos
const isActiveRoute = (name: string) => {
  return route.name === name
}
</script>

<style scoped>
.safe-area-pb {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
