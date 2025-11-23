<template>
  <div id="app">
    <Navbar v-if="mostrarNavbar" />
    <router-view />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import Navbar from './components/Navbar.vue'

const route = useRoute()
const store = useStore()

const mostrarNavbar = computed(() => {
  return route.name !== 'Login' && route.name !== 'Register'
})

// onAuthStateChanged para detectar cambios en autenticación
onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      store.dispatch('setUsuario', {
        email: user.email,
        uid: user.uid
      })

      // Mostrar modal de bienvenida
      const modal = document.createElement('div')
      modal.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3'
      modal.style.zIndex = '9999'
      modal.innerHTML = `
        <i class="bi bi-check-circle-fill me-2"></i>
        <strong>Bienvenido!</strong> Usuario ${user.email} ingresó correctamente al sistema.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      `
      document.body.appendChild(modal)

      setTimeout(() => {
        modal.remove()
      }, 5000)

      // Obtener cursos
      store.dispatch('obtenerCursos')
    } else {
      store.dispatch('setUsuario', null)
    }
  })
})
</script>

<style>
#app {
  min-height: 100vh;
  background-color: #f8f9fa;
}
</style>
