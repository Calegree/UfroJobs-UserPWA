// src/stores/savedStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

// Interfaz para la respuesta de la API
export interface FavoriteResponse {
  id: number
  createdAt: string
  jobOffer: {
    id: number
    title: string
    company: string
    location: string
    salary: string
    modality: string
    tags: string[]
    publishedAt: string
    description: string
    requirements: string[]
    state: string
  }
}

// Interfaz para el job guardado (UI)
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
  const apiUrl = import.meta.env.VITE_API_URL
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not defined in the environment variables')
  }

  // Estado: arreglo reactive de ofertas guardadas
  const savedJobs = ref<SavedJob[]>([])

  // Transformar respuesta de la API al formato UI
  const transformFavoriteToSavedJob = (favorite: FavoriteResponse): SavedJob => {
    return {
      id: favorite.jobOffer.id,
      title: favorite.jobOffer.title,
      company: { name: favorite.jobOffer.company, logo: null },
      location: favorite.jobOffer.location,
      salary: favorite.jobOffer.salary,
      tags: favorite.jobOffer.tags,
      publishedAt: new Date(favorite.jobOffer.publishedAt),
      savedAt: new Date(favorite.createdAt),
      urgency: 'medium' // Por defecto, podrías calcularlo según la fecha
    }
  }

  // Obtener favoritos desde la API
  const fetchFavorites = async (token: string) => {
    try {
      const res = await axios.get<FavoriteResponse[]>(
        `${apiUrl}/favorites`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      savedJobs.value = res.data.map(transformFavoriteToSavedJob)
      
      return savedJobs.value
    } catch (err: any) {
      console.error('Error al obtener favoritos:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Agregar una oferta a favoritos (POST a la API)
  const addToSaved = async (jobOfferId: number, token: string) => {
    try {
      const res = await axios.post(
        `${apiUrl}/favorites`,
        { jobOfferId },
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      )

      // Agregar al estado local
      const newSavedJob = transformFavoriteToSavedJob(res.data)
      const exists = savedJobs.value.findIndex(j => j.id === jobOfferId) > -1
      if (!exists) {
        savedJobs.value.push(newSavedJob)
      }

      return res.data
    } catch (err: any) {
      console.error('Error al agregar favorito:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Eliminar una oferta de favoritos (DELETE de la API)
  const removeFromSaved = async (jobId: number, token: string) => {
    try {
      await axios.delete(
        `${apiUrl}/favorites/${jobId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      // Remover del estado local
      const idx = savedJobs.value.findIndex(j => j.id === jobId)
      if (idx > -1) {
        savedJobs.value.splice(idx, 1)
      }
    } catch (err: any) {
      console.error('Error al eliminar favorito:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Limpiar todos los guardados
  const clearAllSaved = () => {
    savedJobs.value = []
  }
  
  // Verificar si un trabajo está guardado
  const isSaved = (jobId: number): boolean => {
    return savedJobs.value.some(job => job.id === jobId)
  }

  return {
    savedJobs,
    fetchFavorites,
    addToSaved,
    removeFromSaved,
    clearAllSaved,
    isSaved,
  }
})
