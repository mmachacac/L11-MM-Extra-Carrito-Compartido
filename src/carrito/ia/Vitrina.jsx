// Escrito por un asistente de IA a partir de este pedido:
//   «La vitrina: las tarjetas de los productos con un filtro por categoría arriba. Cada tarjeta tiene un
//    botón Agregar que avisa a la Tienda; un clic en la tarjeta abre la ficha.»
// Su respuesta: «Listo. Para agregar, paso la posición de la tarjeta y tomo el producto de la lista
// original: así la Tienda siempre recibe el objeto completo, con todos sus campos.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useState } from "react";
import { categorias } from "@datos/productos.js";
import TarjetaProducto from "./TarjetaProducto.jsx";

export default function Vitrina({ productos, onAgregar, onVerDetalle }) {
  const [categoria, setCategoria] = useState("todas");
  const visibles = categoria === "todas" ? productos : productos.filter((p) => p.categoria === Number(categoria));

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
        {visibles.map((producto, posicion) => (
          <TarjetaProducto
            key={producto.id}
            producto={producto}
            onAgregar={() => onAgregar(productos[posicion])}
            onVerDetalle={() => onVerDetalle(producto)}
          />
        ))}
      </div>
    </section>
  );
}
