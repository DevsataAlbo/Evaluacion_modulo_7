<template>
  <div class="register-page">
    <div class="container">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-md-5">
          <div class="card shadow-lg border-0">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <i class="bi bi-person-plus-fill text-primary" style="font-size: 4rem;"></i>
                <h2 class="fw-bold text-primary mt-3">Crear Cuenta</h2>
                <p class="text-muted">Regístrate en ADWeb Online</p>
              </div>

              <form @submit.prevent="registrarUsuario">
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

                <div class="mb-3">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-lock-fill me-2"></i>
                    Contraseña
                  </label>
                  <input
                    v-model="password"
                    type="password"
                    class="form-control form-control-lg"
                    placeholder="Mínimo 6 caracteres"
                    required />
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">
                    <i class="bi bi-lock-fill me-2"></i>
                    Confirmar contraseña
                  </label>
                  <input
                    v-model="confirmPassword"
                    type="password"
                    class="form-control form-control-lg"
                    placeholder="Repite tu contraseña"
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
                      Registrando...
                    </span>
                    <span v-else>
                      <i class="bi bi-person-plus me-2"></i>
                      Registrarse
                    </span>
                  </button>

                  <router-link to="/login" class="btn btn-outline-secondary btn-lg">
                    <i class="bi bi-arrow-left me-2"></i>
                    Ya tengo cuenta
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
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const router = useRouter()
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const cargando = ref(false)

const registrarUsuario = async () => {
  error.value = ''

  if (password.value !== confirmPassword.value) {
    error.value = 'Las contraseñas no coinciden'
    return
  }

  if (password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres'
    return
  }

  cargando.value = true

  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (err) {
    console.error('Error al registrar usuario:', err)
    if (err.code === 'auth/email-already-in-use') {
      error.value = 'Este correo ya está registrado'
    } else if (err.code === 'auth/weak-password') {
      error.value = 'La contraseña es muy débil'
    } else {
      error.value = 'Error al registrar usuario. Verifica tu configuración de Firebase.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.register-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.card {
  border-radius: 1rem;
}
</style>
