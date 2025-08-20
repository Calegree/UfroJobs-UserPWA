<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 flex items-center justify-center p-6">
    <!-- Background decorative elements -->
    <div class="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    
    <div class="relative z-10 w-full max-w-6xl">
      <div class="grid lg:grid-cols-2 gap-8 items-center">
        <!-- Left side - Branding and info -->
        <div class="text-white space-y-8">
          <!-- Logo and title -->
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/30">
              <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
              </svg>
            </div>
            <div>
              <h1 class="text-4xl font-bold">UFRO Laboral</h1>
              <p class="text-xl text-white/80">Tu puerta al mundo laboral</p>
            </div>
          </div>

          <!-- Main heading -->
          <div class="space-y-4">
            <h2 class="text-5xl font-bold leading-tight">
              Conecta tu<br>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                futuro profesional
              </span>
            </h2>
            <p class="text-xl text-white/80 leading-relaxed">
              Únete a la plataforma laboral oficial de la Universidad de La Frontera y descubre oportunidades diseñadas para ti.
            </p>
          </div>

          <!-- Features -->
          <div class="grid gap-6">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 flex-shrink-0">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold mb-2">Ofertas exclusivas</h3>
                <p class="text-white/70">Accede a oportunidades laborales diseñadas específicamente para la comunidad UFRO</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 flex-shrink-0">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold mb-2">Conexión directa</h3>
                <p class="text-white/70">Conecta directamente con empresas que buscan específicamente tu perfil profesional</p>
              </div>
            </div>
            
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 flex-shrink-0">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a12 12 0 0124 0v10z"/>
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-semibold mb-2">Notificaciones inteligentes</h3>
                <p class="text-white/70">Recibe alertas personalizadas sobre oportunidades que coincidan con tus intereses</p>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
            <div class="text-center">
              <div class="text-3xl font-bold">500+</div>
              <div class="text-white/70 text-sm">Estudiantes registrados</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold">150+</div>
              <div class="text-white/70 text-sm">Empresas aliadas</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold">95%</div>
              <div class="text-white/70 text-sm">Tasa de éxito</div>
            </div>
          </div>
        </div>

        <!-- Right side - Registration form -->
        <div class="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
          <!-- Form header -->
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Crear cuenta</h3>
            <p class="text-gray-600">Únete a UFRO Laboral y comienza tu carrera profesional</p>
          </div>

          <!-- User type selector -->
          <div class="mb-8">
            <div class="grid grid-cols-2 gap-4">
              <button
                @click="formData.userType = 'student'"
                :class="[
                  'p-6 rounded-2xl border-2 transition-all duration-300 text-center',
                  formData.userType === 'student'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                ]"
              >
                <svg class="w-8 h-8 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
                <div class="font-semibold">Estudiante</div>
                <div class="text-sm opacity-70">Buscar oportunidades</div>
              </button>
              
              <button
                @click="formData.userType = 'company'"
                :class="[
                  'p-6 rounded-2xl border-2 transition-all duration-300 text-center',
                  formData.userType === 'company'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                ]"
              >
                <svg class="w-8 h-8 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
                <div class="font-semibold">Empresa</div>
                <div class="text-sm opacity-70">Publicar ofertas</div>
              </button>
            </div>
          </div>

          <!-- Registration form -->
          <form @submit.prevent="submitRegistration" class="space-y-6">
            <!-- Personal information -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nombre completo</label>
                <input
                  v-model="formData.fullName"
                  type="text"
                  placeholder="Tu nombre completo"
                  class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  required
                >
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                <input
                  v-model="formData.phone"
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  required
                >
              </div>
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Correo electrónico</label>
              <input
                v-model="formData.email"
                type="email"
                placeholder="tu.correo@ufromail.cl"
                class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                required
              >
            </div>

            <!-- Password fields -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
                <div class="relative">
                  <input
                    v-model="formData.password"
                    :type="showPassword ? 'text' : 'password'"
                    placeholder="Contraseña segura"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 pr-12 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    required
                  >
                  <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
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
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar contraseña</label>
                <input
                  v-model="formData.confirmPassword"
                  type="password"
                  placeholder="Confirma tu contraseña"
                  class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  required
                >
              </div>
            </div>

            <!-- Student-specific fields -->
            <div v-if="formData.userType === 'student'" class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Carrera</label>
                  <select
                    v-model="formData.career"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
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
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Año de estudio</label>
                  <select
                    v-model="formData.academicYear"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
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
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">RUT</label>
                <input
                  v-model="formData.studentId"
                  type="text"
                  placeholder="12.345.678-9"
                  class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  required
                >
              </div>
            </div>

            <!-- Company-specific fields -->
            <div v-if="formData.userType === 'company'" class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Nombre de la empresa</label>
                  <input
                    v-model="formData.companyName"
                    type="text"
                    placeholder="Nombre de tu empresa"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    required
                  >
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Tu cargo</label>
                  <input
                    v-model="formData.position"
                    type="text"
                    placeholder="Gerente de RRHH, Reclutador..."
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Industria</label>
                  <select
                    v-model="formData.industry"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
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
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Tamaño de empresa</label>
                  <select
                    v-model="formData.companySize"
                    class="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    required
                  >
                    <option value="">Selecciona el tamaño</option>
                    <option value="startup">Startup (1-10 empleados)</option>
                    <option value="pequena">Pequeña (11-50 empleados)</option>
                    <option value="mediana">Mediana (51-200 empleados)</option>
                    <option value="grande">Grande (200+ empleados)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Terms and conditions -->
            <div class="flex items-start gap-3">
              <input 
                v-model="formData.acceptTerms"
                type="checkbox" 
                class="mt-1 w-4 h-4 text-blue-600 bg-gray-50 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                required
              >
              <span class="text-sm text-gray-600">
                Acepto los 
                <button type="button" class="text-blue-600 underline font-medium">Términos y Condiciones</button> 
                y la 
                <button type="button" class="text-blue-600 underline font-medium">Política de Privacidad</button>
              </span>
            </div>

            <!-- Submit button -->
            <button
              type="submit"
              :disabled="isLoading || !canSubmit"
              :class="[
                'w-full py-4 rounded-2xl font-semibold transition-all duration-200 shadow-lg',
                canSubmit && !isLoading
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              ]"
            >
              <div v-if="isLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creando cuenta...
              </div>
              <span v-else>Crear cuenta</span>
            </button>

            <!-- Social registration -->
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-200"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-4 bg-white text-gray-500">o regístrate con</span>
              </div>
            </div>

            <button
              type="button"
              @click="registerWithGoogle"
              class="w-full flex items-center justify-center px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-200"
            >
              <svg class="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span class="text-gray-700 font-medium">Google</span>
            </button>
          </form>

          <!-- Login link -->
          <div class="text-center mt-6">
            <p class="text-gray-600 text-sm">
              ¿Ya tienes cuenta? 
              <button @click="goToLogin" class="text-blue-600 underline font-medium hover:text-blue-700">
                Inicia sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-3xl p-8 w-full max-w-md text-center">
        <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
          </svg>
        </div>
        
        <h3 class="text-2xl font-bold text-gray-900 mb-4">¡Cuenta creada exitosamente!</h3>
        <p class="text-gray-600 mb-6">
          Hemos enviado un enlace de verificación a<br>
          <span class="font-semibold">{{ formData.email }}</span>
        </p>
        
        <div class="space-y-3">
          <button 
            @click="resendVerification"
            class="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            Reenviar correo de verificación
          </button>
          
          <button 
            @click="goToLogin"
            class="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-colors"
          >
            Ir al inicio de sesión
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Form state
const isLoading = ref(false)
const showPassword = ref(false)
const showSuccessModal = ref(false)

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
  // Company fields
  companyName: '',
  industry: '',
  companySize: '',
  position: ''
})

// Computed
const canSubmit = computed(() => {
  const baseValid = formData.value.fullName && 
                   formData.value.email && 
                   formData.value.phone && 
                   formData.value.password && 
                   formData.value.confirmPassword &&
                   formData.value.password === formData.value.confirmPassword &&
                   formData.value.acceptTerms

  if (formData.value.userType === 'student') {
    return baseValid && 
           formData.value.career && 
           formData.value.academicYear && 
           formData.value.studentId
  } else {
    return baseValid && 
           formData.value.companyName && 
           formData.value.industry && 
           formData.value.companySize && 
           formData.value.position
  }
})

// Methods
const submitRegistration = async () => {
  if (!canSubmit.value) return
  
  isLoading.value = true
  try {
    console.log('Submitting registration:', formData.value)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    showSuccessModal.value = true
  } catch (error) {
    console.error('Registration failed:', error)
  } finally {
    isLoading.value = false
  }
}

const registerWithGoogle = () => {
  console.log('Register with Google')
}

const resendVerification = () => {
  console.log('Resending verification email')
}

const goToLogin = () => {
  console.log('Going to login')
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

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
