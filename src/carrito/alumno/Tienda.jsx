// PARTES 2 y 3 — La Tienda: el PADRE común de la Vitrina, el Carrito y el Encabezado.
// El carrito vive AQUÍ (estado elevado): lo cambia la Vitrina (por una función que recibe en props) y lo leen el
// Carrito y el Encabezado (por el contexto). Pruebas: P2-estado-elevado.test.jsx y P3-estado-global.test.jsx.
import { useState } from "react";
import Carrito from "./Carrito.jsx";
import { CarritoContext } from "./contexto.js";
import Detalle from "./Detalle.jsx";
import Encabezado from "./Encabezado.jsx";
import Vitrina from "./Vitrina.jsx";

export default function Tienda({ productos }) {
  const [items, setItems] = useState([]); // [{ id, nombre, precio, cantidad }]
  const [detalle, setDetalle] = useState(null); // el producto cuya ficha se ve, o null

  function agregar(producto) {
    // TODO 5. Si el producto ya está en el carrito, un arreglo NUEVO donde ese ítem tiene cantidad + 1
    //         (un objeto nuevo, con ...item: nada de item.cantidad++). Si no está, al final un ítem nuevo con
    //         { id, nombre, precio, cantidad: 1 }. Usen setItems((previos) => ...). Busquen por id, no por posición.
    setItems((previos) => {
      if (previos.some((item) => item.id === producto.id)) {
        return previos.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...previos, {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: 1
      }];
    });
  }

  function quitar(id) {
    // TODO 6. Una unidad menos de ese ítem; si llega a 0, la fila desaparece (map y luego filter).
    setItems((previos) =>
      previos
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  function vaciar() {
    // TODO 7. El carrito vacío.
    setItems([]);
  }

  // TODO 11. (Parte 3) Las UNIDADES del carrito: dos Fanta y una 7up son 3, no 2 (sumen las cantidades).
  const unidades = items.reduce(
    (suma, item) => suma + item.cantidad,
    0
  );

  return (
    // El proveedor envuelve a TODOS los que usan el contexto (el Encabezado y el Carrito): un componente fuera
    // del proveedor no lo ve.
    <CarritoContext.Provider value={{ items, unidades, quitar, vaciar }}>
      <Encabezado />
      <div className="row g-4">
        <div className="col-lg-8">
          <Vitrina productos={productos} onAgregar={agregar} onVerDetalle={setDetalle} />
          {detalle && <Detalle producto={detalle} onCerrar={() => setDetalle(null)} />}
        </div>
        <div className="col-lg-4">
          <Carrito />
        </div>
      </div>
    </CarritoContext.Provider>
  );
}
