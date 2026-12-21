// Parte 3 — El estado global: el contexto del carrito, que el Encabezado lee sin recibir props.
// NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { CarritoContext, Encabezado, Tienda, useCarrito } from "@carrito";
import { agregar, carrito, copia, encabezado, version } from "./ayuda.js";

describe(`[${version}] Parte 3 · el estado global`, () => {
  test("el encabezado empieza en «Carrito (0)»", () => {
    render(<Tienda productos={copia()} />);
    expect(encabezado()).toHaveTextContent("Carrito (0)");
  });

  test("el encabezado cuenta UNIDADES: dos Fanta y una 7up son 3", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Fanta 500ml", 2);
    await agregar("7up 500ml");
    expect(encabezado()).toHaveTextContent("Carrito (3)");
  });

  test("al quitar desde el carrito, el encabezado baja en el acto", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Fanta 500ml", 2);
    await agregar("7up 500ml");
    await userEvent.click(within(carrito()).getByRole("button", { name: "Quitar 7up 500ml" }));
    expect(encabezado()).toHaveTextContent("Carrito (2)");
  });

  test("el Encabezado no recibe props: lee las unidades del contexto", () => {
    render(
      <CarritoContext.Provider value={{ items: [], unidades: 7, quitar: () => {}, vaciar: () => {} }}>
        <Encabezado />
      </CarritoContext.Provider>,
    );
    expect(screen.getByText("Carrito (7)")).toBeInTheDocument();
  });

  test("useCarrito fuera de la Tienda avisa con un error claro, en vez de un carrito vacío silencioso", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    function Suelto() {
      useCarrito();
      return null;
    }
    expect(() => render(<Suelto />)).toThrow(/dentro de <Tienda>/);
    vi.restoreAllMocks();
  });
});
