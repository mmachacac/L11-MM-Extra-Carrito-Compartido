// PARTE 3 — El contexto del carrito: el estado «global» que leen el Encabezado y el Carrito sin pasarlo por props.
// Las pruebas están en src/pruebas/P3-estado-global.test.jsx.
import { createContext, useContext } from "react";

// Sin valor por defecto (null): fuera del proveedor no hay carrito.
export const CarritoContext = createContext(null);

export function useCarrito() {
  const valor = useContext(CarritoContext);
  // TODO 12. Si `valor` es null (alguien usó useCarrito fuera de la Tienda), lanzar un Error que lo diga:
  //          "useCarrito tiene que usarse dentro de <Tienda> (el proveedor del carrito)." Mejor un error claro
  //          que un carrito vacío que «funciona» en silencio.
  if (valor === null) {
    throw new Error(
      "useCarrito tiene que usarse dentro de <Tienda> (el proveedor del carrito)."
    );
  }
  return valor;
}
