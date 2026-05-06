<template>
  <article
    class="product-card"
    :style="{ '--cat-color': catColor, '--cat-light': catLight, '--cat-dark': catDark }"
    :aria-label="`${producto.marca} ${producto.nombre}, categoría ${producto.categoriaId}`"
  >
    <div class="card-img-wrap">
      <img
        :src="producto.imagen"
        :alt="`${producto.marca} ${producto.nombre}`"
        class="card-img"
        loading="lazy"
        width="400"
        height="400"
      />
      <span class="cat-badge" :style="{ background: catLight, color: catDark }">
        {{ producto.categoriaId }}
      </span>
      <span v-if="producto.nuevo" class="new-badge" aria-label="Producto nuevo">Nuevo</span>
      <button
        class="fav-btn"
        :aria-pressed="isFav"
        :aria-label="isFav ? `Quitar ${producto.nombre} de favoritos` : `Añadir ${producto.nombre} a favoritos`"
        @click.stop="toggleFav"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" :fill="isFav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>

    <div class="card-body">
      <p class="card-brand">{{ producto.marca }}</p>
      <h3 class="card-name">{{ producto.nombre }}</h3>

      <div class="card-prices">
        <span class="price-final">{{ formatPrice(producto.precioFinal) }}</span>
        <span v-if="producto.tieneDescuento" class="price-orig">{{ formatPrice(producto.precioIVA) }}</span>
        <span v-if="producto.tieneDescuento" class="discount-badge" aria-label="`${producto.descuento}% de descuento`">
          -{{ producto.descuento }}%
        </span>
      </div>

      <p class="price-note">IVA incluido</p>

      <div v-if="producto.stockBajo" class="stock-warn" role="status" aria-live="polite">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Solo quedan {{ producto.stock }}
      </div>

      <button
        class="add-btn"
        :class="{ active: isFav }"
        :aria-pressed="isFav"
        @click="toggleFav"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" :fill="isFav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        {{ isFav ? 'En favoritos' : 'Añadir a favoritos' }}
      </button>
    </div>

    <div v-if="showToast" class="toast" role="status" aria-live="assertive">
      {{ isFav ? 'Añadido a favoritos' : 'Eliminado de favoritos' }}
    </div>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useFavoritosStore } from '../stores/favoritosStore'

const props = defineProps({
  producto: { type: Object, required: true }
})

const store = useFavoritosStore()
const isFav = computed(() => store.esFavorito(props.producto.id))
const showToast = ref(false)

const catColors = {
  casual: { color: '#1D9E75', light: '#E1F5EE', dark: '#085041' },
  basket: { color: '#378ADD', light: '#E6F1FB', dark: '#0C447C' },
  running: { color: '#D85A30', light: '#FAECE7', dark: '#712B13' },
  hiking:  { color: '#888780', light: '#F1EFE8', dark: '#444441' }
}
const catColor = computed(() => catColors[props.producto.categoriaId]?.color || '#888780')
const catLight = computed(() => catColors[props.producto.categoriaId]?.light || '#F1EFE8')
const catDark  = computed(() => catColors[props.producto.categoriaId]?.dark  || '#444441')

function toggleFav() {
  store.toggleFavorito(props.producto)
  showToast.value = true
  setTimeout(() => showToast.value = false, 2000)
}

function formatPrice(p) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(p)
}
</script>

<style scoped>
.product-card {
  background: var(--mube-white);
  border: 1px solid var(--mube-gray-200);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  border-color: var(--cat-color);
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(17,17,16,0.08);
}
.product-card:focus-within { outline: 2px solid var(--mube-accent); outline-offset: 2px; }

.card-img-wrap { position: relative; }
.card-img { width: 100%; aspect-ratio: 1; object-fit: cover; background: var(--mube-gray-50); }

.cat-badge {
  position: absolute; top: 10px; left: 10px;
  font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.08em;
  padding: 3px 10px; border-radius: 100px;
}
.new-badge {
  position: absolute; top: 10px; left: 10px;
  margin-top: 26px;
  background: var(--mube-accent); color: var(--mube-white);
  font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.06em;
  padding: 3px 10px; border-radius: 100px;
}
.fav-btn {
  position: absolute; top: 10px; right: 10px;
  width: 34px; height: 34px;
  border-radius: 50%;
  border: 1px solid var(--mube-gray-200);
  background: white;
  display: flex; align-items: center; justify-content: center;
  color: var(--mube-gray-500);
  transition: all var(--transition);
}
.fav-btn:hover { background: var(--mube-accent-light); border-color: var(--mube-accent); color: var(--mube-accent); }
.fav-btn[aria-pressed="true"] { background: var(--mube-accent-light); border-color: var(--mube-accent); color: var(--mube-accent); }

.card-body { padding: 12px 14px 16px; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.card-brand { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--mube-gray-500); }
.card-name { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 600; color: var(--mube-black); }

.card-prices { display: flex; align-items: baseline; gap: 6px; margin-top: 6px; }
.price-final { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--mube-black); }
.price-orig { font-size: 13px; text-decoration: line-through; color: var(--mube-gray-500); }
.discount-badge { font-size: 11px; background: #E1F5EE; color: #085041; padding: 2px 7px; border-radius: 5px; font-weight: 600; }
.price-note { font-size: 10px; color: var(--mube-gray-500); }

.stock-warn {
  display: flex; align-items: center; gap: 5px;
  font-size: 12px; color: #854F0B;
  background: #FAEEDA;
  padding: 4px 10px; border-radius: 6px;
  margin-top: 4px;
}

.add-btn {
  margin-top: auto;
  padding-top: 12px;
  width: 100%;
  padding: 10px;
  background: var(--mube-black);
  color: var(--mube-white);
  border: none; border-radius: 10px;
  font-size: 13px; font-weight: 500;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  transition: background var(--transition), transform 0.1s;
  margin-top: 10px;
}
.add-btn:hover { background: var(--mube-accent); }
.add-btn.active { background: var(--mube-accent); }
.add-btn:active { transform: scale(0.97); }

.toast {
  position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
  background: var(--mube-black); color: var(--mube-white);
  font-size: 12px; padding: 6px 14px; border-radius: 8px;
  white-space: nowrap;
  animation: fadeInOut 2s ease forwards;
}
@keyframes fadeInOut {
  0% { opacity: 0; transform: translateX(-50%) translateY(6px); }
  15% { opacity: 1; transform: translateX(-50%) translateY(0); }
  75% { opacity: 1; }
  100% { opacity: 0; }
}
</style>
