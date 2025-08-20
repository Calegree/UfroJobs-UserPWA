<!-- src/components/Dashboard/JobList.vue -->
<template>
  <div class="px-4 py-4 space-y-4">
    <!-- Si no hay ofertas filtradas -->
    <EmptyState 
      v-if="jobs.length === 0" 
      @clearFilters="emit('clearFilters')" 
    />

    <!-- Lista de JobCard -->
    <JobCard
      v-else
      v-for="job in jobs"
      :key="job.id"
      :job="job"
      :savedJobs="savedJobs"
      @toggleSave="emit('toggleSaveJob', $event)"
      @open="emit('openJobDetail', $event)"
    />

    <!-- Botón Cargar más -->
    <LoadMoreButton
      v-if="hasMoreJobs"
      @loadMore="emit('loadMore')"
    />
  </div>
</template>

<script setup lang="ts">
import type { SavedJob } from '../../stores/favoriteStore';
import EmptyState from './EmptyState.vue'
import JobCard from './JobCard.vue'
import LoadMoreButton from './LoadMoreButton.vue'

defineProps<{
  jobs: any[]
  savedJobs: SavedJob[]
  hasMoreJobs?: boolean
}>()

const emit = defineEmits<{
  (e: 'toggleSaveJob', jobId: number): void
  (e: 'openJobDetail', job: any): void
  (e: 'loadMore'): void
  (e: 'clearFilters'): void
}>()
</script>
