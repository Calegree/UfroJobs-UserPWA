<!-- src/components/Dashboard/AdvancedFiltersModal.vue -->
<template>
  <div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50">
    <div class="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
      <div class="p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold text-gray-900">Filtros avanzados</h3>
          <button 
            @click="$emit('close')"
            class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <div class="space-y-6">
          <!-- Rango salarial -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Rango salarial</label>
            <div class="grid grid-cols-2 gap-3">
              <input 
                v-model="localFilters.salaryMin"
                type="number" 
                placeholder="Mínimo"
                class="bg-gray-50 border-0 rounded-xl px-4 py-3"
              >
              <input 
                v-model="localFilters.salaryMax"
                type="number" 
                placeholder="Máximo"
                class="bg-gray-50 border-0 rounded-xl px-4 py-3"
              >
            </div>
          </div>

          <!-- Ubicación -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Ubicación</label>
            <select v-model="localFilters.location" class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3">
              <option value="">Todas las ubicaciones</option>
              <option value="temuco">Temuco</option>
              <option value="santiago">Santiago</option>
              <option value="valparaiso">Valparaíso</option>
              <option value="concepcion">Concepción</option>
              <option value="remoto">Remoto</option>
            </select>
          </div>

          <!-- Tamaño de empresa -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Tamaño de empresa</label>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="size in ['Startup', 'Pequeña', 'Mediana', 'Grande']"
                :key="size"
                @click="toggleCompanySize(size)"
                :class="[
                  'py-3 px-4 rounded-xl text-sm font-medium transition-all',
                  localFilters.companySize.includes(size)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                ]"
              >
                {{ size }}
              </button>
            </div>
          </div>
        </div>

        <div class="flex gap-3 mt-8">
          <button 
            @click="clearAll"
            class="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium"
          >
            Limpiar
          </button>
          <button 
            @click="apply"
            class="flex-1 py-3 px-4 bg-blue-600 text-white rounded-2xl font-medium"
          >
            Aplicar filtros
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'

const props = defineProps<{
  filters: {
    salaryMin: string
    salaryMax: string
    location: string
    companySize: string[]
  }
}>()

const emit = defineEmits<{
  (e: 'updateFilters', newFilters: any): void
  (e: 'apply'): void
  (e: 'clear'): void
  (e: 'close'): void
}>()

// Creamos un objeto local (reactive) para editar sin mutar directamente la prop
const localFilters = reactive({
  salaryMin: props.filters.salaryMin,
  salaryMax: props.filters.salaryMax,
  location: props.filters.location,
  companySize: [...props.filters.companySize]
})

// Cada vez que cambie localFilters, emitimos hacia el padre:
watch(localFilters, (newVal) => {
  emit('updateFilters', { ...newVal })
}, { deep: true })

const toggleCompanySize = (size: string) => {
  const idx = localFilters.companySize.indexOf(size)
  if (idx > -1) localFilters.companySize.splice(idx, 1)
  else localFilters.companySize.push(size)
}

const clearAll = () => {
  localFilters.salaryMin = ''
  localFilters.salaryMax = ''
  localFilters.location = ''
  localFilters.companySize = []
  emit('clear')
}

const apply = () => {
  emit('apply')
}
</script>
