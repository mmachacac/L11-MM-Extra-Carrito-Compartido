// Escrito por un asistente de IA a partir de este pedido:
//   «Una tarjeta de producto con Bootstrap: nombre, precio y un botón Agregar. Si se hace clic en la
//    tarjeta, que se abra la ficha del producto.»
// Su respuesta: «Hecho. Puse el onClick en el <article> para que toda la tarjeta sea clicable, y el
// botón llama directamente a onAgregar.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { soles } from "@datos/productos.js";

export default function TarjetaProducto({ producto, onAgregar, onVerDetalle }) {
  return (
    <div className="col">
      <article
        className="card h-100"
        aria-label={producto.nombre}
        onClick={onVerDetalle}
        style={{ cursor: "pointer" }}
      >
        <div className="card-body">
          <h3 className="h6 card-title">{producto.nombre}</h3>
          <p className="card-text mb-2">{soles(producto.precio)}</p>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={(evento) => {
              evento.stopPropagation();
              onAgregar();
            }}
          >
            Agregar {producto.nombre}
          </button>
        </div>
      </article>
    </div>
  );
}
