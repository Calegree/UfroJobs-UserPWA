<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div class="px-4 py-3">
        <div class="flex items-center justify-between">
          <button 
            @click="goBack"
            class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          
          <h1 class="text-lg font-semibold text-gray-900">Mis postulaciones</h1>
          
          <button 
            @click="showFilterModal = true"
            class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Status tabs -->
    <div class="bg-white border-b border-gray-200">
      <div class="px-4 py-3">
        <div class="flex gap-2 overflow-x-auto">
          <button
            v-for="status in statusTabs"
            :key="status.value"
            @click="activeStatus = status.value"
            :class="[
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
              activeStatus === status.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            ]"
          >
            {{ status.label }}
            <span v-if="status.count > 0" class="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
              {{ status.count }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="px-4 py-4 bg-blue-50 border-b border-blue-100">
      <div class="grid grid-cols-4 gap-4">
        <div class="text-center">
          <p class="text-lg font-bold text-blue-900">{{ totalApplications }}</p>
          <p class="text-xs text-blue-600">Total</p>
        </div>
        <div class="text-center">
          <p class="text-lg font-bold text-orange-600">{{ pendingApplications }}</p>
          <p class="text-xs text-orange-600">Pendientes</p>
        </div>
        <div class="text-center">
          <p class="text-lg font-bold text-green-600">{{ acceptedApplications }}</p>
          <p class="text-xs text-green-600">Aceptadas</p>
        </div>
        <div class="text-center">
          <p class="text-lg font-bold text-red-600">{{ rejectedApplications }}</p>
          <p class="text-xs text-red-600">Rechazadas</p>
        </div>
      </div>
    </div>

    <!-- Applications list -->
    <div class="px-4 py-4">
      <!-- Loading state -->
      <div v-if="isLoading" class="text-center py-16">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Cargando postulaciones...</p>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="text-center py-16">
        <svg class="w-16 h-16 text-red-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button 
          @click="loadApplications"
          class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Reintentar
        </button>
      </div>

      <!-- Empty state -->
      <div v-else-if="filteredApplications.length === 0" class="text-center py-16">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
        </svg>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">
          {{ activeStatus === 'all' ? 'No tienes postulaciones' : `No tienes postulaciones ${getStatusLabel(activeStatus).toLowerCase()}` }}
        </h3>
        <p class="text-gray-600 mb-6">
          {{ activeStatus === 'all' ? 'Comienza a postular a ofertas que te interesen' : 'Cambia el filtro para ver otras postulaciones' }}
        </p>
        <button 
          v-if="activeStatus === 'all'"
          @click="goToJobListings"
          class="px-6 py-3 bg-blue-600 text-white rounded-2xl font-medium"
        >
          Explorar ofertas
        </button>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="application in filteredApplications"
          :key="application.id"
          @click="openApplicationDetail(application)"
          class="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200 active:scale-98"
        >
          <!-- Application header -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-3 flex-1">
              <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                <img v-if="application.job.company.logo" :src="application.job.company.logo" :alt="application.job.company.name" class="w-full h-full object-cover">
                <span v-else class="text-gray-500 font-bold text-lg">{{ application.job.company.name.charAt(0) }}</span>
              </div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-900 text-base leading-tight">{{ application.job.title }}</h3>
                <p class="text-gray-600 text-sm">{{ application.job.company.name }}</p>
              </div>
            </div>
            
            <div class="flex items-center gap-2">
              <span :class="[
                'px-3 py-1 rounded-full text-xs font-medium',
                getStatusColor(application.status)
              ]">
                {{ getStatusLabel(application.status) }}
              </span>
            </div>
          </div>

          <!-- Application details -->
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <span>Postulado {{ formatDate(application.appliedAt) }}</span>
            </div>
            
            <div v-if="application.lastUpdate" class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Última actualización {{ formatDate(application.lastUpdate) }}</span>
            </div>
          </div>

          <!-- Progress indicator -->
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Progreso</span>
              <span class="text-sm text-gray-500">{{ application.progress }}%</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div 
                :class="[
                  'h-2 rounded-full transition-all duration-300',
                  application.status === 'accepted' ? 'bg-green-500' :
                  application.status === 'rejected' ? 'bg-red-500' :
                  application.status === 'interview' ? 'bg-blue-500' : 'bg-orange-500'
                ]"
                :style="{ width: application.progress + '%' }"
              ></div>
            </div>
          </div>

          <!-- Next steps -->
          <div v-if="application.nextStep" class="bg-blue-50 rounded-xl p-3 mb-3">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div>
                <p class="text-sm font-medium text-blue-900">Próximo paso</p>
                <p class="text-sm text-blue-700">{{ application.nextStep }}</p>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between pt-3 border-t border-gray-100">
            <div class="flex items-center gap-4 text-xs text-gray-500">
              <span>ID: #{{ application.id }}</span>
              <span>{{ application.job.location }}</span>
            </div>
            <button 
              @click.stop="openApplicationDetail(application)"
              class="text-blue-600 text-sm font-medium hover:text-blue-700"
            >
              Ver detalles
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Filter Modal -->
    <div v-if="showFilterModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50">
      <div class="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-900">Filtrar postulaciones</h3>
            <button 
              @click="showFilterModal = false"
              class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <div class="space-y-6">
            <!-- Date range -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">Período</label>
              <div class="grid grid-cols-2 gap-3">
                <input 
                  v-model="filters.dateFrom"
                  type="date" 
                  class="bg-gray-50 border-0 rounded-xl px-4 py-3"
                >
                <input 
                  v-model="filters.dateTo"
                  type="date" 
                  class="bg-gray-50 border-0 rounded-xl px-4 py-3"
                >
              </div>
            </div>

            <!-- Company -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">Empresa</label>
              <select v-model="filters.company" class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3">
                <option value="">Todas las empresas</option>
                <option v-for="company in uniqueCompanies" :key="company" :value="company">
                  {{ company }}
                </option>
              </select>
            </div>
          </div>

          <div class="flex gap-3 mt-8">
            <button 
              @click="clearFilters"
              class="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium"
            >
              Limpiar
            </button>
            <button 
              @click="applyFilters"
              class="flex-1 py-3 px-4 bg-blue-600 text-white rounded-2xl font-medium"
            >
              Aplicar filtros
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
    <BottomNav
      @showSavedJobs="showSavedJobs = true"
      @showApplications="showApplications = true"
      @showProfile="showProfile = true"
    />

