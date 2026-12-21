// La ficha del producto: ya está hecha. Solo muestra lo que recibe y avisa al padre (onCerrar) para cerrarse.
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
