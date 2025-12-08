<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header idéntico a antes… -->
    <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div class="px-4 py-3">
        <div class="flex items-center justify-between">
          <button @click="goBack" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <h1 class="text-lg font-semibold text-gray-900">Ofertas guardadas</h1>
          <button @click="showSortOptions = true" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="px-4 py-4 bg-blue-50 border-b border-blue-100">
      <div class="flex items-center justify-between">
        <p class="text-sm text-blue-700">
          <span class="font-semibold">{{ savedStore.savedJobs.length }}</span> ofertas guardadas
        </p>
        <button 
          v-if="savedStore.savedJobs.length > 0"
          @click="showClearConfirm = true"
          class="text-sm text-red-600 font-medium"
        >
          Limpiar todo
        </button>
      </div>
    </div>

    <!-- Saved jobs list -->
    <div class="px-4 py-4">
      <div v-if="savedStore.savedJobs.length === 0" class="text-center py-16">
        <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">No tienes ofertas guardadas</h3>
        <p class="text-gray-600 mb-6">Guarda ofertas que te interesen para revisarlas más tarde</p>
        <button 
          @click="goToJobListings"
          class="px-6 py-3 bg-blue-600 text-white rounded-2xl font-medium"
        >
          Explorar ofertas
        </button>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="job in sortedSavedJobs"
          :key="job.id"
          class="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200"
        >
          <!-- Job header -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex items-center gap-3 flex-1">
              <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                <img 
                  v-if="job.company.logo" 
                  :src="job.company.logo" 
                  :alt="job.company.name" 
                  class="w-full h-full object-cover"
                >
                <span 
                  v-else 
                  class="text-gray-500 font-bold text-lg"
                >
                  {{ job.company.name.charAt(0) }}
                </span>
              </div>
              <div class="flex-1">
                <h3 class="font-bold text-gray-900 text-base leading-tight">{{ job.title }}</h3>
                <p class="text-gray-600 text-sm">{{ job.company.name }}</p>
              </div>
            </div>
            
            <div class="flex items-center gap-2">
              <button 
                @click="removeFromSaved(job.id)"
                class="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
              <button 
                @click="openJobDetail(job)"
                class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Job details -->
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
              <span>{{ job.salary || 'Salario a convenir' }}</span>
            </div>
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-3">
            <span 
              v-for="tag in job.tags.slice(0, 3)" 
              :key="tag"
              class="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
            >
              {{ tag }}
            </span>
            <span v-if="job.tags.length > 3" class="px-2 py-1 bg-gray-100 text-gray-500 rounded-lg text-xs">
              +{{ job.tags.length - 3 }} más
            </span>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between pt-3 border-t border-gray-100">
            <p class="text-xs text-gray-500">Guardado {{ formatDate(job.savedAt) }}</p>
            <div class="flex items-center gap-4">
              <button 
                @click="quickApply(job)"
                class="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Postular
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sort Options Modal -->
    <div v-if="showSortOptions" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50">
      <div class="bg-white rounded-t-3xl w-full">
        <div class="p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-lg font-bold text-gray-900">Ordenar por</h3>
            <button 
              @click="showSortOptions = false"
              class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <div class="space-y-3">
            <button
              v-for="option in sortOptions"
              :key="option.value"
              @click="setSortOption(option.value as 'savedDate' | 'publishDate' | 'salary' | 'urgency' | 'company')"
              :class="[
                'w-full flex items-center justify-between p-4 rounded-xl transition-colors',
                currentSort === option.value ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50 hover:bg-gray-100'
              ]"
            >
              <span :class="currentSort === option.value ? 'text-blue-700 font-medium' : 'text-gray-700'">
                {{ option.label }}
              </span>
              <svg v-if="currentSort === option.value" class="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Clear Confirmation Modal -->
    <div v-if="showClearConfirm" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-3xl p-6 w-full max-w-sm">
        <h3 class="text-lg font-bold text-gray-900 mb-4">¿Limpiar todas las ofertas guardadas?</h3>
        <p class="text-gray-600 text-sm mb-6">Esta acción no se puede deshacer.</p>
        <div class="flex gap-3">
          <button 
            @click="showClearConfirm = false"
            class="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium"
          >
            Cancelar
          </button>
          <button 
            @click="clearAllSaved"
            class="flex-1 py-3 px-4 bg-red-600 text-white rounded-2xl font-medium"
          >
            Limpiar todo
          </button>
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
import { useSavedStore } from '../stores/favoriteStore'
import { useUserStore } from '../stores/userStore'
import BottomNav from '../components/Dashboard/BottomNav.vue'

