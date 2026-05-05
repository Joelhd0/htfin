<template>
  <div class="home">

    <!-- HERO -->
    <section class="hero" aria-label="Presentación de Mube">
      <div class="container hero-inner">
        <div class="hero-text">
          <p class="hero-pre">Nueva colección 2025</p>
          <h1 class="hero-title">Zapatillas para<br><span class="hero-accent">cada paso.</span></h1>
          <p class="hero-desc">Casual, basket y running. Encontrarás tu próximo par en Mube.</p>
          <div class="hero-ctas">
            <RouterLink to="/catalogo" class="btn-primary">Ver catálogo</RouterLink>
            <RouterLink to="/catalogo?cat=running" class="btn-outline">Running →</RouterLink>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="hero-shoe-wrap">
            <div class="hero-shoe"></div>
            <div class="hero-glow"></div>
          </div>
          <div class="hero-tags">
            <span class="hero-tag tag-casual">Casual</span>
            <span class="hero-tag tag-basket">Basket</span>
            <span class="hero-tag tag-running">Running</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORÍAS -->
    <section class="section-cats" aria-labelledby="cats-heading">
      <div class="container">
        <h2 id="cats-heading" class="section-title">Explorar categorías</h2>
        <div class="cats-grid" role="list">
          <RouterLink
            v-for="cat in categorias"
            :key="cat.id"
            :to="cat.id !== 'hiking' ? `/catalogo?cat=${cat.id}` : '#'"
            class="cat-card"
            :class="{ disabled: cat.id === 'hiking' }"
            :style="{ '--cat-color': cat.color, '--cat-light': cat.colorLight, '--cat-dark': cat.colorDark }"
            :aria-label="`${cat.nombre} — ${cat.descripcion}${cat.id === 'hiking' ? ' (próximamente)' : ''}`"
            :aria-disabled="cat.id === 'hiking'"
            role="listitem"
            @click.prevent="cat.id !== 'hiking' ? goToCat(cat.id) : null"
          >
            <span class="cat-card-name">{{ cat.nombre }}</span>
            <p class="cat-card-desc">{{ cat.descripcion }}</p>
            <span v-if="cat.id !== 'hiking'" class="cat-card-arrow" aria-hidden="true">→</span>
            <span v-else class="cat-card-soon">Próximamente</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- DESTACADOS -->
    <section class="section-featured" aria-labelledby="featured-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="featured-heading" class="section-title">Novedades</h2>
          <RouterLink to="/catalogo" class="ver-todos" aria-label="Ver todos los productos del catálogo">Ver todos →</RouterLink>
        </div>
        <ProductBoard
          :productos="muestra"
          :loading="loading"
          aria-label="Selección de productos destacados"
        />
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCategorias } from '../services/categoriaService'
import { getProductosMuestra } from '../services/productoService'
import ProductBoard from '../components/ProductBoard.vue'

const router = useRouter()
const categorias = ref([])
const muestra = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    ;[categorias.value, muestra.value] = await Promise.all([
      getCategorias(),
      getProductosMuestra(4)
    ])
  } finally {
    loading.value = false
  }
})

function goToCat(id) {
  router.push({ path: '/catalogo', query: { cat: id } })
}
</script>

<style scoped>
/* HERO */
.hero {
  background: var(--mube-black);
  padding: 64px 0 72px;
  overflow: hidden;
}
.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}
.hero-pre {
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--mube-accent);
  margin-bottom: 16px;
}
.hero-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.4rem, 4vw, 3.6rem);
  font-weight: 800;
  color: var(--mube-white);
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin-bottom: 20px;
}
.hero-accent { color: var(--mube-accent); }
.hero-desc { font-size: 16px; color: rgba(250,250,248,0.6); max-width: 380px; margin-bottom: 32px; line-height: 1.7; }
.hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
.btn-primary {
  background: var(--mube-accent);
  color: var(--mube-white);
  padding: 13px 28px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 500;
  transition: background var(--transition), transform 0.1s;
}
.btn-primary:hover { background: var(--mube-accent-h); }
.btn-primary:active { transform: scale(0.97); }
.btn-outline {
  background: transparent;
  color: var(--mube-white);
  padding: 13px 24px;
  border-radius: 12px;
  font-size: 15px;
  border: 1.5px solid rgba(255,255,255,0.2);
  transition: border-color var(--transition), background var(--transition);
}
.btn-outline:hover { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.05); }

.hero-visual { display: flex; flex-direction: column; align-items: center; gap: 24px; }
.hero-shoe-wrap { position: relative; width: 220px; height: 180px; }
.hero-shoe {
  width: 200px; height: 100px;
  background: var(--mube-accent);
  border-radius: 60% 60% 40% 40% / 70% 70% 30% 30%;
  position: absolute;
  top: 40px; left: 10px;
  opacity: 0.9;
}
.hero-glow {
  width: 180px; height: 20px;
  background: var(--mube-accent);
  border-radius: 50%;
  position: absolute;
  bottom: 10px; left: 20px;
  opacity: 0.25;
  filter: blur(12px);
}
.hero-tags { display: flex; gap: 8px; }
.hero-tag {
  font-size: 12px;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: 100px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.tag-casual { background: #E1F5EE; color: #085041; }
.tag-basket { background: #E6F1FB; color: #0C447C; }
.tag-running { background: #FAECE7; color: #712B13; }

/* CATEGORÍAS */
.section-cats { padding: 72px 0 0; }
.section-title {
  font-family: 'Syne', sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--mube-black);
  margin-bottom: 28px;
}
.cats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.cat-card {
  background: var(--cat-light);
  border: 1.5px solid transparent;
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  cursor: pointer;
}
.cat-card:not(.disabled):hover {
  border-color: var(--cat-color);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(17,17,16,0.07);
}
.cat-card.disabled { cursor: not-allowed; opacity: 0.6; }
.cat-card-name {
  font-family: 'Syne', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--cat-dark);
}
.cat-card-desc { font-size: 13px; color: var(--cat-dark); opacity: 0.7; }
.cat-card-arrow { font-size: 18px; color: var(--cat-color); margin-top: 4px; }
.cat-card-soon { font-size: 11px; background: rgba(0,0,0,0.08); color: var(--cat-dark); padding: 3px 8px; border-radius: 6px; width: fit-content; }

/* DESTACADOS */
.section-featured { padding: 64px 0; }
.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 28px;
}
.ver-todos { font-size: 14px; color: var(--mube-accent); font-weight: 500; transition: opacity var(--transition); }
.ver-todos:hover { opacity: 0.7; }

@media (max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; }
  .hero-visual { display: none; }
  .cats-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .cats-grid { grid-template-columns: 1fr 1fr; }
  .hero { padding: 40px 0 48px; }
}
</style>
