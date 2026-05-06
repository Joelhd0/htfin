<template>
  <div class="filter-bar" role="search" :aria-label="ariaLabel">
    <div class="filter-group">
      <label for="sort-select" class="filter-label">Ordenar</label>
      <select id="sort-select" class="filter-select" :value="sort" @change="emit('update:sort', $event.target.value)">
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
        <option value="marca-asc">Marca: A → Z</option>
        <option value="nombre-asc">Nombre: A → Z</option>
      </select>
    </div>

    <div class="filter-group">
      <label :for="'price-range-' + uid" class="filter-label">Precio máx.</label>
      <div class="range-wrap">
        <input
          :id="'price-range-' + uid"
          type="range"
          class="filter-range"
          min="50" max="300" step="10"
          :value="maxPrice"
          :aria-valuemin="50" :aria-valuemax="300" :aria-valuenow="maxPrice"
          :aria-label="`Precio máximo: ${maxPrice} euros`"
          @input="emit('update:maxPrice', Number($event.target.value))"
        />
        <span class="range-val" aria-live="polite" aria-atomic="true">{{ maxPrice }} €</span>
      </div>
    </div>

    <div class="filter-group">
      <label for="marca-select" class="filter-label">Marca</label>
      <select id="marca-select" class="filter-select" :value="marca" @change="emit('update:marca', $event.target.value)">
        <option value="">Todas las marcas</option>
        <option v-for="m in marcas" :key="m" :value="m">{{ m }}</option>
      </select>
    </div>

    <button v-if="hasFilters" class="reset-btn" @click="emit('reset')" aria-label="Limpiar todos los filtros">
      Limpiar filtros
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  sort:     { type: String, default: 'precio-asc' },
  maxPrice: { type: Number, default: 300 },
  marca:    { type: String, default: '' },
  marcas:   { type: Array,  default: () => [] },
  ariaLabel:{ type: String, default: 'Filtros y ordenación de productos' }
})
const emit = defineEmits(['update:sort', 'update:maxPrice', 'update:marca', 'reset'])
const uid = Math.random().toString(36).slice(2, 7)
const hasFilters = computed(() => props.sort !== 'precio-asc' || props.maxPrice < 300 || props.marca !== '')
</script>

<style scoped>
.filter-bar {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  flex-wrap: wrap;
  background: var(--mube-gray-50);
  border: 1px solid var(--mube-gray-200);
  padding: 14px 18px;
  border-radius: var(--radius);
}
.filter-group { display: flex; flex-direction: column; gap: 5px; }
.filter-label { font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: var(--mube-gray-500); }
.filter-select {
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  padding: 7px 12px;
  border: 1px solid var(--mube-gray-200);
  border-radius: 8px;
  background: var(--mube-white);
  color: var(--mube-black);
  min-width: 160px;
}
.filter-select:focus-visible { outline: 2px solid var(--mube-accent); }
.range-wrap { display: flex; align-items: center; gap: 10px; }
.filter-range { width: 120px; accent-color: var(--mube-accent); }
.range-val { font-size: 13px; font-weight: 500; color: var(--mube-black); min-width: 40px; }
.reset-btn {
  background: none;
  border: 1px solid var(--mube-gray-200);
  border-radius: 8px;
  padding: 7px 14px;
  font-size: 13px;
  color: var(--mube-gray-700);
  transition: all var(--transition);
  align-self: flex-end;
}
.reset-btn:hover { border-color: var(--mube-accent); color: var(--mube-accent); }
</style>
