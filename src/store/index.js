import { createStore } from 'vuex'
import { db } from '../firebase'
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'

export default createStore({
  state: {
    usuario: null,
    cursos: [],
    cargando: false
  },

  getters: {
    usuarioActual: (state) => state.usuario,
    todosLosCursos: (state) => state.cursos,
    estaCargando: (state) => state.cargando,
    cursoPorId: (state) => (id) => {
      return state.cursos.find(curso => curso.id === id)
    }
  },

  mutations: {
    SET_USUARIO(state, usuario) {
      state.usuario = usuario
    },
    SET_CURSOS(state, cursos) {
      state.cursos = cursos
    },
    SET_CARGANDO(state, valor) {
      state.cargando = valor
    }
  },

  actions: {
    // Establecer usuario
    setUsuario({ commit }, usuario) {
      commit('SET_USUARIO', usuario)
    },

    // Obtener cursos en tiempo real con onSnapshot
    obtenerCursos({ commit }) {
      commit('SET_CARGANDO', true)
      const cursosRef = collection(db, 'cursos')

      onSnapshot(cursosRef, (snapshot) => {
        const cursos = []
        snapshot.forEach((doc) => {
          cursos.push({
            id: doc.id,
            ...doc.data()
          })
        })
        commit('SET_CURSOS', cursos)
        commit('SET_CARGANDO', false)
      }, (error) => {
        console.error('Error al obtener cursos:', error)
        commit('SET_CARGANDO', false)
      })
    },

    // Agregar curso con método add
    async agregarCurso({ commit }, curso) {
      commit('SET_CARGANDO', true)
      try {
        const cursosRef = collection(db, 'cursos')
        await addDoc(cursosRef, curso)
        commit('SET_CARGANDO', false)
        return { success: true, message: 'Curso agregado exitosamente' }
      } catch (error) {
        commit('SET_CARGANDO', false)
        console.error('Error al agregar curso:', error)
        return { success: false, message: 'Error al agregar el curso' }
      }
    },

    // Actualizar curso con método update
    async actualizarCurso({ commit }, { id, curso }) {
      commit('SET_CARGANDO', true)
      try {
        const cursoRef = doc(db, 'cursos', id)
        await updateDoc(cursoRef, curso)
        commit('SET_CARGANDO', false)
        return { success: true, message: 'Curso actualizado exitosamente' }
      } catch (error) {
        commit('SET_CARGANDO', false)
        console.error('Error al actualizar curso:', error)
        return { success: false, message: 'Error al actualizar el curso' }
      }
    },

    // Eliminar curso con método delete
    async eliminarCurso({ commit }, id) {
      commit('SET_CARGANDO', true)
      try {
        const cursoRef = doc(db, 'cursos', id)
        await deleteDoc(cursoRef)
        commit('SET_CARGANDO', false)
        return { success: true, message: 'Curso eliminado exitosamente' }
      } catch (error) {
        commit('SET_CARGANDO', false)
        console.error('Error al eliminar curso:', error)
        return { success: false, message: 'Error al eliminar el curso' }
      }
    }
  }
})
