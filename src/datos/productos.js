// Los diez productos de la tienda, tal como los devuelve GET /api/productos/ de la API de la semana 8
// (los mismos de las semanas 9 y 10: el precio como texto con dos decimales y sin el costo).
// Esta semana no se piden a la API: el foco es cómo se pasan los datos entre componentes.
export const productos = [
  { id: 1, nombre: "Fanta 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.80", stock: 10, descripcion: "Gaseosa de naranja." },
  { id: 2, nombre: "Coca Cola 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "2.50", stock: 4, descripcion: "Gaseosa cola clásica." },
  { id: 3, nombre: "7up 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.70", stock: 0, descripcion: "Lima-limón, sin cafeína." },
  { id: 4, nombre: "Picaras", categoria: 2, categoria_nombre: "Galletas", precio: "1.00", stock: 12, descripcion: "Galleta con relleno de chocolate." },
  { id: 5, nombre: "Coronita Fresa", categoria: 2, categoria_nombre: "Galletas", precio: "0.70", stock: 3, descripcion: "Galleta con crema de fresa." },
  { id: 6, nombre: "Cheetos", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 12, descripcion: "Snack de maíz con queso." },
  { id: 7, nombre: "Chizito", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 2, descripcion: "Snack de maíz, el de siempre." },
  { id: 8, nombre: "Sublime", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 8, descripcion: "Chocolate con maní." },
  { id: 9, nombre: "Princesa", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 6, descripcion: "Chocolate con galleta." },
  { id: 10, nombre: "Triángulo", categoria: 1, categoria_nombre: "Chocolates", precio: "1.20", stock: 1, descripcion: "Chocolate relleno de maní." },
];

export const categorias = [
  { id: 1, nombre: "Chocolates" },
  { id: 2, nombre: "Galletas" },
  { id: 3, nombre: "Gaseosas" },
  { id: 4, nombre: "Snacks" },
];

// Un precio en soles con dos decimales: "1.80" → "S/ 1.80". La API manda el precio como texto.
export const soles = (monto) => `S/ ${Number(monto).toFixed(2)}`;
