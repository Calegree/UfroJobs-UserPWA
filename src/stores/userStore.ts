import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, computed } from 'vue'

export enum UserState {
  ACTIVO = 'activo',
  INACTIVO = 'inactivo',
}

export enum UserRole {
  ADMIN = 'admin',
  ESTUDIANTE = 'estudiante',
}
interface RegisterDto {
  name: string; // Viene de formData.fullName

  email: string; // Viene de formData.email

  password: string; // Viene de formData.password

  phone: string; // Viene de formData.phone

  // Campos específicos de Estudiante (¡NUEVOS!)
  career: string; // Viene de formData.career

  academicYear: string; // Viene de formData.academicYear

  studentId: string; // RUT, viene de formData.studentId

  skills?: string[]; // Viene de formData.skills (separado por comas)

}


export const useUserStore = defineStore('user', () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not defined in the environment variables')
  }
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<any>(null)

  const isAuth = computed(() => !!token.value)
  const role = computed(() => user.value?.role || null)
  const userId = computed(() => user.value?.id || null)

  const setToken = (value: string | null) => {
    token.value = value
    if (value) localStorage.setItem('token', value)
    else localStorage.removeItem('token')
  }

  const login = async (email: string, password: string) => {
    const res = await fetch(`${apiUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    const data = await res.json()
    setToken(data.access_token)
    user.value = data.user
  }

  const logout = () => {
    setToken(null)
    user.value = null
  }

  const loadUserData = async () => {
    if (!token.value) return
    try {
      const res = await axios.get(`${apiUrl}/users/me`, {
        headers: { Authorization: `Bearer ${token.value}` }
      })
      user.value = res.data
    } catch (err) {
      console.error('Error al cargar datos del usuario:', err)
      logout()
    }
  }
  const register = async (registerData: RegisterDto) => {
    try {
      const res = await axios.post(`${apiUrl}/auth/register`, registerData)

      setToken(res.data.access_token)
      user.value = res.data.user
    } catch (err: any) {
      console.error('Error en el registro:', err.response?.data?.message || err.message)
      throw err
    }
  }



  return {
    token,
    user,
    isAuth,
    role,
    userId,
    login,
    logout,
    loadUserData,
    setToken,
    register
  }
}, {
  persist: true
})
