const base = 'https://images.unsplash.com'

export const shoes = [
  { id: 1, nombre: 'Air Runner Pro', imagen: `${base}/photo-1542291026-7eec264c27ff?w=500&q=80`, precio: 289000, marca: 'Nike', categoria: 'Deportivo', tallas: [38, 39, 40, 41, 42], color: 'Rojo', descripcion: 'Zapatilla ligera para correr, con amortiguación y suela antideslizante.' },
  { id: 2, nombre: 'Classic Oxford', imagen: `${base}/photo-1614252235316-8c857d38b5f4?w=500&q=80`, precio: 245000, marca: 'Clarks', categoria: 'Formal', tallas: [39, 40, 41, 42, 43], color: 'Café', descripcion: 'Zapato de cuero para oficina y eventos, con suela flexible.' },
  { id: 3, nombre: 'Street Low', imagen: `${base}/photo-1549298916-b41d501d3772?w=500&q=80`, precio: 199000, marca: 'Adidas', categoria: 'Casual', tallas: [36, 37, 38, 39, 40], color: 'Blanco', descripcion: 'Tenis urbano cómodo para uso diario, combina con todo.' },
  { id: 4, nombre: 'Trail Boot', imagen: `${base}/photo-1520639888713-7851133b1ed0?w=500&q=80`, precio: 329000, marca: 'Timberland', categoria: 'Botas', tallas: [40, 41, 42, 43, 44], color: 'Miel', descripcion: 'Bota resistente al agua, ideal para caminatas y clima frío.' },
  { id: 5, nombre: 'Playa Soft', imagen: `${base}/photo-1603487742131-4160ec999306?w=500&q=80`, precio: 89000, marca: 'Havaianas', categoria: 'Sandalias', tallas: [35, 36, 37, 38, 39], color: 'Azul', descripcion: 'Sandalia liviana y flexible para clima cálido.' },
  { id: 6, nombre: 'Court Master', imagen: `${base}/photo-1595950653106-6c9ebd614d3a?w=500&q=80`, precio: 259000, marca: 'Puma', categoria: 'Deportivo', tallas: [38, 39, 40, 41], color: 'Negro', descripcion: 'Calzado deportivo con soporte lateral para entrenamiento.' },
  { id: 7, nombre: 'Derby Elegance', imagen: `${base}/photo-1533867617858-e7b97e060509?w=500&q=80`, precio: 275000, marca: 'Clarks', categoria: 'Formal', tallas: [39, 40, 41, 42], color: 'Negro', descripcion: 'Zapato clásico de cordones con acabado pulido.' },
  { id: 8, nombre: 'Daily Canvas', imagen: `${base}/photo-1525966222134-fcfa99b8ae77?w=500&q=80`, precio: 149000, marca: 'Converse', categoria: 'Casual', tallas: [36, 37, 38, 39, 40, 41], color: 'Negro', descripcion: 'Tenis de lona clásico, liviano y fácil de combinar.' },
  { id: 9, nombre: 'Summit Hiker', imagen: `${base}/photo-1608256246200-53e635b5b65f?w=500&q=80`, precio: 349000, marca: 'Columbia', categoria: 'Botas', tallas: [40, 41, 42, 43], color: 'Gris', descripcion: 'Bota de montaña con agarre reforzado y soporte de tobillo.' },
  { id: 10, nombre: 'Sunny Slide', imagen: `${base}/photo-1562273138-f46be4ebdf33?w=500&q=80`, precio: 99000, marca: 'Adidas', categoria: 'Sandalias', tallas: [36, 37, 38, 39, 40], color: 'Blanco', descripcion: 'Chancla acolchada para descanso después del entrenamiento.' },
  { id: 11, nombre: 'Velocity X', imagen: `${base}/photo-1491553895911-0055eca6402d?w=500&q=80`, precio: 319000, marca: 'Nike', categoria: 'Deportivo', tallas: [39, 40, 41, 42, 43], color: 'Verde', descripcion: 'Zapatilla de running con placa de respuesta para mayor impulso.' },
  { id: 12, nombre: 'Loafer Urban', imagen: `${base}/photo-1531310197839-ccf54634509e?w=500&q=80`, precio: 229000, marca: 'Clarks', categoria: 'Casual', tallas: [39, 40, 41, 42], color: 'Café', descripcion: 'Mocasín de cuero suave, elegante y cómodo para el día a día.' },
]

// Simula una petición a una API usando una Promesa
export function fetchShoes() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(shoes), 500)
  })
}