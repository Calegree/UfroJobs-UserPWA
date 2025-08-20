<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 relative overflow-hidden">
    <!-- Background decorative elements -->
    <div class="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    
    <div class="relative z-10 min-h-screen flex flex-col">
      <!-- Header -->
      <div class="px-6 pt-16 pb-8">
        <div class="flex items-center justify-between mb-8">
          <button 
            @click="goBack"
            class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
          >
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </div>
            <div>
              <h1 class="text-white text-xl font-bold">UFRO</h1>
              <p class="text-white/80 text-sm">Laboral</p>
            </div>
          </div>
        </div>

        <div class="text-center mb-8">
          <h2 class="text-white text-2xl font-bold mb-3">
            {{ currentStep === 1 ? '¡Únete a UFRO Laboral!' : 
               currentStep === 2 ? 'Información personal' : 
               currentStep === 3 ? 'Información académica' : 'Verificación' }}
          </h2>
          <p class="text-white/80 text-base">
            {{ currentStep === 1 ? 'Crea tu cuenta y descubre oportunidades laborales' : 
               currentStep === 2 ? 'Completa tus datos personales' : 
               currentStep === 3 ? 'Información sobre tus estudios' : 'Confirma tu correo electrónico' }}
          </p>
        </div>

        <!-- Progress indicator -->
        <div class="flex justify-center mb-8">
          <div class="flex items-center gap-2">
            <div v-for="step in 4" :key="step" :class="[
              'w-3 h-3 rounded-full transition-all duration-300',
              step <= currentStep ? 'bg-white' : 'bg-white/30'
            ]"></div>
          </div>
        </div>
      </div>

      <!-- Main content area -->
      <div class="flex-1 px-6">
        <!-- Step 1: User type selection -->
        <div v-if="currentStep === 1" class="space-y-6">
          <!-- User type selector -->
          <!-- <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20">
            <div class="grid grid-cols-2 gap-2">
              <button
                @click="formData.userType = 'student'"
                :class="[
                  'py-6 px-4 rounded-xl font-medium transition-all duration-300',
                  formData.userType === 'student'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-white/80 hover:bg-white/10'
                ]"
              >
                <div class="flex flex-col items-center gap-3">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                  </svg>
                  <div class="text-center">
                    <p class="font-semibold">Estudiante</p>
                    <p class="text-xs opacity-80">Buscar oportunidades laborales</p>
                  </div>
                </div>
              </button>
              <button
                @click="formData.userType = 'company'"
                :class="[
                  'py-6 px-4 rounded-xl font-medium transition-all duration-300',
                  formData.userType === 'company'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-white/80 hover:bg-white/10'
                ]"
              >
                <div class="flex flex-col items-center gap-3">
                  <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                  <div class="text-center">
                    <p class="font-semibold">Empresa</p>
                    <p class="text-xs opacity-80">Publicar ofertas laborales</p>
                  </div>
                </div>
              </button>
            </div>
          </div> -->

          <!-- Benefits preview -->
          <div class="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20">
            <h3 class="text-lg font-bold text-gray-900 mb-4">¿Por qué registrarte?</h3>
            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 text-sm">Ofertas exclusivas</h4>
                  <p class="text-gray-600 text-xs">Acceso a oportunidades diseñadas para la comunidad UFRO</p>
                </div>
              </div>
              
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a12 12 0 0124 0v10z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 text-sm">Notificaciones personalizadas</h4>
                  <p class="text-gray-600 text-xs">Recibe alertas sobre oportunidades que te interesen</p>
                </div>
              </div>
              
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 text-sm">Conexión directa</h4>
                  <p class="text-gray-600 text-xs">Conecta directamente con empresas y reclutadores</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 2: Personal information -->
        <div v-if="currentStep === 2" class="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 space-y-5">
          <!-- Name -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Nombre completo</label>
            <input
              v-model="formData.fullName"
              type="text"
              placeholder="Ingresa tu nombre completo"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>

          <!-- Email -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Correo electrónico</label>
            <input
              v-model="formData.email"
              type="email"
              placeholder="tu.correo@ufromail.cl"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>

          <!-- Phone -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Teléfono</label>
            <input
              v-model="formData.phone"
              type="tel"
              placeholder="+56 9 1234 5678"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>

          <!-- Password -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Contraseña</label>
            <div class="relative">
              <input
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Crea una contraseña segura"
                class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 pr-12 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
                required
              >
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              >
                <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Confirm Password -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Confirmar contraseña</label>
            <input
              v-model="formData.confirmPassword"
              type="password"
              placeholder="Confirma tu contraseña"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>
        </div>

        <!-- Step 3: Academic information (only for students) -->
        <div v-if="currentStep === 3 && formData.userType === 'student'" class="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 space-y-5">
          <!-- Career -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Carrera</label>
            <select
              v-model="formData.career"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
              <option value="">Selecciona tu carrera</option>
              <option value="ingenieria-informatica">Ingeniería en Informática</option>
              <option value="ingenieria-comercial">Ingeniería Comercial</option>
              <option value="psicologia">Psicología</option>
              <option value="medicina">Medicina</option>
              <option value="derecho">Derecho</option>
              <option value="agronomia">Agronomía</option>
              <option value="otra">Otra</option>
            </select>
          </div>

          <!-- Academic year -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Año de estudio</label>
            <select
              v-model="formData.academicYear"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
              <option value="">Selecciona tu año</option>
              <option value="1">1er año</option>
              <option value="2">2do año</option>
              <option value="3">3er año</option>
              <option value="4">4to año</option>
              <option value="5">5to año</option>
              <option value="6">6to año</option>
              <option value="egresado">Egresado</option>
            </select>
          </div>

          <!-- Student ID -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">RUT</label>
            <input
              v-model="formData.studentId"
              type="text"
              placeholder="12.345.678-9"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>

          <!-- Skills -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Habilidades principales (opcional)</label>
            <input
              v-model="formData.skills"
              type="text"
              placeholder="JavaScript, Python, Marketing Digital..."
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
            >
            <p class="text-xs text-gray-500">Separa las habilidades con comas</p>
          </div>
        </div>

        <!-- Step 3: Company information (only for companies) -->
        <div v-if="currentStep === 3 && formData.userType === 'company'" class="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 space-y-5">
          <!-- Company name -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Nombre de la empresa</label>
            <input
              v-model="formData.companyName"
              type="text"
              placeholder="Nombre de tu empresa"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>

          <!-- Industry -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Industria</label>
            <select
              v-model="formData.industry"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
              <option value="">Selecciona la industria</option>
              <option value="tecnologia">Tecnología</option>
              <option value="salud">Salud</option>
              <option value="educacion">Educación</option>
              <option value="retail">Retail</option>
              <option value="construccion">Construcción</option>
              <option value="agricultura">Agricultura</option>
              <option value="otra">Otra</option>
            </select>
          </div>

          <!-- Company size -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Tamaño de la empresa</label>
            <select
              v-model="formData.companySize"
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
              <option value="">Selecciona el tamaño</option>
              <option value="startup">Startup (1-10 empleados)</option>
              <option value="pequena">Pequeña (11-50 empleados)</option>
              <option value="mediana">Mediana (51-200 empleados)</option>
              <option value="grande">Grande (200+ empleados)</option>
            </select>
          </div>

          <!-- Position -->
          <div class="space-y-2">
            <label class="text-gray-700 text-sm font-medium block">Tu cargo en la empresa</label>
            <input
              v-model="formData.position"
              type="text"
              placeholder="Gerente de RRHH, Reclutador, etc."
              class="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              required
            >
          </div>
        </div>

        <!-- Step 4: Verification -->
        <div v-if="currentStep === 4" class="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 text-center space-y-6">
          <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
            <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
          
          <div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">¡Revisa tu correo!</h3>
            <p class="text-gray-600 mb-4">
              Hemos enviado un enlace de verificación a<br>
              <span class="font-semibold">{{ formData.email }}</span>
            </p>
            <p class="text-sm text-gray-500">
              Haz clic en el enlace para activar tu cuenta y comenzar a usar UFRO Laboral
            </p>
          </div>

          <div class="space-y-3">
            <button 
              @click="resendVerification"
              class="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-2xl font-medium hover:bg-gray-200 transition-colors"
            >
              Reenviar correo de verificación
            </button>
            
            <button 
              @click="goToLogin"
              class="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-medium hover:from-blue-700 hover:to-purple-700 transition-colors"
            >
              Ir al inicio de sesión
            </button>
          </div>
        </div>

        <!-- Terms and conditions (steps 2-3) -->
        <div v-if="currentStep >= 2 && currentStep <= 3" class="mt-6">
          <label class="flex items-start gap-3 text-white/80 text-sm">
            <input 
              v-model="formData.acceptTerms"
              type="checkbox" 
              class="mt-1 w-4 h-4 text-blue-600 bg-white/20 border-white/30 rounded focus:ring-blue-500 focus:ring-2"
              required
            >
            <span>
              Acepto los 
              <button class="text-white underline font-medium">Términos y Condiciones</button> 
              y la 
              <button class="text-white underline font-medium">Política de Privacidad</button>
            </span>
          </label>
        </div>
      </div>

      <!-- Navigation buttons -->
      <div class="px-6 pb-8 pt-4">
        <div v-if="currentStep < 4" class="flex gap-3">
          <button 
            v-if="currentStep > 1"
            @click="previousStep"
            class="flex-1 py-4 px-4 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-semibold border border-white/30 hover:bg-white/30 transition-all duration-200"
          >
            Anterior
          </button>
          
          <button 
            @click="nextStep"
            :disabled="!canProceed"
            :class="[
              'py-4 px-4 rounded-2xl font-semibold transition-all duration-200 shadow-lg',
              currentStep === 1 ? 'w-full' : 'flex-1',
              canProceed 
                ? 'bg-white text-blue-600 hover:bg-gray-100' 
                : 'bg-white/50 text-gray-400 cursor-not-allowed'
            ]"
          >
            {{ currentStep === 3 ? 'Crear cuenta' : 'Continuar' }}
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="currentStep < 4" class="px-6 pb-8">
        <div class="text-center">
          <p class="text-white/60 text-xs">
            ¿Ya tienes cuenta? 
            <button @click="goToLogin" class="text-white underline font-medium">Inicia sesión</button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// Form state
