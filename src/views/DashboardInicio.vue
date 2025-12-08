<!-- src/views/DashboardView.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 1) Header -->
    <!-- <HeaderDashboard
      :student-name="user.studentName"
      :student-initials="user.studentInitials"
      :notification-count="user.notificationCount"
      @openNotifications="showNotifications = true"
      @openProfile="showProfile = true"
    /> -->

    <!-- 2) Search & Quick Filters -->
    <SearchAndFilters
      :model-value="filter.searchQuery"
      :active-filters="filter.activeFilters"
      @update:searchQuery="filter.searchQuery = $event"
      @toggleFilter="filter.toggleFilter"
      @openAdvancedFilters="showAdvancedFilters = true"
    />

    <!-- 3) Estadísticas -->
    <StatsBar
      :count="filter.filteredJobs.length"
      :sort-order="filter.sortOrder"
      @toggleSort="filter.toggleSortOrder"
    />

    <!-- 4) Lista de ofertas -->
    <JobList
      :jobs="filter.filteredJobs"
      :saved-jobs="savedStore.savedJobs"
      @toggleSaveJob="handleToggleSave"
      @openJobDetail="openJobDetail"
      @loadMore="jobStore.loadMoreJobs"
      @clearFilters="filter.clearAdvancedFilters"
    />

    <!-- 5) Navegación inferior -->
    <BottomNav
      @showSavedJobs="showSavedJobs = true"
      @showApplications="showApplications = true"
      @showProfile="showProfile = true"
    />

    <!-- 6) Modal de filtros avanzados -->
    <AdvancedFiltersModal
      v-if="showAdvancedFilters"
      :filters="filter.filters"
      :company-size="filter.filters.companySize"
      @updateFilters="filter.filters = $event"
      @apply="filter.applyAdvancedFilters"
      @clear="filter.clearAdvancedFilters"
      @toggleCompanySize="filter.filters.companySize = $event"
      @close="showAdvancedFilters = false"
    />

    <!-- (Opcional) Aquí podrías llamar <SavedView v-if="showSavedJobs" /> o un <NotificationsModal> -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { useJobStore } from '../stores/jobStore'
import { useFilterStore } from '../stores/filterStore'
import { useSavedStore } from '../stores/favoriteStore'

import SearchAndFilters from '../components/Dashboard/SearchAndFilters.vue'
import StatsBar from '../components/Dashboard/StatsBar.vue'
import JobList from '../components/Dashboard/JobList.vue'
import BottomNav from '../components/Dashboard/BottomNav.vue'
import AdvancedFiltersModal from '../components/Dashboard/AdvancedFiltersModal.vue'

const router = useRouter()
const user = useUserStore()
const jobStore = useJobStore()
const savedStore = useSavedStore()
const filter = useFilterStore()

const showProfile = ref(false)
const showAdvancedFilters = ref(false)
const showSavedJobs = ref(false)
const showApplications = ref(false)

// Navegar a detalle de oferta
const openJobDetail = (job: any) => {
  router.push({ name: 'DetalleOferta', params: { id: job.id } })
}

// Maneja el "toggle" de favoritos en ambas stores
async function handleToggleSave(jobId: number) {
  // 1) ¿Estaba guardado antes?
  if (!user.token) return

  const estabaGuardado = savedStore.isSaved(jobId)

  try {
    // 2) Actualizamos jobStore (añade/quita el ID)
    jobStore.toggleSaveJob(jobId)

    // 3) Si NO estaba, lo agregamos a savedStore con API
    if (!estabaGuardado) {
      await savedStore.addToSaved(jobId, user.token)
    } else {
      // 4) Si ya estaba guardado, lo quitamos de savedStore
      await savedStore.removeFromSaved(jobId, user.token)
    }
  } catch (err) {
    console.error('Error al guardar/quitar favorito:', err)
    // Revertir el cambio en jobStore si falla
    jobStore.toggleSaveJob(jobId)
  }
}

onMounted(async () => {
  try {
    // Cargar datos del usuario
    await user.loadUserData()
    
    // Cargar ofertas laborales desde la API
    await jobStore.fetchJobs()
    
    // Cargar favoritos si hay token
    if (user.token) {
      try {
        await savedStore.fetchFavorites(user.token)
      } catch (err) {
        console.error('Error al cargar favoritos:', err)
      }
    }
  } catch (err) {
    console.error('Error al cargar datos iniciales:', err)
  }
})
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