const router = useRouter()
const savedStore = useSavedStore()
const userStore = useUserStore()

// Estados de carga
const isLoading = ref(true)
const error = ref<string | null>(null)

// Variables para navegación
const showSavedJobs = ref(false)
const showApplications = ref(false)
const showProfile = ref(false)

// UI state
const showSortOptions = ref(false)
const showClearConfirm = ref(false)
const currentSort = ref<'savedDate' | 'publishDate' | 'salary' | 'urgency' | 'company'>('savedDate')

// Sort options
const sortOptions = [
  { value: 'savedDate', label: 'Fecha guardado (más reciente)' },
  { value: 'publishDate', label: 'Fecha publicación' },
  { value: 'salary', label: 'Salario (mayor a menor)' },
  { value: 'urgency', label: 'Urgencia' },
  { value: 'company', label: 'Empresa (A-Z)' }
]

// Computed de ofertas guardadas ordenadas
const sortedSavedJobs = computed(() => {
  const lista = [...savedStore.savedJobs]
  
  switch (currentSort.value) {
    case 'savedDate':
      return lista.sort((a, b) => b.savedAt.getTime() - a.savedAt.getTime())
    case 'publishDate':
      return lista.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    case 'salary': {
      const parseSalary = (sal: string | null) => {
        if (!sal) return 0
        const match = sal.match(/\$([0-9.]+)/)
        return match ? parseFloat(match[1].replace(/\./g, '')) : 0
      }
      return lista.sort((a, b) => parseSalary(b.salary) - parseSalary(a.salary))
    }
    case 'urgency': {
      const order = { high: 3, medium: 2, low: 1 }
      return lista.sort((a, b) => order[b.urgency] - order[a.urgency])
    }
    case 'company':
      return lista.sort((a, b) => a.company.name.localeCompare(b.company.name))
    default:
      return lista
  }
})
console.log('sortedSavedJobs:', sortedSavedJobs.value);

// Cargar favoritos desde la API
const loadFavorites = async () => {
  if (!userStore.token) {
    router.push('/login')
    return
  }

  isLoading.value = true
  error.value = null

  try {
    await savedStore.fetchFavorites(userStore.token)
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al cargar favoritos'
    console.error('Error al cargar favoritos:', err)
  } finally {
    isLoading.value = false
  }
}

// Métodos
const goBack = () => router.back()
const goToJobListings = () => router.push({ name: 'DashboardInicio' })
const removeFromSaved = async (jobId: number) => {
  if (!userStore.token) return
  try {
    await savedStore.removeFromSaved(jobId, userStore.token)
  } catch (err) {
    console.error('Error al eliminar favorito:', err)
  }
}
const openJobDetail = (job: any) => console.log('Opening job detail for:', job.title)
const quickApply = (job: any) => console.log('Quick apply to:', job.title)
const setSortOption = (option: 'savedDate' | 'publishDate' | 'salary' | 'urgency' | 'company') => {
  currentSort.value = option
  showSortOptions.value = false
}
const clearAllSaved = () => {
  savedStore.clearAllSaved()
  showClearConfirm.value = false
}

const formatDate = (date: Date) => {
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  if (diffDays === 1) return 'hace 1 día'
  if (diffDays < 7) return `hace ${diffDays} días`
  return `hace ${Math.ceil(diffDays / 7)} semanas`
}

// Cargar favoritos al montar
onMounted(async () => {
  await loadFavorites()
})
</script>
