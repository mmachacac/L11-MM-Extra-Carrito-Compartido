// Escrito por un asistente de IA a partir de este pedido:
//   «El contexto del carrito y un hook useCarrito que avise si se usa fuera de la Tienda.»
// Su respuesta: «Hecho.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { createContext, useContext } from "react";

// Sin valor por defecto (null): si alguien usa el contexto fuera del proveedor, mejor un error claro que un
// carrito vacío que «funciona» en silencio.
export const CarritoContext = createContext(null);

export function useCarrito() {
  const valor = useContext(CarritoContext);
  if (valor === null) {
    throw new Error("useCarrito tiene que usarse dentro de <Tienda> (el proveedor del carrito).");
  }
  return valor;
}
