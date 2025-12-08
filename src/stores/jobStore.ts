// src/stores/jobStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export interface JobOffer {
  id: number
  title: string
  description: string
  requirements: string[]
  location: string
  tags: string[]
  salary: string | null
  worktime: string
  modality: string
  state: string
  publishedAt: string
  applicants: number[]
  companyId: number
  benefits?: string[]
  company?: {
    name: string
    logo: string | null
    description?: string
    size?: string
    industry?: string
  }
}

export const useJobStore = defineStore('jobs', () => {
  const apiUrl = import.meta.env.VITE_API_URL
  if (!apiUrl) {
    throw new Error('VITE_API_URL is not defined in the environment variables')
  }

  // --- Estado ---
  const jobs = ref<any[]>([
   {
      id: 1,
      title: 'Desarrollador Frontend React',
      company: {
        name: 'TechCorp',
        logo: '/techcorp.jpeg',
        description:
          'TechCorp es una empresa líder en desarrollo de software con más de 10 años de experiencia en el mercado. Nos especializamos en crear soluciones tecnológicas innovadoras para empresas de todos los tamaños.',
        size: '50-200',
        industry: 'Tecnología'
      },
      location: 'Temuco, Chile',
      salary: '$800.000 - $1.200.000',
      tags: ['React', 'JavaScript', 'Tiempo completo', 'practica'],
      publishedAt: new Date('2025-01-15'),
      applicants: 12,
      description:
        'Buscamos un desarrollador frontend con experiencia en React para unirse a nuestro equipo de desarrollo. Trabajarás en proyectos innovadores y tendrás la oportunidad de crecer profesionalmente en un ambiente colaborativo.',
      requirements: [
        'Experiencia mínima de 2 años en React',
        'Conocimientos sólidos en JavaScript ES6+',
        'Experiencia con Git y metodologías ágiles',
        'Conocimientos en CSS3 y HTML5',
        'Inglés intermedio (deseable)'
      ],
      benefits: ['Seguro médico', 'Trabajo remoto', 'Capacitaciones', 'Bono anual', 'Horario flexible', 'Días libres']
    },
    {
      id: 2,
      title: 'Práctica Profesional Marketing Digital',
      company: {
        name: 'Digital Agency',
        logo: "/digital.jpg",
        description: 'Digital Agency es una agencia de marketing digital enfocada en ayudar a las empresas a crecer en línea.',
        size: '11-50',
        industry: 'Marketing'
      },
      location: 'Santiago, Chile',
      salary: null,
      tags: ['Marketing', 'Prácticas', 'Social Media', 'Medio tiempo', 'part-time'],
      publishedAt: new Date('2025-01-24'),
      applicants: 8,
      description:
        'Buscamos un practicante de marketing digital para unirse a nuestro equipo y ayudar en la gestión de campañas en redes sociales.',
      requirements: [
        'Estudiante de marketing, comunicación o carrera afín',
        'Conocimientos en gestión de redes sociales',
        'Creatividad y proactividad',
        'Inglés intermedio (deseable)'
      ],
      benefits: ['Beca de práctica', 'Horario flexible', 'Capacitación constante']
    },
    {
      id: 3,
      title: 'Analista de Datos Junior',
      company: {
        name: 'DataCorp',
        logo: '/datacrop.png',
        description: 'DataCorp es una empresa especializada en análisis de datos y business intelligence.',
        size: '51-200',
        industry: 'Tecnología'
      },
      location: 'Remoto',
      salary: '$600.000 - $900.000',
      tags: ['Python', 'SQL', 'Remoto'],
      publishedAt: new Date('2025-02-13'),
      applicants: 15,
      urgency: 'low',
      description:
        'Buscamos un analista de datos junior para unirse a nuestro equipo y ayudar en la toma de decisiones basadas en datos.',
      requirements: [
        'Título en ingeniería, matemáticas o campo relacionado',
        'Conocimientos en Python y SQL',
        'Capacidad para trabajar con grandes volúmenes de datos',
        'Inglés intermedio (deseable)'
      ],
      benefits: ['Trabajo remoto', 'Capacitación constante', 'Oportunidades de crecimiento']
    },
    {
      id: 4,
      title: 'Asistente Administrativo',
      company: {
        name: 'Consultora ABC',
        logo: "/abc.jpg",
        description: 'Consultora ABC es una empresa dedicada a brindar soluciones administrativas y de gestión a empresas de diversos sectores.',
        size: '11-50',
        industry: 'Consultoría'
      },
      location: 'Temuco, Chile',
      salary: '$450.000 - $600.000',
      tags: ['Administración', 'Medio tiempo', 'Office'],
      publishedAt: new Date('2025-01-12'),
      applicants: 6,
      urgency: 'medium',
      description:
        'Buscamos un asistente administrativo para unirse a nuestro equipo y apoyar en tareas de gestión y organización.',
      requirements: [
        'Título en administración de empresas o carrera afín',
        'Experiencia previa en cargos administrativos (deseable)',
        'Manejo de herramientas de oficina (Excel, Word, etc.)',
        'Organización y proactividad'
      ],
      benefits: ['Bono de alimentación', 'Horario flexible', 'Capacitación constante']
    },
    {
      id: 5,
      title: 'Ingeniero de Software',
      company: {
        name: 'StartupTech',
        logo: '/startup.jpg',
        description: 'StartupTech es una empresa emergente dedicada al desarrollo de software innovador.',
        size: '11-50',
        industry: 'Tecnología'
      },
      location: 'Valparaíso, Chile',
      salary: '$1.000.000 - $1.500.000',
      tags: ['Java', 'Spring Boot', 'Tiempo completo', 'tiempo-completo'],
      publishedAt: new Date('2025-01-12'),
      applicants: 20,
      urgency: 'high',
      description:
        'Buscamos un ingeniero de software con experiencia en Java y Spring Boot para unirse a nuestro equipo de desarrollo.',
      requirements: [
        'Experiencia mínima de 3 años en desarrollo Java',
        'Conocimientos en Spring Boot y microservicios',
        'Experiencia con bases de datos SQL y NoSQL',
        'Inglés intermedio (deseable)'
      ],
      benefits: ['Seguro médico', 'Trabajo remoto', 'Capacitaciones', 'Bono anual', 'Horario flexible', 'Días libres']
    }
  ])

  const hasMoreJobs = ref(true)
  // Simulación de IDs guardados (debería venir de otro store o persistencia)
  const savedIds = ref<number[]>([])

  // const savedJobs = computed<SavedJob[]>(() => {
  //   return savedIds.value
  //     .map(id => jobs.value.find(j => j.id === id))
  //     .filter((j): j is Job => !!j) 
  //     .map(job => ({
  //       id: job.id,
  //       title: job.title,
  //       company: job.company,
  //       location: job.location,
  //       salary: job.salary,
  //       tags: job.tags,
  //       publishedAt: job.publishedAt,
  //       savedAt: new Date(), // habrá que ajustar más adelante
  //       urgency: job.urgency
  //     }))
  // })
  // --- Getters (computed) ---
  const toggleSaveJob = (jobId: number) => {
    const idx = savedIds.value.indexOf(jobId)
    if (idx > -1) savedIds.value.splice(idx, 1)
    else savedIds.value.push(jobId)
  }

  // Obtener todas las ofertas desde la API
  const fetchJobs = async () => {
    try {
      const res = await axios.get<JobOffer[]>(`${apiUrl}/job-offers`)
      
      // Transformar las ofertas de la API al formato que usa la aplicación
      jobs.value = res.data.map(job => ({
        ...job,
        publishedAt: new Date(job.publishedAt),
        applicants: job.applicants.length,
        company: job.company || {
          name: 'Empresa',
          logo: null,
          description: '',
          size: '',
          industry: ''
        }
      }))
      
      return jobs.value
    } catch (err: any) {
      console.error('Error al obtener ofertas:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Obtener una oferta específica por ID desde la API
  const fetchJobById = async (id: number) => {
    try {
      const res = await axios.get<JobOffer>(`${apiUrl}/job-offers/${id}`)
      
      // Transformar la oferta al formato de la aplicación
      const job = {
        ...res.data,
        publishedAt: new Date(res.data.publishedAt),
        applicants: res.data.applicants.length,
        company: res.data.company || {
          name: 'Empresa',
          logo: null,
          description: '',
          size: '',
          industry: ''
        }
      }
      
      // Actualizar o agregar el job al estado local
      const idx = jobs.value.findIndex(j => j.id === id)
      if (idx > -1) {
        jobs.value[idx] = job
      } else {
        jobs.value.push(job)
      }
      
      return job
    } catch (err: any) {
      console.error('Error al obtener oferta:', err.response?.data?.message || err.message)
      throw err
    }
  }

  // Acción (simula "cargar más")
  const loadMoreJobs = async () => {
    // Aquí podrías llamar a tu API para paginar. Por simplicidad, simulemos:
    console.log('Simulación carga de más jobs...')
    // p.ej. jobs.value.push(nuevosJobs…)
  }


  // (Opcional) Algún getter para determinar si una oferta existe
  const getJobById = (id: number) => {
    return jobs.value.find((j) => j.id === id) || null
  }

  return {
    jobs,
    hasMoreJobs,
    toggleSaveJob,
    loadMoreJobs,
    getJobById,
    fetchJobs,
    fetchJobById
  }
})
