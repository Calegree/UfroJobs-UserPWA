<template>
  <div class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div class="px-4 py-3">
        <div class="flex items-center justify-between">
          <!-- Logo and greeting -->
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </div>
            <div>
              <h1 class="text-lg font-bold text-gray-900">UFRO Laboral</h1>
              <p class="text-xs text-gray-500">¡Hola, {{ studentName }}!</p>
            </div>
          </div>

          <!-- Profile and notifications -->
          <div class="flex items-center gap-3">
            <button 
              @click="showNotifications = true"
              class="relative w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a12 12 0 0124 0v10z"/>
              </svg>
              <div v-if="notificationCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span class="text-xs text-white font-bold">{{ notificationCount }}</span>
              </div>
            </button>
            
            <button 
              @click="showProfile = true"
              class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <span class="text-white font-bold text-sm">{{ studentInitials }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const studentName = ref('Estudiante');
const studentInitials = computed(() => {
  return studentName.value.split(' ').map(name => name.charAt(0).toUpperCase()).join('');
});
const notificationCount = ref(3);
const showNotifications = ref(false);
const showProfile = ref(false);
const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value;
};
const toggleProfile = () => {
  showProfile.value = !showProfile.value;
};
defineExpose({
  studentName,
  studentInitials,
  notificationCount,
  showNotifications,
  showProfile,
  toggleNotifications,
  toggleProfile
});
</script>

<style scoped>
</style>
