<template>
  <div class="login-page">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-md-5">
          <div class="card shadow-lg border-0">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <i class="bi bi-mortarboard-fill text-primary" style="font-size: 4rem;"></i>
                <h2 class="fw-bold text-primary mt-3">ADWeb Online</h2>
                <p class="text-muted">Iniciar Sesión</p>
              </div>

              <form @submit.prevent="iniciarSesion">
                <div class="mb-3">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-envelope-fill me-2"></i>
                    Correo electrónico
                  </label>
                  <input
                    v-model="email"
                    type="email"
                    class="form-control form-control-lg"
                    placeholder="correo@ejemplo.com"
                    required />
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-lock-fill me-2"></i>
                    Contraseña
                  </label>
                  <input
                    v-model="password"
                    type="password"
                    class="form-control form-control-lg"
                    placeholder="Ingresa tu contraseña"
                    required />
                </div>

                <div v-if="error" class="alert alert-danger">
                  <i class="bi bi-exclamation-triangle-fill me-2"></i>
                  {{ error }}
                </div>

                <div class="d-grid gap-2">
                  <button type="submit" class="btn btn-primary btn-lg" :disabled="cargando">
                    <span v-if="cargando">
                      <span class="spinner-border spinner-border-sm me-2"></span>
                      Ingresando...
                    </span>
                    <span v-else>
                      <i class="bi bi-box-arrow-in-right me-2"></i>
                      Ingresar
                    </span>
                  </button>

                  <router-link to="/register" class="btn btn-outline-secondary btn-lg">
                    <i class="bi bi-person-plus me-2"></i>
                    Crear cuenta
                  </router-link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const cargando = ref(false)

const iniciarSesion = async () => {
  error.value = ''
  cargando.value = true

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (err) {
    console.error('Error al iniciar sesión:', err)
    if (err.code === 'auth/user-not-found') {
      error.value = 'Usuario no encontrado'
    } else if (err.code === 'auth/wrong-password') {
      error.value = 'Contraseña incorrecta'
    } else if (err.code === 'auth/invalid-credential') {
      error.value = 'Credenciales inválidas'
    } else {
      error.value = 'Error al iniciar sesión. Verifica tu configuración de Firebase.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.login-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.card {
  border-radius: 1rem;
}
</style>