</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useApplicationStore } from '../stores/applicationStore'
import { useUserStore } from '../stores/userStore'
import BottomNav from '../components/Dashboard/BottomNav.vue'

const router = useRouter()
const applicationStore = useApplicationStore()
const userStore = useUserStore()

// Estados de carga
const isLoading = ref(true)
const error = ref<string | null>(null)

// Variables para navegación
const showSavedJobs = ref(false)
const showApplications = ref(false)
const showProfile = ref(false)

// Applications data (se carga desde la API)
const applications = ref<any[]>([])

// UI state
const activeStatus = ref('all')
const showFilterModal = ref(false)

// Filters
const filters = ref({
  dateFrom: '',
  dateTo: '',
  company: ''
})

// Status tabs
const statusTabs = computed(() => [
  { value: 'all', label: 'Todas', count: applications.value.length },
  { value: 'pending', label: 'Pendientes', count: applications.value.filter(app => app.status === 'pending').length },
  { value: 'viewed', label: 'Vistas', count: applications.value.filter(app => app.status === 'viewed').length },
  { value: 'interview', label: 'Entrevistas', count: applications.value.filter(app => app.status === 'interview').length },
  { value: 'accepted', label: 'Aceptadas', count: applications.value.filter(app => app.status === 'accepted').length },
  { value: 'rejected', label: 'Rechazadas', count: applications.value.filter(app => app.status === 'rejected').length }
])

// Computed stats
const totalApplications = computed(() => applications.value.length)
const pendingApplications = computed(() => applications.value.filter(app => app.status === 'pending' || app.status === 'viewed').length)
const acceptedApplications = computed(() => applications.value.filter(app => app.status === 'accepted').length)
const rejectedApplications = computed(() => applications.value.filter(app => app.status === 'rejected').length)

