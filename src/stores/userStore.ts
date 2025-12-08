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
  name: string;
  email: string;
  password: string;
  phone: string;
  career?: string;
  academicYear?: string;
  studentId?: string;
  skills?: string[];
}

interface LoginDto {
  email: string;
  password: string;
}

interface AuthResponse {
  access_token: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
    phone: string;
    career?: string;
    academicYear?: string;
    skills?: string[];
    createdAt?: string;
  };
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
    try {
      const res = await axios.post<AuthResponse>(`${apiUrl}/auth/login`, {
        email,
        password,
      })

      setToken(res.data.access_token)
      user.value = res.data.user
      
      return res.data
    } catch (err: any) {
      console.error('Error en el login:', err.response?.data?.message || err.message)
      throw err
    }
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

  const fetchUserProfile = async () => {
    if (!token.value) {
      throw new Error('No hay token de autenticación')
    }

    try {
      const res = await axios.get(`${apiUrl}/users/me`, {
        headers: { Authorization: `Bearer ${token.value}` }
      })
      
      user.value = res.data
      return res.data
    } catch (err: any) {
      console.error('Error al obtener perfil del usuario:', err.response?.data?.message || err.message)
      throw err
    }
  }

  const updateUserCV = async (cvKey: string) => {
    if (!token.value) {
      throw new Error('No hay token de autenticación')
    }

    try {
      const res = await axios.patch(
        `${apiUrl}/users/me/cv`,
        { cvKey },
        { headers: { Authorization: `Bearer ${token.value}` } }
      )
      
      // Actualizar el cvKey en el usuario actual
      if (user.value) {
        user.value.cvKey = res.data.cvKey
      }
      
      return res.data
    } catch (err: any) {
      console.error('Error al actualizar CV:', err.response?.data?.message || err.message)
      throw err
    }
  }

  const updateUserProfile = async (updateData: {
    name?: string
    phone?: string
    location?: string
    career?: string
    academicYear?: string
    rut?: string
    skills?: string[]
    cvKey?: string
  }) => {
    if (!token.value) {
      throw new Error('No hay token de autenticación')
    }

    try {
      console.log('Enviando actualización de perfil:', updateData)
      
      const res = await axios.patch(
        `${apiUrl}/users/me`,
        updateData,
        { headers: { Authorization: `Bearer ${token.value}` } }
      )
      
      // Actualizar el usuario actual con los datos actualizados
      user.value = res.data
      
      return res.data
    } catch (err: any) {
      console.error('Error al actualizar perfil:', err.response?.data || err.message)
      console.error('Datos enviados:', updateData)
      throw err
    }
  }
  const register = async (registerData: RegisterDto) => {
    try {
      const res = await axios.post<AuthResponse>(`${apiUrl}/auth/register`, registerData)

      setToken(res.data.access_token)
      user.value = res.data.user
      
      return res.data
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
    fetchUserProfile,
    updateUserCV,
    updateUserProfile,
    setToken,
    register
  }
}, {
  persist: true
})
