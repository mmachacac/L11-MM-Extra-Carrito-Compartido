// PARTE 1 — La vitrina: recibe los productos y dos funciones del padre (onAgregar, onVerDetalle).
// Las pruebas están en src/pruebas/P1-vitrina.test.jsx. Comprueben con: npm run duelo
import { useState } from "react";
import { categorias } from "@datos/productos.js";
import TarjetaProducto from "./TarjetaProducto.jsx";

export default function Vitrina({ productos, onAgregar, onVerDetalle }) {
  // El filtro es estado de la Vitrina: nadie más lo necesita, así que NO se eleva a la Tienda.
  const [categoria, setCategoria] = useState("todas");

  // TODO 1. `visibles`: con "todas", todos los productos; si no, solo los de esa categoría.
  //         Ojo: el value del <select> llega como texto ("4") y producto.categoria es número (4).
  const visibles = categoria === "todas"
    ? productos
    : productos.filter(p => p.categoria === Number(categoria));

  return (
    <section aria-labelledby="titulo-vitrina">
      <div className="d-flex align-items-center gap-3 mb-3">
        <h2 id="titulo-vitrina" className="h4 mb-0">Vitrina</h2>
        <label htmlFor="categoria" className="form-label mb-0">Categoría</label>
        <select id="categoria" className="form-select w-auto" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="todas">Todas</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </div>
      <div className="row row-cols-2 row-cols-md-3 g-3">
        {/* TODO 2. Una <TarjetaProducto> por cada producto VISIBLE, con key, el producto, y dos funciones:
                    onAgregar → avisa al padre con onAgregar(ESE producto)
                    onVerDetalle → avisa al padre con onVerDetalle(ESE producto)
                    Nada de posiciones: al filtrar, la posición en `visibles` no es la misma que en `productos`
                    (es el error de la guía del aula con los filtros de tareas). */}
        {visibles.map((producto) => (
          <TarjetaProducto
            key={producto.id}
            producto={producto}
            onAgregar={() => onAgregar(producto)}
            onVerDetalle={() => onVerDetalle(producto)}
          />
        ))}
      </div>
    </section>
  );
}
