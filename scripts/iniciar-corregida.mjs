// Copia la versión de la IA (src/carrito/ia) a src/carrito/corregida, la carpeta que ustedes corrigen.
//   npm run corregida:iniciar               (no pisa una copia que ya exista)
//   npm run corregida:iniciar -- --forzar   (empieza de cero desde la IA)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origen = path.join(raiz, "src", "carrito", "ia");
const destino = path.join(raiz, "src", "carrito", "corregida");

if (!fs.existsSync(origen)) {
  console.error("No encuentro src/carrito/ia: ejecuta el comando desde la raíz del proyecto.");
  process.exit(1);
}
if (fs.existsSync(destino) && !process.argv.includes("--forzar")) {
  console.error("src/carrito/corregida ya existe y tiene sus arreglos. Para empezar de cero: npm run corregida:iniciar -- --forzar");
  process.exit(1);
}
fs.rmSync(destino, { recursive: true, force: true });
fs.cpSync(origen, destino, { recursive: true });
console.log("Copiado src/carrito/ia/ → src/carrito/corregida/.");
console.log("Edita SOLO src/carrito/corregida/ y comprueba con: npm run duelo:corregida");
