<!-- src/components/Dashboard/SearchAndFilters.vue -->
<template>
  <div class="px-4 py-4 bg-white border-b border-gray-200">
    <!-- Barra de búsqueda -->
    <div class="relative mb-4">
      <input v-model="searchQueryLocal" type="text" placeholder="Buscar ofertas laborales..."
        class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3 pl-12 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white">
      <svg class="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none"
        stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>

    <!-- Chips de filtro rápido -->
    <FilterChips :activeFilters="activeFilters" @toggleFilter="filter => emit('toggleFilter', filter)" />

    <!-- Botón para abrir modal avanzado -->
    <div class="mt-2">
      <button @click="emit('openAdvancedFilters')"
        class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center gap-2">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
        Filtros avanzados
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">

import { watch, ref } from 'vue'
import FilterChips from './FilterChips.vue'


const props = defineProps<{
  modelValue: string
  activeFilters: string[]
}>()

const emit = defineEmits<{
  (e: 'update:searchQuery', value: string): void
  (e: 'toggleFilter', filter: string): void
  (e: 'openAdvancedFilters'): void
}>()

// Manejamos v-model:searchQuery con un ref local
const searchQueryLocal = ref(props.modelValue || '')
watch(searchQueryLocal, val => emit('update:searchQuery', val))
</script>
