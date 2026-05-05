<template>
  <section :aria-label="ariaLabel">
    <div v-if="loading" class="board-loading" aria-live="polite" aria-busy="true">
      <div v-for="n in 4" :key="n" class="skeleton-card" aria-hidden="true"></div>
    </div>

    <div v-else-if="productos.length === 0" class="board-empty" role="status">
      <p>No hay productos que coincidan con los filtros aplicados.</p>
      <slot name="empty" />
    </div>

    <ul v-else class="board-grid" role="list">
      <li v-for="producto in productos" :key="producto.id" role="listitem">
        <ProductCard :producto="producto" />
      </li>
    </ul>
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  productos:  { type: Array,   required: true },
  loading:    { type: Boolean, default: false },
  ariaLabel:  { type: String,  default: 'Tablero de productos' }
})
</script>

<style scoped>
.board-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  list-style: none;
}
.board-loading {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}
.skeleton-card {
  height: 360px;
  border-radius: var(--radius-lg);
  background: linear-gradient(90deg, var(--mube-gray-50) 25%, var(--mube-gray-100) 50%, var(--mube-gray-50) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.board-empty {
  padding: 48px 24px;
  text-align: center;
  color: var(--mube-gray-500);
  border: 1px dashed var(--mube-gray-200);
  border-radius: var(--radius-lg);
}
</style>
