import { createWebHistory, createRouter } from 'vue-router'
import InicioSesion from '../views/InicioSesion.vue'
import DashboardInicio from '../views/DashboardInicio.vue'
import DetalleOferta from '../views/DetalleOferta.vue'
import Postulacion from '../views/Postulacion.vue'
import Perfil from '../views/Perfil.vue'
import TrabajosGuardados from '../views/TrabajosGuardados.vue'
import Registro from '../views/Registro.vue'
import { useUserStore } from '../stores/userStore'

const routes = [
    {
        path: '/',
        name: 'InicioSesion',
        component: InicioSesion
    },
    {
        path: '/dashboard',
        name: 'DashboardInicio',
        component: DashboardInicio,
        meta: { requiresAuth: true } 
    },
    {
        path: '/oferta/:id',
        name: 'DetalleOferta',
        component: DetalleOferta
    },
    {
        path: '/postulaciones',
        name: 'Postulaciones',
        component: Postulacion
    },
    {
        path: '/perfil',
        name: 'Perfil',
        component: Perfil
    },
    {
        path: '/trabajos-guardados',
        name: 'TrabajosGuardados',
        component: TrabajosGuardados
    },
    {
        path: '/registro',
        name: 'Registro',
        component: Registro
    }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
// router.beforeEach((to, _, next) => {
//   const auth = useUserStore()
//   if (to.meta.requiresAuth && !auth.isAuth) {
//     next('/login')
//   } else {
//     next()
//   }
// })


export default router;
