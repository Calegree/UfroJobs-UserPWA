<!-- src/components/Dashboard/JobCard.vue -->
<template>
  <div
    @click="emit('open', job)"
    class="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 active:scale-98"
  >
    <!-- Encabezado compañía y título -->
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
          <img v-if="job.company.logo" :src="job.company.logo" :alt="job.company.name" class="w-full h-full object-cover">
          <span v-else class="text-gray-500 font-bold text-lg">{{ job.company.name.charAt(0) }}</span>
        </div>
        <div class="flex-1">
          <h3 class="font-bold text-gray-900 text-base leading-tight">{{ job.title }}</h3>
          <p class="text-gray-600 text-sm">{{ job.company.name }}</p>
        </div>
      </div>
      
      <button 
        @click.stop="emit('toggleSave', job.id)"
        :class="[
          'w-8 h-8 rounded-full flex items-center justify-center transition-all',
          savedJobsStore.isSaved(job.id)
            ? 'bg-red-100 text-red-600'
            : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
        ]"
      >
        <svg class="w-4 h-4" :fill="savedJobsStore.isSaved(job.id) ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      </button>
    </div>

    <!-- Detalles (ubicación y salario) -->
    <div class="space-y-2 mb-4">
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <span>{{ job.location }}</span>
      </div>
      
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
        </svg>
        <span>{{ job.salary ?? 'Salario a convenir' }}</span>
      </div>
    </div>

    <!-- Etiquetas (tags) -->
    <div class="flex flex-wrap gap-2 mb-3">
      <span 
        v-for="tag in job.tags" 
        :key="tag"
        :class="['px-3 py-1 rounded-full text-xs font-medium', getTagColor(tag)]"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Pie de tarjeta: fecha, postulantes y urgencia -->
    <div class="flex items-center justify-between pt-3 border-t border-gray-100">
      <p class="text-xs text-gray-500">{{ formatDate(job.publishedAt) }}</p>
      <div class="flex items-center gap-2">
        <span class="text-xs text-gray-500">{{ job.applicants }} postulantes</span>
        <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
        <span :class="['text-xs font-medium', urgencyColor(job.urgency)]">
          {{ urgencyLabel(job.urgency) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SavedJob } from '../../stores/favoriteStore';
import { useSavedStore } from '../../stores/favoriteStore';
const savedJobsStore = useSavedStore()

defineProps<{
  job: any
  savedJobs: SavedJob[]
}>()

const emit = defineEmits<{
  (e: 'toggleSave', id: number): void
  (e: 'open', job: any): void
}>()

// ---------- Funciones auxiliares -------------
const getTagColor = (tag: string) => {
  const colors: Record<string,string> = {
    'React': 'bg-blue-100 text-blue-700',
    'JavaScript': 'bg-yellow-100 text-yellow-700',
    'Python': 'bg-green-100 text-green-700',
    'SQL': 'bg-purple-100 text-purple-700',
    'Java': 'bg-red-100 text-red-700',
    'Marketing': 'bg-pink-100 text-pink-700',
    'Práctica': 'bg-orange-100 text-orange-700',
    'Tiempo completo': 'bg-emerald-100 text-emerald-700',
    'Medio tiempo': 'bg-cyan-100 text-cyan-700',
    'Remoto': 'bg-indigo-100 text-indigo-700'
  }
  return colors[tag] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date: Date) => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'Hace 1 día'
  if (diffDays < 7) return `Hace ${diffDays} días`
  if (diffDays < 30) return `Hace ${Math.ceil(diffDays/7)} semanas`
  return `Hace ${Math.ceil(diffDays/30)} meses`
}

const urgencyColor = (urgency: string) => {
  return urgency === 'high' ? 'text-red-600'
       : urgency === 'medium' ? 'text-orange-600'
       : 'text-green-600'
}

const urgencyLabel = (urgency: string) => {
  return urgency === 'high'   ? 'Urgente'
       : urgency === 'medium'? 'Moderada'
       : 'Normal'
}
</script>
