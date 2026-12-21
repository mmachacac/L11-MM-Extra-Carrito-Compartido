// PARTE 2 — Una fila del carrito.
import { soles } from "@datos/productos.js";

export default function ItemCarrito({ item, onQuitar }) {
  // TODO 10. Mostrar el ítem TAL COMO LLEGA por props: "× {cantidad}" y el subtotal (precio × cantidad) en
  //          soles. NO copien la prop a un useState: el estado se inicializa una sola vez y la fila quedaría con
  //          la cantidad vieja (es lo que hace Tarea.js en la guía del aula con useState(tarea)).
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center gap-2">
      <span>
        {item.nombre} <span className="text-body-secondary">× {item.cantidad}</span>
      </span>
      <span>{soles(Number(item.precio) * item.cantidad)}</span>
      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onQuitar}>
        Quitar {item.nombre}
      </button>
    </li>
  );
}
