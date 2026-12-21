// Escrito por un asistente de IA a partir de este pedido:
//   «El encabezado de la tienda con el contador del carrito, leído del contexto.»
// Su respuesta: «Aquí está.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useCarrito } from "./contexto.js";

export default function Encabezado() {
  const { unidades } = useCarrito();
  return (
    <header className="d-flex justify-content-between align-items-center mb-4">
      <h1 className="h3 mb-0">Tienda</h1>
      <span className="badge text-bg-primary fs-6">Carrito ({unidades})</span>
    </header>
  );
}
