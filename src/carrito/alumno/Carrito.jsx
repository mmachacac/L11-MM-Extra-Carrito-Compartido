// PARTE 2 — El carrito: lee los ítems del contexto (no recibe props) y le pasa a cada fila su ítem.
import { soles } from "@datos/productos.js";
import { useCarrito } from "./contexto.js";
import ItemCarrito from "./ItemCarrito.jsx";

export default function Carrito() {
  const { items, quitar, vaciar } = useCarrito();

  // TODO 8. El total: la suma de precio × cantidad de cada ítem (el precio llega como texto: Number).
  const total = items.reduce(
    (suma, item) => suma + Number(item.precio) * item.cantidad,
    0
  );

  return (
    <section aria-label="Carrito de compras" className="card card-body">
      <h2 className="h4">Carrito de compras</h2>
      {items.length === 0 ? (
        <p className="text-body-secondary mb-0">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {/* TODO 9. Un <ItemCarrito> por ítem, con key = id, el ítem y onQuitar → quitar(ese id). */}
            {items.map((item) => (
              <ItemCarrito
                key={item.id}
                item={item}
                onQuitar={() => quitar(item.id)}
              />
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
