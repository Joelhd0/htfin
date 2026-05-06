<template>
  <header class="header" role="banner">
    <div class="container header-inner">
      <RouterLink to="/" class="logo" aria-label="Mube — ir a inicio">
        <svg class="logo-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 18h20l-1.5-4a3 3 0 0 0-2.8-2H10l-3-4H4a2 2 0 0 0-2 2v8z"/>
          <path d="M6 18v2"/><path d="M18 18v2"/>
        </svg>
        <span>mu<span class="logo-dot">.</span>be</span>
      </RouterLink>

      <nav role="navigation" aria-label="Navegación principal">
        <ul class="nav-list" role="list">
          <li><RouterLink to="/" class="nav-link" :class="{ active: route.name === 'home' }">Inicio</RouterLink></li>
          <li><RouterLink to="/catalogo" class="nav-link" :class="{ active: route.name === 'catalogo' }">Catálogo</RouterLink></li>
          <li><RouterLink to="/contacto" class="nav-link" :class="{ active: route.name === 'contacto' }">Contacto</RouterLink></li>
          <li>
            <RouterLink to="/favoritos" class="nav-fav" :aria-label="`Ver favoritos${store.total ? ', ' + store.total + ' guardados' : ''}`">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Favoritos
              <span v-if="store.total > 0" class="fav-badge" aria-hidden="true">{{ store.total }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <button class="menu-toggle" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen" aria-controls="mobile-menu" aria-label="Abrir menú de navegación">
        <span class="burger" :class="{ open: menuOpen }" aria-hidden="true"></span>
      </button>
    </div>

    <div v-if="menuOpen" id="mobile-menu" class="mobile-menu" role="dialog" aria-label="Menú móvil">
      <nav>
        <ul role="list">
          <li><RouterLink to="/" @click="menuOpen = false" class="mobile-link">Inicio</RouterLink></li>
          <li><RouterLink to="/catalogo" @click="menuOpen = false" class="mobile-link">Catálogo</RouterLink></li>
          <li><RouterLink to="/contacto" @click="menuOpen = false" class="mobile-link">Contacto</RouterLink></li>
          <li><RouterLink to="/favoritos" @click="menuOpen = false" class="mobile-link">
            Favoritos <span v-if="store.total > 0" class="fav-badge-dark">{{ store.total }}</span>
          </RouterLink></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useFavoritosStore } from '../stores/favoritosStore'

const route = useRoute()
const store = useFavoritosStore()
const menuOpen = ref(false)
</script>

<style scoped>
.header {
  background: var(--mube-black);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
  gap: 32px;
}

.logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 24px;
  color: var(--mube-white);
  letter-spacing: -0.04em;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.logo-icon { color: var(--mube-accent); }
.logo-dot { color: var(--mube-accent); }

.nav-list {
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
}

.nav-link {
  color: rgba(250,250,248,0.55);
  font-size: 14px;
  font-weight: 400;
  padding: 6px 12px;
  border-radius: 8px;
  transition: color var(--transition), background var(--transition);
}
.nav-link:hover { color: var(--mube-white); background: rgba(255,255,255,0.06); }
.nav-link.active { color: var(--mube-white); }
.nav-link:focus-visible { outline-color: var(--mube-accent); }

.nav-fav {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--mube-accent);
  color: var(--mube-white);
  font-size: 14px;
  font-weight: 500;
  padding: 7px 16px;
  border-radius: 10px;
  transition: background var(--transition), transform 0.1s;
  margin-left: 8px;
}
.nav-fav:hover { background: var(--mube-accent-h); }
.nav-fav:active { transform: scale(0.97); }

.fav-badge {
  background: var(--mube-white);
  color: var(--mube-accent-h);
  border-radius: 50%;
  width: 20px; height: 20px;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  padding: 8px;
}
.burger, .burger::before, .burger::after {
  display: block;
  width: 22px; height: 2px;
  background: var(--mube-white);
  border-radius: 2px;
  transition: var(--transition);
  position: relative;
}
.burger::before, .burger::after {
  content: '';
  position: absolute;
  left: 0;
}
.burger::before { top: -6px; }
.burger::after { top: 6px; }
.burger.open { background: transparent; }
.burger.open::before { transform: rotate(45deg); top: 0; }
.burger.open::after { transform: rotate(-45deg); top: 0; }

.mobile-menu {
  background: var(--mube-gray-800);
  padding: 16px 24px 24px;
}
.mobile-menu ul { list-style: none; display: flex; flex-direction: column; gap: 4px; }
.mobile-link {
  display: block;
  color: rgba(250,250,248,0.8);
  font-size: 18px;
  font-family: 'Syne', sans-serif;
  font-weight: 600;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  transition: color var(--transition);
}
.mobile-link:hover { color: var(--mube-accent); }
.fav-badge-dark {
  background: var(--mube-accent);
  color: white;
  border-radius: 50%;
  width: 20px; height: 20px;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 6px;
}

@media (max-width: 768px) {
  nav { display: none; }
  .menu-toggle { display: block; }
}
</style>
