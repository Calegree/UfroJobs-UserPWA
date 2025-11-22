<!-- src/views/ProfileView.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 1. Header -->
    <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div class="px-4 py-3 flex items-center justify-between">
        <button @click="goBack" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h1 class="text-lg font-semibold text-gray-900">Mi perfil</h1>
        <button @click="showSettings = true" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <svg
            class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="px-4 py-6 space-y-6">
      <!-- 2. Profile header -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <div class="flex items-center gap-4 mb-6">
          <div class="relative">
            <!-- Avatar: muestra las iniciales -->
            <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <span class="text-white font-bold text-2xl">{{ profile.initials }}</span>
            </div>
            <button
              @click="showPhotoOptions = true"
              class="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg"
            >
              <svg
                class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0118 7h1a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
          <div class="flex-1">
            <h2 class="text-xl font-bold text-gray-900">{{ profile.name }}</h2>
            <p class="text-sm text-gray-500">{{ profile.university }}</p>
            <div class="flex items-center gap-2 mt-2">
              <span class="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium">
                Perfil {{ profile.completeness }}% completo
              </span>
            </div>
          </div>
        </div>

        <!-- 2. Quick stats -->
        <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div class="text-center">
            <p class="text-lg font-bold text-gray-900">{{ profile.stats.applications }}</p>
            <p class="text-xs text-gray-500">Postulaciones</p>
          </div>
          <div class="text-center">
            <p class="text-lg font-bold text-gray-900">{{ profile.stats.interviews }}</p>
            <p class="text-xs text-gray-500">Entrevistas</p>
          </div>
          <div class="text-center">
            <p class="text-lg font-bold text-gray-900">{{ profile.stats.offers }}</p>
            <p class="text-xs text-gray-500">Ofertas</p>
          </div>
        </div>
      </div>

      <!-- 3. Información personal (editable en línea) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Información personal</h3>
          <button 
            @click="enablePersonalEdit = !enablePersonalEdit"
            class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
        </div>
        <div v-if="!enablePersonalEdit" class="space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-600">Email</span>
            <span class="text-gray-900">{{ profile.email }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Teléfono</span>
            <span class="text-gray-900">{{ profile.phone }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Ubicación</span>
            <span class="text-gray-900">{{ profile.location }}</span>
          </div>
        </div>
        <div v-else class="space-y-3">
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Email</label>
            <input 
              v-model="personalForm.email" 
              type="email"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Teléfono</label>
            <input 
              v-model="personalForm.phone"
              type="text"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Ubicación</label>
            <input 
              v-model="personalForm.location"
              type="text"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div class="flex justify-end mt-3">
            <button 
              @click="cancelPersonalEdit"
              class="px-4 py-2 mr-2 bg-gray-100 text-gray-700 rounded-lg"
            >
              Cancelar
            </button>
            <button 
              @click="savePersonalEdit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>

      <!-- 4. Información académica (editable en línea) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Información académica</h3>
          <button 
            @click="enableAcademicEdit = !enableAcademicEdit"
            class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
        </div>
        <div v-if="!enableAcademicEdit" class="space-y-3">
          
          <div class="flex justify-between">
            <span class="text-gray-600">Año de estudio</span>
            <span class="text-gray-900">{{ profile.academicYear }}</span>
          </div>
          
        </div>
        <div v-else class="space-y-3">
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Carrera</label>
           
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Año de estudio</label>
            <input 
              v-model="academicForm.academicYear"
              type="text"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Promedio</label>
            
          </div>
         
        </div>
      </div>

      <!-- 5. Habilidades (editable con “chips”) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Habilidades</h3>
          <button 
            @click="enableSkillsEdit = !enableSkillsEdit"
            class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
        </div>
        <div v-if="!enableSkillsEdit" class="flex flex-wrap gap-2">
          <span 
            v-for="skill in (profile.skills || [])" 
            :key="skill"
            class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
          >
            {{ skill }}
          </span>
        </div>
        <div v-else>
          <div class="flex flex-wrap gap-2 mb-3">
            <template v-for="(skill, idx) in skillsForm" :key="idx">
              <span 
                class="flex items-center gap-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium px-2 py-1"
              >
                {{ skill }}
                <button @click="removeSkill(idx)" class="hover:text-red-600">
                  &times;
                </button>
              </span>
            </template>
            <input 
              v-model="newSkill" 
              @keyup.enter="addSkill" 
              type="text" 
              placeholder="Agregar habilidad"
              class="py-1 px-2 border-b border-gray-300 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div class="flex justify-end">
            <button 
              @click="cancelSkillsEdit"
              class="px-4 py-2 mr-2 bg-gray-100 text-gray-700 rounded-lg"
            >
              Cancelar
            </button>
            <button 
              @click="saveSkillsEdit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>

      <!-- 6. CV (con botón para subir / reemplazar) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Curriculum Vitae</h3>
          <button 
            @click="triggerCVUpload"
            class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </button>
        </div>
        <div v-if="profile.cv" class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
          <svg class="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
            <path 
              d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"
            />
          </svg>
          <div class="flex-1">
            <p class="font-medium text-gray-900">{{ profile.cv.name }}</p>
            <p class="text-sm text-gray-500">
              {{ profile.cv.size }} • Subido {{ formatDate(profile.cv.uploadedAt) }}
            </p>
          </div>
          <button @click="viewCV" class="text-blue-600 text-sm font-medium">Ver</button>
        </div>
        <div v-else class="text-center py-6">
          <svg
            class="w-12 h-12 text-gray-300 mx-auto mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p class="text-gray-600 text-sm">No has subido tu CV</p>
        </div>
        <input 
          type="file" 
          accept=".pdf,.doc,.docx" 
          ref="cvInput" 
          class="hidden" 
          @change="onCVSelected"
        />
      </div>

      <!-- 7. Preferencias laborales (editable) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">Preferencias laborales</h3>
          <button 
            @click="enablePrefsEdit = !enablePrefsEdit"
            class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
        </div>
        <div v-if="!enablePrefsEdit" class="space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-600">Tipo de trabajo</span>
            <span class="text-gray-900">{{ profile.preferences?.jobType }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Modalidad</span>
            <span class="text-gray-900">{{ profile.preferences?.workMode }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Salario esperado</span>
            <span class="text-gray-900">{{ profile.preferences?.expectedSalary }}</span>
          </div>
        </div>
        <div v-else class="space-y-3">
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Tipo de trabajo</label>
            <select 
              v-model="prefsForm.jobType"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            >
              <option>Tiempo completo</option>
              <option>Medio tiempo</option>
              <option>Práctica</option>
            </select>
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Modalidad</label>
            <select 
              v-model="prefsForm.workMode"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            >
              <option>Híbrido</option>
              <option>Remoto</option>
              <option>Presencial</option>
            </select>
          </div>
          <div class="flex flex-col">
            <label class="text-gray-600 text-sm">Salario esperado</label>
            <input 
              v-model="prefsForm.expectedSalary"
              type="text"
              class="mt-1 p-2 border border-gray-200 rounded-lg focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div class="flex justify-end mt-3">
            <button 
              @click="cancelPrefsEdit"
              class="px-4 py-2 mr-2 bg-gray-100 text-gray-700 rounded-lg"
            >
              Cancelar
            </button>
            <button 
              @click="savePrefsEdit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>

      <!-- 8. Cuenta (botones de cambiar contraseña, exportar, cerrar sesión) -->
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Cuenta</h3>
        <div class="space-y-3">
          <button 
            @click="changePassword"
            class="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center gap-3">
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <span class="text-gray-900">Cambiar contraseña</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
          
          <button 
            @click="exportData"
            class="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center gap-3">
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span class="text-gray-900">Exportar mis datos</span>
            </div>
            <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
          
          <button 
            @click="logout"
            class="w-full flex items-center justify-between p-3 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
          >
            <div class="flex items-center gap-3">
              <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path 
                  stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span class="text-red-600">Cerrar sesión</span>
            </div>
            <svg class="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom navigation fijo (importa y usa tu componente) -->
    <BottomNav
      @showSavedJobs="showSavedJobs = true"
      @showApplications="showApplications = true"
      @showProfile="showProfile = true"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useProfileStore } from '../stores/profileStore'
import BottomNav from '../components/Dashboard/BottomNav.vue'

const router = useRouter()
const profileStore = useProfileStore()
const profile = profileStore.profile // reactive

// Variables para navegación inferior
const showSavedJobs = ref(false)
const showApplications = ref(false)
const showProfile = ref(false)

// Control de modales y edición
const showSettings = ref(false)
const showPhotoOptions = ref(false)

const enablePersonalEdit = ref(false)
const enableAcademicEdit = ref(false)
const enableSkillsEdit = ref(false)
const enablePrefsEdit = ref(false)

// Formularios temporales (para cada sección)
const personalForm = reactive({
  email: profile.email,
  phone: profile.phone,
  location: profile.location,
})

const academicForm = reactive({
  academicYear: profile.academicYear,
})

const skillsForm = ref<string[]>([...(profile.skills || [])]) 
const newSkill = ref('')

const prefsForm = reactive({
  jobType: profile.preferences?.jobType || '',
  workMode: profile.preferences?.workMode || '',
  expectedSalary: profile.preferences?.expectedSalary || '',
})

// Métodos de navegación
const goBack = () => router.back()

// 1. Guardar / Cancelar “Información personal”
function cancelPersonalEdit() {
  personalForm.email = profile.email
  personalForm.phone = profile.phone
  personalForm.location = profile.location
  enablePersonalEdit.value = false
}

function savePersonalEdit() {
  profileStore.updatePersonalInfo({
    name: profile.name, // el nombre no lo estamos editando aquí
    email: personalForm.email,
    phone: personalForm.phone,
    location: personalForm.location,
  })
  enablePersonalEdit.value = false
}

// // 2. Guardar / Cancelar “Información académica”
// function cancelAcademicEdit() {
//   academicForm.academicYear = profile.academicYear
//   enableAcademicEdit.value = false
// }

// function saveAcademicEdit() {
//   profileStore.updateAcademicInfo({
//     career: academicForm.career,
//     university: profile.university,
//     academicYear: academicForm.academicYear,
//     gpa: academicForm.gpa,
//   })
//   enableAcademicEdit.value = false
// }

// 3. Guardar / Cancelar “Habilidades”
function addSkill() {
  const s = newSkill.value.trim()
  if (s && !skillsForm.value.includes(s)) {
    skillsForm.value.push(s)
  }
  newSkill.value = ''
}

function removeSkill(idx: number) {
  skillsForm.value.splice(idx, 1)
}

function cancelSkillsEdit() {
  skillsForm.value = [...(profile.skills || [])]
  enableSkillsEdit.value = false
}

function saveSkillsEdit() {
  profileStore.updateSkills([...skillsForm.value])
  enableSkillsEdit.value = false
}

// 4. Subir / reemplazar CV
const cvInput = ref<HTMLInputElement>()
function triggerCVUpload() {
  cvInput.value?.click()
}


async function onCVSelected(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;

  // Opcional: Validar tamaño
  if (file.size > 10 * 1024 * 1024) { // 10MB
     alert(`El archivo ${file.name} es demasiado grande (Máx 10MB).`);
     // Limpiar input para re-selección
     if (cvInput.value) cvInput.value.value = ''; 
     return;
  }
  
  // 1. Crear nombre único (podrías incluir userId si lo tienes)
  const uniqueFileName = `cvs/${profile.id || 'user'}-${Date.now()}-${file.name}`;
  console.log('Intentando subir:', uniqueFileName);

  try {
    // 2. Pedir URL de subida al backend
    // Asegúrate de enviar el token de autenticación en esta llamada (usa tu store o interceptor)
    const presignedUrlResponse = await fetch('/s3/presigned-upload-url', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${your_jwt_token}` // ¡IMPORTANTE!
      },
      body: JSON.stringify({ fileName: uniqueFileName }),
    });

    if (!presignedUrlResponse.ok) throw new Error('No se pudo obtener la URL de subida.');
    const { url: presignedUrl } = await presignedUrlResponse.json();
    console.log('URL de subida obtenida:', presignedUrl);

    // 3. Subir el archivo directamente a Minio
    const uploadResponse = await fetch(presignedUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type },
    });

    if (!uploadResponse.ok) throw new Error(`Falló la subida a S3. Status: ${uploadResponse.status}`);
    console.log('Archivo subido a S3 exitosamente.');

    // 4. Actualizar el perfil del usuario en el backend con la clave S3
    // Asegúrate de enviar el token de autenticación
    const updateProfileResponse = await fetch('/users/me/cv', {
      method: 'PATCH',
      headers: { 
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${your_jwt_token}` // ¡IMPORTANTE!
      },
      body: JSON.stringify({ cvKey: uniqueFileName }),
    });

    if (!updateProfileResponse.ok) throw new Error('No se pudo actualizar la clave del CV en el perfil.');
    console.log('Perfil actualizado con la nueva clave del CV.');
    
    // 5. Actualizar el estado local en Pinia/Vuex (¡IMPORTANTE!)
    // Esto hará que la UI refleje el nuevo CV sin recargar
    const updatedCVInfo = {
        name: uniqueFileName, // O podrías querer mostrar file.name aquí
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
        uploadedAt: new Date(),
    };
    profileStore.uploadCV(updatedCVInfo); // Necesitarás crear este método en tu store
    
    alert('CV subido y perfil actualizado exitosamente!');

  } catch (error) {
    console.error('Error al subir CV:', error);
  } finally {
     // Limpiar input para permitir re-selección del mismo archivo si falla
     if (cvInput.value) cvInput.value.value = ''; 
  }
}

// ... resto del script setup ...

// 5. Guardar / Cancelar “Preferencias laborales”
function cancelPrefsEdit() {
  prefsForm.jobType = profile.preferences?.jobType || ''
  prefsForm.workMode = profile.preferences?.workMode || ''
  prefsForm.expectedSalary = profile.preferences?.expectedSalary || ''
  enablePrefsEdit.value = false
}

function savePrefsEdit() {
  profileStore.updatePreferences({
    jobType: prefsForm.jobType,
    workMode: prefsForm.workMode,
    expectedSalary: prefsForm.expectedSalary,
  })
  enablePrefsEdit.value = false
}

// 6. Cuenta: acciones simples
function changePassword() {
  console.log('Cambiando contraseña…')
}
function exportData() {
  console.log('Exportando datos…')
}
function logout() {
  console.log('Cerrando sesión…')
}

// Método para ver el CV
function viewCV() {
  if (profile.cv) {
    console.log('Abriendo CV:', profile.cv.name);
    
  } else {
    alert('No tienes un CV subido.')
  }
}

// Helper: formatear fechas
const formatDate = (date: Date) => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  if (diffDays === 1) return 'hace 1 día'
  if (diffDays < 7) return `hace ${diffDays} días`
  return `hace ${Math.ceil(diffDays / 7)} semanas`
}

// Método para asignar color a un tag

</script>

<style scoped>
.safe-area-pb {
  padding-bottom: env(safe-area-inset-bottom);
}
.active\:scale-98:active {
  transform: scale(0.98);
}
::-webkit-scrollbar {
  width: 0px;
  background: transparent;
}
</style>
