# Lab extra S11 — El carrito compartido: comunicación entre componentes revisada por pruebas

En la S10 la vitrina pedía los productos a una API y los daba de alta. Esta semana la tienda tiene **carrito**: la
vitrina y el carrito son **hermanos** y el encabezado muestra cuántas unidades lleva el cliente. Ahí está todo lo de
la semana:
- **props** del padre al hijo;
- **funciones (callbacks)** del hijo al padre;
- **estado elevado** al padre común;
- **contexto** para lo que leen componentes lejanos.

Y también los errores típicos de comunicación entre componentes.

1. **Parte 1:** la vitrina. `Vitrina` y `TarjetaProducto`: filtro por categoría, «Agregar» que avisa al padre con el
   producto correcto aunque haya filtro, y un clic en el botón que no abre la ficha de la tarjeta.
2. **Parte 2:** el estado elevado. `Tienda`, `Carrito` e `ItemCarrito`: agregar, quitar y vaciar sin modificar el
   estado en su lugar, cantidades y total.
3. **Parte 3:** el estado global. `contexto.js` y `Encabezado`: el contador de unidades que se lee del contexto, sin
   props.
4. **Parte 4:** el duelo. Las mismas pruebas contra un carrito que escribió una IA, con cuatro fallos.

La guía de laboratorio tiene el paso a paso. Se trabaja **en pareja**, en un solo repositorio.

## Empezar

Un integrante copia este repositorio con **Use this template** y agrega al otro como colaborador. Hace falta
**Node.js 20 o superior** (`node -v`).

```powershell
npm install              # React 19, Vite, Bootstrap 5 y las herramientas de pruebas
npm run dev              # la tienda en http://localhost:5173 (su versión)
npm run duelo            # casi todo en rojo: es lo esperado
```

## Quién habla con quién

```text
Tienda  (padre común: el carrito vive aquí, en su estado)
├── Encabezado      lee las unidades del CONTEXTO           (no recibe props)
├── Vitrina         recibe productos y onAgregar/onVerDetalle por PROPS
│   └── TarjetaProducto   avisa con onAgregar() / onVerDetalle()   (hijo → padre)
├── Detalle         recibe el producto y onCerrar por props
└── Carrito         lee los ítems, quitar y vaciar del CONTEXTO
    └── ItemCarrito       recibe su ítem y onQuitar por props
```

## El duelo

Hay cuatro versiones de los mismos componentes. `vite.config.js` elige la carpeta según el modo:

```text
src/carrito/alumno/      la suya: Partes 1 a 3                            npm run duelo            npm run dev
src/carrito/ia/          la que escribió un asistente de IA: NO se edita  npm run duelo:ia         npm run dev:ia
src/carrito/corregida/   su copia de la IA, corregida (Parte 4)           npm run duelo:corregida  npm run dev:corregida
```

```powershell
npm run duelo:ia -- --detalle     # el primer error de cada prueba en rojo
npm run corregida:iniciar         # copia src/carrito/ia/ a src/carrito/corregida/
```

**Las pruebas (`src/pruebas/`) no se modifican**: son el oráculo del laboratorio.

## Estructura

```text
src/datos/productos.js     los productos y categorías de la API de la S08, y soles() para el formato
src/App.jsx                la página: monta la Tienda
src/carrito/alumno/        SU versión: Tienda, Vitrina, TarjetaProducto, Detalle, Carrito, ItemCarrito,
                           Encabezado y contexto.js
src/carrito/ia/            la versión de la IA (Parte 4): no se edita
src/pruebas/               las pruebas, una por parte (P1, P2, P3): no se editan
scripts/duelo.mjs          corre las pruebas contra una versión y resume por parte
scripts/iniciar-corregida.mjs
```
