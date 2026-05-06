<template>
  <div class="favoritos">
    <div class="container">

      <header class="page-header">
        <h1 class="page-title">Mis favoritos</h1>
        <p class="page-sub" aria-live="polite">{{ store.total }} producto{{ store.total !== 1 ? 's' : '' }} guardado{{ store.total !== 1 ? 's' : '' }}</p>
      </header>

      <div v-if="store.total === 0" class="empty-state" role="status">
        <div class="empty-icon" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <h2>Aún no tienes favoritos</h2>
        <p>Añade zapatillas desde el catálogo para guardarlas aquí.</p>
        <RouterLink to="/catalogo" class="btn-go">Ir al catálogo →</RouterLink>
      </div>

      <template v-else>
        <div class="controls-bar">
          <FilterTools
            v-model:sort="sort"
            v-model:maxPrice="maxPrice"
            v-model:marca="marcaFiltro"
            :marcas="marcasDisponibles"
            aria-label="Filtros de favoritos"
            @reset="resetFiltros"
          />
        </div>

        <div class="fav-sort-hint" aria-live="polite">
          Ordenados por nivel de preferencia
        </div>

        <ul class="fav-list" role="list" aria-label="Lista de favoritos">
          <li
            v-for="producto in favoritosFiltrados"
            :key="producto.id"
            class="fav-item"
            role="listitem"
          >
            <div class="fav-img-wrap">
              <img :src="producto.imagen" :alt="`${producto.marca} ${producto.nombre}`" class="fav-img" loading="lazy" />
            </div>

            <div class="fav-info">
              <p class="fav-brand">{{ producto.marca }}</p>
              <h3 class="fav-name">{{ producto.nombre }}</h3>
              <p class="fav-price">{{ formatPrice(producto.precioFinal) }} <span>IVA inc.</span></p>
            </div>

            <div class="fav-level" :aria-label="`Nivel de preferencia para ${producto.nombre}`">
              <p class="level-label">Nivel</p>
              <div class="level-stars" role="group" :aria-label="`Puntuación: ${producto.nivel} de 5`">
                <button
                  v-for="n in 5"
                  :key="n"
                  class="star-btn"
                  :class="{ filled: n <= producto.nivel }"
                  :aria-pressed="n <= producto.nivel"
                  :aria-label="`Puntuar con ${n} estrella${n !== 1 ? 's' : ''}`"
                  @click="store.setNivel(producto.id, n)"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" :fill="n <= producto.nivel ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </button>
              </div>
            </div>

            <button
              class="fav-remove"
              :aria-label="`Quitar ${producto.nombre} de favoritos`"
              @click="store.quitarFavorito(producto.id)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </li>
        </ul>

        <div class="fav-footer">
          <RouterLink to="/catalogo" class="btn-outline-dark">← Seguir comprando</RouterLink>
        </div>
      </template>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useFavoritosStore } from '../stores/favoritosStore'
import FilterTools from '../components/FilterTools.vue'

const store = useFavoritosStore()
const sort = ref('precio-asc')
const maxPrice = ref(300)
const marcaFiltro = ref('')

const marcasDisponibles = computed(() => [...new Set(store.ordenadosPorNivel.map(p => p.marca))].sort())

const favoritosFiltrados = computed(() => {
  let list = store.ordenadosPorNivel.filter(p => p.precioFinal <= maxPrice.value)
  if (marcaFiltro.value) list = list.filter(p => p.marca === marcaFiltro.value)
  return [...list].sort((a, b) => {
    if (sort.value === 'precio-asc')  return a.precioFinal - b.precioFinal
    if (sort.value === 'precio-desc') return b.precioFinal - a.precioFinal
    if (sort.value === 'marca-asc')   return a.marca.localeCompare(b.marca)
    return b.nivel - a.nivel
  })
})

function resetFiltros() { sort.value = 'precio-asc'; maxPrice.value = 300; marcaFiltro.value = '' }
function formatPrice(p) { return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(p) }
</script>

<style scoped>
.favoritos { padding: 48px 0 80px; }
.page-header { margin-bottom: 32px; }
.page-title { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; }
.page-sub { font-size: 14px; color: var(--mube-gray-500); margin-top: 4px; }

.empty-state {
  text-align: center; padding: 80px 24px;
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.empty-icon { color: var(--mube-gray-200); }
.empty-state h2 { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 700; }
.empty-state p { color: var(--mube-gray-500); font-size: 15px; }
.btn-go {
  background: var(--mube-accent); color: var(--mube-white);
  padding: 12px 28px; border-radius: 12px; font-size: 15px; font-weight: 500;
  transition: background var(--transition);
}
.btn-go:hover { background: var(--mube-accent-h); }

.controls-bar { margin-bottom: 20px; }
.fav-sort-hint { font-size: 12px; color: var(--mube-gray-500); margin-bottom: 16px; }

.fav-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
.fav-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto;
  gap: 20px;
  align-items: center;
  background: var(--mube-white);
  border: 1px solid var(--mube-gray-200);
  border-radius: var(--radius-lg);
  padding: 16px 20px;
  transition: border-color var(--transition);
}
.fav-item:hover { border-color: var(--mube-gray-500); }
.fav-img { width: 80px; height: 80px; object-fit: cover; border-radius: var(--radius); background: var(--mube-gray-50); }
.fav-brand { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--mube-gray-500); }
.fav-name { font-family: 'Syne', sans-serif; font-size: 17px; font-weight: 700; }
.fav-price { font-size: 16px; font-weight: 600; color: var(--mube-black); margin-top: 4px; }
.fav-price span { font-size: 11px; font-weight: 400; color: var(--mube-gray-500); }

.level-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--mube-gray-500); margin-bottom: 5px; }
.level-stars { display: flex; gap: 2px; }
.star-btn { background: none; border: none; padding: 2px; color: var(--mube-gray-200); transition: color var(--transition), transform 0.1s; }
.star-btn:hover { color: #BA7517; transform: scale(1.15); }
.star-btn.filled { color: #BA7517; }

.fav-remove {
  width: 34px; height: 34px; border-radius: 50%;
  border: 1px solid var(--mube-gray-200);
  background: none; color: var(--mube-gray-500);
  display: flex; align-items: center; justify-content: center;
  transition: all var(--transition);
}
.fav-remove:hover { border-color: #E24B4A; color: #E24B4A; background: #FCEBEB; }

.fav-footer { margin-top: 32px; }
.btn-outline-dark {
  border: 1.5px solid var(--mube-gray-200);
  color: var(--mube-black);
  padding: 11px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  display: inline-block;
  transition: border-color var(--transition), background var(--transition);
}
.btn-outline-dark:hover { border-color: var(--mube-accent); background: var(--mube-accent-light); }

@media (max-width: 640px) {
  .fav-item { grid-template-columns: 60px 1fr; grid-template-rows: auto auto; }
  .fav-level { grid-column: 2; }
  .fav-remove { grid-column: 1 / -1; justify-self: end; }
}
</style>
