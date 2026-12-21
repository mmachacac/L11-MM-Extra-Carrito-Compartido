// Escrito por un asistente de IA a partir de este pedido:
//   «La ficha de un producto: descripción, categoría, precio y stock, con un botón Cerrar.»
// Su respuesta: «Listo.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { soles } from "@datos/productos.js";

export default function Detalle({ producto, onCerrar }) {
  return (
    <aside aria-label="Detalle del producto" className="alert alert-info mt-3">
      <h3 className="h5">{producto.nombre}</h3>
      <p className="mb-1">{producto.descripcion}</p>
      <p className="mb-2">
        {producto.categoria_nombre} · {soles(producto.precio)} · stock {producto.stock}
      </p>
      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onCerrar}>
        Cerrar
      </button>
    </aside>
  );
}
