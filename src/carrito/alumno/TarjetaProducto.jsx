// PARTE 1 — Una tarjeta: un clic en la tarjeta abre la ficha; un clic en «Agregar» SOLO agrega.
import { soles } from "@datos/productos.js";

export default function TarjetaProducto({ producto, onAgregar, onVerDetalle }) {
  return (
    <div className="col">
      <article
        className="card h-100"
        aria-label={producto.nombre}
        onClick={onVerDetalle}
        style={{ cursor: "pointer" }}
      >
        <div className="card-body">
          <h3 className="h6 card-title">{producto.nombre}</h3>
          <p className="card-text mb-2">{soles(producto.precio)}</p>
          {/* TODO 3. El onClick del botón llama a onAgregar.
              TODO 4. El botón está DENTRO del <article>, que también tiene onClick: un clic en el botón «sube»
                      (burbujea) hasta la tarjeta y abriría la ficha. Hay que cortarlo con el método del evento
                      que detiene la propagación. */}
          <button 
            type="button" 
            className="btn btn-sm btn-primary" 
            onClick={(evento) => {
              evento.stopPropagation();
              onAgregar();
            }}
          >
            Agregar {producto.nombre}
          </button>
        </div>
      </article>
    </div>
  );
}
