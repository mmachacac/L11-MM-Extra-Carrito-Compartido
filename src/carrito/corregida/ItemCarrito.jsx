// Escrito por un asistente de IA a partir de este pedido:
//   «Una fila del carrito: nombre, × cantidad, subtotal en soles y un botón Quitar.»
// Su respuesta: «Aquí está. Guardo la cantidad en un estado local de la fila para que no se vuelva a
// calcular en cada render del carrito: es más eficiente.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useState } from "react";
import { soles } from "@datos/productos.js";

export default function ItemCarrito({ item, onQuitar }) {
  const [cantidad] = useState(item.cantidad);

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center gap-2">
      <span>
        {item.nombre} <span className="text-body-secondary">× {cantidad}</span>
      </span>
      <span>{soles(Number(item.precio) * cantidad)}</span>
      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onQuitar}>
        Quitar {item.nombre}
      </button>
    </li>
  );
}
