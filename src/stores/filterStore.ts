// src/stores/filterStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFilterStore = defineStore('filters', () => {
  // --- Estado ---
  const searchQuery = ref('')
  const activeFilters = ref<string[]>(['all'])
  const sortOrder = ref<'newest' | 'oldest'>('newest')

  // Filtros avanzados
  const filters = ref({
    salaryMin: '',
    salaryMax: '',
    location: '',
    companySize: [] as string[]
  })

  // Esta función la usaremos fuera para filtrar el array total de jobs
  function applyAdvancedFilters() {
    // Cierra modal, etc. (la UI lo hará).
    console.log('Filtros avanzados aplicados:', filters.value)
  }

  function clearAdvancedFilters() {
    filters.value = { salaryMin: '', salaryMax: '', location: '', companySize: [] }
  }

  function toggleFilter(filter: string) {
    if (filter === 'all') {
      activeFilters.value = ['all']
    } else {
      const idxAll = activeFilters.value.indexOf('all')
      if (idxAll > -1) activeFilters.value.splice(idxAll, 1)

      const idx = activeFilters.value.indexOf(filter)
      if (idx > -1) {
        activeFilters.value.splice(idx, 1)
      } else {
        activeFilters.value.push(filter)
      }

      if (activeFilters.value.length === 0) {
        activeFilters.value = ['all']
      }
    }
  }

  function toggleSortOrder() {
    sortOrder.value = sortOrder.value === 'newest' ? 'oldest' : 'newest'
  }

  // Este getter devuelve el array filtrado y ordenado a partir del array completo
  const filteredJobs = computed((/* ): Job[] => { */) => {
    // Nota: para poder filtrar, importaremos `useJobStore` dentro del getter
    const jobStore = useJobStore()
    let arr = jobStore.jobs.slice() // clonamos
    // 1) Filtrado por búsqueda
    // if (searchQuery.value) {
    //   const q = searchQuery.value.toLowerCase()
    //   arr = arr.filter(job =>
    //     job.title.toLowerCase().includes(q) ||
    //     job.company.name.toLowerCase().includes(q) ||
    //     job.tags.some(tag => tag.toLowerCase().includes(q))
    //   )
    // }
    // 2) Filtrado por tipo
    // if (!activeFilters.value.includes('all')) {
    //   arr = arr.filter(job =>
    //     job.tags.some(tag => activeFilters.value.includes(tag.toLowerCase()))
    //   )
    // }
    // 3) Filtros avanzados: salary, location, companySize
    if (filters.value.salaryMin) {
      const min = parseFloat(filters.value.salaryMin)
      arr = arr.filter(job => {
        if (!job.salary) return false
        // Asumamos formato “$800.000 - $1.200.000”, extraigamos solo el número mayor
        const nums = job.salary.match(/\d+/g)
        if (!nums) return false
        const maxSalary = parseFloat(nums[nums.length - 1])
        return maxSalary >= min
      })
    }
    if (filters.value.salaryMax) {
      const max = parseFloat(filters.value.salaryMax)
      arr = arr.filter(job => {
        if (!job.salary) return false
        const nums = job.salary.match(/\d+/g)
        if (!nums) return false
        const minSalary = parseFloat(nums[0])
        return minSalary <= max
      })
    }
    if (filters.value.location) {
      arr = arr.filter(job => job.location.toLowerCase().includes(filters.value.location.toLowerCase()))
    }
    if (filters.value.companySize.length > 0) {
      // **Aquí no tenemos “companySize” en jobs de ejemplo**, 
      // pero supondríamos que job.company.size existe. Ejemplo:
      // arr = arr.filter(job => filters.value.companySize.includes(job.company.size))
    }
    // 4) Orden por fecha
    arr.sort((a, b) => {
      const diff = b.publishedAt.getTime() - a.publishedAt.getTime()
      return sortOrder.value === 'newest' ? diff : -diff
    })
    return arr
  })

  return {
    searchQuery,
    activeFilters,
    sortOrder,
    filters,
    filteredJobs,
    toggleFilter,
    toggleSortOrder,
    applyAdvancedFilters,
    clearAdvancedFilters
  }
})

// Nota: dentro de filteredJobs usamos `useJobStore`, así que importa también:
import { useJobStore } from './jobStore'
