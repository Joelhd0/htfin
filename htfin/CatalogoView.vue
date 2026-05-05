<template>
  <div class="catalogo">
    <div class="container">

      <header class="page-header">
        <h1 class="page-title">Catálogo</h1>
        <p class="page-sub" aria-live="polite">{{ productosFiltrados.length }} producto{{ productosFiltrados.length !== 1 ? 's' : '' }}</p>
      </header>

      <div class="cat-wrap">
        <CategorySelector
          :categorias="categorias"
          :selected="catActiva"
          @select="onSelectCat"
        />
      </div>

      <FilterTools
        v-model:sort="sort"
        v-model:maxPrice="maxPrice"
        v-model:marca="marcaFiltro"
        :marcas="marcasDisponibles"
        @reset="resetFiltros"
      />

      <ProductBoard
        :productos="productosFiltrados"
        :loading="loading"
        aria-label="Listado de productos filtrados"
        class="board-wrap"
      >
        <template #empty>
          <RouterLink to="/catalogo" class="reset-link" @click="resetFiltros">Quitar filtros</RouterLink>
        </template>
      </ProductBoard>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategorias } from '../services/categoriaService'
import { getProductos } from '../services/productoService'
import CategorySelector from '../components/CategorySelector.vue'
import FilterTools from '../components/FilterTools.vue'
import ProductBoard from '../components/ProductBoard.vue'

const route = useRoute()
const router = useRouter()

const categorias = ref([])
const productos = ref([])
const loading = ref(true)
const catActiva = ref(route.query.cat || null)
const sort = ref('precio-asc')
const maxPrice = ref(300)
const marcaFiltro = ref('')

const marcasDisponibles = computed(() => [...new Set(productos.value.map(p => p.marca))].sort())

const productosFiltrados = computed(() => {
  let list = catActiva.value
    ? productos.value.filter(p => p.categoriaId === catActiva.value)
    : productos.value

  list = list.filter(p => p.precioFinal <= maxPrice.value)
  if (marcaFiltro.value) list = list.filter(p => p.marca === marcaFiltro.value)

  return [...list].sort((a, b) => {
    if (sort.value === 'precio-asc')  return a.precioFinal - b.precioFinal
    if (sort.value === 'precio-desc') return b.precioFinal - a.precioFinal
    if (sort.value === 'marca-asc')   return a.marca.localeCompare(b.marca)
    if (sort.value === 'nombre-asc')  return a.nombre.localeCompare(b.nombre)
    return 0
  })
})

function onSelectCat(id) {
  catActiva.value = id
  router.replace({ query: id ? { cat: id } : {} })
}

function resetFiltros() {
  sort.value = 'precio-asc'
  maxPrice.value = 300
  marcaFiltro.value = ''
}

watch(() => route.query.cat, val => { catActiva.value = val || null })

onMounted(async () => {
  try {
    ;[categorias.value, productos.value] = await Promise.all([getCategorias(), getProductos()])
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.catalogo { padding: 48px 0 80px; }
.page-header { margin-bottom: 32px; }
.page-title { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; color: var(--mube-black); }
.page-sub { font-size: 14px; color: var(--mube-gray-500); margin-top: 4px; }
.cat-wrap { margin-bottom: 20px; }
.board-wrap { margin-top: 28px; }
.reset-link { color: var(--mube-accent); font-size: 14px; margin-top: 12px; display: inline-block; }
</style>
