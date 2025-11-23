<template>
  <div class="administracion-page">
    <div class="container py-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="display-5 fw-bold text-primary">
          <i class="bi bi-gear-fill me-3"></i>
          Administración de Cursos
        </h1>
        <button
          class="btn btn-primary btn-lg"
          data-bs-toggle="modal"
          data-bs-target="#modalAgregar">
          <i class="bi bi-plus-circle me-2"></i>
          Agregar Curso
        </button>
      </div>

      <div class="card shadow-sm">
        <div class="card-body">
          <div class="table-responsive">
            <table class="table table-hover">
              <thead class="table-primary">
                <tr>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Estado</th>
                  <th>Precio</th>
                  <th>Duración</th>
                  <th>Cupos</th>
                  <th>Inscritos</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="curso in cursos" :key="curso.id">
                  <td>{{ curso.codigo }}</td>
                  <td>{{ curso.nombre }}</td>
                  <td>
                    <span
                      class="badge"
                      :class="curso.estado ? 'bg-success' : 'bg-secondary'">
                      {{ curso.estado ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td>${{ Number(curso.precio).toLocaleString() }}</td>
                  <td>{{ curso.duracion }}</td>
                  <td>{{ curso.cupos }}</td>
                  <td>{{ curso.inscritos }}</td>
                  <td>
                    <div class="btn-group">
                      <button
                        class="btn btn-sm btn-outline-primary"
                        @click="irAEditar(curso.id)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button
                        class="btn btn-sm btn-outline-danger"
                        @click="confirmarEliminar(curso)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Agregar Curso -->
    <div class="modal fade" id="modalAgregar" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i class="bi bi-plus-circle me-2"></i>
              Agregar Nuevo Curso
            </h5>
            <button
              type="button"
              class="btn-close btn-close-white"
              data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="confirmarAgregar">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Código</label>
                  <input v-model="nuevoCurso.codigo" type="text" class="form-control" required />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Nombre</label>
                  <input v-model="nuevoCurso.nombre" type="text" class="form-control" required />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-semibold">URL de la imagen</label>
                <input v-model="nuevoCurso.img" type="url" class="form-control" required />
              </div>

              <div class="mb-3">
                <label class="form-label fw-semibold">Descripción</label>
                <textarea
                  v-model="nuevoCurso.descripcion"
                  class="form-control"
                  rows="3"
                  required></textarea>
              </div>

              <div class="row">
                <div class="col-md-4 mb-3">
                  <label class="form-label fw-semibold">Precio</label>
                  <input v-model="nuevoCurso.precio" type="number" class="form-control" required />
                </div>
                <div class="col-md-4 mb-3">
                  <label class="form-label fw-semibold">Duración</label>
                  <input v-model="nuevoCurso.duracion" type="text" class="form-control" required />
                </div>
                <div class="col-md-4 mb-3">
                  <label class="form-label fw-semibold">Cupos</label>
                  <input v-model.number="nuevoCurso.cupos" type="number" class="form-control" required />
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Inscritos</label>
                  <input v-model.number="nuevoCurso.inscritos" type="number" class="form-control" required />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label fw-semibold">Estado</label>
                  <select v-model="nuevoCurso.estado" class="form-select">
                    <option :value="true">Activo</option>
                    <option :value="false">Inactivo</option>
                  </select>
                </div>
              </div>

              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-bs-dismiss="modal">
                  Cancelar
                </button>
                <button type="submit" class="btn btn-primary">
                  <i class="bi bi-plus-circle me-2"></i>
                  Agregar Curso
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Confirmar Agregar -->
    <div class="modal fade" id="modalConfirmarAgregar" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Confirmar</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            ¿Deseas agregar este curso?
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Cancelar
            </button>
            <button type="button" class="btn btn-primary" @click="agregarCurso">
              Agregar Curso
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Confirmar Eliminar -->
    <div class="modal fade" id="modalConfirmarEliminar" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title">Confirmar Eliminación</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            ¿Realmente deseas eliminar el curso <strong>{{ cursoAEliminar?.nombre }}</strong>?
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Cancelar
            </button>
            <button type="button" class="btn btn-danger" @click="eliminarCurso">
              Sí, borrar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { Modal } from 'bootstrap'

const router = useRouter()
const store = useStore()

const cursos = computed(() => store.getters.todosLosCursos)

const nuevoCurso = ref({
  codigo: '',
  nombre: '',
  img: '',
  descripcion: '',
  precio: '',
  duracion: '',
  cupos: 0,
  inscritos: 0,
  estado: true
})

const cursoAEliminar = ref(null)

const confirmarAgregar = () => {
  const modalAgregar = Modal.getInstance(document.getElementById('modalAgregar'))
  modalAgregar.hide()

  const modalConfirmar = new Modal(document.getElementById('modalConfirmarAgregar'))
  modalConfirmar.show()
}

const agregarCurso = async () => {
  const resultado = await store.dispatch('agregarCurso', nuevoCurso.value)

  const modalConfirmar = Modal.getInstance(document.getElementById('modalConfirmarAgregar'))
  modalConfirmar.hide()

  if (resultado.success) {
    alert(resultado.message)
    nuevoCurso.value = {
      codigo: '',
      nombre: '',
      img: '',
      descripcion: '',
      precio: '',
      duracion: '',
      cupos: 0,
      inscritos: 0,
      estado: true
    }
  } else {
    alert(resultado.message)
  }
}

const confirmarEliminar = (curso) => {
  cursoAEliminar.value = curso
  const modal = new Modal(document.getElementById('modalConfirmarEliminar'))
  modal.show()
}

const eliminarCurso = async () => {
  const resultado = await store.dispatch('eliminarCurso', cursoAEliminar.value.id)

  const modal = Modal.getInstance(document.getElementById('modalConfirmarEliminar'))
  modal.hide()

  alert(resultado.message)
  cursoAEliminar.value = null
}

const irAEditar = (id) => {
  router.push(`/editar/${id}`)
}
</script>

<style scoped>
.table {
  font-size: 0.95rem;
}

.btn-group {
  display: flex;
  gap: 0.25rem;
}
</style>
