<!-- src/components/Dashboard/StatsBar.vue -->
<template>
  <div class="px-4 py-3 bg-blue-50 border-b border-blue-100">
    <div class="flex items-center justify-between">
      <p class="text-sm text-blue-700">
        <span class="font-semibold">{{ count }}</span> ofertas encontradas
      </p>
      <button 
        @click="emit('toggleSort')" 
        class="flex items-center gap-2 text-sm text-blue-600 font-medium"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
        </svg>
        {{ sortOrder === 'newest' ? 'Más recientes' : 'Más antiguas' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  count: number
  sortOrder: string
}>()

const emit = defineEmits<{
  (e: 'toggleSort'): void
}>()
</script>
