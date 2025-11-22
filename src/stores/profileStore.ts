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
  "id": 12,
  "name": "adsf",
  "email": "asdf@asdf",
  "password": "$2b$10$C9CQx7krRw/OhwHzydWjM.G4TVDWHSvRIvUwqoNjj9YvbUdZydusK",
  "phone": "123",
  "location": null,
  "career": "ingenieria-informatica",
  "academicYear": "4",
  "rut": "123",
  "skills": [
    "asdf",
    "asdf"
  ],
  "cvKey": null,
  "applications": [],
  "state": "activo",
  "createdAt": "2025-10-28T23:06:26.809Z",
  "role": "estudiante",
  "updatedAt": "2025-10-28T23:06:26.809Z"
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
