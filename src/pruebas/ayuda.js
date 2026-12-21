// Utilidades de las pruebas. NO editen las pruebas: son el oráculo del laboratorio.
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { productos } from "../datos/productos.js";

export const version = import.meta.env.CARRITO_VERSION;

// Cada prueba recibe su propia copia de los productos, para que una no ensucie a la siguiente.
export const copia = () => productos.map((p) => ({ ...p }));

export const carrito = () => screen.getByRole("region", { name: "Carrito de compras" });
export const filasDelCarrito = () => within(carrito()).queryAllByRole("listitem");
export const detalle = () => screen.queryByRole("complementary", { name: "Detalle del producto" });
export const encabezado = () => screen.getByText(/^Carrito \(\d+\)$/);

export async function agregar(nombre, veces = 1) {
  for (let i = 0; i < veces; i += 1) {
    await userEvent.click(screen.getByRole("button", { name: `Agregar ${nombre}` }));
  }
}

export async function filtrar(categoria) {
  await userEvent.selectOptions(screen.getByLabelText("Categoría"), categoria);
}
