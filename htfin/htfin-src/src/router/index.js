import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/catalogo', name: 'catalogo', component: () => import('../views/CatalogoView.vue') },
  { path: '/favoritos', name: 'favoritos', component: () => import('../views/FavoritosView.vue') },
  { path: '/contacto', name: 'contacto', component: () => import('../views/ContactoView.vue') }
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})
