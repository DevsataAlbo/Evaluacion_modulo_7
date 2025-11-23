<template>
  <div class="editar-curso-page">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
              <h3 class="mb-0">
                <i class="bi bi-pencil-square me-2"></i>
                Editar Curso
              </h3>
            </div>
            <div class="card-body p-4">
              <form v-if="curso" @submit.prevent="actualizarCurso">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-semibold">Código</label>
                    <input v-model="curso.codigo" type="text" class="form-control" required />
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-semibold">Nombre</label>
                    <input v-model="curso.nombre" type="text" class="form-control" required />
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label fw-semibold">URL de la imagen</label>
                  <input v-model="curso.img" type="url" class="form-control" required />
                  <div v-if="curso.img" class="mt-2">
                    <img :src="curso.img" alt="Preview" class="img-thumbnail" style="max-width: 200px;" />
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label fw-semibold">Descripción</label>
                  <textarea
                    v-model="curso.descripcion"
                    class="form-control"
                    rows="3"
                    required></textarea>
                </div>

                <div class="row">
                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-semibold">Precio</label>
                    <input v-model="curso.precio" type="number" class="form-control" required />
                  </div>
                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-semibold">Duración</label>
                    <input v-model="curso.duracion" type="text" class="form-control" required />
                  </div>
                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-semibold">Cupos</label>
                    <input v-model.number="curso.cupos" type="number" class="form-control" required />
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-semibold">Inscritos</label>
                    <input v-model.number="curso.inscritos" type="number" class="form-control" required />
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-semibold">Estado</label>
                    <select v-model="curso.estado" class="form-select">
                      <option :value="true">Activo</option>
                      <option :value="false">Inactivo</option>
                    </select>
                  </div>
                </div>

                <div class="d-flex gap-2 justify-content-end">
                  <button
                    type="button"
                    class="btn btn-secondary"
                    @click="volver">
                    <i class="bi bi-arrow-left me-2"></i>
                    Cancelar
                  </button>
                  <button type="submit" class="btn btn-primary">
                    <i class="bi bi-check-circle me-2"></i>
                    Actualizar Curso
                  </button>
                </div>
              </form>

              <div v-else class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Cargando...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'

const route = useRoute()
const router = useRouter()
const store = useStore()

const curso = ref(null)

onMounted(() => {
  const cursoId = route.params.id
  const cursoOriginal = store.getters.cursoPorId(cursoId)

  if (cursoOriginal) {
    curso.value = { ...cursoOriginal }
  } else {
    alert('Curso no encontrado')
    router.push('/administracion')
  }
})

const actualizarCurso = async () => {
  const { id, ...datosCurso } = curso.value
  const resultado = await store.dispatch('actualizarCurso', { id, curso: datosCurso })

  alert(resultado.message)

  if (resultado.success) {
    router.push('/administracion')
  }
}

const volver = () => {
  router.push('/administracion')
}
</script>
