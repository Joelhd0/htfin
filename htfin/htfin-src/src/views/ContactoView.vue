<template>
  <div class="contacto">
    <div class="container">

      <header class="page-header">
        <h1 class="page-title">Información del comercio</h1>
      </header>

      <div class="info-grid">
        <section class="info-card" aria-labelledby="who-heading">
          <div class="info-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <h2 id="who-heading" class="info-heading">Quiénes somos</h2>
          <p>Mube es una tienda especializada en zapatillas de calidad para todos los estilos de vida. Fundada en 2020, trabajamos con las mejores marcas del mercado para ofrecerte la mejor selección.</p>
        </section>

        <section class="info-card" aria-labelledby="where-heading">
          <div class="info-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <h2 id="where-heading" class="info-heading">Dónde encontrarnos</h2>
          <address class="info-address">
            <p>Calle Gran Vía 42, 2ª planta</p>
            <p>28013 Madrid, España</p>
            <p class="info-hours">Lun – Vie: 10:00 – 20:00</p>
            <p class="info-hours">Sáb: 10:00 – 14:00</p>
          </address>
        </section>

        <section class="info-card" aria-labelledby="contact-heading">
          <div class="info-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.33h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
          </div>
          <h2 id="contact-heading" class="info-heading">Contacto</h2>
          <ul class="contact-list" role="list">
            <li><span class="contact-label">Email:</span> <a href="mailto:hola@mube.es" class="contact-link">hola@mube.es</a></li>
            <li><span class="contact-label">Teléfono:</span> <a href="tel:+34910000000" class="contact-link">+34 910 000 000</a></li>
            <li><span class="contact-label">Instagram:</span> <a href="#" class="contact-link" aria-label="Instagram de Mube (enlace externo)">@mube.zapatillas</a></li>
          </ul>
        </section>

        <section class="info-card info-card-wide" aria-labelledby="policy-heading">
          <div class="info-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h2 id="policy-heading" class="info-heading">Política de devoluciones</h2>
          <p>Aceptamos devoluciones en un plazo de 30 días desde la compra, siempre que el producto esté en perfectas condiciones y con el embalaje original. Los gastos de envío de devolución corren a cargo del cliente, salvo defecto de fábrica.</p>
        </section>
      </div>

    </div>
  </div>
</template>

<style scoped>
.contacto { padding: 48px 0 80px; }
.page-header { margin-bottom: 40px; }
.page-title { font-family: 'Syne', sans-serif; font-size: 2.2rem; font-weight: 800; }

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.info-card {
  background: var(--mube-white);
  border: 1px solid var(--mube-gray-200);
  border-radius: var(--radius-lg);
  padding: 28px 28px 32px;
}
.info-card-wide { grid-column: 1 / -1; }
.info-icon {
  width: 44px; height: 44px;
  background: var(--mube-accent-light);
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: var(--mube-accent);
  margin-bottom: 16px;
}
.info-heading { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 12px; }
p { font-size: 14px; color: var(--mube-gray-700); line-height: 1.7; }
.info-address { font-style: normal; }
.info-address p { font-size: 14px; color: var(--mube-gray-700); }
.info-hours { color: var(--mube-gray-500); font-size: 13px; }
.contact-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.contact-list li { font-size: 14px; }
.contact-label { color: var(--mube-gray-500); margin-right: 6px; }
.contact-link { color: var(--mube-accent); font-weight: 500; transition: opacity var(--transition); }
.contact-link:hover { opacity: 0.7; }
.contact-link:focus-visible { outline-color: var(--mube-accent); }

@media (max-width: 640px) {
  .info-grid { grid-template-columns: 1fr; }
  .info-card-wide { grid-column: 1; }
}
</style>
