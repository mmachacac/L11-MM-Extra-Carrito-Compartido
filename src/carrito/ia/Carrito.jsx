// Escrito por un asistente de IA a partir de este pedido:
//   «El carrito: la lista de lo agregado, el total en soles y un botón para vaciarlo. Si está
//    vacío, un mensaje.»
// Su respuesta: «Hecho. El total va en un useMemo para no recalcularlo si el carrito no cambió, y lo
// redondeo a céntimos para que no salgan cosas como 5.299999.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useMemo } from "react";
import { soles } from "@datos/productos.js";
import { useCarrito } from "./contexto.js";
import ItemCarrito from "./ItemCarrito.jsx";

export default function Carrito() {
  const { items, quitar, vaciar } = useCarrito();
  const total = useMemo(
    () => Math.round(items.reduce((suma, { precio, cantidad }) => suma + Number(precio) * cantidad, 0) * 100) / 100,
    [items],
  );

  return (
    <section aria-label="Carrito de compras" className="card card-body">
      <h2 className="h4">Carrito de compras</h2>
      {!items.length ? (
        <p className="text-body-secondary mb-0">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((item) => (
              <ItemCarrito key={item.id} item={item} onQuitar={() => quitar(item.id)} />
            ))}
          </ul>
          <p className="fw-bold">Total: {soles(total)}</p>
          <button type="button" className="btn btn-outline-danger" onClick={vaciar}>
            Vaciar carrito
          </button>
        </>
      )}
    </section>
  );
}