// Filtered applications
const filteredApplications = computed(() => {
  let filtered = applications.value

  // Status filter
  if (activeStatus.value !== 'all') {
    filtered = filtered.filter(app => app.status === activeStatus.value)
  }

  // Date filter
  if (filters.value.dateFrom) {
    filtered = filtered.filter(app => app.appliedAt >= new Date(filters.value.dateFrom))
  }
  if (filters.value.dateTo) {
    filtered = filtered.filter(app => app.appliedAt <= new Date(filters.value.dateTo))
  }

  // Company filter
  if (filters.value.company) {
    filtered = filtered.filter(app => app.job.company.name === filters.value.company)
  }

  return filtered.sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime())
})

// Unique companies for filter
const uniqueCompanies = computed(() => {
  return [...new Set(applications.value.map(app => app.job.company.name))]
})

// Methods
const goBack = () => {
    router.push({ name: 'DashboardInicio' })

  console.log('Going back to dashboard')
}

const goToJobListings = () => {
  console.log('Going to job listings')
}

const openApplicationDetail = (application: any) => {
  console.log('Opening application detail for:', application.id)
}

const getStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Pendiente',
    viewed: 'Vista',
    interview: 'Entrevista',
    accepted: 'Aceptada',
    rejected: 'Rechazada'
  }
  return labels[status] || status
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    pending: 'bg-orange-100 text-orange-700',
    viewed: 'bg-purple-100 text-purple-700',
    interview: 'bg-blue-100 text-blue-700',
    accepted: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700'
  }
  return colors[status] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date: Date) => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) return 'hace 1 día'
  if (diffDays < 7) return `hace ${diffDays} días`
  return `hace ${Math.ceil(diffDays / 7)} semanas`
}

const clearFilters = () => {
  filters.value = {
    dateFrom: '',
    dateTo: '',
    company: ''
  }
}

const applyFilters = () => {
  showFilterModal.value = false
  console.log('Applying filters:', filters.value)
}

// Cargar postulaciones desde la API
const loadApplications = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }

  isLoading.value = true
  error.value = null

  try {
    const apiApplications = await applicationStore.fetchMyApplications(userStore.token)
    
    console.log('Postulaciones obtenidas:', apiApplications)
    
    // Transformar las postulaciones de la API al formato de la UI
    if (apiApplications && apiApplications.length > 0) {
      applications.value = apiApplications.map(app => ({
        id: app.id,
        job: {
          id: app.jobOffer?.id || 0,
          title: app.jobOffer?.title || 'Sin título',
          company: {
            name: app.jobOffer?.company || 'Sin empresa',
            logo: '/placeholder-company.png'
          },
          location: app.jobOffer?.location || 'Sin ubicación',
          salary: app.jobOffer?.salary ? `$${app.jobOffer.salary.toLocaleString('es-CL')}` : 'No especificado',
          type: app.jobOffer?.modality || 'No especificado'
        },
        status: app.status,
        appliedAt: new Date(app.applicationDate),
        lastUpdate: app.createdAt ? new Date(app.createdAt) : new Date(app.applicationDate),
        progress: getProgressByStatus(app.status),
        nextStep: getNextStepByStatus(app.status)
      }))
    } else {
      // Si no hay postulaciones, limpiar el array
      applications.value = []
    }
    
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al cargar postulaciones'
    console.error('Error al cargar postulaciones:', err)
  } finally {
    isLoading.value = false
  }
}

// Funciones auxiliares para determinar progreso y próximos pasos
const getProgressByStatus = (status: string): number => {
  const progressMap: Record<string, number> = {
    pending: 25,
    viewed: 40,
    interview: 60,
    accepted: 100,
    rejected: 100
  }
  return progressMap[status] || 25
}

const getNextStepByStatus = (status: string): string | null => {
  const nextStepMap: Record<string, string> = {
    pending: 'Esperando revisión de la empresa',
    viewed: 'Tu postulación ha sido vista',
    interview: 'Prepárate para la entrevista',
    accepted: '¡Felicitaciones! Has sido aceptado',
    rejected: 'Lo sentimos, no fuiste seleccionado'
  }
  return nextStepMap[status] || null
}

// Cargar postulaciones al montar
onMounted(async () => {
  await loadApplications()
})
</script>

<style scoped>
.active\:scale-98:active {
  transform: scale(0.98);
}
</style>
