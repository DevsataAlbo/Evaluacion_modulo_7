<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container-fluid">
      <router-link to="/home" class="navbar-brand">
        <i class="bi bi-mortarboard-fill me-2"></i>
        ADWeb Online
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link to="/home" class="nav-link" active-class="active">
              <i class="bi bi-house-fill me-1"></i>
              Inicio
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/administracion" class="nav-link" active-class="active">
              <i class="bi bi-gear-fill me-1"></i>
              Administración
            </router-link>
          </li>
        </ul>

        <div class="d-flex align-items-center gap-3">
          <span class="text-white">
            <i class="bi bi-person-circle me-2"></i>
            {{ usuarioEmail }}
          </span>
          <button class="btn btn-outline-light" @click="cerrarSesion">
            <i class="bi bi-box-arrow-right me-2"></i>
            Salir
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

const router = useRouter()
const store = useStore()

const usuarioEmail = computed(() => store.getters.usuarioActual?.email || 'Usuario')

const cerrarSesion = async () => {
  try {
    await signOut(auth)
    router.push('/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}
</script>

<style scoped>
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}

.nav-link.active {
  font-weight: bold;
}
</style>
