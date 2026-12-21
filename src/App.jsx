import { Tienda } from "@carrito";
import { productos } from "./datos/productos.js";

// La versión que se ve la elige el modo de Vite: `npm run dev` (la suya), `npm run dev:ia`, `npm run dev:corregida`.
export default function App() {
  return (
    <main className="container py-4">
      <p className="text-body-secondary small mb-2">
        Versión: <code>{import.meta.env.CARRITO_VERSION}</code>
      </p>
      <Tienda productos={productos} />
    </main>
  );
}
