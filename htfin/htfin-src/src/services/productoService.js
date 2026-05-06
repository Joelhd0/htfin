const IVA = 0.21

function calcularCampos(p) {
  const precioConDescuento = p.descuento > 0
    ? p.precio * (1 - p.descuento / 100)
    : p.precio
  return {
    ...p,
    precioIVA: Math.round(p.precio * (1 + IVA) * 100) / 100,
    precioFinal: Math.round(precioConDescuento * (1 + IVA) * 100) / 100,
    tieneDescuento: p.descuento > 0,
    agotado: p.stock === 0,
    stockBajo: p.stock > 0 && p.stock <= 5
  }
}

export async function getProductos() {
  const res = await fetch('/data/productos.json')
  if (!res.ok) throw new Error('Error cargando productos')
  const data = await res.json()
  return data.map(calcularCampos)
}

export async function getProductosPorCategoria(categoriaId) {
  const todos = await getProductos()
  return todos.filter(p => p.categoriaId === categoriaId)
}

export async function getProductosMuestra(cantidad = 4) {
  const todos = await getProductos()
  const shuffled = [...todos].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, cantidad)
}
