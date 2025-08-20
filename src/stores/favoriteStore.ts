// src/stores/savedStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

// (Opcional) Interfaz para tipar cada job guardado
export interface SavedJob {
  id: number
  title: string
  company: { name: string; logo: string | null }
  location: string
  salary: string | null
  tags: string[]
  publishedAt: Date
  savedAt: Date
  urgency: 'high' | 'medium' | 'low'
}

export const useSavedStore = defineStore('saved', () => {
  // Estado: arreglo reactive de ofertas guardadas
  const savedJobs = ref<SavedJob[]>([])

  // Acción: agregar una oferta a guardados (si no existe ya)
  function addToSaved(job: SavedJob) {
    const exists = savedJobs.value.findIndex(j => j.id === job.id) > -1
    if (!exists) {
      savedJobs.value.push({ ...job, savedAt: new Date() })
    }
  }

  // Acción: eliminar una oferta de guardados por su ID
  function removeFromSaved(jobId: number) {
    const idx = savedJobs.value.findIndex(j => j.id === jobId)
    if (idx > -1) {
      savedJobs.value.splice(idx, 1)
    }
  }

  // Acción: limpiar todos los guardados
  function clearAllSaved() {
    savedJobs.value = []
  }
  
  const isSaved = (jobId: number): boolean => {
    return savedJobs.value.some(job => job.id === jobId)
  }

  return {
    savedJobs,
    addToSaved,
    removeFromSaved,
    clearAllSaved,
    isSaved,
  }
})
