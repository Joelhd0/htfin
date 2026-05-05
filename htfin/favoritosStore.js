import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritosStore = defineStore('favoritos', () => {
  const favoritos = ref([])

  const total = computed(() => favoritos.value.length)

  const esFavorito = (id) => favoritos.value.some(f => f.id === id)

  function agregarFavorito(producto) {
    if (!esFavorito(producto.id)) {
      favoritos.value.push({ ...producto, nivel: 1, fechaAgregado: new Date().toISOString() })
    }
  }

  function quitarFavorito(id) {
    favoritos.value = favoritos.value.filter(f => f.id !== id)
  }

  function toggleFavorito(producto) {
    if (esFavorito(producto.id)) {
      quitarFavorito(producto.id)
    } else {
      agregarFavorito(producto)
    }
  }

  function setNivel(id, nivel) {
    const fav = favoritos.value.find(f => f.id === id)
    if (fav) fav.nivel = nivel
  }

  const ordenadosPorNivel = computed(() =>
    [...favoritos.value].sort((a, b) => b.nivel - a.nivel)
  )

  return { favoritos, total, esFavorito, agregarFavorito, quitarFavorito, toggleFavorito, setNivel, ordenadosPorNivel }
})
