// Parte 2 — El estado elevado: la Tienda tiene el carrito y el Carrito (hermano de la Vitrina) lo muestra.
// NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Tienda } from "@carrito";
import { agregar, carrito, copia, filasDelCarrito, version } from "./ayuda.js";

const fila = (nombre) => filasDelCarrito().find((li) => li.textContent.includes(nombre));

describe(`[${version}] Parte 2 · el estado elevado`, () => {
  test("al empezar, el carrito dice que está vacío y no ofrece vaciarlo", () => {
    render(<Tienda productos={copia()} />);
    expect(within(carrito()).getByText("Tu carrito está vacío.")).toBeInTheDocument();
    expect(within(carrito()).queryByRole("button", { name: "Vaciar carrito" })).not.toBeInTheDocument();
  });

  test("el mismo producto dos veces es UNA fila con cantidad 2 y su subtotal", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Fanta 500ml", 2);
    expect(filasDelCarrito()).toHaveLength(1);
    expect(within(fila("Fanta")).getByText("× 2")).toBeInTheDocument();
    expect(within(fila("Fanta")).getByText("S/ 3.60")).toBeInTheDocument();
  });

  test("el total suma precio por cantidad de cada fila", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Fanta 500ml", 2);
    await agregar("7up 500ml");
    expect(within(carrito()).getByText("Total: S/ 5.30")).toBeInTheDocument();
  });

  test("«Quitar» baja una unidad y, al llegar a cero, quita la fila", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Fanta 500ml", 2);
    await userEvent.click(within(carrito()).getByRole("button", { name: "Quitar Fanta 500ml" }));
    expect(within(fila("Fanta")).getByText("× 1")).toBeInTheDocument();
    expect(within(carrito()).getByText("Total: S/ 1.80")).toBeInTheDocument();
    await userEvent.click(within(carrito()).getByRole("button", { name: "Quitar Fanta 500ml" }));
    expect(within(carrito()).getByText("Tu carrito está vacío.")).toBeInTheDocument();
  });

  test("«Vaciar carrito» lo deja vacío y no toca la lista de productos que recibió la Tienda", async () => {
    const lista = copia();
    render(<Tienda productos={lista} />);
    await agregar("Cheetos", 3);
    await userEvent.click(screen.getByRole("button", { name: "Vaciar carrito" }));
    expect(within(carrito()).getByText("Tu carrito está vacío.")).toBeInTheDocument();
    expect(lista).toHaveLength(10);
    expect(lista[5]).toEqual(copia()[5]); // Cheetos sigue igual: el carrito no escribe en el catálogo
  });
});
