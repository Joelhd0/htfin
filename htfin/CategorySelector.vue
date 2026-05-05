<template>
  <div class="cat-selector" role="group" :aria-label="label">
    <button
      class="cat-pill all"
      :class="{ active: !selected }"
      :aria-pressed="!selected"
      @click="emit('select', null)"
    >
      Todas
    </button>
    <button
      v-for="cat in categorias"
      :key="cat.id"
      class="cat-pill"
      :class="{ active: selected === cat.id, empty: cat.id === 'hiking' }"
      :style="{ '--cat-color': cat.color, '--cat-light': cat.colorLight, '--cat-dark': cat.colorDark }"
      :aria-pressed="selected === cat.id"
      :aria-label="`${cat.nombre}${cat.id === 'hiking' ? ' — próximamente' : ''}`"
      :disabled="cat.id === 'hiking'"
      @click="emit('select', cat.id)"
    >
      {{ cat.nombre }}
      <span v-if="cat.id === 'hiking'" class="soon-tag" aria-hidden="true">Próx.</span>
    </button>
  </div>
</template>

<script setup>
defineProps({
  categorias: { type: Array, required: true },
  selected: { type: String, default: null },
  label: { type: String, default: 'Filtrar por categoría' }
})
const emit = defineEmits(['select'])
</script>

<style scoped>
.cat-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.cat-pill {
  padding: 8px 20px;
  border-radius: 100px;
  font-size: 13px;
  font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  border: 1.5px solid transparent;
  transition: all var(--transition);
  background: var(--mube-gray-50);
  color: var(--mube-gray-700);
  border-color: var(--mube-gray-200);
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}
.cat-pill:not(:disabled):hover {
  background: var(--cat-light, var(--mube-gray-100));
  border-color: var(--cat-color, var(--mube-gray-500));
  color: var(--cat-dark, var(--mube-gray-800));
}
.cat-pill.active {
  background: var(--cat-light, var(--mube-gray-100));
  border-color: var(--cat-color, var(--mube-gray-500));
  color: var(--cat-dark, var(--mube-gray-800));
  font-weight: 600;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cat-color, var(--mube-gray-500)) 20%, transparent);
}
.cat-pill.all.active {
  background: var(--mube-gray-100);
  border-color: var(--mube-gray-500);
  color: var(--mube-gray-800);
  box-shadow: 0 0 0 3px rgba(136,135,128,0.2);
}
.cat-pill:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.soon-tag {
  font-size: 10px;
  background: var(--mube-gray-200);
  color: var(--mube-gray-700);
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
}
</style>
