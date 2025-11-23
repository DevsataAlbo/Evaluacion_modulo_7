<template>
  <div class="home-page">
    <div class="container py-5">
      <div class="text-center mb-5">
        <h1 class="display-4 fw-bold text-primary">
          <i class="bi bi-book-fill me-3"></i>
          Catálogo de Cursos
        </h1>
        <p class="lead text-muted">Explora nuestros cursos disponibles</p>
      </div>

      <div v-if="cargando" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
      </div>

      <div v-else-if="cursos.length === 0" class="text-center py-5">
        <i class="bi bi-inbox fs-1 text-muted"></i>
        <p class="text-muted mt-3">No hay cursos disponibles</p>
      </div>

      <div v-else class="row g-4">
        <div
          v-for="curso in cursos"
          :key="curso.id"
          class="col-12 col-md-6 col-lg-3">
          <div class="card h-100 shadow-sm curso-card">
            <img :src="curso.img" class="card-img-top" :alt="curso.nombre" />
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="card-title fw-bold">{{ curso.nombre }}</h5>
                <span
                  class="badge"
                  :class="curso.estado ? 'bg-success' : 'bg-secondary'">
                  {{ curso.estado ? 'Activo' : 'Inactivo' }}
                </span>
              </div>

              <p class="card-text text-muted flex-grow-1">{{ curso.descripcion }}</p>

              <div class="mb-3">
                <div class="d-flex justify-content-between mb-2">
                  <small class="text-muted">
                    <i class="bi bi-clock me-1"></i>
                    {{ curso.duracion }}
                  </small>
                  <small class="text-muted">
                    <i class="bi bi-tag me-1"></i>
                    {{ curso.codigo }}
                  </small>
                </div>
                <div class="d-flex justify-content-between">
                  <small class="text-muted">
                    <i class="bi bi-people me-1"></i>
                    {{ curso.inscritos }}/{{ curso.cupos }}
                  </small>
                  <span class="fw-bold text-primary">${{ Number(curso.precio).toLocaleString() }}</span>
                </div>
              </div>

              <div class="progress mb-2" style="height: 8px;">
                <div
                  class="progress-bar bg-success"
                  :style="{ width: `${(curso.inscritos / curso.cupos) * 100}%` }">
                </div>
              </div>
              <small class="text-muted text-center">
                {{ curso.cupos - curso.inscritos }} cupos disponibles
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const cursos = computed(() => store.getters.todosLosCursos)
const cargando = computed(() => store.getters.estaCargando)
</script>

<style scoped>
.curso-card {
  transition: transform 0.2s;
  border: none;
  border-radius: 1rem;
}

.curso-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.15) !important;
}

.card-img-top {
  height: 200px;
  object-fit: contain;
  padding: 1rem;
  background-color: #f8f9fa;
}
</style>
