// Escrito por un asistente de IA a partir de este pedido:
//   «La Tienda: tiene el carrito en su estado y lo comparte por contexto con el encabezado y el
//    carrito. La vitrina avisa por props. El encabezado muestra cuántos productos hay en el carrito.»
// Su respuesta: «¡Listo! Las unidades del encabezado son items.length: la forma más simple de saber
// cuántos productos hay en el carrito.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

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
    setItems((previos) => {
      const ya = previos.find((item) => item.id === producto.id);
      if (ya) {
        return previos.map((item) => (item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item));
      }
      return [...previos, { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 }];
    });
  }

  function quitar(id) {
    setItems((previos) =>
      previos
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0),
    );
  }

  function vaciar() {
    setItems([]);
  }

  const unidades = items.reduce(
    (suma, item) => suma + item.cantidad,
    0
  );

  return (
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
