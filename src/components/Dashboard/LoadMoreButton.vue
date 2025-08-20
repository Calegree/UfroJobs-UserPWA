<!-- src/components/Dashboard/LoadMoreButton.vue -->
<template>
  <div class="text-center py-4">
    <button 
      @click="$emit('loadMore')"
      class="px-6 py-3 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 transition-colors"
    >
      Cargar más ofertas
    </button>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  (e: 'loadMore'): void
}>()
</script>
