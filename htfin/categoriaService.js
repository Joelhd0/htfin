export async function getCategorias() {
  const res = await fetch('/data/categorias.json')
  if (!res.ok) throw new Error('Error cargando categorías')
  return res.json()
}
