// Parte 1 — La vitrina: datos que bajan por props y eventos que suben al padre.
// NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Tienda } from "@carrito";
import { agregar, carrito, copia, detalle, filasDelCarrito, filtrar, version } from "./ayuda.js";

const tarjetas = () => screen.getAllByRole("article");

describe(`[${version}] Parte 1 · la vitrina`, () => {
  test("muestra una tarjeta por producto, con su nombre y su precio en soles", () => {
    render(<Tienda productos={copia()} />);
    expect(tarjetas()).toHaveLength(10);
    const fanta = screen.getByRole("article", { name: "Fanta 500ml" });
    expect(within(fanta).getByText("S/ 1.80")).toBeInTheDocument();
  });

  test("el filtro de categoría deja solo las tarjetas de esa categoría", async () => {
    render(<Tienda productos={copia()} />);
    await filtrar("Snacks");
    expect(tarjetas()).toHaveLength(2);
    expect(screen.getByRole("article", { name: "Cheetos" })).toBeInTheDocument();
    expect(screen.getByRole("article", { name: "Chizito" })).toBeInTheDocument();
  });

  test("«Agregar» de una tarjeta pone ESE producto en el carrito", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Coca Cola 500ml");
    expect(filasDelCarrito()).toHaveLength(1);
    expect(filasDelCarrito()[0]).toHaveTextContent("Coca Cola 500ml");
  });

  test("con un filtro puesto, «Agregar» sigue poniendo el producto de la tarjeta, no otro", async () => {
    render(<Tienda productos={copia()} />);
    await filtrar("Snacks");
    await agregar("Chizito");
    expect(filasDelCarrito()).toHaveLength(1);
    expect(filasDelCarrito()[0]).toHaveTextContent("Chizito");
    expect(carrito()).not.toHaveTextContent(/Fanta|Coca Cola/);
  });

  test("un clic en la tarjeta abre la ficha del producto", async () => {
    render(<Tienda productos={copia()} />);
    expect(detalle()).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("article", { name: "Picaras" }));
    expect(detalle()).toBeInTheDocument();
    expect(within(detalle()).getByText("Galleta con relleno de chocolate.")).toBeInTheDocument();
  });

  test("«Agregar» solo agrega: no abre la ficha del producto", async () => {
    render(<Tienda productos={copia()} />);
    await agregar("Picaras");
    expect(filasDelCarrito()).toHaveLength(1);
    expect(detalle()).not.toBeInTheDocument();
  });
});
