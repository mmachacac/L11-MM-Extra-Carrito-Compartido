// PARTE 3 — El encabezado: NO recibe props. Lo que muestra sale del contexto del carrito.
import { useCarrito } from "./contexto.js";
export default function Encabezado() {
  // TODO 13. Leer `unidades` con useCarrito() (de ./contexto.js) y mostrarlas en lugar del 0.
  const { unidades } = useCarrito();
  return (
    <header className="d-flex justify-content-between align-items-center mb-4">
      <h1 className="h3 mb-0">Tienda</h1>
      <span className="badge text-bg-primary fs-6">Carrito ({unidades})</span>
    </header>
  );
}