const currentStep = ref(1)
const showPassword = ref(false)
const isSubmitting = ref(false)

// Form data
const formData = ref({
  userType: 'student',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
  // Student fields
  career: '',
  academicYear: '',
  studentId: '',
  skills: '',
  // Company fields
  companyName: '',
  industry: '',
  companySize: '',
  position: ''
})

// Computed: enable next step button only if form is valid for current step
const canProceed = computed(() => {
  switch (currentStep.value) {
    case 1:
      return formData.value.userType !== ''
    case 2:
      return (
        formData.value.fullName &&
        formData.value.email &&
        formData.value.phone &&
        formData.value.password &&
        formData.value.confirmPassword &&
        formData.value.password === formData.value.confirmPassword &&
        formData.value.acceptTerms
      )
    case 3:
      if (formData.value.userType === 'student') {
        return (
          formData.value.career &&
          formData.value.academicYear &&
          formData.value.studentId &&
          formData.value.acceptTerms
        )
      } else {
        return (
          formData.value.companyName &&
          formData.value.industry &&
          formData.value.companySize &&
          formData.value.position &&
          formData.value.acceptTerms
        )
      }
    default:
      return false
  }
})

// Submit registration payload to backend
const submitRegistration = async () => {
  isSubmitting.value = true

  const commonFields = {
    name: formData.value.fullName,
    email: formData.value.email,
    password: formData.value.password,
    phone: formData.value.phone,
    location: '', // add if you collect this data
    cv: '',       // add if you collect this data
    applications: [],
    titles: [],
  }

  let registerPayload

  if (formData.value.userType === 'student') {
    registerPayload = {
      ...commonFields,
      role: 'user',      // Ensure this matches backend UserRole enum (lowercase 'user' here, adjust if needed)
      state: 'active',   // Same with UserState enum
      titles: [formData.value.career],
    }
  } else {
    registerPayload = {
      ...commonFields,
      role: 'company',   // Adjust role name according to backend enums
      state: 'active',
      titles: [formData.value.position],
    }
  }

  try {
    await userStore.register(registerPayload as any)
    router.push('/')  // Redirect after successful registration
  } catch (err) {
    console.error('Error al registrarse:', err)
    alert('Hubo un problema durante el registro. Intenta nuevamente.')
  } finally {
    isSubmitting.value = false
  }
}

// Navigation methods
const nextStep = async () => {
  if (!canProceed.value) return

  if (currentStep.value === 3) {
    await submitRegistration()
  } else {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const resendVerification = () => {
  console.log('Resending verification email')
}

const goToLogin = () => {
  console.log('Going to login')
}

const goBack = () => {
  router.back()
}
</script>

<style scoped>
/* Custom backdrop blur for better browser support */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

/* Smooth transitions */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Remove tap highlight on mobile */
* {
  -webkit-tap-highlight-color: transparent;
}
</style>
