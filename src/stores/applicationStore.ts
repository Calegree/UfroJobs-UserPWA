// src/stores/applicationStore.ts
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

export interface Application {
  id: number
  status: string
  applicationDate: string
  createdAt?: string
  cvUrl?: string
  user?: {
    id: number
    name: string
    email: string
  }
  jobOffer?: {
    id: number
    title: string
    company: string
    location?: string
    salary?: number
    modality?: string
  }
}

export interface CreateApplicationDto {
  jobOfferId: number
  cvKey?: string
}

export const useApplicationStore = defineStore('application', () => {
  const apiUrl = import.meta.env.VITE_API_URL
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not defined in the environment variables')
  }

  // Estado
  const applications = ref<Application[]>([])
  const currentApplication = ref<Application | null>(null)

  // Crear una nueva postulación
  const createApplication = async (data: CreateApplicationDto, token: string) => {
    try {
      const res = await axios.post(
        `${apiUrl}/applications`,
        data,
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      )

      // Agregar la aplicación al estado local
      applications.value.push(res.data)
      
      return res.data
    } catch (err: any) {
      console.error('Error al crear postulación:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Obtener una postulación por ID
  const fetchApplicationById = async (id: number, token: string) => {
    try {
      const res = await axios.get<Application>(
        `${apiUrl}/applications/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      currentApplication.value = res.data
      
      // Actualizar en el array si existe
      const index = applications.value.findIndex(app => app.id === id)
      if (index > -1) {
        applications.value[index] = res.data
      } else {
        applications.value.push(res.data)
      }

      return res.data
    } catch (err: any) {
      console.error('Error al obtener postulación:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Obtener todas las postulaciones del usuario
  const fetchMyApplications = async (token: string) => {
    try {
      const res = await axios.get<Application[]>(
        `${apiUrl}/applications/me`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      applications.value = res.data
      
      return res.data
    } catch (err: any) {
      console.error('Error al obtener postulaciones:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Eliminar una postulación
  const deleteApplication = async (id: number, token: string) => {
    try {
      const res = await axios.delete(
        `${apiUrl}/applications/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      // Remover del estado local
      const index = applications.value.findIndex(app => app.id === id)
      if (index > -1) {
        applications.value.splice(index, 1)
      }

      // Limpiar si es la aplicación actual
      if (currentApplication.value?.id === id) {
        currentApplication.value = null
      }

      return res.data
    } catch (err: any) {
      console.error('Error al eliminar postulación:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Limpiar estado
  const clearApplications = () => {
    applications.value = []
    currentApplication.value = null
  }

  return {
    applications,
    currentApplication,
    createApplication,
    fetchApplicationById,
    fetchMyApplications,
    deleteApplication,
    clearApplications
  }
})
