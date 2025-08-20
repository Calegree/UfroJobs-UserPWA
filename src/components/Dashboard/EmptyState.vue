<!-- src/components/Dashboard/EmptyState.vue -->
<template>
  <div class="text-center py-12">
    <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
    </svg>
    <h3 class="text-lg font-semibold text-gray-900 mb-2">No se encontraron ofertas</h3>
    <p class="text-gray-600 mb-4">Intenta ajustar tus filtros de búsqueda</p>
    <button 
      @click="$emit('clearFilters')"
      class="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium"
    >
      Limpiar filtros
    </button>
  </div>
</template>

<script setup lang="ts">

</script>
