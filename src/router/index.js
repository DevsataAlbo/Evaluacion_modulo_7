import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '../views/Home.vue'
import Administracion from '../views/Administracion.vue'
import EditarCurso from '../views/EditarCurso.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresGuest: true }
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/administracion',
    name: 'Administracion',
    component: Administracion,
    meta: { requiresAuth: true }
  },
  {
    path: '/editar/:id',
    name: 'EditarCurso',
    component: EditarCurso,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard de navegación
router.beforeEach((to, from, next) => {
  const user = auth.currentUser
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest)

  if (requiresAuth && !user) {
    next('/login')
  } else if (requiresGuest && user) {
    next('/home')
  } else {
    next()
  }
})

export default router
