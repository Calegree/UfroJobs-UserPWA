<!-- src/views/OfferDetail.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Loading state -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <svg class="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="text-gray-600">Cargando oferta...</p>
      </div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="flex items-center justify-center min-h-screen px-4">
      <div class="text-center">
        <svg class="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <h2 class="text-xl font-bold text-gray-900 mb-2">Error al cargar la oferta</h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button @click="loadJobData" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Reintentar</button>
      </div>
    </div>

    <!-- Content loaded -->
    <template v-else>
      <!-- 1. Header -->
      <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div class="px-4 py-3">
        <div class="flex items-center justify-between">
          <!-- Botón de volver atrás -->
          <button
            @click="goBack"
            class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <svg
              class="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <h1 class="text-lg font-semibold text-gray-900">Detalle de oferta</h1>

          <!-- Botón “guardar/favorito” -->
          <button
            @click="toggleSaveJob"
            :class="[
              'w-10 h-10 rounded-full flex items-center justify-center transition-all',
              isSaved ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'
            ]"
          >
            <svg
              class="w-5 h-5"
              :fill="isSaved ? 'currentColor' : 'none'"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 2. Contenido principal: detalle de la oferta -->
    <div v-if="job" class="px-4 py-6 space-y-6">
      <!-- 2.1). Información principal de la empresa y título -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <div class="flex items-start gap-4 mb-4">
          <div class="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
            <img
              v-if="job.company.logo"
              :src="job.company.logo"
              :alt="job.company.name"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-gray-500 font-bold text-xl">
              {{ job.company.name.charAt(0) }}
            </span>
          </div>
          <div class="flex-1">
            <h2 class="text-xl font-bold text-gray-900 mb-1">{{ job.title }}</h2>
            <p class="text-gray-600 mb-2">{{ job.company.name }}</p>
            <div class="flex items-center gap-4 text-sm text-gray-500">
              <div class="flex items-center gap-1">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{{ job.location }}</span>
              </div>
              <div class="flex items-center gap-1">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{{ formatDate(job.publishedAt) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 2.2) Tags -->
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="tag in job.tags"
            :key="tag"
            :class="['px-3 py-1 rounded-full text-xs font-medium', getTagColor(tag)]"
          >
            {{ tag }}
          </span>
        </div>

        <!-- 2.3) Estadísticas rápidas -->
        <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div class="text-center">
            <p class="text-lg font-bold text-gray-900">{{ job.applicants }}</p>
            <p class="text-xs text-gray-500">Postulantes</p>
          </div>
          <div class="text-center">
            <p class="text-lg font-bold text-gray-900">{{ job.salary || 'A convenir' }}</p>
            <p class="text-xs text-gray-500">Salario</p>
          </div>
          <div class="text-center">
           
            <p class="text-xs text-gray-500">Prioridad</p>
          </div>
        </div>
      </div>

      <!-- 2.4) Descripción -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Descripción del puesto</h3>
        <div class="prose prose-sm text-gray-600 space-y-3">
          <p>{{ job.description }}</p>
        </div>
      </div>

      <!-- 2.5) Requisitos -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Requisitos</h3>
        <ul class="space-y-2">
          <li
            v-for="requirement in job.requirements"
            :key="requirement"
            class="flex items-start gap-3"
          >
            <svg
              class="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
            <span class="text-gray-600">{{ requirement }}</span>
          </li>
        </ul>
      </div>

      <!-- 2.6) Beneficios -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Beneficios</h3>
        <div class="grid grid-cols-2 gap-3">
          <div
            v-for="benefit in job.benefits"
            :key="benefit"
            class="flex items-center gap-3 p-3 bg-blue-50 rounded-xl"
          >
            <svg
              class="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span class="text-sm text-gray-700">{{ benefit }}</span>
          </div>
        </div>
      </div>

      <!-- 2.7) Información de la empresa -->
      <div class="bg-white rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Sobre la empresa</h3>
        <p class="text-gray-600 mb-4">{{ job.company.description }}</p>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4 text-sm text-gray-500">
            <span>{{ job.company.size }} empleados</span>
            <span>{{ job.company.industry }}</span>
          </div>
          <button
            @click="viewCompanyProfile"
            class="text-blue-600 text-sm font-medium"
          >
            Ver perfil completo
          </button>
        </div>
      </div>
    </div>

    <!-- 3. Botón “Postular” fijo abajo -->
    <div
      class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-area-pb"
    >
      <button
        @click="showApplicationModal = true"
        :disabled="hasApplied"
        :class="[
          'w-full py-4 rounded-2xl font-semibold text-white transition-all',
          hasApplied
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg'
        ]"
      >
        {{ hasApplied ? 'Ya postulaste a esta oferta' : 'Postular ahora' }}
      </button>
    </div>

    <!-- 4. Modal de postulación -->
    <div
      v-if="showApplicationModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50"
    >
      <div class="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-gray-900">
              Postular a {{ job?.title }}
            </h3>
            <button
              @click="showApplicationModal = false"
              class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <form @submit.prevent="submitApplication" class="space-y-6">
            <!-- Carta de presentación -->
            <!-- <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-2"
                >Carta de presentación</label
              >
              <textarea
                v-model="application.coverLetter"
                rows="4"
                placeholder="Cuéntanos por qué eres el candidato ideal para este puesto..."
                class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div> -->

            <!-- CV upload -->
                       <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Curriculum Vitae</label>
              <div class="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                </svg>
                <p class="text-gray-600 mb-2">Arrastra tu CV aquí o haz clic para seleccionar</p>
                <input type="file" accept=".pdf,.doc,.docx" class="hidden" ref="cvInputRef">
                <button 
                  type="button"
                  @click="cvInputRef?.click()"
                  class="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium"
                >
                  Seleccionar archivo
                </button>
              </div>
            </div>

            <!-- Información adicional -->
            <!-- <div>
              <label
                class="block text-sm font-medium text-gray-700 mb-2"
                >Información adicional (opcional)</label
              >
              <textarea
                v-model="application.additionalInfo"
                rows="3"
                placeholder="Información adicional que consideres relevante..."
                class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div> -->

            <!-- Botones de envío/cancelar -->
            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="showApplicationModal = false"
                class="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="flex-1 py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-medium disabled:opacity-50"
              >
                {{ isSubmitting ? 'Enviando...' : 'Enviar postulación' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useJobStore } from '../stores/jobStore'
import { useSavedStore } from '../stores/favoriteStore'
import { useApplicationStore } from '../stores/applicationStore'
import { useUserStore } from '../stores/userStore'
import { useRouter, useRoute } from 'vue-router'

// ------------- Props y Setup -------------
const route = useRoute()
const router = useRouter()
const jobStore = useJobStore()
const savedStore = useSavedStore()
const applicationStore = useApplicationStore()
const userStore = useUserStore()

// El ID de la oferta se recibe por la ruta: /jobs/:id
const jobId = Number(route.params.id)

// Estados de carga
const isLoading = ref(true)
const error = ref<string | null>(null)

// ------------- Obtenemos la oferta real desde el store -------------
const job = computed(() => {
  return jobStore.getJobById(jobId)
})

// Función para cargar datos de la oferta desde la API
const loadJobData = async () => {
  isLoading.value = true
  error.value = null
  
  try {
    await jobStore.fetchJobById(jobId)
  } catch (err: any) {
    error.value = err.response?.data?.message || 'No se pudo cargar la oferta'
    console.error('Error al cargar oferta:', err)
  } finally {
    isLoading.value = false
  }
}

// ------------- Estado reactividad -------------
const isSaved = computed(() => {
  // true si el array savedJobs contiene este ID
  return savedStore.isSaved(jobId)
})

const hasApplied = ref(false)
const showApplicationModal = ref(false)
const isSubmitting = ref(false)

const cvInputRef = ref<HTMLInputElement>()

// ------------- Métodos -------------
const goBack = () => {
  router.back()
}


async function toggleSaveJob() {
  if (!job.value || !userStore.token) return

  try {
    if (isSaved.value) {
      // Si ya estaba guardada → la quitamos
      await savedStore.removeFromSaved(jobId, userStore.token)
      jobStore.toggleSaveJob(jobId)
    } else {
      // Si no estaba guardada → la agregamos
      await savedStore.addToSaved(jobId, userStore.token)
      jobStore.toggleSaveJob(jobId)
    }
  } catch (err) {
    console.error('Error al guardar/quitar favorito:', err)
    alert('Error al actualizar favoritos. Intenta nuevamente.')
  }
}
const viewCompanyProfile = () => {
  console.log('Viewing company profile for:', job.value?.company.name)
  // Podrías hacer: router.push(`/company/${job.value.company.name}`)
}

const submitApplication = async () => {
  if (!userStore.token) {
    alert('Debes iniciar sesión para postular')
    router.push('/login')
    return
  }

  // Verificar que el usuario tenga un CV cargado
  if (!userStore.user?.cvKey) {
    alert('Debes subir tu CV en tu perfil antes de postular a una oferta')
    router.push('/perfil')
    return
  }

  isSubmitting.value = true
  try {
    // Obtener el cvKey del usuario
    const cvKey = userStore.user.cvKey
    
    // Crear la postulación
    const applicationData = {
      jobOfferId: jobId,
      cvKey: cvKey
    }
    
    const newApplication = await applicationStore.createApplication(
      applicationData,
      userStore.token
    )
    
    console.log('Postulación creada:', newApplication)
    
    // Marcar como postulado
    hasApplied.value = true
    showApplicationModal.value = false
    
    // Mostrar mensaje de éxito
    alert('¡Postulación enviada exitosamente!')
    
  } catch (err: any) {
    const errorMessage = Array.isArray(err.response?.data?.message) 
      ? err.response.data.message.join(', ')
      : err.response?.data?.message || 'Error al enviar la postulación'
    alert(errorMessage)
    console.error('Error al postular:', err.response?.data)
  } finally {
    isSubmitting.value = false
  }
}

const getTagColor = (tag: string) => {
  const colors: Record<string, string> = {
    React: 'bg-blue-100 text-blue-700',
    JavaScript: 'bg-yellow-100 text-yellow-700',
    'Tiempo completo': 'bg-emerald-100 text-emerald-700'
  }
  return colors[tag] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date: Date) => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 1) return 'Hace 1 día'
  if (diffDays < 7) return `Hace ${diffDays} días`
  return `Hace ${Math.ceil(diffDays / 7)} semanas`
}

// Cargar datos al montar el componente
onMounted(async () => {
  await loadJobData()
})
</script>

<style scoped>
.safe-area-pb {
  padding-bottom: env(safe-area-inset-bottom);
}

/* Para el botón activo al apretar */
.active\:scale-98:active {
  transform: scale(0.98);
}

/* Ocultar scrollbar si hay contenedor con overflow */
::-webkit-scrollbar {
  width: 0px;
  background: transparent;
}
</style>
