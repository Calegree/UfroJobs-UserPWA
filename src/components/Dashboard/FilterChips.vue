<!-- src/components/Dashboard/FilterChips.vue -->
<template>
  <div class="flex gap-2 overflow-x-auto pb-2">
    <button
      v-for="filter in allFilters"
      :key="filter.value"
      @click="emit('toggleFilter', filter.value)"
      :class="[
  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
  isActive(filter.value) ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
]"

    >
      {{ filter.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  activeFilters: string[]
}>()

const allFilters = [
  { label: 'Todas', value: 'all' },
  { label: 'Prácticas', value: 'practica' },
  { label: 'Tiempo completo', value: 'tiempo-completo' },
  { label: 'Medio tiempo', value: 'part-time' },
  { label: 'Remoto', value: 'remoto' }
]
const emit = defineEmits<{
  (e: 'toggleFilter', filter: string): void
}>()
function isActive(value: string): boolean {
  console.log('Checking active filter:', value, props.activeFilters)
  if (value === 'all') {
    return props.activeFilters.includes('all')
  }
  return props.activeFilters.includes(value)
}

</script>
