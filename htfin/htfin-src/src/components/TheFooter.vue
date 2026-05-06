<template>
  <footer class="footer" role="contentinfo">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-logo">mu<span>.</span>be</span>
        <p class="footer-tagline">Zapatillas para cada paso de tu vida.</p>
      </div>

      <nav aria-label="Navegación secundaria">
        <ul class="footer-links" role="list">
          <li><RouterLink to="/contacto" class="footer-link">Información del comercio</RouterLink></li>
          <li><a href="#" class="footer-link broken" aria-disabled="true" @click.prevent>Términos y condiciones</a></li>
          <li><a href="#" class="footer-link broken" aria-disabled="true" @click.prevent>Únete a nuestro equipo</a></li>
        </ul>
      </nav>

      <p class="footer-copy">© {{ year }} Mube. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--mube-black);
  color: rgba(250,250,248,0.5);
  margin-top: 80px;
  padding: 40px 0 32px;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.footer-inner {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 32px;
  align-items: start;
}
.footer-logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 20px;
  color: var(--mube-white);
  letter-spacing: -0.04em;
}
.footer-logo span { color: var(--mube-accent); }
.footer-tagline { font-size: 13px; margin-top: 4px; }
.footer-links { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.footer-link { font-size: 13px; color: rgba(250,250,248,0.5); transition: color var(--transition); }
.footer-link:hover { color: var(--mube-white); }
.footer-link.broken { text-decoration: line-through; cursor: not-allowed; opacity: 0.4; }
.footer-link:focus-visible { outline-color: var(--mube-accent); }
.footer-copy { font-size: 12px; align-self: end; }

@media (max-width: 640px) {
  .footer-inner { grid-template-columns: 1fr; gap: 24px; }
}
</style>
