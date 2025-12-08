// src/stores/profileStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

// Interfaz opcional para tipar el perfil
interface CVInfo {
  name: string
  size: string
  uploadedAt: Date
}

// interface Preferences {
//   jobType: string
//   workMode: string
//   expectedSalary: string
// }

// interface Stats {
//   applications: number
//   interviews: number  
//   offers: number
// }

// interface Profile {
//   id: number
//   name: string
//   initials: string
//   email: string
//   phone: string
//   location: string
//   titles: string[]
//   university: string
//   academicYear: string
//   completeness: number
//   skills: string[]
//   cv: CVInfo | null
//   preferences: Preferences
// }

export const useProfileStore = defineStore('profile', () => {
  // Estado
  const profile = ref<any>({
    id: 1,
    name: 'Carlos Iturra',
    initials: 'CI',
    email: 'c.iturra@ufromail.cl',
    phone: '+56 9 8765 4321',
    location: 'Temuco, Chile',
    titles: ['Ingeniería en Informática','Ingeniería Civil', 'Administración de Empresas'],
    university: 'Universidad de La Frontera',
    academicYear: '4to año',
    completeness: 85,
    skills: ['JavaScript', 'Vue.js', 'Python', 'Node.js'],
    cv: { //minio s3 
      name: 'CV_Carlos_Iturra.pdf',
      size: '2.3 MB',
      uploadedAt: new Date('2025-01-10'),
    },
    preferences: {
      jobType: 'Tiempo completo',
      workMode: 'Híbrido',
      expectedSalary: '$800.000 - $1.200.000'
    },
    stats: {
      applications: 15,
      interviews: 3,
      offers: 1
    },
    status: 'active',
    createdAt: new Date('2025-01-01'),
    role: 'student',
  })

  // Acciones para modificar cada sección
  function updatePersonalInfo(newInfo: {
    name: string
    email: string
    phone: string
    location: string
  }) {
    profile.value.name = newInfo.name
    profile.value.email = newInfo.email
    profile.value.phone = newInfo.phone
    profile.value.location = newInfo.location
  }

  function updateAcademicInfo(newInfo: {
    career: string
    university: string
    academicYear: string
    gpa: string
  }) {
    profile.value.university = newInfo.university
    profile.value.academicYear = newInfo.academicYear
  }

  function updateSkills(newSkills: string[]) {
    profile.value.skills = newSkills
  }

  function uploadCV(file: CVInfo) {
    profile.value.cv = file
  }

  function updatePreferences(newPrefs: {
    jobType: string
    workMode: string
    expectedSalary: string
  }) {
    profile.value.preferences = { ...newPrefs }
  }

  function incrementStat(type: 'applications' | 'interviews' | 'offers', amount = 1) {
    profile.value.stats[type] += amount
  }

  function setCompleteness(percent: number) {
    profile.value.completeness = percent
  }

  return {
    profile,
    updatePersonalInfo,
    updateAcademicInfo,
    updateSkills,
    uploadCV,
    updatePreferences,
    incrementStat,
    setCompleteness,
  }
})
